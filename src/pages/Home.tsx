import { Link } from 'react-router-dom';
import { CapabilitiesMatrix } from '../components/CapabilitiesMatrix';
import { ProjectCard } from '../components/ProjectCard';
import { SectionHeader } from '../components/SectionHeader';
import { featuredProjects, siteProfile } from '../lib/content';
import { usePageMeta } from '../lib/usePageMeta';
import { BaseLayout } from '../layouts/BaseLayout';

export function Home() {
  usePageMeta('/');

  return (
    <BaseLayout>
      <section aria-labelledby="intro-heading" className="mb-14">
        <SectionHeader
          level={1}
          id="intro-heading"
          eyebrow="// overview"
          title="Systems, Security & Applied ML"
          description={siteProfile.headline}
        />
        <p className="font-mono text-xs text-surface-400">{siteProfile.availability}</p>
        <div className="mt-6 flex flex-wrap gap-3 font-mono text-xs">
          <Link
            to="/about"
            className="rounded-chip border border-accent-500 px-4 py-2 text-accent-400 transition-transform duration-150 ease-out hover:bg-accent-500 hover:text-surface-950 active:scale-[0.97]"
          >
            /about
          </Link>
          <Link
            to="/projects"
            className="rounded-chip border border-surface-700 px-4 py-2 text-surface-300 transition-transform duration-150 ease-out hover:border-surface-500 active:scale-[0.97]"
          >
            /projects
          </Link>
          <Link
            to="/resume"
            className="rounded-chip border border-surface-700 px-4 py-2 text-surface-300 transition-transform duration-150 ease-out hover:border-surface-500 active:scale-[0.97]"
          >
            /resume
          </Link>
        </div>
      </section>

      <section aria-labelledby="featured-heading" className="mb-14">
        <SectionHeader
          id="featured-heading"
          eyebrow="Selected work"
          title="Pinned case studies"
          description="Systems and inference work with documented architecture, trade-offs, and verification."
        />
        <div className="grid auto-rows-fr gap-4 sm:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section aria-labelledby="capabilities-heading">
        <SectionHeader
          id="capabilities-heading"
          eyebrow="Capability matrix"
          title="What I work with"
          description="Grouped by domain. No subjective ratings — each entry states the work it applies to."
        />
        <CapabilitiesMatrix />
      </section>
    </BaseLayout>
  );
}
