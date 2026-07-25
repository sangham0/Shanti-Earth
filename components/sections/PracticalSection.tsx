import Reveal from "@/components/Reveal";

const items = [
  {
    label: "Where",
    body: "In Nellivarai, outside Prakashpuram, near Kodaikanal, Tamil Nadu, in the Western Ghats. The land sits inside a protected reserve forest, in country that is still genuinely wild.",
  },
  {
    label: "Getting here",
    body: "We help arrange transport by local means from any major airport, railway station, or from Kodaikanal itself. The last stretch is a simple fifteen-minute walk in from where the road ends, so pack light, ideally a backpack you can carry easily.",
  },
  {
    label: "Arrive before dark",
    body: "Plan to reach us before five in the afternoon. This is a reserved-forest area, the light goes quickly, and arriving in daylight makes the walk in a pleasure rather than a puzzle.",
  },
  {
    label: "Length of stay",
    body: "Two weeks or more is preferred, long enough for the rhythm to do its quiet work. Longer is often better. Shorter stays may be possible depending on availability.",
  },
  {
    label: "Accommodation",
    body: "Two earth-built houses with their own kitchens, Shanti and Sujata, three garden cottages with ensuite bathrooms, and a few thatched tents. Capacity reaches around fifteen, though it is usually kept smaller.",
  },
  {
    label: "Food",
    body: "Three vegetarian South Indian meals a day, village-style and seasonal, shared at the communal table. Tea and coffee on the house at breakfast. Tell us of any dietary needs in advance and we will be honest about what we can do.",
  },
  {
    label: "Water & power",
    body: "Clean mountain stream water, good to drink, with filters in each house. Solar-leaning power, so we go gently with both.",
  },
  {
    label: "Practice & classes",
    body: "The hall is open morning and evening, at 7:30 and 5:30. When a yoga teacher is in residence those hours are taught and guided; when none is, they are for self-practice, or for a walk in the hills if you would rather. Michael is here part of the year. Ask what is likely for your dates and we will be straight with you.",
  },
  {
    label: "What is included",
    body: "The practice hall at both ends of the day, three daily meals, WiFi, the run of the land and a share in its work, and a guided walk into the surrounding wilderness.",
  },
  {
    label: "What is extra",
    body: "Counselling with Michael when he is in residence, Brown's gas sessions with Vinay, cooking your own in the houses, and farm products to take home: mushroom capsules, calendula salve, neem capsules, jams, podis, and pickles.",
  },
  {
    label: "Pricing",
    body: "Set out in full just below. In short: priced by the room and the length of stay, with the weekly rate easing the longer you settle in. Houses are by enquiry.",
  },
  {
    label: "A quiet home",
    body: "No alcohol, drugs, or loud music. The hush after dark is part of what makes the place what it is. Children and pets may be possible with a conversation first.",
  },
  {
    label: "Mobility",
    body: "The land is physically demanding: slopes, steps, uneven paths, and the walk in. Some guests with limited mobility have stayed before. It depends on the person and the season. Ask, and we will be honest.",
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
