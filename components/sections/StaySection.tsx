import Image from "next/image";
import Reveal from "@/components/Reveal";
import { LightboxImage } from "@/components/Lightbox";

function Caption({ name, line }: { name: string; line: string }) {
  return (
    <div className="pointer-events-none absolute inset-0 flex flex-col justify-end p-5 bg-gradient-to-t from-se-dark/85 via-se-dark/15 to-transparent">
      <p className="font-display italic text-white text-xl leading-none mb-1">{name}</p>
      <p className="font-body font-light text-white/80 text-[0.8rem] leading-snug max-w-[24ch]">
        {line}
      </p>
    </div>
  );
}

export default function StaySection() {
  return (
    <section id="stay" className="bg-se-bg py-24 md:py-32 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-20">
        <Reveal>
          <div className="mb-12 max-w-2xl">
            <p className="text-[0.65rem] font-body font-medium uppercase tracking-[0.22em] text-se-muted mb-4">
              Where you'll stay
            </p>
            <h2 className="font-display font-semibold text-[2.4rem] sm:text-[3rem] leading-[1.08] text-se-text mb-5">
              Two houses, three cottages.
            </h2>
            <p className="font-body font-light text-se-muted text-[1.02rem] leading-[1.85]">
              Five places are open to guests, set apart across the slope so each
              keeps its own quiet and its own view. Hand-built, simple, and full
              of character: earth walls, salvaged wood, coloured glass, and
              windows that open straight onto the forest.
            </p>
          </div>
        </Reveal>

        {/* The two houses */}
        <Reveal delay={0.05}>
          <div className="grid sm:grid-cols-2 gap-3 mb-3">
            <div className="relative aspect-[4/3] rounded-sm overflow-hidden">
              <LightboxImage src="/images/stay-shanti-bedroom.jpg" alt="The warm wood-lined interior of Shanti Home" className="object-cover" />
              <Caption name="Shanti Home" line="Earth-walled, warm wood, and a kitchen of its own." />
            </div>
            <div className="relative aspect-[4/3] rounded-sm overflow-hidden">
              <LightboxImage src="/images/stay-sujata-detail.jpg" alt="Cob walls set with coloured glass inside Sujata Home" className="object-cover" />
              <Caption name="Sujata Home" line="A larger cob house, coloured glass, its own kitchen." />
            </div>
          </div>
        </Reveal>

        {/* The garden cottages + tents */}
        <Reveal delay={0.05}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="relative aspect-[3/4] md:aspect-auto md:row-span-1 md:h-full rounded-sm overflow-hidden">
              <LightboxImage src="/images/stay-cottage-balcony-view.jpg" alt="A cottage balcony opening into the green" className="object-cover" />
              <Caption name="Garden cottages" line="Three, each ensuite, opening to the valley." />
            </div>
            <div className="relative aspect-[3/4] md:aspect-auto rounded-sm overflow-hidden">
              <LightboxImage src="/images/stay-cottage-bed.jpg" alt="A simple, characterful cottage room" className="object-cover" />
            </div>
            <div className="relative aspect-[3/4] md:aspect-auto rounded-sm overflow-hidden">
              <LightboxImage src="/images/stay-cottage-exterior.jpg" alt="A garden cottage set into the slope" className="object-cover" />
            </div>
            <div className="relative aspect-[3/4] md:aspect-auto rounded-sm overflow-hidden">
              <LightboxImage src="/images/accommodation-tent-camping.jpg" alt="Thatched tents tucked into the hillside" className="object-cover" />
              <Caption name="Under canvas" line="A few thatched tents, open all year." />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="mt-7 font-body font-light text-se-muted text-[0.95rem] leading-[1.8] max-w-3xl">
            The two houses, Shanti and Sujata, each have a kitchen, and you are
            welcome to cook for yourselves. The three garden cottages have no
            kitchen inside, by design: meals are shared together, and there is a
            simple, optional camping kitchen a short walk away for anyone who
            wants to brew tea late or cook outside the usual hours.
          </p>
        </Reveal>

        {/* View banner */}
        <Reveal delay={0.1}>
          <div className="relative mt-12 h-72 md:h-96 rounded-sm overflow-hidden">
            <Image
              src="/images/stay-cottage-view.jpg"
              alt="A sea of cloud filling the valley below the cottages at dawn"
              fill
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-se-dark/65 to-transparent" />
            <div className="absolute inset-0 flex items-center px-8 md:px-14">
              <p className="font-display italic text-white text-2xl md:text-4xl leading-tight max-w-md drop-shadow-[0_1px_14px_rgba(0,0,0,0.4)]">
                Most mornings, this is the first thing you see.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
