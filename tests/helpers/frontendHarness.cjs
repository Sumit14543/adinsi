const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const esbuild = require('esbuild');

const root = path.resolve(__dirname, '../..');
const element = (type, props, ...children) => ({
  type,
  props: children.length ? { ...props, children: children.length === 1 ? children[0] : children } : (props || {}),
});

function harness({ user = { user_type: 'SUPER_ADMIN' }, location = {}, sources = {}, mocks = {} } = {}) {
  const storage = () => {
    const values = new Map();
    return { getItem: key => values.get(key) ?? null, setItem: (key, value) => values.set(key, String(value)), removeItem: key => values.delete(key) };
  };
  const localStorage = storage(), sessionStorage = storage(), effects = [], timers = [], toasts = [], navigations = [];
  const document = { body: { style: { overflow: 'auto' } }, addEventListener() {}, removeEventListener() {} };
  const window = { location: { pathname: '/dashboard', search: '', href: 'http://localhost/dashboard', ...location }, history: { state: {}, replaceState() {} }, addEventListener() {}, removeEventListener() {}, innerWidth: 1280 };
  const instances = new Map(), cache = new Map();
  let active;
  const slot = initial => {
    if (!active) throw new Error('A component must be rendered before using hooks.');
    const index = active.cursor++;
    if (!active.slots[index]) active.slots[index] = { value: typeof initial === 'function' ? initial() : initial };
    return active.slots[index];
  };
  const react = {
    createElement: element, Fragment: 'fragment',
    useState(initial) { const state = slot(initial); return [state.value, value => { state.value = typeof value === 'function' ? value(state.value) : value; }]; },
    useRef(initial) { return slot(() => ({ current: initial })).value; },
    useEffect(callback) { slot(); effects.push(callback); },
    useMemo(callback) { slot(); return callback(); },
    useCallback(callback) { slot(); return callback; },
    useId() { return slot('test-dialog-title').value; },
  };
  const stub = name => new Proxy({
    __esModule: true,
    default: props => element(`mock:${name}:default`, props),
    initialInventoryData: [],
    getStoredRestockRequests: () => [],
  }, { get(target, key) {
    if (key === '__esModule') return true;
    if (key === 'initialInventoryData') return [];
    if (key === 'getStoredRestockRequests') return () => [];
    if (key === 'toast') return Object.fromEntries(['success', 'error', 'info', 'warning'].map(method => [method, message => toasts.push({ method, message })]));
    if (!(key in target)) target[key] = props => element(`mock:${name}:${String(key)}`, props);
    return target[key];
  } });
  function load(file) {
    file = file.replace(/\\/g, '/');
    if (cache.has(file)) return cache.get(file);
    const filename = path.join(root, file), module = { exports: {} };
    const code = esbuild.transformSync(sources[file] ?? fs.readFileSync(filename, 'utf8'), { loader: file.endsWith('.jsx') ? 'jsx' : 'js', format: 'cjs', jsx: 'automatic' }).code;
    const requireMock = name => {
      if (Object.hasOwn(mocks, name)) return mocks[name];
      if (name === 'react') return react;
      if (name === 'react/jsx-runtime') return { jsx: (type, props) => element(type, props), jsxs: (type, props) => element(type, props), Fragment: 'fragment' };
      if (name === 'react-router-dom') return { useNavigate: () => (...args) => navigations.push(args), useLocation: () => ({ ...window.location, state: location.state }), useSearchParams: () => [new URLSearchParams(window.location.search), () => {}] };
      if (name.endsWith('/useAuth')) return { useAuth: () => ({ user }) };
      if (name.endsWith('/useDashboard')) return { useDashboard: () => ({ setSelectedTab() {}, selectedTab: 'dashboard' }) };
      if (/\/(bodyScrollLock|escapeHtml|error)$/.test(name)) return load(path.relative(root, path.resolve(path.dirname(filename), name + '.js')));
      return stub(name);
    };
    vm.runInNewContext(code, { module, exports: module.exports, require: requireMock, console, document, window, localStorage, sessionStorage, URL, URLSearchParams, Date, setTimeout: (fn, ms) => { timers.push({ fn, ms }); return timers.length; }, clearTimeout() {}, setInterval() {}, clearInterval() {} }, { filename });
    cache.set(file, module.exports);
    return module.exports;
  }
  function render(component, props = {}, key = 'root') {
    const previous = active;
    const state = instances.get(key) || { slots: [], cursor: 0, hookCount: null };
    state.cursor = 0;
    instances.set(key, state);
    active = state;
    try {
      const tree = component(props);
      if (state.hookCount !== null && state.hookCount !== state.cursor) throw new Error('Hook order changed between renders.');
      state.hookCount = state.cursor;
      return tree;
    } finally { active = previous; }
  }
  function expand(tree, key = 'tree') {
    if (Array.isArray(tree)) return tree.map((item, index) => expand(item, key + '/' + index));
    if (!tree || typeof tree !== 'object' || !tree.type) return tree;
    if (typeof tree.type === 'function') return expand(render(tree.type, tree.props, key), key + '/view');
    return { ...tree, props: { ...tree.props, children: expand(tree.props.children, key + '/children') } };
  }
  function find(tree, predicate) {
    if (!tree || typeof tree !== 'object') return null;
    if (Array.isArray(tree)) return tree.map(item => find(item, predicate)).find(Boolean);
    if (predicate(tree)) return tree;
    return find(tree.props?.children, predicate);
  }
  return { load, render, expand, find, user, localStorage, sessionStorage, document, window, effects, timers, toasts, navigations };
}

module.exports = { harness, root };
