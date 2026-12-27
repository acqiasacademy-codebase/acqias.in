import Image from "next/image";
import {
  RiFacebookCircleLine,
  RiInstagramLine,
  RiLinkedinBoxLine,
  RiYoutubeLine,
} from "@remixicon/react";
import logo from "@/assets/logo.png";
import { site } from "@/lib/site";

const contactClass = "space-y-3 t-copy text-text-secondary";

const socialProfiles = [
  { label: "Instagram", href: "", Icon: RiInstagramLine },
  { label: "Facebook", href: "", Icon: RiFacebookCircleLine },
  { label: "YouTube", href: "", Icon: RiYoutubeLine },
  { label: "LinkedIn", href: "", Icon: RiLinkedinBoxLine },
];

export function Footer() {
  return (
    <footer className="container-content pb-8 pt-[clamp(48px,6vw,80px)] sm:pb-10">
      <div className="grid gap-9 sm:gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <div>
          <Image src={logo} alt={site.name} sizes="140px" className="h-12 w-auto" />
          <p className="mt-3 max-w-md t-copy text-text-secondary">
            Guidance for the Odisha Civil Services (OCS) examination in Bhubaneswar, from Prelims
            through Mains and Interview, with offline, online and hybrid learning options.
          </p>
          {/* Add the academy's official profile URLs before launch; icons are visual placeholders until then. */}
          <div className="mt-5 flex items-center gap-4" role="group" aria-label="Social media icon placeholders">
            {socialProfiles.map(({ label, href, Icon }) => {
              const icon = <Icon aria-hidden className="size-[21px]" />;
              const className = "inline-flex size-9 items-center justify-center rounded-full text-accent-600";

              return href ? (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={className}
                >
                  {icon}
                </a>
              ) : (
                <span
                  key={label}
                  title={`${label} — add official profile URL before launch`}
                  role="img"
                  aria-label={label}
                  className={className}
                >
                  {icon}
                </span>
              );
            })}
          </div>
        </div>

        <div>
          <h2 className="mb-4 t-copy font-semibold text-text-primary">Contact</h2>
          <address className={`${contactClass} not-italic`}>
            <p>{site.address}</p>
            <p>
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:underline">
                {site.phone}
              </a>
            </p>
            <p>
              <a
                href={`tel:${site.phoneSecondary.replace(/\s/g, "")}`}
                className="hover:underline"
              >
                {site.phoneSecondary}
              </a>
            </p>
            <p>
              <a href={`mailto:${site.email}`} className="hover:underline">
                {site.email}
              </a>
            </p>
          </address>
        </div>
      </div>
      <p className="mt-10 border-t border-separator-border pt-6 t-copy text-text-secondary sm:mt-12">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </p>
    </footer>
  );
}
