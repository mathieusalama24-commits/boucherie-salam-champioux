import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Quote, Star } from "lucide-react";
import { ratingSources, reviews } from "@/data/site-content";
import { fadeInUp, staggerContainer, reveal } from "@/lib/motion";

const INITIAL_COUNT = 6;

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

function Stars({ count, className = "size-4" }: { count: number; className?: string }) {
  return (
    <div className="flex gap-0.5" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`${className} ${i < count ? "fill-gold text-gold" : "fill-muted text-muted"}`}
        />
      ))}
    </div>
  );
}

export function Reviews() {
  const reducedMotion = useReducedMotion();
  const [expanded, setExpanded] = useState(false);
  const visibleReviews = expanded ? reviews : reviews.slice(0, INITIAL_COUNT);

  return (
    <section id="avis" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <motion.div variants={fadeInUp} {...reveal(reducedMotion)} className="mb-12 max-w-xl">
          <span className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-gold">
            <span className="h-0.5 w-7 bg-gold" />
            Avis clients
          </span>
          <h2 className="text-4xl text-foreground sm:text-5xl">Ce que disent nos clients</h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          {...reveal(reducedMotion)}
          className="mb-8 grid gap-5 sm:grid-cols-2"
        >
          {ratingSources.map((rating) => (
            <motion.a
              key={rating.source}
              variants={fadeInUp}
              href={rating.url}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between gap-4 rounded-2xl bg-blood-red px-6 py-6 text-ivory shadow-[0_16px_36px_-20px_rgba(140,29,24,0.6)] transition-colors hover:bg-blood-red-bright"
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-ivory/60">
                  {rating.source}
                </span>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="font-display text-3xl tracking-wide text-ivory">
                    {rating.score.toString().replace(".", ",")}/5
                  </span>
                  <Stars count={Math.round(rating.score)} className="size-4" />
                </div>
              </div>
              <span className="text-sm font-medium text-ivory/60">
                {rating.count} avis
              </span>
            </motion.a>
          ))}
        </motion.div>

        <motion.div
          variants={staggerContainer}
          {...reveal(reducedMotion)}
          className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5 [&>*]:break-inside-avoid"
        >
          {visibleReviews.map((review) => (
            <motion.div key={review.name + review.relativeDate} variants={fadeInUp}>
              <div className="relative flex flex-col gap-4 overflow-hidden rounded-2xl bg-blood-red p-6 text-ivory shadow-[0_16px_36px_-20px_rgba(140,29,24,0.6)]">
                <Quote className="absolute -top-2 right-5 size-14 text-ivory/10" fill="currentColor" strokeWidth={0} aria-hidden="true" />
                <div className="relative flex items-center gap-3">
                  <span
                    className="flex size-10 shrink-0 items-center justify-center rounded-full bg-ivory/15 font-display text-sm tracking-wide text-ivory"
                    aria-hidden="true"
                  >
                    {initials(review.name)}
                  </span>
                  <div className="min-w-0 leading-tight">
                    <div className="truncate font-semibold text-ivory">{review.name}</div>
                    <div className="text-xs text-ivory/60">
                      {review.meta} · {review.relativeDate}
                    </div>
                  </div>
                </div>
                <Stars count={review.rating} />
                <p className="relative text-[0.95rem] leading-relaxed text-ivory/90">{review.text}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {reviews.length > INITIAL_COUNT && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
            >
              {expanded ? "Afficher moins" : "Afficher plus d'avis"}
              <ChevronDown className={`size-4 transition-transform ${expanded ? "rotate-180" : ""}`} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
