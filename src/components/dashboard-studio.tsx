"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUp,
  BarChart3,
  Briefcase,
  ExternalLink,
  FileText,
  Github,
  Link2,
  MapPin,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonStyles } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { ThemeGallery } from "@/components/theme-gallery";
import { demoProfile } from "@/lib/data";
import { profileSchema } from "@/lib/schema";
import { getThemePreset } from "@/lib/themes";
import { cn, formatCompactNumber, initialsFromName } from "@/lib/utils";
import type { LinkItem, Profile, ProjectItem, ThemeKey } from "@/types/devloom";

type DashboardTab = "profile" | "links" | "projects" | "theme";

const storageKey = "devloom-draft-v1";

function createId(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}

const emptyLink = (): LinkItem => ({
  id: createId("link"),
  title: "New link",
  url: "https://",
  icon: "Link2",
  clicks: 0,
});

const emptyProject = (): ProjectItem => ({
  id: createId("project"),
  name: "New project",
  description: "Describe the product in one sentence.",
  technologies: ["Next.js", "TypeScript"],
  githubUrl: "https://github.com/",
  demoUrl: "https://",
  stars: 0,
});

export function DashboardStudio() {
  const [tab, setTab] = useState<DashboardTab>("profile");
  const [profile, setProfile] = useState<Profile>(demoProfile);
  const [hydrated, setHydrated] = useState(false);
  const [resumeFileName, setResumeFileName] = useState("devloom-johndoe.pdf");
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);

      if (raw) {
        const parsed = profileSchema.safeParse(JSON.parse(raw));
        if (parsed.success) {
          setProfile(parsed.data);
        }
      }
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : "Unable to load draft state.");
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;

    try {
      localStorage.setItem(storageKey, JSON.stringify(profile));
    } catch {
      // The scaffold should remain usable even if local storage is not available.
    }
  }, [hydrated, profile]);

  const theme = useMemo(() => getThemePreset(profile.theme), [profile.theme]);

  function updateProfile<K extends keyof Profile>(key: K, value: Profile[K]) {
    setProfile((current) => ({ ...current, [key]: value }));
  }

  function updateSocial<K extends keyof Profile["social"]>(key: K, value: string) {
    setProfile((current) => ({ ...current, social: { ...current.social, [key]: value } }));
  }

  function updateLink(id: string, patch: Partial<LinkItem>) {
    setProfile((current) => ({
      ...current,
      links: current.links.map((link) => (link.id === id ? { ...link, ...patch } : link)),
    }));
  }

  function removeLink(id: string) {
    setProfile((current) => ({
      ...current,
      links: current.links.filter((link) => link.id !== id),
    }));
  }

  function moveLink(index: number, direction: -1 | 1) {
    setProfile((current) => {
      const next = [...current.links];
      const target = index + direction;
      if (target < 0 || target >= next.length) return current;

      [next[index], next[target]] = [next[target], next[index]];
      return { ...current, links: next };
    });
  }

  function addLink() {
    setProfile((current) => ({ ...current, links: [emptyLink(), ...current.links] }));
  }

  function updateProject(id: string, patch: Partial<ProjectItem>) {
    setProfile((current) => ({
      ...current,
      projects: current.projects.map((project) => (project.id === id ? { ...project, ...patch } : project)),
    }));
  }

  function removeProject(id: string) {
    setProfile((current) => ({
      ...current,
      projects: current.projects.filter((project) => project.id !== id),
    }));
  }

  function moveProject(index: number, direction: -1 | 1) {
    setProfile((current) => {
      const next = [...current.projects];
      const target = index + direction;
      if (target < 0 || target >= next.length) return current;

      [next[index], next[target]] = [next[target], next[index]];
      return { ...current, projects: next };
    });
  }

  function addProject() {
    setProfile((current) => ({ ...current, projects: [emptyProject(), ...current.projects] }));
  }

  function updateTheme(themeKey: ThemeKey) {
    updateProfile("theme", themeKey);
  }

  const techStackInput = profile.techStack.join(", ");

  return (
    <section className="mx-auto max-w-7xl px-6 py-10 lg:py-14">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <Badge variant="accent" className="mb-4">
            <Sparkles className="mr-2 h-3.5 w-3.5" />
            DevLoom dashboard
          </Badge>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            Edit the public face of your developer identity.
          </h1>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            The editor is local-first for the MVP, with Supabase auth and storage ready to plug in once your
            environment variables are configured.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Badge variant={hydrated ? "success" : "secondary"}>{hydrated ? "Saved locally" : "Loading draft..."}</Badge>
          <Link href={`/${profile.username}`} className={buttonStyles({ variant: "outline", size: "sm" })}>
            Open public page
            <ExternalLink className="h-4 w-4" />
          </Link>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setProfile(demoProfile);
              setResumeFileName("devloom-johndoe.pdf");
            }}
          >
            <RotateCcw className="h-4 w-4" />
            Reset demo
          </Button>
        </div>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {[
          { label: "Views", value: profile.analytics.views, icon: BarChart3 },
          { label: "Clicks", value: profile.analytics.clicks, icon: Link2 },
          { label: "CTR", value: profile.analytics.ctr, icon: Briefcase },
        ].map((metric) => (
          <Card key={metric.label} className="border-slate-200/80 bg-white/85">
            <CardContent className="flex items-center justify-between px-5 py-5">
              <div>
                <p className="text-sm text-slate-500">{metric.label}</p>
                <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">{metric.value}</p>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-white">
                <metric.icon className="h-5 w-5" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.02fr_.98fr]">
        <Card className="border-slate-200/80 bg-white/90">
          <CardHeader className="border-b border-slate-200/80">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <CardTitle>Editor</CardTitle>
                <CardDescription>Profile, links, projects, and theme selection in one place.</CardDescription>
              </div>
              {loadError ? <Badge variant="accent">{loadError}</Badge> : null}
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {(["profile", "links", "projects", "theme"] as DashboardTab[]).map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setTab(value)}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-medium transition",
                    tab === value ? "bg-slate-950 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200",
                  )}
                >
                  {value.charAt(0).toUpperCase() + value.slice(1)}
                </button>
              ))}
            </div>
          </CardHeader>

          <CardContent className="space-y-8 px-6 py-6">
            {tab === "profile" ? (
              <div className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" value={profile.name} onChange={(event) => updateProfile("name", event.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="username">Username</Label>
                    <Input
                      id="username"
                      value={profile.username}
                      onChange={(event) =>
                        updateProfile("username", event.target.value.toLowerCase().replace(/\s+/g, "-"))
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="role">Role</Label>
                    <Input id="role" value={profile.role} onChange={(event) => updateProfile("role", event.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      value={profile.location}
                      onChange={(event) => updateProfile("location", event.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="headline">Headline</Label>
                  <Input
                    id="headline"
                    value={profile.headline}
                    onChange={(event) => updateProfile("headline", event.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bio">Bio</Label>
                  <textarea
                    id="bio"
                    value={profile.bio}
                    onChange={(event) => updateProfile("bio", event.target.value)}
                    className="min-h-[130px] w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-950 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" value={profile.email} onChange={(event) => updateProfile("email", event.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="availability">Availability</Label>
                    <Input
                      id="availability"
                      value={profile.availability}
                      onChange={(event) => updateProfile("availability", event.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="resume">Resume URL</Label>
                  <Input
                    id="resume"
                    value={profile.resumeUrl}
                    onChange={(event) => updateProfile("resumeUrl", event.target.value)}
                  />
                </div>

                <div className="space-y-3 rounded-[1.4rem] border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <Label className="text-slate-700">Tech stack</Label>
                    <Badge variant="secondary">{profile.techStack.length} items</Badge>
                  </div>
                  <Input
                    value={techStackInput}
                    onChange={(event) =>
                      updateProfile(
                        "techStack",
                        event.target.value
                          .split(",")
                          .map((item) => item.trim())
                          .filter(Boolean),
                      )
                    }
                    placeholder="React, TypeScript, Node.js"
                  />
                  <div className="flex flex-wrap gap-2">
                    {profile.techStack.map((tech) => (
                      <Badge key={tech} variant="outline" className="bg-white">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 rounded-[1.4rem] border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center justify-between">
                    <Label className="text-slate-700">Social links</Label>
                    <Badge variant="secondary">GitHub import ready</Badge>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="github">GitHub</Label>
                      <Input
                        id="github"
                        value={profile.social.github}
                        onChange={(event) => updateSocial("github", event.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="linkedin">LinkedIn</Label>
                      <Input
                        id="linkedin"
                        value={profile.social.linkedin}
                        onChange={(event) => updateSocial("linkedin", event.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="x">X / Twitter</Label>
                      <Input id="x" value={profile.social.x} onChange={(event) => updateSocial("x", event.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="website">Website</Label>
                      <Input
                        id="website"
                        value={profile.social.website}
                        onChange={(event) => updateSocial("website", event.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div className="rounded-[1.4rem] border border-slate-200 bg-white p-4">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-teal-600" />
                    <div>
                      <p className="text-sm font-semibold text-slate-950">Resume upload</p>
                      <p className="text-sm text-slate-500">A PDF from Supabase Storage can replace this placeholder.</p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <Input
                      type="file"
                      accept="application/pdf"
                      onChange={(event) => {
                        const file = event.target.files?.[0];
                        if (!file) return;
                        setResumeFileName(file.name);
                      }}
                    />
                    <Badge variant="outline" className="justify-center bg-slate-50 px-4 py-2">
                      {resumeFileName}
                    </Badge>
                  </div>
                </div>
              </div>
            ) : null}

            {tab === "links" ? (
              <div className="space-y-4">
                <div className="rounded-[1.4rem] border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-slate-950">Link manager</p>
                      <p className="text-sm text-slate-500">Add, edit, delete, and reorder links.</p>
                    </div>
                    <Button variant="outline" size="sm" onClick={addLink}>
                      <Plus className="h-4 w-4" />
                      Add link
                    </Button>
                  </div>
                </div>

                <div className="space-y-3">
                  {profile.links.map((link, index) => (
                    <div
                      key={link.id}
                      className="rounded-[1.4rem] border border-slate-200 bg-white p-4 shadow-sm"
                    >
                      <div className="grid gap-3 md:grid-cols-[.9fr_1.2fr_.6fr]">
                        <div className="space-y-2">
                          <Label>Title</Label>
                          <Input
                            value={link.title}
                            onChange={(event) => updateLink(link.id, { title: event.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>URL</Label>
                          <Input value={link.url} onChange={(event) => updateLink(link.id, { url: event.target.value })} />
                        </div>
                        <div className="space-y-2">
                          <Label>Icon</Label>
                          <Input
                            value={link.icon}
                            onChange={(event) => updateLink(link.id, { icon: event.target.value })}
                          />
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2 text-sm text-slate-500">
                          <Link2 className="h-4 w-4" />
                          {formatCompactNumber(link.clicks)} clicks
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <Button
                            variant="secondary"
                            size="sm"
                            disabled={index === 0}
                            onClick={() => moveLink(index, -1)}
                          >
                            <ArrowUp className="h-4 w-4" />
                            Up
                          </Button>
                          <Button
                            variant="secondary"
                            size="sm"
                            disabled={index === profile.links.length - 1}
                            onClick={() => moveLink(index, 1)}
                          >
                            <ArrowDown className="h-4 w-4" />
                            Down
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => removeLink(link.id)}>
                            <Trash2 className="h-4 w-4" />
                            Delete
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {tab === "projects" ? (
              <div className="space-y-4">
                <div className="rounded-[1.4rem] border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-slate-950">Project manager</p>
                      <p className="text-sm text-slate-500">Show featured work with tech stacks and links.</p>
                    </div>
                    <Button variant="outline" size="sm" onClick={addProject}>
                      <Plus className="h-4 w-4" />
                      Add project
                    </Button>
                  </div>
                </div>

                <div className="space-y-3">
                  {profile.projects.map((project, index) => (
                    <div
                      key={project.id}
                      className="rounded-[1.4rem] border border-slate-200 bg-white p-4 shadow-sm"
                    >
                      <div className="grid gap-3 md:grid-cols-[1.1fr_.9fr]">
                        <div className="space-y-2">
                          <Label>Name</Label>
                          <Input
                            value={project.name}
                            onChange={(event) => updateProject(project.id, { name: event.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Stars</Label>
                          <Input
                            type="number"
                            value={project.stars}
                            onChange={(event) =>
                              updateProject(project.id, { stars: Number(event.target.value || 0) })
                            }
                          />
                        </div>
                      </div>

                      <div className="mt-3 space-y-2">
                        <Label>Description</Label>
                        <textarea
                          value={project.description}
                          onChange={(event) => updateProject(project.id, { description: event.target.value })}
                          className="min-h-[110px] w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-950 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
                        />
                      </div>

                      <div className="mt-3 grid gap-3 md:grid-cols-[1fr_1fr]">
                        <div className="space-y-2">
                          <Label>Tech stack</Label>
                          <Input
                            value={project.technologies.join(", ")}
                            onChange={(event) =>
                              updateProject(project.id, {
                                technologies: event.target.value
                                  .split(",")
                                  .map((item) => item.trim())
                                  .filter(Boolean),
                              })
                            }
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Demo URL</Label>
                          <Input
                            value={project.demoUrl}
                            onChange={(event) => updateProject(project.id, { demoUrl: event.target.value })}
                          />
                        </div>
                      </div>

                      <div className="mt-3 grid gap-3 md:grid-cols-[1fr_1fr]">
                        <div className="space-y-2">
                          <Label>GitHub URL</Label>
                          <Input
                            value={project.githubUrl}
                            onChange={(event) => updateProject(project.id, { githubUrl: event.target.value })}
                          />
                        </div>
                        <div className="flex items-end justify-between gap-2">
                          <div className="flex items-center gap-2 text-sm text-slate-500">
                            <Github className="h-4 w-4" />
                            {formatCompactNumber(project.stars)} stars
                          </div>
                          <div className="flex gap-2">
                            <Button
                              variant="secondary"
                              size="sm"
                              disabled={index === 0}
                              onClick={() => moveProject(index, -1)}
                            >
                              <ArrowUp className="h-4 w-4" />
                              Up
                            </Button>
                            <Button
                              variant="secondary"
                              size="sm"
                              disabled={index === profile.projects.length - 1}
                              onClick={() => moveProject(index, 1)}
                            >
                              <ArrowDown className="h-4 w-4" />
                              Down
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => removeProject(project.id)}>
                              <Trash2 className="h-4 w-4" />
                              Delete
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {tab === "theme" ? (
              <div className="space-y-6">
                <div className="rounded-[1.4rem] border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-slate-950">Theme picker</p>
                      <p className="text-sm text-slate-500">Pick a visual identity that fits the rest of your site.</p>
                    </div>
                    <Badge variant="secondary">Current: {theme.name}</Badge>
                  </div>
                </div>

                <ThemeGallery value={profile.theme} onChange={updateTheme} />

                <div className="grid gap-4 sm:grid-cols-3">
                  <Card className="border-slate-200/80 bg-white/90">
                    <CardContent className="px-5 py-5">
                      <p className="text-sm text-slate-500">Profile URL</p>
                      <p className="mt-2 font-mono text-sm text-slate-950">/{profile.username}</p>
                    </CardContent>
                  </Card>
                  <Card className="border-slate-200/80 bg-white/90">
                    <CardContent className="px-5 py-5">
                      <p className="text-sm text-slate-500">Resume</p>
                      <p className="mt-2 truncate text-sm font-medium text-slate-950">{profile.resumeUrl}</p>
                    </CardContent>
                  </Card>
                  <Card className="border-slate-200/80 bg-white/90">
                    <CardContent className="px-5 py-5">
                      <p className="text-sm text-slate-500">Availability</p>
                      <p className="mt-2 text-sm font-medium text-slate-950">{profile.availability}</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ) : null}
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className={cn("overflow-hidden border-slate-200/80", theme.frameClass)}>
            <CardHeader className="border-b border-white/10 bg-white/5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] opacity-70">Preview</p>
                  <CardTitle className="mt-2 text-xl">{profile.name}</CardTitle>
                  <p className="mt-1 text-sm opacity-75">{profile.role}</p>
                </div>
                <div className="flex h-14 w-14 items-center justify-center rounded-[1.4rem] bg-slate-950 text-lg font-semibold text-white">
                  {initialsFromName(profile.name)}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-5 px-6 py-6">
              <div className={cn("rounded-[1.5rem] p-5", theme.heroClass)}>
                <div className="flex items-start gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="success">{profile.availability}</Badge>
                      <Badge variant="outline" className="bg-white/60">
                        <MapPin className="mr-2 h-3.5 w-3.5" />
                        {profile.location}
                      </Badge>
                    </div>
                    <p className="mt-4 text-lg font-medium leading-8">{profile.headline}</p>
                    <p className="mt-3 text-sm leading-7 opacity-80">{profile.bio}</p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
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
                    href={profile.social.website}
                    target="_blank"
                    rel="noreferrer"
                    className={buttonStyles({ variant: "ghost", size: "sm" })}
                  >
                    Portfolio
                  </a>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {profile.links.slice(0, 3).map((link) => (
                  <div key={link.id} className="rounded-[1.2rem] border border-slate-200 bg-slate-50 p-4">
                    <p className="text-sm font-medium text-slate-950">{link.title}</p>
                    <p className="mt-1 text-sm text-slate-500">{link.clicks} clicks</p>
                  </div>
                ))}
              </div>

              <Separator />

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Top projects</p>
                <div className="mt-3 space-y-3">
                  {profile.projects.slice(0, 2).map((project) => (
                    <div key={project.id} className="rounded-[1.2rem] border border-slate-200 bg-slate-50 p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-medium text-slate-950">{project.name}</p>
                          <p className="mt-1 text-sm leading-6 text-slate-500">{project.description}</p>
                        </div>
                        <Badge variant="secondary">{project.stars} stars</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[1.2rem] border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Tech stack</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {profile.techStack.map((tech) => (
                    <Badge key={tech} variant="outline" className="bg-white">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 sm:grid-cols-2">
            {profile.analytics.topLinks.map((entry) => (
              <Card key={entry.title} className="border-slate-200/80 bg-white/90">
                <CardContent className="px-5 py-5">
                  <p className="text-sm text-slate-500">{entry.title}</p>
                  <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
                    {formatCompactNumber(entry.clicks)}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="border-slate-200/80 bg-white/90">
            <CardHeader>
              <CardTitle className="text-xl">Traffic sources</CardTitle>
              <CardDescription>Public profile analytics can later be persisted in Supabase.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {profile.analytics.trafficSources.map((source) => (
                <div key={source.label} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-700">{source.label}</span>
                    <span className="text-slate-500">{source.value}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100">
                    <div
                      className="h-2 rounded-full bg-gradient-to-r from-teal-500 to-cyan-500"
                      style={{ width: `${source.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
