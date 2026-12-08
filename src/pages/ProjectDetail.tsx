import { Link, useParams } from 'react-router-dom';
import { getProject, sortedProjects } from '../lib/content';
import { usePageMeta } from '../lib/usePageMeta';
import { CaseStudyLayout } from '../layouts/CaseStudyLayout';
import { NotFound } from './NotFound';

export function ProjectDetail() {
  const { slug } = useParams();
  const project = slug ? getProject(slug) : undefined;
  usePageMeta(project ? `/projects/${project.slug}` : '/404');

  if (!project) {
    return <NotFound />;
  }

  const index = sortedProjects.findIndex((item) => item.slug === project.slug);
  const previous = index > 0 ? sortedProjects[index - 1] : undefined;
  const next = index < sortedProjects.length - 1 ? sortedProjects[index + 1] : undefined;

  return (
    <CaseStudyLayout project={project} previous={previous} next={next}>
      <section aria-labelledby="context-heading">
        <h2 id="context-heading" className="mb-3 text-xl font-semibold text-surface-100">
          Context &amp; Problem
        </h2>
        <p className="max-w-3xl text-sm leading-relaxed text-surface-300">{project.summary}</p>
        <ul className="mt-5 space-y-2">
          {project.engineeringHighlights.map((highlight) => (
            <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-surface-300">
              <span aria-hidden="true" className="font-mono text-accent-400">
                →
              </span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="architecture-heading">
        <h2 id="architecture-heading" className="mb-3 text-xl font-semibold text-surface-100">
          System Architecture
        </h2>
        <p className="max-w-3xl text-sm leading-relaxed text-surface-300">
          {project.architecture.overview}
        </p>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-surface-700 font-mono uppercase tracking-wider text-surface-500">
                <th scope="col" className="py-2 pr-4">
                  Component
                </th>
                <th scope="col" className="py-2 pr-4">
                  Role
                </th>
                <th scope="col" className="py-2">
                  Tech
                </th>
              </tr>
            </thead>
            <tbody>
              {project.architecture.components.map((component) => (
                <tr key={component.name} className="border-b border-surface-800 align-top">
                  <th scope="row" className="py-3 pr-4 font-mono font-normal text-surface-200">
                    {component.name}
                  </th>
                  <td className="py-3 pr-4 text-surface-400">{component.role}</td>
                  <td className="py-3 font-mono text-surface-400">{component.tech}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {project.architecture.diagramAsset && (
          <div className="mt-4 overflow-hidden rounded-card border border-surface-800 bg-surface-900 p-4">
            <img
              src={project.architecture.diagramAsset}
              alt={`${project.title} architecture diagram`}
              className="block h-auto w-full"
            />
          </div>
        )}
      </section>

      <section aria-labelledby="tradeoffs-heading">
        <h2 id="tradeoffs-heading" className="mb-3 text-xl font-semibold text-surface-100">
          Engineering Trade-offs
        </h2>
        <dl className="space-y-4">
          {project.tradeoffs.map((tradeoff) => (
            <div key={tradeoff.decision} className="border-l-2 border-accent-500 pl-4">
              <dt className="font-mono text-xs text-surface-200">{tradeoff.decision}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-surface-400">
                {tradeoff.rationale}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="verification-heading">
        <h2 id="verification-heading" className="mb-3 text-xl font-semibold text-surface-100">
          Verification &amp; Metrics
        </h2>
        {project.verification.testCount !== null && (
          <p className="numeric font-mono text-xs text-surface-400">
            Automated checks &amp; test cases: {project.verification.testCount}+
          </p>
        )}
        <ul className="mt-3 space-y-2">
          {project.verification.metrics.map((metric) => (
            <li key={metric} className="font-mono text-xs text-surface-400">
              {metric}
            </li>
          ))}
        </ul>
      </section>

      <p className="font-mono text-xs text-surface-500">
        <Link to="/projects" className="text-accent-400 underline">
          ← Back to all projects
        </Link>
      </p>
    </CaseStudyLayout>
  );
}
