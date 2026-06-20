import Image from "next/image";
import Reveal from "@/components/Reveal";

export default function WorkSection() {
  return (
    <section className="bg-se-bg py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-24 items-center">
          {/* Images */}
          <Reveal className="order-last lg:order-first">
            <div className="grid grid-cols-2 gap-3">
              <div className="relative aspect-[3/4] rounded-sm overflow-hidden">
                <Image
                  src="/images/diary-window.jpg"
                  alt="An open notebook on a sill beside a window looking out to the hills"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[3/4] rounded-sm overflow-hidden mt-8">
                <Image
                  src="/images/balcony-sunset.jpg"
                  alt="A single chair on a balcony above the valley as the sun goes down"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>

          {/* Text */}
          <div>
            <Reveal>
              <p className="text-[0.65rem] font-body font-medium uppercase tracking-[0.22em] text-se-muted mb-4">
                For those who still have work
              </p>
              <h2 className="font-display font-semibold text-[2.4rem] sm:text-[3rem] leading-[1.12] text-se-text mb-9">
                Bring your work.
                <br />
                <em>Let the place change how you do it.</em>
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="space-y-5 font-body font-light text-se-muted text-[1.02rem] leading-[1.85]">
                <p>
                  Shanti Earth does not ask you to disappear from the world.
                  Many guests come with real work to do: writing, coding,
                  consulting, studying, designing, planning, finishing something
                  long delayed, or finding the courage to begin again.
                </p>
                <p>
                  The middle of the day is intentionally spacious. After morning
                  practice and breakfast, there are hours for your own work,
                  rest, calls, reading, or walking. WiFi is available, though
                  this is still the mountains and not a city office.
                </p>
                <p>
                  There is no glass-walled productivity pod. There is a terrace,
                  a room, a view, a quiet corner, a table near the kitchen, a
                  bench under trees.
                </p>
                <p className="text-se-text">
                  You may find the work becomes cleaner here. Not because the
                  internet is faster, but because the mind is less crowded.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
