import Reveal from "@/components/Reveal";
import { LightboxImage } from "@/components/Lightbox";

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
                <em>Kept in your own hands.</em>
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="space-y-5 font-body font-light text-se-muted text-[1.02rem] leading-[1.85]">
                <p>
                  The day at Shanti Earth opens with practice and closes with
                  it. The hall is open at 7:30 and again at 5:30, and those
                  hours are held whether or not there is anyone at the front of
                  the room.
                </p>
                <p>
                  Much of the year, the practice is your own. The space, the
                  mats, and that long view over the hills are simply there:
                  yoga, pranayama, meditation, a slow stretch, a quiet sit. The
                  approach this place was built on is simple and inward. Less
                  about what the body looks like, more about what it feels like
                  to inhabit one with steadiness, attention, and breath.
                </p>
                <p>
                  When a yoga teacher is in residence, those same hours become
                  guided classes drawing on classical yoga, pranayama, and
                  meditation. It happens, and it is lovely when it does, but we
                  would rather say plainly that it is a season and not a
                  promise. Come for the place, and let the teaching be a bonus.
                </p>
                <p className="text-se-text font-normal">
                  You do not need to arrive flexible, advanced, spiritual, or
                  impressive. You do not even need a practice. Plenty of guests
                  spend those two hours walking instead, out along the ridge and
                  into the forest, and come back having done something just as
                  good for them.
                </p>
                <p>
                  Evening is quieter still. Some sit. Some breathe. Some move
                  slowly. Some take the path down through the trees while the
                  valley cools and the light turns amber, which is its own kind
                  of practice.
                </p>
                <p>
                  Michael, who shaped the practice here, is at Shanti Earth for
                  part of the year rather than all of it. When he is in
                  residence he leads the hall, and offers individual wellness
                  counselling sessions for those moving through transition,
                  grief, burnout, integration, or inquiry, charged separately.
                  They are not a replacement for therapy or medical care, but
                  they can hold a grounded space for honest reflection.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Images */}
          <Reveal delay={0.1} className="order-first lg:order-last">
            <div className="space-y-3">
              <div className="relative aspect-[3/4] rounded-sm overflow-hidden">
                <LightboxImage
                  src="/images/practice-hall-portrait.jpg"
                  alt="The light-filled yoga hall at Shanti Earth, mountains rising through its tall arched windows"
                  className="object-cover object-[50%_45%]"
                />
              </div>
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden hidden sm:block">
                <LightboxImage
                  src="/images/practice-hall-open.jpg"
                  alt="Mountain peaks framed through the wide windows of the yoga hall"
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
