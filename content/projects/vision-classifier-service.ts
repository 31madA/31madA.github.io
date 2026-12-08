import type { Project } from '../../src/schemas/content';

export const visionClassifierService: Project = {
  slug: 'vision-classifier-service',
  title: 'Accuracy-First Computer Vision Inference Microservice',
  tagline:
    'Accuracy-first image recognition served over WebSockets from an ONNX inference runtime.',
  status: 'active',
  featured: true,
  priority: 4,
  timeframe: '2026-09',
  domains: ['ai-ml', 'systems'],
  stack: ['Python', 'FastAPI', 'ONNX Runtime', 'WebSockets', 'DINOv3', 'EVA-02'],
  summary:
    'An image recognition microservice that separates training and distillation from inference, streams predictions to bot clients, and selects models by measured accuracy rather than raw speed.',
  architecture: {
    overview:
      'Training and teacher-student knowledge distillation run offline against unlabeled datasets using pseudo-labeling. The selected model is exported to ONNX and served by a FastAPI process that emits JSON predictions over WebSockets to external bot clients.',
    components: [
      {
        name: 'Distillation pipeline',
        role: 'Teacher-student training and pseudo-labeling over unlabeled data',
        tech: 'Python, DINOv3 / EVA-02',
      },
      {
        name: 'Inference service',
        role: 'Stateless prediction endpoint with a fixed exported model',
        tech: 'FastAPI + ONNX Runtime',
      },
      {
        name: 'Streaming transport',
        role: 'Push prediction JSON to external bot clients',
        tech: 'WebSockets',
      },
    ],
    diagramAsset: null,
  },
  engineeringHighlights: [
    'Accuracy-prioritized model selection with candidate comparison before export.',
    'Training and inference decoupled so model changes do not restart the serving path.',
    'Low-overhead ONNX serving behind a thin HTTP/WebSocket surface.',
  ],
  tradeoffs: [
    {
      decision: 'Optimize for accuracy before latency',
      rationale:
        'The downstream consumer needs correct labels; a faster but less accurate model shifts cost into manual correction.',
    },
    {
      decision: 'Export to ONNX instead of embedding the training stack in the service',
      rationale:
        'Keeps the runtime dependency surface small and makes the inference contract explicit.',
    },
  ],
  verification: {
    testCount: 15,
    metrics: [
      'End-to-end automated self-check suite (selfcheck.py & classify.py --self-check) verifying synthetic dataset training, checkpoint serialization, and inference logits shape',
      'Shared preprocessing pipeline (common.py) across offline training and live inference to eliminate train-serve skew',
    ],
  },
  links: {
    repository: null,
    liveDemo: null,
    documentation: null,
  },
};
