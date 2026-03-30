import { Shield, Target } from "lucide-react";
import { motion } from "motion/react";
import { defaultAbout } from "../data/defaults";
import { useInView } from "../hooks/useInView";
import type { AboutContent } from "../types/content";

interface AboutProps {
  content?: AboutContent;
}

export default function About({ content = defaultAbout }: AboutProps) {
  const { ref, inView } = useInView();

  return (
    <section
      id="about"
      className="py-24 bg-[oklch(0.1_0_0)]"
      ref={ref as React.RefObject<HTMLElement>}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-block px-3 py-1 bg-gym-red/10 border border-gym-red/30 text-gym-red text-xs font-bold tracking-widest uppercase rounded-sm mb-4">
              Who We Are
            </div>
            <h2 className="font-display text-5xl lg:text-6xl text-white mb-6 tracking-wide">
              {content.heading}
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              {content.description}
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="p-4 bg-gym-surface border border-gym-border rounded-sm">
                <div className="flex items-center gap-2 text-gym-red mb-2">
                  <Target className="w-4 h-4" />
                  <span className="text-xs font-bold tracking-widest uppercase">
                    Mission
                  </span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {content.mission}
                </p>
              </div>
              <div className="p-4 bg-gym-surface border border-gym-border rounded-sm">
                <div className="flex items-center gap-2 text-gym-red mb-2">
                  <Shield className="w-4 h-4" />
                  <span className="text-xs font-bold tracking-widest uppercase">
                    Vision
                  </span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {content.vision}
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {content.stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className="text-center p-4 bg-gym-surface border border-gym-border rounded-sm hover:border-gym-red/40 transition-colors"
                >
                  <p className="font-display text-3xl text-gym-red">
                    {stat.value}
                  </p>
                  <p className="text-xs text-muted-foreground tracking-wider uppercase mt-1">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="relative">
              <img
                src={content.imageUrl}
                alt="Siidhu Fitness facilities"
                className="w-full h-[450px] object-cover rounded-sm"
              />
              <div className="absolute -bottom-4 -left-4 right-4 top-4 border border-gym-red/30 rounded-sm -z-10" />
              <div className="absolute -bottom-4 -right-4 bg-gym-red p-6 rounded-sm">
                <p className="font-display text-3xl text-white">10+</p>
                <p className="text-xs text-white/80 tracking-wider uppercase">
                  Years of Excellence
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
