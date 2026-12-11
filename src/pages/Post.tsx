import { useLoaderData } from 'react-router-dom';
import Crumbs from '../components/Crumbs';
import type { loadPost } from '../data/posts';

export default function Post() {
  const { meta, html } = useLoaderData() as Awaited<ReturnType<typeof loadPost>>;

  return (
    <main>
      <title>{`${meta.title} · Shreyas S.`}</title>
      <Crumbs />
      <h1 style={{ viewTransitionName: `post-${meta.slug}` }}>{meta.title}</h1>
      <p className="meta">
        <time className="data" dateTime={meta.date}>
          {meta.date}
        </time>
      </p>
      {/* Built from this repo's own Markdown at build time, so the HTML is trusted. */}
      <article className="prose" dangerouslySetInnerHTML={{ __html: html }} />
    </main>
  );
}
