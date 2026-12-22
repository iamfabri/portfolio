// Internal links must go through here so the base path stays in astro.config.mjs.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const withBase = (path: string): string => `${base}/${path.replace(/^\//, '')}`;
