import Image from "next/image";
import { ButtonLink } from "@/components/base/buttons/button";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="container-panel pb-4 pt-4">
      <div className="relative isolate flex min-h-[560px] items-end overflow-hidden rounded-card bg-text-primary text-text-white md:min-h-[clamp(560px,calc(100svh-110px),740px)]">
        <Image src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1600&q=80" alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-text-primary/80 via-text-primary/45 to-transparent" />
        <div className="grid w-full items-end gap-8 px-(--pad-lg) pb-(--pad-lg) pt-28 md:grid-cols-[1fr_auto] md:pt-36">
          <div>
            <h1 id="hero-title" className="max-w-3xl t-hero leading-[1.15]!">Their names are on the list. Yours is next.</h1>
            <p className="mt-6 max-w-[520px] t-hero-lead text-text-white/90">
              UPSC and OPSC coaching with Prelims, Mains and Interview guidance, in offline, online and hybrid modes.
            </p>
          </div>
          <div className="flex flex-col gap-4 md:items-end">
            <p className="flex items-baseline gap-2"><span className="t-stat">1200 hrs</span><span className="t-copy text-text-white/80">Detailed course plan</span></p>
            <ButtonLink href="#counselling" variant="secondary" size="medium">Book Free Counselling</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
