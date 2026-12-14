import { Link, useParams } from 'react-router-dom';
import Crumbs from '../components/Crumbs';
import { posts } from '../data/posts';
import { getCompany } from '../data/work';
import NotFound from './NotFound';

export default function Company() {
  const c = getCompany(useParams().companyId);
  if (!c) return <NotFound />;
  const essay = posts.find((p) => p.slug === c.essay);

  return (
    <main>
      <title>{`${c.name} · Shreyas S.`}</title>
      <Crumbs />
      <h1 style={{ viewTransitionName: `co-${c.id}` }}>{c.name}</h1>
      <p className="meta">
        {[c.role, c.location].filter(Boolean).join(', ')}. <span className="data">{c.period}</span>
      </p>
      <p className="lede">{c.summary}</p>
      {c.teamContext.split('\n\n').map((para) => (
        <p key={para}>{para}</p>
      ))}
      {essay && (
        <p>
          I wrote more about the model in{' '}
          <Link to={`/writing/${essay.slug}`} viewTransition>
            {essay.title}
          </Link>
          .
        </p>
      )}
      {c.techStack.length > 0 && (
        <p>
          <b>Stack.</b> {c.techStack.join(', ')}.
        </p>
      )}

      {c.tasks.length > 0 && (
      <section aria-labelledby="cases">
        <h2 id="cases">Case studies</h2>
        <ol className="rows">
          {c.tasks.map((t) => (
            <li key={t.id}>
              <Link className="row flat" to={`/work/${c.id}/task/${t.id}`} viewTransition>
                <span className="title">{t.title}</span>
                <span className="note">{t.deck.problem}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
      )}
    </main>
  );
}
