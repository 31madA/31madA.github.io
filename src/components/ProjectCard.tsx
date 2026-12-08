import { Link } from 'react-router-dom';
import type { Project } from '../schemas/content';
import { Badge } from './Badge';

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex h-full cursor-pointer flex-col rounded-card border border-surface-800 bg-surface-900 p-4 transition-all duration-150 ease-out hover:border-accent-500/50 active:scale-[0.97]">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Badge
          tone={
            project.status === 'active' ? 'ok' : project.status === 'deferred' ? 'warn' : 'neutral'
          }
        >
          {project.status}
        </Badge>
        <span className="numeric font-mono text-xs text-surface-500">{project.timeframe}</span>
      </div>
      <h3 className="text-balance text-lg font-semibold text-surface-100">
        <Link
          to={`/projects/${project.slug}`}
          className="after:absolute after:inset-0 after:content-[''] group-hover:text-accent-400"
        >
          {project.title}
        </Link>
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-surface-400">{project.tagline}</p>
      <ul className="mt-auto flex flex-wrap gap-1.5 pt-4">
        {project.stack.map((item) => (
          <li key={item}>
            <Badge>{item}</Badge>
          </li>
        ))}
      </ul>
    </article>
  );
}
