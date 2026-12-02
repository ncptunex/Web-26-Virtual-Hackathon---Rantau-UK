import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://rantau-uk.vercel.app',
  build: { inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
});
