import type { Project } from '../../src/schemas/content';

export const pythonCameraApp: Project = {
  slug: 'python-camera-app',
  title: 'Custom Desktop Webcam & Video Recorder (camera-app)',
  tagline:
    'PySide6 and OpenCV desktop camera app with DirectShow MJPG capture, live-FPS MP4 recording, and atomic config.',
  status: 'completed',
  featured: false,
  priority: 19,
  timeframe: '2026-10',
  domains: ['applications', 'systems'],
  stack: ['Python', 'PySide6', 'OpenCV', 'QThread', 'PyInstaller', 'pytest', 'Ruff'],
  summary:
    'A configurable desktop webcam and MP4 video recorder built with Python, PySide6, and OpenCV to replace unreliable default OS camera appsÃ¢â‚¬â€featuring threaded frame capture, live-measured FPS recording, device/resolution switching, Unicode-safe media output, and standalone PyInstaller packaging.',
  architecture: {
    overview:
      'The application separates UI responsiveness from hardware I/O by running a dedicated QThread CameraWorker that reads frames over DirectShow (with MJPG negotiated above 640x480) and emits RGB frames to a PySide6 QMainWindow viewfinder. Photo capture and MP4 video recording delegate to a dedicated capture module with Unicode-safe file writing, while settings.json uses validated atomic writes with automatic .corrupt.bak recovery.',
    components: [
      {
        name: 'Threaded camera worker (src/worker.py)',
        role: 'Drives OpenCV DirectShow capture, async device probing, live-FPS timing measurement, and background photo/video dispatch',
        tech: 'Python + PySide6 QThread + OpenCV',
      },
      {
        name: 'Capture & atomic config (src/capture.py, config.py)',
        role: 'Handles Unicode-safe JPG photo saves, variable-FPS MP4 video encoding, and atomic settings.json persistence with %APPDATA% fallback',
        tech: 'Python + OpenCV + JSON',
      },
      {
        name: 'Viewfinder UI & packaging (src/ui.py)',
        role: 'Provides preview-only mirroring, keyboard shortcuts (Space/R), resolution/device switcher, and standalone CustomCamera.exe builds',
        tech: 'PySide6 (Qt 6) + PyInstaller',
      },
    ],
    diagramAsset: null,
  },
  engineeringHighlights: [
    'Live frame-rate measurement over recent frames keeps recorded MP4 playback true to real-time speed even on variable-FPS webcams.',
    'Preview-only mirror mode flips the viewfinder for natural framing while always saving unmirrored raw camera frames to disk.',
    'Resilient settings management: corrupt JSON is backed up to .corrupt.bak and reset cleanly, and read-only install directories automatically fall back to %APPDATA%\\CustomCamera.',
  ],
  tradeoffs: [
    {
      decision:
        'Request DirectShow (cv2.CAP_DSHOW) with MJPG compression for resolutions above 640x480 on Windows',
      rationale:
        'Uncompressed YUY2 streams over USB 2.0 cap out at low frame rates at 720p/1080p; MJPG preserves smooth 30+ FPS live previews and recordings.',
    },
    {
      decision:
        'Write settings.json atomically and back up invalid configs instead of failing on startup',
      rationale:
        'A desktop utility must remain launchable even if a power loss or manual edit corrupts its preference file.',
    },
  ],
  verification: {
    testCount: 28,
    metrics: [
      'pytest suite with coverage across test_capture.py, test_config.py, test_worker.py, and offscreen Qt test_ui.py',
      'Enforced Ruff lint/format checks and packaged standalone dist/CustomCamera.exe via PyInstaller',
    ],
  },
  links: {
    repository: null,
    liveDemo: null,
    documentation: null,
  },
};
