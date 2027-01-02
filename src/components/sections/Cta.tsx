import { RiArrowRightUpLine, RiMapPinLine, RiPhoneLine, RiWhatsappLine } from "@remixicon/react";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/lib/site";

export function Cta() {
  return (
    <section id="counselling" aria-labelledby="cta-title" className="container-panel pb-[clamp(48px,6vw,80px)] pt-[clamp(28px,4vw,52px)]">
      <div className="relative isolate overflow-hidden rounded-card bg-blue-950 card-pad-lg text-text-white">
        <div className="mx-auto grid max-w-[1280px] items-center gap-6 sm:gap-8 lg:grid-cols-[1.1fr_.9fr] lg:gap-14">
          <div>
            <h2 id="cta-title" className="t-section">Find the right programme for your preparation.</h2>
            <p className="t-lead mt-5 max-w-xl text-text-white/85">Speak with the ACQ IAS team about course structure, batch options and the learning support available.</p>
          </div>
          <div className="rounded-card bg-background-primary-default card-pad text-text-primary">
            <h3 className="t-card-title">Talk to our team</h3>
            <p className="t-copy mt-2 text-text-secondary">Contact the academy directly for course and admission enquiries.</p>
            <div className="mt-6 grid gap-3">
              <ButtonLink
                href={`https://wa.me/${site.phone.replace(/\D/g, "")}`}
                className="w-full !bg-[#25D366] !text-[#052E16] hover:!bg-[#1DA851] active:!bg-[#20BD5A] focus-visible:!ring-[#128C7E]"
                leadingIcon={RiWhatsappLine}
              >
                Chat on WhatsApp
              </ButtonLink>
              <ButtonLink href={`tel:${site.phone.replace(/\s/g, "")}`} variant="secondary" className="w-full" leadingIcon={RiPhoneLine}>Call {site.phone}</ButtonLink>
              <a href={`https://maps.google.com/?q=${encodeURIComponent(site.address)}`} target="_blank" rel="noopener noreferrer" className="t-copy inline-flex items-center gap-2 text-text-secondary transition-colors hover:text-text-primary">
                <RiMapPinLine aria-hidden className="size-5 shrink-0" />
                <span>{site.address}</span>
                <RiArrowRightUpLine aria-hidden className="size-5 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}