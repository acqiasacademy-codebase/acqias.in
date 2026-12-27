import { RiCheckLine, RiMapPinLine } from "@remixicon/react";
import { Eyebrow } from "@/components/ui";
import { site } from "@/lib/site";
import { LeadForm } from "./LeadForm";
import { StudentsRow } from "./StudentsRow";

const points = ["Free counselling session", "Demo class before you decide", "Scholarship guidance for meritorious students"];

export function Cta({ options }: { options: string[] }) {
  return (
    <section id="counselling" aria-labelledby="cta-title" className="container-panel pb-8 pt-12">
      <div className="relative mx-auto max-w-[1100px] px-4">
        <p aria-hidden className="shadow-float absolute -top-1 left-[52%] z-10 hidden rounded-media border border-border-button-default bg-white px-3 py-2 text-xs text-text-primary sm:block">Is there a free demo class?</p>
        <StudentsRow className="relative mt-6 block h-auto w-full" />
      </div>
      <div className="relative isolate overflow-hidden rounded-card bg-accent-600 card-pad-lg text-text-white">
        <div aria-hidden className="absolute -right-24 -top-24 -z-10 size-[420px] rounded-full bg-text-white/5" />
        <div aria-hidden className="absolute -bottom-32 left-1/3 -z-10 size-[360px] rounded-full bg-accent-500/30" />
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 lg:grid-cols-[1.1fr_.9fr] lg:gap-16">
          <div>
            <Eyebrow light>Get started</Eyebrow>
            <h2 id="cta-title" className="t-section">Your name could be on the next list.</h2>
            <ul className="t-lead mt-6 space-y-3 text-text-white/90">
              {points.map((p) => <li key={p} className="flex items-center gap-3"><span aria-hidden className="grid size-6 shrink-0 place-items-center rounded-full bg-white text-accent-600"><RiCheckLine className="size-4" /></span>{p}</li>)}
            </ul>
            <p className="t-copy mt-6 flex items-center gap-2 text-text-white/80"><RiMapPinLine aria-hidden className="size-5" />{site.locality}, {site.city}</p>
          </div>
          <div className="shadow-float rounded-card bg-background-primary-default card-pad text-text-primary">
            <h3 className="t-card-title">Book free counselling</h3>
            <p className="t-copy mb-6 mt-2 text-text-secondary">Share your details and we’ll call you back.</p>
            <LeadForm options={options} />
          </div>
        </div>
      </div>
    </section>
  );
}
