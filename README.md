# Outfold website

Static [Astro](https://astro.build) site for Outfold, the printing app for iPhone, iPad and Mac. Three pages:
Home (`/`), Support (`/support`) and Privacy Policy (`/privacy-policy`). No backend, client-side
JavaScript, cookies or analytics.

## Commands

Needs Node 22.12 or later.

```bash
npm install
npm run dev       # http://localhost:4321/
npm run build     # static output in dist/
npm run preview   # serve dist/ (stop it with: npx astro preview stop)
```

## Deploying

`.github/workflows` builds and publishes to GitHub Pages on every push to `main`
(repository Settings > Pages > Source must be "GitHub Actions"). The address is
`https://outfold.lixul.com/`, set as the custom domain in the same settings page. To build for
another address:

```bash
SITE_URL=https://example.com BASE_PATH=/some-path npm run build
```

## Before publishing

- [ ] Remove any printing method on the Home and Support pages that will not ship, or has not
      worked on real hardware.
- [ ] Once the app is on the App Store, set `appStoreId` in `src/data/site.ts`. The download
      buttons then appear.

## Layout

- `src/data/site.ts`: name, navigation, App Store id.
- `src/layouts/MainLayout.astro`: head, SEO tags, navigation and footer.
- `src/components/`: shared components.
- `src/assets/`: app icon and screenshots, optimised at build. Screenshots use synthetic content only,
  in light mode and English: iPhone (1206x2622, iPhone 17 Pro simulator), iPad (2420x1668, 11-inch
  simulator, landscape) and Mac (2660x1996, the Catalyst window without its window buttons, which
  `MacFrame.astro` draws).
- `public/`: favicon, touch icon and social image; remake with `node scripts/make-images.mjs`.
