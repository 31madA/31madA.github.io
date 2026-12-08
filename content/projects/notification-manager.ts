import type { Project } from '../../src/schemas/content';

export const notificationManager: Project = {
  slug: 'notification-manager',
  title: 'Cross-Platform Notification Manager & Rule Engine',
  tagline:
    'Windows WinRT/MSIX and Linux D-Bus notification manager with hot-reload TOML rules, burst coalescing, and SQLite.',
  status: 'completed',
  featured: false,
  priority: 18,
  timeframe: '2026-11',
  domains: ['systems', 'applications'],
  stack: [
    'Rust',
    'Tauri 2.x',
    'Tokio',
    'SQLite',
    'WinRT / MSIX',
    'Linux D-Bus',
    'React',
    'TypeScript',
    'Tailwind CSS',
  ],
  summary:
    'A cross-platform desktop notification manager targeting Windows 10 (via WinRT notification listener and signed MSIX packaging) and Linux (via org.freedesktop.Notifications D-Bus daemon), featuring a hot-reloadable TOML rule engine, burst coalescing, searchable SQLite history, and a Tauri v2 tray UI.',
  architecture: {
    overview:
      'A three-crate Rust workspace separates the OS-agnostic core (src-core), target-gated platform adapters (src-platform), and the Tauri v2 tray/history UI (src-ui). Incoming notifications pass through a Tokio pipeline applying regex filters, app mutes, DND priority bypasses, and 10-second burst coalescing before persisting to SQLite with user_version migrations and updating a rendered tray unread badge.',
    components: [
      {
        name: 'Core pipeline & rule engine (src-core)',
        role: 'Executes regex filter -> app mute -> DND priority bypass -> burst coalescing (>3 in 10s), audio playback, hot-reloadable TOML rules, and SQLite history with 30-day auto-pruning',
        tech: 'Rust + Tokio + SQLite + thiserror',
      },
      {
        name: 'OS platform adapters (src-platform)',
        role: 'Implements Windows 10 WinRT listener + MSIX signing scripts (without writing .pfx to disk) and Linux D-Bus org.freedesktop.Notifications server + systemd mask',
        tech: 'Rust (WinRT / D-Bus) + MSIX',
      },
      {
        name: 'Tray host & history drawer (src-ui)',
        role: 'Frameless Tauri v2 desktop host with rendered tray unread badge, app filter (retaining ever-seen apps), Favorites pinning, and full-text search',
        tech: 'Tauri 2.x + React + TypeScript + Tailwind',
      },
    ],
    diagramAsset: null,
  },
  engineeringHighlights: [
    'Deterministic rule pipeline (regex filter -> app mute -> DND priority bypass -> burst coalescing) with hot-reloadable rules.toml and explicit retention pruning that protects pinned Favorites.',
    'MSIX packaging pipeline that locates Windows SDK tools and signs directly from Cert:\\CurrentUser\\My without ever writing a private key (.pfx) file to disk.',
    'Non-destructive Windows capture: notifications stay intact in the native Windows Action Center so clicking native toasts still deep-links into the source app.',
  ],
  tradeoffs: [
    {
      decision:
        'Package the Windows build as a signed MSIX rather than relying on fragile UI automation hooks',
      rationale:
        'WinRT UserNotificationListener requires package identity; MSIX provides clean, sanctioned OS-level notification capture without invasive hooking.',
    },
    {
      decision:
        'Keep the history window hidden until opened from the system tray and retain ever-seen app names in the filter',
      rationale:
        'Prevents visual clutter during normal work while letting users mute or filter noisy apps even after clearing all of their historical entries.',
    },
  ],
  verification: {
    testCount: 35,
    metrics: [
      'Workspace cargo test and clippy (-D warnings) across src-core, src-platform, and src-ui',
      'Frontend Vitest test suite, production build, and Prettier checks under src-ui/frontend',
    ],
  },
  links: {
    repository: null,
    liveDemo: null,
    documentation: null,
  },
};
