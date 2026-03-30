import {
  Apple,
  ArrowRight,
  Dumbbell,
  Heart,
  UserCheck,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { defaultServices } from "../data/defaults";
import { useInView } from "../hooks/useInView";
import type { ServicesContent } from "../types/content";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Dumbbell,
  Heart,
  UserCheck,
  Apple,
  Users,
};

interface ServicesProps {
  content?: ServicesContent;
}

export default function Services({ content = defaultServices }: ServicesProps) {
  const { ref, inView } = useInView();

  return (
    <section
      id="services"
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
            What We Offer
          </div>
          <h2 className="font-display text-5xl lg:text-6xl text-white tracking-wide mb-4">
            {content.heading}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {content.subheading}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {content.items.map((service, i) => {
            const Icon = ICON_MAP[service.icon] || Dumbbell;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
                data-ocid={`services.item.${i + 1}`}
                className="group p-6 bg-[oklch(0.11_0_0)] border border-gym-border rounded-sm hover:border-gym-red/50 hover:shadow-[0_0_30px_oklch(0.5_0.2_27/0.15)] transition-all duration-300 cursor-default"
              >
                <div className="w-12 h-12 bg-gym-red/10 border border-gym-red/30 rounded-sm flex items-center justify-center mb-5 group-hover:bg-gym-red/20 transition-colors">
                  <Icon className="w-6 h-6 text-gym-red" />
                </div>
                <h3 className="font-display text-xl text-white tracking-wide mb-3">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {service.description}
                </p>
                <div className="flex items-center gap-1 text-gym-red text-xs font-bold tracking-widest uppercase group-hover:gap-2 transition-all">
                  LEARN MORE <ArrowRight className="w-3 h-3" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
