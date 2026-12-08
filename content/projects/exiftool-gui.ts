import type { Project } from '../../src/schemas/content';

export const exiftoolGui: Project = {
  slug: 'exiftool-gui',
  title: 'ExifTool Desktop Metadata Inspector (ExifToolGUI)',
  tagline:
    'Read-safe PySide6 desktop wrapper around ExifTool with drag-and-drop batch inspection and QThread worker execution.',
  status: 'completed',
  featured: false,
  priority: 9,
  timeframe: '2026-11',
  domains: ['applications', 'security'],
  stack: ['Python', 'PySide6', 'pyexiftool', 'ExifTool', 'pytest'],
  summary:
    'A local desktop GUI for inspecting and extracting EXIF, XMP, and IPTC metadata across batch files and directories, defaulting to read-only flag catalogues so operators cannot accidentally overwrite originals.',
  architecture: {
    overview:
      'A PySide6 main window manages a drag-and-drop file/folder queue and mutually-exclusive checkbox groups for output formatting and character escaping. Command assembly is isolated in pure helper functions and executed asynchronously via ExifToolHelper on a dedicated QThread worker, streaming results to a read-only monospace output pane.',
    components: [
      {
        name: 'Flag catalogue & argument builder',
        role: 'Enforces mutually-exclusive format/escape flags and separates safe boolean toggles from value-taking arguments',
        tech: 'Python pure functions',
      },
      {
        name: 'QThread execution worker',
        role: 'Dispatches batch paths to the underlying ExifTool binary off the UI thread with explicit binary-presence checks',
        tech: 'PySide6 QThread + pyexiftool',
      },
      {
        name: 'Drag-and-drop desktop shell',
        role: 'Accepts dropped files/folders, displays live run status, and renders structured monospace metadata output',
        tech: 'PySide6 (Qt 6)',
      },
    ],
    diagramAsset: null,
  },
  engineeringHighlights: [
    'Safe-by-default design: destructive flags (-overwrite_original, -delete_original) are excluded from the checkbox matrix.',
    'Mutually-exclusive flag groups prevent contradictory CLI combinations (-json vs -csv vs -xml).',
    'Non-blocking QThread execution with explicit diagnostic reporting when the ExifTool binary is missing from PATH.',
  ],
  tradeoffs: [
    {
      decision:
        'Exclude write/destructive flags from GUI checkboxes while keeping an extra-arguments escape hatch',
      rationale:
        'Routine forensic and privacy inspection should never mutate source media by a stray click, while power users can still pass explicit arguments when needed.',
    },
    {
      decision: 'Separate pure CLI argument assembly from Qt widget state',
      rationale:
        'Allows deterministic pytest verification of flag ordering and Windows path quoting without spinning up a GUI event loop.',
    },
  ],
  verification: {
    testCount: 14,
    metrics: [
      'Automated pytest suite (tests/test_args.py) verifying flag combinations, extra-argument parsing, and Windows path handling',
      'Offscreen PySide6 window construction smoke test',
    ],
  },
  links: {
    repository: null,
    liveDemo: null,
    documentation: null,
  },
};
