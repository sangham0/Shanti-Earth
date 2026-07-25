import Reveal from "@/components/Reveal";
import { Check, Minus } from "lucide-react";

const forYou = [
  "You want to stay for weeks or months, not pass through for a weekend",
  "You are drawn to practice, ecology, land, food, and community",
  "You are content to hold your own practice on the days nobody is leading one",
  "You can enjoy simple rooms without needing resort comfort",
  "You want WiFi and work time, but not a city lifestyle in disguise",
  "You are curious about permaculture, agroforestry, mushrooms, and soil",
  "You like the idea of helping with real tasks when the day calls for it",
  "You want to live closer to nature, not just look at it from a balcony",
  "You are in a period of transition and want a rhythm that can hold you",
];

const notForYou = [
  "You need luxury, air conditioning, or hotel-level service",
  "You want a fixed schedule where everything is arranged for you",
  "You require high-speed internet for heavy calls, trading, or video",
  "You are uncomfortable with insects, mud, rain, animals, or steep paths",
  "You want the idea of nature without the reality of nature",
  "You prefer not to take part in community life",
  "You are currently in active substance dependency or addiction, such as alcoholism",
];

export default function FitForSection() {
  return (
    <section className="bg-se-bg py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-20">
        <Reveal>
          <div className="mb-14 max-w-2xl">
            <p className="text-[0.65rem] font-body font-medium uppercase tracking-[0.22em] text-se-muted mb-4">
              A gentle, honest note
            </p>
            <h2 className="font-display font-semibold text-[2.4rem] sm:text-[3rem] leading-[1.08] text-se-text">
              This place is for some,
              <br className="hidden sm:block" /> not for all.
            </h2>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {/* For you */}
          <Reveal>
            <div className="h-full rounded-lg border border-se-sage/30 bg-se-sage/[0.06] p-8 md:p-10">
              <h3 className="font-display italic text-2xl text-se-text mb-7">
                You may feel at home here if
              </h3>
              <ul className="space-y-4">
                {forYou.map((item) => (
                  <li key={item} className="flex gap-3.5 items-start">
                    <span className="flex-none mt-0.5 w-5 h-5 rounded-full bg-se-sage/15 flex items-center justify-center">
                      <Check size={12} className="text-se-sage" strokeWidth={2.5} />
                    </span>
                    <span className="font-body font-light text-se-text/80 text-[0.95rem] leading-[1.6]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Not for you */}
          <Reveal delay={0.1}>
            <div className="h-full rounded-lg border border-se-border bg-se-bg-alt/60 p-8 md:p-10">
              <h3 className="font-display italic text-2xl text-se-muted mb-7">
                This may not be the place if
              </h3>
              <ul className="space-y-4">
                {notForYou.map((item) => (
                  <li key={item} className="flex gap-3.5 items-start">
                    <span className="flex-none mt-0.5 w-5 h-5 rounded-full bg-se-muted/10 flex items-center justify-center">
                      <Minus size={12} className="text-se-muted" strokeWidth={2.5} />
                    </span>
                    <span className="font-body font-light text-se-muted text-[0.95rem] leading-[1.6]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-8 pt-6 border-t border-se-border font-body font-light text-se-muted text-[0.9rem] italic leading-relaxed">
                We say this with warmth. Knowing what is not for you is also a
                kind of clarity.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
