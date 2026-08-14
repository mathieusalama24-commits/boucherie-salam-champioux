import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { MapPin, Clock, Phone, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { business, hours, socials } from "@/data/site-content";
import { fadeInUp, reveal } from "@/lib/motion";

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

const schema = z.object({
  nom: z.string().min(2, "Indiquez votre nom"),
  email: z.string().email("Adresse e-mail invalide"),
  telephone: z.string().min(6, "Indiquez un numéro de téléphone"),
  message: z.string().min(5, "Décrivez brièvement votre demande"),
  consentement: z
    .boolean()
    .refine((val) => val === true, "Le consentement est requis pour vous recontacter"),
});

type FormValues = z.infer<typeof schema>;

function encode(data: Record<string, string>) {
  return Object.keys(data)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
    .join("&");
}

const mapQuery = encodeURIComponent(
  `${business.address.street}, ${business.address.postalCode} ${business.address.city}`,
);

export function Contact() {
  const reducedMotion = useReducedMotion();
  const [status, setStatus] = useState<"idle" | "submitting" | "sent">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    setStatus("submitting");
    try {
      await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode({ "form-name": "contact", ...values, consentement: "oui" }),
      });
      setStatus("sent");
      reset();
    } catch {
      setStatus("idle");
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <motion.div variants={fadeInUp} {...reveal(reducedMotion)} className="mb-12 max-w-xl">
          <span className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-gold">
            <span className="h-0.5 w-7 bg-gold" />
            Contact
          </span>
          <h2 className="text-4xl text-foreground sm:text-5xl">Passer commande ou nous écrire</h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-[0.85fr_1.15fr]">
          <motion.div variants={fadeInUp} {...reveal(reducedMotion)} className="flex flex-col gap-5">
            <div className="rounded-2xl bg-blood-red p-7 text-ivory shadow-[0_16px_36px_-20px_rgba(140,29,24,0.6)]">
              <span className="mb-3 block text-xs font-bold uppercase tracking-[0.14em] text-gold">
                Suivez-nous
              </span>
              <div className="flex items-center gap-4">
                <a href={socials.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-ivory hover:text-gold">
                  <InstagramIcon />
                  Instagram
                </a>
                <a href={socials.tiktok} target="_blank" rel="noreferrer" className="text-ivory hover:text-gold">
                  TikTok
                </a>
                <a href={socials.snapchat} target="_blank" rel="noreferrer" className="text-ivory hover:text-gold">
                  Snapchat
                </a>
              </div>
              <p className="mt-4 text-sm text-ivory/70">
                {business.address.street}, {business.address.postalCode} {business.address.city}
              </p>
            </div>

            <div className="rounded-2xl bg-blood-red p-6 text-ivory shadow-[0_16px_36px_-20px_rgba(140,29,24,0.6)]">
              <div className="mb-3 flex items-center gap-2.5 text-ivory">
                <Phone className="size-5" strokeWidth={1.8} />
                <span className="text-sm font-semibold text-ivory">Téléphone</span>
              </div>
              <p className="flex flex-col gap-1 text-sm text-ivory/70">
                <a href={business.phoneHref} className="font-medium text-ivory hover:text-gold">
                  {business.phone}
                </a>
                <a href={business.mobileHref} className="hover:text-gold">
                  {business.mobile}
                </a>
              </p>
            </div>

            <div className="rounded-2xl bg-blood-red p-6 text-ivory shadow-[0_16px_36px_-20px_rgba(140,29,24,0.6)]">
              <div className="mb-3 flex items-center gap-2.5 text-ivory">
                <MapPin className="size-5" strokeWidth={1.8} />
                <span className="text-sm font-semibold text-ivory">Adresse</span>
              </div>
              <p className="text-sm text-ivory/70">
                {business.address.street}, {business.address.postalCode} {business.address.city}
              </p>
            </div>

            <div className="rounded-2xl bg-blood-red p-6 text-ivory shadow-[0_16px_36px_-20px_rgba(140,29,24,0.6)]">
              <div className="mb-3 flex items-center gap-2.5 text-ivory">
                <Clock className="size-5" strokeWidth={1.8} />
                <span className="text-sm font-semibold text-ivory">Horaires</span>
              </div>
              <dl className="flex flex-col gap-1.5">
                {hours.map((row) => (
                  <div key={row.days} className="flex items-baseline justify-between gap-4 text-sm">
                    <dt className="text-ivory/70">{row.days}</dt>
                    <dd className="font-medium text-ivory">{row.hours}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border shadow-[0_20px_44px_-24px_rgba(0,0,0,0.4)]">
              <iframe
                title={`Localisation ${business.name} — ${business.address.street}, ${business.address.postalCode} ${business.address.city}`}
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                className="h-[220px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            {...reveal(reducedMotion)}
            className="rounded-2xl border border-border bg-card p-7 shadow-[0_20px_44px_-24px_rgba(0,0,0,0.3)] sm:p-9"
          >
            {status === "sent" ? (
              <div className="flex h-full min-h-[320px] flex-col items-center justify-center gap-3 text-center">
                <CheckCircle2 className="size-12 text-blood-red-bright" />
                <h3 className="text-xl font-semibold text-foreground">Demande envoyée</h3>
                <p className="max-w-[36ch] text-sm text-muted-foreground">
                  Nous vous recontactons dans les meilleurs délais.
                </p>
              </div>
            ) : (
              <form
                name="contact"
                data-netlify="true"
                netlify-honeypot="bot-field"
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col gap-5"
              >
                <input type="hidden" name="form-name" value="contact" />
                <p className="hidden">
                  <label>
                    Ne pas remplir : <input name="bot-field" />
                  </label>
                </p>

                <h3 className="text-xl font-semibold text-foreground">Nous écrire</h3>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="nom">Nom et prénom</Label>
                    <Input id="nom" autoComplete="name" className="h-11" {...register("nom")} />
                    {errors.nom && <p className="text-xs text-destructive">{errors.nom.message}</p>}
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="telephone">Téléphone</Label>
                    <Input id="telephone" type="tel" autoComplete="tel" className="h-11" {...register("telephone")} />
                    {errors.telephone && (
                      <p className="text-xs text-destructive">{errors.telephone.message}</p>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="email">E-mail</Label>
                  <Input id="email" type="email" autoComplete="email" className="h-11" {...register("email")} />
                  {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="message">Votre demande</Label>
                  <Textarea
                    id="message"
                    rows={4}
                    placeholder="Commande, question, événement..."
                    {...register("message")}
                  />
                  {errors.message && <p className="text-xs text-destructive">{errors.message.message}</p>}
                </div>

                <label className="flex items-start gap-2.5 text-xs text-muted-foreground">
                  <input
                    type="checkbox"
                    className="mt-0.5 size-4 shrink-0 accent-blood-red"
                    {...register("consentement")}
                  />
                  J'accepte d'être recontacté(e) au sujet de ma demande.
                </label>
                {errors.consentement && (
                  <p className="-mt-3 text-xs text-destructive">{errors.consentement.message}</p>
                )}

                <Button
                  type="submit"
                  disabled={status === "submitting"}
                  className="h-12 rounded-full bg-blood-red text-base font-semibold text-ivory hover:bg-blood-red-bright"
                >
                  {status === "submitting" ? "Envoi..." : "Envoyer ma demande"}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
