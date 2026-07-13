import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200/70 bg-white/70">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-slate-500">
          DevLoom is built to grow from a single link page into a broader developer ecosystem.
        </p>
        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
          <Link href="/sign-up" className="hover:text-slate-950">
            Sign up
          </Link>
          <Link href="/dashboard" className="hover:text-slate-950">
            Dashboard
          </Link>
          <a href="mailto:hello@devloom.app" className="hover:text-slate-950">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
