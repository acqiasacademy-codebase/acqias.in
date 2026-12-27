
import Image from "next/image";
import {
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa6";

import logo from "@/assets/logo.png";
import rathYatraArtwork from "@/assets/footer-rath-yatra.webp";
import { site } from "@/lib/site";

// Replace these empty URLs with official social profile links.
const socialProfiles = [
  {
    label: "Instagram",
    href: "",
    Icon: FaInstagram,
    color: "#E4405F",
  },
  {
    label: "Facebook",
    href: "",
    Icon: FaFacebookF,
    color: "#0866FF",
  },
  {
    label: "YouTube",
    href: "",
    Icon: FaYoutube,
    color: "#FF0000",
  },
  {
    label: "LinkedIn",
    href: "",
    Icon: FaLinkedinIn,
    color: "#0A66C2",
  },
];

// Replace this dummy number before production.
const additionalContactNumber = "+91 98765 43210";

const contactNumbers = [
  site.phone,
  additionalContactNumber,
];

export function Footer() {
  return (
    <footer
      aria-label="ACQ IAS Academy footer"
      className="w-full overflow-hidden bg-transparent"
    >
      {/* Main Footer Content */}
      <div className="mx-auto w-full max-w-[1600px] px-[clamp(20px,6vw,96px)] pt-[clamp(40px,5vw,72px)]">

        {/* Row 1: Brand + Contact */}
        <div className="grid grid-cols-1 gap-9 md:grid-cols-[minmax(0,1fr)_minmax(240px,0.65fr)] md:items-start md:gap-12 lg:gap-20">

          {/* Brand Information */}
          <div className="flex min-w-0 flex-col items-start">

            <a
              href="#main"
              aria-label={`${site.name} - Back to top`}
              className="inline-flex rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-600"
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

            <p className="mt-4 max-w-[460px] text-[14px] leading-[1.75] text-[#46515d]">
              Guidance for the Odisha Civil Services (OCS) examination
              in Bhubaneswar, from Prelims through Mains and Interview,
              with offline, online and hybrid learning options.
            </p>
          </div>

          {/* Contact Information */}
          <div className="flex flex-col items-start md:items-end">

            <div className="w-full max-w-[340px]">

              <h2 className="mb-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-accent-700">
                Contact Us
              </h2>

              <address className="space-y-3 text-[14px] not-italic leading-[1.7] text-[#384554]">

                <p>{site.address}</p>

                {contactNumbers.map((phone, index) => (
                  <p key={`${phone}-${index}`}>
                    <a
                      href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                      aria-label={`Call contact number ${index + 1}`}
                      className="transition-colors duration-200 hover:text-accent-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-600 motion-reduce:transition-none"
                    >
                      {phone}
                    </a>
                  </p>
                ))}

                <p className="break-words">
                  <a
                    href={`mailto:${site.email}`}
                    className="transition-colors duration-200 hover:text-accent-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-600 motion-reduce:transition-none"
                  >
                    {site.email}
                  </a>
                </p>

              </address>
            </div>
          </div>
        </div>

        {/* Row 2: Social Icons + Copyright */}
        <div className="mt-10 flex flex-col gap-5 pt-6 pb-7 sm:flex-row sm:items-center sm:justify-between md:mt-12">

          {/* Social Media */}
          <div
            className="flex items-center gap-3"
            role="group"
            aria-label="ACQ IAS social media profiles"
          >
            {socialProfiles.map(
              ({ label, href, Icon, color }) => {

                const icon = (
                  <Icon
                    size={20}
                    color={color}
                    aria-hidden="true"
                  />
                );

                const className = [
                  "inline-flex size-11 items-center justify-center",
                  "rounded-xl border border-[#e1e5e9]",
                  "bg-white",
                  "transition-colors duration-200",
                  "hover:border-[#cbd5e1]",
                  "hover:bg-[#f8fafc]",
                  "focus-visible:outline-2",
                  "focus-visible:outline-offset-3",
                  "focus-visible:outline-accent-600",
                  "motion-reduce:transition-none",
                ].join(" ");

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
                    title={`${label} - Add official profile URL before launch`}
                    role="img"
                    aria-label={`${label} profile link to be added`}
                    className={`${className} cursor-default`}
                  >
                    {icon}
                  </span>
                );
              }
            )}
          </div>

          {/* Copyright */}
          <p className="text-[12px] leading-5 text-[#66717d]">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>

        </div>
      </div>

      {/* Full-Width Rath Yatra Artwork */}
      <div className="relative isolate h-[clamp(210px,36vw,520px)] w-full overflow-hidden">

        <Image
          src={rathYatraArtwork}
          alt="Watercolour illustration of Jagannath Puri Rath Yatra, featuring the three decorated chariots, Jagannath Temple and devotees."
          fill
          sizes="100vw"
          className="select-none object-cover object-[50%_58%]"
          draggable={false}
          priority={false}
        />

      </div>
    </footer>
  );
}