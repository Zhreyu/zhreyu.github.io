import { Link, useParams } from 'react-router-dom';
import Crumbs from '../components/Crumbs';
import { getCompany } from '../data/work';
import NotFound from './NotFound';

export default function Company() {
  const c = getCompany(useParams().companyId);
  if (!c) return <NotFound />;

  return (
    <main>
      <title>{`${c.name} · Shreyas S.`}</title>
      <Crumbs />
      <h1 style={{ viewTransitionName: `co-${c.id}` }}>{c.name}</h1>
      <p className="meta">
        {c.role}, {c.location}. <span className="data">{c.period}</span>
      </p>
      <p className="lede">{c.summary}</p>
      <p>{c.teamContext}</p>
      <p>
        <b>Stack.</b> {c.techStack.join(', ')}.
      </p>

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
    </main>
  );
}
