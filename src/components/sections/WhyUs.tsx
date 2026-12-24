import { RiBarChartBoxLine, RiEditLine, RiRoadMapLine, RiStackLine, RiUserStarLine } from "@remixicon/react";
import type { ComponentType } from "react";
import { Reveal, Section, cardClass } from "@/components/ui";

const items: { icon: ComponentType<{ className?: string }>; title: string; text: string; featured?: boolean }[] = [
  { icon: RiUserStarLine, title: "A mentor who knows your plan", text: "One-to-one reviews of your answers and schedule, so feedback is specific to you.", featured: true },
  { icon: RiRoadMapLine, title: "500+ mindmaps", text: "Whole topics on one page for fast revision." },
  { icon: RiStackLine, title: "Offline, online or recorded", text: "Switch modes without losing your place." },
  { icon: RiEditLine, title: "Daily answer writing", text: "Practise Mains answers and get them checked." },
  { icon: RiBarChartBoxLine, title: "Test analysis", text: "See which topics cost you marks." },
];

export function WhyUs() {
  return (
    <Section id="why" title="Why students choose ACQ IAS">
      <Reveal className="grid gap-5 md:grid-cols-4">
        {items.map(({ icon: Icon, title, text, featured }) => (
          <article key={title} data-reveal className={`${featured ? "border-accent-600 bg-accent-600 text-text-white md:col-span-2 md:row-span-2" : "border-border-button-default bg-background-primary-default"} flex min-h-48 flex-col justify-between rounded-card border card-pad`}>
            <span aria-hidden className={`grid size-11 place-items-center rounded-full ${featured ? "bg-text-white/15" : "bg-accent-50 text-accent-600"}`}><Icon className="size-5" /></span>
            <div className="mt-8">
              <h3 className={`t-card-title ${featured ? "md:t-stat" : "text-text-primary"}`}>{title}</h3>
              <p className={`mt-2 t-copy ${featured ? "text-text-white/85" : "text-text-secondary"}`}>{text}</p>
            </div>
          </article>
        ))}
      </Reveal>
    </Section>
  );
}
