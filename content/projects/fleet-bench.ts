import type { Project } from '../../src/schemas/content';

export const fleetBench: Project = {
  slug: 'fleet-bench',
  title: 'Fleet Bench',
  tagline: 'Thermal-capped multi-node stress runs driven by Rust agents and a C# control plane.',
  status: 'active',
  featured: true,
  priority: 1,
  timeframe: '2026-11',
  domains: ['systems', 'applications'],
  stack: ['Rust', 'C#', 'HTML', 'Alpine.js', 'Telemetry APIs'],
  summary:
    'A distributed hardware benchmarking suite that keeps stress workloads inside declared thermal and wattage ceilings while exposing live run state to a browser dashboard.',
  architecture: {
    overview:
      'Rust worker agents execute multithreaded stress workloads on each node and enforce local power limits. A C# control plane owns enrollment, authentication telemetry recovery, scheduling, and the run state machine. A lightweight HTML/Alpine.js dashboard renders live results from the telemetry API.',
    components: [
      {
        name: 'Worker agent',
        role: 'Runs stress workloads and enforces local thermal and wattage caps',
        tech: 'Rust',
      },
      {
        name: 'Control plane',
        role: 'Node enrollment, auth telemetry recovery, scheduling, run state machine',
        tech: 'C#',
      },
      {
        name: 'Telemetry API',
        role: 'Streams run state, measurements, and failures to the dashboard',
        tech: 'HTTP / JSON',
      },
      {
        name: 'Dashboard',
        role: 'Live benchmark view and run controls (bench.html)',
        tech: 'HTML + Alpine.js',
      },
    ],
    diagramAsset: null,
  },
  engineeringHighlights: [
    'Multithreaded stress execution with per-node CapacityCeilingMarginC and wattage caps enforced at the agent boundary.',
    'Resilient enrollment and auth telemetry recovery so transient node failures do not corrupt run state.',
    'Explicit state-machine handling for failed and interrupted runs instead of silent restart loops.',
    '120+ automated tests covering agent behavior, control-plane transitions, and telemetry paths.',
  ],
  tradeoffs: [
    {
      decision: 'Enforce power ceilings in the worker rather than centrally',
      rationale:
        'The agent observes hardware state locally; a central controller would react too slowly to thermal spikes.',
    },
    {
      decision: 'Alpine.js for the dashboard instead of a SPA framework',
      rationale:
        'The dashboard has a narrow read-and-trigger surface; a build step and hydration would add cost without benefit.',
    },
  ],
  verification: {
    testCount: 120,
    metrics: [
      '120+ automated tests',
      '[TODO: add measured throughput and thermal-ceiling figures from final runs]',
    ],
  },
  links: {
    repository: null,
    liveDemo: null,
    documentation: null,
  },
};
