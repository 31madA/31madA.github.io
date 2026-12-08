import type { Project } from '../../src/schemas/content';

export const encryptedCredentialVault: Project = {
  slug: 'encrypted-credential-vault',
  title: 'Zero-Cloud Encrypted Credential Vault & Native-Messaging Autofill',
  tagline:
    'Local-first password vault with AES-256-GCM / ChaCha20-Poly1305 encryption, Argon2id KDF, and daemon-injected autofill.',
  status: 'completed',
  featured: true,
  priority: 3,
  timeframe: '2026-04',
  domains: ['security', 'applications'],
  stack: [
    'Rust',
    'Python',
    'AES-256-GCM',
    'ChaCha20-Poly1305',
    'Argon2id',
    'WebCrypto',
    'Windows Hello',
    'SQLite',
  ],
  summary:
    'A zero-knowledge, local-first credential management ecosystem engineered across four architectural iterations, pairing authenticated encryption and in-memory IPC daemon key handling with a Manifest V3 browser autofill extension.',
  architecture: {
    overview:
      'The vault file is encrypted at rest using Argon2id key derivation and AEAD ciphers (AES-256-GCM / ChaCha20-Poly1305) with HMAC integrity verification. A local daemon holds derived keys strictly in memory (zeroized on lock or drop) and communicates with CLI, desktop GUI, and Chrome/Edge Manifest V3 clients over a native-messaging IPC boundary.',
    components: [
      {
        name: 'Vault core & IPC daemon',
        role: 'Owns Argon2id key derivation, AEAD encryption/decryption, memory zeroization, and session locking',
        tech: 'Rust / Python + zeroize',
      },
      {
        name: 'Native-messaging autofill bridge',
        role: 'Authenticates browser extension requests and injects credentials without exposing raw vault state',
        tech: 'Manifest V3 + Native Messaging Host',
      },
      {
        name: 'Desktop & audit suite',
        role: 'Provides Windows Hello biometric unlock, TOTP generation, HIBP k-anonymity breach checks, and LAN sync',
        tech: 'Python + SQLite + Windows Hello API',
      },
    ],
    diagramAsset: null,
  },
  engineeringHighlights: [
    'Master password is never stored; keys live only in daemon memory and are explicitly zeroized on lock, timeout, or process exit.',
    'Manifest V3 Chrome/Edge extension talking to a native-messaging host with origin validation and clipboard auto-clear.',
    'Built-in security audit module evaluating password entropy, reuse, and HaveIBeenPwned k-anonymity range queries.',
  ],
  tradeoffs: [
    {
      decision:
        'Keep decrypted secrets inside a local IPC daemon rather than passing vault blobs to client UIs',
      rationale:
        'Restricts the secret-handling surface to one hardened process and prevents browser renderer processes from holding master keys.',
    },
    {
      decision:
        'Zero-cloud storage with optional encrypted LAN sync instead of a central relay server',
      rationale:
        'Eliminates server-side breach blast radius and third-party custody while still allowing multi-device synchronization on a trusted network.',
    },
  ],
  verification: {
    testCount: 69,
    metrics: [
      '69+ automated unit and integration tests across cryptographic primitives, session lock, and autofill flows',
      '30 of 32 planned security hardening milestones completed with a written internal security audit',
    ],
  },
  links: {
    repository: null,
    liveDemo: null,
    documentation: null,
  },
};
