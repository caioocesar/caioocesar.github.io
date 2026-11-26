import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n';

/** Entry ids look like "en/catscribe"; the slug is the part after the language. */
export function slugOf(entry: CollectionEntry<'projects'>): string {
  return entry.id.split('/').slice(1).join('/');
}

export async function projectsFor(lang: Lang) {
  const all = await getCollection('projects', (e) => e.id.startsWith(`${lang}/`));
  return all.sort((a, b) => a.data.order - b.data.order);
}

export async function projectPaths(lang: Lang) {
  const projects = await projectsFor(lang);
  return projects.map((project) => ({ params: { slug: slugOf(project) }, props: { project } }));
}
