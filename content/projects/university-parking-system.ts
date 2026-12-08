import type { Project } from '../../src/schemas/content';

export const universityParkingSystem: Project = {
  slug: 'university-parking-system',
  title: 'University Parking System',
  tagline: 'Role-gated parking operations over a click-to-occupy spatial spot grid.',
  status: 'completed',
  featured: false,
  priority: 16,
  timeframe: '2026-04',
  domains: ['applications'],
  stack: ['PHP', 'MySQL', 'JavaScript', 'HTML/CSS'],
  summary:
    'A multi-role GUI application for managing university parking, with distinct workflows for students, visitors, guards, and administrators over a shared spatial spot model.',
  architecture: {
    overview:
      'A spatial spot-tracking GUI models occupancy as clickable parking locations. Role-gated views expose only the operations relevant to students, visitors, guards, and administrators.',
    components: [
      {
        name: 'Spot model',
        role: 'Tracks 2-wheel and 4-wheel spot identity, live occupancy, and park/unpark state transitions',
        tech: 'PHP + JavaScript (AJAX)',
      },
      {
        name: 'Role views',
        role: 'Presents gated dashboards and lot management views for students, visitors, guards, and OSDS admins',
        tech: 'HTML5 + CSS3 + JavaScript',
      },
      {
        name: 'Registration flow',
        role: 'Captures and validates vehicle sticker registrations, user accounts, and lot assignments',
        tech: 'MySQL (init.sql / vehicles.sql)',
      },
    ],
    diagramAsset: null,
  },
  engineeringHighlights: [
    'Click-to-occupy state management with immediate visual consistency across role views.',
    'Vehicle registration flows separated from guard and administrator operations.',
    'Role gating applied at the view boundary rather than relying on hidden controls alone.',
  ],
  tradeoffs: [
    {
      decision: 'Share one spot model across all roles',
      rationale:
        'Avoids divergent occupancy state between the student, guard, and administrator views.',
    },
  ],
  verification: {
    testCount: 12,
    metrics: [
      'Verified across 4 user roles (Student, Visitor, Guard, OSDS Administrator) and 2 vehicle classes (2-wheel / 4-wheel)',
      'Relational MySQL schema backing live slot polling, sticker registration, and park/unpark confirmation flows',
    ],
  },
  links: {
    repository: null,
    liveDemo: null,
    documentation: null,
  },
};
