import Image from "next/image";
import Reveal from "@/components/Reveal";

const activities = [
  {
    title: "Walk the land with Vinay",
    image: "/images/place-farm-and-valley.jpg",
    alt: "Terraced food forest dropping away into the misty valley below",
    body: "Learn how ecological restoration actually happens. Not in theory, but in practice: soil, fungi, succession, canopy, water, and what it means to work with the land rather than against it.",
  },
  {
    title: "Growing fungi",
    image: "/images/mushrooms-closeup.jpg",
    alt: "Mushrooms growing in cultivation at Shanti Earth",
    body: "Mushrooms sit at the heart of Vinay's approach to restoration. Spawn, substrates, cultivation, and the quiet, remarkable role fungi play in bringing land back to life.",
  },
  {
    title: "Foraging and forest awareness",
    image: "/images/place-farm-garden-valley.jpg",
    alt: "Trees on a ridge overlooking a vast hazy valley in the Western Ghats",
    body: "Learn to pay attention. What grows here. What heals. What nourishes. What is best left untouched. The forest rewards curiosity and humility in equal measure.",
  },
  {
    title: "Cooking with Rani Akka and Nikhita",
    image: "/images/cooking-traditional.jpg",
    alt: "Cooking over a traditional wood fire in the Shanti Earth kitchen",
    body: "Food is one of the first ways people meet the land. Traditional South Indian cooking, farm ingredients, fermentation, preservation, and the simple pleasure of preparing a meal together.",
  },
  {
    title: "Daily stewardship",
    image: "/images/avocado-harvest.jpg",
    alt: "Hands holding freshly harvested avocados from the farm",
    body: "Planting, mulching, composting, harvesting, carrying, repairing, tending. Nothing glamorous. Everything meaningful. Karma yoga as it is understood here: caring for something larger than yourself.",
  },
];

export default function LearningSection() {
  return (
    <section className="bg-se-bg-alt py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-20">
        {/* Feature block */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          <Reveal>
            <div className="relative aspect-[4/5] rounded-sm overflow-hidden">
              <Image
                src="/images/host-vinay-with-soil.webp"
                alt="Vinay holding a handful of dark compost among the banana trees"
                fill
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="text-[0.65rem] font-body font-medium uppercase tracking-[0.22em] text-se-muted mb-4">
              Ecological restoration
            </p>
            <h2 className="font-display font-semibold text-[2.4rem] sm:text-[3rem] leading-[1.08] text-se-text mb-8">
              Become part of a
              <br />
              <em>living experiment.</em>
            </h2>
            <div className="space-y-5 font-body font-light text-se-muted text-[1.02rem] leading-[1.85]">
              <p>
                Shanti Earth is not a finished retreat centre. It is an ongoing
                act of restoration.
              </p>
              <p>
                Over the past decade, Vinay and the community around him have
                been turning abandoned, chemically damaged land into a young
                food forest and ecological sanctuary, through myco-permaculture,
                agroforestry, water conservation, and patient daily work.
              </p>
              <p className="text-se-text">
                Every tree has a story. Every terrace was built by hand. Every
                mushroom bed, pathway, compost pile, and harvest is part of a
                larger process still unfolding. Guests arrive in the middle of
                that story.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Activity cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {activities.map((act, i) => (
            <Reveal key={act.title} delay={(i % 3) * 0.08}>
              <article>
                <div className="relative aspect-[3/2] rounded-sm overflow-hidden mb-5">
                  <Image
                    src={act.image}
                    alt={act.alt}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="font-display font-semibold italic text-xl text-se-text mb-2">
                  {act.title}
                </h3>
                <p className="font-body font-light text-se-muted text-[0.93rem] leading-[1.75]">
                  {act.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
