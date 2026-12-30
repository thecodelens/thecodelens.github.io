// In-browser code runners: HTML/CSS/JS in a sandboxed iframe, Python with Pyodide, SQL with sql.js.
// Heavy runtimes load only when a visitor presses Run.

export type Lang = 'html' | 'css' | 'javascript' | 'js' | 'python' | 'sql';

export const SAMPLE_DB = `
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT, country TEXT, joined DATE);
INSERT INTO customers VALUES
 (1,'Ayesha Khan','Karachi','Pakistan','2025-01-14'),
 (2,'Liam Smith','London','UK','2024-11-02'),
 (3,'Sofia Rossi','Milan','Italy','2025-03-21'),
 (4,'Omar Farooq','Lahore','Pakistan','2025-06-09'),
 (5,'Emma Brown','New York','USA','2024-08-30'),
 (6,'Hiro Tanaka','Tokyo','Japan','2025-02-17'),
 (7,'Zara Ali','Islamabad','Pakistan','2025-09-05'),
 (8,'Noah Wilson','Toronto','Canada','2024-12-12');
CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, category TEXT, price REAL);
INSERT INTO products VALUES
 (1,'Mechanical Keyboard','Hardware',89.0),(2,'USB-C Hub','Hardware',35.5),
 (3,'Cloud Course Pass','Course',19.0),(4,'27-inch Monitor','Hardware',229.0),
 (5,'Python Ebook','Book',12.0),(6,'Noise-Cancelling Headphones','Hardware',149.0);
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, product_id INTEGER, quantity INTEGER, order_date DATE);
INSERT INTO orders VALUES
 (1,1,3,1,'2025-10-01'),(2,2,1,1,'2025-10-03'),(3,1,5,2,'2025-10-05'),(4,4,2,3,'2025-10-08'),
 (5,5,4,1,'2025-10-09'),(6,3,6,1,'2025-10-12'),(7,7,3,1,'2025-10-15'),(8,6,1,2,'2025-10-18'),
 (9,2,5,1,'2025-10-20'),(10,1,4,1,'2025-10-22');
`;

const esc = (s: string) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]!);

function webDoc(lang: Lang, code: string) {
  if (lang === 'html') return code;
  if (lang === 'css') return `<!doctype html><style>${code}</style><body><h1>Heading</h1><p>A paragraph of text.</p><button>Button</button></body>`;
  // JavaScript: show console output on the page.
  return `<!doctype html><html><head><style>
    body{font:14px/1.5 ui-monospace,Consolas,monospace;margin:12px;color:#0e1a30}
    .log{white-space:pre-wrap;border-bottom:1px solid #eee;padding:2px 0}.err{color:#c62828}
  </style></head><body><div id="__out"></div><script>
    const out=document.getElementById('__out');
    const show=(cls,args)=>{const d=document.createElement('div');d.className='log '+cls;
      d.textContent=args.map(a=>typeof a==='object'?JSON.stringify(a,null,2):String(a)).join(' ');out.appendChild(d)};
    console.log=(...a)=>show('',a);console.info=console.log;console.warn=(...a)=>show('',a);console.error=(...a)=>show('err',a);
    addEventListener('error',e=>show('err',[e.message]));
    addEventListener('unhandledrejection',e=>show('err',[String(e.reason)]));
  <\/script><script type="module">${code.replace(/<\/script>/g, '<\\/script>')}<\/script></body></html>`;
}

