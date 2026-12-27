"use client";
import { RiArrowLeftLine, RiArrowRightLine } from "@remixicon/react";
import Image from "next/image";
import { useState } from "react";
import { SectionHeader } from "@/components/ui";
import { Button } from "@/components/base/buttons/button";
import type { Faculty as F } from "@/types";

export function Faculty({ faculty }: { faculty: F[] }) {
  const [a, setA] = useState(0);
  const n = faculty.length;
  const go = (d: number) => setA((a + d + n) % n);
  const order = [-2, -1, 0, 1].map((o) => (a + o + n * 2) % n);
  const cur = faculty[a]!;
  return (
    <section id="faculty" aria-labelledby="faculty-title" className="container-content section-y">
      <SectionHeader titleId="faculty-title" eyebrow="Faculty" title="Meet the faculty" intro="Experienced subject experts and mentors, guided by senior administrators and academicians." action={<div className="flex gap-2">
          <Button variant="secondary" iconOnly leadingIcon={RiArrowLeftLine} aria-label="Previous faculty member" onClick={() => go(-1)} />
          <Button iconOnly leadingIcon={RiArrowRightLine} aria-label="Next faculty member" onClick={() => go(1)} />
        </div>} />
      <div className="relative mt-6 md:mt-0">
        <div aria-live="polite" className="max-w-md md:absolute md:left-0 md:top-12">
          <h3 className="t-card-title text-text-primary">{cur.name}</h3>
          <p className="mt-2 t-copy font-semibold text-accent-600">{cur.role}</p>
          <p className="mt-3 t-copy text-text-secondary">{cur.bio}</p>
        </div>
        <div className="mt-8 flex items-end gap-3 md:mt-0 md:gap-6">
          {order.map((i, pos) => {
            const f = faculty[i]!;
            const active = pos === 2;
            return (
              <button key={f.id} type="button" onClick={() => setA(i)} aria-label={`Show ${f.name}`} aria-current={active}
                className={`relative overflow-hidden rounded-media bg-background-secondary-default outline-none transition-[flex,opacity] duration-300 focus-ring motion-reduce:transition-none ${active ? "shadow-float outline outline-1 -outline-offset-1 outline-black/10 aspect-[0.64] flex-[1.64] md:aspect-[0.8]" : "aspect-[0.73] flex-1 opacity-55 hover:opacity-80 md:aspect-[0.95]"}`}>
                <Image src={f.photoUrl} alt="" fill sizes="(min-width:768px) 33vw, 40vw" className="object-cover" />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
