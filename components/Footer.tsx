export default function Footer() {
  const links = [
    { label: "The rhythm", href: "#day" },
    { label: "The land", href: "#terrain" },
    { label: "Stay", href: "#stay" },
    { label: "The people", href: "#hosts" },
    { label: "Practical", href: "#practical" },
    { label: "Write to us", href: "#enquire" },
  ];

  return (
    <footer className="bg-se-dark text-white/60 py-14 md:py-16">
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="flex flex-col md:flex-row justify-between gap-8 mb-10">
          <div>
            <p className="font-display italic text-white text-2xl font-semibold mb-1">
              Shanti Earth
            </p>
            <p className="font-body text-sm text-white/40">
              Perma-retreat · Nellivarai · Kodaikanal · Western Ghats
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-3 md:justify-end md:max-w-sm">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="font-body text-sm text-white/50 hover:text-white transition-colors duration-150"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between gap-4">
          <p className="font-body text-[0.8rem] text-white/30">
            © 2026 Shanti Earth. All rights reserved.
          </p>
          <p className="font-body text-[0.8rem] text-white/30">
            Private concept mockup. Not for public distribution.
          </p>
        </div>
      </div>
    </footer>
  );
}
