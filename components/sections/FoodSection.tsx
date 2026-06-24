import Image from "next/image";
import Reveal from "@/components/Reveal";
import FoodGallery from "@/components/FoodGallery";
import { LightboxImage } from "@/components/Lightbox";

const gallery = [
  { src: "/images/food-thali-banana.jpg", alt: "A South Indian thali served on a banana leaf", caption: "A thali, served on the banana leaf" },
  { src: "/images/food-spread.jpg", alt: "A spread of rice, curries and fresh fruit with a pineapple", caption: "Whatever the farm is giving that week" },
  { src: "/images/food-thali-colour.jpg", alt: "A colourful banana-leaf spread of rice, vegetables and fruit", caption: "Cooked over wood and flame" },
  { src: "/images/food-serving.jpg", alt: "Food being served onto a banana leaf by hand", caption: "Carried to the communal table" },
  { src: "/images/food-plated.jpg", alt: "A simply plated meal of rice and curry", caption: "Simple, seasonal, vegetarian" },
  { src: "/images/food-table-shared.jpg", alt: "Two of the kitchen sharing a meal at the table", caption: "Most days, everyone eats together" },
  { src: "/images/food-plated-leaf.jpg", alt: "Rice and salad on a banana leaf with fresh chutney", caption: "The simplest plate, the most nourishing" },
  { src: "/images/food-thali-spread.jpg", alt: "An overhead spread of South Indian dishes and fruit", caption: "Podis ground fresh, pickles put up in season" },
];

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
                  Sit near the kitchen a while and you pick up things no recipe
                  holds: how to judge a tempering by its sound, which leaf to add
                  and when, why the simplest plate can be the most nourishing.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="order-first lg:order-last">
            <div className="grid grid-cols-2 gap-3">
              <div className="relative aspect-[3/4] rounded-sm overflow-hidden">
                <LightboxImage
                  src="/images/cooking-traditional.jpg"
                  alt="Cooking over a traditional wood fire in the kitchen"
                  className="object-cover object-top"
                />
              </div>
              <div className="relative aspect-[3/4] rounded-sm overflow-hidden mt-8">
                <LightboxImage
                  src="/images/kitchen-team.jpg"
                  alt="Rani Akka and Nikhita, who cook for the table, together in the kitchen"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </Reveal>
        </div>

        {/* From the kitchen — a quiet slideshow, click any plate to enlarge */}
        <Reveal delay={0.05}>
          <div className="mt-14 md:mt-16">
            <div className="flex items-end justify-between gap-6 mb-5">
              <p className="text-[0.65rem] font-body font-medium uppercase tracking-[0.22em] text-se-muted">
                From the kitchen
              </p>
              <p className="font-body text-[0.7rem] text-se-muted/80 hidden sm:block">
                Click any photo to enlarge
              </p>
            </div>
            <FoodGallery items={gallery} />
          </div>
        </Reveal>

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
