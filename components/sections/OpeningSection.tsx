import Reveal from "@/components/Reveal";

export default function OpeningSection() {
  return (
    <section className="bg-se-bg py-24 md:py-32">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <Reveal>
          <p className="text-[0.65rem] font-body font-medium uppercase tracking-[0.22em] text-se-muted mb-7">
            Nellivarai · Kodaikanal · Western Ghats
          </p>
          <p className="font-display italic text-se-text text-[2.1rem] sm:text-[2.9rem] lg:text-[3.3rem] leading-[1.3] mb-9">
            Walk in, slow down,
            <br />
            and feel the earth.
          </p>
          <div className="w-12 h-px bg-se-accent mx-auto mb-9" />
        </Reveal>
        <Reveal delay={0.1}>
          <p className="font-body font-light text-se-muted text-[1.05rem] sm:text-[1.15rem] leading-[1.9] max-w-xl mx-auto">
            Shanti Earth is a small farm and forest in the hills of South India.
            Ten acres of abandoned farm land brought slowly back to life, where a
            handful of people live by a quieter rhythm, and a few guests come to
            share it for weeks or months at a time.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
