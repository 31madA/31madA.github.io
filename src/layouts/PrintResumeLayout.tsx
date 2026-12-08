import type { ReactNode } from 'react';
import { BaseLayout } from './BaseLayout';

export function PrintResumeLayout({ children }: { children: ReactNode }) {
  return (
    <BaseLayout>
      <article className="resume mx-auto max-w-3xl">{children}</article>
    </BaseLayout>
  );
}
