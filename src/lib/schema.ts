import { z } from "zod";

const themeKeySchema = z.enum(["minimal", "terminal", "glass", "professional", "hacker"]);

const linkSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  url: z.string().min(1),
  icon: z.string().min(1),
  clicks: z.number().int().nonnegative(),
});

const projectSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  description: z.string().min(1),
  technologies: z.array(z.string().min(1)).min(1),
  githubUrl: z.string().min(1),
  demoUrl: z.string().min(1),
  stars: z.number().int().nonnegative(),
});

const analyticsSchema = z.object({
  views: z.string().min(1),
  clicks: z.string().min(1),
  ctr: z.string().min(1),
  topLinks: z.array(
    z.object({
      title: z.string().min(1),
      clicks: z.number().int().nonnegative(),
    }),
  ),
  trafficSources: z.array(
    z.object({
      label: z.string().min(1),
      value: z.number().int().nonnegative(),
    }),
  ),
});

export const profileSchema = z.object({
  name: z.string().min(1),
  username: z
    .string()
    .min(3)
    .max(32)
    .regex(/^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i, "Use letters, numbers, and hyphens only"),
  role: z.string().min(1),
  headline: z.string().min(1),
  bio: z.string().min(1),
  location: z.string().min(1),
  email: z.string().email(),
  avatarUrl: z.string(),
  availability: z.string().min(1),
  resumeUrl: z.string().min(1),
  theme: themeKeySchema,
  links: z.array(linkSchema).min(1),
  projects: z.array(projectSchema).min(1),
  techStack: z.array(z.string().min(1)).min(1),
  social: z.object({
    github: z.string().min(1),
    linkedin: z.string().min(1),
    x: z.string().min(1),
    website: z.string().min(1),
  }),
  analytics: analyticsSchema,
});

export const signupSchema = z.object({
  name: z.string().min(1, "Add your name"),
  username: z
    .string()
    .min(3, "Username should be at least 3 characters")
    .max(32, "Keep it under 32 characters")
    .regex(/^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i, "Use letters, numbers, and hyphens only"),
  role: z.string().min(1, "Pick a role"),
  email: z.string().email("Add a valid email"),
  password: z.string().min(8, "Use at least 8 characters"),
  github: z.boolean(),
  linkedin: z.boolean(),
  x: z.boolean(),
});

export const analyticsEventSchema = z.object({
  username: z.string().min(1),
  event: z.enum(["view", "click", "resume_download"]),
  linkId: z.string().optional(),
  visitorCountry: z.string().optional(),
  referrer: z.string().optional(),
});

export type ProfileInput = z.infer<typeof profileSchema>;
export type SignupInput = z.infer<typeof signupSchema>;
export type AnalyticsEventInput = z.infer<typeof analyticsEventSchema>;
