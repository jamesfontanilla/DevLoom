"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Github, Linkedin, Sparkles, SquareCheckBig, Twitter } from "lucide-react";
import { Button, buttonStyles } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { signupSchema } from "@/lib/schema";
import { demoProfile } from "@/lib/data";

type FormState = {
  name: string;
  username: string;
  role: string;
  email: string;
  password: string;
  github: boolean;
  linkedin: boolean;
  x: boolean;
};

const initialForm: FormState = {
  name: "John Doe",
  username: "johndoe",
  role: "Frontend Developer",
  email: "john@devloom.app",
  password: "",
  github: true,
  linkedin: true,
  x: false,
};

export function SignUpForm() {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);

  function setField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setErrors([]);

    const parsed = signupSchema.safeParse(form);

    if (!parsed.success) {
      setErrors(parsed.error.issues.map((issue) => issue.message));
      setSubmitting(false);
      return;
    }

    try {
      const draftProfile = {
        ...demoProfile,
        name: form.name,
        username: form.username,
        role: form.role,
        email: form.email,
        social: {
          ...demoProfile.social,
        },
      };
      localStorage.setItem("devloom-account", JSON.stringify(parsed.data));
      localStorage.setItem("devloom-draft-v1", JSON.stringify(draftProfile));
    } catch {
      // Local storage is optional in the scaffold.
    }

    router.push("/dashboard");
    setSubmitting(false);
  }

  return (
    <section className="mx-auto grid max-w-7xl gap-8 px-6 py-10 lg:grid-cols-[.92fr_1.08fr] lg:py-14">
      <div className="flex flex-col justify-between gap-6">
        <div className="max-w-xl">
          <Badge variant="accent" className="mb-4">
            <Sparkles className="mr-2 h-3.5 w-3.5" />
            Create your DevLoom
          </Badge>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            Spin up a developer homepage in minutes.
          </h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            Start with a clean identity page, connect your repo activity later, and publish a profile that
            feels like your own mini product.
          </p>
        </div>

        <Card className="border-slate-200/80 bg-slate-950 text-white shadow-[0_24px_80px_rgba(15,23,42,0.28)]">
          <CardHeader>
            <CardTitle className="text-white">What happens after sign-up</CardTitle>
            <CardDescription className="text-slate-300">
              The dashboard opens with seeded content so you can edit the live preview without waiting on backend setup.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3 rounded-[1.2rem] border border-white/10 bg-white/5 p-4">
              <SquareCheckBig className="h-5 w-5 text-emerald-300" />
              <span className="text-sm text-slate-200">Profile editor with live preview</span>
            </div>
            <div className="flex items-center gap-3 rounded-[1.2rem] border border-white/10 bg-white/5 p-4">
              <SquareCheckBig className="h-5 w-5 text-emerald-300" />
              <span className="text-sm text-slate-200">Links, projects, resume, and themes</span>
            </div>
            <div className="flex items-center gap-3 rounded-[1.2rem] border border-white/10 bg-white/5 p-4">
              <SquareCheckBig className="h-5 w-5 text-emerald-300" />
              <span className="text-sm text-slate-200">Supabase auth and storage wiring ready</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-slate-200/80 bg-white/90">
        <CardHeader className="pb-3">
          <CardTitle className="text-2xl">Create account</CardTitle>
          <CardDescription>Use the demo values or replace them with your own.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex flex-wrap gap-2">
            <button type="button" className={buttonStyles({ variant: "outline", size: "sm" })}>
              <Github className="h-4 w-4" />
              Continue with GitHub
            </button>
            <button type="button" className={buttonStyles({ variant: "outline", size: "sm" })}>
              <Linkedin className="h-4 w-4" />
              Continue with LinkedIn
            </button>
          </div>

          <Separator />

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" value={form.name} onChange={(event) => setField("name", event.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  value={form.username}
                  onChange={(event) => setField("username", event.target.value.toLowerCase().replace(/\s+/g, "-"))}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="role">Role</Label>
                <Input id="role" value={form.role} onChange={(event) => setField("role", event.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(event) => setField("email", event.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="At least 8 characters"
                value={form.password}
                onChange={(event) => setField("password", event.target.value)}
              />
            </div>

            <div className="space-y-3 rounded-[1.4rem] border border-slate-200 bg-slate-50 p-4">
              <div className="text-sm font-medium text-slate-700">Connect accounts</div>
              <div className="grid gap-3 sm:grid-cols-3">
                <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={form.github}
                    onChange={(event) => setField("github", event.target.checked)}
                  />
                  GitHub
                </label>
                <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={form.linkedin}
                    onChange={(event) => setField("linkedin", event.target.checked)}
                  />
                  LinkedIn
                </label>
                <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700">
                  <input type="checkbox" checked={form.x} onChange={(event) => setField("x", event.target.checked)} />
                  X / Twitter
                </label>
              </div>
            </div>

            {errors.length > 0 ? (
              <div className="rounded-[1.2rem] border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                <p className="font-semibold">Please fix the following:</p>
                <ul className="mt-2 space-y-1">
                  {errors.map((error) => (
                    <li key={error}>• {error}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            <Button type="submit" variant="accent" size="lg" className="w-full" disabled={submitting}>
              {submitting ? "Creating..." : "Create DevLoom"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>

          <p className="text-sm leading-6 text-slate-500">
            Already exploring the MVP? Open the{" "}
            <Link href="/dashboard" className="font-medium text-teal-700 underline-offset-4 hover:underline">
              dashboard preview
            </Link>{" "}
            or visit the demo profile at <Link href="/johndoe" className="font-medium text-teal-700 underline-offset-4 hover:underline">
              /johndoe
            </Link>
            .
          </p>
        </CardContent>
      </Card>
    </section>
  );
}
