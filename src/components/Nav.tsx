import { Link, NavLink } from 'react-router-dom';
import { siteProfile } from '../lib/content';
import { ContactLinks } from './ContactLinks';

const links = [
  { to: '/', label: 'Overview', end: true },
  { to: '/about', label: 'About', end: false },
  { to: '/projects', label: 'Projects', end: false },
  { to: '/resume', label: 'Resume', end: false },
];

export function Nav() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-chip focus:bg-accent-500 focus:px-3 focus:py-2 focus:text-surface-950"
      >
        Skip to content
      </a>
      <aside className="no-print lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-80 lg:shrink-0 lg:flex-col lg:justify-between lg:py-16 xl:w-96">
        <div>
          <Link
            to="/"
            className="block text-balance text-3xl font-semibold tracking-tight text-surface-100 hover:text-accent-400 sm:text-4xl"
          >
            {siteProfile.name}
          </Link>
          <p className="mt-2 font-mono text-sm font-medium text-accent-400">
            {siteProfile.designation}
          </p>
          <p className="mt-4 max-w-xs text-balance text-sm leading-relaxed text-surface-400">
            {siteProfile.tagline}
          </p>

          <nav aria-label="Primary" className="mt-10">
            <ul className="flex flex-col space-y-2 font-mono uppercase tracking-widest">
              {links.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.end}
                    className={({ isActive }) =>
                      `group inline-flex items-center gap-4 py-1.5 transition-all duration-200 ease-out active:scale-[0.97] ${
                        isActive
                          ? 'text-sm font-semibold text-accent-400'
                          : 'text-xs text-surface-400 hover:text-surface-100'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span
                          aria-hidden="true"
                          className={`inline-block h-px transition-all duration-200 ease-out ${
                            isActive
                              ? 'w-16 bg-accent-400'
                              : 'w-8 bg-surface-500 group-hover:w-12 group-hover:bg-surface-200'
                          }`}
                        />
                        <span>{link.label}</span>
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 space-y-3 border-t border-surface-800 pt-6 lg:mt-0">
          <p className="font-mono text-xs text-surface-500">{siteProfile.location}</p>
          <ContactLinks />
        </div>
      </aside>
    </>
  );
}
