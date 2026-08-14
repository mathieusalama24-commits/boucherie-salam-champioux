import { motion, useReducedMotion } from "framer-motion";
import { Beef, Utensils, ChefHat, PartyPopper, Amphora } from "lucide-react";
import { Card } from "@/components/ui/card";
import { services } from "@/data/site-content";
import { fadeInUp, staggerContainer, reveal } from "@/lib/motion";

const icons = [Beef, ChefHat, Utensils, PartyPopper, Amphora];

export function Services() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="prestations" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <motion.div variants={fadeInUp} {...reveal(reducedMotion)} className="mb-14 max-w-xl">
          <span className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-gold">
            <span className="h-0.5 w-7 bg-gold" />
            Prestations
          </span>
          <h2 className="text-4xl text-foreground sm:text-5xl">Ce que vous trouverez en boutique</h2>
        </motion.div>

        <motion.div variants={staggerContainer} {...reveal(reducedMotion)} className="grid gap-5 sm:grid-cols-2">
          {services.map((service, i) => {
            const Icon = icons[i];
            return (
              <motion.div key={service.title} variants={fadeInUp}>
                <Card className="h-full gap-4 rounded-2xl border-0 bg-blood-red p-7 text-ivory shadow-[0_16px_36px_-20px_rgba(140,29,24,0.6)] transition-all hover:-translate-y-1 hover:bg-blood-red-bright">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-ivory/15 text-ivory">
                    <Icon className="size-6" strokeWidth={1.8} />
                  </div>
                  <h3 className="text-xl font-semibold text-ivory">{service.title}</h3>
                  <p className="text-[0.95rem] leading-relaxed text-ivory/75">
                    {service.description}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
