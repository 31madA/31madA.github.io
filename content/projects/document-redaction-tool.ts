import type { Project } from '../../src/schemas/content';

export const documentRedactionTool: Project = {
  slug: 'document-redaction-tool',
  title: 'Cross-Platform Document, Image & PDF Redaction Suite (Redaction Tool)',
  tagline:
    'Desktop PII redaction suite pairing Electron and React with FastAPI and PyMuPDF for PDF text-layer removal.',
  status: 'completed',
  featured: false,
  priority: 14,
  timeframe: '2026-06',
  domains: ['security', 'applications'],
  stack: ['Python', 'FastAPI', 'PyMuPDF (fitz)', 'Pillow', 'React', 'TypeScript', 'Electron'],
  summary:
    'A cross-platform desktop redaction application that strips sensitive PII from plain text, images, and PDFs using configurable literal and regex wordlists, side-by-side before/after previews, and true PDF text-layer removal.',
  architecture: {
    overview:
      'An Electron main process spawns and health-checks a local Python FastAPI child server on an ephemeral port. The React renderer manages regex/literal wordlists (with built-in presets for emails, phones, SSNs, IPs, and credit cards), generates side-by-side before/after previews, and streams batch redaction progress over Server-Sent Events (SSE).',
    components: [
      {
        name: 'PDF & image redaction engine',
        role: 'Executes native PyMuPDF text-layer scrubbing (apply_redactions) or Pillow bounding-box image overlays',
        tech: 'Python + PyMuPDF (fitz) + Pillow',
      },
      {
        name: 'Batch controller & SSE streamer',
        role: 'Processes sequential file queues with atomic cancellation and real-time per-file redaction counts',
        tech: 'FastAPI + Uvicorn + SSE',
      },
      {
        name: 'Desktop shell & preview studio',
        role: 'Supervises Python child-process lifecycle and renders sortable wordlist editors, regex testers, and diff views',
        tech: 'Electron + React 18 + TypeScript',
      },
    ],
    diagramAsset: null,
  },
  engineeringHighlights: [
    'Dual PDF redaction modes: Native mode physically removes underlying glyphs from the PDF text layer via PyMuPDF annotations, while Image Overlay mode rasterizes pages for visual blocking.',
    'Built-in regex presets for common PII classes (emails, phone numbers, SSNs, IPv4 addresses, credit cards) with an interactive live pattern tester.',
    'Supervised Python child-process lifecycle with 5-second health pings, automatic restart on failure, and clean SIGTERM teardown.',
  ],
  tradeoffs: [
    {
      decision:
        'Default to native PyMuPDF text-layer redaction rather than drawing black rectangles over PDF pages',
      rationale:
        'Visual overlays leave underlying text selectable and extractable via copy-paste; true redaction must purge the text spans from the PDF object tree.',
    },
    {
      decision: 'Process batch queues sequentially with between-file cancellation checks',
      rationale:
        'High-DPI PDF rasterization can spike RAM usage; sequential processing keeps memory bounded and allows instant batch abort.',
    },
  ],
  verification: {
    testCount: 16,
    metrics: [
      'Verified across multi-format batches (UTF-8/chardet text, PNG/JPG/WebP images, and searchable PDFs)',
      '4 configurable redaction styles (solid block, [REDACTED], length-matched asterisks, and custom replacement token)',
    ],
  },
  links: {
    repository: null,
    liveDemo: null,
    documentation: null,
  },
};
