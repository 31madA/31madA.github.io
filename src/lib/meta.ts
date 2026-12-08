import { getProject, siteProfile } from './content';

const siteOrigin = 'https://31madA.github.io';
const siteTitle = `${siteProfile.name} — ${siteProfile.designation}`;
const siteDescription = siteProfile.headline;

export interface RouteMeta {
  title: string;
  description: string;
  canonical: string;
}

function build(path: string, title: string, description: string): RouteMeta {
  const canonicalPath = path === '/' ? '/' : `${path}/`;
  return {
    title,
    description,
    canonical: `${siteOrigin}${canonicalPath}`,
  };
}

export function getRouteMeta(pathname: string): RouteMeta {
  const path = pathname.split('?')[0].replace(/\/+$/, '') || '/';

  if (path === '/projects') {
    return build(
      '/projects',
      `Projects — ${siteProfile.name}`,
      'Filterable index of systems, AI/ML, security, and application projects.',
    );
  }

  if (path.startsWith('/projects/')) {
    const project = getProject(path.split('/')[2]);
    if (project) {
      return build(path, `${project.title} — ${siteProfile.name}`, project.tagline);
    }
  }

  if (path === '/about') {
    return build(
      '/about',
      `About — ${siteProfile.name}`,
      'Engineering background, principles, and primary tooling.',
    );
  }

  if (path === '/resume') {
    return build(
      '/resume',
      `Resume — ${siteProfile.name}`,
      'Printable resume and capability summary.',
    );
  }

  if (path === '/404') {
    return build('/404', `Not found — ${siteProfile.name}`, 'The requested page does not exist.');
  }

  return build('/', siteTitle, siteDescription);
}
