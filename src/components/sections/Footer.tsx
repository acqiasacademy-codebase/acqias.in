
import Image from "next/image";
import {
  FaArrowUp,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa6";

import logo from "@/assets/logo.webp";
import { site } from "@/lib/site";

const exploreLinks = [
  { label: "About", href: "#about" },
  { label: "Courses", href: "#courses" },
  { label: "Faculty", href: "#faculty" },
  { label: "Success stories", href: "#stories" },
  { label: "FAQ", href: "#faq" },
];

const socialProfiles = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/acqiasacademy/",
    Icon: FaInstagram,
    color: "text-[#E4405F]",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/people/Acq-ias-academy/61593736779134/",
    Icon: FaFacebookF,
    color: "text-[#1877F2]",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@acqiasacademy",
    Icon: FaYoutube,
    color: "text-[#FF0000]",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/",
    Icon: FaLinkedinIn,
    color: "text-[#0A66C2]",
  },
];


const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-600";

const textLink = `transition-colors duration-200 hover:text-accent-700 motion-reduce:transition-none ${focus}`;

const label =
  "text-xs font-semibold uppercase tracking-[0.14em] text-text-secondary";

export function Footer() {
  return (
    <footer
      aria-label={`${site.name} footer`}
      className="w-full overflow-hidden bg-[#f5f5f2]"
    >
      <div className="container-content">
        {/* Main footer */}
        <div className="grid grid-cols-1 gap-x-10 gap-y-12 py-12 sm:grid-cols-2 md:py-16 lg:grid-cols-12">
          {/* Brand */}
          <div className="flex min-w-0 flex-col items-start sm:col-span-2 lg:col-span-5">
            <a
              href="#main"
              aria-label={`${site.name} - Back to top`}
              className={`inline-flex rounded-sm ${focus}`}
            >
              <Image
                src={logo}
                alt={site.name}
                width={600}
                height={194}
                sizes="(min-width: 1312px) 210px, (min-width: 1032px) 16vw, 165px"
                className="h-auto w-[clamp(165px,16vw,210px)]"
              />
            </a>

            <p className="mt-5 max-w-[46ch] text-sm leading-7 text-text-secondary">
              Guidance for the Odisha Civil Services (OCS) examination in
              Bhubaneswar, from Prelims through Mains and Interview, with
              offline, online and hybrid learning options.
            </p>


            {/* Social media */}
            {socialProfiles.length > 0 && (
              <ul
                className="mt-6 flex items-center gap-3"
                aria-label={`${site.name} social media profiles`}
              >
                {socialProfiles.map(({ label: name, href, Icon, color }) => (
                  <li key={name}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={name}
                      className={`inline-flex size-10 items-center justify-center rounded-full bg-white ${color} ${focus}`}
                    >
                      <Icon size={17} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Explore */}
          <nav aria-labelledby="footer-explore" className="lg:col-span-3">
            <h2 id="footer-explore" className={label}>
              Explore
            </h2>

            <ul className="mt-5 space-y-3">
              {exploreLinks.map(({ label: text, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className={`group inline-flex items-center gap-2 text-sm font-medium text-text-primary ${textLink}`}
                  >
                    {text}
                    <FaArrowUp
                      size={10}
                      aria-hidden="true"
                      className="rotate-45 text-text-secondary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="lg:col-span-4">
            <h2 className={label}>Contact us</h2>

            <address className="mt-5 not-italic">
              <dl className="space-y-4 text-sm leading-7">
                {/* Address */}
                <div className="grid grid-cols-[5.5rem_1fr] gap-4">
                  <dt className="text-text-secondary">Address</dt>
                  <dd className="text-text-primary">{site.address}</dd>
                </div>

                {/* Phone */}
                <div className="grid grid-cols-[5.5rem_1fr] gap-4">
                  <dt className="text-text-secondary">Phone</dt>
                  <dd className="flex flex-col gap-2 text-text-primary">
                    <a
                      href={`tel:${site.phone.replace(/[^\d+]/g, "")}`}
                      aria-label={`Call ${site.phone}`}
                      className={`w-fit whitespace-nowrap tabular-nums ${textLink}`}
                    >
                      {site.phone}
                    </a>

                    <a
                      href={`tel:${site.phone2.replace(/[^\d+]/g, "")}`}
                      aria-label={`Call ${site.phone2}`}
                      className={`w-fit whitespace-nowrap tabular-nums ${textLink}`}
                    >
                      {site.phone2}
                    </a>
                  </dd>
                </div>

                {/* Email */}
                <div className="grid grid-cols-[5.5rem_1fr] gap-4">
                  <dt className="text-text-secondary">Email</dt>
                  <dd className="min-w-0 break-words text-text-primary">
                    <a href={`mailto:${site.email}`} className={textLink}>
                      {site.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </address>
          </div>
        </div>

        {/* Legal bar */}
        <div className="grid grid-cols-1 justify-items-center gap-5 py-6 sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:justify-items-stretch">
          {/* Copyright */}
          <p className="text-center text-xs leading-5 text-text-secondary sm:justify-self-start">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>

          {/* Developer credit */}
          <p className="text-center text-xs leading-5 text-text-secondary">
            Designed & maintained by{" "}
            <a
              href="https://uritechnologies.com"
              target="_blank"
              rel="noopener noreferrer"
              className={`font-semibold text-text-primary transition-colors duration-200 hover:text-accent-700 motion-reduce:transition-none ${focus}`}
            >
              URI Technologies Pvt. Ltd.
            </a>
          </p>

          {/* Back to top */}
          <a
            href="#main"
            className={`inline-flex w-fit items-center gap-2 text-sm font-medium text-text-primary ${textLink} sm:justify-self-end`}
          >
            Back to top

            <span className="inline-flex size-10 items-center justify-center rounded-full bg-text-primary text-text-white">
              <FaArrowUp size={13} aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}