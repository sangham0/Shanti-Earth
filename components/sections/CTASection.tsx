import Image from "next/image";
import Reveal from "@/components/Reveal";
import EnquireForm from "@/components/EnquireForm";

export default function CTASection() {
  return (
    <section id="enquire" className="relative overflow-hidden scroll-mt-20">
      <div className="absolute inset-0">
        <Image
          src="/images/mood-sunset.jpg"
          alt="The sun setting in gold over the layered hills"
          fill
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1B1F]/70 via-[#1A1B1F]/65 to-[#1A1B1F]/80" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-6 md:px-12 py-24 md:py-32 text-center">
        <Reveal>
          <p className="text-[0.65rem] font-body font-medium uppercase tracking-[0.22em] text-white/70 mb-6">
            To begin
          </p>
          <h2 className="font-display font-bold italic text-[2.6rem] sm:text-[3.6rem] lg:text-[4.2rem] leading-[1.08] text-white mb-7 drop-shadow-[0_2px_18px_rgba(0,0,0,0.4)]">
            Come, stay a while.
          </h2>
          <p className="font-body font-light text-white/85 text-lg leading-[1.8] mb-10 max-w-xl mx-auto">
            There is no automated booking funnel here. Tell us who you are, when
            you might come, and what draws you. Someone will reply personally.
          </p>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="bg-se-bg/95 backdrop-blur-sm rounded-xl p-7 sm:p-9 text-left shadow-2xl">
            <EnquireForm />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-8 font-body text-white/70 text-sm">
            Or simply write to{" "}
            <a href="mailto:shantifarmsandcamping@gmail.com" className="text-white underline underline-offset-4 decoration-se-accent hover:text-se-accent transition-colors">
              shantifarmsandcamping@gmail.com
            </a>
            {" "}or message us on{" "}
            <a href="https://wa.me/918903109993" target="_blank" rel="noopener noreferrer" className="text-white underline underline-offset-4 decoration-se-accent hover:text-se-accent transition-colors">
              WhatsApp
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
