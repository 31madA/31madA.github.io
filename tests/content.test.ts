import { describe, expect, it } from 'vitest';
import { projects } from '../content/projects';
import { CapabilityGroupSchema, ProjectSchema, SiteProfileSchema } from '../src/schemas/content';
import { capabilityGroups } from '../content/capabilities';
import { profile } from '../content/profile';

describe('content schemas', () => {
  it('accepts every seeded project', () => {
    for (const project of projects) {
      expect(() => ProjectSchema.parse(project)).not.toThrow();
    }
  });

  it('rejects a non-kebab-case slug', () => {
    expect(() => ProjectSchema.parse({ ...projects[0], slug: 'Bad Slug' })).toThrow();
  });

  it('rejects a tagline over 120 characters', () => {
    expect(() => ProjectSchema.parse({ ...projects[0], tagline: 'x'.repeat(121) })).toThrow();
  });

  it('rejects an unknown domain', () => {
    expect(() => ProjectSchema.parse({ ...projects[0], domains: ['web'] })).toThrow();
  });

  it('rejects a malformed timeframe', () => {
    expect(() => ProjectSchema.parse({ ...projects[0], timeframe: 'November 2026' })).toThrow();
  });

  it('rejects extra fields on a project', () => {
    expect(() => ProjectSchema.parse({ ...projects[0], surprise: true })).toThrow();
  });

  it('accepts the profile and capability groups', () => {
    expect(() => SiteProfileSchema.parse(profile)).not.toThrow();
    expect(() => CapabilityGroupSchema.array().parse(capabilityGroups)).not.toThrow();
  });

  it('has unique project slugs', () => {
    const slugs = projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});
