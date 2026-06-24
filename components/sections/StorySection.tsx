import Image from "next/image";
import Reveal from "@/components/Reveal";

const stats = [
  ["10", "acres revived"],
  ["~10", "years of work"],
  ["5", "cottages & cabins"],
  ["15", "guests at most"],
  ["3", "meals a day"],
  ["365", "days growing in abundance"],
];

export default function StorySection() {
  return (
    <section className="bg-se-bg-alt py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <Reveal>
            <div className="relative aspect-[4/5] rounded-sm overflow-hidden">
              <Image
                src="/images/host-vinay-with-soil.webp"
                alt="Vinay holding a handful of dark, living compost"
                fill
                className="object-cover"
              />
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="text-[0.65rem] font-body font-medium uppercase tracking-[0.22em] text-se-muted mb-5">
                The story of the land
              </p>
              <h2 className="font-display font-semibold text-[2.3rem] sm:text-[2.9rem] leading-[1.1] text-se-text mb-7">
                From abandoned farms to
                <br />
                <em>a young food forest.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="space-y-5 font-body font-light text-se-muted text-[1.02rem] leading-[1.85]">
                <p>
                  When Vinay first came to this hillside, the land was slowly
                  healing but overgrown with invasive species, trees dying out,
                  and years of chemical farming had left the soil depleted,
                  leading to frequent landslides. For most of a decade since, he
                  and the community around him have been turning it back into a
                  living food forest.
                </p>
                <p>
                  The method is myco-permaculture: working with fungi, the quiet
                  engine of healthy soil, and planting in layers the way a forest
                  does, so the system can begin to feed and water itself.
                  Terraces were shaped by hand, trees went in, water was slowed
                  and held, and slowly the ground came back to life.
                </p>
                <p className="text-se-text">
                  When you stay, you arrive in the middle of that story. For a
                  while, you become part of it.
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-16 md:mt-20 pt-12 border-t border-se-border grid grid-cols-3 md:grid-cols-6 gap-y-8 gap-x-4">
            {stats.map(([figure, label]) => (
              <div key={label} className="text-center">
                <p className="font-display text-[2.4rem] sm:text-[2.8rem] leading-none text-se-accent">
                  {figure}
                </p>
                <p className="font-body text-[0.66rem] uppercase tracking-[0.14em] text-se-muted mt-2.5 leading-snug">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
