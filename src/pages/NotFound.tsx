import { Link } from 'react-router-dom';
import Crumbs from '../components/Crumbs';

export default function NotFound() {
  return (
    <main>
      <title>Not found · Shreyas S.</title>
      <Crumbs />
      <h1>Nothing at this address.</h1>
      <p>
        The page may have moved when the site was rebuilt. <Link to="/">Go to the index</Link>.
      </p>
    </main>
  );
}
