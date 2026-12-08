import type { CapabilityGroup } from '../src/schemas/content';

export const capabilityGroups: CapabilityGroup[] = [
  {
    title: 'Systems & Backend',
    skills: [
      {
        name: 'Rust',
        context: 'Multi-threaded worker agents, state machines, and resource ceiling enforcement.',
      },
      {
        name: 'C#',
        context: 'Control planes, workflow orchestration, and enrollment telemetry handling.',
      },
      {
        name: 'Python',
        context: 'Simulation engines, inference services, and data pipeline glue.',
      },
      {
        name: 'Distributed workloads',
        context: 'Multi-node scheduling, run supervision, and telemetry recovery.',
      },
    ],
  },
  {
    title: 'AI / ML Pipelines',
    skills: [
      {
        name: 'ONNX Runtime',
        context: 'Low-overhead inference serving with a fixed exported model boundary.',
      },
      {
        name: 'FastAPI',
        context: 'HTTP service surface with streaming prediction endpoints.',
      },
      {
        name: 'Knowledge distillation',
        context: 'Teacher-student training and pseudo-labeling over unlabeled datasets.',
      },
      {
        name: 'WebSockets',
        context: 'Streaming JSON predictions to external clients.',
      },
    ],
  },
  {
    title: 'Security & Infrastructure',
    skills: [
      {
        name: 'Reconnaissance methodology',
        context: 'Structured enumeration notes and scope discipline.',
      },
      {
        name: 'Control categorization',
        context: 'Mapping web and network findings to control families.',
      },
      {
        name: 'CVSS assessment',
        context: 'Risk-rating findings with documented severity rationale.',
      },
      {
        name: 'Remediation',
        context: 'Concrete fixes for web and network vulnerabilities.',
      },
    ],
  },
  {
    title: 'Tooling & Environments',
    skills: [
      {
        name: 'Windows / PowerShell',
        context: 'Primary development and automation environment.',
      },
      {
        name: 'Vite / TypeScript',
        context: 'Static-first frontends with strict typechecking.',
      },
      {
        name: 'Automated verification',
        context: 'Unit, schema, and build-time checks rather than manual spot checks.',
      },
    ],
  },
];
