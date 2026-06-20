/* Print brochure — A4 advertisement. Rendered to PDF via Playwright.
   Reuses the landing-page palette, fonts, and imagery. */

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shanti Earth — Brochure",
};

function Img({
  src,
  alt,
  className = "",
  style,
}: {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  // eslint-disable-next-line @next/next/no-img-element
  return (
    <img
      src={src}
      alt={alt}
      loading="eager"
      className={`absolute inset-0 w-full h-full object-cover ${className}`}
      style={style}
    />
  );
}

const facts = [
  ["Length of stay", "Two weeks or more is preferred, long enough for the rhythm to do its quiet work."],
  ["Included", "Three South Indian meals a day, morning and evening practice, the run of the land, WiFi, and a guided walk into the wilderness with Vinay or Michael."],
  ["Extra", "Counselling with Michael, Brown's gas sessions, and farm products such as Lion's Mane, calendula oil, jams, and pickles."],
  ["Season", "Open year-round. A gentle microclimate, cooler than the plains, where a day can move through sun, cloud, mist, and rain."],
  ["Pricing", "By enquiry, depending on the cottage, the length of stay, and how you would like to take part."],
];

export default function Brochure() {
  return (
    <div className="brochure bg-se-bg text-se-text">
      <style>{`
        @page { size: A4; margin: 0; }
        html, body { margin: 0; padding: 0; background: #1A1B1F; }
        .page {
          position: relative;
          width: 210mm;
          height: 297mm;
          overflow: hidden;
          box-sizing: border-box;
          break-after: page;
          page-break-after: always;
        }
        .page:last-child { break-after: auto; page-break-after: auto; }
        .brochure { width: 210mm; margin: 0 auto; }
      `}</style>

      {/* ───────────────────────── PAGE 1 · COVER ───────────────────────── */}
      <section className="page bg-se-dark text-white">
        <Img
          src="/images/hero-sunrise-through-windows.jpg"
          alt="Sunrise through the windows of a quiet farmhouse room"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1B1F]/55 via-transparent to-[#1A1B1F]/85" />

        <div className="absolute top-[16mm] left-[18mm] right-[18mm] flex items-center justify-between">
          <p className="font-display italic text-2xl text-white/90">Shanti Earth</p>
          <p className="font-body text-[0.6rem] uppercase tracking-[0.28em] text-white/70">
            A perma-retreat
          </p>
        </div>

        <div className="absolute bottom-[24mm] left-[18mm] right-[18mm]">
          <p className="font-body text-[0.62rem] uppercase tracking-[0.28em] text-white/75 mb-5">
            Nellivarai · Kodaikanal · Western Ghats
          </p>
          <h1 className="font-display italic font-bold text-[4.6rem] leading-[0.98] text-white mb-7">
            Come,
            <br />
            stay a while.
          </h1>
          <div className="w-16 h-px bg-se-accent mb-6" />
          <p className="font-body font-light text-white/85 text-lg leading-relaxed max-w-[120mm]">
            Morning practice. Forest air. Simple food. Good work. A place to live
            close to the land for weeks or months, not a long weekend.
          </p>
        </div>
      </section>

      {/* ───────────────────── PAGE 2 · NOT A RETREAT ───────────────────── */}
      <section className="page bg-se-bg flex">
        <div className="relative w-[78mm] h-full flex-none">
          <Img
            src="/images/mood-moonlit-cottage.jpg"
            alt="A cottage glowing under a full moon"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-se-bg/20" />
        </div>

        <div className="flex-1 px-[16mm] py-[22mm] flex flex-col justify-center">
          <p className="font-body text-[0.6rem] uppercase tracking-[0.24em] text-se-accent mb-4">
            What this is
          </p>
          <h2 className="font-display font-semibold text-[2.9rem] leading-[1.05] text-se-text mb-8">
            Not a retreat.
            <br />
            <em>A rhythm.</em>
          </h2>

          <div className="space-y-4 font-body font-light text-se-muted text-[0.92rem] leading-[1.8]">
            <p>
              Shanti Earth is not a yoga retreat. It is not a wellness resort. It
              is not a co-working space hidden in the hills. It is a living
              experiment in a different way of being.
            </p>
            <p>
              Tucked into the mountains outside Nellivarai, it is part farm, part
              forest, part community, part practice space. Daily life turns on
              simple things: movement, meditation, good work, food from the
              land, rest, and the changing moods of the weather.
            </p>
            <p>
              People come for many reasons. Some arrive exhausted. Some are
              looking for direction. Others just want to spend time somewhere
              real. What they find is not a programme but a rhythm.
            </p>
          </div>

          <blockquote className="mt-9 border-l-2 border-se-accent pl-5">
            <p className="font-display italic text-[1.5rem] leading-[1.35] text-se-text">
              Come long enough to remember what life feels like when it is not
              organised around urgency.
            </p>
          </blockquote>
        </div>
      </section>

      {/* ───────────────────────── PAGE 3 · A DAY ───────────────────────── */}
      <section className="page bg-se-bg-alt flex">
        <div className="flex-1 px-[16mm] py-[20mm] flex flex-col">
          <p className="font-body text-[0.6rem] uppercase tracking-[0.24em] text-se-muted mb-4">
            The rhythm
          </p>
          <h2 className="font-display font-semibold text-[2.9rem] leading-[1.02] text-se-text">
            A day here.
          </h2>
          <p className="font-display italic text-se-muted text-lg mt-2 mb-8">
            Not a timetable. A shape.
          </p>

          <div className="space-y-[4.5mm]">
            {[
              ["Before light", "Mist in the valley, the forest waking, a terrace and a shawl."],
              ["6:30", "Yoga, pranayama, and meditation with Michael. No need to be good at anything."],
              ["8:00", "South Indian breakfast from the kitchen. Warm, simple, seasonal."],
              ["Midday", "Your own hours. Work, write, rest, walk. WiFi, but no co-working hall."],
              ["Afternoon", "The land. Planting, foraging, mushrooms, cooking, building, learning."],
              ["5:30", "Evening practice. Meditation, breathwork, the day turning inward."],
              ["After dark", "Cottage lights, the forest close, stars when the mist allows."],
            ].map(([t, b]) => (
              <div key={t} className="flex gap-4">
                <span className="font-body text-[0.62rem] font-medium uppercase tracking-wider text-se-accent w-[24mm] flex-none pt-1">
                  {t}
                </span>
                <span className="font-body font-light text-se-text/85 text-[0.9rem] leading-[1.6]">
                  {b}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative w-[74mm] h-full flex-none">
          <Img
            src="/images/mood-sunrise-farm.jpg"
            alt="Sun rising above a sea of cloud at the farm"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-se-dark/70 to-transparent" />
          <p className="absolute bottom-[16mm] left-[10mm] right-[10mm] font-display italic text-white text-xl leading-snug">
            The slow unhurried rhythm, and the silence you can actually hear.
          </p>
        </div>
      </section>

      {/* ───────────────────────── PAGE 4 · THE LAND ────────────────────── */}
      <section className="page bg-se-dark text-white flex flex-col">
        <div className="relative h-[150mm] flex-none">
          <Img src="/images/misty-hills.jpg" alt="Misty hills of the Western Ghats" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1A1B1F]/30 to-[#1A1B1F]" />
          <div className="absolute bottom-[12mm] left-[18mm] right-[18mm]">
            <p className="font-body text-[0.6rem] uppercase tracking-[0.24em] text-se-accent mb-3">
              The land
            </p>
            <p className="font-body font-light text-white/75 text-base max-w-[120mm] mb-3 leading-relaxed">
              The Western Ghats are among the oldest mountain ranges on Earth,
              older even than the Himalayas.
            </p>
            <h2 className="font-display font-bold italic text-[3.4rem] leading-[0.98] text-white">
              The land makes you strong.
            </h2>
          </div>
        </div>

        <div className="flex-1 px-[18mm] py-[12mm] flex flex-col justify-between">
          <p className="font-body font-light text-white/75 text-[0.92rem] leading-[1.8] max-w-[150mm]">
            Mist moves through these hills most mornings. Forests cling to the
            slopes. Shanti Earth does not sit beside this landscape or look out
            over it. It sits within it. Birds call from the canopy, giant
            squirrels move through the trees, and deer, wild boar, and gaur still
            roam the forest beyond the edges. There is no gym. The mountain does
            a better job.
          </p>

          <div className="grid grid-cols-3 gap-3 h-[42mm] mt-6">
            {[
              ["/images/moth-atlas.jpg", "An Atlas moth"],
              ["/images/wild-bison.jpg", "A wild gaur"],
              ["/images/dog-forest-path.jpg", "A forest path"],
            ].map(([s, a]) => (
              <div key={s} className="relative rounded-sm overflow-hidden">
                <Img src={s} alt={a} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────── PAGE 5 · LIFE HERE ─────────────────────── */}
      <section className="page bg-se-bg flex flex-col px-[16mm] py-[18mm]">
        <p className="font-body text-[0.6rem] uppercase tracking-[0.24em] text-se-muted mb-4">
          Life here
        </p>
        <h2 className="font-display font-semibold text-[2.7rem] leading-[1.04] text-se-text mb-2">
          Become part of a <em>living experiment.</em>
        </h2>
        <p className="font-body font-light text-se-muted text-[0.9rem] leading-[1.75] max-w-[150mm] mb-7">
          For over a decade, Vinay and the community have been turning damaged
          land into a young food forest through myco-permaculture, patient work,
          and a great deal of care. Guests arrive in the middle of that story:
          walking the land, growing fungi, foraging, cooking, and tending what
          needs tending. Caring for something larger than yourself.
        </p>

        <div className="grid grid-cols-4 gap-3 h-[58mm] mb-8">
          {[
            ["/images/host-vinay-with-soil.webp", "Vinay holding compost"],
            ["/images/mushrooms-closeup.jpg", "Mushrooms in cultivation"],
            ["/images/cooking-traditional.jpg", "Cooking over a wood fire"],
            ["/images/avocado-harvest.jpg", "Avocado harvest"],
          ].map(([s, a]) => (
            <div key={s} className="relative rounded-sm overflow-hidden">
              <Img src={s} alt={a} />
            </div>
          ))}
        </div>

        <div className="flex-1 flex items-center justify-center px-[12mm]">
          <p className="font-display italic text-[1.7rem] leading-[1.4] text-se-text text-center max-w-[150mm]">
            You are not arriving at a retreat run by a company. You are arriving
            in a living community.
          </p>
        </div>

        <div>
          <p className="font-body text-[0.6rem] uppercase tracking-[0.24em] text-se-muted mb-5">
            The people who hold this place
          </p>
          <div className="grid grid-cols-4 gap-5">
            {[
              ["/images/host-vinay-portrait.jpg", "Vinay Parade", "Founder, land steward", "object-center"],
              ["/images/michael-meditation.png", "Michael", "Yoga, meditation, counselling", "object-top"],
              ["/images/host-nikhita.jpg", "Nikhita Leela", "Kitchen and hospitality", "object-center"],
              ["/images/host-rani-akka.jpg", "Rani Akka", "Traditional cooking", "object-center"],
            ].map(([s, n, r, pos]) => (
              <div key={n}>
                <div className="relative w-full h-[36mm] rounded-sm overflow-hidden mb-2">
                  <Img src={s} alt={n} className={pos} />
                </div>
                <p className="font-display font-semibold text-se-text text-[0.95rem] leading-tight">
                  {n}
                </p>
                <p className="font-body font-light text-se-muted text-[0.72rem] leading-snug">
                  {r}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ────────────────────── PAGE 6 · WHERE YOU STAY ─────────────────── */}
      <section className="page bg-se-bg-alt flex flex-col px-[16mm] py-[18mm]">
        <p className="font-body text-[0.6rem] uppercase tracking-[0.24em] text-se-muted mb-4">
          Where you'll stay
        </p>
        <h2 className="font-display font-semibold text-[2.7rem] leading-[1.04] text-se-text mb-2">
          Rooms that belong to the hillside.
        </h2>
        <p className="font-body font-light text-se-muted text-[0.9rem] leading-[1.75] max-w-[150mm] mb-6">
          Hand-built and full of character. Earth walls, salvaged wood, coloured
          glass, and windows that open straight onto the forest and the valley.
        </p>

        <div className="grid grid-cols-3 grid-rows-2 gap-3 h-[80mm] mb-7">
          <div className="relative col-span-2 row-span-2 rounded-sm overflow-hidden">
            <Img src="/images/accommodation-sujata-room.jpg" alt="Sujata cottage interior" />
            <span className="absolute bottom-3 left-4 font-display italic text-white text-xl">
              Sujata
            </span>
          </div>
          <div className="relative rounded-sm overflow-hidden">
            <Img src="/images/accommodation-shanthi-exterior.jpg" alt="Shanthi cottage" />
            <span className="absolute bottom-2 left-3 font-display italic text-white text-base">
              Shanthi
            </span>
          </div>
          <div className="relative rounded-sm overflow-hidden">
            <Img src="/images/accommodation-tent-camping.jpg" alt="Tents on the hillside" />
            <span className="absolute bottom-2 left-3 font-display italic text-white text-base">
              Under canvas
            </span>
          </div>
        </div>

        <div className="relative h-[34mm] rounded-sm overflow-hidden mb-7">
          <Img
            src="/images/accommodation-shanthi-view.jpg"
            alt="Farm terraces dropping into layered, misty mountains"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-se-dark/55 to-transparent" />
          <p className="absolute inset-y-0 left-[10mm] flex items-center font-display italic text-white text-2xl max-w-[110mm]">
            Most mornings, this is the first thing you see.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-[14mm] gap-y-[3mm] mt-auto">
          {facts.map(([label, body]) => (
            <div key={label} className="py-[2mm] border-t border-se-border">
              <p className="font-display italic font-semibold text-se-text text-[0.95rem] mb-1">
                {label}
              </p>
              <p className="font-body font-light text-se-muted text-[0.74rem] leading-[1.55]">
                {body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ───────────────────────── PAGE 7 · CLOSE ───────────────────────── */}
      <section className="page bg-se-dark text-white flex items-center justify-center text-center">
        <Img
          src="/images/hero-golden-hour-mountains.jpg"
          alt="Layered mountains at golden hour"
        />
        <div className="absolute inset-0 bg-[#1A1B1F]/60" />

        <div className="relative px-[22mm]">
          <p className="font-body text-[0.6rem] uppercase tracking-[0.28em] text-white/70 mb-6">
            To begin
          </p>
          <h2 className="font-display font-bold italic text-[3.4rem] leading-[1.05] text-white mb-7">
            Come, find out
            <br />
            if it is for you.
          </h2>
          <p className="font-body font-light text-white/80 text-base leading-[1.8] max-w-[130mm] mx-auto mb-9">
            There is no automated booking funnel here. Write to us with who you
            are, when you might come, and what you are looking for. Someone will
            reply personally.
          </p>
          <div className="w-16 h-px bg-se-accent mx-auto mb-6" />
          <p className="font-display italic text-white text-2xl mb-2">
            bookings@shanti.earth
          </p>
          <p className="font-body text-[0.62rem] uppercase tracking-[0.24em] text-white/55">
            Shanti Earth · Nellivarai · Kodaikanal · Western Ghats
          </p>
        </div>
      </section>
    </div>
  );
}
