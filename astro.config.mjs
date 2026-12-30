// @ts-check
import { defineConfig } from 'astro/config';

// The only place where the base path lives.
const base = '/portfolio';

export default defineConfig({
  site: 'https://iamfabri.com',
  base,
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
