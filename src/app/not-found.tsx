import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-start justify-center px-6 py-24">
      <p className="text-sm font-semibold uppercase tracking-[0.28em] text-teal-700">DevLoom</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950">That profile does not exist yet.</h1>
      <p className="mt-3 max-w-xl text-base leading-7 text-slate-600">
        The public page you asked for has not been published. You can head back to the homepage or open the demo dashboard.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Back home
        </Link>
        <Link
          href="/dashboard"
          className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-50"
        >
          Open dashboard
        </Link>
      </div>
    </section>
  );
}
