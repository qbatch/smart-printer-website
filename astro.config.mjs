import { defineConfig } from 'astro/config';

// Defaults are for the custom domain, https://outfold.lixul.com/.
// To serve from another address, build with SITE_URL and BASE_PATH set.
export default defineConfig({
  site: process.env.SITE_URL || 'https://outfold.lixul.com',
  base: process.env.BASE_PATH || '/',
  output: 'static',
  // support.html is served as /support (no trailing slash) by GitHub Pages and most static hosts.
  build: { format: 'file' },
});
