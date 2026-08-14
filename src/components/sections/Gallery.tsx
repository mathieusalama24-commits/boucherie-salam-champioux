import { motion, useReducedMotion } from "framer-motion";
import { gallery } from "@/data/site-content";
import { fadeInUp, staggerContainer, reveal } from "@/lib/motion";

const categories = [
  { key: "viandes", title: "Nos viandes & préparations" },
  { key: "epicerie", title: "Notre épicerie fine maison" },
] as const;

export function Gallery() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="galerie" className="scroll-mt-24 border-y border-border bg-card py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <motion.div variants={fadeInUp} {...reveal(reducedMotion)} className="mb-12 max-w-xl">
          <span className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-gold">
            <span className="h-0.5 w-7 bg-gold" />
            En images
          </span>
          <h2 className="text-4xl text-foreground sm:text-5xl">Nos viandes & notre épicerie fine</h2>
        </motion.div>

        <div className="flex flex-col gap-16">
          {categories.map((category) => (
            <div key={category.key}>
              <motion.h3
                variants={fadeInUp}
                {...reveal(reducedMotion)}
                className="mb-6 text-xl font-semibold text-foreground"
              >
                {category.title}
              </motion.h3>
              <motion.div
                variants={staggerContainer}
                {...reveal(reducedMotion)}
                className="columns-2 gap-4 sm:columns-3 [&>*]:mb-4 [&>*]:break-inside-avoid"
              >
                {gallery
                  .filter((photo) => photo.category === category.key)
                  .map((photo) => (
                    <motion.div key={photo.src} variants={fadeInUp} className="group relative">
                      <div className="relative overflow-hidden rounded-2xl border border-border">
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          loading="lazy"
                          className="w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                      </div>
                    </motion.div>
                  ))}
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
