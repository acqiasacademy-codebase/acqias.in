import { RiFacebookCircleLine, RiInstagramLine, RiYoutubeLine } from "@remixicon/react";
import Image from "next/image";
import logo from "@/assets/logo.png";
import { Button } from "@/components/base/buttons/button";
import { site } from "@/lib/site";

const col = "space-y-3 t-copy text-text-secondary";
const h = "mb-4 t-copy font-semibold text-text-primary";
const social = [[RiInstagramLine, "Instagram"], [RiYoutubeLine, "YouTube"], [RiFacebookCircleLine, "Facebook"]] as const;

export function Footer() {
  return (
    <footer className="container-content pb-10 pt-20">
      <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Image src={logo} alt={site.name} sizes="140px" className="h-12 w-auto" />
          <p className="mt-3 max-w-xs t-copy text-text-secondary">OPSC OCS / OAS coaching in {site.city} with offline, online and recorded classes and personal mentoring.</p>
          <div className="mt-5 flex gap-2">
            {social.map(([Icon, label]) => <Button key={label} variant="secondary" iconOnly leadingIcon={Icon} aria-label={label} onClick={undefined} />)}
          </div>
        </div>
        <nav aria-label="Quick links"><p className={h}>Quick links</p><ul className={col}>{[["About", "#about"], ["Faculty", "#faculty"], ["Success stories", "#stories"], ["FAQ", "#faq"]].map(([l, u]) => <li key={u}><a href={u} className="hover:text-text-primary">{l}</a></li>)}</ul></nav>
        <nav aria-label="Courses"><p className={h}>Courses</p><ul className={col}>{["OCS Foundation", "Optional Subjects", "Prelims Test Series"].map((l) => <li key={l}><a href="#courses" className="hover:text-text-primary">{l}</a></li>)}</ul></nav>
        <div><p className={h}>Contact</p><address className={`${col} not-italic`}><p>Address line, {site.city}, Odisha</p><p><a href="tel:+910000000000" className="hover:text-text-primary">+91 00000 00000</a></p><p><a href="mailto:hello@example.com" className="hover:text-text-primary">hello@example.com</a></p></address></div>
      </div>
      <p className="mt-14 border-t border-separator-border pt-6 t-copy text-text-secondary">© {new Date().getFullYear()} {site.name}. Names, ranks, fees, dates and contact details are sample data.</p>
    </footer>
  );
}
