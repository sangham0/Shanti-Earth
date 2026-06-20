import Image from "next/image";
import Reveal from "@/components/Reveal";

function Caption({ name, line }: { name: string; line: string }) {
  return (
    <div className="absolute inset-0 flex flex-col justify-end p-5 bg-gradient-to-t from-se-dark/80 via-se-dark/10 to-transparent">
      <p className="font-display italic text-white text-xl leading-none mb-1">
        {name}
      </p>
      <p className="font-body font-light text-white/75 text-[0.8rem] leading-snug max-w-[22ch]">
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
          <div className="mb-14 max-w-2xl">
            <p className="text-[0.65rem] font-body font-medium uppercase tracking-[0.22em] text-se-muted mb-4">
              Where you'll stay
            </p>
            <h2 className="font-display font-semibold text-[2.4rem] sm:text-[3rem] leading-[1.08] text-se-text mb-5">
              Rooms that belong to the hillside.
            </h2>
            <p className="font-body font-light text-se-muted text-[1.02rem] leading-[1.85]">
              Hand-built, simple, and full of character. Earth walls, salvaged
              wood, coloured glass, and windows that open straight onto the
              forest and the valley.
            </p>
          </div>
        </Reveal>

        {/* Cottage mosaic */}
        <Reveal delay={0.05}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:h-[560px] md:grid-rows-2">
            <div className="relative aspect-[4/3] md:aspect-auto md:col-span-2 md:row-span-2 rounded-sm overflow-hidden">
              <Image
                src="/images/accommodation-sujata-room.jpg"
                alt="The interior of Sujata cottage, cob walls set with coloured bottle glass and wide windows onto the green"
                fill
                className="object-cover"
              />
              <Caption
                name="Sujata"
                line="A larger cob cottage with its own kitchen and walls set with coloured glass."
              />
            </div>

            <div className="relative aspect-[4/3] md:aspect-auto rounded-sm overflow-hidden">
              <Image
                src="/images/accommodation-shanthi-exterior.jpg"
                alt="The earth-walled exterior of Shanthi cottage with a covered veranda"
                fill
                className="object-cover"
              />
              <Caption
                name="Shanthi"
                line="Earth-walled, with a veranda and a kitchen of its own."
              />
            </div>

            <div className="relative aspect-[4/3] md:aspect-auto rounded-sm overflow-hidden">
              <Image
                src="/images/accommodation-sakshi-room.jpg"
                alt="The small whitewashed exterior of Sakshi cottage on the red-earth slope"
                fill
                className="object-cover"
              />
              <Caption
                name="Sakshi"
                line="A small ensuite cottage, good for one or two."
              />
            </div>

            <div className="relative aspect-[16/9] md:aspect-auto md:col-span-2 rounded-sm overflow-hidden">
              <Image
                src="/images/accommodation-tent-camping.jpg"
                alt="Thatched tents tucked into the green hillside with mountains behind"
                fill
                className="object-cover"
              />
              <Caption
                name="Under canvas"
                line="Thatched tents on the hillside for sleeping close to the land. Open year-round."
              />
            </div>
          </div>
        </Reveal>

        {/* View banner */}
        <Reveal delay={0.1}>
          <div className="relative mt-3 h-64 md:h-80 rounded-sm overflow-hidden">
            <Image
              src="/images/accommodation-shanthi-view.jpg"
              alt="The view from the property: farm terraces dropping into layered, misty mountains"
              fill
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-se-dark/60 to-transparent" />
            <div className="absolute inset-0 flex items-center px-8 md:px-14">
              <p className="font-display italic text-white text-2xl md:text-4xl leading-tight max-w-md">
                Most mornings, this is the first thing you see.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
