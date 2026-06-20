"use client";

import { useEffect, useState } from "react";

const links = [
  { label: "The land", href: "#terrain" },
  { label: "A day here", href: "#day" },
  { label: "The people", href: "#hosts" },
  { label: "Stay", href: "#stay" },
  { label: "Practical", href: "#practical" },
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-se-bg/90 backdrop-blur-md border-b border-se-border/60 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10 flex items-center justify-between">
        <a
          href="#top"
          className={`font-display italic font-semibold text-xl tracking-tight transition-colors duration-500 ${
            scrolled ? "text-se-text" : "text-white"
          }`}
        >
          Shanti Earth
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`font-body text-[0.8rem] tracking-wide transition-colors duration-300 ${
                scrolled
                  ? "text-se-muted hover:text-se-accent"
                  : "text-white/75 hover:text-white"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#enquire"
          className={`font-body text-[0.8rem] font-medium tracking-wide px-4 py-2 rounded-full border transition-all duration-300 ${
            scrolled
              ? "border-se-accent text-se-accent hover:bg-se-accent hover:text-white"
              : "border-white/40 text-white hover:bg-white/10"
          }`}
        >
          Enquire
        </a>
      </div>
    </header>
  );
}
