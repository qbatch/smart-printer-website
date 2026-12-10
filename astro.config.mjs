import { defineConfig } from 'astro/config';

// Defaults are for GitHub Pages at https://qbatch.github.io/smart-printer-website/.
// For a custom domain, build with SITE_URL=https://example.com BASE_PATH=/
export default defineConfig({
  site: process.env.SITE_URL || 'https://qbatch.github.io',
  base: process.env.BASE_PATH || '/smart-printer-website',
  output: 'static',
  // support.html is served as /support (no trailing slash) by GitHub Pages and most static hosts.
  build: { format: 'file' },
});
