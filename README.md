# Outfold website

Static [Astro](https://astro.build) site for Outfold, the printing app for iPhone and iPad. Three pages:
Home (`/`), Support (`/support`) and Privacy Policy (`/privacy-policy`). No backend, client-side
JavaScript, cookies or analytics.

## Commands

Needs Node 22.12 or later.

```bash
npm install
npm run dev       # http://localhost:4321/smart-printer-website/
npm run build     # static output in dist/
npm run preview   # serve dist/ (stop it with: npx astro preview stop)
```

## Deploying

`.github/workflows` builds and publishes to GitHub Pages on every push to `main`
(repository Settings > Pages > Source must be "GitHub Actions"). The default address is
`https://qbatch.github.io/smart-printer-website/`. For a custom domain:

```bash
SITE_URL=https://example.com BASE_PATH=/ npm run build
```

Set the same two variables in the workflow, or change the defaults in `astro.config.mjs`.

## Before publishing

- [ ] Remove any printing method on the Home and Support pages that will not ship, or has not
      worked on real hardware.
- [ ] Once the app is on the App Store, set `appStoreId` in `src/data/site.ts`. The download
      buttons then appear.

## Layout

- `src/data/site.ts`: name, navigation, App Store id.
- `src/layouts/MainLayout.astro`: head, SEO tags, navigation and footer.
- `src/components/`: shared components.
- `src/assets/`: app icon and screenshots (iOS Simulator, synthetic content), optimised at build.
- `public/`: favicon, touch icon and social image; remake with `node scripts/make-images.mjs`.
