import Image from "next/image";
import Reveal from "@/components/Reveal";

const forest = [
  { src: "/images/moth-atlas.jpg", alt: "An Atlas moth, among the largest in the world, resting on a painted sill" },
  { src: "/images/land-forest-path.jpg", alt: "A path through dense forest, going nowhere in particular" },
  { src: "/images/trekking-river.jpg", alt: "Walkers crossing a river on a trek through the surrounding hills" },
  { src: "/images/stars-night-cottage.jpg", alt: "Stars over a cottage at night, when the mist allows" },
];

export default function TerrainSection() {
  return (
    <section id="terrain" className="bg-se-dark text-white scroll-mt-20">
      {/* Immersive opening band */}
      <div
        className="relative min-h-[88vh] flex items-end bg-cover bg-center md:bg-fixed"
        style={{ backgroundImage: "url('/images/misty-hills.jpg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1B1F]/35 via-[#1A1B1F]/25 to-[#1A1B1F]/85" />
        <div className="relative z-10 max-w-6xl mx-auto w-full px-6 md:px-12 lg:px-20 pb-20 md:pb-28">
          <Reveal>
            <p className="text-[0.65rem] font-body font-medium uppercase tracking-[0.22em] text-se-accent mb-6">
              The land
            </p>
            <p className="font-body font-light text-white/80 text-lg sm:text-xl max-w-2xl mb-6 leading-relaxed">
              The Western Ghats are among the oldest mountain ranges on Earth. We
              are in one of the top ten biodiversity hotspots in the world,
              wrapped in cloud for much of the year.
            </p>
            <h2 className="font-display font-bold italic text-[3rem] sm:text-[4.2rem] lg:text-[5.4rem] leading-[1] text-white drop-shadow-[0_2px_20px_rgba(0,0,0,0.4)]">
              Older even than
              <br />
              the Himalayas.
            </h2>
          </Reveal>
        </div>
      </div>

      {/* Within it */}
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-20 py-24 md:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <Reveal>
            <div className="space-y-5 font-body font-light text-white/75 text-[1.05rem] leading-[1.9]">
              <p>
                Mist moves through these hills most mornings. Forests cling to
                steep slopes. Rain arrives without warning. The seasons are
                marked less by the calendar than by flowering trees, migrating
                birds, and mushrooms pushing up from fallen wood.
              </p>
              <p>
                Step off the veranda and you are inside it: the cloud, the
                birdsong, the steep green going down to the plains. It is the kind
                of place that quietly asks you to pay attention.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="font-display italic text-white leading-[1.15] text-center lg:text-left">
              <p className="text-3xl sm:text-4xl text-white/45">Not beside it.</p>
              <p className="text-3xl sm:text-4xl text-white/65">Not overlooking it.</p>
              <p className="text-5xl sm:text-6xl text-white mt-2">Within it.</p>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Forest life gallery */}
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-20 pb-24 md:pb-32">
        <Reveal>
          <p className="font-body font-light text-white/80 text-[1.05rem] leading-[1.9] max-w-2xl mb-10">
            The surrounding forest holds extraordinary life. Birds call from the
            canopy. Giant squirrels move through the trees. Beyond the edges of
            ordinary human attention, it carries on its own ancient life.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="grid grid-cols-2 md:grid-cols-3 md:grid-rows-2 gap-3 auto-rows-[180px] md:auto-rows-[250px]">
            {forest.map((w, i) => (
              <div
                key={w.src}
                className={`relative rounded-sm overflow-hidden ${
                  i === 0 ? "col-span-2 md:col-span-1 md:row-span-2" : ""
                }`}
              >
                <Image src={w.src} alt={w.alt} fill className="object-cover" />
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Terrain, honestly */}
      <div className="border-t border-white/10">
        <div className="max-w-4xl mx-auto px-6 md:px-12 lg:px-20 py-24 md:py-28 text-center">
          <Reveal>
            <p className="font-body font-light text-white/75 text-[1.05rem] leading-[1.9] mb-10">
              Living here asks something of the body. There are steep paths and
              stone steps, baskets to carry, trees to plant, soil to move, and
              daily walks no fitness app would ever design.
            </p>
            <p className="font-display italic text-[2.2rem] sm:text-[3rem] leading-[1.2] text-white mb-10">
              There is no gym.
              <br />
              The mountain does a better job.
            </p>
            <p className="font-body font-light text-white/60 text-[1.02rem] leading-[1.9] max-w-2xl mx-auto">
              Guests who stay a while tend to sleep more deeply and move more
              easily, less from optimising anything than from being out in it all
              day, and taking part in life again.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
