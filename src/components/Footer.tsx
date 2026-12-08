import { siteProfile } from '../lib/content';
import { ContactLinks } from './ContactLinks';

export function Footer() {
  return (
    <footer className="no-print mt-16 border-t border-surface-800">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-6">
        <p className="font-mono text-xs text-surface-500">
          {siteProfile.name} · {siteProfile.location}
        </p>
        <ContactLinks />
      </div>
    </footer>
  );
}
