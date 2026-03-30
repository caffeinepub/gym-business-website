import { ArrowRight, Instagram } from "lucide-react";
import { motion } from "motion/react";
import { defaultTrainers } from "../data/defaults";
import { useInView } from "../hooks/useInView";
import type { TrainersContent } from "../types/content";

interface TrainersProps {
  content?: TrainersContent;
}

export default function Trainers({ content = defaultTrainers }: TrainersProps) {
  const { ref, inView } = useInView();

  return (
    <section
      id="trainers"
      className="py-24 bg-gym-surface"
      ref={ref as React.RefObject<HTMLElement>}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-3 py-1 bg-gym-red/10 border border-gym-red/30 text-gym-red text-xs font-bold tracking-widest uppercase rounded-sm mb-4">
            Expert Coaches
          </div>
          <h2 className="font-display text-5xl lg:text-6xl text-white tracking-wide mb-4">
            {content.heading}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {content.subheading}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {content.items.map((trainer, i) => (
            <motion.div
              key={trainer.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
              data-ocid={`trainers.item.${i + 1}`}
              className="group relative overflow-hidden rounded-sm bg-[oklch(0.11_0_0)] border border-gym-border hover:border-gym-red/50 transition-all duration-300"
            >
              <div className="relative overflow-hidden h-64">
                <img
                  src={trainer.imageUrl}
                  alt={trainer.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.08_0_0)] via-transparent to-transparent" />
                <button
                  type="button"
                  className="absolute top-3 right-3 w-8 h-8 bg-black/50 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-label={`${trainer.name} Instagram`}
                >
                  <Instagram className="w-4 h-4" />
                </button>
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg text-white tracking-wide">
                  {trainer.name}
                </h3>
                <p className="text-gym-red text-xs font-bold tracking-wider uppercase mt-1 mb-3">
                  {trainer.specialty}
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                  {trainer.bio}
                </p>
                <div className="flex items-center gap-1 text-gym-red text-xs font-bold tracking-widest uppercase cursor-pointer hover:gap-2 transition-all">
                  VIEW PROFILE <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
