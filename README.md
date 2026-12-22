# portfolio

Fabri's portfolio: static Astro + TypeScript site, English at `/` and Brazilian Portuguese at `/pt-br/`.

## Run

Node.js 22.23.4 or newer.

```sh
npm install
npm run dev      # http://localhost:4321/portfolio/
npm test         # type check, build, internal links
npm run preview  # serve the last build
```

`node scripts/check-links.mjs --external` also tests external links (LinkedIn must be checked by hand).

## Add a project

Create one Markdown file per language with the same name:
`src/content/projects/en/<slug>.md` and `src/content/projects/pt-br/<slug>.md`.
The frontmatter is validated in `src/content.config.ts`; `kind: small` adds a one-line entry,
`kind: featured` adds a card and a page. Images go in `src/assets/projects/`.
The build fails if a translation is missing.

## Where things are

- `src/lib/i18n.ts`: interface text, method steps and automation flows
- `src/components/Home.astro`: home page sections
- `astro.config.mjs`: `site` and `base` (change `base` here only)
- `.github/workflows/deploy.yml`: checks and publishes on push to `main` (needs Pages set to GitHub Actions)

Live at https://iamfabri.com/portfolio/. The previous version is kept at https://iamfabri.com/portfolio-v1/.

## Credits

Fraunces and Atkinson Hyperlegible Next, SIL Open Font License 1.1 (`public/font-licenses/`).
