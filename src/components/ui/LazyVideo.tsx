"use client";
import Image from "next/image";
import { RiPlayFill } from "@remixicon/react";
import { useState } from "react";

/** Facade: only a lazy thumbnail until the user presses play; the player iframe loads then. */
export function LazyVideo({ youtubeId, title }: { youtubeId: string; title: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative aspect-video overflow-hidden rounded-xl bg-text-primary">
      {playing ? (
        <iframe className="absolute inset-0 size-full" title={title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`} />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`} className="group absolute inset-0 cursor-pointer">
          <Image src={`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover" />
          <span className="absolute inset-0 m-auto grid size-14 place-items-center rounded-full bg-background-primary-default text-text-primary transition group-hover:scale-110 motion-reduce:transition-none">
            <RiPlayFill aria-hidden className="size-6" />
          </span>
        </button>
      )}
    </div>
  );
}
