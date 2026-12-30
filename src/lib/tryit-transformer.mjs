// Code fences written as ```python tryit get a "Try it yourself" button on the page.
export function tryItTransformer() {
  return {
    name: 'tryit',
    pre(node) {
      const meta = this.options.meta?.__raw || '';
      node.properties['data-lang'] = this.options.lang;
      if (/\btryit\b/.test(meta)) node.properties['data-tryit'] = this.options.lang;
    },
  };
}
