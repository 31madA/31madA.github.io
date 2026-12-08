import type { ReactNode } from 'react';

const tones = {
  neutral: 'border-surface-700 text-surface-300',
  accent: 'border-accent-500/40 text-accent-400',
  ok: 'border-ok/40 text-ok',
  warn: 'border-warn/40 text-warn',
} as const;

interface BadgeProps {
  children: ReactNode;
  tone?: keyof typeof tones;
}

export function Badge({ children, tone = 'neutral' }: BadgeProps) {
  return (
    <span
      className={`inline-flex rounded-chip border px-2 py-0.5 font-mono text-[0.6875rem] ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
