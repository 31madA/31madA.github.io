import type { Project } from '../../src/schemas/content';

export const tailscaleMediaServer: Project = {
  slug: 'tailscale-media-server',
  title: 'Tailnet-Gated Private Media Streaming Server (tailscale-media)',
  tagline:
    'Loopback FastAPI media server with RFC 9110 byte-range streaming, FFmpeg thumbnails, and Tailscale auth.',
  status: 'completed',
  featured: false,
  priority: 11,
  timeframe: '2026-11',
  domains: ['systems', 'security'],
  stack: ['Python', 'FastAPI', 'Uvicorn', 'SQLite (WAL)', 'FFmpeg', 'Tailscale Serve', 'pytest'],
  summary:
    'A private multi-root media streaming server bound strictly to 127.0.0.1 that automatically manages its own Tailscale Serve tunnel lifecycle, enforcing Tailscale-User-Login identity verification, per-root path-traversal sandboxing, HTTP 206 byte-range video streaming, non-blocking FFmpeg thumbnails, Favorites, and cross-device playback resume.',
  architecture: {
    overview:
      'The FastAPI server binds hardcoded to 127.0.0.1:8000, configures tailscale serve automatically on startup, and runs tailscale serve reset on shutdown (Ctrl+C or /api/exit). Every /api/* route validates the Tailscale-User-Login header against an allowlist and sandboxes comma-separated MEDIA_ROOT drives (<drive>-<leaf>) against cross-root traversal. Video streams use 1 MiB chunked RFC 9110 Range responses (200/206/416), thumbnails extract asynchronously via asyncio.to_thread(ffmpeg) with cached miss handling, and playback progress plus starred Favorites persist in WAL-mode SQLite.',
    components: [
      {
        name: 'Multi-root identity & path guard',
        role: 'Auto-manages tailscale serve lifecycle, enforces Tailscale-User-Login allowlist (403), and blocks cross-root, NUL, drive-prefix, and symlink traversal (404)',
        tech: 'FastAPI Dependencies + pathlib.is_relative_to',
      },
      {
        name: 'RFC 9110 range streamer & FFmpeg cache',
        role: 'Serves 1 MiB byte-range video slices (206/416) and generates atomic tmp-then-replace JPEG thumbnails off the event loop with cached miss tracking',
        tech: 'Python Generators + asyncio.to_thread + FFmpeg',
      },
      {
        name: 'Resume/Favorites store & vanilla SPA',
        role: 'Persists playback progress via sendBeacon, exposes /api/favorites, /health, and /api/exit, and renders a zero-build hash-routed mobile/desktop UI',
        tech: 'sqlite3 (WAL) + Vanilla JS / HTML5 Video',
      },
    ],
    diagramAsset: null,
  },
  engineeringHighlights: [
    'Self-managing Tailnet exposure: automatically enables tailscale serve on boot and resets it on clean exit, Ctrl+C, or terminal close so the proxy only lives while the server runs.',
    'Multi-root MEDIA_ROOT isolation maps comma-separated drives to <drive>-<leaf> roots and rejects cross-root traversal (e.g., E-Videos/../D-Anime) with uniform 404 responses.',
    'Atomic thumbnail caching (dest.tmp -> os.replace) with automatic 5s-to-0s FFmpeg fallback and cached failure misses so broken files never trigger repeated spawns.',
  ],
  tradeoffs: [
    {
      decision:
        'Bind hardcoded to 127.0.0.1 and delegate TLS and identity authentication to Tailscale Serve',
      rationale:
        'Eliminates public port forwarding and bespoke password/JWT auth while making the server unreachable from untrusted devices even on the same local Wi-Fi.',
    },
    {
      decision: 'Use raw sqlite3 in WAL mode instead of SQLAlchemy ORM',
      rationale:
        'The persistence layer has exactly one table (playback_progress) and four queries; an ORM would add dependency weight without improving clarity.',
    },
  ],
  verification: {
    testCount: 22,
    metrics: [
      'Table-driven pytest suites covering RFC 9110 byte ranges (test_ranges.py), traversal & symlink escapes (test_path_guard.py), and 403/200 header auth (test_browse.py)',
      'Zero GZipMiddleware interference on 206 Partial Content byte-range math',
    ],
  },
  links: {
    repository: null,
    liveDemo: null,
    documentation: null,
  },
};
