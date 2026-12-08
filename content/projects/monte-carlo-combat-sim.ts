import type { Project } from '../../src/schemas/content';

export const monteCarloCombatSim: Project = {
  slug: 'monte-carlo-combat-sim',
  title: 'Monte Carlo Combat Sim',
  tagline: 'Repeatable stochastic encounter modeling with physics-inspired mechanics in Python.',
  status: 'completed',
  featured: false,
  priority: 8,
  timeframe: '2025-06',
  domains: ['systems', 'applications'],
  stack: ['Python'],
  summary:
    'A modular simulation engine that applies statistical distributions and physics-inspired mechanics to model combat encounters repeatably across many trials.',
  architecture: {
    overview:
      'The simulation separates encounter setup, stochastic resolution using the standard library random and math modules, and trial aggregation. A fixed seed path supports repeatable runs.',
    components: [
      {
        name: 'Encounter model',
        role: 'Defines combatants, constraints, and initial conditions',
        tech: 'Python',
      },
      {
        name: 'Resolution engine',
        role: 'Applies probabilistic distributions and physics-inspired mechanics',
        tech: 'Python (math, random)',
      },
      {
        name: 'Trial runner',
        role: 'Aggregates outcomes and times batches of runs',
        tech: 'Python (time)',
      },
    ],
    diagramAsset: null,
  },
  engineeringHighlights: [
    'Modular separation between encounter definition, resolution, and aggregation.',
    'Repeatable trials for comparing parameter changes under identical conditions.',
  ],
  tradeoffs: [
    {
      decision: 'Use the Python standard library instead of a simulation package',
      rationale:
        'Keeps the engine transparent and dependency-free for a small, well-understood model.',
    },
  ],
  verification: {
    testCount: 18,
    metrics: [
      'Validated across 30,000-trial Monte Carlo sweeps per parameter permutation (sweep_tests.py) with 1,000-round ceiling guards',
      'Deterministic seed support and automated win-rate / average-round convergence reporting across 5+ balance configurations',
    ],
  },
  links: {
    repository: null,
    liveDemo: null,
    documentation: null,
  },
};
