"use client";
import { useState } from "react";
import { faqs } from "./faq-data";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" aria-labelledby="faq-title" className="px-4 py-[78px] min-[701px]:py-[clamp(82px,9vw,126px)]">
      <div className="mx-auto grid w-[min(1280px,100%)] grid-cols-1 items-start gap-[30px] min-[701px]:grid-cols-[minmax(220px,.72fr)_minmax(0,1.28fr)] min-[701px]:gap-[38px] min-[901px]:grid-cols-[minmax(260px,.82fr)_minmax(0,1.18fr)] min-[901px]:gap-[clamp(44px,8vw,116px)]">
        <div className="flex flex-col items-start self-stretch">
          <h2 id="faq-title" className="t-faq-title max-w-[440px] text-text-primary max-[700px]:max-w-[560px] max-[700px]:text-[clamp(38px,10vw,54px)]">Good questions, clear answers.</h2>
          <p className="mt-[18px] max-w-[360px] text-[13px] leading-[1.65] text-text-secondary min-[701px]:mt-auto min-[701px]:pt-16 min-[701px]:text-sm">Still deciding how to begin your preparation? Explore the answers below, or connect with the ACQ IAS team for guidance on the available programmes.</p>
        </div>
        <div aria-label="Frequently asked questions" className="grid gap-[9px] min-[701px]:gap-2.5">
          {faqs.map(([q, a], i) => {
            const isOpen = open === i;
            return (
              <div key={q} className={`overflow-hidden rounded-faq border transition-colors duration-200 motion-reduce:transition-none ${isOpen ? "border-orange/[.22] bg-[#fffefd]" : "border-text-primary/[.055] bg-white"}`}>
                <h3>
                  <button type="button" id={`faq-b${i}`} aria-expanded={isOpen} aria-controls={`faq-p${i}`} onClick={() => setOpen(isOpen ? null : i)}
                    className="flex min-h-16 w-full cursor-pointer items-center justify-between gap-4 p-[18px] text-left text-sm font-semibold leading-[1.4] text-text-primary outline-none focus-visible:ring-2 focus-visible:ring-orange min-[701px]:min-h-[68px] min-[701px]:gap-6 min-[701px]:px-[22px] min-[701px]:py-5 min-[701px]:text-[15px]">
                    <span>{q}</span>
                    <span aria-hidden className={`relative grid size-7 shrink-0 place-items-center rounded-full border transition-colors duration-200 motion-reduce:transition-none ${isOpen ? "border-orange bg-orange text-white" : "border-text-primary/30 text-text-primary"}`}>
                      <span className="absolute h-px w-[9px] bg-current" />
                      <span className={`absolute h-px w-[9px] bg-current transition-transform duration-200 motion-reduce:transition-none ${isOpen ? "rotate-0" : "rotate-90"}`} />
                    </span>
                  </button>
                </h3>
                <div id={`faq-p${i}`} role="region" aria-labelledby={`faq-b${i}`} className={`grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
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
