import type { Project } from '../../src/schemas/content';

export const androidCustomKeyboard: Project = {
  slug: 'android-custom-keyboard',
  title: 'Offline Gesture-Driven Android Keyboard (GDKeyboard)',
  tagline:
    'Zero-network Kotlin IME with custom Canvas rendering, multi-touch pointer tracking, and directional flick gestures.',
  status: 'active',
  featured: false,
  priority: 20,
  timeframe: '2026-12',
  domains: ['applications', 'security'],
  stack: ['Kotlin', 'Android InputMethodService', 'Canvas', 'Jetpack Compose', 'Gradle'],
  summary:
    'A privacy-first, completely offline Android Input Method Editor (IME) inspired by TouchPalÃ¢â‚¬â€built in Kotlin with zero INTERNET permission, a custom low-latency View/Canvas multi-touch gesture renderer, and a Jetpack Compose settings companion.',
  architecture: {
    overview:
      'The IME core extends Android InputMethodService with a custom View/Canvas drawing surface and a dedicated multi-touch pointer tracker so rapid overlapping taps commit cleanly without dropped keystrokes. Directional flick gestures map swipe-up to digits (1-0), swipe-down to punctuation/symbols, spacebar horizontal swipe to cursor scrubbing, and backspace left swipe to word-by-word deletion, while a separate Jetpack Compose SettingsActivity handles onboarding, themes, and gesture tuning.',
    components: [
      {
        name: 'Custom Canvas IME & gesture engine',
        role: 'Tracks concurrent multi-touch pointers, resolves directional flicks (digits, symbols, cursor scrub, word delete), and renders Obsidian Dark, Terminal Green, and Slate Light themes',
        tech: 'Kotlin + Android InputMethodService + Canvas',
      },
      {
        name: 'Context-aware input controller',
        role: 'Inspects EditorInfo to auto-switch numeric/password layouts, manage Shift/Caps/auto-cap and double-space periods, and adapt Enter action labels',
        tech: 'Kotlin + Android EditorInfo API',
      },
      {
        name: 'Settings & onboarding companion',
        role: 'Guides IME activation and provides live theme selection and gesture sensitivity tuning',
        tech: 'Kotlin + Jetpack Compose',
      },
    ],
    diagramAsset: null,
  },
  engineeringHighlights: [
    'Strict zero-network privacy posture: declares no INTERNET permission in the Android manifest so keystrokes can never leave the device.',
    'Multi-touch pointer state machine resolves overlapping rapid key taps and directional flicks cleanly without ghosting or dropped characters.',
    'Full EditorInfo integration for password-field awareness, automatic numpad switching, and dynamic Enter key actions (Search, Send, Done, Go, Next).',
  ],
  tradeoffs: [
    {
      decision:
        'Render the IME keyboard surface with a custom View/Canvas instead of Jetpack Compose',
      rationale:
        'Soft keyboards require deterministic sub-frame touch dispatch and minimal recomposition overhead during rapid multi-touch typing; Compose is reserved for SettingsActivity where declarative UI shines.',
    },
    {
      decision:
        'Omit INTERNET permission entirely rather than offering an opt-out telemetry toggle',
      rationale:
        'Enforcing offline-only behavior at the OS permission boundary gives users a verifiable guarantee that typed passwords and messages cannot be exfiltrated.',
    },
  ],
  verification: {
    testCount: 16,
    metrics: [
      'Gradle unit test suite (testDebugUnitTest) validating gesture resolution, layout switching, and state transitions',
      'Verified debug APK builds and live on-device ADB installation across 3 built-in themes',
    ],
  },
  links: {
    repository: null,
    liveDemo: null,
    documentation: null,
  },
};
