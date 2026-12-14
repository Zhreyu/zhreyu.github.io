import { useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import stats from '../data/github-stats.json';
import { posts } from '../data/posts';
import { companies, hasPage, years } from '../data/work';

const n = (value: number) => value.toLocaleString('en-US');

// A fact with a note that shows on hover, focus or tap. CSS only, no state.
function Fact({ note, children }: { note: ReactNode; children: ReactNode }) {
  return (
    <button type="button" className="fact">
      {children}
      <span className="fact-note">{note}</span>
    </button>
  );
}

// A term with a short explanation. Native popover: click, tap or Enter opens it, Esc or a click
// elsewhere closes it, and CSS anchor positioning pins it under the term.
// ponytail: opens on click, not hover. Add `interestfor` once it is supported everywhere.
function Term({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <>
      <button type="button" className="term" popoverTarget={id} style={{ anchorName: `--${id}` } as CSSProperties}>
        {label}
      </button>
      <span id={id} popover="auto" className="term-note" style={{ positionAnchor: `--${id}` } as CSSProperties}>
        {children}
      </span>
    </>
  );
}

export default function Home() {
  const [casual, setCasual] = useState(false);
  const toggled = useRef(false); // fade the swap only after a toggle, never on first load
  const swap = toggled.current ? 'swap' : undefined;

  return (
    <main>
      <h1 className="name">
        <span className={casual ? 'mark on' : 'mark'}>Shrey</span>as{' '}
        <button
          type="button"
          className="toggle"
          aria-pressed={casual}
          title="Casual mode"
          onClick={() => {
            toggled.current = true;
            setCasual(!casual);
          }}
        >
          S.<span className="sr-only"> (casual mode)</span>
        </button>
      </h1>
      <p className="mode" aria-live="polite">
        {casual ? 'casual mode' : ' '}
      </p>

      {casual ? (
        <div className={swap} key="casual">
          <p className="intro">
            Jack of all trades and master of <strong>GETTING STUFF DONE.</strong>
          </p>
          <p className="roles">STUDENT · RESEARCHER · BUILDER · ENGINEER · GENERALIST · POLYGLOT</p>
          <ul className="facts">
            <li>
              <Fact note={`${n(stats.python)} lines across ${stats.totalRepos} repos`}><span className="data">{n(stats.python)}</span></Fact> lines
              of python shipped
            </li>
            <li>
              <Fact note={`${n(stats.typescript)} lines · react, next.js, trpc`}><span className="data">{n(stats.typescript)}</span></Fact> lines of
              typescript shipped
            </li>
            <li>
              <Fact note={`${n(stats.cuda)} lines · kernels, attention, cuda streams`}><span className="data">{n(stats.cuda)}</span></Fact> lines of
              cuda shipped
            </li>
            <li>
              speaks <Fact note="telugu · kannada · english · hindi · tamil · malayalam · spanish">6 languages</Fact> (7
              on a good day)
            </li>
            <li>
              <Fact
                note={
                  <img src="/apex-stats.webp" alt="Apex Legends ranked stats" width={160} height={284} loading="lazy" />
                }
              >
                apex legends india top 50
              </Fact>{' '}
              · season 6
            </li>
            <li>
              <Fact note="2x2 · 3x3 · 4x4 · mirror cube · pb: 39s">solves rubik's cubes</Fact> · pb <span className="data">39s</span>
            </li>
            <li>
              chess.com bullet peak: <span className="data">1500</span>
            </li>
            <li>makes beats, guitar, keyboard</li>
            <li>
              <span className="data">21</span>
            </li>
          </ul>
        </div>
      ) : (
        <p className={`intro ${swap ?? ''}`} key="intro">
          <strong>I don't decide to build things. It just happens.</strong> I've skipped class to intern at startups,
          fine-tuned{' '}
          <Term id="diffusion" label="diffusion models">
            Models that make images by learning to reverse a noising process. The idea behind Stable Diffusion and
            FLUX. Mine are on{' '}
            <a href="https://huggingface.co/zhreyu" target="_blank" rel="noopener">
              Hugging Face
            </a>
            .
          </Term>{' '}
          at 2 AM for viral trends, and shipped because waiting felt slower than moving. I apply for roles I
          half-qualify for and build until I do. I don't have a five-year plan. I just pick the most interesting problem
          in the room and move toward it. <strong>So far, it's working.</strong>
        </p>
      )}

      <p className="contact">
        <a className="data" href="mailto:shreyas.s@outlook.in">
          shreyas.s@outlook.in
        </a>
        <a href="https://github.com/Zhreyu" target="_blank" rel="noopener">
          GitHub
        </a>
        <a href="https://www.linkedin.com/in/zhreyas/" target="_blank" rel="noopener">
          LinkedIn
        </a>
        <a href="https://drive.google.com/file/d/1wzEGhmbvWGx_pFYKKSA2t7K3VrRuxiiw/view" target="_blank" rel="noopener">
          Resume
        </a>
      </p>

      <section aria-labelledby="work">
        <div className="head">
          <h2 id="work">Work</h2>
          {/* A pencil note in the margin. Kept out of the h2 so the heading still reads "Work". */}
          <p className="pencil">
            <span className="fine">click</span>
            <span className="coarse">tap</span> any row for
            <br />
            the case studies
            <svg viewBox="0 0 60 76" aria-hidden="true">
              <path d="M49 2C57 30 45 61 6 62" />
              <path d="M16 53 6 62l12 8" />
            </svg>
          </p>
        </div>
        <ol className="rows">
          {companies.map((c) => {
            const cells = (
              <>
                <span className="when">{years(c.period)}</span>
                <span>
                  <span className={c.tasks.length ? 'title' : 'title now'} style={{ viewTransitionName: `co-${c.id}` }}>
                    {c.name}
                  </span>
                  <span className="note">
                    {c.tasks.length ? `${c.role} · ${c.tasks.length} case studies` : c.summary}
                  </span>
                </span>
              </>
            );
            return (
              <li key={c.id}>
                {hasPage(c) ? (
                  <Link className="row" to={`/work/${c.id}`} viewTransition>
                    {cells}
                  </Link>
                ) : (
                  <div className="row">{cells}</div>
                )}
              </li>
            );
          })}
        </ol>
      </section>

      <section aria-labelledby="writing">
        <h2 id="writing">Writing</h2>
        <ol className="rows">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link className="row" to={`/writing/${p.slug}`} viewTransition>
                <time className="when" dateTime={p.date}>
                  {p.date.slice(0, 7)}
                </time>
                <span className="title" style={{ viewTransitionName: `post-${p.slug}` }}>
                  {p.title}
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
