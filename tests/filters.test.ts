import { describe, expect, it } from 'vitest';
import { projects } from '../content/projects';
import {
  buildFilterHref,
  filterProjects,
  parseDomainFilter,
  parseSortOption,
  sortProjects,
} from '../src/lib/filters';

describe('filter utilities', () => {
  it('falls back to all for an unknown domain', () => {
    expect(parseDomainFilter('nope')).toBe('all');
    expect(parseDomainFilter(null)).toBe('all');
  });

  it('falls back to alpha for an unknown sort option', () => {
    expect(parseSortOption('nope')).toBe('alpha');
    expect(parseSortOption(null)).toBe('alpha');
    expect(parseSortOption('date')).toBe('date');
  });

  it('filters by domain', () => {
    const result = filterProjects(projects, 'ai-ml', '');
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((project) => project.domains.includes('ai-ml'))).toBe(true);
  });

  it('filters by stack keyword case-insensitively', () => {
    const result = filterProjects(projects, 'all', 'onnx');
    expect(result.map((project) => project.slug)).toContain('vision-classifier-service');
  });

  it('combines domain and stack filters', () => {
    const result = filterProjects(projects, 'systems', 'python');
    expect(result.map((project) => project.slug)).toContain('vision-classifier-service');
  });

  it('sorts projects alphabetically, by completed status, by date created, and by tech stack', () => {
    const alpha = sortProjects(projects, 'alpha');
    expect(alpha[0].title.localeCompare(alpha[alpha.length - 1].title)).toBeLessThanOrEqual(0);

    const completed = sortProjects(projects, 'completed');
    expect(completed[0].status).toBe('completed');

    const byDate = sortProjects(projects, 'date');
    expect(byDate[0].timeframe >= byDate[byDate.length - 1].timeframe).toBe(true);

    const byStack = sortProjects(projects, 'stack');
    expect(
      byStack[0].stack[0].localeCompare(byStack[byStack.length - 1].stack[0]),
    ).toBeLessThanOrEqual(0);
  });

  it('builds shareable URLs', () => {
    expect(buildFilterHref('all', '')).toBe('/projects');
    expect(buildFilterHref('systems', 'rust')).toBe('/projects?domain=systems&q=rust');
    expect(buildFilterHref('all', '', 'date')).toBe('/projects?sort=date');
  });
});
