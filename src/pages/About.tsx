import { CapabilitiesMatrix } from '../components/CapabilitiesMatrix';
import { ContactLinks } from '../components/ContactLinks';
import { SectionHeader } from '../components/SectionHeader';
import { siteProfile } from '../lib/content';
import { usePageMeta } from '../lib/usePageMeta';
import { BaseLayout } from '../layouts/BaseLayout';

export function About() {
  usePageMeta('/about');

  return (
    <BaseLayout>
      <SectionHeader
        level={1}
        id="about-heading"
        eyebrow="Profile"
        title="About"
        description={siteProfile.headline}
      />
      <div className="mb-12 grid gap-8 sm:grid-cols-2">
        <section aria-labelledby="background-heading">
          <h2 id="background-heading" className="mb-3 text-lg font-semibold text-surface-100">
            Background
          </h2>
          <div className="space-y-4 text-sm leading-relaxed text-surface-400">
            {siteProfile.background.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-4 font-mono text-xs text-surface-500">
            {siteProfile.location} · {siteProfile.availability}
          </p>
        </section>
        <section aria-labelledby="principles-heading">
          <h2 id="principles-heading" className="mb-3 text-lg font-semibold text-surface-100">
            Engineering principles
          </h2>
          <ul className="space-y-2">
            {siteProfile.principles.map((principle) => (
              <li key={principle} className="flex gap-3 text-sm leading-relaxed text-surface-400">
                <span aria-hidden="true" className="font-mono text-accent-400">
                  —
                </span>
                <span>{principle}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section aria-labelledby="about-capabilities-heading" className="mb-12">
        <SectionHeader id="about-capabilities-heading" eyebrow="Tooling" title="Primary stack" />
        <CapabilitiesMatrix />
      </section>

      <section aria-labelledby="contact-heading">
        <SectionHeader id="contact-heading" eyebrow="Contact" title="Reach me" />
        <ContactLinks />
        {siteProfile.pgpKeyUrl && (
          <p className="mt-4 font-mono text-xs text-surface-500">
            PGP key: {siteProfile.pgpKeyUrl}
          </p>
        )}
      </section>
    </BaseLayout>
  );
}
