import Reveal from "@/components/Reveal";

const durations = ["One week", "Two weeks", "Three weeks", "One month"];

const cottages = [
  {
    name: "Garden cottage",
    sub: "Love · Hope · Joy — for one",
    prices: ["25,000", "50,000", "70,000", "80,000"],
    note: "₹25,000 the first week, easing to ₹20,000 a week by the month.",
    feature: false,
  },
  {
    name: "Garden cottage",
    sub: "Love · Hope · Joy — shared by two",
    prices: ["50,000", "90,000", "1,20,000", "1,50,000"],
    note: "One cottage, both of you: around ₹25,000 each to begin, falling to ₹18,750 each by the month.",
    feature: true,
  },
];

function EnquireLink({ label }: { label: string }) {
  return (
    <a
      href="#enquire"
      className="inline-flex items-center gap-2.5 font-body font-medium text-[0.9rem] tracking-wide px-8 py-3.5 rounded-full bg-se-accent text-white hover:bg-se-accent-hover transition-all duration-300"
    >
      {label}
      <span className="text-white/80">→</span>
    </a>
  );
}

export default function PricingSection() {
  return (
    <section id="pricing" className="bg-se-bg py-24 md:py-32 scroll-mt-20">
      <div className="max-w-5xl mx-auto px-6 md:px-12 lg:px-20">
        <Reveal>
          <div className="max-w-2xl mb-12">
            <p className="text-[0.65rem] font-body font-medium uppercase tracking-[0.22em] text-se-muted mb-4">
              What a stay costs
            </p>
            <h2 className="font-display font-semibold text-[2.4rem] sm:text-[3rem] leading-[1.08] text-se-text mb-5">
              Honest rates for <em>an unhurried stay.</em>
            </h2>
            <p className="font-body font-light text-se-muted text-[1.02rem] leading-[1.85]">
              Priced by the room and the length of your stay, never by the day.
              The longer you settle in, the gentler the weekly rate becomes,
              because this is a place that rewards staying long enough to slow
              down.
            </p>
          </div>
        </Reveal>

        {/* Cottage tiers */}
        <div className="space-y-4">
          {cottages.map((t) => (
            <Reveal key={t.sub} delay={0.05}>
              <div
                className={`relative rounded-xl border p-6 md:p-8 ${
                  t.feature
                    ? "border-se-accent/45 bg-se-accent-subtle/35"
                    : "border-se-border bg-se-card"
                }`}
              >
                {t.feature && (
                  <span className="absolute -top-2.5 left-6 md:left-8 bg-se-accent text-white font-body text-[0.55rem] uppercase tracking-[0.16em] px-3 py-1 rounded-full">
                    Best value · price for two
                  </span>
                )}
                <div className="grid md:grid-cols-[1fr_auto] gap-6 md:gap-10 md:items-center">
                  <div>
                    <h3 className="font-display text-[1.9rem] text-se-text leading-none">
                      {t.name}
                    </h3>
                    <p className="font-body text-[0.62rem] uppercase tracking-[0.18em] text-se-accent mt-2.5">
                      {t.sub}
                    </p>
                    <p className="font-body font-light text-se-muted text-[0.85rem] leading-relaxed mt-3 max-w-xs">
                      {t.note}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-se-border/70 rounded-lg overflow-hidden border border-se-border/70">
                    {durations.map((d, i) => (
                      <div
                        key={d}
                        className={`px-5 py-4 text-center sm:min-w-[7.5rem] ${
                          t.feature ? "bg-se-bg" : "bg-se-card"
                        }`}
                      >
                        <p className="font-body text-[0.55rem] uppercase tracking-[0.13em] text-se-muted mb-1.5">
                          {d}
                        </p>
                        <p className="font-display text-[1.5rem] text-se-text leading-none whitespace-nowrap">
                          ₹{t.prices[i]}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Tent + houses */}
        <Reveal delay={0.05}>
          <div className="grid md:grid-cols-2 gap-4 mt-4">
            <div className="rounded-xl border border-se-border bg-se-card p-6 md:p-7 flex items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-[1.7rem] text-se-text leading-none">
                  Forest tent
                </h3>
                <p className="font-body text-[0.62rem] uppercase tracking-[0.18em] text-se-accent mt-2.5">
                  For one · under thatch
                </p>
              </div>
              <div className="text-right flex-none">
                <p className="font-display text-[2rem] text-se-accent leading-none whitespace-nowrap">
                  ₹21,000
                </p>
                <p className="font-body text-[0.62rem] uppercase tracking-[0.13em] text-se-muted mt-2">
                  a week · flat, any length
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-dashed border-se-border bg-se-bg-alt/60 p-6 md:p-7 flex flex-col justify-center">
              <h3 className="font-display italic text-[1.5rem] text-se-text leading-tight mb-1.5">
                Shanti &amp; Sujata
              </h3>
              <p className="font-body font-light text-se-muted text-[0.88rem] leading-[1.7]">
                The two earth-built houses, each sleeping up to four with a
                kitchen of its own, are offered to small groups by enquiry, as
                and when they are free.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="mt-8 font-body font-light text-se-muted text-[0.85rem] leading-[1.8] max-w-3xl">
            All rates in Indian rupees. Every stay includes the practice hall at
            both ends of the day, three vegetarian meals a day, WiFi, the run of
            the land and a share in its work, and a guided walk into the
            surrounding wilderness. Whether those practice hours are guided
            depends on a teacher being in residence. Counselling with Michael
            when he is here, Brown's gas sessions, and farm produce to carry
            home are charged separately.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4">
            <EnquireLink label="Enquire about a stay" />
            <p className="font-body font-light text-se-muted text-[0.9rem]">
              Tell us your dates and how many of you, and we will confirm what is
              free.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
