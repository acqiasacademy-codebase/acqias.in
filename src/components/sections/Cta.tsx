import { LeadForm } from "./LeadForm";

export function Cta({ options }: { options: string[] }) {
  return (
    <section id="counselling" aria-labelledby="cta-title" className="container-panel py-8">
      <div className="grid gap-10 rounded-card bg-accent-600 card-pad-lg text-text-white md:grid-cols-2">
        <div>
          <h2 id="cta-title" className="t-section">Your name could be on the next list.</h2>
          <p className="mt-5 max-w-md t-lead text-text-white/85">Talk to a counsellor about the right batch, or sit in on a demo class. It’s free.</p>
        </div>
        <div className="rounded-media bg-background-primary-default card-pad text-text-primary"><LeadForm options={options} /></div>
      </div>
    </section>
  );
}
