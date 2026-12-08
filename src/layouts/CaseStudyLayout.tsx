import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { CodeSpecBlock } from '../components/CodeSpecBlock';
import { ExternalLink } from '../components/ExternalLink';
import type { Project } from '../schemas/content';
import { BaseLayout } from './BaseLayout';

interface CaseStudyLayoutProps {
  project: Project;
  previous?: Project;
  next?: Project;
  children: ReactNode;
}

export function CaseStudyLayout({ project, previous, next, children }: CaseStudyLayoutProps) {
  const links = [
    project.links.repository && (
      <ExternalLink key="repository" href={project.links.repository}>
        Repository
      </ExternalLink>
    ),
    project.links.liveDemo && (
      <ExternalLink key="demo" href={project.links.liveDemo}>
        Live demo
      </ExternalLink>
    ),
    project.links.documentation && (
      <ExternalLink key="docs" href={project.links.documentation}>
        Documentation
      </ExternalLink>
    ),
  ].filter(Boolean);

  return (
    <BaseLayout>
      <article>
        <header className="mb-8">
          <p className="mb-2 font-mono text-xs uppercase tracking-widest text-accent-400">
            Case study / {project.slug}
          </p>
          <h1 className="text-balance text-3xl font-semibold text-surface-100 sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-3 max-w-2xl text-balance text-base text-surface-400">
            {project.tagline}
          </p>
        </header>

        <CodeSpecBlock
          items={[
            { label: 'Timeframe', value: <span className="numeric">{project.timeframe}</span> },
            { label: 'Status', value: project.status },
            { label: 'Domains', value: project.domains.join(' / ') },
            { label: 'Stack', value: project.stack.join(' · ') },
            ...(links.length ? [{ label: 'Links', value: links }] : []),
          ]}
        />

        <div className="mt-10 space-y-12">{children}</div>

        <nav
          aria-label="Project navigation"
          className="mt-12 grid gap-4 border-t border-surface-800 pt-6 sm:grid-cols-2"
        >
          {previous ? (
            <Link
              to={`/projects/${previous.slug}`}
              className="group flex flex-col justify-between rounded-card border border-surface-800 bg-surface-900/60 p-4 transition-all duration-150 ease-out hover:border-accent-500 active:scale-[0.97]"
            >
              <span className="font-mono text-xs uppercase tracking-widest text-surface-500 group-hover:text-accent-400">
                ← Previous case study
              </span>
              <span className="mt-2 text-sm font-semibold text-surface-100 group-hover:text-accent-400">
                {previous.title}
              </span>
            </Link>
          ) : (
            <div className="hidden sm:block" />
          )}
          {next && (
            <Link
              to={`/projects/${next.slug}`}
              className="group flex flex-col justify-between rounded-card border border-surface-800 bg-surface-900/60 p-4 text-right transition-all duration-150 ease-out hover:border-accent-500 active:scale-[0.97]"
            >
              <span className="font-mono text-xs uppercase tracking-widest text-surface-500 group-hover:text-accent-400">
                Next case study →
              </span>
              <span className="mt-2 text-sm font-semibold text-surface-100 group-hover:text-accent-400">
                {next.title}
              </span>
            </Link>
          )}
        </nav>
      </article>
    </BaseLayout>
  );
}
