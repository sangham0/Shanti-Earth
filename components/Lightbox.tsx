"use client";

import Image from "next/image";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { CSSProperties, ReactNode } from "react";
import { X } from "lucide-react";

/* A single shared full-screen lightbox for the whole page.
   Wrap the page in <LightboxProvider> and use <LightboxImage> (or the
   useLightbox() hook) anywhere beneath it to make an image click-to-enlarge. */

type LightboxItem = { src: string; alt: string };

const LightboxContext = createContext<(item: LightboxItem) => void>(() => {});

export function useLightbox() {
  return useContext(LightboxContext);
}

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [item, setItem] = useState<LightboxItem | null>(null);
  const open = useCallback((i: LightboxItem) => setItem(i), []);
  const close = useCallback(() => setItem(null), []);

  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [item, close]);

  return (
    <LightboxContext.Provider value={open}>
      {children}
      {item && (
        <div
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label={item.alt || "Enlarged image"}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/92 backdrop-blur-sm p-4 sm:p-8 cursor-zoom-out lb-fade"
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute top-5 right-5 z-10 w-11 h-11 rounded-full border border-white/25 text-white/80 flex items-center justify-center hover:bg-white/10 hover:text-white transition-colors"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.src}
            alt={item.alt}
            onClick={(e) => e.stopPropagation()}
            className="max-w-[94vw] max-h-[90vh] w-auto h-auto object-contain rounded-sm shadow-2xl cursor-default lb-rise"
          />
        </div>
      )}
    </LightboxContext.Provider>
  );
}

type LightboxImageProps = {
  src: string;
  alt: string;
  /** A higher-resolution source to show when enlarged; defaults to src. */
  zoomSrc?: string;
  className?: string;
  style?: CSSProperties;
  sizes?: string;
  priority?: boolean;
  /** Hide the small hover "enlarge" affordance (e.g. for tiny tiles). */
  hint?: boolean;
};

/* Drop-in replacement for a `fill` <Image> that lives inside a
   `relative overflow-hidden` container. Adds a click-to-enlarge overlay. */
export function LightboxImage({
  src,
  alt,
  zoomSrc,
  className,
  style,
  sizes,
  priority,
  hint = true,
}: LightboxImageProps) {
  const open = useLightbox();
  return (
    <>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={className}
        style={style}
      />
      <button
        type="button"
        onClick={() => open({ src: zoomSrc || src, alt })}
        aria-label={`Enlarge image: ${alt}`}
        className="group absolute inset-0 z-10 cursor-zoom-in focus:outline-none"
      >
        {hint && (
          <span className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-black/45 px-2.5 py-1 text-[0.6rem] uppercase tracking-[0.14em] text-white/90 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
            </svg>
            Enlarge
          </span>
        )}
      </button>
    </>
  );
}
