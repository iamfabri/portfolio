import { getCollection, type CollectionEntry } from 'astro:content';
import { languages, type Lang } from './i18n';

export type Project = CollectionEntry<'projects'>;

export const slugOf = (project: Project): string => project.id.split('/')[1]!;

/** Projects of one language, in display order. Fails the build if a translation is missing. */
export async function getProjects(lang: Lang, kind?: Project['data']['kind']): Promise<Project[]> {
  const all = await getCollection('projects');
  const ids = new Set(all.map((project) => project.id));
  for (const project of all) {
    for (const other of languages) {
      const id = `${other}/${slugOf(project)}`;
      if (!ids.has(id)) throw new Error(`Missing translation: src/content/projects/${id}.md`);
    }
  }
  return all
    .filter((project) => project.id.startsWith(`${lang}/`) && (!kind || project.data.kind === kind))
    .sort((a, b) => a.data.order - b.data.order);
}
