import Image from "next/image";
import type { ReactNode } from "react";
import Reveal from "@/components/Reveal";

/* The single enquiry call to action, in two weights:
   - "inline": a quiet band between sections, so a reader who has seen enough can act
   - "band":   a full-bleed image moment at a major transition */

function EnquireButton({ dark = false, label = "Enquire about a stay" }: { dark?: boolean; label?: string }) {
  return (
    <a
      href="#enquire"
      className={`inline-flex items-center gap-2.5 font-body font-medium text-[0.9rem] tracking-wide px-8 py-3.5 rounded-full transition-all duration-300 ${
        dark
          ? "bg-se-light text-se-dark hover:bg-white"
          : "bg-se-accent text-white hover:bg-se-accent-hover"
      }`}
    >
      {label}
      <span className={dark ? "text-se-accent" : "text-white/80"}>→</span>
    </a>
  );
}

type Props = {
  variant?: "inline" | "band";
  image?: string;
  eyebrow?: string;
  title: ReactNode;
  body?: string;
  label?: string;
};

export default function EnquireCTA({
  variant = "inline",
  image,
  eyebrow,
  title,
  body,
  label,
}: Props) {
  if (variant === "band") {
    return (
      <section className="relative w-full overflow-hidden">
        <div className="absolute inset-0">
          <Image src={image!} alt="" fill className="object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1A1B1F]/55 via-[#1A1B1F]/45 to-[#1A1B1F]/65" />
        </div>
        <div className="relative z-10 max-w-2xl mx-auto px-6 md:px-12 py-24 md:py-32 text-center">
          <Reveal>
            {eyebrow && (
              <p className="text-[0.65rem] font-body font-medium uppercase tracking-[0.22em] text-white/70 mb-6">
                {eyebrow}
              </p>
            )}
            <h2 className="font-display italic font-semibold text-[2.3rem] sm:text-[3rem] lg:text-[3.6rem] leading-[1.1] text-white mb-7">
              {title}
            </h2>
            {body && (
              <p className="font-body font-light text-white/80 text-lg leading-[1.8] mb-9 max-w-xl mx-auto">
                {body}
              </p>
            )}
            <EnquireButton dark label={label} />
          </Reveal>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-se-bg-alt/50 border-y border-se-border/70">
      <div className="max-w-4xl mx-auto px-6 md:px-12 py-14 md:py-16 text-center">
        <Reveal>
          <h2 className="font-display italic text-se-text text-[1.7rem] sm:text-[2.2rem] leading-[1.2] mb-4">
            {title}
          </h2>
          {body && (
            <p className="font-body font-light text-se-muted text-[1.02rem] leading-[1.8] mb-7 max-w-xl mx-auto">
              {body}
            </p>
          )}
          <EnquireButton label={label} />
        </Reveal>
      </div>
    </section>
  );
}
