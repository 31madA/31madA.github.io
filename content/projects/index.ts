import type { Project } from '../../src/schemas/content';
import { androidCustomKeyboard } from './android-custom-keyboard';
import { androidMusicPlayer } from './android-music-player';
import { documentRedactionTool } from './document-redaction-tool';
import { ecommerceSourcingPlatform } from './ecommerce-sourcing-platform';
import { encryptedCredentialVault } from './encrypted-credential-vault';
import { exiftoolGui } from './exiftool-gui';
import { fslmsMonitoringSystem } from './fslms-monitoring-system';
import { hostIntrusionMonitor } from './host-intrusion-monitor';
import { mediaArchivalBotSuite } from './media-archival-bot-suite';
import { memoryDiagnosticsSuite } from './memory-diagnostics-suite';
import { miniSocialApp } from './mini-social-app';
import { networkConnectionGate } from './network-connection-gate';
import { notificationManager } from './notification-manager';
import { pythonCameraApp } from './python-camera-app';
import { semiAiStoryGenerator } from './semi-ai-story-generator';
import { socialEmbedFixerBot } from './social-embed-fixer-bot';
import { tailscaleMediaServer } from './tailscale-media-server';
import { universityParkingSystem } from './university-parking-system';
import { visionClassifierService } from './vision-classifier-service';
import { windowsAudioRouter } from './windows-audio-router';

export const projects: Project[] = [
  networkConnectionGate,
  hostIntrusionMonitor,
  encryptedCredentialVault,
  visionClassifierService,
  memoryDiagnosticsSuite,
  ecommerceSourcingPlatform,
  socialEmbedFixerBot,
  mediaArchivalBotSuite,
  exiftoolGui,
  fslmsMonitoringSystem,
  tailscaleMediaServer,
  semiAiStoryGenerator,
  miniSocialApp,
  documentRedactionTool,
  universityParkingSystem,
  windowsAudioRouter,
  notificationManager,
  pythonCameraApp,
  androidCustomKeyboard,
  androidMusicPlayer,
];
