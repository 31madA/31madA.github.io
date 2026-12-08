import type { Project } from '../../src/schemas/content';

export const memoryDiagnosticsSuite: Project = {
  slug: 'memory-diagnostics-suite',
  title: 'Cross-Platform Memory Diagnostics & Stress Benchmarking Suite',
  tagline:
    'Real-time RAM telemetry, SMBIOS hardware inspection, throughput/latency benchmarks, and 6-pattern bit verification.',
  status: 'completed',
  featured: false,
  priority: 5,
  timeframe: '2026-06',
  domains: ['systems', 'applications'],
  stack: ['Rust', 'Tauri 2.x', 'React', 'TypeScript', 'Flutter'],
  summary:
    'A cross-platform memory diagnostic and benchmarking application built with Rust and Tauri 2.x (and ported to Flutter) for inspecting physical DIMM modules, measuring memory hierarchy throughput and latency, and verifying stability under stress.',
  architecture: {
    overview:
      'A Rust backend queries OS memory counters and Windows SMBIOS/WMI tables for per-stick hardware specs while exposing high-resolution benchmark and stress-test workers over Tauri IPC commands. A React + TypeScript dashboard renders 1 Hz telemetry charts and diagnostic export views.',
    components: [
      {
        name: 'Telemetry & SMBIOS probe',
        role: 'Polls physical/swap memory at 1 Hz, enumerates DIMM slot specs, and tracks top memory-consuming processes',
        tech: 'Rust (sysinfo / WMI)',
      },
      {
        name: 'Benchmark & pattern verifier',
        role: 'Measures sequential read/write/copy MB/s, pointer-chasing latency (ns), and verifies 6 bit patterns across heap or file-backed RAM',
        tech: 'Rust multithreaded worker',
      },
      {
        name: 'Diagnostic UI & exporter',
        role: 'Interactive chart grid and multi-format report generator (JSON, CSV, Markdown, HTML, TXT)',
        tech: 'Tauri 2.x + React + TypeScript / Flutter',
      },
    ],
    diagramAsset: null,
  },
  engineeringHighlights: [
    'Dual allocation modes: heap-backed allocation for testing available RAM and file-backed physical allocation to test total RAM without ballooning the OS pagefile.',
    'Six deterministic and pseudo-random bit-pattern verification passes (all-zeros, all-ones, alternating, walking-ones, PRNG) to surface bit flips.',
    'Sequential throughput (MB/s) paired with pointer-chasing latency (ns) probes to characterize memory subsystem performance.',
  ],
  tradeoffs: [
    {
      decision: 'Use file-backed physical memory allocation for Total RAM stress mode',
      rationale:
        'Standard virtual heap allocation near 100% physical capacity forces aggressive OS paging to disk, thrashing the SSD instead of testing physical DRAM.',
    },
    {
      decision:
        'Execute stress and verification passes in chunked 16Ã¢â‚¬â€œ512 MB blocks with atomic cancellation flags',
      rationale:
        'Allows instant operator abort and live progress telemetry without freezing the UI thread or triggering OS out-of-memory kills.',
    },
  ],
  verification: {
    testCount: 28,
    metrics: [
      '6 bit-pattern verification modes and 5 diagnostic export formats',
      'Shipped across Windows desktop (Tauri 2.x) and mobile/cross-platform (Flutter port)',
    ],
  },
  links: {
    repository: null,
    liveDemo: null,
    documentation: null,
  },
};
