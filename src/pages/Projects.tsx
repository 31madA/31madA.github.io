import { useSearchParams } from 'react-router-dom';
import { FilterBar } from '../components/FilterBar';
import { ProjectCard } from '../components/ProjectCard';
import { SectionHeader } from '../components/SectionHeader';
import { sortedProjects } from '../lib/content';
import { filterProjects, parseDomainFilter, parseSortOption, sortProjects } from '../lib/filters';
import { usePageMeta } from '../lib/usePageMeta';
import { BaseLayout } from '../layouts/BaseLayout';

export function Projects() {
  const [searchParams] = useSearchParams();
  const domain = parseDomainFilter(searchParams.get('domain'));
  const query = searchParams.get('q') ?? '';
  const sort = parseSortOption(searchParams.get('sort'));
  const visible = sortProjects(filterProjects(sortedProjects, domain, query), sort);

  usePageMeta('/projects');

  return (
    <BaseLayout>
      <SectionHeader
        level={1}
        id="projects-heading"
        eyebrow="Index"
        title="Projects"
        description="Sort or filter by domain and stack keyword. Filter state is encoded in the URL so views are shareable."
      />
      <FilterBar domain={domain} query={query} sort={sort} />
      <p aria-live="polite" className="numeric mb-4 font-mono text-xs text-surface-500">
        {visible.length} / {sortedProjects.length} projects
      </p>
      {visible.length ? (
        <ul className="grid auto-rows-fr gap-4 sm:grid-cols-2">
          {visible.map((project) => (
            <li key={project.slug} className="h-full">
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-card border border-surface-800 bg-surface-900 p-4 text-sm text-surface-400">
          No projects match this filter.{' '}
          <a href="/projects" className="text-accent-400 underline">
            Clear filters
          </a>
          .
        </p>
      )}
    </BaseLayout>
  );
}
