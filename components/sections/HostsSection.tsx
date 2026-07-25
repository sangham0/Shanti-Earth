import Reveal from "@/components/Reveal";
import { LightboxImage } from "@/components/Lightbox";

const guides = [
  {
    name: "Michael",
    note: "Swami Ramarishi",
    role: "Yoga · Pranayama · Meditation · Counselling · Here part of the year",
    image: "/images/michael-portrait.jpg",
    objectPos: "object-[50%_22%]",
    alt: "Michael seated in meditation by the arched windows of the hall",
    bio: "Michael came to this work from South Africa, by way of psychology, long practice, and a good deal of time spent in silence. He has held space for others for more than twelve years, much of it trained in India, in retreat and in study. He shaped the morning and evening practice that still gives the day its shape here, and when he is in residence he leads the hall and holds quiet one-to-one conversations for those who want them. He is at Shanti Earth for part of the year rather than all of it, so do ask before you count on finding him. He is steady company for anyone moving through a tender stretch of life, and clear that his job is not to hand over answers, only to help you ask better questions.",
  },
  {
    name: "Nikhita Leela",
    note: "",
    role: "Kitchen · Nourishment · Hospitality",
    image: "/images/host-nikhita.jpg",
    objectPos: "object-center",
    alt: "Nikhita smiling in the kitchen at Shanti Earth",
    bio: "Nikhita Leela is the heart of the Shanti Earth kitchen and our unofficial Chief Officer of Good Vibes. She lovingly nourishes the community with wholesome, seasonal meals while creating a warm, welcoming atmosphere that makes every guest feel at home. Whether she's preparing food, sharing a smile, or making sure everyone is cared for, Nikhita brings the quiet magic of hospitality to daily life at Shanti Earth.",
  },
  {
    name: "Rani Akka",
    note: "",
    role: "Traditional South Indian Cooking",
    image: "/images/host-rani-akka.jpg",
    objectPos: "object-[50%_28%]",
    alt: "Rani Akka in a bright saree, carrying a plate of food by the kitchen door",
    bio: "Akka means elder sister, and for many who pass through Shanti Earth, that is exactly who Rani Akka becomes. She has been part of this place almost since its beginning, carrying the rhythms, recipes, and the wisdom of a lifetime spent cooking with local ingredients and traditional methods. Her dosai and idli have become favourites among guests, but what people remember most is the care with which everything is prepared. Spend an afternoon beside her in the kitchen, and you will come away with more than a recipe.",
  },
];

