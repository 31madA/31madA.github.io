import type { SiteProfile } from '../src/schemas/content';

export const profile: SiteProfile = {
  name: 'Jasper Lee Reves',
  designation: 'Software Engineer',
  tagline:
    'I build local-first systems, applied ML inference services, and offensive-informed security tooling.',
  headline:
    'Systems-focused software engineer with a Cisco Networking Academy Ethical Hacker student-level credential. Rust, C#, Python, TypeScript, and Kotlin across OS tooling, applied ML inference, native Android, and defensive security.',
  location: 'Rizal, Philippines',
  availability:
    'Available for OJT / Software Engineering Internships (Jan 2027) & Junior Systems / Backend Roles (Mid-2027)',
  background: [
    'Systems-focused software engineer holding a Cisco Networking Academy student-level credential in Ethical Hacking, building across Rust, C#, Python, TypeScript, and Kotlin. My work centers on low-level OS utilities, defensive security, applied ML inference, and offline-first desktop and Android applications. I gravitate toward problems at system boundaries—from COM/WASAPI audio routing daemons, WinRT/MSIX notification engines, and kernel-assisted network gates to host intrusion detection and zero-knowledge credential vaults.',
    'My security training spans structured reconnaissance, network and web vulnerability assessment, exploit analysis, and remediation reporting—foundational disciplines that directly shape how I architect software. Across the stack, I default to local-first designs with minimal attack and dependency surfaces, including zero-network Android IMEs, Tailnet-gated streaming servers, and stateless ONNX Runtime and FastAPI inference services decoupled from offline training.',
    'I treat correctness and maintainability as primary engineering constraints rather than afterthoughts. My codebases favor explicit state machines over implicit recovery, deterministic verification over manual spot-checks, and small runtime surfaces you can reason about end to end.',
  ],
  resumeSummary:
    'Final-year Computer Science student holding a Cisco Networking Academy student-level credential in Ethical Hacking, with hands-on experience engineering local-first security software, OS diagnostic utilities, stateless ML inference services, and full-stack platforms in Rust, C#, Python, and TypeScript. Proven track record of taking complex systems from architecture blueprint to verified implementation across desktop (Tauri 2.x), web (React/Express/FastAPI), and mobile (Flutter). Seeking a Software Engineering Internship (OJT) beginning January 2027 and full-time Systems, Security, or Backend Engineering roles upon graduation in mid-2027.',
  education: [
    {
      degree: 'Bachelor of Science in Computer Science (4th Year)',
      institution: 'University of Rizal System',
      timeframe: 'Expected May – July 2027',
      details: [
        'Incoming Software Engineering Intern (OJT starts January 2027).',
        'Relevant focus: Systems Programming, Cryptography & Network Security, Machine Learning & Computer Vision, Full-Stack Application Architecture.',
      ],
    },
  ],
  resumeProjects: [
    {
      title: 'Kernel-Assisted Network Connection Gate',
      domain: 'Network Security & OS Internals',
      stack: ['C#', 'C++ (WFP Callout Driver)', 'Rust', 'SQLite', 'Arch Linux nftables', 'React'],
      highlights: [
        'Engineered a hybrid default-deny network connection gate combining kernel-level packet filtering (Windows Filtering Platform ALE connect layers and Linux nftables/OpenSnitch rules) with application-layer authorization.',
        'Built a privileged background system service that evaluates local SQLite rules and enriches pending outbound connections with SHA-256 binary hashes, local DNS cache state, and offline MaxMind GeoIP/ASN lookups.',
      ],
    },
    {
      title: 'Host-Based Intrusion Detection & Security Monitor',
      domain: 'Endpoint Security & Telemetry',
      stack: ['Rust', 'Tauri 2.x', 'React', 'TypeScript', 'SQLite'],
      highlights: [
        'Developed a Windows host intrusion detection system monitoring real-time process behavior anomalies, registry persistence mechanisms, and network traffic inspection.',
        'Implemented entropy-based file system watchers for ransomware detection alongside automated containment actions (process termination, quarantine) and SIEM syslog forwarding.',
      ],
    },
    {
      title: 'Zero-Cloud Encrypted Credential Vault & Native-Messaging Autofill',
      domain: 'Applied Cryptography & Local-First Security',
      stack: [
        'Rust',
        'Python',
        'AES-256-GCM',
        'Argon2id',
        'ChaCha20-Poly1305',
        'WebCrypto',
        'Windows Hello',
      ],
      highlights: [
        'Architected a zero-knowledge credential vault using AES-256-GCM / ChaCha20-Poly1305 and Argon2id key derivation where secrets remain in an IPC daemon and are zeroized on drop.',
        'Shipped a Manifest V3 browser extension over a native-messaging host for direct credential injection, paired with Windows Hello biometric unlock, TOTP generation, HIBP breach auditing, and 69+ automated tests.',
      ],
    },
    {
      title: 'Accuracy-First Computer Vision Inference Microservice',
      domain: 'Applied AI / ML Pipelines',
      stack: ['Python', 'FastAPI', 'ONNX Runtime', 'WebSockets', 'DINOv3', 'EVA-02'],
      highlights: [
        'Decoupled offline teacher-student knowledge distillation and pseudo-labeling over unlabeled image datasets from a lean, stateless production serving path.',
        'Exported validated vision models to ONNX Runtime behind a FastAPI service that streams low-overhead JSON classification predictions to external clients over WebSockets.',
      ],
    },
    {
      title: 'Cross-Platform Memory Diagnostics & Stress Benchmarking Suite',
      domain: 'Systems Diagnostics & Hardware Telemetry',
      stack: ['Rust', 'Tauri 2.x', 'React', 'TypeScript', 'Flutter'],
      highlights: [
        'Built a live memory diagnostic desktop application with SMBIOS per-stick hardware inspection, top-process telemetry, and multi-format diagnostic report exports.',
        'Implemented sequential read/write/copy throughput benchmarks, pointer-chasing latency probes, and 6-pattern bit-error verification across heap and file-backed physical memory allocations.',
      ],
    },
    {
      title: 'Multi-Tenant E-Commerce Sourcing & AI Verification Platform',
      domain: 'Full-Stack Web & Browser Automation',
      stack: [
        'TypeScript',
        'Node.js',
        'Express',
        'React',
        'Drizzle ORM',
        'SQLite',
        'Playwright',
        'Manifest V3',
      ],
      highlights: [
        'Built a role-gated product comparison and deal-verification platform supporting single-case and sequential CSV batch pipelines with pause/resume controls.',
        'Combined headless Playwright scraping and an authenticated Manifest V3 browser capture extension with pluggable LLM evaluation to generate evidence-backed cost and margin verdicts.',
      ],
    },
  ],
  hackathons: [
    {
      role: 'Team Software Engineer',
      format: 'Collaborative Hackathon Build',
      summary:
        'Co-developed an offline-first socio-political and economic literacy platform compiling a unified Markdown/YAML content pipeline into both a React PWA and a signed Flutter Android APK.',
      stack: ['Flutter', 'Dart', 'React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    },
    {
      role: 'Solo Developer',
      format: 'Individual Hackathon Build',
      summary:
        'Designed and built a centralized college student forum featuring categorized academic discussion boards, user profiles, search, and private peer-to-peer messaging.',
      stack: ['HTML5', 'CSS3', 'JavaScript'],
    },
  ],
  certifications: [
    {
      name: 'Ethical Hacker (Student-Level Credential)',
      issuer: 'Cisco Networking Academy — Course Completion',
      issued: '2026-11-26',
      badgeImage: '/assets/ethical-hacker.png',
      certificateImage: '/assets/cisco-ethical-hacker-certificate.png',
      certificatePdf: '/assets/cisco-ethical-hacker-certificate.pdf',
      skills: [
        'Methodological ethical hacking & penetration testing fundamentals',
        'Information gathering & vulnerability scanning activities',
        'Wired, wireless, application, cloud, mobile & IoT vulnerability concepts',
        'Post-exploitation fundamentals & penetration testing report creation',
      ],
    },
  ],
  principles: [
    'Prefer explicit state transitions over implicit recovery behavior.',
    'Put correctness checks at the boundary where data enters the system.',
    'Measure before choosing an optimization.',
    'Keep the runtime dependency surface small enough to reason about.',
  ],
  email: 'jasperlee.josereves@gmail.com',
  github: 'https://github.com/31madA',
  linkedin: null,
  pgpKeyUrl: null,
  resumePdf: '/assets/resume.pdf',
  contactLinks: [
    { label: 'Email', href: 'mailto:jasperlee.josereves@gmail.com' },
    { label: 'GitHub', href: 'https://github.com/31madA' },
  ],
};
