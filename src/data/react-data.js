export const reactTopic = {
  id: 'react',
  label: 'React',
  icon: '⚛️',
  color: '#61dafb',
  subtopics: [
    {
      id: 'react-basics',
      label: 'React Basics',
      questions: [
        {
          id: 'r1',
          question: 'What is React?',
          answer: 'React is an open-source JavaScript library by Meta for building user interfaces using a component-based architecture. It uses a Virtual DOM to efficiently update only the changed parts of the real DOM. React follows a declarative style — you describe what the UI should look like for a given state, and React handles the updates.\n\n📌 Practical Example:\n// Functional component\nfunction Greeting({ name }) {\n  return <h1>Hello, {name}!</h1>;\n}\n\n// Usage\n<Greeting name="Amar" />',
        },
        {
          id: 'r2',
          question: 'What is Virtual DOM?',
          answer: 'The Virtual DOM is a lightweight in-memory representation of the real DOM. When state changes, React creates a new Virtual DOM tree, diffs it against the previous one (reconciliation), and only applies the minimal set of real DOM updates needed. This avoids expensive full-page re-renders.\n\n📌 Practical Example:\n// React re-renders only the changed <li> in a list\n// instead of rebuilding the entire <ul>\nfunction List({ items }) {\n  return (\n    <ul>\n      {items.map(item => <li key={item.id}>{item.name}</li>)}\n    </ul>\n  );\n}',
        },
        {
          id: 'r3',
          question: 'Difference between DOM and Virtual DOM?',
          answer: 'Real DOM: Slow to update — every change causes reflow and repaint of the browser layout. Direct manipulation is expensive at scale.\nVirtual DOM: In-memory JS object — cheap to create and diff. React batches changes and commits them to the real DOM in one efficient pass.\n\n📌 Practical Example:\n// Without React (real DOM — expensive)\ndocument.getElementById("count").textContent = newCount; // direct DOM manipulation\n\n// With React (Virtual DOM diff)\nsetCount(newCount); // React batches and applies minimal updates',
        },
        {
          id: 'r4',
          question: 'What is JSX?',
          answer: 'JSX (JavaScript XML) is a syntax extension that lets you write HTML-like markup inside JavaScript. Babel transpiles JSX to React.createElement() calls. JSX expressions must return a single root element and use camelCase for HTML attributes.\n\n📌 Practical Example:\n// JSX\nconst element = <h1 className="title">Hello {name}</h1>;\n\n// Compiled to:\nconst element = React.createElement("h1", { className: "title" }, "Hello ", name);\n\n// JSX rules\n// 1. Return one root: wrap in <div> or <>\n// 2. className not class\n// 3. JS expressions in {}\n// 4. Self-close empty tags: <img />',
        },
        {
          id: 'r5',
          question: 'Why use React?',
          answer: 'React offers component reusability, declarative UI, a large ecosystem, and excellent performance via Virtual DOM. It has one-way data flow for predictable state management. React Native allows sharing logic between web and mobile apps.\n\nKey advantages: Component-based (reusable, testable), fast (Virtual DOM), large community/ecosystem, hooks for clean functional code, React DevTools for debugging.',
        },
        {
          id: 'r6',
          question: 'What is a Component in React?',
          answer: 'A component is a reusable, self-contained piece of UI. Components accept props as input and return JSX. They can be functional (modern, preferred) or class-based (legacy).\n\n📌 Practical Example:\n// Functional component (modern)\nfunction ProductCard({ name, price, onAddToCart }) {\n  return (\n    <div className="card">\n      <h2>{name}</h2>\n      <p>${price}</p>\n      <button onClick={() => onAddToCart(name)}>Add to Cart</button>\n    </div>\n  );\n}',
        },
        {
          id: 'r7',
          question: 'Functional vs Class Component?',
          answer: 'Functional components are plain JS functions returning JSX. Since React 16.8, hooks allow them to use state and lifecycle — making class components mostly obsolete.\n\nClass components: require extends React.Component, have lifecycle methods, use this.state/this.props. More verbose.\nFunctional components: simpler, use hooks, no this keyword, easier to test.\n\n📌 Practical Example:\n// Class (legacy)\nclass Counter extends React.Component {\n  state = { count: 0 };\n  render() { return <button onClick={() => this.setState({ count: this.state.count + 1 })}>{this.state.count}</button>; }\n}\n\n// Functional (modern)\nfunction Counter() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(c => c + 1)}>{count}</button>;\n}',
        },
        {
          id: 'r8',
          question: 'What are Props?',
          answer: 'Props (properties) are read-only inputs passed from parent to child component. They allow components to be dynamic and reusable. Props are immutable — a child should never modify its own props.\n\n📌 Practical Example:\n// Parent passes props\n<UserCard name="Amar" role="Developer" avatar="/amar.jpg" />\n\n// Child receives props\nfunction UserCard({ name, role, avatar }) {\n  return (\n    <div>\n      <img src={avatar} alt={name} />\n      <h2>{name}</h2>\n      <p>{role}</p>\n    </div>\n  );\n}',
        },
        {
          id: 'r9',
          question: 'What is State?',
          answer: 'State is mutable data managed within a component. When state changes, React re-renders the component. State is private to the component unless explicitly lifted up or shared via Context/Redux.\n\n📌 Practical Example:\nfunction ShoppingCart() {\n  const [items, setItems] = useState([]);\n  const [total, setTotal] = useState(0);\n\n  const addItem = (item) => {\n    setItems(prev => [...prev, item]);\n    setTotal(prev => prev + item.price);\n  };\n\n  return <div>Items: {items.length} | Total: ${total}</div>;\n}',
        },
        {
          id: 'r10',
          question: 'Props vs State?',
          answer: 'Props: Passed from parent, read-only, external data. State: Managed internally, mutable, triggers re-render on change.\n\n• Props are like function arguments — passed in from outside.\n• State is like local variables — owned and controlled by the component.\n\n📌 Practical Example:\nfunction ProductList() {\n  const [filter, setFilter] = useState("all"); // STATE — owned by this component\n  return <ProductItem category={filter} onSelect={setFilter} />; // PROPS — passed down\n}\n\nfunction ProductItem({ category, onSelect }) {\n  // category and onSelect are PROPS — read-only here\n  return <button onClick={() => onSelect("electronics")}>{category}</button>;\n}',
        },
      ],
    },
    {
      id: 'react-hooks',
      label: 'React Hooks',
      questions: [
        {
          id: 'r11',
          question: 'What is useState?',
          answer: 'useState is a hook that adds local state to a functional component. It returns an array: [currentValue, setterFunction]. The setter function triggers a re-render with the new value. You can use the functional form of the setter when new state depends on old state.\n\n📌 Practical Example:\nfunction Toggle() {\n  const [isOn, setIsOn] = useState(false);\n  return (\n    <button onClick={() => setIsOn(prev => !prev)}>\n      {isOn ? "ON" : "OFF"}\n    </button>\n  );\n}',
        },
        {
          id: 'r12',
          question: 'What is useEffect?',
          answer: 'useEffect runs side effects (data fetching, subscriptions, DOM manipulation) after render. The dependency array controls when it runs: empty [] = once on mount; [dep] = on dep change; no array = every render. Return a cleanup function to avoid memory leaks.\n\n📌 Practical Example:\nuseEffect(() => {\n  const controller = new AbortController();\n  fetch(`/api/users/${id}`, { signal: controller.signal })\n    .then(r => r.json())\n    .then(setUser)\n    .catch(() => {});\n  return () => controller.abort(); // cleanup\n}, [id]); // re-runs when id changes',
        },
        {
          id: 'r13',
          question: 'What is useMemo?',
          answer: 'useMemo memoizes the result of an expensive calculation — only recomputes when its dependencies change. Use it to avoid recalculating costly operations on every render.\n\n📌 Practical Example:\nfunction ProductList({ products, filterText }) {\n  // Only recomputes when products or filterText changes\n  const filtered = useMemo(\n    () => products.filter(p => p.name.toLowerCase().includes(filterText.toLowerCase())),\n    [products, filterText]\n  );\n\n  return <ul>{filtered.map(p => <li key={p.id}>{p.name}</li>)}</ul>;\n}',
        },
        {
          id: 'r14',
          question: 'What is useCallback?',
          answer: 'useCallback memoizes a function — returns the same function reference between renders unless dependencies change. Used to prevent child components wrapped in React.memo from re-rendering due to new function references.\n\n📌 Practical Example:\nfunction Parent() {\n  const [count, setCount] = useState(0);\n\n  // Without useCallback: new function on every render → Child re-renders\n  // With useCallback: same reference → Child skips re-render\n  const handleClick = useCallback(() => {\n    console.log("clicked");\n  }, []); // no deps — never changes\n\n  return <MemoizedChild onClick={handleClick} />;\n}',
        },
        {
          id: 'r15',
          question: 'What is useRef?',
          answer: 'useRef returns a mutable ref object whose .current property persists across renders without causing re-renders. Used for: accessing DOM elements directly, storing mutable values (timers, previous values) without triggering re-renders.\n\n📌 Practical Example:\nfunction FocusInput() {\n  const inputRef = useRef(null);\n\n  useEffect(() => {\n    inputRef.current.focus(); // access DOM element\n  }, []);\n\n  return <input ref={inputRef} type="text" />;\n}\n\n// Store interval ID without re-render\nconst timerRef = useRef(null);\nconst start = () => { timerRef.current = setInterval(tick, 1000); };\nconst stop = () => clearInterval(timerRef.current);',
        },
        {
          id: 'r16',
          question: 'What is useContext?',
          answer: 'useContext reads a React Context value without prop drilling. The component subscribes to the context and re-renders when the context value changes.\n\n📌 Practical Example:\nconst ThemeContext = createContext("light");\n\n// Provider at top of tree\nfunction App() {\n  const [theme, setTheme] = useState("dark");\n  return (\n    <ThemeContext.Provider value={{ theme, setTheme }}>\n      <Dashboard />\n    </ThemeContext.Provider>\n  );\n}\n\n// Any nested component can consume it\nfunction Button() {\n  const { theme } = useContext(ThemeContext);\n  return <button className={theme}>Click</button>;\n}',
        },
        {
          id: 'r17',
          question: 'What is useReducer?',
          answer: 'useReducer manages complex state transitions via a reducer function (like Redux). Preferred over useState when: state has multiple sub-values, next state depends on previous, or state transitions are complex.\n\n📌 Practical Example:\nconst reducer = (state, action) => {\n  switch (action.type) {\n    case "INCREMENT": return { count: state.count + 1 };\n    case "DECREMENT": return { count: state.count - 1 };\n    case "RESET": return { count: 0 };\n    default: return state;\n  }\n};\n\nfunction Counter() {\n  const [state, dispatch] = useReducer(reducer, { count: 0 });\n  return (\n    <div>\n      <p>{state.count}</p>\n      <button onClick={() => dispatch({ type: "INCREMENT" })}>+</button>\n      <button onClick={() => dispatch({ type: "RESET" })}>Reset</button>\n    </div>\n  );\n}',
        },
        {
          id: 'r18',
          question: 'What is useLayoutEffect?',
          answer: 'useLayoutEffect fires synchronously after all DOM mutations but before the browser paints. Use it when you need to read DOM layout (getBoundingClientRect) and synchronously re-render to avoid visual flicker. For most cases, useEffect is preferred.\n\n📌 Practical Example:\nfunction Tooltip({ target }) {\n  const tooltipRef = useRef(null);\n  const [pos, setPos] = useState({ top: 0 });\n\n  useLayoutEffect(() => {\n    // Measure DOM before paint to prevent flicker\n    const rect = target.current.getBoundingClientRect();\n    setPos({ top: rect.bottom + 8 });\n  }, [target]);\n\n  return <div ref={tooltipRef} style={pos} className="tooltip" />;\n}',
        },
        {
          id: 'r19',
          question: 'What is useImperativeHandle?',
          answer: 'useImperativeHandle customizes the ref value exposed to parent components when using forwardRef. It lets a child component expose only specific methods rather than the full DOM element.\n\n📌 Practical Example:\nconst CustomInput = forwardRef((props, ref) => {\n  const inputRef = useRef();\n\n  useImperativeHandle(ref, () => ({\n    focus: () => inputRef.current.focus(),\n    clear: () => { inputRef.current.value = ""; },\n    // DOM methods not exposed — parent can only call focus() and clear()\n  }));\n\n  return <input ref={inputRef} {...props} />;\n});\n\n// Parent usage\nconst ref = useRef();\n<CustomInput ref={ref} />\nref.current.focus(); // ✓\nref.current.select(); // ✗ not exposed',
        },
        {
          id: 'r20',
          question: 'React Hooks Rules?',
          answer: 'Rules of Hooks:\n1. Only call hooks at the top level — not inside loops, conditions, or nested functions.\n2. Only call hooks from React function components or custom hooks — not regular JS functions.\n\nReason: React relies on hook call order to associate state with the right hook between renders.\n\n📌 Practical Example:\n// BAD — conditional hook\nif (condition) {\n  const [val, setVal] = useState(""); // violates rule 1\n}\n\n// GOOD — always called\nconst [val, setVal] = useState("");\nif (condition) { setVal("something"); } // set state inside condition is fine\n\n// Use ESLint plugin: eslint-plugin-react-hooks to catch violations at build time',
        },
      ],
    },
    {
      id: 'react-patterns',
      label: 'React Patterns',
      questions: [
        {
          id: 'r21',
          question: 'What is React Fragment?',
          answer: 'React Fragment lets you group elements without adding an extra DOM node. Use <React.Fragment> or the shorthand <> </> syntax. Useful when returning multiple elements from a component.\n\n📌 Practical Example:\n// Without Fragment — extra div in DOM\nreturn <div><h1>Title</h1><p>Text</p></div>;\n\n// With Fragment — no extra DOM node\nreturn <><h1>Title</h1><p>Text</p></>;\n\n// Named Fragment — needed when using key prop (e.g., in a list)\nreturn items.map(item => (\n  <React.Fragment key={item.id}>\n    <dt>{item.term}</dt>\n    <dd>{item.definition}</dd>\n  </React.Fragment>\n));',
        },
        {
          id: 'r22',
          question: 'What are Controlled Components?',
          answer: 'A controlled component is a form element whose value is controlled by React state. The component renders the state value and updates state on change — React is the "single source of truth".\n\n📌 Practical Example:\nfunction LoginForm() {\n  const [email, setEmail] = useState("");\n  const [password, setPassword] = useState("");\n\n  const handleSubmit = (e) => {\n    e.preventDefault();\n    login(email, password);\n  };\n\n  return (\n    <form onSubmit={handleSubmit}>\n      <input value={email} onChange={e => setEmail(e.target.value)} type="email" />\n      <input value={password} onChange={e => setPassword(e.target.value)} type="password" />\n      <button type="submit">Login</button>\n    </form>\n  );\n}',
        },
        {
          id: 'r23',
          question: 'What are Uncontrolled Components?',
          answer: 'Uncontrolled components store their own state in the DOM. You access the value using refs instead of React state. Useful for file inputs or integrating non-React libraries.\n\n📌 Practical Example:\nfunction FileUpload() {\n  const fileRef = useRef(null);\n\n  const handleSubmit = (e) => {\n    e.preventDefault();\n    const file = fileRef.current.files[0];\n    uploadFile(file);\n  };\n\n  return (\n    <form onSubmit={handleSubmit}>\n      <input ref={fileRef} type="file" />\n      <button type="submit">Upload</button>\n    </form>\n  );\n}\n\n// Prefer controlled components for most form elements\n// Use uncontrolled for file inputs and performance-critical cases',
        },
        {
          id: 'r24',
          question: 'What is Lifting State Up?',
          answer: 'Lifting state up means moving state to the closest common ancestor of components that need to share it. The ancestor owns the state and passes it down via props.\n\n📌 Practical Example:\n// Both TemperatureInput components need the same value\nfunction Calculator() {\n  const [celsius, setCelsius] = useState(0); // state lifted here\n\n  return (\n    <div>\n      <TemperatureInput scale="c" value={celsius} onChange={setCelsius} />\n      <TemperatureInput scale="f" value={celsius * 9/5 + 32} onChange={f => setCelsius((f - 32) * 5/9)} />\n    </div>\n  );\n}',
        },
        {
          id: 'r25',
          question: 'What is Prop Drilling?',
          answer: 'Prop drilling is passing props through multiple intermediate components that don\'t use the data themselves — just passing it down to a deeply nested child. This creates maintenance problems when the chain grows long.\n\n📌 Practical Example:\n// Problem: user prop passed through 3 levels unnecessarily\nfunction App() {\n  const user = useAuth();\n  return <Page user={user} />; // Page doesn\'t use user\n}\nfunction Page({ user }) {\n  return <Header user={user} />; // Header doesn\'t use user\n}\nfunction Header({ user }) {\n  return <Avatar user={user} />; // Avatar finally uses it\n}\n// Solution: Context API, Redux, or Zustand',
        },
        {
          id: 'r26',
          question: 'How to avoid Prop Drilling?',
          answer: 'Solutions to prop drilling:\n1. Context API — for global/shared state (theme, auth, locale)\n2. Redux / Zustand / Jotai — for complex global state\n3. Component composition — pass components (not data) as props\n\n📌 Practical Example (Context):\nconst UserContext = createContext(null);\n\nfunction App() {\n  const user = useAuth();\n  return (\n    <UserContext.Provider value={user}>\n      <Page /> {/* no prop needed */}\n    </UserContext.Provider>\n  );\n}\n\nfunction Avatar() {\n  const user = useContext(UserContext); // reads directly, no drilling\n  return <img src={user.avatar} />;\n}',
        },
        {
          id: 'r27',
          question: 'What is Context API?',
          answer: 'Context API provides a way to share values between components without prop drilling. Create a context, wrap components in a Provider, and consume it with useContext. Best for low-frequency updates (theme, auth, locale).\n\n📌 Practical Example:\n// 1. Create context\nconst AuthContext = createContext(null);\n\n// 2. Provider\nfunction AuthProvider({ children }) {\n  const [user, setUser] = useState(null);\n  const login = async (creds) => { const u = await authApi(creds); setUser(u); };\n  const logout = () => setUser(null);\n  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;\n}\n\n// 3. Custom hook for clean consumption\nconst useAuth = () => useContext(AuthContext);\n\n// 4. Usage anywhere in tree\nfunction NavBar() {\n  const { user, logout } = useAuth();\n  return user ? <button onClick={logout}>Logout {user.name}</button> : <LoginLink />;\n}',
        },
        {
          id: 'r28',
          question: 'What is Memoization in React?',
          answer: 'Memoization caches the result of expensive computations or component renders to avoid redundant work. React provides React.memo (components), useMemo (values), and useCallback (functions).\n\nUse memoization when: a component renders frequently with the same props, a computation is expensive, or passing callbacks to memoized children.\n\n📌 Practical Example:\n// React.memo — skip re-render if props unchanged\nconst ExpensiveChart = React.memo(({ data }) => {\n  return <Chart data={data} />;\n});\n\n// useMemo — cache expensive calculation\nconst stats = useMemo(() => computeStats(data), [data]);\n\n// Don\'t over-memoize: profiling first, then optimize',
        },
        {
          id: 'r29',
          question: 'What is React.memo?',
          answer: 'React.memo is a higher-order component that skips re-rendering a functional component if its props haven\'t changed (shallow comparison). Equivalent to PureComponent for class components.\n\n📌 Practical Example:\nconst ProductRow = React.memo(function ProductRow({ product, onSelect }) {\n  console.log("Rendering:", product.name); // only logs when product changes\n  return (\n    <tr onClick={() => onSelect(product.id)}>\n      <td>{product.name}</td>\n      <td>${product.price}</td>\n    </tr>\n  );\n});\n\n// Custom comparison function\nconst ProductRow = React.memo(ProductRowComponent, (prev, next) => {\n  return prev.product.id === next.product.id && prev.product.price === next.product.price;\n});',
        },
        {
          id: 'r30',
          question: 'What is Higher Order Component (HOC)?',
          answer: 'A Higher Order Component is a function that takes a component and returns a new enhanced component. HOCs add cross-cutting behavior (auth, logging, theming) without modifying the original component. Largely replaced by hooks in modern React.\n\n📌 Practical Example:\n// withAuth HOC — redirects unauthenticated users\nfunction withAuth(WrappedComponent) {\n  return function AuthenticatedComponent(props) {\n    const { user } = useAuth();\n    if (!user) return <Navigate to="/login" />;\n    return <WrappedComponent {...props} user={user} />;\n  };\n}\n\n// Usage\nconst ProtectedDashboard = withAuth(Dashboard);\n\n// Modern equivalent — custom hook\nfunction Dashboard() {\n  const { user } = useRequireAuth(); // hook handles redirect\n  return <div>Welcome {user.name}</div>;\n}',
        },
        {
          id: 'r31',
          question: 'What is a Custom Hook?',
          answer: 'A custom hook is a JavaScript function starting with "use" that calls other hooks. They let you extract and reuse stateful logic between components without changing the component hierarchy.\n\n📌 Practical Example:\n// Custom hook: useFetch\nfunction useFetch(url) {\n  const [data, setData] = useState(null);\n  const [loading, setLoading] = useState(true);\n  const [error, setError] = useState(null);\n\n  useEffect(() => {\n    setLoading(true);\n    fetch(url)\n      .then(r => r.json())\n      .then(d => { setData(d); setLoading(false); })\n      .catch(e => { setError(e); setLoading(false); });\n  }, [url]);\n\n  return { data, loading, error };\n}\n\n// Usage in any component\nfunction UserProfile({ id }) {\n  const { data: user, loading } = useFetch(`/api/users/${id}`);\n  if (loading) return <Spinner />;\n  return <div>{user.name}</div>;\n}',
        },
        {
          id: 'r32',
          question: 'What is ForwardRef?',
          answer: 'forwardRef allows a component to forward a ref received from its parent to a child DOM element or component. Used when a parent needs direct access to a child\'s DOM node.\n\n📌 Practical Example:\nconst FancyInput = forwardRef(function FancyInput(props, ref) {\n  return <input ref={ref} className="fancy-input" {...props} />;\n});\n\n// Parent can now access the DOM input directly\nfunction Form() {\n  const inputRef = useRef(null);\n\n  useEffect(() => {\n    inputRef.current.focus(); // accesses the actual <input>\n  }, []);\n\n  return <FancyInput ref={inputRef} placeholder="Type here" />;\n}',
        },
        {
          id: 'r33',
          question: 'What is Strict Mode in React?',
          answer: 'React.StrictMode is a development-only tool that highlights potential issues. It intentionally double-invokes render/lifecycle functions to detect side effects, warns about deprecated APIs, and helps find unexpected side effects.\n\n📌 Practical Example:\n// In main.jsx / index.js\nreactDOM.createRoot(document.getElementById("root")).render(\n  <React.StrictMode>\n    <App />\n  </React.StrictMode>\n);\n\n// Effects: in development mode, Strict Mode will:\n// 1. Call useState initializer twice\n// 2. Call functional component body twice\n// 3. Call useEffect setup/cleanup twice\n// Purpose: catch impure renders and incorrect cleanup early\n// Has no effect in production builds',
        },
        {
          id: 'r34',
          question: 'What is Portals in React?',
          answer: 'React Portals render children outside the parent component\'s DOM hierarchy while maintaining the React event bubbling tree. Useful for modals, tooltips, and dropdowns that need to escape overflow:hidden or z-index constraints.\n\n📌 Practical Example:\nfunction Modal({ children, onClose }) {\n  return ReactDOM.createPortal(\n    <div className="modal-overlay" onClick={onClose}>\n      <div className="modal-content" onClick={e => e.stopPropagation()}>\n        {children}\n      </div>\n    </div>,\n    document.getElementById("modal-root") // renders outside main root\n  );\n}\n\n// Even though Modal renders in #modal-root, events bubble through\n// the React tree to the component that rendered Modal',
        },
        {
          id: 'r35',
          question: 'What is Context Provider and Context Consumer?',
          answer: 'Context Provider wraps a component tree and supplies a value to all descendants. Context Consumer (legacy API) reads that value — replaced by useContext hook in modern React.\n\n📌 Practical Example:\nconst CartContext = createContext({ items: [], addItem: () => {} });\n\n// Provider — owns and supplies the value\nfunction CartProvider({ children }) {\n  const [items, setItems] = useState([]);\n  const addItem = (item) => setItems(prev => [...prev, item]);\n  return (\n    <CartContext.Provider value={{ items, addItem }}>\n      {children}\n    </CartContext.Provider>\n  );\n}\n\n// Consumer (legacy — avoid in new code)\n<CartContext.Consumer>\n  {({ items }) => <span>Cart ({items.length})</span>}\n</CartContext.Consumer>\n\n// Modern: useContext hook\nconst { items } = useContext(CartContext);',
        },
      ],
    },
    {
      id: 'react-state',
      label: 'State Management',
      questions: [
        {
          id: 'r36',
          question: 'What is Redux?',
          answer: 'Redux is a predictable state management library based on the Flux pattern. It uses a single global store, actions to describe changes, and pure reducer functions to apply them. State is immutable — reducers return new state objects.\n\n📌 Practical Example:\n// Store → State → UI → Action → Reducer → Store\n// State flows in one direction, making debugging predictable\n\n// Action\nconst INCREMENT = { type: "counter/increment" };\n\n// Reducer\nfunction counterReducer(state = 0, action) {\n  switch (action.type) {\n    case "counter/increment": return state + 1;\n    default: return state;\n  }\n}\n\n// Store\nconst store = createStore(counterReducer);\nstore.dispatch(INCREMENT);\nconsole.log(store.getState()); // 1',
        },
        {
          id: 'r37',
          question: 'Why Redux?',
          answer: 'Redux solves: prop drilling, unpredictable state mutations, shared state across unrelated components, and difficulty debugging state changes. Redux DevTools lets you time-travel through state changes. Best for large apps with complex shared state.\n\nWhen NOT to use Redux: small apps, local component state, when Context API is sufficient.',
        },
        {
          id: 'r38',
          question: 'What are Actions in Redux?',
          answer: 'Actions are plain JavaScript objects with a type property that describe what happened in the app. They are dispatched to the store and processed by reducers. Actions can carry additional data in a payload field.\n\n📌 Practical Example:\n// Action types (constants)\nconst ADD_TO_CART = "cart/addItem";\nconst REMOVE_FROM_CART = "cart/removeItem";\n\n// Action creators\nconst addToCart = (product) => ({ type: ADD_TO_CART, payload: product });\nconst removeFromCart = (id) => ({ type: REMOVE_FROM_CART, payload: id });\n\n// Dispatch\nstore.dispatch(addToCart({ id: 1, name: "Laptop", price: 999 }));\n\n// With Redux Toolkit createAction\nconst addItem = createAction("cart/addItem");\nstore.dispatch(addItem({ id: 1, name: "Laptop" }));',
        },
        {
          id: 'r39',
          question: 'What are Reducers in Redux?',
          answer: 'Reducers are pure functions that take the current state and an action, and return a new state. They must be pure (no side effects), deterministic (same input = same output), and must not mutate the existing state.\n\n📌 Practical Example:\n// Pure reducer — returns new state, never mutates\nfunction cartReducer(state = [], action) {\n  switch (action.type) {\n    case "cart/addItem":\n      return [...state, action.payload]; // new array\n    case "cart/removeItem":\n      return state.filter(item => item.id !== action.payload);\n    case "cart/clear":\n      return [];\n    default:\n      return state;\n  }\n}',
        },
        {
          id: 'r40',
          question: 'What is Store in Redux?',
          answer: 'The Redux store holds the entire application state tree. It provides getState() to read state, dispatch(action) to update state, and subscribe(listener) to listen for changes. There is only one store in a Redux app.\n\n📌 Practical Example:\nimport { configureStore } from "@reduxjs/toolkit";\nimport cartReducer from "./cartSlice";\nimport userReducer from "./userSlice";\n\nconst store = configureStore({\n  reducer: {\n    cart: cartReducer,\n    user: userReducer,\n  },\n  devTools: process.env.NODE_ENV !== "production",\n});\n\nexport type RootState = ReturnType<typeof store.getState>;\nexport default store;',
        },
        {
          id: 'r41',
          question: 'What is Redux Toolkit?',
          answer: 'Redux Toolkit (RTK) is the official, opinionated way to write Redux code. It reduces boilerplate with createSlice (combines actions + reducer), createAsyncThunk (async actions), and configureStore (auto-adds devTools, thunk middleware).\n\n📌 Practical Example:\nconst cartSlice = createSlice({\n  name: "cart",\n  initialState: { items: [], total: 0 },\n  reducers: {\n    addItem: (state, action) => {\n      state.items.push(action.payload); // immer allows mutation\n      state.total += action.payload.price;\n    },\n    removeItem: (state, action) => {\n      state.items = state.items.filter(i => i.id !== action.payload);\n    },\n  },\n});\n\nexport const { addItem, removeItem } = cartSlice.actions;\nexport default cartSlice.reducer;',
        },
        {
          id: 'r42',
          question: 'What is Middleware in Redux?',
          answer: 'Middleware intercepts actions between dispatch and the reducer. It can log, handle async operations, modify actions, or stop them. Middleware is composed with applyMiddleware().\n\n📌 Practical Example:\n// Custom logger middleware\nconst loggerMiddleware = store => next => action => {\n  console.log("Dispatching:", action);\n  const result = next(action); // call next middleware or reducer\n  console.log("Next state:", store.getState());\n  return result;\n};\n\n// Configured automatically in RTK configureStore\nconst store = configureStore({\n  reducer: rootReducer,\n  middleware: (getDefault) => getDefault().concat(loggerMiddleware),\n});',
        },
        {
          id: 'r43',
          question: 'What is Thunk in Redux?',
          answer: 'Redux Thunk is middleware that allows action creators to return functions (instead of plain objects). These functions receive dispatch and getState, enabling async operations (API calls) before dispatching actions.\n\n📌 Practical Example:\n// Thunk action creator (with RTK createAsyncThunk)\nconst fetchProducts = createAsyncThunk("products/fetchAll", async (_, { rejectWithValue }) => {\n  try {\n    const res = await fetch("/api/products");\n    return await res.json();\n  } catch (err) {\n    return rejectWithValue(err.message);\n  }\n});\n\n// Handle in slice\nextraReducers: (builder) => {\n  builder\n    .addCase(fetchProducts.pending, (state) => { state.loading = true; })\n    .addCase(fetchProducts.fulfilled, (state, action) => {\n      state.loading = false;\n      state.items = action.payload;\n    })\n    .addCase(fetchProducts.rejected, (state) => { state.loading = false; });\n}',
        },
        {
          id: 'r44',
          question: 'What is Redux Saga?',
          answer: 'Redux Saga is a middleware library for managing complex async side effects using ES6 generator functions. It provides powerful effects like takeLatest, call, put, select, and all for orchestrating async flows.\n\n📌 Practical Example:\nimport { call, put, takeLatest } from "redux-saga/effects";\n\nfunction* fetchProductsSaga(action) {\n  try {\n    const products = yield call(api.getProducts, action.payload);\n    yield put({ type: "products/loaded", payload: products });\n  } catch (e) {\n    yield put({ type: "products/loadFailed", error: e.message });\n  }\n}\n\nfunction* watchFetchProducts() {\n  yield takeLatest("products/fetch", fetchProductsSaga); // cancel prev request on new dispatch\n}\n\n// Saga vs Thunk: Saga is more powerful but complex; Thunk is simpler and sufficient for most cases',
        },
      ],
    },
    {
      id: 'react-router',
      label: 'React Router',
      questions: [
        {
          id: 'r45',
          question: 'What is React Router?',
          answer: 'React Router is the standard routing library for React applications. It enables navigation between views, handles browser history, and supports dynamic route parameters. React Router v6 uses a declarative <Routes>/<Route> API.\n\n📌 Practical Example:\nimport { BrowserRouter, Routes, Route, Link } from "react-router-dom";\n\nfunction App() {\n  return (\n    <BrowserRouter>\n      <nav>\n        <Link to="/">Home</Link>\n        <Link to="/products">Products</Link>\n      </nav>\n      <Routes>\n        <Route path="/" element={<Home />} />\n        <Route path="/products" element={<ProductList />} />\n        <Route path="/products/:id" element={<ProductDetail />} />\n        <Route path="*" element={<NotFound />} />\n      </Routes>\n    </BrowserRouter>\n  );\n}',
        },
        {
          id: 'r46',
          question: 'Explain BrowserRouter.',
          answer: 'BrowserRouter uses the HTML5 history API (pushState, replaceState) to keep UI in sync with the URL. The URL looks clean (/products/1) rather than hash-based (#/products/1). Requires server-side configuration to handle direct URL access.\n\n📌 Practical Example:\n// BrowserRouter — uses real URLs\n<BrowserRouter>  // URL: https://myapp.com/dashboard\n\n// HashRouter — uses URL hash (no server config needed)\n<HashRouter>  // URL: https://myapp.com/#/dashboard\n\n// MemoryRouter — URL not in browser address bar (testing, React Native)\n<MemoryRouter>\n\n// For most production web apps: BrowserRouter\n// For static file hosting without server config: HashRouter',
        },
        {
          id: 'r47',
          question: 'Explain Routes and Route in React Router v6.',
          answer: '<Routes> is the container that renders the first <Route> that matches the current URL. Each <Route> maps a path to a component. Routes replace the old Switch component from v5.\n\n📌 Practical Example:\n<Routes>\n  {/* Exact match */}\n  <Route path="/" element={<Home />} />\n\n  {/* Nested routes */}\n  <Route path="/admin" element={<AdminLayout />}>\n    <Route index element={<AdminDashboard />} />\n    <Route path="users" element={<AdminUsers />} />\n    <Route path="settings" element={<AdminSettings />} />\n  </Route>\n\n  {/* Protected route */}\n  <Route path="/profile" element={\n    <RequireAuth><Profile /></RequireAuth>\n  } />\n</Routes>',
        },
        {
          id: 'r48',
          question: 'Explain Route Parameters in React Router.',
          answer: 'Route parameters are dynamic URL segments defined with a colon (:). Access them with the useParams hook. Multiple parameters are supported in a single path.\n\n📌 Practical Example:\n// Define route\n<Route path="/orders/:orderId/items/:itemId" element={<OrderItem />} />\n\n// Read params in component\nfunction OrderItem() {\n  const { orderId, itemId } = useParams();\n  const { data } = useFetch(`/api/orders/${orderId}/items/${itemId}`);\n  return <div>Order: {orderId} | Item: {itemId}</div>;\n}\n\n// Query params — use useSearchParams\nfunction ProductList() {\n  const [searchParams, setSearchParams] = useSearchParams();\n  const category = searchParams.get("category");\n  return <button onClick={() => setSearchParams({ category: "books" })}>Books</button>;\n}',
        },
        {
          id: 'r49',
          question: 'What is Lazy Loading in React?',
          answer: 'Lazy loading delays importing a component until it is needed, reducing initial bundle size. Use React.lazy() with dynamic import() and wrap in Suspense to show a fallback while loading.\n\n📌 Practical Example:\n// Instead of: import AdminPanel from "./AdminPanel";\n// Lazy load:\nconst AdminPanel = lazy(() => import("./AdminPanel"));\nconst Dashboard = lazy(() => import("./Dashboard"));\n\nfunction App() {\n  return (\n    <Suspense fallback={<LoadingSpinner />}>\n      <Routes>\n        <Route path="/dashboard" element={<Dashboard />} />\n        <Route path="/admin" element={<AdminPanel />} />\n      </Routes>\n    </Suspense>\n  );\n}\n// AdminPanel JS only downloaded when /admin route is visited',
        },
        {
          id: 'r50',
          question: 'What is Suspense in React?',
          answer: 'Suspense lets components "wait" for something before rendering — lazy-loaded components or async data (React 18+). It shows a fallback UI (spinner, skeleton) while the child is loading.\n\n📌 Practical Example:\n// Suspense with lazy loading\n<Suspense fallback={<Skeleton />}>\n  <LazyComponent />\n</Suspense>\n\n// Suspense with React 18 data fetching (experimental)\n<Suspense fallback={<Spinner />}>\n  <UserProfile userId={id} /> {/* throws Promise when data not ready */}\n</Suspense>\n\n// Nested Suspense boundaries for granular loading states\n<Suspense fallback={<PageSkeleton />}>\n  <Header />\n  <Suspense fallback={<FeedSkeleton />}>\n    <Feed />\n  </Suspense>\n</Suspense>',
        },
        {
          id: 'r51',
          question: 'What is Code Splitting?',
          answer: 'Code splitting breaks the JavaScript bundle into smaller chunks loaded on demand. React.lazy + dynamic import() splits by route or component. Reduces Time to Interactive (TTI) since users only download what they need.\n\n📌 Practical Example:\n// Route-based splitting (most common)\nconst Home = lazy(() => import("./pages/Home"));\nconst Cart = lazy(() => import("./pages/Cart"));\nconst Checkout = lazy(() => import("./pages/Checkout"));\n\n// Component-based splitting\nconst HeavyChart = lazy(() => import("./components/HeavyChart"));\n\nfunction Dashboard() {\n  const [showChart, setShowChart] = useState(false);\n  return (\n    <div>\n      <button onClick={() => setShowChart(true)}>Show Chart</button>\n      {showChart && (\n        <Suspense fallback={<ChartSkeleton />}>\n          <HeavyChart data={data} />\n        </Suspense>\n      )}\n    </div>\n  );\n}',
        },
      ],
    },
    {
      id: 'react-performance',
      label: 'Performance & Core',
      questions: [
        {
          id: 'r52',
          question: 'What is Reconciliation in React?',
          answer: 'Reconciliation is React\'s algorithm for diffing the old Virtual DOM tree against the new one after a state change. React minimizes actual DOM operations by: only updating changed elements, treating component types as hints (different type = unmount/remount), and using keys to identify list items.\n\n📌 Rules:\n1. Same component type at same position → update props, reuse DOM\n2. Different component type → unmount old, mount new\n3. Lists without keys → React can\'t efficiently diff — add keys\n\n// Two virtual trees — React diffs and applies minimal DOM changes\nOld: <ul><li>A</li><li>B</li></ul>\nNew: <ul><li>A</li><li>B</li><li>C</li></ul>\nChange: append one <li> only',
        },
        {
          id: 'r53',
          question: 'What are Keys in React?',
          answer: 'Keys help React identify which items in a list changed, were added, or removed. Keys must be unique among siblings and stable across renders.\n\n📌 Practical Example:\n// BAD — using index as key (causes bugs on reorder/insert)\n{items.map((item, i) => <ListItem key={i} item={item} />)}\n\n// GOOD — use stable unique ID\n{items.map(item => <ListItem key={item.id} item={item} />)}\n\n// Why index is bad:\n// If you delete item[1], item[2] becomes key=1\n// React thinks item[2] is the same as old item[1] — wrong!\n// Causes state/animation glitches',
        },
        {
          id: 'r54',
          question: 'Why are Keys important?',
          answer: 'Keys enable React to perform efficient list reconciliation. Without keys, React falls back to positional comparison — which causes incorrect component reuse, stale state in list items, and poor performance.\n\n📌 Example of bug without proper keys:\nconst [list, setList] = useState(["Apple", "Banana", "Cherry"]);\n// Remove "Banana" → without key, React maps:\n// pos 0: "Apple" (same) → reuse\n// pos 1: "Cherry" (changed from "Banana") → update text\n// pos 2: removed\n// With key={item}: React correctly identifies "Banana" was removed,\n// and Cherry maintains its original DOM node',
        },
        {
          id: 'r55',
          question: 'What is a Synthetic Event in React?',
          answer: 'React wraps native browser events in a SyntheticEvent — a cross-browser wrapper that normalizes the event API. In React 17+, events are no longer pooled (reused), so you can access event properties asynchronously.\n\n📌 Practical Example:\nfunction Form() {\n  const handleSubmit = (e) => {\n    e.preventDefault(); // works same across browsers\n    e.stopPropagation(); // stop bubbling\n    console.log(e.target.value); // normalized API\n    // React 17+: event not pooled, safe to use in async\n    setTimeout(() => console.log(e.target.value), 100); // works\n  };\n  return <form onSubmit={handleSubmit}><input /><button>Submit</button></form>;\n}',
        },
        {
          id: 'r56',
          question: 'Event Handling in React?',
          answer: 'React uses camelCase event handlers (onClick, onChange) as props. Handlers receive the SyntheticEvent. React uses event delegation — it attaches one listener at the root instead of per-element.\n\n📌 Practical Example:\nfunction App() {\n  // Arrow function in JSX — creates new function each render (fine for most cases)\n  <button onClick={() => handleClick(id)}>Click</button>\n\n  // useCallback for memoized handler\n  const handleClick = useCallback((id) => deleteItem(id), []);\n  <button onClick={() => handleClick(id)}>Delete</button>\n\n  // Event delegation — React attaches to root\n  // Avoids memory leaks from many individual listeners\n\n  // Prevent default\n  const handleLink = (e) => { e.preventDefault(); navigate("/dashboard"); };\n  <a href="/dashboard" onClick={handleLink}>Dashboard</a>\n}',
        },
        {
          id: 'r57',
          question: 'What is Conditional Rendering in React?',
          answer: 'Conditional rendering renders different JSX based on conditions. Common patterns: ternary operator, logical && operator, early return, or switch statement.\n\n📌 Practical Example:\nfunction UserStatus({ user, loading, error }) {\n  // Early return\n  if (loading) return <Spinner />;\n  if (error) return <ErrorMessage error={error} />;\n  if (!user) return null; // render nothing\n\n  return (\n    <div>\n      {/* Ternary */}\n      {user.isPremium ? <PremiumBadge /> : <UpgradeButton />}\n\n      {/* Logical AND — renders only if truthy */}\n      {user.notifications.length > 0 && <NotificationBell count={user.notifications.length} />}\n    </div>\n  );\n}',
        },
        {
          id: 'r58',
          question: 'What is List Rendering in React?',
          answer: 'List rendering maps an array to JSX elements. Always provide a unique key prop. For large lists, use windowing (react-window) to render only visible items.\n\n📌 Practical Example:\nfunction ProductGrid({ products }) {\n  if (products.length === 0) return <EmptyState />;\n\n  return (\n    <ul className="grid">\n      {products.map(product => (\n        <ProductCard\n          key={product.id} // required!\n          product={product}\n        />\n      ))}\n    </ul>\n  );\n}\n\n// Large list with virtual scroll (react-window)\nimport { FixedSizeList } from "react-window";\n<FixedSizeList height={600} itemCount={10000} itemSize={80}>\n  {({ index, style }) => <Row style={style} item={items[index]} />}\n</FixedSizeList>',
        },
        {
          id: 'r59',
          question: 'What is Error Boundary?',
          answer: 'Error Boundaries catch JavaScript errors in child component trees, log them, and display a fallback UI instead of crashing the whole app. They only work for class components (use react-error-boundary package for hooks).\n\n📌 Practical Example:\nclass ErrorBoundary extends React.Component {\n  state = { hasError: false, error: null };\n\n  static getDerivedStateFromError(error) {\n    return { hasError: true, error };\n  }\n\n  componentDidCatch(error, info) {\n    logErrorToService(error, info.componentStack);\n  }\n\n  render() {\n    if (this.state.hasError)\n      return <h2>Something went wrong. <button onClick={() => this.setState({ hasError: false })}>Retry</button></h2>;\n    return this.props.children;\n  }\n}\n\n// Usage with react-error-boundary (recommended)\n<ErrorBoundary FallbackComponent={ErrorFallback} onReset={resetState}>\n  <FeatureComponent />\n</ErrorBoundary>',
        },
        {
          id: 'r60',
          question: 'What is Concurrent Rendering in React 18?',
          answer: 'Concurrent Rendering (React 18) allows React to pause, resume, or abandon renders to keep the UI responsive. It enables features like automatic batching, Transitions, and Suspense with data fetching. React can interrupt a low-priority render to handle urgent updates (like typing).\n\n📌 Practical Example:\nimport { startTransition, useTransition } from "react";\n\nfunction SearchBox() {\n  const [query, setQuery] = useState("");\n  const [results, setResults] = useState([]);\n  const [isPending, startTransition] = useTransition();\n\n  const handleChange = (e) => {\n    setQuery(e.target.value); // urgent — update immediately\n    startTransition(() => {\n      setResults(expensiveSearch(e.target.value)); // non-urgent — can be interrupted\n    });\n  };\n\n  return <div><input onChange={handleChange} />{isPending ? <Spinner /> : <Results data={results} />}</div>;\n}',
        },
        {
          id: 'r61',
          question: 'React Component Lifecycle (Functional)?',
          answer: 'Functional component lifecycle is modeled with hooks:\n• Mount: useEffect(() => { /* mount */ }, [])\n• Update: useEffect(() => { /* update */ }, [dep])\n• Unmount: return cleanup from useEffect\n\n📌 Practical Example:\nfunction UserProfile({ userId }) {\n  const [user, setUser] = useState(null);\n\n  // Mount + update when userId changes\n  useEffect(() => {\n    let cancelled = false;\n    fetchUser(userId).then(u => !cancelled && setUser(u));\n    return () => { cancelled = true; }; // cleanup (unmount or before next effect)\n  }, [userId]);\n\n  // Update only — skip first render\n  const isFirst = useRef(true);\n  useEffect(() => {\n    if (isFirst.current) { isFirst.current = false; return; }\n    analytics.trackView(userId);\n  }, [userId]);\n\n  return user ? <div>{user.name}</div> : <Spinner />;\n}',
        },
        {
          id: 'r62',
          question: 'Why use useMemo and useCallback?',
          answer: 'useMemo: Prevents re-running expensive calculations on every render. Use when the calculation is genuinely expensive (>1ms) and inputs change infrequently.\nuseCallback: Stabilizes function references to prevent child re-renders when using React.memo. Use when passing callbacks to memoized children.\n\n📌 When NOT to use: premature optimization adds complexity. Profile first — most renders are fast enough. Only optimize when profiler shows a real bottleneck.\n\n// Genuine use case for useMemo\nconst sortedList = useMemo(() => {\n  return [...largeArray].sort(complexComparator);\n}, [largeArray]); // only re-sort when array changes\n\n// Genuine use case for useCallback\nconst handleDelete = useCallback(id => {\n  setItems(prev => prev.filter(i => i.id !== id));\n}, []); // stable ref for memoized child',
        },
      ],
    },
    {
      id: 'react-api',
      label: 'API & Authentication',
      questions: [
        {
          id: 'r63',
          question: 'API calling methods in React?',
          answer: 'Common methods for API calls: fetch (built-in), axios (library), React Query / SWR (data-fetching hooks). Each handles async data in useEffect or custom hooks.\n\n📌 Practical Example:\n// Option 1: fetch in useEffect\nuseEffect(() => {\n  fetch("/api/products")\n    .then(r => r.json())\n    .then(setProducts);\n}, []);\n\n// Option 2: axios\nimport axios from "axios";\nconst { data } = await axios.get("/api/products");\n\n// Option 3: React Query (recommended)\nconst { data, isLoading, error } = useQuery({\n  queryKey: ["products"],\n  queryFn: () => fetch("/api/products").then(r => r.json()),\n});',
        },
        {
          id: 'r64',
          question: 'Axios vs Fetch?',
          answer: 'Fetch: Built-in browser API. Does not throw on 4xx/5xx errors (must check response.ok). Returns JSON manually. No request cancellation built in.\n\nAxios: Third-party library. Throws on non-2xx. Automatic JSON parsing. Interceptors for auth headers/error handling. Request cancellation with AbortController.\n\n📌 Practical Example:\n// Fetch — must manually check status\nconst res = await fetch("/api/data");\nif (!res.ok) throw new Error(`HTTP error ${res.status}`);\nconst data = await res.json();\n\n// Axios — throws automatically on error\nconst { data } = await axios.get("/api/data");\n\n// Axios interceptors\naxios.interceptors.request.use(config => {\n  config.headers.Authorization = `Bearer ${getToken()}`;\n  return config;\n});',
        },
        {
          id: 'r65',
          question: 'Authentication in React?',
          answer: 'Common pattern: login → store token (memory or localStorage) → attach to API requests via axios interceptor → protect routes with auth guard component → handle 401 responses.\n\n📌 Practical Example:\n// AuthContext + custom hook\nfunction AuthProvider({ children }) {\n  const [user, setUser] = useState(null);\n\n  const login = async (credentials) => {\n    const { token, user } = await authApi.login(credentials);\n    localStorage.setItem("token", token);\n    setUser(user);\n  };\n\n  const logout = () => { localStorage.removeItem("token"); setUser(null); };\n\n  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;\n}\n\n// Protected route\nconst PrivateRoute = ({ children }) => {\n  const { user } = useAuth();\n  return user ? children : <Navigate to="/login" />;\n};',
        },
        {
          id: 'r66',
          question: 'JWT Authentication in React?',
          answer: 'JWT flow: user logs in → server returns JWT → client stores it → sends it in Authorization header → server validates on each request.\n\n📌 Practical Example:\n// Store JWT (use memory for sensitive apps, localStorage for convenience)\nconst login = async (creds) => {\n  const { token } = await fetch("/api/auth/login", {\n    method: "POST", body: JSON.stringify(creds),\n    headers: { "Content-Type": "application/json" }\n  }).then(r => r.json());\n  localStorage.setItem("jwt", token);\n};\n\n// Axios interceptor — attach token\naxios.interceptors.request.use(config => {\n  const token = localStorage.getItem("jwt");\n  if (token) config.headers.Authorization = `Bearer ${token}`;\n  return config;\n});\n\n// Decode JWT (without library)\nconst payload = JSON.parse(atob(token.split(".")[1]));\nconsole.log(payload.exp, payload.sub);',
        },
        {
          id: 'r67',
          question: 'Local Storage vs Session Storage in React?',
          answer: 'localStorage: Persists until explicitly cleared. Survives browser restarts. Shared across tabs on same origin.\nsessionStorage: Cleared when tab/window is closed. Tab-specific — not shared.\n\nBoth are synchronous, string-only, and accessible via JS — never store sensitive data.\n\n📌 Practical Example:\n// localStorage — persist user preferences\nlocalStorage.setItem("theme", JSON.stringify({ dark: true }));\nconst theme = JSON.parse(localStorage.getItem("theme") || "{}");\n\n// sessionStorage — temporary form data\nsessionStorage.setItem("draftOrder", JSON.stringify(formData));\n\n// Custom hook\nfunction useLocalStorage(key, initialValue) {\n  const [value, setValue] = useState(() => {\n    const stored = localStorage.getItem(key);\n    return stored ? JSON.parse(stored) : initialValue;\n  });\n  const set = (v) => { setValue(v); localStorage.setItem(key, JSON.stringify(v)); };\n  return [value, set];\n}',
        },
        {
          id: 'r68',
          question: 'What is React Query?',
          answer: 'React Query (TanStack Query) is a data-fetching and caching library. It handles loading/error states, caching, background refetch, pagination, and optimistic updates — eliminating most useEffect-for-data patterns.\n\n📌 Practical Example:\n// Setup\nconst queryClient = new QueryClient();\n<QueryClientProvider client={queryClient}><App /></QueryClientProvider>\n\n// Query\nconst { data, isLoading, error, refetch } = useQuery({\n  queryKey: ["products", category],\n  queryFn: () => api.getProducts(category),\n  staleTime: 5 * 60 * 1000, // cache for 5 minutes\n});\n\n// Mutation\nconst addProduct = useMutation({\n  mutationFn: api.createProduct,\n  onSuccess: () => queryClient.invalidateQueries({ queryKey: ["products"] }),\n});',
        },
        {
          id: 'r69',
          question: 'What is SWR?',
          answer: 'SWR (Stale-While-Revalidate) is a React hooks library for remote data fetching by Vercel. It returns cached (stale) data immediately, then revalidates in the background. Lightweight alternative to React Query.\n\n📌 Practical Example:\nimport useSWR from "swr";\n\nconst fetcher = (url) => fetch(url).then(r => r.json());\n\nfunction UserProfile({ id }) {\n  const { data, error, isLoading, mutate } = useSWR(`/api/users/${id}`, fetcher, {\n    refreshInterval: 30000, // auto-refresh every 30s\n    revalidateOnFocus: true,\n  });\n\n  if (isLoading) return <Spinner />;\n  if (error) return <Error />;\n  return (\n    <div>\n      {data.name}\n      <button onClick={() => mutate()}>Refresh</button>\n    </div>\n  );\n}',
        },
      ],
    },
    {
      id: 'react-ssr',
      label: 'SSR & Build Tools',
      questions: [
        {
          id: 'r70',
          question: 'What is SSR in React?',
          answer: 'Server-Side Rendering (SSR) renders React components to HTML on the server before sending to the client. Improves First Contentful Paint (FCP) and SEO since crawlers see real content. Next.js is the standard SSR framework for React.\n\n📌 CSR vs SSR:\nCSR (Create React App): Browser downloads blank HTML → downloads JS → runs React → renders UI. Slow FCP, poor SEO.\nSSR (Next.js): Server renders HTML → sends to browser → React hydrates. Fast FCP, excellent SEO.\n\n// Next.js SSR\nexport async function getServerSideProps(context) {\n  const product = await db.getProduct(context.params.id);\n  return { props: { product } };\n}\nexport default function ProductPage({ product }) {\n  return <h1>{product.name}</h1>;\n}',
        },
        {
          id: 'r71',
          question: 'What is Next.js?',
          answer: 'Next.js is a React framework with built-in SSR, SSG, file-based routing, API routes, image optimization, and more. It abstracts server configuration and provides multiple rendering strategies per page.\n\n📌 Practical Example:\n// App Router (Next.js 13+)\n// app/products/[id]/page.tsx\nasync function ProductPage({ params }) {\n  const product = await getProduct(params.id); // server component\n  return <ProductDetail product={product} />;\n}\n\n// Rendering options:\n// Server Component (default): fetches data on server, no client JS\n// "use client" directive: client-side interactive component\n// generateStaticParams: static generation at build time\n// revalidate: incremental static regeneration',
        },
        {
          id: 'r72',
          question: 'What is Hydration in React?',
          answer: 'Hydration is the process where React attaches event listeners to server-rendered HTML, making it interactive. React does not re-render the HTML — it "takes over" the existing DOM nodes.\n\n📌 Practical Example:\n// Server: renders HTML string\nconst html = ReactDOMServer.renderToString(<App />);\n// Sends: <div id="root"><h1>Products</h1><button>Add</button></div>\n\n// Client: hydrates without re-rendering\nReactDOM.hydrateRoot(document.getElementById("root"), <App />);\n// React attaches click handlers to existing <button> — no DOM recreation\n\n// Hydration mismatch error: server and client render different HTML\n// Cause: Date.now(), Math.random(), browser-only APIs in initial render\n// Fix: use suppressHydrationWarning or useEffect for client-only content',
        },
        {
          id: 'r73',
          question: 'What is CSR vs SSR?',
          answer: 'CSR (Client-Side Rendering): HTML is minimal. React downloads and runs in browser to build UI. Initial load slow, great for apps behind login (SEO not needed).\nSSR (Server-Side Rendering): Full HTML from server. Fast FCP. Good for public pages needing SEO.\n\n📌 Comparison:\n| Metric | CSR | SSR |\n| FCP | Slow | Fast |\n| SEO | Poor | Excellent |\n| TTFB | Fast | Slower |\n| Interactivity | Immediate | After hydration |\n| Server load | Low | Higher |\n\n// Use CSR for: admin dashboards, internal tools, SPAs behind login\n// Use SSR for: marketing sites, e-commerce, content sites, SEO-sensitive pages\n// Use SSG for: blogs, docs, content that rarely changes',
        },
        {
          id: 'r74',
          question: 'SEO in React?',
          answer: 'Vanilla React (CSR) is bad for SEO — crawlers may not wait for JS. Solutions: SSR (Next.js), SSG (static generation), or prerendering. Use react-helmet or Next.js <Head> for meta tags.\n\n📌 Practical Example:\n// Next.js — built-in SEO support\nimport Head from "next/head";\n\nfunction ProductPage({ product }) {\n  return (\n    <>\n      <Head>\n        <title>{product.name} | MyShop</title>\n        <meta name="description" content={product.description} />\n        <meta property="og:image" content={product.imageUrl} />\n        <link rel="canonical" href={`https://myshop.com/products/${product.id}`} />\n      </Head>\n      <ProductDetail product={product} />\n    </>\n  );\n}',
        },
        {
          id: 'r75',
          question: 'What is Tree Shaking?',
          answer: 'Tree shaking eliminates unused code (dead code) from the final bundle during build. Webpack and Vite analyze ES module imports/exports and exclude anything not actually used.\n\n📌 Practical Example:\n// Import only what you need — enables tree shaking\nimport { debounce } from "lodash-es"; // ✓ only debounce bundled\nimport _ from "lodash"; // ✗ entire lodash bundled\n\n// Named imports from large libraries\nimport { Button, Input } from "@mui/material"; // tree-shakeable\n// Not: import * as MUI from "@mui/material";\n\n// Ensure tree shaking works:\n// 1. Use ES modules (import/export), not CommonJS (require)\n// 2. Mark packages as side-effect-free in package.json: "sideEffects": false\n// 3. Avoid mixing ESM and CJS in the same package',
        },
        {
          id: 'r76',
          question: 'What are Environment Variables in React?',
          answer: 'Environment variables inject build-time or runtime configuration (API URLs, feature flags, keys). In Create React App, prefix with REACT_APP_. In Vite, prefix with VITE_. Never put secrets in client-side env vars — they are visible in the bundle.\n\n📌 Practical Example:\n// .env\nREACT_APP_API_URL=https://api.myapp.com\nVITE_API_URL=https://api.myapp.com\n\n// CRA usage\nconst apiUrl = process.env.REACT_APP_API_URL;\n\n// Vite usage\nconst apiUrl = import.meta.env.VITE_API_URL;\n\n// .env.local — overrides, not committed to git\n// .env.development — dev values\n// .env.production — production values\n// NEVER put API secrets here — they are bundled into public JS',
        },
        {
          id: 'r77',
          question: 'What is Vite?',
          answer: 'Vite is a modern frontend build tool by Evan You (Vue creator). It uses ES modules for instant dev server start and esbuild/Rollup for fast production builds. Much faster than Webpack-based CRA.\n\n📌 Vite vs CRA:\n• Dev server start: Vite <1s vs CRA 10-30s\n• Hot Module Replacement: Vite instant vs CRA slow\n• Bundle size: similar (both use tree shaking)\n\n// Create React app with Vite\nnpm create vite@latest my-app -- --template react\n\n// vite.config.js\nimport { defineConfig } from "vite";\nimport react from "@vitejs/plugin-react";\nexport default defineConfig({\n  plugins: [react()],\n  server: { port: 3000 },\n  build: { target: "es2015" },\n});',
        },
        {
          id: 'r78',
          question: 'What is Webpack?',
          answer: 'Webpack is a module bundler that processes JS, CSS, images, and other assets into optimized bundles. It uses a dependency graph starting from an entry point. Create React App uses Webpack internally.\n\n📌 Key concepts:\n• Entry: Starting file (usually src/index.js)\n• Output: Compiled bundle location (dist/)\n• Loaders: Transform files (babel-loader, css-loader, file-loader)\n• Plugins: Extend capabilities (HtmlWebpackPlugin, MiniCssExtractPlugin)\n• Code splitting: splitChunks, dynamic imports\n\n// webpack.config.js basics\nmodule.exports = {\n  entry: "./src/index.js",\n  output: { path: path.resolve(__dirname, "dist"), filename: "[name].[contenthash].js" },\n  module: { rules: [{ test: /\\.jsx?$/, use: "babel-loader" }] },\n  plugins: [new HtmlWebpackPlugin({ template: "./index.html" })],\n};',
        },
        {
          id: 'r79',
          question: 'What is Babel?',
          answer: 'Babel is a JavaScript transpiler that converts modern JS (ES2015+, JSX, TypeScript) into compatible code for older browsers. React uses Babel to transform JSX into React.createElement() calls.\n\n📌 Practical Example:\n// .babelrc\n{\n  "presets": [\n    "@babel/preset-env",    // ES2015+ → ES5\n    "@babel/preset-react",  // JSX → React.createElement\n    "@babel/preset-typescript" // TypeScript support\n  ],\n  "plugins": [\n    "@babel/plugin-proposal-class-properties"\n  ]\n}\n\n// Babel transforms:\n// JSX: <div className="app"> → React.createElement("div", { className: "app" })\n// Arrow function: (a) => a+1 → function(a) { return a+1; } (for IE11)\n// Optional chaining: user?.name → user && user.name',
        },
      ],
    },
    {
      id: 'react-testing-qs',
      label: 'React Testing',
      questions: [
        {
          id: 'r80',
          question: 'What is React Testing Library?',
          answer: 'React Testing Library (RTL) is a testing utility that renders components and queries the DOM the way users interact with it — by role, text, label. It encourages testing behavior over implementation details.\n\n📌 Practical Example:\nimport { render, screen, userEvent } from "@testing-library/react";\n\ntest("submits form with user data", async () => {\n  const onSubmit = jest.fn();\n  render(<LoginForm onSubmit={onSubmit} />);\n\n  await userEvent.type(screen.getByLabelText("Email"), "amar@test.com");\n  await userEvent.type(screen.getByLabelText("Password"), "secret");\n  await userEvent.click(screen.getByRole("button", { name: /login/i }));\n\n  expect(onSubmit).toHaveBeenCalledWith({ email: "amar@test.com", password: "secret" });\n});',
        },
        {
          id: 'r81',
          question: 'What is Jest?',
          answer: 'Jest is a JavaScript testing framework by Meta. It provides test runner, assertion library, mocking (jest.fn, jest.mock), code coverage, and snapshot testing. Vite projects use Vitest (Jest-compatible).\n\n📌 Practical Example:\n// jest.config.js\nmodule.exports = { testEnvironment: "jsdom", setupFilesAfterFramework: ["@testing-library/jest-dom"] };\n\n// Test file\ndescribe("formatPrice", () => {\n  test("formats USD correctly", () => {\n    expect(formatPrice(1999.99, "USD")).toBe("$1,999.99");\n  });\n\n  test("handles zero", () => {\n    expect(formatPrice(0)).toBe("$0.00");\n  });\n\n  test("throws on negative", () => {\n    expect(() => formatPrice(-1)).toThrow("Price cannot be negative");\n  });\n});',
        },
        {
          id: 'r82',
          question: 'What is Snapshot Testing?',
          answer: 'Snapshot testing captures the rendered output of a component and saves it to a file. Future test runs compare against the saved snapshot — failing if output changed. Useful for catching unintended UI regressions.\n\n📌 Practical Example:\ntest("renders ProductCard correctly", () => {\n  const { asFragment } = render(\n    <ProductCard name="Laptop" price={999} category="Electronics" />\n  );\n  expect(asFragment()).toMatchSnapshot();\n  // First run: creates __snapshots__/ProductCard.test.js.snap\n  // Subsequent runs: compares against saved snapshot\n});\n\n// Update snapshots when intentional changes\n// jest --updateSnapshot\n\n// When to use: component renders with no interactivity, small focused components\n// Avoid: large component trees, frequently changing components',
        },
        {
          id: 'r83',
          question: 'Unit Testing vs Integration Testing in React?',
          answer: 'Unit Testing: Tests a single component or function in isolation. Mocks dependencies. Fast.\nIntegration Testing: Tests multiple components working together. More realistic, uses real or fake APIs.\n\n📌 Practical Example:\n// Unit test — isolated component\ntest("Button calls onClick", () => {\n  const handleClick = jest.fn();\n  render(<Button onClick={handleClick}>Click</Button>);\n  fireEvent.click(screen.getByRole("button"));\n  expect(handleClick).toHaveBeenCalledTimes(1);\n});\n\n// Integration test — full feature flow\ntest("user can add product to cart", async () => {\n  render(<ProductPage productId="1" />, { wrapper: AppProviders });\n  await screen.findByText("Laptop"); // wait for data\n  await userEvent.click(screen.getByRole("button", { name: /add to cart/i }));\n  expect(screen.getByText("Cart (1)")).toBeInTheDocument();\n});',
        },
      ],
    },
    {
      id: 'react-latest',
      label: 'React Latest Features',
      questions: [
        {
          id: 'r84',
          question: 'React 18 Features?',
          answer: 'React 18 key features:\n1. Concurrent Rendering — interruptible renders for better UX\n2. Automatic Batching — state updates in async code are now batched\n3. Transitions (startTransition) — mark non-urgent updates\n4. Suspense Improvements — works with data fetching\n5. New Root API (createRoot)\n6. useId hook — stable IDs for SSR\n7. useDeferredValue — defer expensive re-renders\n\n📌 Practical Example:\n// React 17\nReactDOM.render(<App />, document.getElementById("root"));\n\n// React 18\nconst root = ReactDOM.createRoot(document.getElementById("root"));\nroot.render(<App />);\n\n// Automatic batching (React 18)\nfetch("/api/data").then(() => {\n  setUser(u); // batched together now\n  setLoading(false); // only one re-render\n});',
        },
        {
          id: 'r85',
          question: 'What are Transitions in React 18?',
          answer: 'Transitions mark state updates as non-urgent. React can interrupt them to handle urgent updates (typing, clicking). Use useTransition hook or startTransition function.\n\n📌 Practical Example:\nconst [isPending, startTransition] = useTransition();\n\nconst handleFilterChange = (filter) => {\n  setFilter(filter); // urgent — updates filter immediately\n  startTransition(() => {\n    setFilteredList(expensiveFilter(allItems, filter)); // non-urgent — interruptible\n  });\n};\n\n// While pending, show spinner without blocking the input\n{isPending && <LoadingOverlay />}\n{filteredList.map(item => <Item key={item.id} item={item} />)}\n\n// useDeferredValue — alternative for computed values\nconst deferredQuery = useDeferredValue(query);\nconst results = useMemo(() => search(deferredQuery), [deferredQuery]);',
        },
        {
          id: 'r86',
          question: 'What is Suspense Data Fetching in React?',
          answer: 'With React 18, Suspense can wrap components that fetch data. When the component is not ready, it throws a Promise — React catches it and shows the fallback. Libraries like React Query and Relay support this pattern.\n\n📌 Practical Example:\n// React Query Suspense mode\nconst { data } = useSuspenseQuery({\n  queryKey: ["user", id],\n  queryFn: () => getUser(id),\n});\n\n// No loading/error state needed — Suspense handles it\nfunction ProfilePage({ id }) {\n  return (\n    <ErrorBoundary fallback={<ErrorUI />}>\n      <Suspense fallback={<Skeleton />}>\n        <UserProfile id={id} />\n      </Suspense>\n    </ErrorBoundary>\n  );\n}\n\n// UserProfile can use useSuspenseQuery — no if(isLoading) needed',
        },
        {
          id: 'r87',
          question: 'React Server Components (RSC)?',
          answer: 'React Server Components render exclusively on the server — their code never ships to the client. They can directly access databases, file system, and APIs. Introduced in React 18, used by default in Next.js 13+ App Router.\n\n📌 Practical Example:\n// app/products/page.jsx — Server Component (default in Next.js App Router)\nasync function ProductsPage() {\n  const products = await db.product.findMany(); // direct DB access!\n  return <ProductList products={products} />;\n}\n\n// Client Component — needs interactivity\n"use client"; // mark as client component\nfunction AddToCartButton({ productId }) {\n  const [added, setAdded] = useState(false);\n  return <button onClick={() => setAdded(true)}>{added ? "Added!" : "Add to Cart"}</button>;\n}\n\n// Rule: Server Components can import Client Components, not vice versa',
        },
      ],
    },
  ],
};
