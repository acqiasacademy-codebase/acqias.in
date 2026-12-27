import Image from "next/image";
import { SectionHeader, cardClass } from "@/components/ui";
import type { Achiever } from "@/types";

function Row({ items, dup }: { items: Achiever[]; dup?: boolean }) {
  return (
    <ul aria-hidden={dup || undefined} className={`flex shrink-0 gap-4 pr-4 ${dup ? "marquee__dup" : ""}`}>
      {items.map((a) => (
        <li key={a.id} className={`${cardClass} shadow-float w-[132px] shrink-0 p-2 md:w-[152px]`}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-media bg-background-secondary-default outline outline-1 -outline-offset-1 outline-black/10">
            <Image src={a.photoUrl} alt={dup ? "" : a.name} fill sizes="152px" className="object-cover" />
          </div>
          <p className="t-copy mt-2 truncate font-semibold text-text-primary">{a.name}</p>
          <p className="t-small text-text-secondary">{a.exam}</p>
        </li>
      ))}
    </ul>
  );
}

export function Achievers({ rows }: { rows: { year: number; items: Achiever[] }[] }) {
  return (
    <section id="achievers" aria-labelledby="achievers-title" className="relative isolate section-y">
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[420px] bg-glow" />
      <div className="container-content"><SectionHeader titleId="achievers-title" eyebrow="Our achievers" title="Students who made the list" /></div>
      <div className="space-y-4">
        {rows.map((r, i) => (
          <div key={r.year} className="marquee overflow-hidden" aria-label={`Achievers, row ${i + 1}`}>
            <div className="marquee__track" style={{ animationDirection: i % 2 === 0 ? "reverse" : "normal" }}>
              <Row items={r.items} />
              <Row items={r.items} dup />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
