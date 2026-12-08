import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SectionHeader } from '../components/SectionHeader';
import { capabilities, siteProfile } from '../lib/content';
import { usePageMeta } from '../lib/usePageMeta';
import { PrintResumeLayout } from '../layouts/PrintResumeLayout';
import type { Certification } from '../schemas/content';

export function Resume() {
  usePageMeta('/resume');
  const [expandedCert, setExpandedCert] = useState<Certification | null>(null);

  useEffect(() => {
    if (!expandedCert) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setExpandedCert(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [expandedCert]);

  return (
    <PrintResumeLayout>
      <header className="mb-8 border-b border-surface-800 pb-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="text-balance text-3xl font-semibold text-surface-100">
            {siteProfile.name}
          </h1>
          <span className="font-mono text-xs font-medium text-accent-400">
            {siteProfile.designation}
          </span>
        </div>
        <p className="mt-2 text-sm text-surface-300">{siteProfile.headline}</p>
        <p className="mt-2 font-mono text-xs text-surface-400">{siteProfile.availability}</p>
        <p className="mt-2 font-mono text-xs text-surface-500">
          {siteProfile.location} ·{' '}
          <a href={`mailto:${siteProfile.email}`} className="text-accent-400 hover:underline">
            {siteProfile.email}
          </a>{' '}
          ·{' '}
          <a
            href={siteProfile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-400 hover:underline"
          >
            {siteProfile.github.replace(/^https?:\/\//, '')}
          </a>
        </p>
      </header>

      <section aria-labelledby="resume-summary-heading" className="mb-8">
        <h2
          id="resume-summary-heading"
          className="mb-2 font-mono text-xs uppercase tracking-widest text-accent-400"
        >
          Executive Summary
        </h2>
        <p className="text-sm leading-relaxed text-surface-300">{siteProfile.resumeSummary}</p>
      </section>

      <section aria-labelledby="resume-education-heading" className="mb-8">
        <h2
          id="resume-education-heading"
          className="mb-3 font-mono text-xs uppercase tracking-widest text-accent-400"
        >
          Education
        </h2>
        <div className="space-y-4">
          {siteProfile.education.map((edu) => (
            <div
              key={`${edu.institution}-${edu.degree}`}
              className="rounded-card border border-surface-800 bg-surface-900/40 p-4"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-semibold text-surface-100">{edu.degree}</h3>
                <span className="numeric font-mono text-xs text-surface-400">{edu.timeframe}</span>
              </div>
              <p className="mt-1 font-mono text-xs text-accent-400">{edu.institution}</p>
              <ul className="mt-2.5 space-y-1 text-sm text-surface-400">
                {edu.details.map((detail) => (
                  <li key={detail} className="flex gap-2">
                    <span aria-hidden="true" className="font-mono text-accent-400">
                      —
                    </span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="resume-certifications-heading" className="mb-8">
        <h2
          id="resume-certifications-heading"
          className="mb-3 font-mono text-xs uppercase tracking-widest text-accent-400"
        >
          Certifications
        </h2>
        <div className="space-y-6">
          {siteProfile.certifications.map((cert) => (
            <div
              key={`${cert.issuer}-${cert.name}`}
              className="rounded-card border border-surface-800 bg-surface-900/60 p-5"
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                <img
                  src={cert.badgeImage}
                  alt={`${cert.issuer} ${cert.name} verified badge`}
                  width={144}
                  height={144}
                  className="h-36 w-36 shrink-0 rounded-lg border border-surface-800 bg-surface-950 p-1"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-semibold text-surface-100">{cert.name}</h3>
                    <span className="numeric font-mono text-xs text-surface-500">
                      Issued {cert.issued}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-xs text-accent-400">{cert.issuer}</p>
                  <ul className="mt-3 space-y-1.5 text-sm text-surface-400">
                    {cert.skills.map((skill) => (
                      <li key={skill} className="flex gap-2">
                        <span aria-hidden="true" className="font-mono text-accent-400">
                          —
                        </span>
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="no-print mt-4 flex flex-wrap items-center gap-4 font-mono text-xs">
                    <a
                      href={cert.certificatePdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent-400 underline underline-offset-4 hover:text-surface-100"
                    >
                      Open certificate PDF ↗
                    </a>
                    <span className="text-surface-500">
                      Click certificate below to expand for QR verification
                    </span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setExpandedCert(cert)}
                aria-label={`Expand ${cert.issuer} ${cert.name} certificate to scan QR code`}
                className="group relative mt-5 block w-full cursor-zoom-in overflow-hidden rounded-lg border border-surface-800 bg-surface-950 text-left transition-all duration-150 ease-out hover:border-accent-500 active:scale-[0.97]"
              >
                <img
                  src={cert.certificateImage}
                  alt={`${cert.issuer} ${cert.name} certificate of course completion`}
                  width={2200}
                  height={1700}
                  loading="lazy"
                  className="block h-auto w-full"
                />
                <span className="no-print pointer-events-none absolute bottom-3 right-3 rounded-chip border border-surface-700 bg-surface-950/90 px-2.5 py-1 font-mono text-xs text-surface-200 opacity-0 transition-opacity duration-150 ease-out group-hover:opacity-100">
                  Click to expand
                </span>
              </button>
            </div>
          ))}
        </div>
      </section>

      {expandedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${expandedCert.issuer} ${expandedCert.name} certificate preview`}
          onClick={() => setExpandedCert(null)}
          className="no-print fixed inset-0 z-50 flex cursor-zoom-out items-center justify-center bg-surface-950/85 p-4 backdrop-blur-sm sm:p-8"
        >
          <img
            src={expandedCert.certificateImage}
            alt={`${expandedCert.issuer} ${expandedCert.name} expanded certificate`}
            width={2200}
            height={1700}
            className="block max-h-[90vh] max-w-[90vw] rounded-lg object-contain shadow-2xl"
          />
        </div>
      )}

      <section aria-labelledby="resume-engineering-heading" className="mb-8">
        <h2
          id="resume-engineering-heading"
          className="mb-3 font-mono text-xs uppercase tracking-widest text-accent-400"
        >
          Independent Engineering &amp; Selected Systems
        </h2>
        <div className="space-y-4">
          {siteProfile.resumeProjects.map((project) => (
            <div
              key={project.title}
              className="rounded-card border border-surface-800 bg-surface-900/40 p-4"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-semibold text-surface-100">{project.title}</h3>
                <span className="font-mono text-xs text-accent-400">{project.domain}</span>
              </div>
              <p className="mt-1 font-mono text-xs text-surface-500">{project.stack.join(' · ')}</p>
              <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-surface-300">
                {project.highlights.map((bullet) => (
                  <li key={bullet} className="flex gap-2">
                    <span aria-hidden="true" className="font-mono text-accent-400">
                      →
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="resume-hackathons-heading" className="mb-8">
        <h2
          id="resume-hackathons-heading"
          className="mb-3 font-mono text-xs uppercase tracking-widest text-accent-400"
        >
          Hackathons &amp; Competitive Builds
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {siteProfile.hackathons.map((entry) => (
            <div
              key={`${entry.role}-${entry.format}`}
              className="rounded-card border border-surface-800 bg-surface-900/40 p-4"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-semibold text-surface-100">{entry.role}</h3>
                <span className="font-mono text-xs text-accent-400">{entry.format}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-surface-300">{entry.summary}</p>
              <p className="mt-2.5 font-mono text-xs text-surface-500">{entry.stack.join(' · ')}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="resume-skills-heading" className="mb-8">
        <h2
          id="resume-skills-heading"
          className="mb-3 font-mono text-xs uppercase tracking-widest text-accent-400"
        >
          Technical Capabilities
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {capabilities.map((group) => (
            <div
              key={group.title}
              className="rounded-card border border-surface-800 bg-surface-900/40 p-3.5"
            >
              <p className="font-mono text-xs font-semibold text-surface-200">{group.title}</p>
              <p className="mt-1.5 text-sm text-surface-400">
                {group.skills.map((skill) => skill.name).join(' · ')}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="no-print border-t border-surface-800 pt-6">
        <SectionHeader
          id="resume-download-heading"
          eyebrow="Export"
          title="Download or print resume"
          description="Download the formatted 1-page PDF or editable Word (.docx) file, or use your browser's print dialog (Ctrl+P)."
        />
        <div className="flex flex-wrap gap-3 font-mono text-xs">
          <a
            href={siteProfile.resumePdf}
            download="Jasper_Lee_Reves_Resume.pdf"
            className="rounded-chip border border-accent-500 px-4 py-2 text-accent-400 transition-transform duration-150 ease-out hover:bg-accent-500 hover:text-surface-950 active:scale-[0.97]"
          >
            Download PDF
          </a>
          <a
            href="/assets/Jasper_Lee_Reves_Resume.docx"
            download="Jasper_Lee_Reves_Resume.docx"
            className="rounded-chip border border-surface-700 px-4 py-2 text-surface-300 transition-transform duration-150 ease-out hover:border-surface-500 active:scale-[0.97]"
          >
            Download Word (.docx)
          </a>
        </div>
        <Link
          to="/projects"
          className="mt-6 inline-block font-mono text-xs text-accent-400 underline"
        >
          ← Projects
        </Link>
      </div>
    </PrintResumeLayout>
  );
}
