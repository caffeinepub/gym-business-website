import { Check } from "lucide-react";
import { motion } from "motion/react";
import { defaultPlans } from "../data/defaults";
import { useInView } from "../hooks/useInView";
import type { PlansContent } from "../types/content";

interface MembershipPlansProps {
  content?: PlansContent;
}

export default function MembershipPlans({
  content = defaultPlans,
}: MembershipPlansProps) {
  const { ref, inView } = useInView();

  return (
    <section
      id="plans"
      className="py-24 bg-[oklch(0.1_0_0)]"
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
            Pricing
          </div>
          <h2 className="font-display text-5xl lg:text-6xl text-white tracking-wide mb-4">
            {content.heading}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {content.subheading}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {content.items.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.15 }}
              data-ocid={`plans.item.${i + 1}`}
              className={`relative p-8 rounded-sm flex flex-col ${
                plan.highlighted
                  ? "bg-gym-surface border-2 border-gym-red shadow-[0_0_50px_oklch(0.5_0.2_27/0.3)] scale-105"
                  : "bg-gym-surface border border-gym-border hover:border-gym-red/30 transition-colors"
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 bg-gym-red text-white text-xs font-bold tracking-widest uppercase rounded-full whitespace-nowrap">
                  {plan.badge}
                </div>
              )}

              <div className="mb-6">
                <h3 className="font-display text-2xl text-white tracking-widest mb-4">
                  {plan.name}
                </h3>
                <div className="flex items-baseline gap-1">
                  <span className="font-display text-6xl text-white">
                    ${plan.price}
                  </span>
                  <span className="text-muted-foreground text-lg">
                    {plan.period}
                  </span>
                </div>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-gym-red/20 border border-gym-red/40 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-gym-red" />
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                data-ocid={`plans.item.${i + 1}`}
                className={`w-full text-center py-3 font-bold tracking-widest uppercase text-sm rounded-sm transition-all ${
                  plan.highlighted
                    ? "bg-gym-red text-white hover:bg-gym-red-dark hover:shadow-[0_0_20px_oklch(0.5_0.2_27/0.4)]"
                    : "border border-gym-border text-white hover:border-gym-red hover:text-gym-red"
                }`}
              >
                JOIN NOW
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
