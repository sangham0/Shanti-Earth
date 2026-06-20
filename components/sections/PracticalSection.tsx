import Reveal from "@/components/Reveal";

const items = [
  {
    label: "Where",
    body: "Outside Nellivarai near Kodaikanal, Tamil Nadu, in the Western Ghats. The land sits close to protected forest and living jungle: mist, rain, birds, animals, and old mountain ecology.",
  },
  {
    label: "Getting here",
    body: "We can help organise transport from Kodaikanal, nearby railway stations, or major airports. Write with your dates and we will guide you to the simplest route. The cottages are a short walk from the nearest road.",
  },
  {
    label: "Length of stay",
    body: "Two weeks or more is preferred. A longer stay gives the rhythm time to work on you. Shorter stays may be possible depending on availability.",
  },
  {
    label: "Accommodation",
    body: "Three small cottages: Shanthi, Sujata, and Sakshi, each with an ensuite bathroom and two beds. Sujata and Shanthi are larger, with their own kitchens. Tent camping is also possible. Capacity reaches around 20, though it is usually kept more intimate.",
  },
  {
    label: "Food",
    body: "Three vegetarian South Indian meals a day. Simple, warm, local, and cooked with care. Share any dietary needs in advance and we will tell you honestly what can be done.",
  },
  {
    label: "What is included",
    body: "Morning and evening practice, three daily meals, WiFi, the run of the land and its rhythm, taking part in farm and kitchen work where it suits you, and a guided walk with Vinay or Michael into the surrounding wilderness.",
  },
  {
    label: "What is extra",
    body: "Individual counselling with Michael. Brown's gas sessions with Vinay. Farm products such as Lion's Mane capsules, calendula oil, neem capsules, local jams, and pickles.",
  },
  {
    label: "Pricing",
    body: "By enquiry. Rates depend on accommodation, length of stay, season, level of participation, and what is being arranged.",
  },
  {
    label: "Season",
    body: "Open year-round. Shanti Earth sits in its own gentle microclimate, cooler than the plains, with days that can move through sun, cloud, mist, and rain in a few hours.",
  },
  {
    label: "Children and pets",
    body: "Children may be welcome, with a conversation first. Pets the same. This is a real wilderness-edge environment, so a little clarity beforehand helps everyone.",
  },
  {
    label: "Mobility",
    body: "The land is physically demanding: slopes, steps, uneven paths, a short walk from the road. Some mobility-impaired guests have stayed before. It depends on the person and the season. Ask, and we will be honest.",
  },
];

export default function PracticalSection() {
  return (
    <section id="practical" className="bg-se-bg-alt py-24 md:py-32 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-20">
        <Reveal>
          <div className="mb-14">
            <p className="text-[0.65rem] font-body font-medium uppercase tracking-[0.22em] text-se-muted mb-4">
              Before you come
            </p>
            <h2 className="font-display font-semibold text-[2.4rem] sm:text-[3rem] leading-[1.08] text-se-text">
              Practical matters.
            </h2>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-x-12 lg:gap-x-20 gap-y-0">
          {items.map((item, i) => (
            <Reveal key={item.label} delay={(i % 2) * 0.06}>
              <div className="py-6 border-t border-se-border">
                <h3 className="font-display italic font-semibold text-se-text text-lg mb-2">
                  {item.label}
                </h3>
                <p className="font-body font-light text-se-muted text-[0.95rem] leading-[1.75]">
                  {item.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
