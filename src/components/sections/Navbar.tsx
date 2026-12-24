"use client";
import Image from "next/image";
import logo from "@/assets/logo.png";
import { RiCloseLine } from "@remixicon/react";
import { useEffect, useState } from "react";
import { Button, ButtonLink } from "@/components/base/buttons/button";
import { site } from "@/lib/site";

const links = [["About", "#about"], ["Courses", "#courses"], ["Faculty", "#faculty"], ["Success stories", "#stories"], ["FAQ", "#faq"]] as const;
const Dot = ({ className }: { className?: string }) => <span className={className}><span className="m-auto block size-2 rounded-full bg-accent-500" /></span>;

export function Navbar() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);
  return (
    <header className="sticky top-0 z-50 h-[72px] border-b border-separator-border bg-background-full">
      <nav aria-label="Main" className="container-content flex h-full items-center justify-between">
        <a href="#main" className="flex items-center" aria-label={`${site.name} home`}>
          <Image src={logo} alt={site.name} priority sizes="120px" className="h-9 w-auto md:h-10" />
        </a>
        <div className="flex items-center gap-2">
          <ButtonLink href="#counselling" className="hidden md:inline-flex">Book Free Counselling</ButtonLink>
          <Button variant="secondary" aria-expanded={open} aria-controls="site-menu" leadingIcon={open ? RiCloseLine : Dot} onClick={() => setOpen(!open)}>
            {open ? "Close" : "Menu"}
          </Button>
        </div>
      </nav>
      <div id="site-menu" className={`fixed inset-x-0 top-[72px] bottom-0 overflow-y-auto bg-background-full pb-10 transition duration-300 motion-reduce:transition-none ${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"}`}>
        <ul className="container-content">
          {links.map(([l, h]) => (
            <li key={h} className="border-b border-separator-border">
              <a href={h} onClick={() => setOpen(false)} className="flex min-h-16 items-center t-section text-text-primary hover:text-accent-600 md:min-h-24">{l}</a>
            </li>
          ))}
        </ul>
        <div className="container-content mt-8 md:hidden">
          <ButtonLink href="#counselling" onClick={() => setOpen(false)} className="w-full">Book Free Counselling</ButtonLink>
        </div>
      </div>
    </header>
  );
}
