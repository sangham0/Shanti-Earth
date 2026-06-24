import Image from "next/image";
import Reveal from "@/components/Reveal";

export default function EcosystemSection() {
  return (
    <section className="bg-se-bg py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid lg:grid-cols-[1fr_0.9fr] gap-12 lg:gap-16 items-center">
          <Reveal>
            <div className="relative aspect-[4/3] rounded-sm overflow-hidden">
              <Image
                src="/images/wild-gaur.jpg"
                alt="An Indian gaur, the great wild ox of these hills, at the edge of the forest"
                fill
                className="object-cover"
                style={{ objectPosition: "44% 60%" }}
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/55 to-transparent" />
              <p className="absolute bottom-4 left-5 right-5 font-body text-[0.66rem] uppercase tracking-[0.14em] text-white/90">
                The Indian gaur, the great wild ox of these hills
              </p>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="text-[0.65rem] font-body font-medium uppercase tracking-[0.22em] text-se-muted mb-5">
                The forest was here first
              </p>
              <h2 className="font-display font-semibold text-[2.4rem] sm:text-[3.1rem] leading-[1.06] text-se-text mb-8">
                We are <em>guests here.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="space-y-5 font-body font-light text-se-muted text-[1.02rem] leading-[1.85]">
                <p>
                  Now and then a gaur moves through the trees at the edge of the
                  land: the great wild ox of these mountains, and among the
                  largest wild cattle anywhere on Earth. Dark, unhurried, and
                  entirely unbothered by us, it has a way of rearranging your
                  sense of who the hillside really belongs to.
                </p>
                <p>
                  These animals matter here, not least to the Adivasi peoples who
                  have lived in these forests far longer than any of us and revere
                  the bison as a deity. We keep our distance, keep the nights
                  quiet, and count it a good day when one passes through.
                </p>
                <p className="font-display italic text-se-text text-[1.4rem] leading-[1.4] pt-2">
                  This is their forest. We are the visitors.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
