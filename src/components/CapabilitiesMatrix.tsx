import { capabilities } from '../lib/content';

export function CapabilitiesMatrix() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {capabilities.map((group) => (
        <section
          key={group.title}
          className="rounded-card border border-surface-800 bg-surface-900 p-4"
        >
          <h3 className="mb-4 font-mono text-sm font-semibold text-accent-400">{group.title}</h3>
          <ul className="space-y-4">
            {group.skills.map((skill) => (
              <li key={skill.name}>
                <p className="font-mono text-xs text-surface-200">{skill.name}</p>
                <p className="mt-1 text-xs leading-relaxed text-surface-400">{skill.context}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
