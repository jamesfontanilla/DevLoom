import Link from "next/link";
import { ArrowRight, LayoutGrid } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-sm font-semibold text-white shadow-card">
            D
          </span>
          <span className="flex flex-col">
            <span className="text-sm font-semibold uppercase tracking-[0.28em] text-teal-700">DevLoom</span>
            <span className="text-xs text-slate-500">Developer identity, in one link</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          <Link href="/" className={buttonStyles({ variant: "ghost", size: "sm" })}>
            <LayoutGrid className="h-4 w-4" />
            Preview
          </Link>
          <Link href="/dashboard" className={buttonStyles({ variant: "outline", size: "sm" })}>
            Dashboard
          </Link>
          <Link href="/sign-up" className={buttonStyles({ variant: "accent", size: "sm" })}>
            Create DevLoom
            <ArrowRight className="h-4 w-4" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
