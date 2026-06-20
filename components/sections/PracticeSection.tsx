import Image from "next/image";
import Reveal from "@/components/Reveal";

export default function PracticeSection() {
  return (
    <section className="bg-se-bg py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Text */}
          <div>
            <Reveal>
              <p className="text-[0.65rem] font-body font-medium uppercase tracking-[0.22em] text-se-muted mb-4">
                Practice
              </p>
              <h2 className="font-display font-semibold text-[2.4rem] sm:text-[3rem] leading-[1.12] text-se-text mb-9">
                Morning and evening.
                <br />
                <em>Something to return to.</em>
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="space-y-5 font-body font-light text-se-muted text-[1.02rem] leading-[1.85]">
                <p>
                  The day at Shanti Earth opens with practice and closes with
                  it.
                </p>
                <p>
                  Morning sessions are guided by Michael and draw from yoga,
                  pranayama, and meditation traditions. The approach is simple
                  and inward. Less about what the body looks like, more about
                  what it feels like to inhabit one with steadiness, attention,
                  and breath.
                </p>
                <p className="text-se-text font-normal">
                  You do not need to arrive flexible, advanced, spiritual, or
                  impressive. You only need to arrive honestly.
                </p>
                <p>
                  Evening practice is quieter. Some days it is meditation. Some
                  days breathwork. Some days contemplative movement. Some days
                  the invitation is simply to sit, listen, and let the day
                  settle.
                </p>
                <p>
                  For those moving through transition, grief, burnout,
                  integration, or inquiry, Michael also offers individual
                  wellness counselling sessions, charged separately. They are
                  not a replacement for therapy or medical care, but they can
                  hold a grounded space for honest reflection.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Images */}
          <Reveal delay={0.1} className="order-first lg:order-last">
            <div className="space-y-3">
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden">
                <Image
                  src="/images/michael-meditation.png"
                  alt="Michael seated in meditation before the arched windows of the yoga hall, mist beyond"
                  fill
                  className="object-cover object-top"
                />
              </div>
              <div className="relative aspect-[16/9] rounded-sm overflow-hidden hidden sm:block">
                <Image
                  src="/images/yoga-hall.jpg"
                  alt="The light-filled yoga hall at Shanti Earth, wooden floor and tall arched windows onto the trees"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
