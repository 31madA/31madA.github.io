import type { Domain, Project, ProjectStatus } from '../schemas/content';

export const DOMAIN_FILTERS = ['all', 'systems', 'ai-ml', 'security', 'applications'] as const;
export type DomainFilter = (typeof DOMAIN_FILTERS)[number];

export const SORT_OPTIONS = ['alpha', 'completed', 'date', 'stack'] as const;
export type SortOption = (typeof SORT_OPTIONS)[number];

export const SORT_LABELS: Record<SortOption, string> = {
  alpha: 'Sort: A–Z',
  completed: 'Sort: Completed',
  date: 'Sort: Date Created',
  stack: 'Sort: Tech Stack',
};

const STATUS_RANK: Record<ProjectStatus, number> = {
  completed: 0,
  active: 1,
  deferred: 2,
  archived: 3,
};

export function parseDomainFilter(value: string | null): DomainFilter {
  return DOMAIN_FILTERS.includes(value as DomainFilter) ? (value as DomainFilter) : 'all';
}

export function parseSortOption(value: string | null): SortOption {
  return SORT_OPTIONS.includes(value as SortOption) ? (value as SortOption) : 'alpha';
}

export function buildFilterHref(
  domain: DomainFilter,
  query: string,
  sort: SortOption = 'alpha',
): string {
  const params = new URLSearchParams();
  if (sort !== 'alpha') {
    params.set('sort', sort);
  }
  if (domain !== 'all') {
    params.set('domain', domain);
  }
  if (query.trim()) {
    params.set('q', query.trim());
  }
  const search = params.toString();
  return search ? `/projects?${search}` : '/projects';
}

export function filterProjects(
  projects: Project[],
  domain: DomainFilter,
  query: string,
): Project[] {
  const needle = query.trim().toLowerCase();

  return projects.filter((project) => {
    const matchesDomain = domain === 'all' || project.domains.includes(domain as Domain);
    const matchesQuery =
      !needle ||
      project.title.toLowerCase().includes(needle) ||
      project.stack.some((item) => item.toLowerCase().includes(needle));
    return matchesDomain && matchesQuery;
  });
}

export function sortProjects(projects: Project[], sort: SortOption): Project[] {
  const list = [...projects];

  switch (sort) {
    case 'completed':
      return list.sort(
        (a, b) => STATUS_RANK[a.status] - STATUS_RANK[b.status] || a.title.localeCompare(b.title),
      );
    case 'date':
      return list.sort(
        (a, b) => b.timeframe.localeCompare(a.timeframe) || a.title.localeCompare(b.title),
      );
    case 'stack':
      return list.sort(
        (a, b) =>
          (a.stack[0] ?? '').localeCompare(b.stack[0] ?? '') || a.title.localeCompare(b.title),
      );
    case 'alpha':
    default:
      return list.sort((a, b) => a.title.localeCompare(b.title));
  }
}
