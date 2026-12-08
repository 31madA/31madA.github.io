import { Link, useSearchParams } from 'react-router-dom';
import type { ChangeEvent, FormEvent } from 'react';
import {
  buildFilterHref,
  DOMAIN_FILTERS,
  SORT_LABELS,
  SORT_OPTIONS,
  type DomainFilter,
  type SortOption,
} from '../lib/filters';

export function FilterBar({
  domain,
  query,
  sort,
}: {
  domain: DomainFilter;
  query: string;
  sort: SortOption;
}) {
  const [, setSearchParams] = useSearchParams();

  function updateParams(nextDomain: string, nextQuery: string, nextSort: string) {
    const params = new URLSearchParams();
    if (nextSort !== 'alpha') {
      params.set('sort', nextSort);
    }
    if (nextDomain !== 'all') {
      params.set('domain', nextDomain);
    }
    if (nextQuery) {
      params.set('q', nextQuery);
    }
    setSearchParams(params);
  }

  function handleSortChange(event: ChangeEvent<HTMLSelectElement>) {
    updateParams(domain, query.trim(), event.target.value);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const nextDomain = String(form.get('domain') ?? 'all');
    const nextQuery = String(form.get('q') ?? '').trim();
    const nextSort = String(form.get('sort') ?? 'alpha');
    updateParams(nextDomain, nextQuery, nextSort);
  }

  return (
    <div className="mb-8">
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <label htmlFor="project-sort" className="sr-only">
          Sort projects
        </label>
        <select
          id="project-sort"
          name="sort"
          value={sort}
          onChange={handleSortChange}
          aria-label="Sort projects"
          className="cursor-pointer rounded-chip border border-surface-700 bg-surface-900 px-2.5 py-1 font-mono text-xs text-surface-200 transition-colors hover:border-surface-500 focus:border-accent-500"
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {SORT_LABELS[option]}
            </option>
          ))}
        </select>

        <span aria-hidden="true" className="hidden h-4 w-px bg-surface-800 sm:inline-block" />

        <nav aria-label="Filter projects by domain" className="flex flex-wrap gap-2">
          {DOMAIN_FILTERS.map((item) => (
            <Link
              key={item}
              to={buildFilterHref(item, query, sort)}
              aria-current={domain === item ? 'true' : undefined}
              className={`rounded-chip border px-3 py-1 font-mono text-xs ${
                domain === item
                  ? 'border-accent-500 text-accent-400'
                  : 'border-surface-700 text-surface-400 hover:border-surface-500'
              }`}
            >
              {item}
            </Link>
          ))}
        </nav>
      </div>
      <form
        method="get"
        action="/projects"
        onSubmit={handleSubmit}
        className="flex flex-wrap gap-2"
      >
        <input type="hidden" name="sort" value={sort} />
        <input type="hidden" name="domain" value={domain} />
        <label htmlFor="stack-query" className="sr-only">
          Search by stack keyword
        </label>
        <input
          id="stack-query"
          name="q"
          type="search"
          defaultValue={query}
          placeholder="Filter by stack keyword"
          className="min-w-0 flex-1 rounded-chip border border-surface-700 bg-surface-900 px-3 py-2 font-mono text-xs text-surface-200 placeholder:text-surface-500"
        />
        <button
          type="submit"
          className="rounded-chip border border-accent-500 px-4 py-2 font-mono text-xs text-accent-400 hover:bg-accent-500 hover:text-surface-950"
        >
          Apply
        </button>
      </form>
    </div>
  );
}
