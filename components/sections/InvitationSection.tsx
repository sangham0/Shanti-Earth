import Image from "next/image";
import Reveal from "@/components/Reveal";

export default function InvitationSection() {
  return (
    <section className="relative bg-se-dark text-se-light overflow-hidden">
      <div className="grid lg:grid-cols-[0.85fr_1fr]">
        {/* Image */}
        <div className="relative h-72 lg:h-auto lg:min-h-[760px]">
          <Image
            src="/images/place-distant-mountains.webp"
            alt="Layered, misty ridges of the Western Ghats falling away into the distance"
            fill
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-se-dark/65 via-se-dark/10 to-transparent" />
        </div>

        {/* Text */}
        <div className="flex flex-col justify-center px-7 py-20 md:px-14 lg:px-20 xl:px-24">
          <Reveal>
            <p className="text-[0.65rem] font-body font-medium uppercase tracking-[0.22em] text-se-accent mb-5">
              What this is
            </p>
            <h2 className="font-display font-semibold text-[2.4rem] sm:text-[3rem] lg:text-[3.4rem] leading-[1.1] text-se-light mb-10">
              Not a retreat.
              <br />
              <em>A rhythm.</em>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="space-y-5 font-body font-light text-white/80 text-[1.02rem] leading-[1.85] max-w-xl">
              <p>
                Shanti Earth is not a yoga retreat. It is not a wellness resort.
                It is not a co-working space hidden in the hills.
              </p>
              <p className="text-white/90">
                It is a living experiment in a different way of being.
              </p>
              <p>
                Tucked into the mountains outside Prakashpuram in Nellivarai, it
                is part farm, part forest, part community, part practice space.
                Daily life
                turns on simple things: movement, meditation, meaningful work,
                food from the land, the slow business of restoring an ecosystem,
                good conversation, rest, and the changing moods of the weather.
              </p>
              <p>
                People come here for many reasons. Some arrive exhausted. Some
                are looking for direction. Some want to go deeper into their
                practice. Others just want to spend time somewhere real. What
                they find is not a programme but a rhythm.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <blockquote className="mt-12 border-l-2 border-se-accent pl-6">
              <p className="font-display italic text-[1.5rem] sm:text-[1.8rem] leading-[1.4] text-se-light">
                Come long enough to remember what life feels like when it is not
                organised around urgency.
              </p>
            </blockquote>
            <p className="mt-8 font-body font-light text-white/50 text-[0.95rem] leading-[1.7] max-w-md">
              No promises. No transformations guaranteed. Just the chance to live
              differently for a while.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
