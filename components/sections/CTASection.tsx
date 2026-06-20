import Image from "next/image";
import Reveal from "@/components/Reveal";

export default function CTASection() {
  return (
    <section
      id="enquire"
      className="relative overflow-hidden min-h-[80vh] flex items-center scroll-mt-20"
    >
      <div className="absolute inset-0">
        <Image
          src="/images/hero-golden-hour-mountains.jpg"
          alt="Layered mountain silhouettes fading into gold and mist at the end of the day"
          fill
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1B1F]/45 via-[#1A1B1F]/40 to-[#1A1B1F]/65" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-6 md:px-12 py-28 text-center">
        <Reveal>
          <p className="text-[0.65rem] font-body font-medium uppercase tracking-[0.22em] text-white/70 mb-7">
            To begin
          </p>
          <h2 className="font-display font-bold italic text-[2.6rem] sm:text-[3.6rem] lg:text-[4.4rem] leading-[1.08] text-white mb-9">
            Come, find out
            <br />
            if it is for you.
          </h2>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="font-body font-light text-white/80 text-lg leading-[1.8] mb-11 max-w-xl mx-auto">
            There is no automated booking funnel here. Write to us with who you
            are, when you might come, and what you are looking for. Someone will
            reply personally.
          </p>

          <a
            href="mailto:bookings@shanti.earth"
            className="inline-flex items-center gap-2.5 font-body font-medium text-[0.95rem] tracking-wide text-se-dark bg-se-light hover:bg-white px-9 py-4 rounded-full transition-colors duration-300"
          >
            Write to us
            <span className="text-se-accent">→</span>
            <span className="text-se-text/60">bookings@shanti.earth</span>
          </a>

          <p className="mt-8 font-body text-white/45 text-sm">
            We do our best to reply within a few days.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
