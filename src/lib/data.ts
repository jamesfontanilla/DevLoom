import type { Profile } from "@/types/devloom";

export const landingStats = [
  { label: "Page views", value: "2.3k" },
  { label: "Click-through rate", value: "20.7%" },
  { label: "Active themes", value: "5" },
  { label: "Minutes to publish", value: "< 10" },
];

export const featureCards = [
  {
    title: "Portfolio-first profile",
    description: "Blend your links, projects, resume, and availability into one developer homepage.",
  },
  {
    title: "GitHub-powered identity",
    description: "Pull in projects, stars, and activity so your profile looks alive instead of static.",
  },
  {
    title: "Analytics that matter",
    description: "See page views, click-through rate, traffic sources, and top-performing links.",
  },
  {
    title: "Built to expand later",
    description: "The MVP is a link-in-bio, but the brand can grow into a broader developer ecosystem.",
  },
];

export const demoProfile: Profile = {
  name: "John Doe",
  username: "johndoe",
  role: "Full-stack Developer",
  headline: "Building SaaS products with React, Node.js, and Supabase.",
  bio: "I design and ship developer tools, AI workflows, and productized web apps that feel fast, useful, and polished.",
  location: "San Francisco, CA",
  email: "john@devloom.app",
  avatarUrl: "",
  availability: "Open to freelance and full-time roles",
  resumeUrl: "/resume/devloom-johndoe.pdf",
  theme: "terminal",
  links: [
    {
      id: "link-github",
      title: "GitHub",
      url: "https://github.com/johndoe",
      icon: "GitHub",
      clicks: 140,
    },
    {
      id: "link-portfolio",
      title: "Portfolio",
      url: "https://johndoe.dev",
      icon: "Briefcase",
      clicks: 220,
    },
    {
      id: "link-resume",
      title: "Resume",
      url: "/resume/devloom-johndoe.pdf",
      icon: "FileText",
      clicks: 80,
    },
    {
      id: "link-contact",
      title: "Contact",
      url: "mailto:john@devloom.app",
      icon: "Mail",
      clicks: 46,
    },
  ],
  projects: [
    {
      id: "proj-resume",
      name: "AI Resume Builder",
      description: "Generate resumes with AI and export polished, role-specific PDFs.",
      technologies: ["Next.js", "OpenAI", "Supabase"],
      githubUrl: "https://github.com/johndoe/ai-resume-builder",
      demoUrl: "https://ai-resume.devloom.app",
      stars: 120,
    },
    {
      id: "proj-expenses",
      name: "Expense Tracker",
      description: "A clean budgeting dashboard with mobile-first transaction capture.",
      technologies: ["React", "Supabase", "Tailwind"],
      githubUrl: "https://github.com/johndoe/expense-tracker",
      demoUrl: "https://expenses.devloom.app",
      stars: 48,
    },
  ],
  techStack: ["React", "TypeScript", "Next.js", "Node.js", "PostgreSQL", "Supabase"],
  social: {
    github: "https://github.com/johndoe",
    linkedin: "https://www.linkedin.com/in/johndoe",
    x: "https://x.com/johndoe",
    website: "https://johndoe.dev",
  },
  analytics: {
    views: "2,341",
    clicks: "486",
    ctr: "20.7%",
    topLinks: [
      { title: "Portfolio", clicks: 220 },
      { title: "GitHub", clicks: 140 },
      { title: "Resume", clicks: 80 },
    ],
    trafficSources: [
      { label: "Direct", value: 44 },
      { label: "GitHub", value: 31 },
      { label: "LinkedIn", value: 17 },
      { label: "X", value: 8 },
    ],
  },
};

export const demoProfiles: Record<string, Profile> = {
  [demoProfile.username]: demoProfile,
};

export function getProfileByUsername(username: string) {
  return demoProfiles[username.toLowerCase()] ?? null;
}

