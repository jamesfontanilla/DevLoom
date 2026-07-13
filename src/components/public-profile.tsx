import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  Github,
  Globe,
  Download,
  Mail,
  MapPin,
  Palette,
  Sparkles,
  Star,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getThemePreset } from "@/lib/themes";
import { cn, initialsFromName } from "@/lib/utils";
import type { Profile } from "@/types/devloom";

interface PublicProfileProps {
  profile: Profile;
}

export function PublicProfile({ profile }: PublicProfileProps) {
  const theme = getThemePreset(profile.theme);

  return (
    <section className="mx-auto max-w-7xl px-6 py-10 lg:py-14">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr]">
        <div className="space-y-6">
          <Card className={cn("overflow-hidden border-slate-200/80", theme.frameClass)}>
            <CardContent className="p-0">
              <div className={cn("rounded-[1.75rem] p-6 md:p-8", theme.heroClass)}>
                <div className="flex items-start gap-5">
                  <div className="flex h-18 w-18 shrink-0 items-center justify-center rounded-[1.5rem] bg-slate-950 text-2xl font-semibold text-white shadow-card">
                    {initialsFromName(profile.name)}
                  </div>
                  <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                      <h1 className="text-3xl font-semibold tracking-tight text-inherit">{profile.name}</h1>
                      <Badge variant="success">{profile.availability}</Badge>
                    </div>
                    <p className="mt-2 text-lg opacity-90">{profile.role}</p>
                    <p className="mt-4 max-w-2xl text-base leading-7 opacity-80">{profile.headline}</p>
                    <p className="mt-4 flex items-center gap-2 text-sm opacity-75">
                      <MapPin className="h-4 w-4" />
                      {profile.location}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  <a
                    href={profile.social.github}
                    target="_blank"
                    rel="noreferrer"
                    className={buttonStyles({ variant: "outline", size: "sm" })}
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                  <a
                    href={profile.social.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className={buttonStyles({ variant: "outline", size: "sm" })}
                  >
                    LinkedIn
                  </a>
                  <a
                    href={profile.social.x}
                    target="_blank"
                    rel="noreferrer"
                    className={buttonStyles({ variant: "outline", size: "sm" })}
                  >
                    X / Twitter
                  </a>
                  <a href={`mailto:${profile.email}`} className={buttonStyles({ variant: "accent", size: "sm" })}>
                    <Mail className="h-4 w-4" />
                    Email Me
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 sm:grid-cols-2">
            {profile.projects.map((project) => (
              <Card key={project.id} className="border-slate-200/80 bg-white/90">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between gap-3">
                    <CardTitle className="text-lg">{project.name}</CardTitle>
                    <Badge variant="outline" className="gap-1">
                      <Star className="h-3.5 w-3.5" />
                      {project.stars}
                    </Badge>
                  </div>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <a href={project.githubUrl} className={buttonStyles({ variant: "outline", size: "sm" })}>
                      GitHub
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <a href={project.demoUrl} className={buttonStyles({ variant: "ghost", size: "sm" })}>
                      Live demo
                    </a>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <Card className="border-slate-200/80 bg-white/90">
            <CardHeader>
              <Badge variant="secondary" className="w-fit">
                <Palette className="mr-2 h-3.5 w-3.5" />
                Tech stack
              </Badge>
              <CardTitle className="mt-4">What I build with</CardTitle>
              <CardDescription>Short, scannable, and good for recruiters or collaborators.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {profile.techStack.map((item) => (
                  <Badge key={item} variant="outline" className="bg-white">
                    {item}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200/80 bg-slate-950 text-white">
            <CardHeader>
              <Badge variant="outline" className="w-fit border-white/15 bg-white/10 text-white">
                <Briefcase className="mr-2 h-3.5 w-3.5" />
                Resume
              </Badge>
              <CardTitle className="mt-4 text-white">Download the full PDF</CardTitle>
              <CardDescription className="text-slate-300">
                Resume uploads can be wired to Supabase Storage once the backend is connected.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <a href={profile.resumeUrl} className={buttonStyles({ variant: "accent", size: "lg" })}>
                <Download className="h-4 w-4" />
                Download PDF
              </a>
              <p className="text-sm leading-6 text-slate-300">Public URL: <span className="font-mono">{`/${profile.username}`}</span></p>
            </CardContent>
          </Card>

          <Card className="border-slate-200/80 bg-white/90">
            <CardHeader>
              <Badge variant="secondary" className="w-fit">
                <Sparkles className="mr-2 h-3.5 w-3.5" />
                Contact
              </Badge>
              <CardTitle className="mt-4">Let’s build something</CardTitle>
              <CardDescription>{profile.bio}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <a href={`mailto:${profile.email}`} className={buttonStyles({ variant: "default", size: "lg" })}>
                <Mail className="h-4 w-4" />
                {profile.email}
              </a>
              <Separator />
              <div className="flex flex-wrap gap-2">
                <a
                  href={profile.social.website}
                  target="_blank"
                  rel="noreferrer"
                  className={buttonStyles({ variant: "ghost", size: "sm" })}
                >
                  <Globe className="h-4 w-4" />
                  Website
                </a>
                <Link href="/dashboard" className={buttonStyles({ variant: "outline", size: "sm" })}>
                  Open dashboard
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
