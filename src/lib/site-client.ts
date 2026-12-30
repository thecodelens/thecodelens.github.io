import { makeEditor, type Lang } from './runners';

export function initSite() {
  // Theme toggle
  document.querySelector('[data-theme-toggle]')?.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('theme', next);
  });

  // Search (Pagefind, loaded on first open)
  const dlg = document.querySelector<HTMLDialogElement>('dialog.search');
  let loaded = false;
  const openSearch = async () => {
    if (!dlg) return;
    dlg.showModal();
    if (!loaded) {
      loaded = true;
      const css = document.createElement('link');
      css.rel = 'stylesheet'; css.href = '/pagefind/pagefind-ui.css';
      document.head.appendChild(css);
      await new Promise<void>((res) => {
        const s = document.createElement('script');
        s.src = '/pagefind/pagefind-ui.js'; s.onload = () => res(); s.onerror = () => res();
        document.head.appendChild(s);
      });
      // @ts-ignore
      if (window.PagefindUI) new window.PagefindUI({ element: '#search-ui', showSubResults: true, showImages: false, autofocus: true });
    }
    dlg.querySelector<HTMLInputElement>('input')?.focus();
  };
  document.querySelectorAll('[data-open-search]').forEach((b) => b.addEventListener('click', openSearch));
  document.querySelector('[data-close-search]')?.addEventListener('click', () => dlg?.close());
  dlg?.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  addEventListener('keydown', (e) => {
    const t = e.target as HTMLElement;
    if (e.key === '/' && !/input|textarea/i.test(t.tagName) && !t.isContentEditable) { e.preventDefault(); openSearch(); }
  });

  // Code blocks: copy + try it
  document.querySelectorAll<HTMLPreElement>('.prose pre.astro-code').forEach((pre) => {
    const tools = document.createElement('div');
    tools.className = 'code-tools';
    const copy = document.createElement('button');
    copy.type = 'button'; copy.textContent = 'Copy';
    copy.addEventListener('click', async () => {
      await navigator.clipboard.writeText(pre.innerText);
      copy.textContent = 'Copied ✓'; setTimeout(() => (copy.textContent = 'Copy'), 1500);
    });
    tools.appendChild(copy);
    const lang = pre.dataset.tryit as Lang | undefined;
    if (lang) {
      const tr = document.createElement('button');
      tr.type = 'button'; tr.className = 'run'; tr.textContent = '▶ Try it yourself';
      let ed: HTMLElement | null = null;
      tr.addEventListener('click', () => {
        if (ed) { ed.remove(); ed = null; tr.textContent = '▶ Try it yourself'; return; }
        ed = makeEditor(lang, pre.innerText.replace(/\n$/, ''));
        tools.after(ed);
        tr.textContent = 'Close editor';
      });
      tools.appendChild(tr);
    }
    pre.after(tools);
  });
}