let pyodidePromise: Promise<any> | null = null;
function loadScript(src: string) {
  return new Promise<void>((res, rej) => {
    const s = document.createElement('script');
    s.src = src; s.onload = () => res(); s.onerror = () => rej(new Error('Could not load ' + src));
    document.head.appendChild(s);
  });
}
async function getPyodide() {
  if (!pyodidePromise) {
    pyodidePromise = (async () => {
      await loadScript('https://cdn.jsdelivr.net/pyodide/v0.27.2/full/pyodide.js');
      // @ts-ignore
      return await window.loadPyodide({ indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.27.2/full/' });
    })();
  }
  return pyodidePromise;
}

let sqlPromise: Promise<any> | null = null;
async function getSql() {
  if (!sqlPromise) {
    sqlPromise = (async () => {
      await loadScript('/vendor/sqljs/sql-wasm.js');
      // @ts-ignore
      return await window.initSqlJs({ locateFile: (f: string) => `/vendor/sqljs/${f}` });
    })();
  }
  return sqlPromise;
}

export async function run(lang: Lang, code: string, out: HTMLElement) {
  out.innerHTML = '';
  if (lang === 'html' || lang === 'css' || lang === 'javascript' || lang === 'js') {
    const f = document.createElement('iframe');
    f.setAttribute('sandbox', 'allow-scripts allow-modals allow-forms');
    f.title = 'Result';
    f.srcdoc = webDoc(lang === 'js' ? 'javascript' : lang, code);
    out.appendChild(f);
    return;
  }
  const pre = document.createElement('pre');
  pre.className = 'run-text';
  out.appendChild(pre);
  if (lang === 'python') {
    pre.textContent = 'Loading Python (first run takes a few seconds)…';
    try {
      const py = await getPyodide();
      let buf = '';
      py.setStdout({ batched: (s: string) => (buf += s + '\n') });
      py.setStderr({ batched: (s: string) => (buf += s + '\n') });
      await py.runPythonAsync(code);
      pre.textContent = buf || '(no output)';
    } catch (e: any) {
      pre.textContent = String(e.message || e).split('\n').filter((l: string) => !l.includes('pyodide')).join('\n');
      pre.classList.add('err');
    }
    return;
  }
  if (lang === 'sql') {
    pre.textContent = 'Loading SQL engine…';
    try {
      const SQL = await getSql();
      const db = new SQL.Database();
      db.run(SAMPLE_DB);
      const results = db.exec(code);
      if (!results.length) { pre.textContent = 'Query ran. No rows returned.'; return; }
      out.innerHTML = results.map((r: any) =>
        `<div class="run-table"><table><thead><tr>${r.columns.map((c: string) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${
          r.values.map((v: any[]) => `<tr>${v.map((x) => `<td>${x === null ? 'NULL' : esc(String(x))}</td>`).join('')}</tr>`).join('')
        }</tbody></table><small>${r.values.length} row(s)</small></div>`).join('');
      db.close();
    } catch (e: any) {
      pre.textContent = String(e.message || e);
      pre.classList.add('err');
    }
  }
}

export function makeEditor(lang: Lang, code: string): HTMLElement {
  const box = document.createElement('div');
  box.className = 'runner';
  box.innerHTML = `
    <div class="runner-head"><strong>Try it yourself</strong><span class="runner-lang">${esc(lang)}</span>
      <button type="button" class="runner-run">▶ Run</button><button type="button" class="runner-reset">Reset</button></div>
    <textarea spellcheck="false" aria-label="Code editor"></textarea>
    <div class="runner-out" aria-live="polite"></div>`;
  const ta = box.querySelector('textarea')!;
  const out = box.querySelector<HTMLElement>('.runner-out')!;
  ta.value = code;
  const fit = () => { ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight + 4, 520) + 'px'; };
  ta.addEventListener('input', fit);
  ta.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') { e.preventDefault(); const s = ta.selectionStart; ta.setRangeText('    ', s, ta.selectionEnd, 'end'); }
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); run(lang, ta.value, out); }
  });
  box.querySelector('.runner-run')!.addEventListener('click', () => run(lang, ta.value, out));
  box.querySelector('.runner-reset')!.addEventListener('click', () => { ta.value = code; fit(); out.innerHTML = ''; });
  requestAnimationFrame(fit);
  run(lang, code, out);
  return box;
}
