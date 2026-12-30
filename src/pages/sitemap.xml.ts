import type { APIRoute } from 'astro';
import { languages, pagePath } from '../lib/i18n';
import { getProjects, slugOf } from '../lib/projects';

export const GET: APIRoute = async ({ site }) => {
  const projects = await getProjects('en', 'featured');
  const pages = ['', ...projects.map((project) => `projects/${slugOf(project)}/`), 'contact/', 'privacy/'];
  const url = (path: string) => new URL(path, site).href;
  const entries = pages.flatMap((page) =>
    languages.map((lang) => {
      const alternates = [
        ['en', pagePath('en', page)],
        ['pt-BR', pagePath('pt-br', page)],
      ]
        .map(([code, path]) => `<xhtml:link rel="alternate" hreflang="${code}" href="${url(path!)}"/>`)
        .join('');
      return `<url><loc>${url(pagePath(lang, page))}</loc>${alternates}</url>`;
    }),
  );
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
