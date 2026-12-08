import type { Project } from '../../src/schemas/content';

export const socialEmbedFixerBot: Project = {
  slug: 'social-embed-fixer-bot',
  title: 'Privacy-Hardened Social Media Embed Fixer Bot',
  tagline:
    'Zero-telemetry TypeScript Discord bot (v4) with 29+ link fixers, tracker stripping, webhooks, and a React control panel.',
  status: 'active',
  featured: false,
  priority: 7,
  timeframe: '2026-09',
  domains: ['applications', 'security'],
  stack: [
    'TypeScript',
    'Node.js',
    'discord.js 14',
    'Express',
    'React',
    'Vite',
    'better-sqlite3',
    'Vitest',
    'Docker',
  ],
  summary:
    'A security- and privacy-hardened TypeScript port of FixTweetBot (v4.0) that fixes broken embeds across 29+ social media platforms, strips tracking parameters, supports both guild and personal DM/user-install workflows, exposes a local Express + React control panel, and removes all upstream telemetry and remote-execution surfaces.',
  architecture: {
    overview:
      'An event-driven discord.js v14 pipeline parses incoming guild and DM messages with a markdown-aware URL scanner (respecting spoiler tags, code blocks, and <url> suppression), strips tracking query parameters, and rewrites matching links across 29+ social domains and guild-custom rules. Replies post directly or via author-replica webhooks backed by better-sqlite3 and 12 locales, while an embedded Express API and Vite/React control panel inspect guilds, database state, and execute commands via synthetic interactions.',
    components: [
      {
        name: 'Markdown-aware link & tracker engine',
        role: 'Parses 29+ platform regex routes, strips URL trackers, honors <link>/fxignore flags, and verifies post-send embed hydration',
        tech: 'TypeScript + Named-Group Regex',
      },
      {
        name: 'Interactive settings, DMs & Keep/Revert flow',
        role: 'Per-guild and personal user-install/DM filter matrices, message context menus (fix-links, delete-message), webhook replicas, and adaptive Keep Always thresholds',
        tech: 'discord.js v14 Components & Webhooks',
      },
      {
        name: 'Embedded control panel & zero-telemetry SQLite',
        role: 'Express API + React/Vite dashboard with synthetic command execution, guarded SQLite migrations, and 12 locales with zero message-content logging',
        tech: 'Express + React + Vite + better-sqlite3',
      },
    ],
    diagramAsset: null,
  },
  engineeringHighlights: [
    'Eliminated all upstream RCE and telemetry surfaces by removing developer shell/exec commands, third-party server-count autoposting, and message analytics tables.',
    'v4 architecture adds an embedded Express API and React/Vite control panel with synthetic interaction dispatch for live guild/database inspection and command control.',
    'Adaptive Keep/Revert state machine supporting both explicit trigger offers (KEEP_PROMPT_THRESHOLD) and auto-enable after repeated ignored prompts (KEEP_IGNORE_THRESHOLD), plus personal DM/user-install support.',
  ],
  tradeoffs: [
    {
      decision:
        'Replace the upstream Python Masonite ORM + MySQL/PostgreSQL stack with synchronous better-sqlite3 in TypeScript',
      rationale:
        'Guild filter lookups happen on every messageCreate event; an in-process SQLite WAL database eliminates network round-trips and simplifies single-container deployment (Docker / Fly.io / Render).',
    },
    {
      decision: 'Strip all event analytics and developer shell commands during the port',
      rationale:
        'A link-rewriting bot only needs configuration state; storing message activity or exposing runtime shell commands introduces unnecessary privacy and security risk.',
    },
  ],
  verification: {
    testCount: 60,
    metrics: [
      '13 Vitest suites covering hardening, permissions, user-DM flows, forceFix, revert, toggle, settings, markdown, i18n, websites, fixers, and event dispatch',
      '12 localization bundles (en-US, en-GB, fr, de, ja, id, ms, th, zh-CN, zh-TW, and Latin variants) validated at startup',
    ],
  },
  links: {
    repository: null,
    liveDemo: null,
    documentation: null,
  },
};
