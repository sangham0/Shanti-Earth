import Image from "next/image";
import Reveal from "@/components/Reveal";

export default function FoodSection() {
  return (
    <section className="bg-se-bg py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-3 md:mb-4">
          <div>
            <Reveal>
              <p className="text-[0.65rem] font-body font-medium uppercase tracking-[0.22em] text-se-muted mb-4">
                The kitchen and the table
              </p>
              <h2 className="font-display font-semibold text-[2.4rem] sm:text-[3rem] leading-[1.1] text-se-text mb-8">
                Food is how most people
                <br />
                <em>meet the land.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="space-y-5 font-body font-light text-se-muted text-[1.02rem] leading-[1.85]">
                <p>
                  Most days, everyone eats together. Three simple, village-style
                  South Indian vegetarian meals, cooked over wood and flame by
                  Rani Akka and Nikhita, and carried to the communal table at
                  Sakshi, the house at the heart of the day's gathering.
                </p>
                <p>
                  Dosai and idli at their best, podis ground fresh, pickles and
                  ferments put up in season, and whatever the farm is giving that
                  week. Tea and coffee are on the house at breakfast, and the
                  kettle is rarely cold.
                </p>
                <p className="text-se-text">
                  Sit at that table a while and you pick up things no recipe
                  holds: how to judge a tempering by its sound, which leaf to add
                  and when, why the simplest plate can be the most nourishing.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="order-first lg:order-last">
            <div className="grid grid-cols-2 gap-3">
              <div className="relative aspect-[3/4] rounded-sm overflow-hidden">
                <Image
                  src="/images/cooking-traditional.jpg"
                  alt="Cooking over a traditional wood fire in the kitchen"
                  fill
                  className="object-cover object-top"
                />
              </div>
              <div className="relative aspect-[3/4] rounded-sm overflow-hidden mt-8">
                <Image
                  src="/images/food-idli.jpg"
                  alt="A bowl of fresh steamed idli"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.05}>
          <div className="relative h-64 md:h-96 rounded-sm overflow-hidden mt-12">
            <Image
              src="/images/stay-dining-view.jpg"
              alt="The communal table looking out over the misty hills"
              fill
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-se-dark/70 via-se-dark/20 to-transparent" />
            <div className="absolute inset-0 flex items-center px-8 md:px-14">
              <p className="font-display italic text-white text-2xl md:text-4xl leading-tight max-w-md drop-shadow-[0_1px_14px_rgba(0,0,0,0.4)]">
                The table looks out over the whole valley.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
