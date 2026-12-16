/** The one place for names, links and values the owner still has to supply. */
export const site = {
  name: 'Outfold',
  tagline: 'Preview, prepare and print from iPhone, iPad and Mac.',
  description:
    'Outfold is a printing app for iPhone, iPad and Mac. Import or create a document, preview the exact page, check it and send it to your printer.',
  platform: 'iPhone and iPad with iOS 17 or later · Mac with macOS 14 or later',
  /** The digits of the App Store id. While null, no download button is shown anywhere. */
  appStoreId: null as string | null,
  privacyUpdated: { iso: '2026-12-16', text: '16 December 2026' },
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
