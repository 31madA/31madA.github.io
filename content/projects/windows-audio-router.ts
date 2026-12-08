import type { Project } from '../../src/schemas/content';

export const windowsAudioRouter: Project = {
  slug: 'windows-audio-router',
  title: 'Windows Per-App Audio Router & Daemon (audio-router)',
  tagline:
    'Windows per-app audio router with a dedicated MTA daemon, Named Pipe IPC, native tray, and lazy WebView2 flyout.',
  status: 'active',
  featured: false,
  priority: 17,
  timeframe: '2026-12',
  domains: ['systems', 'applications'],
  stack: [
    'Rust',
    'windows-rs',
    'WASAPI',
    'Named Pipes',
    'tao / wry (WebView2)',
    'tray-icon',
    'Inno Setup',
  ],
  summary:
    'A low-overhead Windows per-application audio routing suite (~2.6 MiB cold-idle PrivateUsage) built on Windows.Media.Internal.AudioPolicyConfig and WASAPI, pairing a dedicated MTA audio worker daemon and current-user DACL Named Pipe IPC with a CLI and an on-demand WebView2 tray flyout.',
  architecture: {
    overview:
      'A three-crate Rust workspace separates COM/WASAPI audio policy interop (router-core), a direct CLI and daemon controller (router-cli), and a single-instance background daemon (router-daemon). The daemon isolates an STA UI/tray/hotkey loop (tao + tray-icon + muda + global-hotkey) from a dedicated MTA audio worker that recovers from audiosrv crashes, debounces Bluetooth endpoint churn, and tears down its lazy wry WebView2 flyout after 15 seconds of idle time.',
    components: [
      {
        name: 'COM/WASAPI policy & rule engine (router-core)',
        role: 'Dual-IID AudioPolicyConfig interop, WASAPI session/volume/meter inspection, durable UWP/Win32 process identity keys, and ContainerId/FormFactor rule fallback',
        tech: 'Rust + windows-rs + WASAPI',
      },
      {
        name: 'Single-instance daemon & IPC (router-daemon)',
        role: 'Runs STA tray/hotkey/lazy WebView2 UI (15s idle teardown), MTA audio worker with audiosrv crash recovery, and current-user DACL Named Pipe server',
        tech: 'Rust + tao / wry + Named Pipes',
      },
      {
        name: 'CLI & per-user installer (router-cli)',
        role: 'Exposes probe, selftest, route/reset, and live daemon control over \\\\.\\pipe\\AudioRouter.v1, packaged via non-elevated Inno Setup and winget manifests',
        tech: 'Rust CLI + Inno Setup 6',
      },
    ],
    diagramAsset: null,
  },
  engineeringHighlights: [
    'Validated ~2.6 MiB cold-idle PrivateUsage on Windows 10 22H2 by lazily creating the WebView2 flyout on demand and tearing it down after 15 seconds of inactivity.',
    'Durable process identity keys (uwp:{AUMID} and win32:{exe}|{company}|{product}|{dir_hash}) paired with ContainerId/FormFactor fallback so rules survive app updates and USB/Bluetooth re-enumeration.',
    'BT-safe event debouncer (100 ms quiet / 800 ms cap), atomic temp-file + rename persistence for rules.json, and strict current-user DACL enforcement on the Named Pipe.',
  ],
  tradeoffs: [
    {
      decision:
        'Lazily instantiate and tear down the WebView2 flyout instead of keeping a hidden browser window resident',
      rationale:
        'A persistent WebView2 host consumes tens of megabytes of RAM in the background; lazy lifecycle keeps cold-idle memory near 2.6 MiB while still giving a modern flyout UI on hotkey or tray click.',
    },
    {
      decision: 'Split the daemon into an STA UI thread and a dedicated MTA COM audio worker',
      rationale:
        'Windows tray/WebView2 APIs require an STA apartment while WASAPI and AudioPolicyConfig callbacks belong on an MTA worker that can cleanly recover if audiosrv restarts.',
    },
  ],
  verification: {
    testCount: 40,
    metrics: [
      'Workspace cargo test and clippy validation across router-core, router-cli, and router-daemon',
      'Live hardware probe and write-gate selftest commands verifying dual-IID AudioPolicyConfig activation and ~2.6 MiB idle PrivateUsage',
    ],
  },
  links: {
    repository: null,
    liveDemo: null,
    documentation: null,
  },
};
