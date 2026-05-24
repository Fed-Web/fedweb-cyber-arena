import { MapPin, Clock, Phone, Navigation } from 'lucide-react';
import { site } from '../data/site';

export default function Location() {
  return (
    <section id="location" className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-stretch">
          <div className="flex flex-col">
            <span className="section-eyebrow">Find Us</span>
            <h2 className="heading-lg mt-4 text-white">
              In the heart of the <span className="text-grad">city</span>
            </h2>
            <p className="mt-4 text-zinc-400">
              Two minutes from the MRT, with secure parking and 24/7 staff.
              Walk-ins welcome — but we won't lie, booking saves you the wait.
            </p>

            <ul className="mt-8 space-y-4">
              <InfoRow icon={MapPin} label="Address" value={site.address} />
              <InfoRow icon={Clock} label="Hours" value={site.hours} accent />
              <InfoRow icon={Phone} label="Phone" value={site.phone} />
            </ul>

            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary mt-8 self-start"
            >
              <Navigation className="h-4 w-4" />
              Get Directions
            </a>
          </div>

          {/* Map */}
          <div className="glow-border relative min-h-[360px] overflow-hidden rounded-3xl bg-ink-900/60 p-1.5">
            <div className="relative h-full w-full overflow-hidden rounded-[20px]">
              {/* Subtle overlay to keep map on-brand */}
              <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-tr from-ink-950/40 via-transparent to-neon-violet/10 mix-blend-multiply" />
              <iframe
                title="Cyber Arena location"
                src={site.mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[360px] w-full grayscale-[40%] contrast-[1.05] saturate-[0.9]"
                style={{ border: 0, filter: 'invert(0.92) hue-rotate(180deg)' }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
  accent = false,
}: {
  icon: typeof MapPin;
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <li className="flex items-start gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
      <div className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-neon-cyan">
        <Icon className="h-4.5 w-4.5" />
      </div>
      <div>
        <div className="text-[11px] uppercase tracking-widest text-zinc-500">
          {label}
        </div>
        <div
          className={`mt-1 text-sm font-medium ${
            accent ? 'text-neon-green' : 'text-zinc-100'
          }`}
        >
          {value}
          {accent && (
            <span className="ml-2 inline-block h-1.5 w-1.5 rounded-full bg-neon-green animate-pulse-soft align-middle" />
          )}
        </div>
      </div>
    </li>
  );
}
