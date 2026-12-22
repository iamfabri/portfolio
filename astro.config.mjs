// @ts-check
import { defineConfig } from 'astro/config';

// The only place where the base path lives.
const base = '/portfolio';

export default defineConfig({
  site: 'https://iamfabri.com',
  base,
  trailingSlash: 'always',
  // Inline scripts and styles stay tiny; images are optimised at build time.
  devToolbar: { enabled: false },
});
