import Image from "next/image";
import { Download } from "lucide-react";
import Reveal from "@/components/Reveal";

/* A full-bleed invitation to download the printed brochure as a PDF,
   framed to echo the brochure's own cover. */
export default function BrochureBand() {
  return (
    <section className="relative w-full overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/hero-sunrise-through-windows.jpg"
          alt=""
          fill
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1B1F]/78 via-[#1A1B1F]/68 to-[#1A1B1F]/82" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-6 md:px-12 py-24 md:py-32">
        <div className="border border-white/25 rounded-sm px-7 sm:px-12 py-14 md:py-16 text-center">
          <Reveal>
            <p className="text-[0.62rem] font-body font-medium uppercase tracking-[0.26em] text-white/70 mb-6">
              Take the whole story with you
            </p>
            <h2 className="font-display italic font-semibold text-[2.3rem] sm:text-[3rem] leading-[1.08] text-white mb-6 drop-shadow-[0_2px_18px_rgba(0,0,0,0.4)]">
              A small book about
              <br />a small place.
            </h2>
            <p className="font-body font-light text-white/82 text-[1.02rem] leading-[1.8] mb-9 max-w-md mx-auto">
              Forty-odd pages on the land, the days, the people, and how to come
              and stay. Yours to keep, to read slowly, and to share with whoever
              you might bring.
            </p>
            <a
              href="/brochure"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 font-body font-medium text-[0.9rem] tracking-wide px-8 py-3.5 rounded-full bg-se-light text-se-dark hover:bg-white transition-all duration-300"
            >
              <Download size={17} strokeWidth={1.9} className="text-se-accent" />
              Download the brochure
              <span className="text-se-muted text-[0.8rem]">PDF</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
