import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { defaultContact } from "../data/defaults";
import { useInView } from "../hooks/useInView";
import type { ContactContent } from "../types/content";

interface ContactProps {
  content?: ContactContent;
}

export default function Contact({ content = defaultContact }: ContactProps) {
  const { ref, inView } = useInView();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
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
            Reach Out
          </div>
          <h2 className="font-display text-5xl lg:text-6xl text-white tracking-wide mb-4">
            {content.heading}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Ready to start your transformation? We're here to answer every
            question.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form
              onSubmit={handleSubmit}
              className="space-y-5"
              data-ocid="contact.modal"
            >
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-bold tracking-widest uppercase text-muted-foreground mb-2"
                >
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="John Smith"
                  required
                  data-ocid="contact.input"
                  className="w-full px-4 py-3 bg-gym-surface border border-gym-border rounded-sm text-white placeholder:text-muted-foreground focus:outline-none focus:border-gym-red transition-colors text-sm"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-bold tracking-widest uppercase text-muted-foreground mb-2"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="john@example.com"
                  required
                  data-ocid="contact.input"
                  className="w-full px-4 py-3 bg-gym-surface border border-gym-border rounded-sm text-white placeholder:text-muted-foreground focus:outline-none focus:border-gym-red transition-colors text-sm"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-bold tracking-widest uppercase text-muted-foreground mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Tell us about your fitness goals..."
                  required
                  rows={5}
                  data-ocid="contact.textarea"
                  className="w-full px-4 py-3 bg-gym-surface border border-gym-border rounded-sm text-white placeholder:text-muted-foreground focus:outline-none focus:border-gym-red transition-colors text-sm resize-none"
                />
              </div>

              {submitted ? (
                <div
                  data-ocid="contact.success_state"
                  className="p-4 bg-gym-red/10 border border-gym-red/30 rounded-sm text-gym-red text-sm font-bold text-center tracking-wider"
                >
                  ✓ MESSAGE SENT — WE'LL BE IN TOUCH SOON!
                </div>
              ) : (
                <button
                  type="submit"
                  data-ocid="contact.submit_button"
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-gym-red text-white font-bold tracking-widest uppercase text-sm rounded-sm hover:bg-gym-red-dark hover:shadow-[0_0_20px_oklch(0.5_0.2_27/0.4)] transition-all"
                >
                  <Send className="w-4 h-4" /> SEND MESSAGE
                </button>
              )}
            </form>
          </motion.div>

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            {[
              { icon: Phone, label: "Phone", value: content.phone },
              { icon: Mail, label: "Email", value: content.email },
              { icon: MapPin, label: "Location", value: content.address },
              { icon: Clock, label: "Hours", value: content.hours },
            ].map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="flex items-start gap-4 p-5 bg-gym-surface border border-gym-border rounded-sm hover:border-gym-red/30 transition-colors"
              >
                <div className="w-10 h-10 bg-gym-red/10 border border-gym-red/30 rounded-sm flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-gym-red" />
                </div>
                <div>
                  <p className="text-xs font-bold tracking-widest uppercase text-muted-foreground mb-1">
                    {label}
                  </p>
                  <p className="text-white text-sm">{value}</p>
                </div>
              </div>
            ))}

            {/* Map placeholder */}
            <div className="relative h-48 bg-gym-surface border border-gym-border rounded-sm overflow-hidden">
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "linear-gradient(oklch(0.5 0 0) 1px, transparent 1px), linear-gradient(90deg, oklch(0.5 0 0) 1px, transparent 1px)",
                  backgroundSize: "30px 30px",
                }}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <div className="w-10 h-10 bg-gym-red rounded-full flex items-center justify-center animate-pulse">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div className="text-center">
                  <p className="text-white text-sm font-bold">Siidhu Fitness</p>
                  <p className="text-muted-foreground text-xs mt-1">
                    1247 Iron Street, NY 10001
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
