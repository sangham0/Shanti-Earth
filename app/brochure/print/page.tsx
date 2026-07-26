/* Shanti Earth — print brochure (A4, ~42pp). Rendered to PDF via Playwright.
   A chaptered, magazine-style document built on the landing-page design system. */

import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";

export const metadata: Metadata = { title: "Shanti Earth — Brochure" };

/* ----------------------------------------------------------------- primitives */

function Img({
  src,
  alt,
  className = "",
  style,
}: {
  src: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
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

/* A small sun-over-mountains emblem, used on the cover, dividers and back. */
function Mark({ className = "", stroke = "currentColor" }: { className?: string; stroke?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="24" cy="17" r="6.5" />
      <path d="M14 9.5 L12 7M34 9.5 L36 7M10 17 H7M41 17 H38M24 5.5 V3" opacity="0.7" />
      <path d="M5 39 L17 25 L24 32 L31 23 L43 39" />
      <path d="M3 39 H45" opacity="0.5" />
    </svg>
  );
}

/* Topographic contour lines, a recurring motif drawn from mountain cartography. */
function Contours({ className = "", stroke = "currentColor", opacity = 0.5 }: { className?: string; stroke?: string; opacity?: number }) {
  const lines = [0, 1, 2, 3, 4, 5, 6, 7];
  return (
    <svg viewBox="0 0 400 130" preserveAspectRatio="none" className={className} fill="none" stroke={stroke} strokeWidth="0.8">
      {lines.map((i) => (
        <path
          key={i}
          opacity={opacity}
          d={`M0 ${26 + i * 13} C 70 ${10 + i * 13}, 130 ${40 + i * 13}, 200 ${22 + i * 13} S 330 ${4 + i * 13}, 400 ${28 + i * 13}`}
        />
      ))}
    </svg>
  );
}

/* A decorative day-wheel: daylight arc above, night below, sun and moon. */
function DayWheel({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none">
      <circle cx="100" cy="100" r="82" stroke="var(--color-se-border)" strokeWidth="1" />
      <circle cx="100" cy="100" r="68" stroke="var(--color-se-border)" strokeWidth="0.6" opacity="0.6" />
      <path d="M18 100 A82 82 0 0 1 182 100" stroke="var(--color-se-gold)" strokeWidth="1.4" opacity="0.8" />
      <path d="M182 100 A82 82 0 0 1 18 100" stroke="var(--color-se-accent)" strokeWidth="1" opacity="0.35" strokeDasharray="2 4" />
      {/* sun, rising left */}
      <circle cx="40" cy="80" r="7" stroke="var(--color-se-gold)" strokeWidth="1.4" />
      {/* moon, lower right */}
      <path d="M165 128 a9 9 0 1 1 -6 -15 a7 7 0 0 0 6 15 z" fill="var(--color-se-muted)" opacity="0.5" />
      {[...Array(12)].map((_, i) => {
        const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
        const x1 = 100 + Math.cos(a) * 82;
        const y1 = 100 + Math.sin(a) * 82;
        const x2 = 100 + Math.cos(a) * 76;
        const y2 = 100 + Math.sin(a) * 76;
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--color-se-muted)" strokeWidth="0.8" opacity="0.5" />;
      })}
      <text x="100" y="96" textAnchor="middle" className="font-body" fontSize="9" letterSpacing="3" fill="var(--color-se-muted)">
        A DAY
      </text>
      <text x="100" y="116" textAnchor="middle" fontStyle="italic" fontFamily="var(--font-cormorant), serif" fontSize="15" fill="var(--color-se-text)">
        here
      </text>
    </svg>
  );
}

function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`font-body text-[0.6rem] uppercase tracking-[0.26em] ${className}`}>{children}</p>
  );
}

/* A soft vignette to keep light text legible over a photo without dimming the whole frame. */
function Vignette({ strength = 0.5 }: { strength?: number }) {
  return (
    <div
      className="absolute inset-0"
      style={{
        background: `radial-gradient(ellipse 80% 60% at 50% 50%, rgba(18,18,22,${strength}) 0%, rgba(18,18,22,${strength * 0.34}) 60%, transparent 84%)`,
      }}
    />
  );
}

/* A framed content page: running header, hairline rule, auto folio. */
function Frame({
  chapter,
  children,
  dark = false,
  bg,
  className = "",
}: {
  chapter: string;
  children: ReactNode;
  dark?: boolean;
  bg?: string;
  className?: string;
}) {
  const base = bg || (dark ? "bg-se-dark" : "bg-se-bg");
  const ink = dark ? "text-white" : "text-se-text";
  const faint = dark ? "text-white/45" : "text-se-muted";
  const rule = dark ? "bg-white/15" : "bg-se-border";
  return (
    <section className={`page ${base} ${ink} ${className}`}>
      <div className={`absolute top-[11mm] left-[18mm] right-[18mm] flex justify-between items-center font-body text-[0.5rem] uppercase tracking-[0.25em] ${faint}`}>
        <span>Shanti Earth</span>
        <span>{chapter}</span>
      </div>
      <div className={`absolute top-[15mm] left-[18mm] right-[18mm] h-px ${rule}`} />
      <span className={`folio absolute bottom-[11mm] left-1/2 -translate-x-1/2 font-body text-[0.58rem] tracking-[0.3em] ${faint}`} />
      <div className="absolute left-[18mm] right-[18mm] top-[22mm] bottom-[17mm] flex flex-col">{children}</div>
    </section>
  );
}

function Divider({
  num,
  kicker,
  title,
  intro,
  image,
  pos = "object-center",
}: {
  num: string;
  kicker: string;
  title: ReactNode;
  intro: string;
  image: string;
  pos?: string;
}) {
  return (
    <section className="page bg-se-dark text-white">
      <Img src={image} alt="" className={pos} />
      {/* lighter base tint + a soft centre vignette: photo edges stay bright, text stays legible */}
      <div className="absolute inset-0 bg-[#1A1B1F]/34" />
      <Vignette strength={0.5} />
      <Contours className="absolute bottom-0 left-0 w-full h-[44mm] text-white" opacity={0.16} />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-[26mm]">
        <Mark className="w-[13mm] h-[13mm] text-se-accent mb-9" />
        <Eyebrow className="text-white/70 mb-6">{kicker}</Eyebrow>
        <p className="font-display italic text-se-accent text-2xl mb-3">{num}</p>
        <h2 className="font-display text-[3.4rem] leading-[1.02] mb-7 drop-shadow-[0_1px_12px_rgba(0,0,0,0.4)]">{title}</h2>
        <p className="font-body font-light text-white/85 text-[1.02rem] max-w-[125mm] leading-[1.7]">{intro}</p>
      </div>
    </section>
  );
}

function Stat({ figure, label }: { figure: string; label: string }) {
  return (
    <div className="text-center">
      <p className="font-display text-[2.5rem] leading-none text-se-accent">{figure}</p>
      <p className="font-body text-[0.62rem] uppercase tracking-[0.16em] text-se-muted mt-2 leading-snug">{label}</p>
    </div>
  );
}

function Caption({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/55 to-transparent" />
      <span className="absolute bottom-2.5 left-3 right-3 font-body text-[0.6rem] uppercase tracking-[0.12em] text-white/90">
        {children}
      </span>
    </>
  );
}

/* ----------------------------------------------------------------- document */

