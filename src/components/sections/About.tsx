import Image from "next/image";
import { Reveal } from "@/components/ui";

const img = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;
const stats = [["500+", "Mindmaps and visual revision resources"], ["03", "Offline, online and recorded formats"]];
const zoom = "object-cover transition-transform duration-500 group-hover:scale-[1.035] motion-reduce:transition-none";
const card = "group flex min-w-0 flex-col overflow-hidden rounded-card p-[18px] sm:min-h-[500px] sm:p-5 lg:min-h-0";
const frame = "relative min-h-[260px] flex-1 overflow-hidden rounded-media bg-white/50 sm:min-h-[245px]";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="px-4 pb-12 pt-16 sm:px-6 sm:pb-[clamp(48px,6vw,88px)] sm:pt-[clamp(64px,8vw,112px)]">
      <div className="mx-auto w-[min(1280px,100%)]">
        <div className="mx-auto mb-[clamp(34px,4vw,52px)] max-w-[820px] text-center">
          <h2 id="about-title" className="t-section text-text-primary">About ACQ IAS</h2>
          <p className="t-lead mx-auto mt-4 max-w-[760px] text-text-secondary">We bring classroom learning, digital resources and individual guidance together, helping aspirants prepare with clarity, consistency and confidence.</p>
        </div>
        <Reveal className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-[22px] lg:grid-cols-[minmax(0,1.48fr)_minmax(0,.88fr)_minmax(0,.88fr)]">
          <div data-reveal className="flex min-w-0 flex-col gap-[14px] sm:col-span-2 sm:gap-[18px] lg:col-span-1">
            <div className="group relative min-h-[300px] flex-1 overflow-hidden rounded-card bg-media-bg sm:min-h-[390px] lg:min-h-[350px]">
              <Image src={img("photo-1509062522246-3755977927d7", 1400)} alt="Students learning together in a classroom" fill sizes="(min-width:1024px) 52vw, 100vw" className={zoom} />
              <p className="t-label absolute inset-x-[18px] bottom-[18px] w-fit max-w-[calc(100%-36px)] rounded-chip border border-white/50 bg-white/90 px-[14px] py-[10px] font-semibold leading-[1.35] text-text-primary backdrop-blur-md">Learn with purpose. Prepare with direction.</p>
            </div>
            <dl className="grid min-h-[112px] grid-cols-2 items-center gap-[18px] rounded-card bg-card-dark p-5 text-white sm:min-h-[126px] sm:px-[clamp(18px,2.5vw,34px)] sm:py-[22px]">
              {stats.map(([n, l]) => (
                <div key={l} className="flex min-w-0 flex-col-reverse">
                  <dt className="t-label mt-[9px] text-[13px] text-white/80">{l}</dt>
                  <dd className="t-stat text-stat">{n}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div data-reveal className={`${card} bg-orange-soft`}>
            <div className="px-1 pb-[22px] pt-2 text-center">
              <h3 className="t-card-title mx-auto max-w-[270px] text-text-primary">Learning built around clarity</h3>
              <p className="t-copy mx-auto mt-3 max-w-[290px] text-warm-body">Strengthen your concepts with guided classes, current-affairs context and visual resources that make revision easier to follow.</p>
            </div>
            <div className={frame}><Image src={img("photo-1434030216411-0b793f4b4173", 900)} alt="Study notes and learning materials arranged on a desk" fill sizes="(min-width:1024px) 26vw, (min-width:640px) 50vw, 100vw" className={zoom} /></div>
          </div>
          <div data-reveal className={`${card} bg-mint`}>
            <div className={frame}><Image src={img("photo-1529390079861-591de354faf5", 900)} alt="Students collaborating and supporting one another" fill sizes="(min-width:1024px) 26vw, (min-width:640px) 50vw, 100vw" className={zoom} /></div>
            <div className="px-1 pb-[5px] pt-5 text-center sm:pt-[22px]">
              <h3 className="t-card-title mx-auto max-w-[270px] text-text-primary">Guidance beyond the classroom</h3>
              <p className="t-copy mx-auto mt-3 max-w-[290px] text-mint-body">Personal mentoring helps you stay focused, understand your next steps and keep moving through the demands of preparation.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
