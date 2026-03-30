import { ChevronDown } from "lucide-react";
import { motion } from "motion/react";
import { defaultHero } from "../data/defaults";
import type { HeroContent } from "../types/content";

interface HeroProps {
  content?: HeroContent;
}

export default function Hero({ content = defaultHero }: HeroProps) {
  const lines = content.headline.split("\n");

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-[oklch(0.08_0_0)]"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[oklch(0.08_0_0)] via-[oklch(0.1_0.01_20)] to-[oklch(0.06_0_0)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_50%,oklch(0.5_0.2_27/0.12),transparent_60%)]" />

      {/* Grid texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(oklch(1 0 0) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-0 items-center min-h-screen">
          {/* Left column: text */}
          <div className="flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gym-red/50 bg-gym-red/10 text-gym-red text-xs font-bold tracking-widest uppercase mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-gym-red animate-pulse" />
                Elite Fitness Training
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-white leading-[0.9] tracking-wide mb-6"
            >
              {lines.map((line, i) => (
                <span
                  // biome-ignore lint/suspicious/noArrayIndexKey: static headline
                  key={i}
                  className={`block ${i === 0 ? "" : "text-gym-red"}`}
                >
                  {line}
                </span>
              ))}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-muted-foreground text-base lg:text-lg max-w-xl leading-relaxed mb-8"
            >
              {content.subtext}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="#plans"
                data-ocid="hero.primary_button"
                className="inline-flex items-center px-8 py-3.5 rounded-sm bg-gym-red text-white font-bold tracking-widest uppercase text-sm hover:bg-gym-red-dark transition-all hover:shadow-[0_0_30px_oklch(0.5_0.2_27/0.5)] active:scale-95"
              >
                {content.ctaPrimary}
              </a>
              <a
                href="#about"
                data-ocid="hero.secondary_button"
                className="inline-flex items-center px-8 py-3.5 rounded-sm border border-white/30 text-white font-bold tracking-widest uppercase text-sm hover:border-white/60 hover:bg-white/5 transition-all active:scale-95"
              >
                {content.ctaSecondary}
              </a>
            </motion.div>

            {/* Stats bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mt-12 flex gap-8"
            >
              {["10+ Years", "50+ Trainers", "1000+ Members"].map((stat) => {
                const spaceIdx = stat.indexOf(" ");
                const num = stat.slice(0, spaceIdx);
                const label = stat.slice(spaceIdx + 1);
                return (
                  <div key={stat}>
                    <p className="font-display text-3xl text-gym-red">{num}</p>
                    <p className="text-xs text-muted-foreground tracking-wider uppercase">
                      {label}
                    </p>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Right column: image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="relative hidden lg:flex items-center justify-center"
          >
            <div className="relative w-full max-w-lg">
              {/* Red glow behind image */}
              <div className="absolute inset-0 bg-gym-red/20 blur-3xl rounded-full translate-y-10 scale-75" />
              <img
                src={content.imageUrl}
                alt="Elite athlete training"
                className="relative z-10 w-full h-[80vh] object-cover object-top rounded-sm"
                style={{ clipPath: "polygon(0 0, 100% 0, 95% 100%, 5% 100%)" }}
              />
              {/* Red accent border */}
              <div
                className="absolute -bottom-3 -right-3 left-3 top-3 border border-gym-red/40 rounded-sm z-0"
                style={{ clipPath: "polygon(0 0, 100% 0, 95% 100%, 5% 100%)" }}
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-muted-foreground"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </motion.div>
    </section>
  );
}
