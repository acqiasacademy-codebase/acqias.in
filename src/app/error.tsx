"use client";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main" className="grid min-h-[70svh] place-items-center px-6 py-20 text-center">
      <div className="max-w-xl">
        <p className="t-label font-bold uppercase tracking-[0.14em] text-text-secondary">Something went wrong</p>
        <h1 className="t-section mt-4 text-text-primary">We couldn’t load this page.</h1>
        <p className="t-lead mt-4 text-text-secondary">Please try again. If the problem continues, contact ACQ IAS Academy directly.</p>
        <button type="button" onClick={() => reset()} className="mt-8 inline-flex min-h-11 items-center justify-center rounded-control bg-accent-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-accent-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-500">Try again</button>
      </div>
    </main>
  );
}
