interface SectionHeaderProps {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  level?: 1 | 2;
}

export function SectionHeader({ id, eyebrow, title, description, level = 2 }: SectionHeaderProps) {
  const Heading = level === 1 ? 'h1' : 'h2';

  return (
    <header className="mb-6">
      <p className="mb-2 font-mono text-xs uppercase tracking-widest text-accent-400">{eyebrow}</p>
      <Heading id={id} className="text-balance text-2xl font-semibold text-surface-100 sm:text-3xl">
        {title}
      </Heading>
      {description && (
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-surface-400">{description}</p>
      )}
    </header>
  );
}
