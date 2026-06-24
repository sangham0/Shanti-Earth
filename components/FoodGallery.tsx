"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLightbox } from "@/components/Lightbox";

export type GalleryItem = { src: string; alt: string; caption?: string };

/* A quiet, auto-advancing slideshow. Click a slide to enlarge it.
   Pauses on hover and when the tab is hidden; respects manual navigation. */
export default function FoodGallery({
  items,
  interval = 5200,
}: {
  items: GalleryItem[];
  interval?: number;
}) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const openLightbox = useLightbox();
  const n = items.length;

  const go = useCallback(
    (next: number) => setI((next + n) % n),
    [n]
  );

  useEffect(() => {
    if (paused || n <= 1) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setI((p) => (p + 1) % n);
    }, interval);
    return () => window.clearInterval(id);
  }, [paused, n, interval]);

  return (
    <div
      className="relative w-full overflow-hidden rounded-sm bg-se-bg-alt"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-[16/9]">
        {items.map((it, idx) => (
          <button
            key={it.src}
            type="button"
            aria-hidden={idx !== i}
            tabIndex={idx === i ? 0 : -1}
            onClick={() => openLightbox({ src: it.src, alt: it.alt })}
            className={`absolute inset-0 cursor-zoom-in transition-opacity duration-700 ease-out ${
              idx === i ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            <Image
              src={it.src}
              alt={it.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover"
            />
            {it.caption && (
              <>
                <span className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/65 to-transparent" />
                <span className="absolute bottom-4 left-5 right-16 text-left font-body text-[0.72rem] uppercase tracking-[0.16em] text-white/90">
                  {it.caption}
                </span>
              </>
            )}
          </button>
        ))}

        {/* Arrows */}
        {n > 1 && (
          <>
            <button
              type="button"
              onClick={() => {
                setPaused(true);
                go(i - 1);
              }}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/35 text-white flex items-center justify-center backdrop-blur-sm hover:bg-black/55 transition-colors"
            >
              <ChevronLeft size={20} strokeWidth={1.6} />
            </button>
            <button
              type="button"
              onClick={() => {
                setPaused(true);
                go(i + 1);
              }}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/35 text-white flex items-center justify-center backdrop-blur-sm hover:bg-black/55 transition-colors"
            >
              <ChevronRight size={20} strokeWidth={1.6} />
            </button>
          </>
        )}
      </div>

      {/* Dots */}
      {n > 1 && (
        <div className="absolute bottom-4 right-5 z-10 flex items-center gap-1.5">
          {items.map((it, idx) => (
            <button
              key={it.src}
              type="button"
              onClick={() => {
                setPaused(true);
                go(idx);
              }}
              aria-label={`Go to photo ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === i ? "w-5 bg-white" : "w-1.5 bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
