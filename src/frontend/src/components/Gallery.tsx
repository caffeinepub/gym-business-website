import { ZoomIn } from "lucide-react";
import { motion } from "motion/react";
import { defaultGallery } from "../data/defaults";
import { useInView } from "../hooks/useInView";
import type { GalleryContent } from "../types/content";

interface GalleryProps {
  content?: GalleryContent;
}

export default function Gallery({ content = defaultGallery }: GalleryProps) {
  const { ref, inView } = useInView();

  return (
    <section
      id="gallery"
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
            Explore
          </div>
          <h2 className="font-display text-5xl lg:text-6xl text-white tracking-wide mb-4">
            {content.heading}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {content.subheading}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
          {content.items.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.05 * i }}
              data-ocid={`gallery.item.${i + 1}`}
              className="group relative overflow-hidden rounded-sm cursor-pointer aspect-video"
            >
              <img
                src={item.imageUrl}
                alt={item.caption}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors duration-300 flex items-center justify-center">
                <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white text-sm font-bold tracking-wider uppercase">
                  {item.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
