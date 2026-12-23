import { defineConfig } from 'astro/config';

// Static site. Vercel builds `dist/` directly; `cleanUrls` in vercel.json
// maps /investors.html to /investors so the public URLs stay extension-free.
export default defineConfig({
  site: 'https://gaiapbc.com',
  build: {
    format: 'file',
  },
  trailingSlash: 'never',
});
