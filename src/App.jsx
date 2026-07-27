import { useState, useMemo, useEffect, useCallback, useRef } from 'react'
import { topics } from './data/questions'
import initSqlJs from 'sql.js'
import sqlWasmUrl from 'sql.js/dist/sql-wasm.wasm?url'
import './App.css'

// ─── Code Utilities ──────────────────────────────────────────────────────────

const CODE_LINE = /^(\s{2,}|\/\/|--\s|#!|\/\*|\*|@|<[a-zA-Z]|{|}|using |public |private |protected |static |var |const |let |async |await |return |if |else |for |while |new |import |export |from |class |interface |enum |type |namespace |app\.|builder\.|kubectl|az |helm |docker|FROM |COPY |RUN |ENTRYPOINT |CMD |apiVersion|kind:|spec:|metadata:|---|\$\s|SELECT |INSERT |UPDATE |DELETE |CREATE |ALTER |DROP |WITH |DECLARE |BEGIN |MERGE |EXEC |INNER JOIN|LEFT JOIN|RIGHT JOIN|FULL JOIN|WHERE |ORDER BY|GROUP BY|HAVING |VALUES)/

function isCodeLine(line) {
  return CODE_LINE.test(line) || /^\s*[{};]/.test(line)
}

function extractCode(answer) {
  const lines = answer.split('\n')
  // Prefer code after the 📌 practical example marker
  const exIdx = lines.findIndex(l => l.includes('📌'))
  const source = exIdx >= 0 ? lines.slice(exIdx + 1) : lines

  // Collect all runs of code lines, pick the longest
  const runs = []
  let cur = []
  source.forEach(line => {
    if (isCodeLine(line) || (cur.length > 0 && line.trim() === '')) {
      cur.push(line)
    } else {
      if (cur.length > 1) runs.push([...cur])
      cur = []
    }
  })
  if (cur.length > 1) runs.push(cur)

  if (!runs.length) {
    // fallback — grab any code-looking lines from entire answer
    const fallback = lines.filter(isCodeLine)
    return fallback.join('\n').trim()
  }

  // Return the longest run
  const best = runs.reduce((a, b) => b.length > a.length ? b : a, [])
  return best.join('\n').trim()
}

function detectLanguage(code) {
  if (/@Component|@Injectable|@Input|@Output|ngOnInit|Observable|import.*from '@angular|selector:|templateUrl|standalone/.test(code)) return 'typescript'
  if (/using System|namespace |DbContext|IEnumerable|async Task|Console\.|\.NET|SqlConnection|HttpClient|IServiceCollection|\[ApiController\]|\[HttpGet\]/.test(code)) return 'csharp'
  if (/^\s*(SELECT\s|INSERT\s+INTO|UPDATE\s+\w+\s+SET|DELETE\s+FROM|CREATE\s+(TABLE|INDEX|VIEW|PROCEDURE|FUNCTION)|ALTER\s+TABLE|DROP\s+(TABLE|INDEX|VIEW)|WITH\s+\w+\s+AS\s*\(|MERGE\s+INTO|BEGIN\s+(TRAN|TRANSACTION)|DECLARE\s+@)/im.test(code)) return 'sql'
  if (/kubectl|helm |apiVersion:|kind:\s*(Deployment|Service|Pod)|spec:\s*$/.test(code)) return 'bash'
  if (/az |docker |FROM |RUN |COPY |helm|#!/.test(code)) return 'bash'
  if (/import |export |const |=>|interface |type |class /.test(code)) return 'typescript'
  if (/function |const |let |var |console\.log/.test(code)) return 'javascript'
  return 'csharp'
}

const LANG_LABELS = {
  csharp: 'C#',
  typescript: 'TypeScript',
  javascript: 'JavaScript',
  sql: 'SQL',
  bash: 'Bash',
}

const LANG_ICONS = {
  csharp: '⚙️',
  typescript: '🔷',
  javascript: '🟡',
  sql: '🗄️',
  bash: '🖥️',
}

// Best-effort T-SQL/Postgres → SQLite compatibility shims (this sandbox runs on SQLite)
function translateSqlForSqlite(code) {
  const withLimit = code
    .split(';')
    .map(stmt => {
      const topMatch = stmt.match(/\bSELECT\s+TOP\s+(\d+)\s+/i)
      if (!topMatch) return stmt
      return stmt.replace(/\bTOP\s+\d+\s+/i, '') + ` LIMIT ${topMatch[1]}`
    })
    .join(';')

  return withLimit
    .replace(/\bGETDATE\(\)/gi, "datetime('now')")
    .replace(/\bISNULL\s*\(/gi, 'IFNULL(')
}

// Wrap partial snippets in a runnable shell
function wrapForExecution(code, lang) {
  if (lang === 'csharp') {
    const hasClass = /\bclass\s+\w+/.test(code)
    const hasMain  = /static.*Main\s*\(|static async Task Main/.test(code)
    if (hasClass || hasMain) return code

    // Strip ASP.NET attributes that won't compile standalone
    const stripped = code.split('\n')
      .filter(l => !/^\[ApiController\]|^\[HttpGet|^\[HttpPost|^\[HttpPut|^\[HttpDelete|^\[Authorize|^\[Route|^\[Produces|^\[ProducesResponseType/.test(l.trim()))
      .join('\n')

    // Detect if snippet references types we need to stub
    const needsPerson  = /\bPerson\b/.test(stripped)
    const needsOrder   = /\bOrder\b/.test(stripped)
    const needsProduct = /\bProduct\b/.test(stripped)

    const stubs = [
      needsPerson  && 'class Person  { public string Name { get; set; } = ""; public int Age { get; set; } }',
      needsOrder   && 'class Order   { public int Id { get; set; } public string CustomerId { get; set; } = ""; public decimal Total { get; set; } }',
      needsProduct && 'class Product { public int Id { get; set; } public string Name { get; set; } = ""; public decimal Price { get; set; } public bool IsActive { get; set; } }',
    ].filter(Boolean).join('\n')

    return `using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

${stubs}

class Program
{
    static async Task Main(string[] args)
    {
${stripped.split('\n').map(l => '        ' + l).join('\n')}
    }
}`
  }

  if (lang === 'typescript') {
    // Strip Angular decorators and imports that won't run in plain TS
    const stripped = code.split('\n')
      .filter(l => !/^import.*from '@angular|^@Component|^@Injectable|^@Input|^@Output/.test(l.trim()))
      .join('\n')
    return stripped
  }

  if (lang === 'sql') {
    return translateSqlForSqlite(code).trim()
  }

  return code
}

// ── In-browser JS/TS runner (no API needed) ──────────────────────────────────
function formatArg(a) {
  if (a === null) return 'null'
  if (a === undefined) return 'undefined'
  if (typeof a === 'object') {
    try { return JSON.stringify(a, null, 2) } catch { return String(a) }
  }
  return String(a)
}

function runInBrowser(code) {
  const lines = []
  const origLog   = console.log
  const origError = console.error
  const origWarn  = console.warn
  const origInfo  = console.info

  console.log   = (...a) => lines.push(a.map(formatArg).join(' '))
  console.error = (...a) => lines.push('[error] ' + a.map(formatArg).join(' '))
  console.warn  = (...a) => lines.push('[warn]  ' + a.map(formatArg).join(' '))
  console.info  = (...a) => lines.push('[info]  ' + a.map(formatArg).join(' '))

  try {
    // eslint-disable-next-line no-new-func
    const fn = new Function(code)
    const ret = fn()
    if (ret !== undefined) lines.push(formatArg(ret))
    return { stdout: lines.join('\n'), stderr: '', exitCode: 0, version: 'Browser (V8)' }
  } catch (e) {
    return { stdout: lines.join('\n'), stderr: e instanceof Error ? `${e.name}: ${e.message}` : String(e), exitCode: 1, version: 'Browser (V8)' }
  } finally {
    console.log   = origLog
    console.error = origError
    console.warn  = origWarn
    console.info  = origInfo
  }
}

// Strip TypeScript type annotations so the code can run as JS in the browser
function stripTypes(ts) {
  return ts
    // remove import statements from '@angular' or other module paths
    .replace(/^import\s+.*?from\s+['"].*?['"];?\s*$/gm, '')
    // remove decorators
    .replace(/^\s*@\w+(\([\s\S]*?\))?\s*\n/gm, '')
    // remove type annotations  :Type, ?: Type
    .replace(/\??\s*:\s*[\w<>\[\]|&., ]+(?=[,)=;\n{])/g, '')
    // remove generic type params <T>  after function names and new
    .replace(/(?<=\bfunction\s+\w+|=>\s*\{|new\s+\w+)<[\w<>\[\],\s]+>/g, '')
    // remove interface / type alias blocks
    .replace(/^(interface|type)\s+\w+[\s\S]*?^}/gm, '')
    // remove 'export' keyword
    .replace(/\bexport\s+(default\s+)?/g, '')
    // remove access modifiers
    .replace(/\b(public|private|protected|readonly|override|abstract)\s+/g, '')
}

// ── Wandbox helpers ───────────────────────────────────────────────────────────
const WANDBOX_CS_FALLBACKS = [
  'mono-6.12.0.122',
  'mono-6.8.0.123',
  'mono-6.4.0.198',
  'csharp',
]

async function getWandboxCSharpCompiler() {
  const cached = sessionStorage.getItem('wb_cs')
  if (cached) return cached

  try {
    const res = await fetch('https://wandbox.org/api/list.json', { signal: AbortSignal.timeout(5000) })
    if (res.ok) {
      const list = await res.json()
      // pick the newest C# / Mono entry
      const cs = list.find(c =>
        c.language === 'C#' ||
        (c.name || '').toLowerCase().startsWith('mono') ||
        (c.name || '').toLowerCase().includes('csharp')
      )
      const name = cs?.name || WANDBOX_CS_FALLBACKS[0]
      sessionStorage.setItem('wb_cs', name)
      return name
    }
  } catch { /* use fallback */ }

  return WANDBOX_CS_FALLBACKS[0]
}

// ── Wandbox API — free, no key, C# (Mono) ────────────────────────────────────
async function runWithWandbox(code) {
  const compiler = await getWandboxCSharpCompiler()

  let res
  try {
    res = await fetch('https://wandbox.org/api/compile.json', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(15000),
      body: JSON.stringify({
        compiler,
        code,
        stdin: '',
        'compiler-option-raw': '-nowarn:0219',
      }),
    })
  } catch (e) {
    throw new Error('Could not reach Wandbox (network timeout). Use "Open in .NET Fiddle ↗" below.')
  }

  if (!res.ok) {
    // clear cached compiler so next attempt re-fetches the list
    sessionStorage.removeItem('wb_cs')
    throw new Error(
      `Wandbox returned ${res.status}. Click "Open in .NET Fiddle ↗" to run this code online.`
    )
  }

  const d = await res.json()
  const stdout = (d.program_output || '').trim()
  const stderr = [d.compiler_error, d.program_error].filter(Boolean).join('\n').trim()
  const exitCode = String(d.status) === '0' ? 0 : 1
  const version  = `C# — ${compiler} (Wandbox)`

  return { stdout, stderr, exitCode, version }
}

// ── In-browser SQL runner — real SQLite engine (sql.js / WASM), no server ────
let sqlJsPromise = null
function getSqlJs() {
  if (!sqlJsPromise) {
    sqlJsPromise = initSqlJs({ locateFile: () => sqlWasmUrl })
  }
  return sqlJsPromise
}

function formatSqlResults(results) {
  if (!results.length) return '(no rows returned — statement executed OK)'
  return results
    .map(r => {
      const header = r.columns.join(' | ')
      const sep = r.columns.map(() => '---').join(' | ')
      const rows = r.values.map(row => row.map(v => (v === null ? 'NULL' : String(v))).join(' | '))
      return [header, sep, ...rows].join('\n')
    })
    .join('\n\n')
}

async function runSql(code) {
  const SQL = await getSqlJs()
  const db = new SQL.Database()
  try {
    const results = db.exec(code)
    return { stdout: formatSqlResults(results), stderr: '', exitCode: 0, version: 'SQL — SQLite engine (sql.js, in-browser)' }
  } catch (e) {
    return {
      stdout: '',
      stderr: `${e.message}\n\nThis sandbox runs standard SQL via SQLite. T-SQL/Postgres-only syntax (IDENTITY, square-bracket names, stored procs, etc.) may need small edits — or click "Open in DB Fiddle" below to run it against a real dialect.`,
      exitCode: 1,
      version: 'SQL — SQLite engine (sql.js, in-browser)',
    }
  } finally {
    db.close()
  }
}

// ── Main dispatcher ───────────────────────────────────────────────────────────
async function runCode(code, lang) {
  if (lang === 'javascript') {
    return runInBrowser(code)
  }
  if (lang === 'typescript') {
    const js = stripTypes(code)
    const result = runInBrowser(js)
    return { ...result, version: 'TypeScript → JS (Browser)' }
  }
  if (lang === 'csharp') {
    return runWithWandbox(code)
  }
  if (lang === 'sql') {
    return runSql(code)
  }
  // bash / yaml / dockerfile — can't run in browser
  return {
    stdout: '',
    stderr: 'Bash / CLI commands cannot run in a browser sandbox.\nThey need a real terminal or cloud environment.',
    exitCode: 2,
    version: 'N/A',
    isBashInfo: true,
  }
}

// ─── Code Runner Component ────────────────────────────────────────────────────

function CodeRunner({ answer, topicId }) {
  const rawCode = useMemo(() => extractCode(answer), [answer])
  const autoLang = useMemo(() => detectLanguage(rawCode), [rawCode])

  const [lang, setLang] = useState(autoLang)
  const [code, setCode] = useState('')
  const [running, setRunning] = useState(false)
  const [output, setOutput] = useState(null)  // { stdout, stderr, exitCode, version }
  const [open, setOpen] = useState(false)
  const textareaRef = useRef(null)

  // Reset when question changes
  useEffect(() => {
    const detected = detectLanguage(rawCode)
    setLang(detected)
    setCode(wrapForExecution(rawCode, detected))
    setOutput(null)
    setOpen(false)
  }, [rawCode])

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 360) + 'px'
    }
  }, [code, open])

  function handleLangChange(newLang) {
    setLang(newLang)
    setCode(wrapForExecution(rawCode, newLang))
    setOutput(null)
  }

  async function run() {
    if (!code.trim()) return
    setRunning(true)
    setOutput(null)
    try {
      const result = await runCode(code, lang)
      setOutput(result)
    } catch (e) {
      setOutput({ stdout: '', stderr: e.message, exitCode: -1 })
    } finally {
      setRunning(false)
    }
  }

  function reset() {
    setCode(wrapForExecution(rawCode, lang))
    setOutput(null)
  }

  const canRun = ['csharp', 'typescript', 'javascript', 'sql', 'bash'].includes(lang)
  const hasCode = rawCode.trim().length > 10

  if (!hasCode) return null

  return (
    <div className="runner-wrap">
      <button
        className={`runner-toggle ${open ? 'open' : ''}`}
        onClick={() => setOpen(o => !o)}
      >
        <span className="runner-toggle-icon">{open ? '▾' : '▸'}</span>
        <span className="runner-toggle-label">
          {LANG_ICONS[lang]} Try it — {LANG_LABELS[lang]} Playground
        </span>
        {output && (
          <span className={`runner-badge ${output.exitCode === 0 ? 'success' : output.isBashInfo ? 'info' : 'error'}`}>
            {output.exitCode === 0 ? '✓ Ran successfully' : output.isBashInfo ? 'ℹ Bash' : '✗ Error'}
          </span>
        )}
      </button>

      {open && (
        <div className="runner-body">
          {/* Toolbar */}
          <div className="runner-toolbar">
            <div className="runner-lang-tabs">
              {Object.entries(LANG_LABELS).map(([id, label]) => (
                <button
                  key={id}
                  className={`runner-lang-tab ${lang === id ? 'active' : ''}`}
                  onClick={() => handleLangChange(id)}
                >
                  {LANG_ICONS[id]} {label}
                </button>
              ))}
            </div>
            <div className="runner-actions">
              <button className="runner-reset" onClick={reset} title="Reset code">↺ Reset</button>
              <button
                className={`runner-run ${running ? 'running' : ''}`}
                onClick={run}
                disabled={running || !canRun}
              >
                {running
                  ? <><span className="runner-spinner" /> Compiling…</>
                  : <><span>▶</span> Run</>
                }
              </button>
            </div>
          </div>

          {/* Editor */}
          <div className="runner-editor-wrap">
            <div className="runner-line-nums">
              {code.split('\n').map((_, i) => (
                <span key={i}>{i + 1}</span>
              ))}
            </div>
            <textarea
              ref={textareaRef}
              className="runner-editor"
              value={code}
              onChange={e => setCode(e.target.value)}
              onKeyDown={e => {
                // Tab inserts spaces
                if (e.key === 'Tab') {
                  e.preventDefault()
                  const s = e.target.selectionStart
                  const end = e.target.selectionEnd
                  const newCode = code.substring(0, s) + '    ' + code.substring(end)
                  setCode(newCode)
                  setTimeout(() => { e.target.selectionStart = e.target.selectionEnd = s + 4 }, 0)
                }
                // Ctrl+Enter / Cmd+Enter runs
                if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') run()
              }}
              spellCheck={false}
              placeholder="Write or edit your code here..."
            />
          </div>

          <div className="runner-hint">
            Press <kbd>Ctrl</kbd>+<kbd>Enter</kbd> to run · <kbd>Tab</kbd> to indent · JS/TS run in-browser · C# via Wandbox · SQL via in-browser SQLite
          </div>

          {/* Output Panel */}
          {output && (
            <div className={`runner-output ${
              output.isBashInfo ? 'info'
              : output.exitCode === 0 && !output.stderr ? 'success'
              : output.stdout ? 'warn'
              : 'error'
            }`}>
              <div className="runner-output-header">
                <span className="runner-output-title">
                  {output.isBashInfo ? 'ℹ Bash / CLI Info'
                    : output.exitCode === 0 && !output.stderr ? '✓ Output'
                    : output.stdout ? '⚠ Output (with errors)'
                    : '✗ Error'}
                </span>
                <div className="runner-output-right">
                  {output.version && (
                    <span className="runner-output-meta">{output.version}</span>
                  )}
                  {lang === 'csharp' && (
                    <a
                      className="runner-external-link"
                      href={`https://dotnetfiddle.net/?code=${encodeURIComponent(code)}`}
                      target="_blank"
                      rel="noreferrer"
                      title="Open in .NET Fiddle"
                    >
                      Open in .NET Fiddle ↗
                    </a>
                  )}
                  {lang === 'sql' && (
                    <a
                      className="runner-external-link"
                      href="https://www.db-fiddle.com/"
                      target="_blank"
                      rel="noreferrer"
                      title="Open in DB Fiddle"
                    >
                      Open in DB Fiddle ↗
                    </a>
                  )}
                </div>
              </div>

              {output.stdout && (
                <pre className="runner-output-text stdout">{output.stdout}</pre>
              )}
              {output.stderr && (
                <pre className={`runner-output-text ${output.isBashInfo ? 'info-text' : 'stderr'}`}>
                  {output.stderr}
                </pre>
              )}
              {!output.stdout && !output.stderr && (
                <pre className="runner-output-text muted">(no output — add console.log() to see results)</pre>
              )}

              {/* Bash alternative links */}
              {output.isBashInfo && (
                <div className="runner-bash-links">
                  <span>Try these online:</span>
                  <a href="https://shell.azure.com" target="_blank" rel="noreferrer">Azure Cloud Shell ↗</a>
                  <a href="https://labs.play-with-docker.com" target="_blank" rel="noreferrer">Play with Docker ↗</a>
                  <a href="https://killercoda.com" target="_blank" rel="noreferrer">Killercoda (k8s) ↗</a>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// ─── Main App ─────────────────────────────────────────────────────────────────

export default function App() {
  const [activeTopic, setActiveTopic] = useState(topics[0].id)
  const [activeSubtopic, setActiveSubtopic] = useState(topics[0].subtopics[0].id)
  const [revealed, setRevealed] = useState({})
  const [search, setSearch] = useState('')
  const [viewMode, setViewMode] = useState('grid')
  const [modalIndex, setModalIndex] = useState(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const topic = topics.find(t => t.id === activeTopic)
  const subtopic = topic?.subtopics.find(s => s.id === activeSubtopic)

  const questions = useMemo(() => {
    const all = subtopic?.questions ?? []
    const q = search.trim().toLowerCase()
    if (!q) return all
    return all.filter(
      item =>
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q)
    )
  }, [subtopic, search])

  function selectTopic(id) {
    const t = topics.find(t => t.id === id)
    setActiveTopic(id)
    setActiveSubtopic(t.subtopics[0].id)
    setRevealed({})
    setSearch('')
    setModalIndex(null)
    setSidebarOpen(false)
  }

  function selectSubtopic(id) {
    setActiveSubtopic(id)
    setRevealed({})
    setSearch('')
    setModalIndex(null)
    setSidebarOpen(false)
  }

  function openModal(index) {
    setModalIndex(index)
  }

  function closeModal() {
    setModalIndex(null)
  }

  const goNext = useCallback(() => {
    if (modalIndex !== null && modalIndex < questions.length - 1)
      setModalIndex(modalIndex + 1)
  }, [modalIndex, questions.length])

  const goPrev = useCallback(() => {
    if (modalIndex !== null && modalIndex > 0)
      setModalIndex(modalIndex - 1)
  }, [modalIndex])

  useEffect(() => {
    if (modalIndex === null) return
    function onKey(e) {
      if (e.key === 'Escape') closeModal()
      if (e.key === 'ArrowRight' && !e.target.matches('textarea')) goNext()
      if (e.key === 'ArrowLeft' && !e.target.matches('textarea')) goPrev()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [modalIndex, goNext, goPrev])

  function revealAll() {
    const next = {}
    questions.forEach(q => { next[q.id] = true })
    setRevealed(next)
  }

  function hideAll() {
    setRevealed({})
  }

  const totalQuestions = topics.reduce(
    (a, t) => a + t.subtopics.reduce((b, s) => b + s.questions.length, 0),
    0
  )
  const revealedCount = questions.filter(q => revealed[q.id]).length
  const modalQ = modalIndex !== null ? questions[modalIndex] : null

  return (
    <div className="layout">
      {/* ── Mobile Sidebar Overlay ── */}
      {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />}

      {/* ── Sidebar ── */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-icon">IP</div>
          <div>
            <div className="brand-title">Interview Prep</div>
            <div className="brand-sub">.NET · Azure · Angular · HR</div>
          </div>
        </div>

        <nav className="nav">
          {topics.map(t => (
            <div key={t.id} className="nav-group">
              <button
                className={`nav-topic ${activeTopic === t.id ? 'active' : ''}`}
                style={{ '--topic-color': t.color }}
                onClick={() => selectTopic(t.id)}
              >
                <span className="nav-icon">{t.icon}</span>
                <span className="nav-label">{t.label}</span>
                <span className="badge">
                  {t.subtopics.reduce((a, s) => a + s.questions.length, 0)}
                </span>
              </button>

              {activeTopic === t.id && (
                <div className="nav-subtopics">
                  {t.subtopics.map(s => (
                    <button
                      key={s.id}
                      className={`nav-sub ${activeSubtopic === s.id ? 'active' : ''}`}
                      style={{ '--topic-color': t.color }}
                      onClick={() => selectSubtopic(s.id)}
                    >
                      <span>{s.label}</span>
                      <span className="badge">{s.questions.length}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="footer-stat">
            <span>Total Questions</span>
            <span className="footer-num">{totalQuestions}</span>
          </div>
        </div>
      </aside>

      {/* ── Main ── */}
      <main className="main">
        {/* Mobile top bar */}
        <div className="mobile-topbar">
          <button className="mobile-menu-btn" onClick={() => setSidebarOpen(o => !o)}>☰</button>
          <span className="mobile-topbar-title">Interview Prep</span>
        </div>

        <header className="main-header">
          <div className="header-row">
            <div>
              <h1 className="page-title" style={{ '--topic-color': topic?.color }}>
                <span>{topic?.icon}</span>
                <span>{topic?.label}</span>
                <span className="sep">›</span>
                <span className="sub-label">{subtopic?.label}</span>
              </h1>
              <p className="page-meta">
                {revealedCount}/{questions.length} answers revealed
                {search && ' · search active'}
              </p>
            </div>
            <div className="header-actions">
              <button className="btn" onClick={revealAll}>Reveal All</button>
              <button className="btn" onClick={hideAll}>Hide All</button>
              <button
                className={`btn ${viewMode === 'list' ? 'btn-active' : ''}`}
                onClick={() => setViewMode(v => (v === 'grid' ? 'list' : 'grid'))}
              >
                {viewMode === 'grid' ? '☰ List' : '⊞ Grid'}
              </button>
            </div>
          </div>
          <input
            className="search"
            placeholder="Search questions and answers…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </header>

        {questions.length === 0 ? (
          <div className="empty">No questions match your search.</div>
        ) : viewMode === 'grid' ? (
          <div className="grid">
            {questions.map((q, i) => (
              <div key={q.id} className="card" onClick={() => openModal(i)}>
                <div className="card-inner">
                  <div className="card-top">
                    <span className="pill" style={{ background: topic?.color }}>Q{i + 1}</span>
                    <span className="card-open-hint">Open ↗</span>
                  </div>
                  <p className="q-text">{q.question}</p>
                  <div className="card-footer">
                    <span className="card-hint">Click to view answer & run code</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="list">
            {questions.map((q, i) => (
              <div key={q.id} className="accordion">
                <button className="accordion-q" onClick={() => openModal(i)}>
                  <span className="pill sm" style={{ background: topic?.color }}>Q{i + 1}</span>
                  <span className="acc-text">{q.question}</span>
                  <span className="acc-open">Open ↗</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* ── Modal ── */}
      {modalQ && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={e => e.stopPropagation()}>

            {/* Header */}
            <div className="modal-header" style={{ '--topic-color': topic?.color }}>
              <div className="modal-meta">
                <span className="pill" style={{ background: topic?.color }}>
                  Q{modalIndex + 1} / {questions.length}
                </span>
                <span className="modal-topic-label">{topic?.icon} {topic?.label} › {subtopic?.label}</span>
              </div>
              <button className="modal-close" onClick={closeModal} title="Close (Esc)">✕</button>
            </div>

            {/* Body */}
            <div className="modal-body">
              {/* Question */}
              <div className="modal-question">
                <div className="modal-section-label">Question</div>
                <h2 className="modal-q-text">{modalQ.question}</h2>
              </div>

              <div className="modal-divider" />

              {/* Answer */}
              <div className="modal-answer">
                <div className="modal-section-label">Answer</div>
                <div className="modal-a-text">
                  {modalQ.answer.split('\n').map((line, li) => {
                    const isCode = /^[ \t]|^\/\/|^#|^\$|^await |^var |^const |^let |^public |^private |^using |^if |^for |^return |^new |^import |^export |^from |^kubectl|^az |^docker|^FROM |^COPY |^RUN |^ENTRYPOINT |^apiVersion|^kind:|^spec:|^metadata:|^---/.test(line)
                    const isBullet = /^[•\-*]\s/.test(line)
                    const isEmoji = line.startsWith('📌')
                    const isNumbered = /^\d+[\.\)]/.test(line)
                    const isEmpty = line.trim() === ''

                    if (isEmpty) return <div key={li} className="answer-spacer" />
                    if (isEmoji) return <div key={li} className="answer-example-label">{line}</div>
                    if (isCode) return <div key={li} className="answer-code-line">{line}</div>
                    if (isBullet || isNumbered) return <div key={li} className="answer-bullet">{line}</div>
                    return <div key={li} className="answer-para">{line}</div>
                  })}
                </div>
              </div>

              {/* Code Runner */}
              <CodeRunner answer={modalQ.answer} topicId={activeTopic} />
            </div>

            {/* Navigation */}
            <div className="modal-nav">
              <button
                className="modal-nav-btn"
                onClick={goPrev}
                disabled={modalIndex === 0}
              >
                ← Previous
              </button>
              <div className="modal-nav-dots">
                {questions.map((_, i) => (
                  <button
                    key={i}
                    className={`modal-dot ${i === modalIndex ? 'active' : ''}`}
                    style={i === modalIndex ? { background: topic?.color } : {}}
                    onClick={() => setModalIndex(i)}
                  />
                ))}
              </div>
              <button
                className="modal-nav-btn"
                onClick={goNext}
                disabled={modalIndex === questions.length - 1}
              >
                Next →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