export default function HostsSection() {
  return (
    <section id="hosts" className="bg-se-bg-alt py-24 md:py-32 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-20">
        <Reveal>
          <div className="mb-16 max-w-2xl">
            <p className="text-[0.65rem] font-body font-medium uppercase tracking-[0.22em] text-se-muted mb-4">
              The people
            </p>
            <h2 className="font-display font-semibold text-[2.4rem] sm:text-[3rem] leading-[1.08] text-se-text mb-6">
              The people who hold this place.
            </h2>
            <p className="font-body font-light text-se-muted text-[1.02rem] leading-[1.85]">
              Places matter, but they are also shaped by the people who care for
              them. The forests, paths, cottages, gardens, and kitchens of Shanti
              Earth exist because a small group keep showing up, day after day,
              year after year. You are not arriving at a retreat run by a
              company. You are arriving in a living community.
            </p>
          </div>
        </Reveal>

        {/* Vinay feature */}
        <Reveal>
          <div className="grid lg:grid-cols-[0.8fr_1fr] gap-10 lg:gap-16 items-center mb-20 pb-20 border-b border-se-border">
            <div className="relative aspect-[4/5] rounded-sm overflow-hidden max-w-sm">
              <LightboxImage
                src="/images/host-vinay-portrait.jpg"
                alt="Vinay smiling on the terrace, the forest behind him"
                className="object-cover object-center"
              />
            </div>

            <div>
              <h3 className="font-display font-semibold text-[2rem] text-se-text leading-tight">
                Vinay Parade
              </h3>
              <p className="text-[0.68rem] font-body font-medium uppercase tracking-[0.18em] text-se-accent mb-6">
                Founder · Land Steward · Host
              </p>
              <div className="space-y-4 font-body font-light text-se-muted text-[0.98rem] leading-[1.8]">
                <p className="font-display italic text-xl text-se-text leading-snug">
                  Long before Shanti Earth was a place others could visit, a
                  version of Vinay arrived who was struggling with the
                  inconsistencies of modern life, looking for something real and
                  meaningful to dedicate his life towards. It was the raw and
                  untamed forest that inspired him to look within for a way to
                  live that nourishes the self, the community, and the broader
                  ecosystem of life on the planet.
                </p>
                <p>
                  His path ran through engineering, photography, farming,
                  ecological restoration, and years of patient experiment with
                  myco-permaculture. Nearly everything guests meet today exists
                  because of that question and the work that followed it.
                </p>
                <p>
                  The trees that now give shade were planted when there was
                  little shade to be found. The pathways were once overgrown. The
                  soil itself tells a different story than it did a decade ago.
                </p>
                <p>
                  He remains both steward and student of the land, as ready to
                  talk fungi at dawn as to sit quietly at dusk. People who spend
                  time with him tend to leave thinking a little differently about
                  how a life might be lived.
                </p>
                <blockquote className="mt-7 border-l-2 border-se-accent pl-6">
                  <p className="font-display italic text-[1.35rem] leading-[1.45] text-se-text">
                    Come live and get inspired to create an oasis out of yourself
                    wherever you decide to grow roots. Let this be a reminder that
                    the determination of even a single person can make a positive
                    impact in their lifetime.
                  </p>
                </blockquote>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Guides */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
          {guides.map((g, i) => (
            <Reveal key={g.name} delay={i * 0.1}>
              <article>
                <div className="relative aspect-[3/4] rounded-sm overflow-hidden mb-5 bg-se-bg">
                  <LightboxImage
                    src={g.image}
                    alt={g.alt}
                    className={`object-cover ${g.objectPos}`}
                  />
                </div>
                <h3 className="font-display font-semibold text-xl text-se-text leading-tight">
                  {g.name}
                </h3>
                {g.note && (
                  <p className="font-display italic text-se-muted text-base mb-0.5">
                    {g.note}
                  </p>
                )}
                <p className="text-[0.65rem] font-body font-medium uppercase tracking-[0.16em] text-se-accent mb-3 mt-1">
                  {g.role}
                </p>
                <p className="font-body font-light text-se-muted text-[0.9rem] leading-[1.75]">
                  {g.bio}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* The wider life — a household, not a staff */}
        <Reveal delay={0.1}>
          <div className="mt-20 pt-16 border-t border-se-border grid lg:grid-cols-[1fr_1.2fr] gap-10 lg:gap-14 items-center">
            <div>
              <p className="text-[0.65rem] font-body font-medium uppercase tracking-[0.22em] text-se-muted mb-4">
                And everyone else
              </p>
              <h3 className="font-display font-semibold text-[1.9rem] sm:text-[2.3rem] leading-[1.1] text-se-text mb-5">
                A household, <em>not a staff.</em>
              </h3>
              <p className="font-body font-light text-se-muted text-[1rem] leading-[1.8]">
                Beyond the few who hold the place are the people who pass through
                and stay a while: long-term guests, friends, the occasional
                volunteer. Evenings tend to gather of their own accord, around
                shared food and unhurried talk. And the animals, it must be said,
                consider the whole hillside theirs.
              </p>
            </div>
            <div className="grid grid-cols-3 grid-rows-2 gap-3 h-[280px] sm:h-[320px]">
              <div className="relative col-span-2 row-span-2 rounded-sm overflow-hidden">
                <LightboxImage src="/images/life-meal-together.jpg" alt="Guests and household sharing a meal together on the floor" className="object-cover" style={{ objectPosition: "50% 55%" }} />
              </div>
              <div className="relative rounded-sm overflow-hidden">
                <LightboxImage src="/images/life-group.jpg" alt="The whole household gathered outside the house" className="object-cover" style={{ objectPosition: "50% 38%" }} hint={false} />
              </div>
              <div className="relative rounded-sm overflow-hidden">
                <LightboxImage src="/images/life-cats.jpg" alt="The farm cats, entirely at home" className="object-cover" hint={false} />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
