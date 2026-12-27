import Image from "next/image";
import { Reveal, Section, cardClass } from "@/components/ui";
import { AcademyIllustration } from "@/components/illustrations/AcademyIllustration";

const values = ["Integrity", "Honesty", "Morality", "Transparency"];

export function About() {
  return (
    <Section
      id="about"
      title="About ACQ IAS Academy"
      intro="ACQ IAS Academy provides need-based guidance for the OCS examination, with experienced faculty and support through Prelims, Mains and Interview."
    >
      <Reveal className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
        <article
          data-reveal
          className="relative isolate flex min-h-[280px] items-start overflow-hidden rounded-card border border-border-button-default bg-background-secondary-default p-5 sm:min-h-[320px] sm:p-7 lg:col-span-7 lg:min-h-[360px] lg:p-8"
        >
          <div className="relative z-10 max-w-[380px]">
            <h3 className="t-card-title text-text-primary">Guidance shaped around the OCS journey.</h3>
            <p className="t-copy mt-3 max-w-[350px] text-text-secondary sm:mt-4">
              From Prelims to Mains and Interview, students receive structured teaching and need-based guidance in offline, online and hybrid modes.
            </p>
            <p className="mt-5 max-w-[340px] border-l-2 border-neutral-500 pl-4 text-sm font-semibold leading-6 text-text-primary sm:mt-6">
              Experienced faculty, senior administrators and academicians support the learning process.
            </p>
          </div>
          <AcademyIllustration className="pointer-events-none absolute bottom-0 right-0 hidden w-[32%] max-w-[260px] opacity-95 lg:block" />
        </article>

        <article
          data-reveal
          className="relative min-h-[260px] overflow-hidden rounded-card border border-border-button-default bg-background-secondary-default sm:min-h-[320px] lg:col-span-5 lg:min-h-[360px]"
        >
          <Image
            src="https://acqias.com/public/assets/eguru/images/profile/acq_building.webp"
            alt="ACQ IAS Academy building in Jayadev Vihar, Bhubaneswar"
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-black/60 px-5 py-4 text-white sm:px-6 sm:py-5">
            <p className="text-sm font-semibold">Jayadev Vihar, Bhubaneswar</p>
            <p className="mt-1 text-xs text-white/85">Accessible location and modern infrastructure</p>
          </div>
        </article>

        <article
          data-reveal
          className="flex min-h-[185px] flex-col justify-between rounded-card border border-border-button-default bg-background-secondary-default p-5 sm:min-h-[210px] sm:p-7 lg:col-span-5 lg:p-8"
        >
          <h3 className="t-card-title text-text-primary">A clear, structured plan.</h3>
          <div className="grid grid-cols-2 gap-4 min-[420px]:gap-6">
            <div>
              <p className="t-stat text-text-primary">1,200</p>
              <p className="mt-2 max-w-[170px] text-sm leading-5 text-text-secondary">Hours in the OCS fundamental course</p>
            </div>
            <div>
              <p className="t-stat text-text-primary">P2I</p>
              <p className="mt-2 max-w-[170px] text-sm leading-5 text-text-secondary">Prelims, Mains and Interview guidance</p>
            </div>
          </div>
        </article>

        <article
          data-reveal
          className={`${cardClass} flex min-h-[240px] flex-col justify-between p-5 sm:min-h-[230px] sm:p-7 lg:col-span-7 lg:p-8`}
        >
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-7">
            <div>
              <h3 className="text-lg font-semibold tracking-tight text-text-primary">Our vision</h3>
              <p className="t-copy mt-3 text-text-secondary">
                To nurture real student success stories with care and attention, guided by punctuality, integrity and quality.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold tracking-tight text-text-primary">Our mission</h3>
              <p className="t-copy mt-3 text-text-secondary">
                To identify potential, strengthen intellectual and emotional capabilities, build contemporary understanding and support continuous learning for the OCS examination.
              </p>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-separator-border pt-4 sm:mt-7 sm:flex sm:flex-wrap sm:items-center sm:gap-x-5 sm:gap-y-2 sm:pt-5">
            <span className="t-label col-span-2 font-semibold uppercase tracking-[0.1em] text-text-secondary sm:col-span-1">Core values</span>
            {values.map((value) => (
              <span key={value} className="text-sm font-medium text-text-primary">{value}</span>
            ))}
          </div>
        </article>
      </Reveal>
    </Section>
  );
}
