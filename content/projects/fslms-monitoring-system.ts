import type { Project } from '../../src/schemas/content';

export const fslmsMonitoringSystem: Project = {
  slug: 'fslms-monitoring-system',
  title: 'Full-Stack Live System & Telemetry Monitoring Platform (FSLMS)',
  tagline:
    'Multi-client host telemetry pipeline with async Python collectors and Textual, PyQt6, and Next.js views.',
  status: 'deferred',
  featured: false,
  priority: 10,
  timeframe: '2026-06',
  domains: ['systems', 'applications'],
  stack: ['Python', 'FastAPI', 'SQLAlchemy', 'aiosqlite', 'Textual TUI', 'PyQt6', 'Next.js'],
  summary:
    'An end-to-end host telemetry and live monitoring platform comprising async OS collectors (CPU, RAM, disk, network, WMI GPU, and process deltas), a WebSocket/SQLite ingestion backend, and three concurrent operator interfaces (Terminal TUI, PyQt6 desktop, and Next.js web). Development is currently deferred after completing 29 of 89 planned enterprise milestones.',
  architecture: {
    overview:
      'An async Python monitoring agent polls psutil and Windows WMI counters, normalizes observations into a shared universal event taxonomy, and pushes snapshots through an in-memory queue to a FastAPI + aiosqlite backend managed by Alembic migrations. Three client surfacesÃ¢â‚¬â€a Textual terminal dashboard, a PyQt6 desktop window, and a Next.js + Tailwind web appÃ¢â‚¬â€consume live telemetry over WebSockets and REST.',
    components: [
      {
        name: 'Async monitoring agent',
        role: 'Collects CPU per-core load, RAM/swap, disk I/O, network throughput, WMI GPU stats, and process snapshots/deltas',
        tech: 'Python (psutil / WMI / asyncio)',
      },
      {
        name: 'Event pipeline & hot storage',
        role: 'Ingests structured telemetry into async SQLite models and broadcasts live state over WebSockets',
        tech: 'FastAPI + SQLAlchemy + aiosqlite + Alembic',
      },
      {
        name: 'Tri-surface operator clients',
        role: 'Renders live gauges and top-30 process tables across terminal, native desktop, and browser views',
        tech: 'Textual (TUI) + PyQt6 + Next.js',
      },
    ],
    diagramAsset: null,
  },
  engineeringHighlights: [
    'Universal event schema taxonomy spanning hardware, software, filesystem, network, security, and system domains.',
    'Proven end-to-end telemetry pipeline verified from agent collection through async SQLite persistence to WebSocket/JSON consumption.',
    'Development intentionally deferred (put on hold) after Phase 0Ã¢â‚¬â€œ7 core delivery to prioritize focused single-purpose Rust/Tauri diagnostics (RAMDash, SystemSecurityMonitor).',
  ],
  tradeoffs: [
    {
      decision:
        'Defer Phases 8Ã¢â‚¬â€œ10 (100-node mTLS fleet scaling, ClickHouse cold tier, and LLM log summarization)',
      rationale:
        'Building a monolithic 10-phase SIEM + fleet manager as a solo project diluted focus; splitting security monitoring and memory diagnostics into dedicated Rust tools shipped faster and with higher reliability.',
    },
    {
      decision:
        'Share one typed Python domain model package (shared/models/) across agent, backend, TUI, and desktop tiers',
      rationale:
        'Eliminates schema drift between the collector payloads, SQLAlchemy persistence records, and Python UI consumers.',
    },
  ],
  verification: {
    testCount: 10,
    metrics: [
      '29 of 89 roadmap milestones completed across Phases 0Ã¢â‚¬â€œ7 before deferral',
      'End-to-end verification script validating agent -> aiosqlite DB -> FastAPI -> client JSON pipeline',
    ],
  },
  links: {
    repository: null,
    liveDemo: null,
    documentation: null,
  },
};
