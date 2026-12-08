import type { Project } from '../../src/schemas/content';

export const androidMusicPlayer: Project = {
  slug: 'android-music-player',
  title: 'Offline-First Android Music Player & Lyrics Projector',
  tagline:
    'Kotlin/Compose Media3 music player with streaming ID3v2/LRC synced lyrics, URI relinking, and Glance glass widgets.',
  status: 'completed',
  featured: false,
  priority: 21,
  timeframe: '2026-09',
  domains: ['applications'],
  stack: [
    'Kotlin',
    'Jetpack Compose',
    'Media3 (ExoPlayer)',
    'Room',
    'Hilt',
    'Jetpack Glance',
    'Coil',
  ],
  summary:
    'An offline-first Android music player built with Kotlin, Jetpack Compose, Media3 (ExoPlayer + MediaSessionService), Room, Hilt, and Jetpack GlanceÃ¢â‚¬â€featuring playlist-safe MediaStore URI relinking, a streaming ID3v2/LRC synced lyrics projector, audio DSP controls, and frosted glass home-screen widgets.',
  architecture: {
    overview:
      'Follows an MVVM architecture backed by a Room v5 database and a singleton PlayerManager wrapping ExoPlayer inside a foreground MediaSessionService. Both the Jetpack Compose UI and the Jetpack Glance widgets observe the same playback StateFlow and MediaController, keeping queue position, lockscreen controls, and live synced lyrics widgets synchronized across process death and idle service teardown.',
    components: [
      {
        name: 'Resilient MediaStore & Room data layer',
        role: 'Scans audio libraries twice daily, relinks dropped MediaStore URIs in-place inside atomic Room @Transactions, and parses streaming ID3v2 (USLT/SYLT) and .lrc lyrics',
        tech: 'Kotlin + Room v5 + Custom ID3v2 Parser',
      },
      {
        name: 'Playback service & DSP engine',
        role: 'Persists full playback sessions across process death, drives MediaSession lockscreen controls, 0.5x-2.0x speed/pitch, sleep timer fade-out, and 200% LoudnessEnhancer',
        tech: 'Media3 ExoPlayer + MediaSessionService + Hilt',
      },
      {
        name: 'Compose UI & Glance glass widgets',
        role: '5-tab library with A-Z fast scroll, drag-to-reorder playlists, tap-to-seek synced lyrics projector, and 4 dynamic SizeMode.Exact frosted glass widgets',
        tech: 'Jetpack Compose + Material 3 + Jetpack Glance + Coil',
      },
    ],
    diagramAsset: null,
  },
  engineeringHighlights: [
    'Playlist-safe URI relinking inside an atomic Room @Transaction repairs tracks when Android MediaStore re-indexes files under new content URIs without losing playlist order, favorites, or play counts.',
    'Custom streaming ID3v2 (v2.2-v2.4) tag reader skips heavy APIC album-art frames while extracting USLT/SYLT lyrics, paired with sidecar .lrc discovery and SAF import.',
    'Four frosted-glass Jetpack Glance Lyrics Widgets (1xN, 2xN, 3xN, NxN) using SizeMode.Exact for dynamic line scaling and live synchronized line updates.',
  ],
  tradeoffs: [
    {
      decision:
        'Implement a custom streaming ID3v2 parser instead of relying solely on Android MediaMetadataRetriever',
      rationale:
        'MediaMetadataRetriever does not expose embedded USLT/SYLT lyrics frames; a lightweight streaming reader extracts lyrics directly while skipping large APIC frames to keep scans fast.',
    },
    {
      decision:
        'Make MediaSessionService the single source of truth for both the Compose UI and Glance widgets',
      rationale:
        'Eliminates state drift between the app, lockscreen notifications, Bluetooth controls, and home-screen widgets.',
    },
  ],
  verification: {
    testCount: 24,
    metrics: [
      'Gradle unit test suite (testDebugUnitTest) covering ID3v2/LRC parsing, URI relinking, and playback state logic',
      'Minified, keystore-signed release APK builds verified via assembleRelease',
    ],
  },
  links: {
    repository: null,
    liveDemo: null,
    documentation: null,
  },
};
