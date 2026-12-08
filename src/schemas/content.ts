import { z } from 'zod';

const nonEmpty = z.string().trim().min(1);

export const DomainSchema = z.enum(['systems', 'ai-ml', 'security', 'applications']);
export type Domain = z.infer<typeof DomainSchema>;

export const ProjectStatusSchema = z.enum(['active', 'completed', 'deferred', 'archived']);
export type ProjectStatus = z.infer<typeof ProjectStatusSchema>;

export const ProjectSchema = z
  .object({
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'must be kebab-case'),
    title: nonEmpty,
    tagline: z.string().trim().min(1).max(120),
    status: ProjectStatusSchema,
    featured: z.boolean(),
    priority: z.number().int().positive(),
    timeframe: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'must be YYYY-MM'),
    domains: z.array(DomainSchema).min(1),
    stack: z.array(nonEmpty).min(1),
    summary: nonEmpty,
    architecture: z
      .object({
        overview: nonEmpty,
        components: z
          .array(z.object({ name: nonEmpty, role: nonEmpty, tech: nonEmpty }).strict())
          .min(1),
        diagramAsset: z.string().nullable(),
      })
      .strict(),
    engineeringHighlights: z.array(nonEmpty).min(1),
    tradeoffs: z.array(z.object({ decision: nonEmpty, rationale: nonEmpty }).strict()),
    verification: z
      .object({
        testCount: z.number().int().nonnegative().nullable(),
        metrics: z.array(nonEmpty),
      })
      .strict(),
    links: z
      .object({
        repository: z.string().nullable(),
        liveDemo: z.string().nullable(),
        documentation: z.string().nullable(),
      })
      .strict(),
  })
  .strict();

export type Project = z.infer<typeof ProjectSchema>;

export const CertificationSchema = z
  .object({
    name: nonEmpty,
    issuer: nonEmpty,
    issued: nonEmpty,
    badgeImage: z.string().startsWith('/'),
    certificateImage: z.string().startsWith('/'),
    certificatePdf: z.string().startsWith('/'),
    skills: z.array(nonEmpty).min(1),
  })
  .strict();

export type Certification = z.infer<typeof CertificationSchema>;

export const EducationSchema = z
  .object({
    degree: nonEmpty,
    institution: nonEmpty,
    timeframe: nonEmpty,
    details: z.array(nonEmpty).min(1),
  })
  .strict();

export type Education = z.infer<typeof EducationSchema>;

export const ResumeProjectSchema = z
  .object({
    title: nonEmpty,
    domain: nonEmpty,
    stack: z.array(nonEmpty).min(1),
    highlights: z.array(nonEmpty).min(1),
  })
  .strict();

export type ResumeProject = z.infer<typeof ResumeProjectSchema>;

export const HackathonEntrySchema = z
  .object({
    role: nonEmpty,
    format: nonEmpty,
    summary: nonEmpty,
    stack: z.array(nonEmpty).min(1),
  })
  .strict();

export type HackathonEntry = z.infer<typeof HackathonEntrySchema>;

export const SiteProfileSchema = z
  .object({
    name: nonEmpty,
    designation: nonEmpty,
    tagline: z.string().trim().min(1).max(160),
    headline: z.string().trim().min(1).max(240),
    location: nonEmpty,
    availability: nonEmpty,
    background: z.array(nonEmpty).min(1).max(3),
    resumeSummary: nonEmpty,
    education: z.array(EducationSchema).min(1),
    resumeProjects: z.array(ResumeProjectSchema).min(1),
    hackathons: z.array(HackathonEntrySchema).min(1),
    certifications: z.array(CertificationSchema),
    principles: z.array(nonEmpty).min(1),
    email: nonEmpty,
    github: nonEmpty,
    linkedin: z.string().nullable(),
    pgpKeyUrl: z.string().nullable(),
    resumePdf: z.string().startsWith('/'),
    contactLinks: z.array(z.object({ label: nonEmpty, href: nonEmpty }).strict()).min(1),
  })
  .strict();

export type SiteProfile = z.infer<typeof SiteProfileSchema>;

export const CapabilityGroupSchema = z
  .object({
    title: nonEmpty,
    skills: z.array(z.object({ name: nonEmpty, context: nonEmpty }).strict()).min(1),
  })
  .strict();

export type CapabilityGroup = z.infer<typeof CapabilityGroupSchema>;
