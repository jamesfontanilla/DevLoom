export type ThemeKey = "minimal" | "terminal" | "glass" | "professional" | "hacker";

export interface LinkItem {
  id: string;
  title: string;
  url: string;
  icon: string;
  clicks: number;
}

export interface ProjectItem {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  demoUrl: string;
  stars: number;
}

export interface AnalyticsSnapshot {
  views: string;
  clicks: string;
  ctr: string;
  topLinks: Array<{ title: string; clicks: number }>;
  trafficSources: Array<{ label: string; value: number }>;
}

export interface SocialLinks {
  github: string;
  linkedin: string;
  x: string;
  website: string;
}

export interface Profile {
  name: string;
  username: string;
  role: string;
  headline: string;
  bio: string;
  location: string;
  email: string;
  avatarUrl: string;
  availability: string;
  resumeUrl: string;
  theme: ThemeKey;
  links: LinkItem[];
  projects: ProjectItem[];
  techStack: string[];
  social: SocialLinks;
  analytics: AnalyticsSnapshot;
}

export interface ThemePreset {
  key: ThemeKey;
  name: string;
  description: string;
  frameClass: string;
  accentClass: string;
  heroClass: string;
}

