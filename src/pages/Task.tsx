import { Link, useParams } from 'react-router-dom';
import Crumbs from '../components/Crumbs';
import { getCompany } from '../data/work';
import NotFound from './NotFound';

const SECTIONS = [
  ['context', 'Context'],
  ['architecture', 'Architecture'],
  ['implementation', 'Implementation'],
  ['challenges', 'Challenges and trade-offs'],
  ['learnings', 'Retrospective'],
] as const;

export default function Task() {
  const { companyId, taskId } = useParams();
  const c = getCompany(companyId);
  const i = c ? c.tasks.findIndex((t) => t.id === taskId) : -1;
  if (!c || i < 0) return <NotFound />;
  const task = c.tasks[i];
  const next = c.tasks[i + 1];

  return (
    <main>
      <title>{`${task.title} · Shreyas S.`}</title>
      <Crumbs company={c} />
      <h1>{task.title}</h1>
      <p className="meta">
        {c.name}. <span className="data">{c.period}</span>
      </p>

      <dl className="summary">
        <dt>Problem</dt>
        <dd>{task.deck.problem}</dd>
        <dt>Solution</dt>
        <dd>{task.deck.solution}</dd>
        <dt>Impact</dt>
        <dd>{task.deck.impact}</dd>
        <dt>Keywords</dt>
        <dd>{task.deck.tags.join(', ')}</dd>
      </dl>

      {SECTIONS.map(([key, label]) => (
        <section key={key}>
          <h2>{label}</h2>
          <p>{task.stack[key]}</p>
          {key === 'architecture' && task.figure && (
            <img className="figure" src={task.figure.src} alt={task.figure.alt} loading="lazy" />
          )}
        </section>
      ))}

      <p className="next">
        {next ? (
          <>
            Next:{' '}
            <Link to={`/work/${c.id}/task/${next.id}`} viewTransition>
              {next.title}
            </Link>
          </>
        ) : (
          <Link to={`/work/${c.id}`} viewTransition>
            All {c.name} case studies
          </Link>
        )}
      </p>
    </main>
  );
}
