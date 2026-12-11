export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  description: string;
}

const slugOf = (path: string) => path.split('/').pop()!.replace(/\.md$/, '');

// Frontmatter ships with the index. Post bodies are separate chunks, fetched on demand.
const metas = import.meta.glob<Omit<PostMeta, 'slug'>>('../../content/writing/*.md', {
  query: '?meta',
  import: 'default',
  eager: true,
});
const bodies = import.meta.glob<string>('../../content/writing/*.md', { import: 'default' });

export const posts: PostMeta[] = Object.entries(metas)
  .map(([path, meta]) => ({ slug: slugOf(path), ...meta }))
  .sort((a, b) => b.date.localeCompare(a.date));

export async function loadPost(slug?: string) {
  const meta = posts.find((p) => p.slug === slug);
  const path = Object.keys(bodies).find((p) => slugOf(p) === slug);
  if (!meta || !path) throw new Response('Not found', { status: 404 });
  return { meta, html: await bodies[path]() };
}
