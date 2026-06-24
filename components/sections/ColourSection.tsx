import Reveal from "@/components/Reveal";
import { LightboxImage } from "@/components/Lightbox";

const tiles = [
  { src: "/images/flora-passionflower.jpg", cap: "Passion-flower", big: true },
  { src: "/images/food-turmeric.jpg", cap: "Fresh turmeric" },
  { src: "/images/food-strawberry.jpg", cap: "Hill strawberries" },
  { src: "/images/flora-blossom.jpg", cap: "Wild blossom" },
  { src: "/images/food-veggies.jpg", cap: "Straight from the pot" },
  { src: "/images/flora-red.jpg", cap: "Hill flowers" },
];

export default function ColourSection() {
  return (
    <section className="bg-se-bg-alt py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-20">
        <Reveal>
          <div className="max-w-2xl mb-12">
            <p className="text-[0.65rem] font-body font-medium uppercase tracking-[0.22em] text-se-muted mb-4">
              Colour, everywhere you look
            </p>
            <h2 className="font-display font-semibold text-[2.3rem] sm:text-[2.9rem] leading-[1.1] text-se-text mb-5">
              A green hillside is <em>never only green.</em>
            </h2>
            <p className="font-body font-light text-se-muted text-[1.02rem] leading-[1.85]">
              Look closer and the place keeps showing its hand: passion-flowers
              and wild blossom, turmeric and ginger pulled orange from the soil,
              strawberries in their short season, chillies and greens for the
              pot. A corner of the world that has never been shy about colour.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[150px] md:auto-rows-[210px]">
            {tiles.map((t) => (
              <div
                key={t.src}
                className={`relative rounded-sm overflow-hidden ${
                  t.big ? "col-span-2 row-span-2" : ""
                }`}
              >
                <LightboxImage src={t.src} alt={t.cap} className="object-cover" hint={false} />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/45 to-transparent" />
                <p className="pointer-events-none absolute bottom-3 left-4 font-body text-[0.62rem] uppercase tracking-[0.14em] text-white/90">
                  {t.cap}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
