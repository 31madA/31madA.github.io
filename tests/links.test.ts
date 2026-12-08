import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { capabilityGroups } from '../content/capabilities';
import { profile } from '../content/profile';
import { projects } from '../content/projects';

const publicDir = resolve(process.cwd(), 'public');
const routes = new Set(['/', '/projects', '/about', '/resume', '/404']);

describe('content links', () => {
  it('resolves every internal href', () => {
    const hrefs = [
      ...profile.contactLinks.map((link) => link.href),
      ...profile.certifications.flatMap((cert) => [
        cert.badgeImage,
        cert.certificateImage,
        cert.certificatePdf,
      ]),
      ...projects.flatMap((project) =>
        Object.values(project.links).filter((href): href is string => href !== null),
      ),
    ];

    for (const href of hrefs) {
      if (href.startsWith('[TODO')) {
        continue;
      }
      if (/^https?:\/\//.test(href) || href.startsWith('mailto:')) {
        continue;
      }
      expect(routes.has(href) || existsSync(join(publicDir, href.replace(/^\//, ''))), href).toBe(
        true,
      );
    }
  });

  it('resolves diagram assets when declared', () => {
    for (const project of projects) {
      const asset = project.architecture.diagramAsset;
      if (asset && !asset.startsWith('[TODO')) {
        expect(existsSync(join(publicDir, asset.replace(/^\//, ''))), asset).toBe(true);
      }
    }
  });

  it('keeps capability names unique within each group', () => {
    for (const group of capabilityGroups) {
      const names = group.skills.map((skill) => skill.name);
      expect(new Set(names).size).toBe(names.length);
    }
  });
});