export default function Brochure() {
  return (
    <div className="brochure bg-se-bg text-se-text">
      <style>{`
        @page { size: A4; margin: 0; }
        html, body { margin: 0; padding: 0; background: #1A1B1F; }
        .brochure { width: 210mm; margin: 0 auto; counter-reset: folio; }
        .page {
          position: relative; width: 210mm; height: 297mm;
          overflow: hidden; box-sizing: border-box;
          break-after: page; page-break-after: always; counter-increment: folio;
        }
        .page:last-child { break-after: auto; page-break-after: auto; }
        .folio::before { content: counter(folio); }
        .dropcap::first-letter {
          font-family: var(--font-cormorant), serif; font-weight: 600; font-style: italic;
          font-size: 3.5em; line-height: 0.8; float: left; margin: 0.02em 0.09em 0 0;
          color: var(--color-se-accent);
        }
      `}</style>

      {/* ═══════════════ 1 · COVER ═══════════════ */}
      <section className="page bg-se-dark text-white">
        <Img src="/images/hero-sunrise-through-windows.jpg" alt="Sunrise through the windows of a farmhouse room" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1B1F]/45 via-transparent to-[#1A1B1F]/80" />
        <div className="absolute inset-[10mm] border border-white/25" />

        <div className="absolute top-[20mm] left-0 right-0 flex flex-col items-center">
          <Mark className="w-[15mm] h-[15mm] text-white/90 mb-4" />
          <Eyebrow className="text-white/75">Est. on abandoned farmland, now a forest</Eyebrow>
        </div>

        <div className="absolute bottom-[26mm] left-0 right-0 px-[24mm] text-center">
          <h1 className="font-display italic font-bold text-[5.2rem] leading-[0.95] mb-6 drop-shadow-[0_2px_18px_rgba(0,0,0,0.45)]">Shanti Earth</h1>
          <div className="w-14 h-px bg-se-accent mx-auto mb-6" />
          <p className="font-display text-[1.55rem] leading-snug text-white mb-3 drop-shadow-[0_1px_10px_rgba(0,0,0,0.5)]">
            A perma-retreat in the hills of the Western Ghats
          </p>
          <Eyebrow className="text-white/75">
            Nellivarai · Kodaikanal · Tamil Nadu · Stays of weeks and months
          </Eyebrow>
        </div>
      </section>

      {/* ═══════════════ 2 · EPIGRAPH ═══════════════ */}
      <section className="page bg-se-dark text-white flex items-center justify-center">
        <Img src="/images/land-clouds-valley.jpg" alt="Cloud moving over the layered ridges of the valley" />
        <div className="absolute inset-0 bg-[#1A1B1F]/48" />
        <Vignette strength={0.5} />
        <div className="relative text-center px-[30mm]">
          <p className="font-display italic text-[2.6rem] leading-[1.4] text-white drop-shadow-[0_1px_14px_rgba(0,0,0,0.5)]">
            Walk in, slow down,
            <br />
            and feel the earth.
          </p>
          <div className="w-12 h-px bg-se-accent mx-auto my-8" />
          <Eyebrow className="text-white/70">The whole of it, in six words</Eyebrow>
        </div>
      </section>

      {/* ═══════════════ 3 · CONTENTS ═══════════════ */}
      <Frame chapter="Contents">
        <h2 className="font-display text-[3rem] leading-none mb-3">Contents</h2>
        <p className="font-body font-light text-se-muted text-[0.95rem] leading-relaxed max-w-[130mm] mb-10">
          A short book about a small place. What it is, where it is, the shape of
          a day, the people who hold it, and how you might come to stay.
        </p>
        <ul className="space-y-0 font-body text-se-text">
          {[
            ["", "Welcome", "4"],
            ["I", "The Place", "5"],
            ["II", "The Land", "8"],
            ["III", "The Days", "15"],
            ["IV", "The Work", "18"],
            ["V", "The People", "23"],
            ["VI", "Staying", "28"],
            ["VII", "Practical Matters", "36"],
            ["", "Rates", "40"],
            ["", "How to begin", "41"],
          ].map(([num, title, pg]) => (
            <li key={title} className="flex items-baseline gap-4 py-[2.6mm] border-t border-se-border">
              <span className="font-display italic text-se-accent text-lg w-[10mm]">{num}</span>
              <span className="font-display text-[1.4rem] flex-1">{title}</span>
              <span className="font-body text-se-muted text-sm tracking-widest">{pg}</span>
            </li>
          ))}
        </ul>
        <div className="mt-auto flex items-center gap-4">
          <Contours className="h-[16mm] w-[70mm] text-se-sage" opacity={0.5} />
          <Eyebrow className="text-se-muted">Shanti Earth · a living experiment</Eyebrow>
        </div>
      </Frame>

      {/* ═══════════════ 4 · WELCOME ═══════════════ */}
      <Frame chapter="Welcome">
        <Eyebrow className="text-se-muted mb-4">A note before you come</Eyebrow>
        <h2 className="font-display text-[2.8rem] leading-[1.05] mb-8">Dear friend,</h2>
        <div className="grid grid-cols-[1fr_52mm] gap-10 flex-1">
          <div className="space-y-4 font-body font-light text-se-muted text-[0.93rem] leading-[1.85]">
            <p className="dropcap text-se-text">
              When I first came to this hillside, the land was slowly healing but
              overgrown with invasive species, trees dying out, and years of
              chemical farming had left the soil depleted, leading to frequent
              landslides. I was tired too, in my own way, after a life spent first
              as an engineer and then behind a camera. I came looking for a
              different way to live, and the land gave me one.
            </p>
            <p>
              Nearly ten years on, the trees we planted give shade. Mushrooms
              grow from fallen wood. The soil holds water again, and birds we
              had not seen in years have returned. Shanti Earth is not finished,
              and it never will be. That is rather the point.
              At shanti earth, it is a space to cultivate human beings through
              experiencing the natural abundance.
            </p>
            <p>
              We open our gates to people who want to live close to all of this
              for a while, to unlearn a little and to fall back into step with
              the pace of nature. Not as tourists, but as fellow travellers. You
              will wake early, practise, eat well, put your hands in the earth,
              and sleep deeply. You will not be entertained. You may, instead,
              feel something settle.
            </p>
            <p>If that calls to you, read on. And then write to us.</p>
            <p className="font-display italic text-se-text text-xl pt-2">With warmth, Vinay</p>
          </div>
          <div>
            <div className="relative w-full h-[64mm] rounded-sm overflow-hidden">
              <Img src="/images/host-vinay-candid.jpg" alt="Vinay in the forest, holding a leaf" className="object-[50%_30%]" />
            </div>
            <p className="font-body text-[0.62rem] uppercase tracking-[0.14em] text-se-muted mt-2 leading-snug">
              Vinay Parade, founder and steward of Shanti Earth
            </p>
          </div>
        </div>
      </Frame>

      {/* ═══════════════ 5 · DIVIDER I ═══════════════ */}
      <Divider
        num="I"
        kicker="Chapter one"
        title="The Place"
        intro="Not a retreat, a resort, or a co-working space in disguise. A living experiment in a quieter, more grounded way of being."
        image="/images/mood-sunrise-farm.jpg"
      />

      {/* ═══════════════ 6 · WHAT THIS IS ═══════════════ */}
      <Frame chapter="The Place">
        <Eyebrow className="text-se-muted mb-4">What this is</Eyebrow>
        <h2 className="font-display text-[2.9rem] leading-[1.04] mb-7">
          Not a retreat. <em>A rhythm.</em>
        </h2>
        <div className="grid grid-cols-2 gap-9 flex-1">
          <div className="space-y-4 font-body font-light text-se-muted text-[0.93rem] leading-[1.85]">
            <p className="dropcap text-se-text">
              Shanti Earth is not a yoga retreat. It is not a wellness resort. It
              is not a co-working space hidden in the hills. It is a living
              experiment in a different way of being.
            </p>
            <p>
              Tucked into the mountains outside Prakashpuram in Nellivarai, it is
              part farm, part forest, part community, part practice space. Daily
              life turns on
              simple things: movement, meditation, meaningful work, food from the
              land, the slow business of restoring an ecosystem, good
              conversation, rest, and the changing moods of the weather.
            </p>
            <p>
              People come for many reasons. Some arrive exhausted. Some are
              looking for direction. Some want to go deeper into their practice.
              Others just want to spend time somewhere real. What they find is
              not a programme but a rhythm.
            </p>
          </div>
          <div className="flex flex-col">
            <div className="relative w-full h-[92mm] rounded-sm overflow-hidden mb-5">
              <Img src="/images/hero-valley-panorama.jpg" alt="Trees and the valley below the farm" />
            </div>
            <blockquote className="border-l-2 border-se-accent pl-5">
              <p className="font-display italic text-[1.4rem] leading-[1.35] text-se-text">
                Come long enough to remember what life feels like when it is not
                organised around urgency.
              </p>
            </blockquote>
          </div>
        </div>
      </Frame>

      {/* ═══════════════ 7 · THE STORY OF THE LAND ═══════════════ */}
      <Frame chapter="The Place">
        <Eyebrow className="text-se-muted mb-4">The story of the land</Eyebrow>
        <h2 className="font-display text-[2.9rem] leading-[1.04] mb-7">
          From abandoned farms to <em>a young food forest.</em>
        </h2>
        <div className="grid grid-cols-[1.05fr_1fr] gap-9 flex-1">
          <div className="relative rounded-sm overflow-hidden">
            <Img src="/images/host-vinay-with-soil.webp" alt="Vinay holding a handful of dark compost" />
          </div>
          <div className="space-y-4 font-body font-light text-se-muted text-[0.9rem] leading-[1.8]">
            <p>
              For most of a decade, Vinay and the community around him have been
              turning abandoned, chemically damaged land into a developing food
              forest. The method is myco-permaculture: working with fungi, which
              are the quiet engine of healthy soil, and planting in layers the
              way a forest does, so the system can begin to feed and water
              itself.
            </p>
            <p>
              Terraces were shaped by hand. Trees went in where there was little
              shade. Compost was built, water was slowed and held, and slowly the
              ground came back to life. There are perhaps five more years of
              patient work before the ecosystem can largely sustain itself.
            </p>
            <p>
              We farm with almost no outside inputs. The aim is not a tidy
              plantation but a forest that feeds people and itself. When you
              stay, you arrive in the middle of that story, and for a while you
              become part of it.
            </p>
          </div>
        </div>
        <div className="mt-7 pt-6 border-t border-se-border grid grid-cols-6 gap-3">
          <Stat figure="10" label="acres revived" />
          <Stat figure="~10" label="years of work" />
          <Stat figure="5" label="cottages & cabins" />
          <Stat figure="15" label="guests at most" />
          <Stat figure="3" label="meals a day" />
          <Stat figure="365" label="days in abundance" />
        </div>
      </Frame>

      {/* ═══════════════ 8 · DIVIDER II ═══════════════ */}
      <Divider
        num="II"
        kicker="Chapter two"
        title="The Land"
        intro="The Western Ghats are among the oldest mountains on Earth. Shanti Earth does not sit beside this landscape. It sits within it."
        image="/images/misty-hills.jpg"
      />

      {/* ═══════════════ 9 · THE WESTERN GHATS ═══════════════ */}
      <Frame chapter="The Land" dark>
        <Eyebrow className="text-se-accent mb-4">The Western Ghats</Eyebrow>
        <h2 className="font-display italic text-[3.1rem] leading-[1.02] mb-7 text-white">
          Older even than the Himalayas.
        </h2>
        <div className="relative h-[105mm] rounded-sm overflow-hidden mb-7">
          <Img src="/images/place-distant-mountains.webp" alt="Layered misty mountains of the Western Ghats" />
        </div>
        <div className="grid grid-cols-2 gap-9 font-body font-light text-white/80 text-[0.9rem] leading-[1.8]">
          <p>
            These hills are one of the planet's great living libraries, one of
            the top ten biodiversity hotspots in the world, fed by the monsoon
            and wrapped in cloud for much of the year. Forests cling to the
            slopes. Rain arrives
            without warning. The seasons are marked less by the calendar than by
            flowering trees, migrating birds, and mushrooms pushing up from
            fallen wood.
          </p>
          <p>
            Shanti Earth sits inside this older world. Step off the veranda and
            you are within it: the mist, the birdsong, the steep green going down
            to the plains. It is the kind of place that asks you to pay
            attention.
          </p>
        </div>
      </Frame>

      {/* ═══════════════ 10 · WE ARE GUESTS HERE (GAUR) ═══════════════ */}
      <Frame chapter="The Land">
        <Eyebrow className="text-se-muted mb-4">The forest was here first</Eyebrow>
        <h2 className="font-display text-[2.9rem] leading-[1.04] mb-6">
          We are <em>guests here.</em>
        </h2>
        <div className="relative h-[98mm] rounded-sm overflow-hidden mb-6">
          <Img src="/images/wild-gaur.jpg" alt="An Indian gaur at the edge of the forest" className="object-[44%_62%] scale-[1.04]" />
          <Caption>The Indian gaur, the great wild ox of these hills</Caption>
        </div>
        <div className="grid grid-cols-2 gap-9 font-body font-light text-se-muted text-[0.9rem] leading-[1.8]">
          <p>
            Now and then a gaur moves through the trees at the edge of the land:
            the great wild ox of these mountains, and among the largest wild
            cattle anywhere on Earth. Dark, unhurried, and entirely unbothered by
            us, it has a way of rearranging your sense of who the hillside really
            belongs to.
          </p>
          <p>
            These animals matter here, not least to the Adivasi peoples who have
            lived in these forests far longer than any of us and revere the bison
            as a deity. We keep our
            distance, keep the nights quiet, and count it a good day when one
            passes through. This is their forest. We are the visitors.
          </p>
        </div>
      </Frame>

      {/* ═══════════════ 11 · BIODIVERSITY ═══════════════ */}
      <Frame chapter="The Land">
        <Eyebrow className="text-se-muted mb-4">The neighbours</Eyebrow>
        <h2 className="font-display text-[2.9rem] leading-[1.04] mb-6">
          The forest carries on <em>its own ancient life.</em>
        </h2>
        <p className="font-body font-light text-se-muted text-[0.92rem] leading-[1.8] max-w-[150mm] mb-6">
          Birds call from the canopy. Giant squirrels move through the trees.
          Deer, wild boar, and gaur still roam these hills. You are one creature
          among many, and that is a fine thing to remember.
        </p>
        <div className="grid grid-cols-4 gap-3 flex-1">
          <div className="relative col-span-2 row-span-1 rounded-sm overflow-hidden">
            <Img src="/images/moth-atlas.jpg" alt="An Atlas moth" />
            <Caption>Atlas moth, among the largest in the world</Caption>
          </div>
          <div className="relative col-span-2 rounded-sm overflow-hidden">
            <Img src="/images/trekking-river.jpg" alt="Walkers crossing a river" />
            <Caption>A walk through the surrounding hills</Caption>
          </div>
          <div className="relative col-span-2 rounded-sm overflow-hidden">
            <Img src="/images/land-forest-path.jpg" alt="A path through the forest" />
            <Caption>Forest paths, going nowhere in particular</Caption>
          </div>
          <div className="relative col-span-2 rounded-sm overflow-hidden">
            <Img src="/images/stars-night-cottage.jpg" alt="Stars over the cottage at night" />
            <Caption>Dark skies, when the mist allows</Caption>
          </div>
        </div>
      </Frame>

      {/* ═══════════════ 12 · BREATHING — CLOUD INVERSION ═══════════════ */}
      <section className="page bg-se-dark text-white">
        <Img src="/images/stay-cottage-view.jpg" alt="A sea of cloud filling the valley below the hills" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1B1F]/80 via-transparent to-[#1A1B1F]/15" />
        <span className="folio absolute bottom-[11mm] left-1/2 -translate-x-1/2 font-body text-[0.58rem] tracking-[0.3em] text-white/55" />
        <div className="absolute left-[24mm] right-[24mm] bottom-[24mm]">
          <Eyebrow className="text-white/70 mb-4">The Western Ghats</Eyebrow>
          <p className="font-display italic text-[2.3rem] leading-[1.32] max-w-[150mm] drop-shadow-[0_1px_14px_rgba(0,0,0,0.55)]">
            Some mornings the cloud rises out of the plains and fills the whole
            valley, and for an hour the hills become islands.
          </p>
        </div>
      </section>

      {/* ═══════════════ 13 · COLOURS OF THE PLACE ═══════════════ */}
      <Frame chapter="The Land">
        <Eyebrow className="text-se-muted mb-4">Colour, everywhere you look</Eyebrow>
        <h2 className="font-display text-[2.9rem] leading-[1.04] mb-3">
          A green hillside is <em>never only green.</em>
        </h2>
        <p className="font-body font-light text-se-muted text-[0.92rem] leading-[1.8] max-w-[150mm] mb-6">
          Look closer and the place keeps showing its hand: passion-flowers and
          wild blossom, turmeric and ginger pulled orange from the soil,
          strawberries in their short season, chillies and greens for the pot.
          This is a corner of the world that has never been shy about colour.
        </p>
        <div className="grid grid-cols-4 grid-rows-2 gap-3 flex-1">
          <div className="relative col-span-2 row-span-2 rounded-sm overflow-hidden">
            <Img src="/images/flora-passionflower.jpg" alt="A passion flower" />
            <Caption>Passion-flower, grown along the fences</Caption>
          </div>
          <div className="relative rounded-sm overflow-hidden">
            <Img src="/images/food-veggies.jpg" alt="A vivid plate of farm vegetables" />
            <Caption>Straight from the pot</Caption>
          </div>
          <div className="relative rounded-sm overflow-hidden">
            <Img src="/images/food-strawberry.jpg" alt="Strawberries grown on the hill" />
            <Caption>Hill strawberries</Caption>
          </div>
          <div className="relative rounded-sm overflow-hidden">
            <Img src="/images/flora-blossom.jpg" alt="Wild blossom" />
            <Caption>Wild blossom</Caption>
          </div>
          <div className="relative rounded-sm overflow-hidden">
            <Img src="/images/flora-red.jpg" alt="Red flowers against the mist" />
            <Caption>Hill flowers</Caption>
          </div>
        </div>
      </Frame>

      {/* ═══════════════ 14 · MICROCLIMATE ═══════════════ */}
      <Frame chapter="The Land">
        <div className="grid grid-cols-2 gap-10 flex-1 items-center">
          <div className="relative h-full rounded-sm overflow-hidden">
            <Img src="/images/balcony-sunset.jpg" alt="A chair on the balcony as the light goes" />
          </div>
          <div>
            <Eyebrow className="text-se-muted mb-4">The microclimate</Eyebrow>
            <h2 className="font-display text-[2.7rem] leading-[1.06] mb-7">
              Four seasons <em>in an afternoon.</em>
            </h2>
            <div className="space-y-4 font-body font-light text-se-muted text-[0.92rem] leading-[1.85]">
              <p>
                Shanti Earth sits in its own gentle weather. It is cooler than
                the plains below, and rain falls in some form through much of the
                year, which is what keeps it so green.
              </p>
              <p>
                A single day can move through sunshine, cloud, mist, and a
                passing shower, then clear again by evening. There is no harsh
                season and no truly bad time to come. Bring a warm layer and
                something for the rain, and let the sky do as it pleases.
              </p>
              <p className="font-display italic text-se-text text-lg pt-1">
                We are open all year round.
              </p>
            </div>
          </div>
        </div>
      </Frame>

      {/* ═══════════════ 15 · DIVIDER III ═══════════════ */}
      <Divider
        num="III"
        kicker="Chapter three"
        title="The Days"
        intro="A shape, not a timetable. Quiet hours at either end, good food, and a long, unhurried middle that is yours."
        image="/images/land-ridges.jpg"
        pos="object-[50%_60%]"
      />

      {/* ═══════════════ 16 · A DAY HERE ═══════════════ */}
      <Frame chapter="The Days">
        <Eyebrow className="text-se-muted mb-4">The rhythm</Eyebrow>
        <h2 className="font-display text-[2.9rem] leading-[1.04] mb-7">A day here.</h2>
        <div className="grid grid-cols-[58mm_1fr] gap-10 flex-1 items-start">
          <div className="flex flex-col items-center pt-2">
            <DayWheel className="w-[52mm] h-[52mm]" />
            <p className="font-body text-[0.62rem] uppercase tracking-[0.14em] text-se-muted mt-5 text-center leading-relaxed">
              First light to dark,
              <br />
              held by two quiet hours
            </p>
          </div>
          <div className="space-y-[2.6mm]">
            {[
              ["Before light", "Mist in the valley, the forest waking. A terrace, a shawl, and the sound of the hills beginning the day."],
              ["7:30 – 9:00", "The hall is open for practice. Self-guided most of the year, taught when a teacher is in residence."],
              ["9:00 – 9:30", "A short community check-in: a little about the day ahead, and a quiet moment for reflection or to share."],
              ["10:00", "Breakfast is served. South Indian, warm, simple, and seasonal, with tea and coffee on the house."],
              ["The long middle", "Your own hours. Work, write, rest, walk, or simply be quiet. WiFi is available."],
              ["1:30 – 2:30", "Lunch, together at the table. Warm, simple, and seasonal, drawn from the farm."],
              ["Afternoon", "The land. Planting, foraging, mushrooms, cooking, building, learning, as the day calls for it."],
              ["5:30", "The hall opens again. Sit, breathe, or take a gentle walk as the light goes."],
              ["Dinner", "Light, warm, and shared, before the dark comes down over the hills."],
              ["After dark", "Cottage lights, the forest close, stars when the mist allows. The conversations that matter."],
            ].map(([t, b]) => (
              <div key={t} className="flex gap-4 border-t border-se-border pt-[2.2mm]">
                <span className="font-body text-[0.6rem] font-medium uppercase tracking-wide text-se-accent w-[26mm] flex-none pt-1">{t}</span>
                <span className="font-body font-light text-se-text/85 text-[0.86rem] leading-[1.55]">{b}</span>
              </div>
            ))}
          </div>
        </div>
      </Frame>

      {/* ═══════════════ 17 · PRACTICE ═══════════════ */}
      <Frame chapter="The Days">
        <div className="grid grid-cols-2 gap-10 flex-1 items-start">
          <div>
            <Eyebrow className="text-se-muted mb-4">Practice</Eyebrow>
            <h2 className="font-display text-[2.7rem] leading-[1.07] mb-7">
              Something to <em>return to.</em>
            </h2>
            <div className="space-y-4 font-body font-light text-se-muted text-[0.92rem] leading-[1.85]">
              <p>
                The day opens with practice and closes with it. The hall is
                unlocked at 7:30 and again at 5:30, a light-filled room that
                looks straight out over the hills, and those hours are held
                whether or not there is anyone at the front of it.
              </p>
              <p>
                Much of the year the practice is your own: yoga, pranayama,
                meditation, a slow stretch, a quiet sit. The approach this place
                was built on is simple and inward, less about how the body looks
                and more about how it feels to inhabit one with steadiness and
                breath.
              </p>
              <p className="font-display italic text-se-text text-lg">
                You do not need to arrive flexible, advanced, or spiritual. You
                only need to arrive honestly.
              </p>
              <p>
                Evenings are quieter: meditation, breathwork, contemplative
                movement, or simply sitting while the day settles. And if
                practice is not what you need, take the path down through the
                trees instead. A gentle walk as the valley cools is its own kind
                of practice, and the hills repay the attention.
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-4 h-full">
            <div className="relative rounded-sm overflow-hidden h-[122mm] flex-none">
              <Img src="/images/practice-hall-portrait.jpg" alt="The yoga hall, mountains rising through its tall arched windows" className="object-[50%_45%]" />
            </div>
            {/* Said plainly: the hours are fixed, the teaching is not. */}
            <div className="rounded-sm border border-se-border bg-se-bg-alt/60 p-6">
              <Eyebrow className="text-se-accent mb-3">
                Guided, or your own
              </Eyebrow>
              <div className="space-y-3 font-body font-light text-se-muted text-[0.82rem] leading-[1.7]">
                <p>
                  When a yoga teacher is in residence, the morning and evening
                  hours become guided classes. It happens, and it is a gift when
                  it does, but it is a season rather than a promise.
                </p>
                <p>
                  The rest of the time the hall is simply open, and we would
                  recommend self-guided practice, or trading the hour for a
                  gentle walk through the forest and the terraces.
                </p>
                <p className="text-se-text">
                  Michael, who shaped the practice here, is at Shanti Earth for
                  part of the year rather than all of it, and offers his
                  one-to-one sessions when he is in residence. Tell us your
                  dates and we will tell you honestly what to expect.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Frame>

      {/* ═══════════════ 18 · DIVIDER IV ═══════════════ */}
      <Divider
        num="IV"
        kicker="Chapter four"
        title="The Work"
        intro="Karma yoga, as it is understood here: taking part in the care of something larger than yourself. Fungi, soil, forest, and food."
        image="/images/work-the-farm.jpg"
      />

      {/* ═══════════════ 19 · LEARN BY LIVING ═══════════════ */}
      <Frame chapter="The Work">
        <Eyebrow className="text-se-muted mb-4">Learn by living</Eyebrow>
        <h2 className="font-display text-[2.9rem] leading-[1.04] mb-7">
          Not a workshop. <em>A way of taking part.</em>
        </h2>
        <div className="grid grid-cols-[1fr_1.05fr] gap-9 flex-1">
          <div className="space-y-4 font-body font-light text-se-muted text-[0.92rem] leading-[1.85]">
            <p className="dropcap text-se-text">
              You do not come here to attend a course. You come to take part in a
              living system, at whatever depth suits you. Some days that means an
              hour of mulching. Some days it means a long afternoon learning to
              read the soil with Vinay.
            </p>
            <p>
              Nothing is compulsory and nothing is performed for show. This is
              karma yoga as it is understood here: caring for something larger
              than yourself, and being changed a little by the caring.
            </p>
            <p>
              Over the pages that follow are the threads you might pick up:
              fungi, soil and the food forest, foraging, and the life of the
              kitchen.
            </p>
          </div>
          <div className="relative rounded-sm overflow-hidden">
            <Img src="/images/place-farm-and-valley.jpg" alt="Terraced food forest dropping into the valley" />
          </div>
        </div>
      </Frame>

      {/* ═══════════════ 20 · FUNGI ═══════════════ */}
      <Frame chapter="The Work">
        <Eyebrow className="text-se-muted mb-4">Fungi and restoration</Eyebrow>
        <h2 className="font-display text-[2.9rem] leading-[1.04] mb-6">
          The quiet engine of <em>a living soil.</em>
        </h2>
        <div className="grid grid-cols-3 gap-3 h-[80mm] mb-6">
          <div className="relative rounded-sm overflow-hidden">
            <Img src="/images/work-wood-mushrooms.jpg" alt="Wild mushrooms on fallen wood" />
            <Caption>Wild, on fallen wood</Caption>
          </div>
          <div className="relative rounded-sm overflow-hidden">
            <Img src="/images/mushrooms-closeup.jpg" alt="Mushrooms in cultivation" />
            <Caption>In cultivation</Caption>
          </div>
          <div className="relative rounded-sm overflow-hidden">
            <Img src="/images/oyster-mushrooms.jpg" alt="King oyster mushrooms" />
            <Caption>King oyster, for the pot</Caption>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-9 font-body font-light text-se-muted text-[0.92rem] leading-[1.85]">
          <p>
            The kindness of mother earth sits at the heart of Vinay's approach to
            restoration, along with patience, hard work, and surrender. Their
            fine threads, the mycelium, knit the soil together, break down dead
            wood, and feed the trees through roots you cannot see. Learn the
            craft of it: preparing spawn and substrate, tending growbags, and
            reading the flush of a healthy bed.
          </p>
          <p>
            In the kitchen, the same mushrooms become supper: oyster, king
            oyster, the pink ones that look like coral, and lion's mane. Humble
            work, extraordinary biology, and a direct line from the log to the
            plate.
          </p>
        </div>
      </Frame>

      {/* ═══════════════ 21 · SOIL, WATER, FOREST ═══════════════ */}
      <Frame chapter="The Work">
        <div className="grid grid-cols-2 gap-10 flex-1 items-center">
          <div className="grid grid-rows-2 gap-3 h-full">
            <div className="relative rounded-sm overflow-hidden">
              <Img src="/images/avocado-harvest.jpg" alt="Freshly harvested avocados" />
            </div>
            <div className="relative rounded-sm overflow-hidden">
              <Img src="/images/place-farm-garden-valley.jpg" alt="Terraced gardens above the valley" />
            </div>
          </div>
          <div>
            <Eyebrow className="text-se-muted mb-4">Soil, water and the food forest</Eyebrow>
            <h2 className="font-display text-[2.6rem] leading-[1.07] mb-6">
              Planting the way <em>a forest does.</em>
            </h2>
            <div className="space-y-4 font-body font-light text-se-muted text-[0.9rem] leading-[1.8]">
              <p>
                A food forest grows in layers: tall trees, smaller ones beneath,
                shrubs, herbs, roots, and climbers, each doing a job. Together
                they hold the slope, shade the ground, and feed the soil so it
                needs less and less from us.
              </p>
              <p>
                Much of the work is patient and unglamorous: compost turned,
                mulch laid down, water slowed and held on the contour, young
                trees tended through their first dry months. You will learn how
                a hillside is coaxed back to abundance, and lend a hand in it.
              </p>
              <p>Banana, avocado, blueberry, citrus, and more, all finding their place.</p>
            </div>
          </div>
        </div>
      </Frame>

      {/* ═══════════════ 22 · THE KITCHEN & THE TABLE ═══════════════ */}
      <Frame chapter="The Work">
        <Eyebrow className="text-se-muted mb-4">The kitchen and the table</Eyebrow>
        <h2 className="font-display text-[2.9rem] leading-[1.04] mb-5">
          Food is how most people <em>meet the land.</em>
        </h2>
        <div className="grid grid-cols-[1fr_1fr] gap-9 mb-6">
          <p className="font-body font-light text-se-muted text-[0.9rem] leading-[1.8]">
            Most days, everyone eats together. Three simple, village-style South
            Indian vegetarian meals, cooked over wood and flame by Rani Akka and
            Nikhita and carried to the communal table at Sakshi, the house at the
            heart of the day's gathering. Dosai and idli at their best, podis
            ground fresh, pickles and ferments put up in season, and whatever the
            farm is giving that week.
          </p>
          <p className="font-body font-light text-se-muted text-[0.9rem] leading-[1.8]">
            Sit near the kitchen a while and you pick up things no recipe holds: how
            to judge a tempering by its sound, which leaf to add and when, why the
            simplest plate can be the most nourishing. Tea and coffee are on the
            house at breakfast, and the kettle is rarely cold.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-3 flex-1">
          <div className="relative rounded-sm overflow-hidden">
            <Img src="/images/cooking-traditional.jpg" alt="Cooking over a traditional wood fire" className="object-top" />
            <Caption>Cooked over wood and flame</Caption>
          </div>
          <div className="relative rounded-sm overflow-hidden">
            <Img src="/images/food-idli.jpg" alt="A bowl of fresh steamed idli" />
            <Caption>Idli, fresh from the steamer</Caption>
          </div>
          <div className="relative rounded-sm overflow-hidden">
            <Img src="/images/stay-dining-view.jpg" alt="The communal table looking out over the hills" />
            <Caption>The table, looking out</Caption>
          </div>
        </div>
      </Frame>

      {/* ═══════════════ 23 · DIVIDER V ═══════════════ */}
      <Divider
        num="V"
        kicker="Chapter five"
        title="The People"
        intro="You are not arriving at a retreat run by a company. You are arriving in a living community, shaped by the few who keep it and everyone who passes through."
        image="/images/life-hike.jpg"
        pos="object-[50%_40%]"
      />

      {/* ═══════════════ 24 · VINAY ═══════════════ */}
      <Frame chapter="The People">
        <Eyebrow className="text-se-muted mb-4">Founder · Land steward · Host</Eyebrow>
        <h2 className="font-display text-[3rem] leading-none mb-7">Vinay Parade</h2>
        <div className="grid grid-cols-[64mm_1fr] gap-10 flex-1">
          <div className="relative h-[150mm] rounded-sm overflow-hidden">
            <Img src="/images/host-vinay-portrait.jpg" alt="Vinay on the terrace" />
          </div>
          <div className="space-y-4 font-body font-light text-se-muted text-[0.92rem] leading-[1.85]">
            <p className="font-display italic text-se-text text-lg leading-snug">
              Long before Shanti Earth was a place others could visit, a version
              of Vinay arrived who was struggling with the inconsistencies of
              modern life, looking for something real and meaningful to dedicate
              his life towards. It was the raw and untamed forest that inspired
              him to look within for a way to live that nourishes the self, the
              community, and the broader ecosystem of life on the planet.
            </p>
            <p>
              His path ran through engineering, then photography, and finally to
              this hillside and the slow craft of bringing land back to life.
              Nearly everything a guest meets here, the shade, the paths, the
              soil itself, exists because of that question and the years of work
              that followed it.
            </p>
            <p>
              He remains both steward and student of the land, as ready to talk
              fungi at dawn as to sit quietly at dusk. People who spend time with
              him tend to leave thinking a little differently about how a life
              might be lived.
            </p>
            <blockquote className="border-l-2 border-se-accent pl-5 mt-1">
              <p className="font-display italic text-se-text text-[1.15rem] leading-[1.4]">
                Come live and get inspired to create an oasis out of yourself
                wherever you decide to grow roots. Let this be a reminder that the
                determination of even a single person can make a positive impact
                in their lifetime.
              </p>
            </blockquote>
          </div>
        </div>
      </Frame>

      {/* ═══════════════ 25 · MICHAEL ═══════════════ */}
      <Frame chapter="The People">
        <Eyebrow className="text-se-muted mb-4">Yoga · Pranayama · Meditation · Counselling</Eyebrow>
        <h2 className="font-display text-[3rem] leading-none mb-1">Michael</h2>
        <p className="font-display italic text-se-muted text-xl mb-6">Swami Ramarishi</p>
        <div className="grid grid-cols-[1fr_64mm] gap-10 flex-1">
          <div className="space-y-4 font-body font-light text-se-muted text-[0.92rem] leading-[1.85]">
            <p>
              Michael came to this work from South Africa, by way of psychology,
              long practice, and a good deal of time spent in silence. He has held
              space for others for more than twelve years, much of it trained in
              India, in retreat and in study.
            </p>
            <p>
              He shaped the morning and evening practice that still gives the day
              its shape here. When he is in residence he leads the hall and holds
              quiet one-to-one conversations for those who want them. He is steady
              company for anyone in a tender stretch of life, and clear that his
              job is not to hand over answers, only to help you ask better
              questions.
            </p>
            <p className="text-se-text">
              He is at Shanti Earth for part of the year rather than all of it, so
              do ask before you count on finding him. When the hall is unled, the
              same hours stay open for your own practice.
            </p>
            <p>
              His one-to-one work is offered as wellness counselling. It is not a
              replacement for therapy or medical care, and it is charged
              separately from a stay.
            </p>
          </div>
          <div className="relative h-[150mm] rounded-sm overflow-hidden">
            <Img src="/images/michael-portrait.jpg" alt="Michael seated in meditation before tall windows" className="object-[55%_28%]" />
          </div>
        </div>
      </Frame>

      {/* ═══════════════ 26 · NIKHITA & RANI ═══════════════ */}
      <Frame chapter="The People">
        <Eyebrow className="text-se-muted mb-4">The kitchen</Eyebrow>
        <h2 className="font-display text-[2.7rem] leading-[1.05] mb-8">
          The hands that <em>feed the place.</em>
        </h2>
        <div className="grid grid-cols-2 gap-10 flex-1">
          {[
            ["/images/host-nikhita.jpg", "Nikhita Leela", "Kitchen · Nourishment · Hospitality", "Nikhita Leela is the heart of the Shanti Earth kitchen and our unofficial Chief Officer of Good Vibes. She lovingly nourishes the community with wholesome, seasonal meals while creating a warm, welcoming atmosphere that makes every guest feel at home. Whether she's preparing food, sharing a smile, or making sure everyone is cared for, Nikhita brings the quiet magic of hospitality to daily life at Shanti Earth."],
            ["/images/host-rani-akka.jpg", "Rani Akka", "Traditional South Indian cooking", "Akka means elder sister, and for many who pass through Shanti Earth, that is exactly who Rani Akka becomes. She has been part of this place almost since its beginning, carrying the rhythms, recipes, and the wisdom of a lifetime spent cooking with local ingredients and traditional methods. Her dosai and idli have become favourites, but what people remember most is the care with which everything is prepared. Spend an afternoon beside her in the kitchen, and you will come away with more than a recipe."],
          ].map(([img, name, role, bio]) => (
            <div key={name} className="flex flex-col">
              <div className="relative h-[88mm] rounded-sm overflow-hidden mb-4">
                <Img src={img} alt={name} className="object-[50%_18%]" />
              </div>
              <h3 className="font-display text-2xl text-se-text leading-tight">{name}</h3>
              <p className="font-body text-[0.6rem] uppercase tracking-[0.14em] text-se-accent mb-3 mt-1">{role}</p>
              <p className="font-body font-light text-se-muted text-[0.86rem] leading-[1.7]">{bio}</p>
            </div>
          ))}
        </div>
      </Frame>

      {/* ═══════════════ 27 · THE WIDER LIFE ═══════════════ */}
      <Frame chapter="The People">
        <Eyebrow className="text-se-muted mb-4">And everyone else</Eyebrow>
        <h2 className="font-display text-[2.9rem] leading-[1.04] mb-6">
          A household, <em>not a staff.</em>
        </h2>
        <p className="font-body font-light text-se-muted text-[0.92rem] leading-[1.8] max-w-[150mm] mb-6">
          Beyond the few who hold the place are the people who pass through and
          stay a while: long-term guests, friends, the occasional volunteer.
          Evenings tend to gather of their own accord, around shared food and
          unhurried talk. And the animals, it must be said, consider the whole
          hillside theirs.
        </p>
        <div className="grid grid-cols-4 grid-rows-2 gap-3 flex-1">
          <div className="relative col-span-2 row-span-2 rounded-sm overflow-hidden">
            <Img src="/images/life-group.jpg" alt="The whole household gathered outside the house" className="object-[50%_40%]" />
            <Caption>The household, one afternoon</Caption>
          </div>
          <div className="relative rounded-sm overflow-hidden">
            <Img src="/images/life-puppy.jpg" alt="A farm puppy" />
            <Caption>New arrivals</Caption>
          </div>
          <div className="relative rounded-sm overflow-hidden">
            <Img src="/images/life-cat.jpg" alt="A farm cat in the sun" />
            <Caption>The resident committee</Caption>
          </div>
          <div className="relative col-span-2 rounded-sm overflow-hidden">
            <Img src="/images/life-cats.jpg" alt="Cats at home on the windowsill" />
            <Caption>Entirely at home</Caption>
          </div>
        </div>
      </Frame>

      {/* ═══════════════ 28 · DIVIDER VI ═══════════════ */}
      <Divider
        num="VI"
        kicker="Chapter six"
        title="Staying"
        intro="Two earth-built houses, three garden cottages, and a scatter of tents, each opening onto the forest and the valley. Simple, characterful, and quiet."
        image="/images/stay-cottage-outside.jpg"
        pos="object-[50%_55%]"
      />

      {/* ═══════════════ 29 · WHERE YOU'LL STAY ═══════════════ */}
      <Frame chapter="Staying">
        <Eyebrow className="text-se-muted mb-4">Where you'll stay</Eyebrow>
        <h2 className="font-display text-[2.9rem] leading-[1.04] mb-6">
          Two houses, <em>three cottages.</em>
        </h2>
        <div className="relative h-[88mm] rounded-sm overflow-hidden mb-6">
          <Img src="/images/stay-cottages-aerial.jpg" alt="The cottages scattered across the hillside" />
          <Caption>The cottages and houses, scattered down the hillside</Caption>
        </div>
        <div className="grid grid-cols-[1.4fr_1fr] gap-9 flex-1">
          <p className="font-body font-light text-se-muted text-[0.92rem] leading-[1.85]">
            Five places are open to guests, set apart across the slope so each
            keeps its own quiet and its own view. Two are earth-built houses,
            Shanti and Sujata, each with a kitchen of its own for those who like
            to cook. Three are smaller garden cottages, each with an ensuite
            bathroom. And for sleeping closest to the forest, a few thatched tents
            are tucked into the hillside.
          </p>
          <div className="border-l border-se-border pl-6 space-y-3.5 self-center">
            {[
              ["2", "earth-built houses, each with its own kitchen"],
              ["3", "garden cottages, each ensuite"],
              ["A few", "thatched tents, open all year"],
            ].map(([n, l]) => (
              <div key={l}>
                <p className="font-display italic text-se-accent text-[1.7rem] leading-none">{n}</p>
                <p className="font-body font-light text-se-muted text-[0.8rem] leading-snug mt-1">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </Frame>

      {/* ═══════════════ 30 · THE TWO HOUSES ═══════════════ */}
      <Frame chapter="Staying">
        <Eyebrow className="text-se-muted mb-4">The two houses · each with a kitchen</Eyebrow>
        <h2 className="font-display text-[2.9rem] leading-[1.04] mb-7">
          A house <em>of your own.</em>
        </h2>
        <div className="grid grid-cols-2 gap-8 flex-1">
          {[
            {
              name: "Shanti Home",
              imgs: ["/images/stay-shanti-bedroom.jpg", "/images/stay-shanti-exterior.jpg", "/images/stay-shanti-kitchen.jpg"],
              alt: "Inside Shanti Home",
              text: "Earth-walled, with warm wood interiors, a veranda for morning chai, and a kitchen of its own. Room for friends or a small group, and quiet enough to hear the hills.",
            },
            {
              name: "Sujata Home",
              imgs: ["/images/stay-sujata-detail.jpg", "/images/stay-sujata-upstairs.jpg", "/images/stay-sujata-kitchen.jpg"],
              alt: "Inside Sujata Home",
              text: "A larger cob house, hand-shaped, its walls set with coloured glass that throws light across the room. An upstairs catches the valley, and it too has its own kitchen.",
            },
          ].map((h) => (
            <div key={h.name} className="flex flex-col">
              <div className="relative h-[84mm] rounded-sm overflow-hidden mb-2">
                <Img src={h.imgs[0]} alt={h.alt} />
              </div>
              <div className="grid grid-cols-2 gap-2 h-[50mm] mb-4">
                <div className="relative rounded-sm overflow-hidden">
                  <Img src={h.imgs[1]} alt={h.alt + " exterior"} />
                </div>
                <div className="relative rounded-sm overflow-hidden">
                  <Img src={h.imgs[2]} alt={h.alt + " kitchen"} />
                </div>
              </div>
              <h3 className="font-display italic text-2xl text-se-text mb-2">{h.name}</h3>
              <p className="font-body font-light text-se-muted text-[0.85rem] leading-[1.65]">{h.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 pt-5 border-t border-se-border font-body font-light text-se-muted text-[0.85rem] leading-[1.7] max-w-[165mm]">
          You are welcome to cook for yourselves in either house. Let us know a
          little ahead and we will help arrange whatever you need from the farm
          and the village.
        </p>
      </Frame>

      {/* ═══════════════ 31 · GARDEN COTTAGES + TENTS ═══════════════ */}
      <Frame chapter="Staying">
        <Eyebrow className="text-se-muted mb-4">The garden cottages</Eyebrow>
        <h2 className="font-display text-[2.9rem] leading-[1.04] mb-6">
          Three rooms that <em>open to the valley.</em>
        </h2>
        <div className="grid grid-cols-3 gap-4 h-[82mm] mb-5">
          {[
            ["/images/stay-cottage-exterior.jpg", "Set into the garden"],
            ["/images/stay-cottage-bed.jpg", "Simple, characterful rooms"],
            ["/images/stay-cottage-balcony-view.jpg", "A balcony into the green"],
          ].map(([img, cap]) => (
            <div key={img} className="relative rounded-sm overflow-hidden">
              <Img src={img} alt={cap} />
              <Caption>{cap}</Caption>
            </div>
          ))}
        </div>
        <p className="font-body font-light text-se-muted text-[0.88rem] leading-[1.75] max-w-[168mm] mb-6">
          Three cottages set into the garden, each with an ensuite bathroom and a
          balcony looking straight into the green. They have no kitchen inside,
          by design: meals are shared together, and there is a simple camping
          kitchen nearby for anyone who wants to cook. Good for one, a couple, or
          two friends who do not mind the quiet.
        </p>
        <div className="grid grid-cols-[1fr_1.5fr] gap-8 items-center mt-auto border-t border-se-border pt-6">
          <div>
            <Eyebrow className="text-se-muted mb-3">Under canvas</Eyebrow>
            <p className="font-body font-light text-se-muted text-[0.86rem] leading-[1.75]">
              And for sleeping closest to the forest, a few thatched tents are
              tucked into the hillside, open all year. There is no better way to
              wake with the birds.
            </p>
          </div>
          <div className="relative h-[40mm] rounded-sm overflow-hidden">
            <Img src="/images/accommodation-tent-camping.jpg" alt="Thatched tents on the hillside" />
          </div>
        </div>
      </Frame>

      {/* ═══════════════ 32 · SETTLING IN ═══════════════ */}
      <Frame chapter="Staying">
        <div className="grid grid-cols-2 gap-10 items-center mb-7">
          <div className="relative h-[92mm] rounded-sm overflow-hidden">
            <Img src="/images/diary-window.jpg" alt="A notebook by a window with a view of the hills" />
          </div>
          <div>
            <Eyebrow className="text-se-muted mb-4">Work and rest</Eyebrow>
            <h2 className="font-display text-[2.5rem] leading-[1.08] mb-5">
              Bring your work. <em>Let the place change it.</em>
            </h2>
            <p className="font-body font-light text-se-muted text-[0.9rem] leading-[1.8]">
              You need not disappear from the world. The long middle of the day
              is yours, and WiFi is available, though this is the mountains and
              not a city office. There is no glass-walled pod, only a terrace, a
              quiet corner, a bench under trees. Many find the work comes cleaner
              here, not because the internet is faster, but because the mind is
              less crowded.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-10 items-center flex-1 border-t border-se-border pt-7">
          <div>
            <Eyebrow className="text-se-muted mb-4">An optional kitchen of your own</Eyebrow>
            <h2 className="font-display text-[2.2rem] leading-[1.1] mb-5">
              The camping kitchen.
            </h2>
            <p className="font-body font-light text-se-muted text-[0.9rem] leading-[1.8]">
              A short walk from the cottages is a second, simpler kitchen: an
              open-air space where guests are free to brew tea late, cook
              something outside the usual hours, or just potter. It is there if
              you want it, supplementary to the shared meals, never instead of
              them.
            </p>
          </div>
          <div className="relative h-[62mm] rounded-sm overflow-hidden">
            <Img src="/images/stay-camp-kitchen.jpg" alt="The open camping kitchen" />
          </div>
        </div>
      </Frame>

      {/* ═══════════════ 33 · HEALING ═══════════════ */}
      <section className="page bg-se-dark text-white">
        <Img src="/images/land-rainbow.jpg" alt="A rainbow over the valley" />
        <div className="absolute inset-0 bg-[#1A1B1F]/55" />
        <Vignette strength={0.5} />
        <span className="folio absolute bottom-[11mm] left-1/2 -translate-x-1/2 font-body text-[0.58rem] tracking-[0.3em] text-white/45" />
        <div className="absolute left-[24mm] right-[24mm] top-[26mm] bottom-[20mm] flex flex-col justify-center text-center">
          <Eyebrow className="text-se-accent mb-5">Optional and gentle</Eyebrow>
          <h2 className="font-display text-[3rem] leading-[1.05] mb-9 drop-shadow-[0_1px_12px_rgba(0,0,0,0.4)]">For those who are healing.</h2>
          <div className="space-y-5 font-body font-light text-white/85 text-[0.96rem] leading-[1.9] max-w-[130mm] mx-auto">
            <p>
              Many who come here are not simply taking a break. They may be tired
              from years of pressure, grieving, changing direction, or recovering
              from burnout. Shanti Earth does not promise healing. It offers
              conditions that can support it: rhythm, quiet, practice, clean food,
              mountain air, honest company, and a great deal of nature.
            </p>
            <p>
              For those who are curious, Vinay also offers optional Brown's gas
              sessions. Some guests find them supportive for vitality and
              recovery. They are offered gently, charged separately, and without
              medical claims.
            </p>
            <p className="font-display italic text-white/75 text-lg pt-2">Ask if you would like to know more.</p>
          </div>
        </div>
      </section>

      {/* ═══════════════ 34 · FROM THE FARM ═══════════════ */}
      <Frame chapter="Staying">
        <Eyebrow className="text-se-muted mb-4">From the farm shop</Eyebrow>
        <h2 className="font-display text-[2.9rem] leading-[1.04] mb-3">
          Small batches, <em>yours to take home.</em>
        </h2>
        <p className="font-body font-light text-se-muted text-[0.9rem] leading-[1.8] max-w-[150mm] mb-7">
          Made in the kitchen and the gardens, in the quantities the season
          allows. Priced separately, and a good way to carry a little of the
          place back with you. Ask the team what is ready that week.
        </p>
        <div className="grid grid-cols-3 gap-4 flex-1">
          {[
            ["/images/pink-oyster.jpg", "Pink oyster & lion's mane", "Fresh, dried, and in capsules"],
            ["/images/product-podi.jpg", "Groundnut–garlic podi", "Ground fresh"],
            ["/images/product-calendula.jpg", "Calendula salve", "Steeped in farm-grown flowers"],
            ["/images/product-jam.jpg", "Blueberry jam", "Put up in season"],
            ["/images/food-turmeric.jpg", "Turmeric & pepper", "Pulled and dried on the farm"],
            ["/images/product-banana-powder.webp", "Pickles & preserves", "Banana powder, neem capsules, more"],
          ].map(([img, name, note]) => (
            <div key={name} className="flex flex-col">
              <div className="relative flex-1 rounded-sm overflow-hidden mb-3">
                <Img src={img} alt={name} />
              </div>
              <h3 className="font-display italic text-lg text-se-text leading-tight">{name}</h3>
              <p className="font-body font-light text-se-muted text-[0.76rem] leading-snug mt-0.5">{note}</p>
            </div>
          ))}
        </div>
      </Frame>

      {/* ═══════════════ 35 · WHO THIS IS FOR ═══════════════ */}
      <Frame chapter="Staying">
        <Eyebrow className="text-se-muted mb-4">A gentle, honest note</Eyebrow>
        <h2 className="font-display text-[2.9rem] leading-[1.04] mb-8">
          For some, <em>not for all.</em>
        </h2>
        <div className="grid grid-cols-2 gap-6 flex-1">
          <div className="rounded-lg border border-se-sage/30 bg-se-sage/[0.06] p-7">
            <h3 className="font-display italic text-xl text-se-text mb-5">You may feel at home if</h3>
            <ul className="space-y-2.5 font-body font-light text-se-text/80 text-[0.85rem] leading-snug list-none">
              {[
                "You want to stay for weeks or months, not a weekend",
                "You are drawn to practice, ecology, land, food, and community",
                "You can hold your own practice when nobody is leading one",
                "You can enjoy simple rooms without resort comfort",
                "You want WiFi and work time, not a city life in disguise",
                "You are curious about permaculture, mushrooms, and soil",
                "You like to lend a hand when the day calls for it",
                "You want to live closer to nature, not just look at it",
                "You are in a season of change and want a holding rhythm",
              ].map((t) => (
                <li key={t} className="flex gap-2.5">
                  <span className="text-se-sage mt-0.5">·</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-se-border bg-se-bg-alt/60 p-7">
            <h3 className="font-display italic text-xl text-se-muted mb-5">It may not be the place if</h3>
            <ul className="space-y-2.5 font-body font-light text-se-muted text-[0.85rem] leading-snug list-none">
              {[
                "You need luxury, air conditioning, or hotel service",
                "You want a fixed schedule arranged for you",
                "You need fast internet for heavy calls or video",
                "You are uneasy with insects, mud, rain, animals, or steep paths",
                "You want the idea of nature without the reality of it",
                "You would rather not take part in community life",
                "You are in active substance dependency or addiction, such as alcoholism",
              ].map((t) => (
                <li key={t} className="flex gap-2.5">
                  <span className="text-se-muted mt-0.5">·</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 pt-5 border-t border-se-border font-body italic font-light text-se-muted text-[0.82rem] leading-relaxed">
              We say this with warmth. Knowing what is not for you is also a kind
              of clarity.
            </p>
          </div>
        </div>
      </Frame>

      {/* ═══════════════ 36 · DIVIDER VII ═══════════════ */}
      <Divider
        num="VII"
        kicker="Chapter seven"
        title={<>Practical<br />Matters</>}
        intro="The plain facts of coming and staying: how to find us, what is included, and the questions most people ask."
        image="/images/hero-golden-hour-mountains.jpg"
      />

      {/* ═══════════════ 37 · GETTING HERE ═══════════════ */}
      <Frame chapter="Practical Matters">
        <Eyebrow className="text-se-muted mb-4">Finding us</Eyebrow>
        <h2 className="font-display text-[2.9rem] leading-[1.04] mb-7">
          A short walk from <em>the nearest road.</em>
        </h2>
        <div className="grid grid-cols-3 gap-8 mb-7">
          {[
            ["Where it is", "In Nellivarai, outside Prakashpuram, near Kodaikanal, in the Tamil Nadu hills of the Western Ghats. The land sits inside a protected reserve forest, in country that is still genuinely wild."],
            ["Getting here", "We help arrange transport by local means from any airport, railway station, or from Kodaikanal itself. The last stretch is a simple fifteen-minute walk in from where the road ends, so pack light."],
            ["Arrive before dark", "Plan to reach us before five in the afternoon. This is a reserved-forest area, the light goes quickly, and arriving in daylight makes the walk in a pleasure rather than a puzzle."],
          ].map(([h, b]) => (
            <div key={h}>
              <h3 className="font-display italic text-lg text-se-text mb-1.5">{h}</h3>
              <p className="font-body font-light text-se-muted text-[0.83rem] leading-[1.7]">{b}</p>
            </div>
          ))}
        </div>
        <div className="relative flex-1 rounded-sm overflow-hidden">
          <Img src="/images/land-signposts.jpg" alt="Hand-painted signs pointing the way to Shanti, Sujata, Sakshi and Sadhana" className="object-[42%_52%]" />
          <Contours className="absolute bottom-0 left-0 w-full h-[26mm] text-white" opacity={0.22} />
          <Caption>The hand-painted signs at the path, pointing the way in</Caption>
        </div>
      </Frame>

      {/* ═══════════════ 38 · THE DETAILS ═══════════════ */}
      <Frame chapter="Practical Matters">
        <Eyebrow className="text-se-muted mb-4">The details</Eyebrow>
        <h2 className="font-display text-[2.9rem] leading-[1.04] mb-6">Good to know.</h2>
        <div className="grid grid-cols-2 gap-x-12 gap-y-0 flex-1">
          {[
            ["Length of stay", "Two weeks or more is preferred, long enough for the rhythm to do its quiet work. Longer is often better."],
            ["Accommodation", "Two earth-built houses with their own kitchens, three garden cottages, and a few tents. Capacity is around fifteen, usually kept smaller."],
            ["Meals", "Three vegetarian South Indian meals a day, village-style and seasonal, shared at the communal table. Tea and coffee on the house at breakfast."],
            ["What is included", "The practice hall at both ends of the day, three daily meals, WiFi, the run of the land, a share in its work, and a guided walk into the wilderness."],
            ["Practice & classes", "The hall is open at 7:30 and 5:30. Guided when a yoga teacher is in residence, otherwise for self-practice, or a walk if you would rather. Michael is here part of the year."],
            ["What is extra", "Counselling with Michael when he is in residence, Brown's gas sessions, cooking your own in the houses, and farm products to take home."],
            ["Water & power", "Clean mountain stream water, good to drink, with filters in each house. Solar-leaning power, so we go gently with both."],
            ["Pricing", "Set out in full on the rates page overleaf. In short: priced by the room and the length of stay, the weekly rate easing the longer you settle in."],
            ["A quiet home", "No alcohol, drugs, or loud music. Children and pets may be possible with a conversation first, as this is a wilderness-edge place."],
          ].map(([label, body]) => (
            <div key={label} className="py-[3.2mm] border-t border-se-border">
              <h3 className="font-display italic font-semibold text-se-text text-[1.05rem] mb-1.5">{label}</h3>
              <p className="font-body font-light text-se-muted text-[0.82rem] leading-[1.55]">{body}</p>
            </div>
          ))}
        </div>
      </Frame>

      {/* ═══════════════ 39 · FAQ ═══════════════ */}
      <Frame chapter="Practical Matters">
        <Eyebrow className="text-se-muted mb-4">A few questions</Eyebrow>
        <h2 className="font-display text-[2.9rem] leading-[1.04] mb-6">Answered plainly.</h2>
        <div className="grid grid-cols-2 gap-x-12 gap-y-5 flex-1 content-start">
          {[
            ["Are the practice hours guided?", "Sometimes. When a yoga teacher is in residence, the morning and evening hours are taught. When none is, the hall stays open for self-practice, and a walk in the hills is an equally good use of the time. Michael is here part of the year. Ask what is likely for your dates."],
            ["Do I need to be experienced?", "No. The hall suits complete beginners as much as long-time practitioners, and nobody is watching. You only need to arrive willing."],
            ["Is the food only vegetarian?", "Yes, South Indian and vegetarian. Tell us about allergies or needs in advance and we will be honest about what we can do."],
            ["Can I cook for myself?", "The two houses each have a kitchen, and there is a simple camping kitchen for everyone else. Most meals, though, are shared together at the table."],
            ["Is there WiFi for work?", "Yes, and the middle of the day is free for it. It is the mountains, though, so heavy video work can be unreliable."],
            ["Is it physically demanding?", "Yes. There are slopes, steps, and uneven paths, including the walk in, and most days ask something of the body."],
            ["What should I bring?", "Warm layers, sturdy shoes, a rain layer, a torch, and an open mind. The weather changes by the hour."],
            ["Is it a silent retreat?", "No. There is practice and there is quiet, but also conversation, shared meals, and the ordinary life of a farm."],
            ["How do I pay and book?", "By writing to us. There is no booking funnel. We arrange the details personally, once we know your plans."],
          ].map(([q, a]) => (
            <div key={q}>
              <h3 className="font-display text-[1.15rem] text-se-text leading-snug mb-1.5">{q}</h3>
              <p className="font-body font-light text-se-muted text-[0.82rem] leading-[1.6]">{a}</p>
            </div>
          ))}
        </div>
      </Frame>

      {/* ═══════════════ 40 · RATES ═══════════════ */}
      <Frame chapter="Practical Matters">
        <Eyebrow className="text-se-muted mb-4">What a stay costs</Eyebrow>
        <h2 className="font-display text-[2.9rem] leading-[1.04] mb-4">
          Honest rates for <em>an unhurried stay.</em>
        </h2>
        <p className="font-body font-light text-se-muted text-[0.92rem] leading-[1.8] max-w-[158mm] mb-8">
          Priced by the room and the length of your stay, never by the day. The
          longer you settle in, the gentler the weekly rate becomes, because this
          is a place that rewards staying long enough to slow down.
        </p>

        {/* Rate matrix — the two garden cottages */}
        <div className="rounded-sm border border-se-border overflow-hidden">
          <div className="grid grid-cols-[1.5fr_1fr_1fr_1fr_1fr] bg-se-bg-alt">
            <div className="px-5 py-3" />
            {["One week", "Two weeks", "Three weeks", "One month"].map((d) => (
              <div key={d} className="px-3 py-3 text-center font-body text-[0.56rem] uppercase tracking-[0.1em] text-se-muted">
                {d}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-[1.5fr_1fr_1fr_1fr_1fr] border-t border-se-border items-center">
            <div className="px-5 py-[5mm]">
              <p className="font-display text-[1.35rem] text-se-text leading-none">Garden cottage</p>
              <p className="font-body text-[0.55rem] uppercase tracking-[0.1em] text-se-accent mt-2">Love · Hope · Joy — for one</p>
            </div>
            {["25,000", "50,000", "70,000", "80,000"].map((p, i) => (
              <div key={i} className="px-3 py-[5mm] text-center font-display text-[1.2rem] text-se-text">₹{p}</div>
            ))}
          </div>
          <div className="grid grid-cols-[1.5fr_1fr_1fr_1fr_1fr] border-t border-se-border items-center bg-se-accent-subtle/40">
            <div className="px-5 py-[5mm]">
              <p className="font-display text-[1.35rem] text-se-text leading-none">Garden cottage</p>
              <p className="font-body text-[0.55rem] uppercase tracking-[0.1em] text-se-accent mt-2">Love · Hope · Joy — shared by two</p>
            </div>
            {["50,000", "90,000", "1,20,000", "1,50,000"].map((p, i) => (
              <div key={i} className="px-3 py-[5mm] text-center font-display text-[1.2rem] text-se-text">₹{p}</div>
            ))}
          </div>
        </div>
        <p className="font-body font-light italic text-se-muted text-[0.78rem] mt-2.5 ml-1">
          Shared by two is the price for both of you together: about ₹25,000 each to begin, easing to ₹18,750 each by the month.
        </p>

        {/* Tent + houses */}
        <div className="grid grid-cols-2 gap-4 mt-6">
          <div className="rounded-sm border border-se-border p-5 flex items-center justify-between">
            <div>
              <p className="font-display text-[1.35rem] text-se-text leading-none">Forest tent</p>
              <p className="font-body text-[0.55rem] uppercase tracking-[0.1em] text-se-accent mt-2">For one · under thatch</p>
            </div>
            <div className="text-right">
              <p className="font-display text-[1.6rem] text-se-accent leading-none">₹21,000</p>
              <p className="font-body text-[0.54rem] uppercase tracking-[0.09em] text-se-muted mt-1.5">a week · flat, any length</p>
            </div>
          </div>
          <div className="rounded-sm border border-dashed border-se-border p-5 bg-se-bg-alt/50">
            <p className="font-display italic text-[1.2rem] text-se-text leading-tight mb-1.5">Shanti &amp; Sujata</p>
            <p className="font-body font-light text-se-muted text-[0.76rem] leading-[1.6]">
              The two earth-built houses, each sleeping up to four with a kitchen
              of its own, are offered to small groups by enquiry, as and when they
              are free.
            </p>
          </div>
        </div>

        <div className="mt-auto pt-6 border-t border-se-border">
          <p className="font-body font-light text-se-muted text-[0.8rem] leading-[1.7] max-w-[170mm]">
            All rates in Indian rupees. Every stay includes the practice hall at
            both ends of the day, three vegetarian meals a day, WiFi, the run of
            the land and a share in its work, and a guided walk into the
            surrounding wilderness. Whether those hours are guided depends on a
            teacher being in residence. Counselling with Michael when he is here,
            Brown's gas sessions, and farm produce to carry home are charged
            separately.
          </p>
        </div>
      </Frame>

      {/* ═══════════════ 41 · HOW TO BEGIN ═══════════════ */}
      <Frame chapter="Practical Matters">
        <div className="grid grid-cols-2 gap-10 flex-1 items-center">
          <div className="relative h-full rounded-sm overflow-hidden">
            <Img src="/images/dog-forest-path.jpg" alt="A path leading into the forest" />
          </div>
          <div>
            <Eyebrow className="text-se-muted mb-4">How to begin</Eyebrow>
            <h2 className="font-display text-[2.8rem] leading-[1.05] mb-7">
              Write to us, <em>and we will reply.</em>
            </h2>
            <div className="space-y-4 font-body font-light text-se-muted text-[0.92rem] leading-[1.85]">
              <p>
                There is no automated booking. Tell us a little about yourself:
                who you are, when you are thinking of coming, how long you might
                stay, how many of you there are, and what draws you here. Mention
                anything we should know, dietary needs, mobility, children, and
                any questions.
              </p>
              <p>
                Someone will reply personally, usually within a few days. From
                there we will help with the practical details and getting here.
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-se-border">
              <p className="font-body text-[0.62rem] uppercase tracking-[0.2em] text-se-muted mb-2">Write to</p>
              <p className="font-display italic text-[1.5rem] text-se-accent leading-tight">shantifarmsandcamping@gmail.com</p>
              <p className="font-body text-[0.62rem] uppercase tracking-[0.2em] text-se-muted mt-3 mb-1">Or message us</p>
              <p className="font-display italic text-xl text-se-accent">WhatsApp · +91 89031 09993</p>
            </div>
          </div>
        </div>
      </Frame>

      {/* ═══════════════ 42 · BACK COVER ═══════════════ */}
      <section className="page bg-se-dark text-white flex flex-col items-center justify-center text-center">
        <Img src="/images/mood-sunset.jpg" alt="The sun setting in gold over the hills" className="opacity-90" />
        <div className="absolute inset-0 bg-[#1A1B1F]/45" />
        <Vignette strength={0.45} />
        <div className="absolute inset-[10mm] border border-white/20" />
        <div className="relative px-[26mm]">
          <Mark className="w-[16mm] h-[16mm] text-white/90 mx-auto mb-7" />
          <h2 className="font-display italic text-[2.6rem] leading-tight mb-6 drop-shadow-[0_1px_12px_rgba(0,0,0,0.4)]">Come, stay a while.</h2>
          <div className="w-12 h-px bg-se-accent mx-auto mb-6" />
          <p className="font-display text-xl text-white mb-1">shantifarmsandcamping@gmail.com</p>
          <p className="font-body text-white/80 text-sm mb-3">WhatsApp · +91 89031 09993</p>
          <Eyebrow className="text-white/70">Nellivarai · Kodaikanal · Western Ghats</Eyebrow>
        </div>
        <Contours className="absolute bottom-[12mm] left-1/2 -translate-x-1/2 w-[120mm] h-[20mm] text-white" opacity={0.18} />
      </section>
    </div>
  );
}
