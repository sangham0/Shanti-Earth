"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section id="top" className="relative h-svh min-h-[620px] w-full overflow-hidden">
      <Image
        src="/images/hero-sunrise-through-windows.jpg"
        alt="Sunrise seen through three wooden windows of a quiet farmhouse room, the Western Ghats beyond"
        fill
        priority
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#1A1B1F]/30 via-transparent to-[#1A1B1F]/75" />

      <div className="absolute bottom-0 left-0 right-0 px-6 pb-16 md:px-14 lg:px-20 max-w-3xl">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-[0.65rem] font-body font-medium uppercase tracking-[0.22em] text-white/70 mb-4"
        >
          Shanti Earth · Nellivarai · Kodaikanal
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="font-display italic font-bold text-white leading-[1.05] text-[3rem] sm:text-[4rem] lg:text-[5.2rem] mb-6"
        >
          Come, stay a while.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="font-body font-light text-white/85 text-base sm:text-lg leading-relaxed mb-8 max-w-md"
        >
          Morning practice. Forest air. Simple food. Good work. A place to live
          close to the land for weeks or months, not a long weekend.
        </motion.p>

        <motion.a
          href="#enquire"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="inline-flex items-center gap-2 font-body font-medium text-sm text-white border-b border-se-accent pb-1 hover:gap-3 transition-all duration-300"
        >
          Enquire about a stay
          <span className="text-se-accent">↓</span>
        </motion.a>
      </div>
    </section>
  );
}
