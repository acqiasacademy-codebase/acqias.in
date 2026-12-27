import Image from "next/image";
import logo from "@/assets/logo.png";
import { ButtonLink } from "@/components/base/buttons/button";
import { site } from "@/lib/site";

/** Minimal landing-page header: brand mark plus one clear admission action. */
export function Navbar() {
  return (
    <header className="sticky top-0 z-50 h-[72px] bg-background-full sm:h-[76px]">
      <nav
        aria-label="Primary"
        className="container-content flex h-full items-center justify-between gap-4"
      >
        <a href="#main" className="flex min-w-0 items-center" aria-label={`${site.name} home`}>
          <Image
            src={logo}
            alt={site.name}
            priority
            sizes="(max-width: 639px) 124px, 140px"
            className="h-9 w-auto sm:h-10 md:h-11"
          />
        </a>
        <ButtonLink
          href="#counselling"
          size="medium"
          className="h-10 shrink-0 px-4 py-2 text-sm sm:h-11 sm:px-5 sm:py-2.5"
        >
          Contact admissions
        </ButtonLink>
      </nav>
    </header>
  );
}
