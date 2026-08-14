import { business, hours, nav, socials } from "@/data/site-content";

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-secondary py-14 text-secondary-foreground/70">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-10 sm:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <div className="mb-3 flex items-center gap-2.5">
              <img src="/logo.png" alt="Logo Boucherie Salam Champioux" className="size-9 rounded-full bg-ivory object-contain p-0.5" />
              <span className="font-display text-lg tracking-wide text-secondary-foreground">
                {business.name}
              </span>
            </div>
            <p className="max-w-[38ch] text-sm">
              Boucherie halal familiale à Argenteuil depuis {business.since} — viande {business.origin.toLowerCase()},
              {" "}{business.labels.join(", ")}.
            </p>
            <div className="mt-4 flex items-center gap-3">
              <a href={socials.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:text-gold">
                <InstagramIcon />
              </a>
              <a href={socials.tiktok} target="_blank" rel="noreferrer" className="text-xs font-medium hover:text-gold">
                TikTok
              </a>
              <a href={socials.snapchat} target="_blank" rel="noreferrer" className="text-xs font-medium hover:text-gold">
                Snapchat
              </a>
            </div>
          </div>

          <div>
            <h5 className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-secondary-foreground/50">
              Infos pratiques
            </h5>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li>
                <a href={business.phoneHref} className="hover:text-gold">{business.phone}</a>
              </li>
              <li>
                {business.address.street}, {business.address.postalCode} {business.address.city}
              </li>
              {hours.map((row) => (
                <li key={row.days} className="text-secondary-foreground/55">
                  {row.days} : {row.hours}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-secondary-foreground/50">
              Navigation
            </h5>
            <ul className="flex flex-col gap-2.5 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="hover:text-gold">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-secondary-foreground/10 pt-6 text-xs text-secondary-foreground/40 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} {business.name}. Tous droits réservés.
          </span>
          <span>Boucherie halal — Argenteuil.</span>
        </div>
      </div>
    </footer>
  );
}
