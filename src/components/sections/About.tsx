import { RiEyeLine, RiHeartLine, RiShieldCheckLine, RiStackLine } from "@remixicon/react";
import Image from "next/image";
import { Reveal, Section, cardClass } from "@/components/ui";

const img = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;
const stats = [["1200 hrs", "Detailed course plan"], ["P2I", "Prelims, Mains and Interview guidance"]];
const values = ["Integrity", "Honesty", "Morality", "Transparency"];

export function About() {
  return (
    <Section id="about" eyebrow="About us" title="About ACQ IAS Academy"
      intro="Need-based guidance for UPSC and OPSC civil services examinations, from experienced faculty and senior administrators, offline and online.">
      <Reveal className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div data-reveal className="flex flex-col gap-5 md:col-span-2 lg:col-span-1">
          <div className="relative min-h-[300px] flex-1 overflow-hidden rounded-card bg-background-secondary-default md:min-h-[360px]">
            <Image src={img("photo-1509062522246-3755977927d7", 1400)} alt="Students learning together in a classroom" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            <div className="shadow-float absolute right-[18px] top-[18px] flex items-center gap-3 rounded-media bg-white/95 px-4 py-3 backdrop-blur-md">
              <span aria-hidden className="grid size-9 place-items-center rounded-full bg-accent-600 text-text-white"><RiStackLine className="size-5" /></span>
              <span><span className="t-label block text-text-secondary">All courses</span><span className="t-copy block font-semibold text-text-primary">Offline · Online · Hybrid</span></span>
            </div>
            <p className="t-label absolute inset-x-[18px] bottom-[18px] w-fit max-w-[calc(100%-36px)] rounded-chip border border-white/50 bg-white/90 px-[14px] py-[10px] font-semibold text-text-primary backdrop-blur-md">Always Committed To Quality</p>
          </div>
          <dl className="grid grid-cols-2 gap-5 rounded-card bg-accent-600 p-6 text-text-white">
            {stats.map(([n, l]) => (
              <div key={l} className="flex flex-col-reverse gap-2"><dt className="t-label text-text-white/80">{l}</dt><dd className="t-stat text-spark-on-dark tabular-nums">{n}</dd></div>
            ))}
          </dl>
        </div>
        <article data-reveal className={`${cardClass} shadow-float card-pad flex flex-col`}>
          <span aria-hidden className="grid size-11 place-items-center rounded-full bg-accent-50 text-accent-600"><RiEyeLine className="size-5" /></span>
          <h3 className="t-card-title mt-6 text-text-primary">Our vision</h3>
          <p className="t-copy mt-3 text-text-secondary">To write real success stories for our students, with care and attention. Our performance is our spokesperson.</p>
          <h3 className="t-card-title mt-8 text-text-primary">Our mission</h3>
          <p className="t-copy mt-3 text-text-secondary">To find the hidden gems destined for civil services, and equip them to be true catalysts of transformation.</p>
        </article>
        <article data-reveal className={`${cardClass} card-pad flex flex-col bg-accent-50`}>
          <span aria-hidden className="grid size-11 place-items-center rounded-full bg-accent-600 text-text-white"><RiShieldCheckLine className="size-5" /></span>
          <h3 className="t-card-title mt-6 text-text-primary">Our values</h3>
          <ul className="mt-4 grid gap-3">
            {values.map((v) => (
              <li key={v} className="t-copy flex items-center gap-3 rounded-media bg-background-primary-default px-4 py-3 font-semibold text-text-primary"><RiHeartLine aria-hidden className="size-4 shrink-0 text-accent-600" />{v}</li>
            ))}
          </ul>
        </article>
      </Reveal>
    </Section>
  );
}
