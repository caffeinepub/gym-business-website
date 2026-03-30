import { Quote, Star } from "lucide-react";
import { motion } from "motion/react";
import { defaultTestimonials } from "../data/defaults";
import { useInView } from "../hooks/useInView";
import type { TestimonialsContent } from "../types/content";

interface TestimonialsProps {
  content?: TestimonialsContent;
}

export default function Testimonials({
  content = defaultTestimonials,
}: TestimonialsProps) {
  const { ref, inView } = useInView();

  return (
    <section
      id="testimonials"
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
            Success Stories
          </div>
          <h2 className="font-display text-5xl lg:text-6xl text-white tracking-wide mb-4">
            {content.heading}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {content.subheading}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-6">
          {content.items.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.15 }}
              data-ocid={`testimonials.item.${i + 1}`}
              className="p-6 bg-[oklch(0.11_0_0)] border border-gym-border rounded-sm hover:border-gym-red/30 transition-colors relative"
            >
              <Quote className="w-8 h-8 text-gym-red/30 mb-4" />
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: item.rating }).map((_, j) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: star rating index
                  <Star key={j} className="w-4 h-4 text-gym-red fill-current" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6 italic">
                &ldquo;{item.review}&rdquo;
              </p>
              {item.result && (
                <div className="px-3 py-1.5 bg-gym-red/10 border border-gym-red/30 rounded-sm mb-4">
                  <p className="text-gym-red text-xs font-bold tracking-wider">
                    {item.result}
                  </p>
                </div>
              )}
              <div className="flex items-center gap-3 pt-4 border-t border-gym-border">
                <div className="w-9 h-9 rounded-full bg-gym-red/20 border border-gym-red/40 flex items-center justify-center">
                  <span className="font-display text-sm text-gym-red">
                    {item.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="text-white text-sm font-bold">{item.name}</p>
                  <p className="text-muted-foreground text-xs">
                    Siidhu Fitness Member
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
