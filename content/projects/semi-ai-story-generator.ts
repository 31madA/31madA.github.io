import type { Project } from '../../src/schemas/content';

export const semiAiStoryGenerator: Project = {
  slug: 'semi-ai-story-generator',
  title: 'Local-First Collaborative Narrative & Lore Co-Writer (Semi-AI Story Generator)',
  tagline:
    'Offline long-form story and lore studio pairing local Ollama LLMs with structured continuity and chapter state.',
  status: 'completed',
  featured: false,
  priority: 12,
  timeframe: '2026-05',
  domains: ['ai-ml', 'applications'],
  stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'Ollama', 'SQLite / JSON'],
  summary:
    'A local-first creative writing and narrative architecture application that pairs human authoring with local Ollama LLM inference to maintain consistent lore books, character sheets, timelines, scene outlines, and multi-chapter continuity without sending manuscripts to cloud APIs.',
  architecture: {
    overview:
      'A React + Vite workspace communicates with a local backend service that orchestrates context assembly from structured project stores (characters, world lore, timeline events, and prior chapter summaries) before prompting a local Ollama model. Authors can steer, edit, or regenerate individual scene beats while keeping canonical world state synchronized on disk.',
    components: [
      {
        name: 'Continuity & lore context assembler',
        role: 'Indexes active characters, faction/world lore, and chapter summaries into bounded prompt context windows',
        tech: 'Python + FastAPI',
      },
      {
        name: 'Local LLM inference bridge',
        role: 'Streams scene drafts, dialogue expansions, and consistency checks from local models with zero external telemetry',
        tech: 'Ollama HTTP / Streaming API',
      },
      {
        name: 'Authoring studio UI',
        role: 'Provides split-pane chapter editing, lore cards, timeline ordering, and human-in-the-loop beat approval',
        tech: 'React 18 + Vite + Tailwind CSS',
      },
    ],
    diagramAsset: null,
  },
  engineeringHighlights: [
    'Human-in-the-loop "Semi-AI" workflow where canonical plot, lore, and character constraints govern generation rather than unconstrained freeform prompting.',
    '100% offline execution against local Ollama weights so private manuscripts never leave the host machine.',
    'Structured persistence separating immutable world-building lore from iterative chapter drafts.',
  ],
  tradeoffs: [
    {
      decision:
        'Enforce structured lore and character cards as explicit prompt inputs rather than relying solely on vector search',
      rationale:
        'Long-form fiction breaks when core character traits are dropped by top-k similarity cutoffs; deterministic inclusion of active scene entities preserves narrative continuity.',
    },
    {
      decision: 'Target local Ollama models instead of cloud LLM providers',
      rationale:
        'Eliminates per-token costs during heavy iterative drafting and guarantees complete privacy for unpublished creative work.',
    },
  ],
  verification: {
    testCount: 12,
    metrics: [
      'Verified across multi-chapter story projects with persistent character, lore, and timeline state round-tripping',
      'Zero external network requests during drafting and local inference',
    ],
  },
  links: {
    repository: null,
    liveDemo: null,
    documentation: null,
  },
};
