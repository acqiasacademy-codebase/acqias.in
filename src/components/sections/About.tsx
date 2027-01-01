import Image from "next/image";
import { Reveal, Section, cardClass } from "@/components/ui";
import { AcademyIllustration } from "@/components/illustrations/AcademyIllustration";

const stages = ["Prelims", "Mains", "Interview"];
const values = ["Integrity", "Honesty", "Morality", "Transparency"];
const purpose = [
  {
    title: "Our vision",
    text: "To nurture real student success stories with care and attention, guided by punctuality, integrity and quality.",
  },
  {
    title: "Our mission",
    text: "To identify potential, strengthen intellectual and emotional capabilities, build contemporary understanding and support continuous learning for the OCS examination.",
  },
];

const surface = "rounded-card border border-border-button-default bg-background-secondary-default";

export function About() {
  return (
    <Section
      id="about"
      title="Discover ACQ IAS"
      intro="We provide need-based guidance for the OCS examination, with experienced mentors and support through Prelims, Mains and Interview."
    >
      {/* Brand blue is set once here. Point --color-brand at your own token. */}
      <Reveal className="grid grid-cols-1 gap-3 [--about-accent:var(--color-brand,#1d4ed8)] sm:gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
        <article data-reveal className={`${surface} flex flex-col justify-between gap-10 p-5 sm:p-7 lg:col-span-7 lg:p-8`}>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center md:flex-col md:items-stretch lg:flex-row lg:items-center">
            <div className="flex-1">
              <h3 className="t-card-title text-balance text-text-primary">Guidance shaped around the OCS journey.</h3>
              <p className="t-copy mt-3 text-pretty text-text-secondary">
                Structured teaching in offline, online and hybrid modes, supported by experienced mentors, senior administrators and academicians.
              </p>
            </div>
            <AcademyIllustration className="w-full max-w-[260px] shrink-0 self-center sm:w-[42%] md:w-full lg:w-[42%]" />
          </div>

          <ol className="grid grid-cols-3 gap-2 sm:gap-3">
            {stages.map((stage, index) => (
              <li key={stage} className="border-t-2 border-[var(--about-accent)] pt-3">
                <span aria-hidden="true" className="t-label block tabular-nums text-text-secondary">
                  0{index + 1}
                </span>
                <span className="mt-1 block text-sm font-semibold text-text-primary sm:text-base">{stage}</span>
              </li>
            ))}
          </ol>
        </article>

        <figure data-reveal className={`${surface} relative min-h-[300px] overflow-hidden sm:min-h-[340px] lg:col-span-5 lg:min-h-[380px]`}>
          <Image
            src="/images/about-academy.webp"
            alt="ACQ IAS Academy building in Jayadev Vihar, Bhubaneswar"
            fill
            sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
          <figcaption className={`${surface} absolute inset-x-3 bottom-3 px-4 py-3 bg-white rounded-xl`}>
            <p className="text-sm font-semibold text-text-primary">State of the art infrastructure and modern facilities</p>
            <p className="mt-0.5 text-xs text-text-secondary">Jayadev Vihar, Bhubaneswar, Odisha</p>
          </figcaption>
        </figure>

        <article data-reveal className={`${surface} flex flex-col justify-between gap-8 p-5 sm:p-7 lg:col-span-5 lg:p-8 bg-blue-950`}>
          <h3 className="t-card-title text-balance text-white">A clear, structured plan.</h3>
          <div>
            <p className="mt-3 text-sm leading-5 text-white/85">In the OCS fundamental course</p>
            <p className="text-7xl font-semibold leading-none tracking-tight tabular-nums text-white sm:text-8xl">1,200 <span className="text-xl sm:text-lg leading-none tracking-normal">Hours</span></p>
          </div>
        </article>

        <article data-reveal className={`${cardClass} p-5 sm:p-7 lg:col-span-7 lg:p-8`}>
          <div className="divide-y divide-separator-border">
            {purpose.map(({ title, text }) => (
              <div key={title} className="grid gap-2 py-5 first:pt-0 sm:grid-cols-[9rem_1fr] sm:gap-6 md:grid-cols-1 md:gap-2 lg:grid-cols-[9rem_1fr] lg:gap-6">
                <h3 className="text-lg font-semibold tracking-tight text-text-primary">{title}</h3>
                <p className="t-copy text-pretty text-text-secondary">{text}</p>
              </div>
            ))}
          </div>

          <div className="border-t border-separator-border pt-5">
            <h3 className="t-label font-semibold text-text-secondary">Core values</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {values.map((value) => (
                <li key={value} className="rounded-full border border-border-button-default px-3 py-1 text-sm font-medium text-text-primary">
                  {value}
                </li>
              ))}
            </ul>
          </div>
        </article>
      </Reveal>
    </Section>
  );
}