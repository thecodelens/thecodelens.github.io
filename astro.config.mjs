import { defineConfig } from 'astro/config';
import { tryItTransformer } from './src/lib/tryit-transformer.mjs';

export default defineConfig({
  site: 'https://thecodelens.github.io',
  trailingSlash: 'ignore',
  build: { format: 'preserve' },
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark-dimmed' },
      wrap: true,
      transformers: [tryItTransformer()],
    },
  },
});
