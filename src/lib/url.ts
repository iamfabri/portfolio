// Internal links must go through here so the base path stays in astro.config.mjs.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const withBase = (path: string): string => `${base}/${path.replace(/^\//, '')}`;

/** Links that leave the site open in a new tab, so the visitor keeps this page. */
export const newTab = (href: string) =>
  /^https?:/.test(href) ? { target: '_blank', rel: 'noopener' } : {};
