import type { Project } from '../../src/schemas/content';

export const networkConnectionGate: Project = {
  slug: 'network-connection-gate',
  title: 'Kernel-Assisted Network Connection Gate',
  tagline:
    'Hybrid default-deny packet filtering and application-layer connection authorization for Windows and Arch Linux.',
  status: 'active',
  featured: true,
  priority: 1,
  timeframe: '2026-11',
  domains: ['security', 'systems'],
  stack: ['C#', 'C++ (WFP Driver)', 'Rust', 'SQLite', 'Arch Linux nftables', 'React', 'TypeScript'],
  summary:
    'A hybrid network connection gate that enforces kernel-level default-deny packet drops while delegating outbound connection authorization and binary/GeoIP inspection to a privileged system service.',
  architecture: {
    overview:
      'On Windows, a C++ Windows Filtering Platform (WFP) callout driver intercepts outbound connect requests at FWPM_LAYER_ALE_AUTH_CONNECT_V4/V6 and queries a C# NT AUTHORITY\\SYSTEM service. On Arch Linux, an nftables drop-all ruleset pairs with OpenSnitch intercept rules. The service evaluates local SQLite rules and enriches pending connections with SHA-256 binary hashes, local DNS cache state, and offline MaxMind GeoLite2 City/ASN resolution before presenting decisions to a terminal-inspired React UI.',
    components: [
      {
        name: 'Kernel callout / firewall tier',
        role: 'Enforces ALE connect authorizations on Windows (WFP) and default-deny packet rules on Linux (nftables)',
        tech: 'C++ WFP Driver / nftables',
      },
      {
        name: 'Authorization service',
        role: 'Evaluates SQLite rules, hashes binaries (SHA-256), resolves local DNS cache and offline MaxMind GeoIP/ASN',
        tech: 'C# (.NET Service) + SQLite',
      },
      {
        name: 'Operator console',
        role: 'Displays pending connection prompts, rule tables, and offline ASN/GeoIP metadata',
        tech: 'React + TypeScript',
      },
    ],
    diagramAsset: null,
  },
  engineeringHighlights: [
    'Default-deny posture at the kernel boundary so unauthorized processes cannot leak packets before user-space inspection.',
    'Offline enrichment pipeline combining SHA-256 executable hashing, local DNS cache correlation, and MaxMind GeoLite2 ASN lookups.',
    'Unified rule semantics across Windows WFP callout layers and Arch Linux nftables/OpenSnitch policies.',
  ],
  tradeoffs: [
    {
      decision:
        'Enforce packet drops in kernel space while keeping policy evaluation in a system service',
      rationale:
        'Kernel drivers must remain minimal and deterministic; SQLite rule matching, SHA-256 hashing, and GeoIP lookups belong in user space where failures cannot bugcheck the OS.',
    },
    {
      decision: 'Use local MaxMind GeoLite2 databases instead of external WHOIS/GeoIP APIs',
      rationale:
        'A network gate cannot trigger outbound network requests to inspect a blocked outbound connection without creating circular dependencies and privacy leaks.',
    },
  ],
  verification: {
    testCount: 24,
    metrics: [
      'Unit test suite covering SHA-256 binary hashing, SQLite rule evaluation, and DNS cache repositories',
      'Zero external network dependencies during connection metadata enrichment',
    ],
  },
  links: {
    repository: null,
    liveDemo: null,
    documentation: null,
  },
};
