import type { Project } from '../../src/schemas/content';

export const mediaArchivalBotSuite: Project = {
  slug: 'media-archival-bot-suite',
  title: 'Automated Media Archival, Deduplication & Author Monitor Suite',
  tagline:
    'Discord media archiver with hash deduplication, Twitter/X author polling, MEGA migration, and a React control panel.',
  status: 'active',
  featured: false,
  priority: 8,
  timeframe: '2026-06',
  domains: ['applications', 'systems'],
  stack: [
    'TypeScript',
    'Node.js',
    'discord.js 14',
    'better-sqlite3',
    'Express',
    'React',
    'Vite',
    'MEGA / Local Storage',
  ],
  summary:
    'A full-featured Discord media archival and monitoring system combining real-time attachment capture, historical channel backfill sweeps, hash-based file deduplication, automated Twitter/X author polling, persistent voice-session analytics, and an embedded React + Express control dashboard.',
  architecture: {
    overview:
      'The bot process runs a discord.js v14 gateway client alongside a loopback Express control API (127.0.0.1:3334) and a Vite/React media-viewer SPA. Incoming attachments and historical /download sweeps pass through a content-disarm/MIME validator and a better-sqlite3 file-hash deduplication registry before landing on local disk, an external drive, or MEGA cloud storage. A background scheduler polls monitored social authors and relays new media posts into designated channels.',
    components: [
      {
        name: 'Ingestion, backfill & dedup engine',
        role: 'Captures live attachments and concurrent date-ranged channel sweeps with MIME override protection and SQLite hash deduplication',
        tech: 'TypeScript + discord.js 14 + better-sqlite3',
      },
      {
        name: 'Author monitor & storage router',
        role: 'Polls tracked Twitter/X authors on configurable intervals and streams archived media across local disk, external drives, or MEGA',
        tech: 'undici / axios + megajs',
      },
      {
        name: 'Embedded control panel & media viewer',
        role: '8-tab React SPA + SSE progress hub for browsing guild libraries, running channel sweeps, inspecting CDR logs, and dry-run message cleanups',
        tech: 'React 18 + Vite + Express + SSE',
      },
    ],
    diagramAsset: null,
  },
  engineeringHighlights: [
    'Per-channel and global file-hash deduplication registry with trash-aware hash invalidation so deleted files can be cleanly re-acquired.',
    'Embedded 8-tab React control plane (Home, Library, Channels, Monitor, CDR, Logs, Status, Cleanup) authenticating mutations via x-ui-token headers and streaming live sweep progress over SSE.',
    'Resilient voice-session tracker and deferred download queue that survive channel switches and bot restarts without dropping in-flight jobs.',
  ],
  tradeoffs: [
    {
      decision:
        'Bind the Express control API and React media viewer strictly to 127.0.0.1:3334 inside the bot process',
      rationale:
        'Sharing in-memory progress hubs and cancel managers with the bot avoids IPC serialization overhead while loopback binding prevents unauthorized LAN exposure.',
    },
    {
      decision:
        'Enforce MIME-to-extension validation and content-disarm logging (CDR) before writing attachments to disk',
      rationale:
        'User-uploaded Discord attachments can carry spoofed extensions; validating magic bytes and MIME types prevents storing malformed or unexpected payloads.',
    },
  ],
  verification: {
    testCount: 21,
    metrics: [
      '7 dedicated verification suites (verify-dedup, verify-cdr, verify-control-api, verify-migrate, verify-delete-message, verify-voice-sessions, verify-watchdog)',
      'Supports 3 pluggable storage backends (local filesystem, external volume, and MEGA cloud migration)',
    ],
  },
  links: {
    repository: null,
    liveDemo: null,
    documentation: null,
  },
};
