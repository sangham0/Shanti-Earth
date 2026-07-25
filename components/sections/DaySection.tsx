import Image from "next/image";
import Reveal from "@/components/Reveal";
import { Sun, Moon, Coffee, Laptop, Sprout, Wind, Utensils, Mountain, Users } from "lucide-react";

const moments = [
  {
    icon: Mountain,
    time: "Before light",
    title: "Silence",
    body: "The valley is still in mist. The forest is not yet fully awake. For those who rise early, there is a terrace, a shawl, and the sound of the hills beginning the day.",
  },
  {
    icon: Sun,
    time: "7:30 – 9:00",
    title: "Morning practice",
    body: "The hall is open, the mats are out, and the hills are in the windows. Yoga, pranayama, meditation, or simply sitting, kept in your own time. When a teacher is in residence the hour is guided instead. No performance, no playlist, no need to be good at anything.",
  },
  {
    icon: Users,
    time: "9:00 – 9:30",
    title: "Together",
    body: "A short community check-in: a little about the day ahead, and a quiet moment for personal reflection or to share.",
  },
  {
    icon: Coffee,
    time: "10:00",
    title: "Breakfast",
    body: "South Indian, warm, simple, and seasonal, with tea and coffee on the house. Made with what the farm and the local market provide.",
  },
  {
    icon: Laptop,
    time: "The long middle",
    title: "Your own hours",
    body: "Work, write, read, call home, rest, walk, or simply be quiet. WiFi is available. There is no co-working hall, only a room with a view, a shaded corner, a bench under trees.",
  },
  {
    icon: Utensils,
    time: "1:30 – 2:30",
    title: "Lunch",
    body: "The midday meal, together at the table. Warm, simple, and seasonal, drawn from the farm and the day's cooking.",
  },
  {
    icon: Sprout,
    time: "Afternoon",
    title: "The land",
    body: "Farming, foraging, composting, planting, mushroom work, building, cooking, carrying, learning. You take part in what is actually happening that day, never a performance of it.",
  },
  {
    icon: Wind,
    time: "5:30",
    title: "Evening practice",
    body: "The hall opens again as the light goes. Meditation, breathwork, contemplative movement, quiet sitting, or a gentle walk out along the ridge instead. Either way, the day turns inward.",
  },
  {
    icon: Utensils,
    time: "Dinner",
    title: "The table",
    body: "Light, warm, and shared, before the dark comes down over the hills.",
  },
  {
    icon: Moon,
    time: "After dark",
    title: "The hills go quiet",
    body: "The cottage lights glow. The forest thickens around the edges. Stars appear when the mist allows. This is often when the conversations that matter begin.",
  },
];

export default function DaySection() {
  return (
    <section id="day" className="bg-se-bg-alt py-24 md:py-32 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-20">
        <Reveal>
          <div className="mb-16 lg:mb-20">
            <p className="text-[0.65rem] font-body font-medium uppercase tracking-[0.22em] text-se-muted mb-4">
              The rhythm
            </p>
            <h2 className="font-display font-semibold text-[2.4rem] sm:text-[3.2rem] leading-[1.05] text-se-text">
              A day here.
            </h2>
            <p className="font-display italic text-se-muted text-xl mt-3">
              Not a timetable. A shape.
            </p>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Image with quote */}
          <Reveal className="lg:sticky lg:top-24 lg:self-start">
            <div className="relative aspect-[4/5] rounded-sm overflow-hidden">
              <Image
                src="/images/mood-sunrise-farm.jpg"
                alt="The sun rises above a sea of cloud, banana palms in the foreground at Shanti Earth"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-se-dark/70 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <p className="font-display italic text-white text-2xl lg:text-[1.7rem] leading-snug">
                  The slow unhurried rhythm, and the silence you can actually
                  hear.
                </p>
                <p className="font-body uppercase tracking-[0.18em] text-white/55 text-[0.65rem] mt-4">
                  A guest
                </p>
              </div>
            </div>
          </Reveal>

          {/* Timeline */}
          <div>
            {moments.map((m, i) => {
              const Icon = m.icon;
              return (
                <Reveal key={m.time} delay={i * 0.04}>
                  <div className="flex gap-5 pb-7 relative">
                    {i < moments.length - 1 && (
                      <div className="absolute left-[18px] top-10 bottom-0 w-px bg-se-border" />
                    )}
                    <div className="flex-none mt-1 w-9 h-9 rounded-full border border-se-border bg-se-card flex items-center justify-center z-10">
                      <Icon size={15} className="text-se-accent" strokeWidth={1.5} />
                    </div>
                    <div>
                      <div className="flex items-baseline gap-3 mb-1 flex-wrap">
                        <span className="font-body text-[0.7rem] font-medium uppercase tracking-wider text-se-muted">
                          {m.time}
                        </span>
                        <span className="font-display font-semibold text-lg text-se-text">
                          {m.title}
                        </span>
                      </div>
                      <p className="font-body font-light text-se-muted text-[0.94rem] leading-[1.7]">
                        {m.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}

            {/* The practice hours hold; who leads them does not always. */}
            <Reveal delay={0.2}>
              <div className="mt-4 border-t border-se-border pt-7">
                <p className="font-body text-[0.65rem] font-medium uppercase tracking-[0.18em] text-se-accent mb-3">
                  About the practice hours
                </p>
                <p className="font-body font-light text-se-muted text-[0.94rem] leading-[1.8]">
                  <span className="text-se-text">
                    The hall is open at both ends of the day, and those times hold
                    whether or not anyone is leading.
                  </span>{" "}
                  When a yoga teacher is in residence they become guided classes.
                  When none is, they are yours to keep: self-practice in the hall,
                  or a gentle walk out into the hills, which the hills will repay.
                  Michael, who shaped the practice here, is at Shanti Earth for
                  part of the year rather than all of it. Ask us what is likely
                  for your dates and we will tell you honestly.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
