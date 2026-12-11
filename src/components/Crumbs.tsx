import { Link } from 'react-router-dom';

export default function Crumbs({ company }: { company?: { id: string; name: string } }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <Link to="/" viewTransition>
        Shreyas S.
      </Link>
      {company && (
        <>
          {' / '}
          <Link to={`/work/${company.id}`} viewTransition>
            {company.name}
          </Link>
        </>
      )}
    </nav>
  );
}
