import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  Github,
  LayoutGrid,
  Palette,
  Rocket,
  Sparkles,
  Terminal,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { buttonStyles } from "@/components/ui/button";
import { demoProfile, featureCards, landingStats } from "@/lib/data";
import { getThemePreset, themePresets } from "@/lib/themes";
import { cn, initialsFromName } from "@/lib/utils";

export function LandingPage() {
  const theme = getThemePreset(demoProfile.theme);

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 lg:py-14">
      <section className="grid gap-10 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
        <div className="max-w-2xl">
          <Badge variant="accent" className="mb-4 inline-flex">
            <Sparkles className="mr-2 h-3.5 w-3.5" />
            Developer identity platform
          </Badge>

          <h1 className="text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl">
            Your developer identity, in one link.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            DevLoom turns a personal profile into a lightweight developer homepage. Show your projects,
            resume, tech stack, links, and availability without making your page feel like a button list.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/sign-up" className={buttonStyles({ variant: "accent", size: "lg" })}>
              Create your DevLoom
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/johndoe" className={buttonStyles({ variant: "outline", size: "lg" })}>
              View demo profile
            </Link>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {landingStats.map((stat) => (
              <Card key={stat.label} className="border-slate-200/80 bg-white/80">
                <CardContent className="px-5 py-4">
                  <p className="text-sm text-slate-500">{stat.label}</p>
                  <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">{stat.value}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-teal-200/40 via-white to-amber-200/40 blur-3xl" />
          <Card className={cn("overflow-hidden border-slate-200/70", theme.frameClass)}>
            <CardHeader className="border-b border-white/10 bg-white/5 px-6 py-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] opacity-70">Live preview</p>
                  <CardTitle className="mt-1 text-xl">{demoProfile.name}</CardTitle>
                  <p className="mt-1 text-sm opacity-80">{demoProfile.role}</p>
                </div>
                <Badge variant="success">Open to work</Badge>
              </div>
            </CardHeader>

            <CardContent className="space-y-5 px-6 py-6">
              <div className={cn("rounded-[1.6rem] p-5", theme.heroClass)}>
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-950 text-lg font-semibold text-white">
                    {initialsFromName(demoProfile.name)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-semibold">{demoProfile.name}</h3>
                      <Badge variant="outline" className="bg-white/60">
                        {demoProfile.location}
                      </Badge>
                    </div>
                    <p className="mt-1 text-sm leading-6 opacity-80">{demoProfile.headline}</p>
                    <p className="mt-3 text-sm leading-6 opacity-90">{demoProfile.bio}</p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href={demoProfile.social.github}
                    target="_blank"
                    rel="noreferrer"
                    className={buttonStyles({ variant: "outline", size: "sm" })}
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                  <a
                    href={demoProfile.social.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className={buttonStyles({ variant: "outline", size: "sm" })}
                  >
                    LinkedIn
                  </a>
                  <a
                    href={demoProfile.social.website}
                    target="_blank"
                    rel="noreferrer"
                    className={buttonStyles({ variant: "ghost", size: "sm" })}
                  >
                    Portfolio
                  </a>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {demoProfile.analytics.topLinks.map((link) => (
                  <Card key={link.title} className="border-slate-200/70 bg-white/75">
                    <CardContent className="px-4 py-4">
                      <p className="text-sm font-medium text-slate-950">{link.title}</p>
                      <p className="mt-1 text-sm text-slate-500">{link.clicks} clicks</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-[1.2rem] border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Views</p>
                  <p className="mt-2 text-2xl font-semibold text-slate-950">{demoProfile.analytics.views}</p>
                </div>
                <div className="rounded-[1.2rem] border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Clicks</p>
                  <p className="mt-2 text-2xl font-semibold text-slate-950">{demoProfile.analytics.clicks}</p>
                </div>
                <div className="rounded-[1.2rem] border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">CTR</p>
                  <p className="mt-2 text-2xl font-semibold text-slate-950">{demoProfile.analytics.ctr}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="mt-20">
        <div className="max-w-2xl">
          <Badge variant="secondary" className="mb-4">
            <Rocket className="mr-2 h-3.5 w-3.5" />
            What the MVP ships
          </Badge>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Built for developers who want one page to do the work of five.
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            Profiles, projects, contact, resume, and analytics live together. The result feels like a
            tiny developer homepage instead of a generic link dump.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {featureCards.map((feature, index) => (
            <Card key={feature.title} className="group border-slate-200/80 bg-white/85">
              <CardHeader className="pb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-950 text-white">
                  {index === 0 && <LayoutGrid className="h-5 w-5" />}
                  {index === 1 && <Github className="h-5 w-5" />}
                  {index === 2 && <BarChart3 className="h-5 w-5" />}
                  {index === 3 && <Briefcase className="h-5 w-5" />}
                </div>
                <CardTitle className="mt-4 text-base">{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-20 grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
        <Card className="border-slate-200/80 bg-slate-950 text-white shadow-[0_24px_80px_rgba(15,23,42,0.2)]">
          <CardHeader>
            <Badge variant="outline" className="w-fit border-white/20 bg-white/10 text-white">
              <Terminal className="mr-2 h-3.5 w-3.5" />
              One-shot prompt
            </Badge>
            <CardTitle className="mt-4 text-2xl text-white">The MVP is scaffoldable by an AI coding agent.</CardTitle>
            <CardDescription className="max-w-xl text-slate-300">
              Give the agent a name, a design direction, and a clear data model. DevLoom is small enough to
              ship quickly, but broad enough to become an ecosystem later.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-[1.4rem] border border-white/10 bg-white/5 p-4 font-mono text-sm leading-6 text-slate-200">
              <p className="text-slate-400">$ devloom create --username johndoe</p>
              <p>name: John Doe</p>
              <p>role: Full-stack Developer</p>
              <p>projects: AI Resume Builder, Expense Tracker</p>
              <p>theme: Terminal</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className="border-white/15 bg-white/10 text-white">
                Supabase
              </Badge>
              <Badge variant="outline" className="border-white/15 bg-white/10 text-white">
                Next.js 15
              </Badge>
              <Badge variant="outline" className="border-white/15 bg-white/10 text-white">
                TypeScript
              </Badge>
              <Badge variant="outline" className="border-white/15 bg-white/10 text-white">
                Tailwind
              </Badge>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 sm:grid-cols-2">
          {themePresets.map((preset) => (
            <Card key={preset.key} className={cn("overflow-hidden border-slate-200/80", preset.frameClass)}>
              <CardHeader className="space-y-3">
                <div className={cn("h-2.5 w-24 rounded-full bg-gradient-to-r", preset.accentClass)} />
                <CardTitle className="text-lg">{preset.name}</CardTitle>
                <CardDescription className="leading-6">{preset.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex items-center gap-3">
                <span className="h-10 w-10 rounded-2xl border border-current/10 bg-white/20" />
                <div className="space-y-1">
                  <p className="text-sm font-medium">Theme preview</p>
                  <p className="text-sm opacity-75">Looks good on desktop and mobile.</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-20 rounded-[2rem] border border-slate-200 bg-white/85 p-8 shadow-card">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
          <div>
            <Badge variant="secondary" className="mb-4">
              <Palette className="mr-2 h-3.5 w-3.5" />
              Product direction
            </Badge>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
              Start with a developer landing page. Grow into a wider ecosystem later.
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
              The brand name, file structure, and data model are intentionally expandable. DevLoom can
              become profiles, portfolios, publishing, communities, and future tooling without feeling
              boxed into the linktree category.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-[1.4rem] border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm font-semibold text-slate-950">Public page</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">`devloom.app/johndoe`</p>
            </div>
            <div className="rounded-[1.4rem] border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm font-semibold text-slate-950">Analytics</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">Track views, clicks, sources, and top links.</p>
            </div>
            <div className="rounded-[1.4rem] border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm font-semibold text-slate-950">Resume</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">Upload once. Make it accessible anywhere.</p>
            </div>
            <div className="rounded-[1.4rem] border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm font-semibold text-slate-950">Themes</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">Minimal, terminal, glass, professional, hacker.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
