import type { Project } from '../../src/schemas/content';

export const ecommerceSourcingPlatform: Project = {
  slug: 'ecommerce-sourcing-platform',
  title: 'Multi-Tenant E-Commerce Sourcing & AI Verification Platform',
  tagline:
    'Role-gated product comparison engine pairing Playwright scraping, Manifest V3 page capture, and LLM contract analysis.',
  status: 'active',
  featured: false,
  priority: 6,
  timeframe: '2026-10',
  domains: ['applications', 'ai-ml'],
  stack: [
    'TypeScript',
    'Node.js',
    'Express',
    'React',
    'Drizzle ORM',
    'SQLite',
    'Playwright',
    'Manifest V3',
  ],
  summary:
    'A self-hosted, multi-tenant product comparison and deal-verification platform that scrapes marketplace and supplier listings, evaluates specifications against a customer-promise contract via pluggable LLMs, and computes margin and deal math.',
  architecture: {
    overview:
      'An Express + TypeScript backend manages role-scoped accounts (Sourcing VA, Validator, Administrator, Owner), Drizzle/SQLite persistence, and background comparison jobs. Retrieval runs through headless Playwright with persistent profiles, a Firecrawl fallback, or a paired Manifest V3 browser extension for gated pages. Pluggable AI providers evaluate normalized evidence text and images to produce structured buying verdicts.',
    components: [
      {
        name: 'Retrieval & capture tier',
        role: 'Scrapes marketplace and supplier pages via Playwright/Firecrawl or ingests DOM snapshots from a paired Manifest V3 extension',
        tech: 'Playwright + Chrome Extension (MV3)',
      },
      {
        name: 'Analysis & batch orchestrator',
        role: 'Runs single and pause/resume CSV batch pipelines against pluggable LLM engines and calculates landed cost/margin math',
        tech: 'Node.js + Express + TypeScript',
      },
      {
        name: 'Multi-tenant store & SPA',
        role: 'Enforces per-role interaction quotas, stores disk-backed evidence images, and renders interactive case workspaces',
        tech: 'React + Vite + Drizzle ORM + SQLite',
      },
    ],
    diagramAsset: null,
  },
  engineeringHighlights: [
    'Three-tier retrieval strategy (headless Playwright Ã¢â€ â€™ API fallback Ã¢â€ â€™ authenticated Manifest V3 operator capture) so bot-gated supplier pages never stall a sourcing workflow.',
    'Sequential CSV batch import pipeline with pause, resume, and per-row error isolation.',
    'Evidence images decoded from base64 and persisted on disk behind authenticated routes rather than bloating SQLite rows.',
  ],
  tradeoffs: [
    {
      decision: 'Pair a Manifest V3 browser extension with server-side Playwright scraping',
      rationale:
        'Some supplier portals require active human sessions or CAPTCHA clearance; letting the operator capture and push the live DOM from their browser guarantees 100% coverage.',
    },
    {
      decision:
        'Serve the built React SPA and Express API from a single same-origin process behind Cloudflare Tunnel',
      rationale:
        'Eliminates cross-origin cookie and CORS complexity while allowing single-command self-hosted deployment.',
    },
  ],
  verification: {
    testCount: 18,
    metrics: [
      'Automated server integration checks verifying role quotas, case lifecycle, and database migrations',
      '4 role tiers with strict per-role interaction and online-search limits',
    ],
  },
  links: {
    repository: null,
    liveDemo: null,
    documentation: null,
  },
};
