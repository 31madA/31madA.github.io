import { Link } from 'react-router-dom';
import { usePageMeta } from '../lib/usePageMeta';
import { BaseLayout } from '../layouts/BaseLayout';

export function NotFound() {
  usePageMeta('/404');

  return (
    <BaseLayout>
      <section aria-labelledby="not-found-heading">
        <p className="mb-3 font-mono text-xs uppercase tracking-widest text-accent-400">404</p>
        <h1 id="not-found-heading" className="text-balance text-3xl font-semibold text-surface-100">
          Page not found
        </h1>
        <p className="mt-3 text-sm text-surface-400">This route does not exist.</p>
        <ul className="mt-6 flex gap-4 font-mono text-xs">
          <li>
            <Link to="/" className="text-accent-400 underline">
              / home
            </Link>
          </li>
          <li>
            <Link to="/projects" className="text-accent-400 underline">
              /projects
            </Link>
          </li>
        </ul>
      </section>
    </BaseLayout>
  );
}
