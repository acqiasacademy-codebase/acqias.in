
import Image from "next/image";
import {
  FaArrowUp,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa6";

import logo from "@/assets/logo.png";
import rathYatraArtwork from "@/assets/footer-rath-yatra.webp";
import { site } from "@/lib/site";

const exploreLinks = [
  { label: "About", href: "#about" },
  { label: "Courses", href: "#courses" },
  { label: "Faculty", href: "#faculty" },
  { label: "Success stories", href: "#success-stories" },
  { label: "FAQ", href: "#faq" },
];

const socialProfiles = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/iasacq/",
    Icon: FaInstagram,
    color: "text-[#E4405F]",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/ACQ-IAS-111583741860835",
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
    href: "https://www.linkedin.com/in/acqias",
    Icon: FaLinkedinIn,
    color: "text-[#0A66C2]",
  },
].filter((profile) => profile.href);

const phoneNumbers = [site.phone, site.phoneSecondary].filter(Boolean);

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-600";

const textLink = `transition-colors duration-200 hover:text-accent-700 motion-reduce:transition-none ${focus}`;

const label =
  "text-xs font-semibold uppercase tracking-[0.14em] text-text-secondary";

export function Footer() {
  return (
    <footer
      aria-label={`${site.name} footer`}
      className="w-full overflow-hidden"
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
                width={585}
                height={188}
                sizes="(max-width: 640px) 170px, 210px"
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
                {socialProfiles.map(
                  ({ label: name, href, Icon, color }) => (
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
                  )
                )}
              </ul>
            )}
          </div>

          {/* Explore */}
          <nav
            aria-labelledby="footer-explore"
            className="lg:col-span-3"
          >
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

            <h2 className={label}>
              Contact us
            </h2>

            <address className="mt-5 not-italic">
              <dl className="space-y-4 text-sm leading-7">

                {/* Address */}
                <div className="grid grid-cols-[5.5rem_1fr] gap-4">
                  <dt className="text-text-secondary">
                    Address
                  </dt>

                  <dd className="text-text-primary">
                    {site.address}
                  </dd>
                </div>

                {/* Phone */}
                <div className="grid grid-cols-[5.5rem_1fr] gap-4">
                  <dt className="text-text-secondary">
                    Phone
                  </dt>

                  <dd className="flex flex-col text-text-primary">
                    {phoneNumbers.map((phone, index) => (
                      <a
                        key={`${phone}-${index}`}
                        href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                        className={`w-fit whitespace-nowrap tabular-nums ${textLink}`}
                      >
                        {phone}
                      </a>
                    ))}
                  </dd>
                </div>

                {/* Email */}
                <div className="grid grid-cols-[5.5rem_1fr] gap-4">
                  <dt className="text-text-secondary">
                    Email
                  </dt>

                  <dd className="min-w-0 break-words text-text-primary">
                    <a
                      href={`mailto:${site.email}`}
                      className={textLink}
                    >
                      {site.email}
                    </a>
                  </dd>
                </div>

              </dl>
            </address>
          </div>
        </div>

        {/* Legal bar */}
        <div className="flex flex-col gap-5 py-6 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-xs leading-5 text-text-secondary">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>

          <a
            href="#main"
            className={`inline-flex w-fit items-center gap-2 text-sm font-medium text-text-primary ${textLink}`}
          >
            Back to top

            <span className="inline-flex size-10 items-center justify-center rounded-full bg-background-inverted text-text-inverted">
              <FaArrowUp size={13} aria-hidden="true" />
            </span>
          </a>

        </div>
      </div>

      {/* Full-width Rath Yatra artwork */}
      <div className="relative isolate h-[clamp(210px,36vw,520px)] w-full overflow-hidden">

        <Image
          src={rathYatraArtwork}
          alt="Watercolour illustration of Jagannath Puri Rath Yatra, featuring the three decorated chariots, Jagannath Temple and devotees."
          fill
          sizes="100vw"
          placeholder="blur"
          className="select-none object-cover object-[50%_58%]"
          draggable={false}
        />

      </div>
    </footer>
  );
}