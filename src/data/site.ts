/** The one place for names, links and values the owner still has to supply. */
export const site = {
  name: 'PrintStudio',
  tagline: 'Preview, prepare and print from iPhone and iPad.',
  description:
    'PrintStudio is a printing app for iPhone and iPad. Import or create a document, preview the exact page, check it and send it to your printer.',
  platform: 'iPhone and iPad · iOS 17 or later',
  /** The digits of the App Store id. While null, no download button is shown anywhere. */
  appStoreId: null as string | null,
  privacyUpdated: { iso: '2026-12-10', text: '10 December 2026' },
} as const;

export const appStoreUrl = site.appStoreId ? `https://apps.apple.com/app/id${site.appStoreId}` : null;

export const nav = [
  { label: 'Home', path: '' },
  { label: 'Support', path: 'support' },
  { label: 'Privacy Policy', path: 'privacy-policy' },
] as const;

/** A site path with the configured base in front: href('support') or href('#features'). */
export function href(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (path === '' || path.startsWith('#')) return `${base}/${path}`;
  return `${base}/${path}`;
}
