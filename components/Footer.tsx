export default function Footer() {
  const links = [
    { label: "The land", href: "#terrain" },
    { label: "A day here", href: "#day" },
    { label: "The work", href: "#work" },
    { label: "The people", href: "#hosts" },
    { label: "Stay", href: "#stay" },
    { label: "Rates", href: "#pricing" },
    { label: "Brochure", href: "/brochure" },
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
            © 2026 Shanti Earth
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-x-6 gap-y-2">
            <a
              href="mailto:shantifarmsandcamping@gmail.com"
              className="font-body text-[0.8rem] text-white/40 hover:text-white/70 transition-colors"
            >
              shantifarmsandcamping@gmail.com
            </a>
            <a
              href="https://wa.me/918903109993"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-[0.8rem] text-white/40 hover:text-white/70 transition-colors"
            >
              WhatsApp · +91 89031 09993
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
