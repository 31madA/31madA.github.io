import { z } from 'zod';
import { capabilityGroups } from '../../content/capabilities';
import { profile } from '../../content/profile';
import { projects } from '../../content/projects';
import {
  CapabilityGroupSchema,
  ProjectSchema,
  SiteProfileSchema,
  type Project,
} from '../schemas/content';

export const siteProfile = SiteProfileSchema.parse(profile);
export const capabilities = z.array(CapabilityGroupSchema).parse(capabilityGroups);
export const allProjects: Project[] = z.array(ProjectSchema).parse(projects);

const byPriority = (a: Project, b: Project): number => a.priority - b.priority;

export const sortedProjects = [...allProjects].sort(byPriority);
export const featuredProjects = sortedProjects.filter((project) => project.featured);

export function getProject(slug: string): Project | undefined {
  return allProjects.find((project) => project.slug === slug);
}
