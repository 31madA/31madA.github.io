import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { CursorGlow } from '../components/CursorGlow';
import { Nav } from '../components/Nav';

export function BaseLayout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <div className="isolate min-h-screen">
      <CursorGlow />
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-12 px-6 py-10 lg:flex-row lg:gap-16 lg:px-12 lg:py-0">
        <Nav />
        <main id="main" tabIndex={-1} className="min-w-0 flex-1 lg:py-16">
          {children}
        </main>
      </div>
    </div>
  );
}
