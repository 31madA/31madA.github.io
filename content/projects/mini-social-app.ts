import type { Project } from '../../src/schemas/content';

export const miniSocialApp: Project = {
  slug: 'mini-social-app',
  title: 'Community Discussion & Account-Verified Social Platform (MiniSocialApp)',
  tagline:
    'Reddit-style community discussion app iterated across three MVC revisions with SMTP/outbox account verification.',
  status: 'completed',
  featured: false,
  priority: 13,
  timeframe: '2026-04',
  domains: ['applications'],
  stack: ['Python', 'Flask / FastAPI', 'SQLite', 'SMTP / Outbox Verification', 'MVC'],
  summary:
    'A full-featured community social application modeled on topic-based forums, refactored across three architectural revisions to support communities, nested commenting, voting, saved posts, and gated email/phone account verification and recovery.',
  architecture: {
    overview:
      'Built on a clean MVC separation, the application gates profile setup behind a contact verification workflow that dispatches verification codes via configured SMTP or falls back to a deterministic local development outbox (storage/dev_verification_outbox.txt). Users create posts across topic communities, vote, comment, bookmark items, and recover accounts through SQL-backed token lifecycles.',
    components: [
      {
        name: 'Identity & verification gate',
        role: 'Manages registration, email/phone verification codes, account recovery tokens, and SMTP / dev-outbox routing',
        tech: 'Python + SMTP + SQLite',
      },
      {
        name: 'Community & feed controller',
        role: 'Handles community membership, post creation, upvote/downvote tallying, nested comments, and saved bookmarks',
        tech: 'Python MVC Controllers',
      },
      {
        name: 'Relational schema & migrations',
        role: 'Persists users, verification states, posts, votes, and comments with idempotent SQL schema upgrades',
        tech: 'SQLite (alter_users_for_verification_recovery.sql)',
      },
    ],
    diagramAsset: null,
  },
  engineeringHighlights: [
    'Dual-transport verification pipeline: production SMTP delivery paired with a local file-backed outbox fallback so offline development and testing require zero third-party mail credentials.',
    'Iterated through three structural refactorings to decouple authentication, feed ranking, and persistence layers.',
    'Idempotent SQL migration scripts for upgrading existing user databases with verification and recovery columns.',
  ],
  tradeoffs: [
    {
      decision: 'Provide a deterministic local file outbox when SMTP credentials are absent',
      rationale:
        'Allows end-to-end verification and password-recovery testing on air-gapped or local dev machines without mocking the auth controller.',
    },
    {
      decision: 'Enforce contact verification before profile completion',
      rationale:
        'Prevents unverified automated accounts from polluting community feeds or vote tallies.',
    },
  ],
  verification: {
    testCount: 15,
    metrics: [
      '3 major architectural iterations completed from initial desktop MVC prototype to verified account-recovery release',
      'End-to-end verification of registration, dev-outbox token capture, login gating, and post/vote persistence',
    ],
  },
  links: {
    repository: null,
    liveDemo: null,
    documentation: null,
  },
};
