"use client";
import { useState } from "react";
import { faqs } from "./faq-data";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" aria-labelledby="faq-title" className="px-[clamp(16px,4vw,32px)] py-[clamp(56px,7.5vw,112px)] min-[1200px]:py-[clamp(88px,8vw,120px)]">
      <div className="mx-auto grid w-[min(1280px,100%)] grid-cols-1 items-start gap-6 min-[701px]:grid-cols-[minmax(220px,.72fr)_minmax(0,1.28fr)] min-[701px]:gap-8 min-[901px]:grid-cols-[minmax(260px,.82fr)_minmax(0,1.18fr)] min-[901px]:gap-[clamp(44px,7vw,96px)]">
        <div className="flex flex-col items-start self-stretch">
          <h2 id="faq-title" className="t-section max-w-[440px] text-text-primary">Good questions, clear answers.</h2>
          <p className="mt-[18px] max-w-[360px] text-[13px] leading-[1.65] text-text-secondary min-[701px]:mt-auto min-[701px]:pt-16 min-[701px]:text-sm">Still deciding where to begin? Contact the academy to discuss the right programme for your preparation.</p>
        </div>
        <div aria-label="Frequently asked questions" className="grid gap-2 min-[701px]:gap-2.5">
          {faqs.map(([q, a], i) => {
            const isOpen = open === i;
            return (
              <div key={q} className={`overflow-hidden rounded-faq border transition-colors duration-200 motion-reduce:transition-none ${isOpen ? "border-neutral-400 bg-white" : "border-text-primary/[.10] bg-white"}`}>
                <h3>
                  <button type="button" id={`faq-b${i}`} aria-expanded={isOpen} aria-controls={`faq-p${i}`} onClick={() => setOpen(isOpen ? null : i)}
                    className="flex min-h-16 w-full cursor-pointer items-center justify-between gap-4 p-[18px] text-left text-sm font-semibold leading-[1.4] text-text-primary focus-ring min-[701px]:min-h-[68px] min-[701px]:gap-6 min-[701px]:px-[22px] min-[701px]:py-5 min-[701px]:text-[15px]">
                    <span>{q}</span>
                    <span aria-hidden className={`relative grid size-7 shrink-0 place-items-center rounded-full border transition-colors duration-200 motion-reduce:transition-none ${isOpen ? "border-accent-600 text-accent-600" : "border-text-primary/30 text-text-primary"}`}>
                      <span className="absolute h-px w-[9px] bg-current" />
                      <span className={`absolute h-px w-[9px] bg-current transition-transform duration-200 motion-reduce:transition-none ${isOpen ? "rotate-0" : "rotate-90"}`} />
                    </span>
                  </button>
                </h3>
                <div id={`faq-p${i}`} role="region" aria-labelledby={`faq-b${i}`} aria-hidden={!isOpen} className={`grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden"><p className="max-w-[680px] pb-[19px] pl-[18px] pr-[54px] text-[13px] leading-[1.65] text-text-secondary min-[701px]:pb-[22px] min-[701px]:pl-[22px] min-[701px]:pr-[66px]">{a}</p></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
