import type { Project } from '../../src/schemas/content';

export const hostIntrusionMonitor: Project = {
  slug: 'host-intrusion-monitor',
  title: 'Host-Based Intrusion Detection & Security Monitor',
  tagline:
    'Windows endpoint security monitor with process anomaly analysis, entropy-based ransomware watchers, and SIEM forwarding.',
  status: 'completed',
  featured: true,
  priority: 2,
  timeframe: '2026-05',
  domains: ['security', 'systems'],
  stack: ['Rust', 'Tauri 2.x', 'React', 'TypeScript', 'SQLite'],
  summary:
    'A host-based intrusion detection system (HIDS) for Windows that correlates process behavior, registry persistence, file-system entropy spikes, and network activity into an actionable local security console.',
  architecture: {
    overview:
      'A privileged Rust core hosted inside a Tauri 2.x desktop daemon runs concurrent collectors for process execution, Windows Registry persistence keys, file-system write watchers, and active network sockets. Events pass through a correlation and scoring engine backed by SQLite, triggering automated containment (kill, block, quarantine) and optional syslog/SIEM forwarding.',
    components: [
      {
        name: 'Telemetry collectors',
        role: 'Monitors live process trees, registry autorun keys, honeytokens, and socket connections',
        tech: 'Rust (sysinfo / WinAPI)',
      },
      {
        name: 'Ransomware & anomaly engine',
        role: 'Calculates file-write Shannon entropy spikes, evaluates persistence rules, and dispatches auto-response',
        tech: 'Rust + rusqlite',
      },
      {
        name: 'Security console & SIEM forwarder',
        role: 'Renders live correlation feeds, configuration audits, and forwards structured alerts over syslog',
        tech: 'Tauri 2.x + React + TypeScript',
      },
    ],
    diagramAsset: null,
  },
  engineeringHighlights: [
    'Real-time file-system watchers paired with entropy analysis and honeytoken tripwires to detect rapid encryption patterns.',
    'Automated containment pipeline supporting configurable process termination, network blocking, and file quarantine.',
    'Tamper-aware background tray operation with local SQLite audit trails and RFC-compliant SIEM syslog export.',
  ],
  tradeoffs: [
    {
      decision:
        'Combine Shannon entropy checks with honeytoken watchers instead of relying on signature lists alone',
      rationale:
        'Behavioral detection catches zero-day or custom encryption loops regardless of binary hash, while honeytokens provide high-signal, low-false-positive tripwires.',
    },
    {
      decision: 'Build on Tauri 2.x and Rust rather than Electron',
      rationale:
        'A persistent background security monitor must keep its own memory and CPU footprint minimal so it does not degrade host performance.',
    },
  ],
  verification: {
    testCount: 30,
    metrics: [
      '14 major defensive capability modules implemented end to end',
      'Local SQLite event correlation with sub-second UI alert propagation',
    ],
  },
  links: {
    repository: null,
    liveDemo: null,
    documentation: null,
  },
};
