import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from './App';
import { allProjects } from './lib/content';
import { getRouteMeta } from './lib/meta';

export function getRoutes(): string[] {
  return [
    '/',
    '/projects',
    '/about',
    '/resume',
    '/404',
    ...allProjects.map((project) => `/projects/${project.slug}`),
  ];
}

export function render(url: string): { html: string; meta: ReturnType<typeof getRouteMeta> } {
  const html = renderToString(
    <StaticRouter location={url}>
      <AppRoutes />
    </StaticRouter>,
  );
  return { html, meta: getRouteMeta(url) };
}

export { getRouteMeta };
