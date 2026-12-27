import { RiBookOpenLine, RiCheckLine, RiHotelBedLine, RiParentLine, RiUserStarLine } from "@remixicon/react";
import type { ComponentType } from "react";
import { Reveal, SectionHeader } from "@/components/ui";

type Icon = ComponentType<{ className?: string }>;
// A 3-hour class from the brochure: minutes, label, bar colour.
const day = [[15, "Previous class MCQs", "bg-accent-200"], [120, "New topic coverage", "bg-accent-600"], [15, "Important questions", "bg-accent-400"], [30, "Test and answer writing", "bg-accent-800"]] as const;
const tile = "shadow-float rounded-card border border-border-button-default bg-background-primary-default card-pad flex min-h-48 flex-col justify-between transition duration-300 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0";
const chip = (Icon: Icon) => <span aria-hidden className="grid size-11 place-items-center rounded-full bg-accent-50 text-accent-600"><Icon className="size-5" /></span>;
const small: { icon: Icon; title: string; text: string; extra?: string[] }[] = [
  { icon: RiUserStarLine, title: "Mentors and experts", text: "Regular mentorship, a trained counselling team and exam stress sessions." },
  { icon: RiBookOpenLine, title: "Smart classrooms and library", text: "Central AC classrooms, a reading room, books, magazines and newspapers." },
  { icon: RiParentLine, title: "Parents kept informed", text: "Daily feedback and regular parent-teacher meetings.", extra: ["Attendance", "Tests", "Library"] },
  { icon: RiHotelBedLine, title: "Hostel and scholarships", text: "Hostel for outstation boys and girls, and scholarships for meritorious students." },
];

export function WhyUs() {
  return (
    <section id="why" aria-labelledby="why-title" className="container-panel py-8">
      <div className="relative isolate overflow-hidden rounded-panel border border-border-button-default bg-white/60 px-5 py-12 sm:px-8 md:py-16 lg:px-14">
        <div aria-hidden className="absolute inset-0 -z-10 bg-glow" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-glow-side" />
        <div className="mx-auto max-w-[1280px]">
          <SectionHeader titleId="why-title" eyebrow="Why ACQ IAS" title="Everything you need to prepare, in one place" />
          <Reveal className="grid gap-5 md:grid-cols-4">
            <article data-reveal className="shadow-float flex flex-col justify-between gap-8 rounded-card border border-accent-600 bg-accent-600 card-pad text-text-white md:col-span-2 md:row-span-2">
              <div>
                <span aria-hidden className="grid size-11 place-items-center rounded-full bg-text-white/15"><RiCheckLine className="size-5" /></span>
                <h3 className="t-card-title mt-6">Daily practice</h3>
                <p className="t-copy mt-2 max-w-sm text-text-white/85">Daily tests, answer writing and current-affairs handouts with MCQs, built for Prelims and Mains.</p>
              </div>
              <div className="rounded-media bg-background-primary-default p-5 text-text-primary">
                <div className="flex items-baseline justify-between"><p className="t-copy font-semibold">A day in class</p><p className="t-label text-text-secondary">3 hours</p></div>
                <div className="mt-4 flex h-3 overflow-hidden rounded-full" role="img" aria-label="Class split: 15 minutes, 2 hours, 15 minutes, 30 minutes">
                  {day.map(([m, , c]) => <span key={c} className={c} style={{ width: `${(m / 180) * 100}%` }} />)}
                </div>
                <ul className="mt-4 grid gap-2.5">
                  {day.map(([m, l, c]) => (
                    <li key={l} className="t-copy flex items-center gap-3"><span aria-hidden className={`size-2.5 shrink-0 rounded-full ${c}`} /><span className="flex-1">{l}</span><span className="t-label tabular-nums text-text-secondary">{m >= 60 ? `${m / 60} hrs` : `${m} min`}</span></li>
                  ))}
                </ul>
              </div>
            </article>
            {small.map(({ icon, title, text, extra }) => (
              <article key={title} data-reveal className={tile}>
                {chip(icon)}
                <div className="mt-8">
                  <h3 className="t-card-title text-text-primary">{title}</h3>
                  <p className="t-copy mt-2 text-text-secondary">{text}</p>
                  {extra && <div className="mt-3 flex flex-wrap gap-1.5">{extra.map((e) => <span key={e} className="t-label inline-flex items-center gap-1 rounded-full bg-accent-50 px-2.5 py-1 font-semibold text-accent-600"><RiCheckLine aria-hidden className="size-3.5" />{e}</span>)}</div>}
                </div>
              </article>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
