import { motion, useReducedMotion } from "framer-motion";
import { Award, Globe2, BadgeCheck, CalendarClock } from "lucide-react";
import { differentiators, heroStats } from "@/data/site-content";
import { fadeInUp, staggerContainer, reveal } from "@/lib/motion";

const icons = [Award, Globe2, BadgeCheck, CalendarClock];

export function Reassurance() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="pourquoi-nous" className="overflow-hidden bg-secondary py-24 text-secondary-foreground md:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-16">
        <motion.div variants={staggerContainer} {...reveal(reducedMotion)}>
          <motion.span
            variants={fadeInUp}
            className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-gold"
          >
            <span className="h-0.5 w-7 bg-gold" />
            Pourquoi Boucherie Salam Champioux
          </motion.span>
          <motion.h2 variants={fadeInUp} className="mb-4 text-4xl text-ivory sm:text-5xl">
            La qualité avant tout, sans compromis
          </motion.h2>
          <motion.p variants={fadeInUp} className="mb-10 max-w-[48ch] text-white/70">
            Une boucherie familiale à Argenteuil qui mise sur la traçabilité, la fraîcheur et l'accueil.
          </motion.p>

          <div className="flex flex-col gap-6">
            {differentiators.map((item, i) => {
              const Icon = icons[i];
              return (
                <motion.div key={item.title} variants={fadeInUp} className="flex items-start gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5">
                    <Icon className="size-5 text-gold" strokeWidth={1.8} />
                  </span>
                  <div>
                    <h3 className="font-semibold text-white">{item.title}</h3>
                    <p className="text-sm text-white/65">{item.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          variants={fadeInUp}
          {...reveal(reducedMotion)}
          className="rounded-2xl bg-blood-red p-2 text-ivory shadow-[0_16px_36px_-20px_rgba(140,29,24,0.6)]"
        >
          <div className="border-b border-ivory/15 px-6 py-5 text-xs font-bold uppercase tracking-[0.14em] text-ivory/60">
            En chiffres
          </div>
          <div className="grid grid-cols-1 gap-2.5 p-3">
            {heroStats.map((stat) => (
              <div
                key={stat.label}
                className="flex items-center justify-between gap-4 rounded-xl px-4 py-4 hover:bg-ivory/[0.06]"
              >
                <span className="text-sm font-medium text-ivory/85">{stat.label}</span>
                <span className="font-display text-2xl tracking-wide text-gold">{stat.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
