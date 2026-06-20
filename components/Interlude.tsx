import Image from "next/image";
import Reveal from "@/components/Reveal";

/* A full-bleed image that breathes rather than explains: one line, room around it. */
export default function Interlude({
  image,
  quote,
  eyebrow,
  objectPosition = "center",
  align = "left",
}: {
  image: string;
  quote: string;
  eyebrow?: string;
  objectPosition?: string;
  align?: "left" | "center";
}) {
  return (
    <section className="relative w-full overflow-hidden h-[78vh] min-h-[460px]">
      <Image src={image} alt="" fill className="object-cover" style={{ objectPosition }} />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1A1B1F]/80 via-[#1A1B1F]/15 to-[#1A1B1F]/25" />
      <div
        className={`absolute inset-0 flex items-end md:items-center ${
          align === "center" ? "justify-center text-center" : ""
        }`}
      >
        <div
          className={`px-6 md:px-14 lg:px-20 pb-14 md:pb-0 ${
            align === "center" ? "max-w-2xl" : "max-w-3xl"
          }`}
        >
          <Reveal>
            {eyebrow && (
              <p className="text-[0.65rem] font-body font-medium uppercase tracking-[0.22em] text-white/65 mb-5">
                {eyebrow}
              </p>
            )}
            <p className="font-display italic text-white text-[1.9rem] sm:text-[2.4rem] lg:text-[3rem] leading-[1.32] drop-shadow-[0_1px_18px_rgba(0,0,0,0.45)]">
              {quote}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
