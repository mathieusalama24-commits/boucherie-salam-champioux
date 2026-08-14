import { Clock, MapPin, Phone } from "lucide-react";
import { business, hours, socials } from "@/data/site-content";

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path d="M16.6 5.82a4.28 4.28 0 0 1-.9-2.65h-3.02v13.06a2.6 2.6 0 1 1-1.85-2.49V10.6a5.6 5.6 0 1 0 4.87 5.55V9.4a7.26 7.26 0 0 0 4.24 1.36V7.74a4.27 4.27 0 0 1-3.34-1.92Z" />
    </svg>
  );
}

function SnapchatIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path d="M12 2.5c2.9 0 4.9 2.1 4.9 4.9 0 1 0 2 .1 2.6.4.1 1 .3 1.4.6.3.2.4.6.2.9-.2.4-.7.6-1.4.9.1.3.4 1 1.2 1.5.4.3.9.4 1.3.5.3.1.5.4.5.7 0 .5-.6.9-1.8 1.2-.1.2-.1.5-.2.8-.1.4-.5.6-.9.6h-.1c-.4 0-.9-.1-1.4-.1-.5 0-1 .2-1.5.6-.6.5-1.3 1-2.3 1s-1.7-.5-2.3-1c-.5-.4-1-.6-1.5-.6-.6 0-1 .1-1.4.1h-.1c-.4 0-.8-.2-.9-.6-.1-.3-.1-.6-.2-.8-1.2-.3-1.8-.7-1.8-1.2 0-.3.2-.6.5-.7.4-.1.9-.2 1.3-.5.8-.5 1.1-1.2 1.2-1.5-.7-.3-1.2-.5-1.4-.9-.2-.3-.1-.7.2-.9.4-.3 1-.5 1.4-.6.1-.6.1-1.6.1-2.6 0-2.8 2-4.9 4.9-4.9Z" />
    </svg>
  );
}

export function TopBar() {
  return (
    <div className="hidden md:block bg-blood-red text-ivory text-sm">
      <div className="mx-auto max-w-6xl px-6 h-9 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-1.5">
            <Clock className="size-3.5" />
            {hours.map((h) => `${h.days} · ${h.hours}`).join(" — ")}
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin className="size-3.5" />
            {business.address.street}, {business.address.city}
          </span>
        </div>
        <div className="flex items-center gap-5">
          <a href={business.phoneHref} className="flex items-center gap-1.5 font-semibold hover:text-gold transition-colors">
            <Phone className="size-3.5" />
            {business.phone}
          </a>
          <div className="flex items-center gap-3">
            <a href={socials.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:text-gold transition-colors">
              <InstagramIcon />
            </a>
            <a href={socials.tiktok} target="_blank" rel="noreferrer" aria-label="TikTok" className="hover:text-gold transition-colors">
              <TikTokIcon />
            </a>
            <a href={socials.snapchat} target="_blank" rel="noreferrer" aria-label="Snapchat" className="hover:text-gold transition-colors">
              <SnapchatIcon />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
