import Image from "next/image";
import Reveal from "@/components/Reveal";

export default function HealingSection() {
  return (
    <section className="relative bg-se-dark text-se-light py-28 md:py-40 overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/land-rainbow.jpg"
          alt=""
          fill
          className="object-cover object-center"
          aria-hidden
        />
        <div className="absolute inset-0 bg-se-dark/65" />
        <div
          className="absolute inset-0"
          style={{ background: "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(18,18,22,0.45), transparent 82%)" }}
        />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 lg:px-20 text-center">
        <Reveal>
          <p className="text-[0.65rem] font-body font-medium uppercase tracking-[0.22em] text-se-accent mb-6">
            Optional and gentle
          </p>
          <h2 className="font-display font-semibold text-[2.4rem] sm:text-[3.2rem] leading-[1.12] text-se-light mb-10">
            For those who are healing.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="space-y-6 font-body font-light text-white/75 text-[1.05rem] leading-[1.9]">
            <p>
              Many people who come here are not simply taking a break. They may
              be tired from years of pressure. They may be grieving, or changing
              direction, or recovering from burnout. They may be ending one
              chapter and beginning another, or just trying to remember what it
              feels like to be a body in a world that is alive.
            </p>
            <p className="text-white/90">
              Shanti Earth does not promise healing. It offers conditions that
              can support it: rhythm, quiet, practice, clean food, mountain air,
              movement, honest company, and a great deal of nature.
            </p>
            <p>
              For those who are curious, Vinay also offers optional Brown's gas
              sessions. Some guests find these supportive for vitality and
              recovery. They are offered gently, charged separately, and without
              medical claims.
            </p>
            <p className="font-display italic text-white/60 text-lg pt-2">
              Ask if you would like to know more.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
