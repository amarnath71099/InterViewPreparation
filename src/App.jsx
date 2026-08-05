import { useState, useMemo, useEffect, useCallback, useRef } from 'react'
import { topics } from './data/questions'
import { transform as sucraseTransform } from 'sucrase'
import initSqlJs from 'sql.js'
import sqlWasmUrl from 'sql.js/dist/sql-wasm.wasm?url'
import * as pdfjsLib from 'pdfjs-dist'
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import mammoth from 'mammoth/mammoth.browser'
import './App.css'

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl

// ─── Code Utilities ──────────────────────────────────────────────────────────

const CODE_LINE = /^(\s{2,}|\/\/|--\s|#!|\/\*|\*(?!\*)|\)|@|<[a-zA-Z]|{|}|using |public |private |protected |static |var |const |let |async |await |return |if |else |for |while |do |switch |case |default:|try\b|catch|finally|throw |yield |function |new |import |export |from |class |interface |enum |type |namespace |\w+(\.\w+)+\(|\w+\([^()]*\)\s*\{|kubectl|az |helm |docker|FROM |COPY |RUN |ENTRYPOINT |CMD |apiVersion|kind:|spec:|metadata:|---|\$\s|SELECT |INSERT |UPDATE |DELETE |CREATE |ALTER |DROP |WITH |DECLARE |BEGIN\b|MERGE |EXEC |INNER JOIN|LEFT JOIN|RIGHT JOIN|FULL JOIN|JOIN |SET |AND |OR |COMMIT|ROLLBACK|WHERE |ORDER BY|GROUP BY|HAVING |VALUES)/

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
  if (/@Component|@Injectable|@Input|@Output|ngOnInit|Observable|import.*from '@angular|selector:\s*['"]|templateUrl|standalone/.test(code)) return 'typescript'
  if (/using System|namespace |DbContext|IEnumerable|async Task|Console\.|\.NET|SqlConnection|HttpClient|IServiceCollection|\[ApiController\]|\[HttpGet\]|Dictionary<|List<|HashSet<|Queue<|PriorityQueue<|\.Length\b|GetValueOrDefault|TryGetValue|readonly |static \w+(\[,\])? \w+\(|public \w+(\[,\])? \w+\(|private \w+(\[,\])? \w+\(|new\(\)|int\[\]|string\[\]|char\[\]|\bvar \w+ = new |\basync\s+(?!function\b)[\w.]+(<[^<>]*>)?\s+\w+\s*\(|\b(public|private|protected|internal|override)\s+[\w.]+(<[^<>]*>)?\s+\w+\s*\(|\bpublic\s+(int|string|bool|double|float|long|short|byte|char|decimal|void|object)\s+\w|\bbuilder\.(Services|Configuration|Environment|Host|WebHost)\b|\busing var\b|\.\w+Async\(|\bswitch\s*\{|\brecord\s+\w+\s*\(|\bnameof\(/.test(code)) return 'csharp'
  if (/^\s*(SELECT\s|INSERT\s+INTO|UPDATE\s+\w+\s+SET|DELETE\s+FROM|CREATE\s+(TABLE|INDEX|VIEW|PROCEDURE|FUNCTION)|ALTER\s+TABLE|DROP\s+(TABLE|INDEX|VIEW)|WITH\s+\w+\s+AS\s*\(|MERGE\s+INTO|BEGIN\s+(TRAN|TRANSACTION)|DECLARE\s+@)/im.test(code)) return 'sql'
  if (/kubectl|helm |apiVersion:|kind:\s*[A-Z]\w*|spec:\s*$/.test(code)) return 'bash'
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

// A recursive CTE needs the RECURSIVE keyword in SQLite (T-SQL and some other
// dialects don't require it) — detect self-referencing WITH clauses and add it.
function addRecursiveKeyword(code) {
  return code.replace(/\bWITH\s+(?!RECURSIVE\b)(\w+)\s+AS\s*\(/i, (match, name, offset, str) => {
    const rest = str.slice(offset + match.length)
    const selfReferences = new RegExp(`\\b${name}\\b`, 'i').test(rest)
    const hasUnion = /\bUNION\b/i.test(rest)
    return selfReferences && hasUnion ? match.replace(/^WITH\s+/i, 'WITH RECURSIVE ') : match
  })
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

  return addRecursiveKeyword(withLimit)
    .replace(/\bGETDATE\(\)/gi, "datetime('now')")
    .replace(/\bISNULL\s*\(/gi, 'IFNULL(')
    .replace(/\b(INT|INTEGER|BIGINT|SMALLINT|TINYINT)\s+IDENTITY\s*\(\s*\d+\s*,\s*\d+\s*\)/gi, 'INTEGER')
    .replace(/\bIDENTITY\s*\(\s*\d+\s*,\s*\d+\s*\)/gi, '')
    .replace(/\bFOREIGN\s+KEY\s+REFERENCES\b/gi, 'REFERENCES')
    .replace(/\bAS\s*\(([^()]+)\)\s+PERSISTED\b/gi, 'GENERATED ALWAYS AS ($1) STORED')
}

// Split a C# snippet's top-level content into three buckets, tracking brace depth
// line-by-line (string literals are blanked first so braces inside interpolated/format
// strings don't distort the count):
//   - typeDefs: full class/interface/struct/enum blocks — valid standalone at file scope
//   - members:  bare `static` fields/methods — C# has no free-floating methods outside a
//               type, so these must become members of the generated Program class instead
//   - usage:    loose statements — go inside Main()
function splitCSharpTopLevel(code) {
  const lines = code.split('\n')
  let depth = 0
  let currentBucket = null
  const typeDefs = []
  const members = []
  const usage = []
  for (const line of lines) {
    const braceCounted = line.replace(/"(?:[^"\\]|\\.)*"/g, '""')
    const trimmed = line.trim()
    if (depth === 0 && currentBucket === null) {
      const isTypeStart = /^(public |private |internal )?(static |abstract |sealed |partial )*(class|interface|struct|enum)\s+\w+/.test(trimmed)
      const isMemberStart = /^(public |private |internal )?static\b/.test(trimmed)
      currentBucket = isTypeStart ? 'typeDefs' : isMemberStart ? 'members' : 'usage'
    }
    const bucket = currentBucket === 'typeDefs' ? typeDefs : currentBucket === 'members' ? members : usage
    bucket.push(line)
    depth += (braceCounted.match(/\{/g) || []).length
    depth -= (braceCounted.match(/\}/g) || []).length
    if (depth <= 0) {
      depth = Math.max(depth, 0)
      currentBucket = null
    }
  }
  return { typeDefs: typeDefs.join('\n').trim(), members: members.join('\n').trim(), usage: usage.join('\n').trim() }
}

// Wrap partial snippets in a runnable shell
function wrapForExecution(code, lang) {
  if (lang === 'csharp') {
    const hasMain = /static.*Main\s*\(|static async Task Main/.test(code)
    if (hasMain) return code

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

    // Type declarations stay at file scope; bare static fields/methods become Program
    // members (C# has no free-floating methods outside a type); loose statements go in Main.
    const { typeDefs, members, usage } = splitCSharpTopLevel(stripped)
    const usageIndented = usage ? usage.split('\n').map(l => '        ' + l).join('\n') : ''
    const membersIndented = members ? members.split('\n').map(l => '    ' + l).join('\n') : ''

    return `using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

${stubs}
${typeDefs}

class Program
{
${membersIndented}

    static void Main()
    {
${usageIndented}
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

// Minimal stand-ins for React so JSX/hook-based snippets can execute without a real
// render tree — enough to run the logic and see console output, not to render UI.
const REACT_RUNTIME_STUB = `
var React = { createElement: function(type, props) { var children = Array.prototype.slice.call(arguments, 2); return { type: type, props: props || {}, children: children }; }, Fragment: Symbol('Fragment') };
var useState = function(init) { return [typeof init === 'function' ? init() : init, function(){}]; };
var useEffect = function(fn) { try { var cleanup = fn && fn(); if (typeof cleanup === 'function') cleanup(); } catch (e) {} };
var useMemo = function(fn) { return fn(); };
var useCallback = function(fn) { return fn; };
var useRef = function(init) { return { current: init }; };
var useContext = function() { return undefined; };
`

// Decorators (@Component(...), @Injectable(), custom ones) can't resolve at runtime —
// no import brought in the decorator function — so strip them before running, tracking
// paren depth since a decorator's argument object often spans several lines.
function stripDecorators(code) {
  const lines = code.split('\n')
  const out = []
  let skipDepth = 0
  for (const line of lines) {
    if (skipDepth > 0) {
      skipDepth += (line.match(/\(/g) || []).length - (line.match(/\)/g) || []).length
      continue
    }
    const m = line.match(/^\s*@\w+(\s*\()?/)
    if (m) {
      if (m[1]) {
        const opens = (line.match(/\(/g) || []).length
        const closes = (line.match(/\)/g) || []).length
        skipDepth = opens - closes
      }
      continue
    }
    out.push(line)
  }
  return out.join('\n')
}

// Module imports/exports can't resolve in this sandbox (no bundler at runtime).
function stripImportsExports(code) {
  return code
    .replace(/^\s*import\s[^;]*;?\s*$/gm, '')
    .replace(/^\s*export\s+(default\s+)?/gm, '')
}

// Transpile TS/JSX down to plain JS the browser can run directly via new Function().
// Falls back to a best-effort regex strip if the snippet is too fragmentary to parse.
function transpileForBrowser(code) {
  const stripped = stripImportsExports(stripDecorators(code))
  try {
    const transformed = sucraseTransform(stripped, { transforms: ['typescript', 'jsx'], production: true }).code
    return REACT_RUNTIME_STUB + transformed
  } catch {
    return REACT_RUNTIME_STUB + stripTypes(stripped)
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
// Prefer a modern .NET runtime (supports local functions, target-typed `new()`,
// PriorityQueue<,>, etc.) over Wandbox's old Mono compilers, which predate C# 7+.
// dotnetcore-8.x is skipped: it currently fails on Wandbox's own sandbox infra
// ("File size limit exceeded" during `dotnet new console` scaffolding), unrelated to our code.
const WANDBOX_CS_FALLBACKS = [
  'dotnetcore-6.0.425',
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
      const cs =
        list.find(c => c.language === 'C#' && (c.name || '').startsWith('dotnetcore-6')) ||
        list.find(c => c.language === 'C#' && (c.name || '').startsWith('dotnetcore') && !(c.name || '').startsWith('dotnetcore-8')) ||
        list.find(c =>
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
  const exitCode = String(d.status) === '0' ? 0 : 1
  // dotnet/Roslyn builds put real error text in compiler_output/compiler_message rather than
  // compiler_error (which Mono used), but ALSO populate compiler_output on a successful build
  // (full MSBuild log, warnings included) — only fall back to it when the build actually failed,
  // or a clean run would get misreported as an error.
  const stderr = exitCode === 0
    ? [d.compiler_error, d.program_error].filter(Boolean).join('\n').trim()
    : [d.compiler_error, d.program_error].filter(Boolean).join('\n').trim() ||
      [d.compiler_output, d.compiler_message].filter(Boolean).join('\n').trim()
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
    return runInBrowser(transpileForBrowser(code))
  }
  if (lang === 'typescript') {
    const js = transpileForBrowser(code)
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

// ─── Resume Upload → Self Intro Generator ──────────────────────────────────────

const RESUME_MAX_BYTES = 5 * 1024 * 1024 // 5MB

const KNOWN_SKILLS = [
  'Angular', 'React', 'Vue', 'ASP.NET Core', '.NET Core', '.NET', 'C#', 'Java', 'Python',
  'JavaScript', 'TypeScript', 'Node.js', 'Express', 'Ionic', 'Cordova', 'Flutter', 'React Native',
  'Azure', 'AWS', 'GCP', 'SQL Server', 'PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Docker',
  'Kubernetes', 'CI/CD', 'Jenkins', 'GitLab', 'GitHub Actions', 'REST', 'GraphQL', 'Microservices',
  'Entity Framework', 'RxJS', 'HTML', 'CSS', 'SCSS', 'Bootstrap', 'Tailwind', 'Git', 'Agile', 'Scrum',
  'Jasmine', 'Karma', 'Webpack', 'npm',
]

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function extractSkills(text) {
  return KNOWN_SKILLS.filter(skill => new RegExp(`\\b${escapeRegExp(skill)}\\b`, 'i').test(text))
}

function toTitleCase(s) {
  return s.replace(/\w\S*/g, w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
}

function extractName(text) {
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean)
  for (const line of lines.slice(0, 6)) {
    if (
      line.length < 40 &&
      // Each "word" is a capitalized name or a bare initial (e.g. "AMARNATH S", "Jane A. Doe")
      /^[A-Z][a-zA-Z.'-]*(\s+[A-Z][a-zA-Z.'-]*){1,3}$/.test(line) &&
      !/resume|curriculum|vitae|profile|summary|objective/i.test(line)
    ) {
      // Resume headers are often ALL CAPS ("AMARNATH S") — that reads oddly out loud, so tidy it up.
      return line === line.toUpperCase() ? toTitleCase(line) : line
    }
  }
  return null
}

function extractYears(text) {
  // Allow filler words between "of" and "experience" — e.g. "4.5+ years of hands-on experience"
  const m = text.match(/(\d+(?:\.\d+)?)\+?\s*years?\s+(?:of\s+)?(?:[\w-]+\s+){0,4}experience/i)
  return m ? m[1] : null
}

function extractTitle(text) {
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean).slice(0, 15)
  for (const line of lines) {
    if (
      line.length < 80 &&
      /developer|engineer|architect|analyst|consultant|manager/i.test(line) &&
      !/resume|curriculum|profile|summary|objective/i.test(line)
    ) {
      // Header lines are often "Role | tech · tags · here" — keep just the role.
      return line.split(/\s*[|·]\s*/)[0].trim()
    }
  }
  return null
}

function extractEmployer(text) {
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean)
  const presentIdx = lines.findIndex(l => /present/i.test(l))
  if (presentIdx === -1) return null

  // Common layout: "Role ... Date – Present" followed by "Company · Location" on the next line.
  const nextLine = lines[presentIdx + 1]
  const looksLikeSectionHeader = l => l.length < 40 && l === l.toUpperCase() && /^[A-Z][A-Z\s&/-]+$/.test(l)
  if (nextLine && !looksLikeSectionHeader(nextLine) && !/^[•\-*]/.test(nextLine)) {
    return nextLine.split(/\s*[·|,]\s*/)[0].trim()
  }

  // Fallback: same-line layout "Company - Role - Present"
  const seg = lines[presentIdx].split(/\s+[-–|]\s+/)[0].trim()
  return seg || null
}

// Grabs the paragraph under a "Professional Summary"/"Summary"/"Profile"/"Objective" header,
// stopping at the next section header (a short, all-caps-ish line).
// Multi-page resumes often repeat the name/contact header at the top of page 2+; once
// pdf.js concatenates all pages into one text blob, that repeated header can land in the
// middle of whatever section happens to span the page break. Recognize and skip it.
function isContactLine(line) {
  return /@|linkedin\.com|github\.com|\+?\d[\d\s().-]{7,}\d/.test(line)
}

function isSectionHeaderLine(line) {
  return line.length < 40 && line === line.toUpperCase() && /^[A-Z][A-Z\s&/-]+$/.test(line)
}

function extractSummarySection(text) {
  const lines = text.split('\n').map(l => l.trim())
  const headerIdx = lines.findIndex(l => /^(professional\s+summary|summary|profile|objective|about\s+me)\s*:?$/i.test(l))
  if (headerIdx === -1) return null

  const body = []
  for (let i = headerIdx + 1; i < lines.length; i++) {
    const line = lines[i]
    if (!line || isContactLine(line)) continue
    if (isSectionHeaderLine(line)) break
    body.push(line)
  }
  const joined = body.join(' ').trim()
  // Drop common resume-speak openers that read oddly out loud ("Immediate Joiner.")
  return joined.replace(/^(immediate\s+joiner|quick\s+joiner|available\s+immediately)\.?\s*/i, '') || null
}

// Collects every bullet point from the resume (experience/projects sections), joining
// wrapped continuation lines (anything that isn't a new bullet, blank, contact-header, or
// an ALL-CAPS section header) into the bullet they belong to.
function extractBullets(text) {
  const lines = text.split('\n').map(l => l.trim())

  const bullets = []
  let current = null
  for (const line of lines) {
    if (!line || isContactLine(line)) continue
    if (/^[•\-*]\s+/.test(line)) {
      if (current) bullets.push(current)
      current = line.replace(/^[•\-*]\s+/, '')
    } else if (current && !isSectionHeaderLine(line)) {
      current += ' ' + line
    } else if (current) {
      bullets.push(current)
      current = null
    }
  }
  if (current) bullets.push(current)

  return bullets
    .map(b => b.replace(/\.+$/, '').trim())
    .filter(Boolean)
    .map(b => b.charAt(0).toLowerCase() + b.slice(1))
}

// Picks up to `count` distinct bullets, preferring ones with a concrete number in them.
function extractHighlights(text, count = 2) {
  const bullets = extractBullets(text)
  const withNumber = bullets.filter(b => /\d/.test(b))
  const rest = bullets.filter(b => !withNumber.includes(b))
  return [...withNumber, ...rest].slice(0, count)
}

// Grabs a dedicated "Projects"/"Key Projects" section if the resume has one.
function extractProjectSection(text) {
  const lines = text.split('\n').map(l => l.trim())
  const headerIdx = lines.findIndex(l => /^(key\s+)?projects?(\s+experience)?\s*:?$/i.test(l))
  if (headerIdx === -1) return null

  const body = []
  for (let i = headerIdx + 1; i < lines.length; i++) {
    const line = lines[i]
    if (!line || isContactLine(line)) continue
    if (isSectionHeaderLine(line)) break
    body.push(line.replace(/^[•\-*]\s+/, ''))
  }
  const joined = body.join(' ').trim()
  return joined || null
}

// Grabs the highest (or first-listed) degree under an "Education" header, preferring an
// undergraduate/Bachelor's degree specifically, plus the institution named on the line after it.
function extractEducation(text) {
  const lines = text.split('\n').map(l => l.trim())
  const headerIdx = lines.findIndex(l => /^education\s*:?$/i.test(l))
  if (headerIdx === -1) return null

  const candidates = []
  for (let i = headerIdx + 1; i < Math.min(lines.length, headerIdx + 12); i++) {
    const line = lines[i]
    if (!line || isContactLine(line)) continue
    if (isSectionHeaderLine(line)) break
    if (/bachelor|b\.?e\.?\b|b\.?tech|b\.?sc|bca|diploma|master|m\.?e\.?\b|m\.?tech|mca/i.test(line)) {
      candidates.push({ line, idx: i })
    }
  }
  if (!candidates.length) return null

  const ug = candidates.find(c => /bachelor|b\.?e\.?\b|b\.?tech|b\.?sc|bca/i.test(c.line))
  const chosen = ug || candidates[0]
  const degree = chosen.line
    .replace(/\s*\d{4}\s*[-–]\s*\d{4}\s*$/, '')
    .replace(/—/g, '-')
    .trim()
  let institution = null
  for (let i = chosen.idx + 1; i < Math.min(lines.length, chosen.idx + 4); i++) {
    const line = lines[i]
    if (!line || isContactLine(line)) continue
    if (line.length < 60) institution = line.split(/\s*[·|,]\s*/)[0].trim()
    break
  }

  return { degree, institution }
}

function generateSelfIntro({ name, title, years, skills, employer, summary, highlight, project, education }) {
  const namePart = name || '[Your Name]'
  const skillList = skills.slice(0, 6).join(', ')
  const titlePart = title ? `, ${title}` : ''
  const yearsPart = years ? ` with ${years}+ years of experience` : ''

  const employerSentence = employer
    ? ` I'm currently with ${employer}${title ? ` as a${/^[aeiou]/i.test(title) ? 'n' : ''} ${title}` : ''}.`
    : ''
  const highlightSentence = highlight ? ` For example, I've ${highlight}.` : ''
  const projectSentence = project ? ` One project I'm proud of: I ${project.charAt(0).toLowerCase() + project.slice(1)}.` : ''
  const educationSentence = education
    ? ` On the education side, I hold a ${education.degree}${education.institution ? ` from ${education.institution}` : ''}.`
    : ''

  if (summary) {
    // Long, ~1-minute version built from the resume's own summary paragraph. Employer and
    // education lead right after the name, then the summary/highlight/project fill in the rest.
    const written =
      `Hi, I'm ${namePart}.${employerSentence}${educationSentence} ${summary}${highlightSentence}${projectSentence}\n\n` +
      `That's a fuller, roughly one-minute introduction generated from your resume — ` +
      `feel free to trim it down or personalize it further before using it in an interview.`

    const spoken =
      `"Hi, I'm ${namePart}.${employerSentence}${educationSentence} ${summary}${highlightSentence}${projectSentence} ` +
      `That's a bit more about my background — happy to go deeper into any part of it."`

    return { written, spoken }
  }

  // Fallback: short version, for resumes with no distinct summary section.
  const skillsPart = skillList ? ` building applications using ${skillList}` : ' building software applications'

  const written =
    `Hi, I'm ${namePart}${titlePart}${yearsPart}${skillsPart}.${employerSentence}${educationSentence}${highlightSentence}${projectSentence}\n\n` +
    `That's a quick snapshot generated from your resume — feel free to edit any part of it before using it in an interview.`

  const spoken =
    `"Hi, I'm ${namePart}${titlePart ? ',' + titlePart.slice(1) : ''}${years ? ` with about ${years} years of experience` : ''}.` +
    `${skillList ? ` I mainly work with ${skillList}.` : ''}${employerSentence}${educationSentence}${highlightSentence}${projectSentence}` +
    ` That's a quick snapshot of my background — happy to go deeper into any of it."`

  return { written, spoken }
}

async function extractTextFromFile(file) {
  const arrayBuffer = await file.arrayBuffer()
  const name = file.name.toLowerCase()

  if (name.endsWith('.pdf') || file.type === 'application/pdf') {
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise
    let text = ''
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i)
      const content = await page.getTextContent()
      // getTextContent() has no notion of "lines" — reconstruct them from each item's
      // vertical position (transform[5]), since consecutive items on the same visual
      // line share (roughly) the same y-coordinate.
      let lastY = null
      for (const item of content.items) {
        const y = item.transform[5]
        if (lastY !== null && Math.abs(y - lastY) > 1) text += '\n'
        text += item.str
        lastY = y
      }
      text += '\n'
    }
    return text
  }

  if (name.endsWith('.docx') || file.type.includes('officedocument.wordprocessingml')) {
    const result = await mammoth.extractRawText({ arrayBuffer })
    return result.value
  }

  if (name.endsWith('.doc') || file.type === 'application/msword') {
    throw new Error('Legacy .doc files can\'t be parsed in the browser. Please save your resume as .docx or .pdf and try again.')
  }

  throw new Error('Unsupported file type. Please upload a .pdf or .docx resume.')
}

function ResumeUpload() {
  const [status, setStatus] = useState('idle') // idle | parsing | done | error
  const [error, setError] = useState('')
  const [rawText, setRawText] = useState('')
  const [intro, setIntro] = useState(null)
  const [showRaw, setShowRaw] = useState(false)
  const [copied, setCopied] = useState(false)
  const fileInputRef = useRef(null)

  async function handleFile(file) {
    if (!file) return
    setError('')
    setIntro(null)
    setRawText('')
    setCopied(false)

    if (file.size > RESUME_MAX_BYTES) {
      setStatus('error')
      setError(`"${file.name}" is ${(file.size / 1024 / 1024).toFixed(1)}MB — please upload a file under 5MB.`)
      return
    }

    setStatus('parsing')
    try {
      const text = await extractTextFromFile(file)
      if (!text.trim()) {
        throw new Error('Could not find any readable text in that file — is it a scanned/image-only PDF?')
      }
      const [highlight, secondBullet] = extractHighlights(text, 2)
      const fields = {
        name: extractName(text),
        title: extractTitle(text),
        years: extractYears(text),
        employer: extractEmployer(text),
        skills: extractSkills(text),
        summary: extractSummarySection(text),
        highlight,
        // Prefer a dedicated Projects section; fall back to a second, distinct experience bullet.
        project: extractProjectSection(text) || secondBullet || null,
        education: extractEducation(text),
      }
      setRawText(text)
      setIntro(generateSelfIntro(fields))
      setStatus('done')
    } catch (e) {
      setStatus('error')
      setError(e.message || 'Something went wrong reading that file.')
    }
  }

  function onDrop(e) {
    e.preventDefault()
    handleFile(e.dataTransfer.files?.[0])
  }

  function copySpoken() {
    if (!intro) return
    navigator.clipboard.writeText(intro.spoken).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <div className="resume-upload">
      <div className="resume-upload-intro">
        <h2>📄 Upload Resume → Get a Self Introduction</h2>
        <p>Upload your resume (PDF or Word, under 5MB) and get an auto-generated spoken self-introduction based on it.</p>
      </div>

      <div
        className={`resume-dropzone ${status === 'parsing' ? 'busy' : ''}`}
        onClick={() => fileInputRef.current?.click()}
        onDragOver={e => e.preventDefault()}
        onDrop={onDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.docx,.doc,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          style={{ display: 'none' }}
          onChange={e => handleFile(e.target.files?.[0])}
        />
        {status === 'parsing'
          ? <><span className="runner-spinner" /> Reading your resume…</>
          : <>⬆ Click or drop your resume here (.pdf or .docx, max 5MB)</>
        }
      </div>

      {status === 'error' && (
        <div className="resume-error">✗ {error}</div>
      )}

      {status === 'done' && intro && (
        <div className="resume-result">
          <div className="resume-result-block">
            <h3>Generated Self Introduction</h3>
            <p style={{ whiteSpace: 'pre-line' }}>{intro.written}</p>
          </div>

          <div className="resume-result-block">
            <div className="resume-result-header">
              <h3>Sample Interview Answer</h3>
              <button className="runner-external-link" onClick={copySpoken}>
                {copied ? '✓ Copied' : 'Copy ↗'}
              </button>
            </div>
            <p>{intro.spoken}</p>
          </div>

          <button className="resume-toggle-raw" onClick={() => setShowRaw(s => !s)}>
            {showRaw ? '▾ Hide' : '▸ Show'} extracted resume text (for checking accuracy)
          </button>
          {showRaw && <pre className="resume-raw-text">{rawText}</pre>}
        </div>
      )}
    </div>
  )
}

// ─── Main App ─────────────────────────────────────────────────────────────────

// These two topics are kept in questions.js as data (in case they're needed again),
// but are hidden from navigation now that resume upload replaces them.
const HIDDEN_TOPIC_IDS = ['self-intro', 'resume-walkthrough']
const RESUME_UPLOAD_TOPIC = { id: 'resume-upload', label: 'Upload Resume', icon: '📄', color: '#5b8def' }

export default function App() {
  const visibleTopics = useMemo(() => topics.filter(t => !HIDDEN_TOPIC_IDS.includes(t.id)), [])

  const [activeTopic, setActiveTopic] = useState(RESUME_UPLOAD_TOPIC.id)
  const [activeSubtopic, setActiveSubtopic] = useState(null)
  const [revealed, setRevealed] = useState({})
  const [search, setSearch] = useState('')
  const [viewMode, setViewMode] = useState('grid')
  const [modalIndex, setModalIndex] = useState(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const isResumeUpload = activeTopic === RESUME_UPLOAD_TOPIC.id
  const topic = isResumeUpload ? null : visibleTopics.find(t => t.id === activeTopic)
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
    setActiveTopic(id)
    if (id === RESUME_UPLOAD_TOPIC.id) {
      setActiveSubtopic(null)
    } else {
      const t = visibleTopics.find(t => t.id === id)
      setActiveSubtopic(t.subtopics[0].id)
    }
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

  const totalQuestions = visibleTopics.reduce(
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
          <div className="nav-group">
            <button
              className={`nav-topic ${isResumeUpload ? 'active' : ''}`}
              style={{ '--topic-color': RESUME_UPLOAD_TOPIC.color }}
              onClick={() => selectTopic(RESUME_UPLOAD_TOPIC.id)}
            >
              <span className="nav-icon">{RESUME_UPLOAD_TOPIC.icon}</span>
              <span className="nav-label">{RESUME_UPLOAD_TOPIC.label}</span>
            </button>
          </div>

          {visibleTopics.map(t => (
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

        {isResumeUpload ? (
          <ResumeUpload />
        ) : (
          <>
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
          </>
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
