import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { revealOnMount } from "@/lib/motion";
import { business, heroStats } from "@/data/site-content";

export function Hero() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="accueil"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-background pt-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(900px_560px_at_50%_-10%,rgba(140,29,24,0.35),transparent_60%),linear-gradient(180deg,#141110_0%,#0f0d0c_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 -z-10 w-1.5 bg-gradient-to-b from-blood-red via-blood-red-bright to-transparent opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-1.5 bg-gradient-to-b from-blood-red via-blood-red-bright to-transparent opacity-70"
      />

      {/*
        Emplacement réservé pour l'accent 3D (couperet de boucher stylisé,
        voir audit.md / direction artistique) — à intégrer ici une fois le
        modèle généré, sur le même principe que PawBadge sur Au Chien Chic.
      */}

      <div className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 items-center gap-12 px-6 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-10">
        <div className="text-center lg:text-left">
          <motion.span
            {...revealOnMount(reducedMotion)}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-gold"
          >
            <Star className="size-3.5 fill-gold text-gold" />
            Argenteuil · Halal · Label Rouge
          </motion.span>

          <motion.h1
            {...revealOnMount(reducedMotion)}
            transition={{ delay: 0.1 }}
            className="mx-auto max-w-[16ch] text-5xl leading-[1.05] text-ivory sm:text-6xl lg:mx-0 lg:text-6xl xl:text-7xl"
          >
            La qualité qui se <span className="text-blood-red-bright">goûte</span>, pas qui se raconte
          </motion.h1>

          <motion.p
            {...revealOnMount(reducedMotion)}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-6 max-w-[46ch] text-base text-muted-foreground sm:text-lg lg:mx-0"
          >
            Boucherie familiale à {business.address.city} depuis {business.since} —{" "}
            {business.origin.toLowerCase()}, {business.labels.join(", ").toLowerCase()}.
          </motion.p>

          <motion.div
            {...revealOnMount(reducedMotion)}
            transition={{ delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            <a
              href="#contact"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-blood-red px-6 py-3 text-sm font-bold text-ivory shadow-[0_16px_32px_-12px_rgba(140,29,24,0.6)] transition-transform hover:-translate-y-0.5 hover:bg-blood-red-bright"
            >
              Nous contacter
              <ArrowRight className="size-4" />
            </a>
            <a
              href="#avis"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-bold text-ivory transition-colors hover:bg-white/10"
            >
              Voir les avis
            </a>
          </motion.div>
        </div>

        <motion.div
          {...revealOnMount(reducedMotion)}
          transition={{ delay: 0.25 }}
          className="relative mx-auto aspect-[4/5] w-full max-w-sm lg:max-w-none"
        >
          <div aria-hidden="true" className="absolute inset-3 rounded-[3rem] bg-blood-red/20 sm:inset-6" />
          <img
            src="/images/hero/vitrine-interieur.webp"
            alt="Vitrine réfrigérée et comptoir de la Boucherie Salam Champioux à Argenteuil"
            width={806}
            height={1020}
            fetchPriority="high"
            decoding="async"
            className="relative size-full rounded-[2.5rem] object-cover shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)]"
          />
        </motion.div>
      </div>

      <motion.div
        {...revealOnMount(reducedMotion)}
        transition={{ delay: 0.4 }}
        className="relative z-[3] mt-auto border-t border-white/10 bg-black/30"
      >
        <div className="mx-auto grid max-w-4xl grid-cols-1 divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {heroStats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1 px-6 py-7 text-center">
              <span className="font-display text-3xl tracking-wide text-gold">{stat.value}</span>
              <span className="text-xs font-medium text-muted-foreground">{stat.label}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
