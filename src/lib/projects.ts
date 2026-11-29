import { getCollection } from 'astro:content';

export async function getProjects() {
  const projects = await getCollection('projects', ({ data }) =>
    import.meta.env.DEV || !data.draft,
  );
  return projects.sort((a, b) =>
    b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id),
  );
}

export function formatProjectDate(date: Date): string {
  return new Intl.DateTimeFormat('en', {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(date);
}
