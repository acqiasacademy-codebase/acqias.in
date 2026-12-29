import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-[70svh] place-items-center px-6 py-20 text-center">
      <div className="max-w-xl">
        <p className="t-label font-bold uppercase tracking-[0.14em] text-text-secondary">404 · Page not found</p>
        <h1 className="t-section mt-4 text-text-primary">This page isn’t here.</h1>
        <p className="t-lead mt-4 text-text-secondary">The link may be outdated, or the page may have moved.</p>
        <Link href="/" className="mt-8 inline-flex min-h-11 items-center justify-center rounded-control bg-accent-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-accent-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-500">Back to homepage</Link>
      </div>
    </main>
  );
}
