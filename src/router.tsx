import { createBrowserRouter, Navigate, Outlet, ScrollRestoration } from 'react-router-dom';
import Colophon from './components/Colophon';
import { loadPost } from './data/posts';
import Company from './pages/Company';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import Post from './pages/Post';
import Task from './pages/Task';

function Layout() {
  return (
    <div className="page">
      <Outlet />
      <Colophon />
      <ScrollRestoration />
    </div>
  );
}

export const router = createBrowserRouter([
  {
    element: <Layout />,
    hydrateFallbackElement: <></>,
    children: [
      { path: '/', element: <Home /> },
      { path: 'work', element: <Navigate to="/" replace /> },
      { path: 'work/:companyId', element: <Company /> },
      { path: 'work/:companyId/task/:taskId', element: <Task /> },
      {
        path: 'writing/:slug',
        element: <Post />,
        loader: ({ params }) => loadPost(params.slug),
        errorElement: <NotFound />,
      },
      { path: '*', element: <NotFound /> },
    ],
  },
]);
