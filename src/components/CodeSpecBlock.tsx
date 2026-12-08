import type { ReactNode } from 'react';

export interface SpecItem {
  label: string;
  value: ReactNode;
}

export function CodeSpecBlock({ items }: { items: SpecItem[] }) {
  return (
    <dl className="grid gap-x-6 gap-y-3 rounded-card border border-surface-800 bg-surface-900 p-4 sm:grid-cols-2">
      {items.map((item) => (
        <div key={item.label} className="min-w-0">
          <dt className="font-mono text-[0.6875rem] uppercase tracking-widest text-surface-500">
            {item.label}
          </dt>
          <dd className="mt-1 break-words font-mono text-xs text-surface-200">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
