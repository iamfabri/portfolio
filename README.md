# portfolio

[English](#english) · [Português](#português)

## English

Fabri's portfolio: static Astro + TypeScript site, English at `/` and Brazilian Portuguese at `/pt-br/`.

### Run

Node.js 22.23.4 or newer.

```sh
npm install
npm run dev      # http://localhost:4321/portfolio/
npm test         # type check, build, internal links
npm run preview  # serve the last build
```

`node scripts/check-links.mjs --external` also tests external links (LinkedIn must be checked by hand).

### Add a project

Create one Markdown file per language with the same name:
`src/content/projects/en/<slug>.md` and `src/content/projects/pt-br/<slug>.md`.
The frontmatter is validated in `src/content.config.ts`; `kind: small` adds a one-line entry,
`kind: featured` adds a card and a page. Images go in `src/assets/projects/`.
The build fails if a translation is missing.

### Where things are

- `src/lib/i18n.ts`: interface text, method steps and automation flows
- `src/components/Home.astro`: home page sections
- `astro.config.mjs`: `site` and `base` (change `base` here only)
- `.github/workflows/deploy.yml`: checks and publishes on push to `main` (needs Pages set to GitHub Actions)

Live at https://iamfabri.com/portfolio/. The previous version is kept at https://iamfabri.com/portfolio-v1/.

### Credits

Fraunces and Atkinson Hyperlegible Next, SIL Open Font License 1.1 (`public/font-licenses/`).

---

## Português

Portfólio do Fabri: site estático em Astro + TypeScript, em inglês em `/` e em português do Brasil em `/pt-br/`.

### Rodar

Node.js 22.23.4 ou mais novo.

```sh
npm install
npm run dev      # http://localhost:4321/portfolio/
npm test         # confere tipos, faz o build e testa os links internos
npm run preview  # serve o último build
```

`node scripts/check-links.mjs --external` também testa os links externos (o LinkedIn precisa ser conferido à mão).

### Adicionar um projeto

Crie um arquivo Markdown por idioma, com o mesmo nome:
`src/content/projects/en/<slug>.md` e `src/content/projects/pt-br/<slug>.md`.
O frontmatter é validado em `src/content.config.ts`; `kind: small` adiciona uma entrada de uma linha,
`kind: featured` adiciona um cartão e uma página. As imagens ficam em `src/assets/projects/`.
O build falha se faltar uma tradução.

### Onde fica cada coisa

- `src/lib/i18n.ts`: textos da interface, etapas do método e fluxos de automação
- `src/components/Home.astro`: seções da página inicial
- `astro.config.mjs`: `site` e `base` (mude o `base` só aqui)
- `.github/workflows/deploy.yml`: testa e publica a cada push na `main` (o Pages precisa estar em GitHub Actions)

No ar em https://iamfabri.com/portfolio/. A versão anterior continua em https://iamfabri.com/portfolio-v1/.

### Créditos

Fraunces e Atkinson Hyperlegible Next, SIL Open Font License 1.1 (`public/font-licenses/`).
