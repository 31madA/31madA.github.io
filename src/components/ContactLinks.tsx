import { siteProfile } from '../lib/content';

function isExternal(href: string): boolean {
  return /^https?:\/\//.test(href);
}

export function ContactLinks() {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs">
      {siteProfile.contactLinks.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            className="text-surface-400 underline decoration-surface-700 underline-offset-4 hover:text-accent-400"
            {...(isExternal(link.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
