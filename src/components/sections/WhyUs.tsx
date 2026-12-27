import { RiBookOpenLine, RiHotelBedLine, RiParentLine, RiUserStarLine } from "@remixicon/react";
import type { ComponentType } from "react";
import { Reveal, SectionHeader } from "@/components/ui";

type Icon = ComponentType<{ className?: string }>;
type DaySegment = readonly [minutes: number, label: string, color: string];

const day: readonly DaySegment[] = [
  [15, "Previous class MCQs", "bg-[#2385D5]"],
  [120, "New topic coverage", "bg-[#F3B63F]"],
  [15, "Important questions", "bg-[#E97862]"],
  [30, "Test and answer writing", "bg-[#27A47C]"],
];

const tile = "flex min-h-[190px] flex-col justify-between rounded-card border border-border-button-default bg-background-primary-default card-pad sm:min-h-[210px]";
const chip = (IconComponent: Icon) => <span aria-hidden className="grid size-10 place-items-center rounded-full bg-background-secondary-default text-accent-600 sm:size-11"><IconComponent className="size-5" /></span>;
const small: { icon: Icon; title: string; text: string }[] = [
  { icon: RiUserStarLine, title: "Mentors and experts", text: "Regular mentorship, a trained counselling team and exam stress sessions." },
  { icon: RiBookOpenLine, title: "Smart classrooms and library", text: "Central AC classrooms, a reading room, books, magazines and newspapers." },
  { icon: RiParentLine, title: "Parents kept informed", text: "Daily feedback and regular parent-teacher meetings." },
  { icon: RiHotelBedLine, title: "Hostel and scholarships", text: "Hostel for outstation boys and girls, and scholarships for meritorious students." },
];

export function WhyUs() {
  return (
    <section id="why" aria-labelledby="why-title" className="container-panel py-6 sm:py-8 lg:py-10">
      <div className="relative isolate overflow-hidden rounded-panel border border-border-button-default bg-background-primary-default p-4 sm:p-6 md:p-8 xl:p-12">
        <div className="mx-auto max-w-[1280px]">
          <SectionHeader titleId="why-title" title="Everything you need to prepare, in one place" />
          <Reveal className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4 xl:gap-5">
            <article data-reveal className="flex min-h-[330px] flex-col justify-between gap-7 rounded-card border border-neutral-800 bg-neutral-900 card-pad text-text-white sm:col-span-2 xl:col-span-2 xl:row-span-2">
              <div>
                <h3 className="t-card-title mt-3 sm:mt-6">Daily practice</h3>
                <p className="t-copy mt-2 max-w-sm text-text-white/85">Daily tests, answer writing and current-affairs handouts with MCQs, built for OCS Prelims and Mains.</p>
              </div>
              <div className="rounded-media bg-background-primary-default p-4 text-text-primary sm:p-5">
                <div className="flex items-baseline justify-between"><p className="t-copy font-semibold">A day in class</p><p className="t-label text-text-secondary">3 hours</p></div>
                <div className="mt-4 flex h-3 overflow-hidden rounded-full" role="img" aria-label="Class split: 15 minutes previous class MCQs, 2 hours new topic coverage, 15 minutes important questions, 30 minutes test and answer writing">
                  {day.map(([minutes, label, color]) => <span key={label} className={color} style={{ width: `${(minutes / 180) * 100}%` }} />)}
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {day.map(([minutes, label, color]) => (
                    <div key={label} className="rounded-media border border-separator-border p-2.5 sm:p-3">
                      <div className="flex items-center gap-2">
                        <span aria-hidden className={`size-2.5 shrink-0 rounded-full ${color}`} />
                        <p className="text-base font-semibold tabular-nums text-text-primary">{minutes >= 60 ? `${minutes / 60} hrs` : `${minutes} min`}</p>
                      </div>
                      <p className="mt-1 text-xs leading-5 text-text-secondary">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </article>
            {small.map(({ icon, title, text }) => (
              <article key={title} data-reveal className={tile}>
                {chip(icon)}
                <div className="mt-7">
                  <h3 className="t-card-title text-text-primary">{title}</h3>
                  <p className="t-copy mt-2 text-text-secondary">{text}</p>
                </div>
              </article>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
