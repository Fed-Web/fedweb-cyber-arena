import { ArrowRight, Phone } from 'lucide-react';
import { site } from '../data/site';

export default function CTA() {
  return (
    <section id="book" className="relative py-20 sm:py-28">
      <div className="container-x">
        <div className="glow-border relative overflow-hidden rounded-3xl bg-ink-900/70 p-8 backdrop-blur sm:p-14">
          {/* glow background */}
          <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60%] -translate-x-1/2 rounded-full bg-neon-cyan/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 right-0 h-72 w-72 rounded-full bg-neon-violet/15 blur-3xl" />
          <div className="pointer-events-none absolute inset-0 bg-grid-faint [background-size:32px_32px] opacity-30" />

          <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <span className="section-eyebrow">Reserve a Rig</span>
              <h2 className="heading-lg mt-4 text-white">
                Squad night, scrim block, or solo grind —{' '}
                <span className="text-grad">we hold the seat.</span>
              </h2>
              <p className="mt-4 max-w-xl text-zinc-400">
                Lock in your tier and time slot in 30 seconds. Walk in,
                fingerprint login, and your last save is already loaded.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a href="#book" className="btn-primary">
                  Book a Rig
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={`tel:${site.phone.replace(/\s+/g, '')}`}
                  className="btn-secondary"
                >
                  <Phone className="h-4 w-4" />
                  {site.phone}
                </a>
              </div>
            </div>

            {/* Mini booking preview card */}
            <div className="relative">
              <div className="rounded-2xl border border-white/[0.08] bg-ink-950/60 p-5 backdrop-blur">
                <div className="flex items-center justify-between text-[11px] uppercase tracking-widest text-zinc-500">
                  <span>Booking · #CA-0421</span>
                  <span className="flex items-center gap-1.5 text-neon-green">
                    <span className="h-1.5 w-1.5 rounded-full bg-neon-green animate-pulse-soft" />
                    Confirmed
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  {[
                    ['Tier', 'VIP'],
                    ['Rig', 'A-12'],
                    ['Date', 'Today'],
                    ['Slot', '20:00 – 02:00'],
                  ].map(([k, v]) => (
                    <div
                      key={k}
                      className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2.5"
                    >
                      <div className="text-[10px] uppercase tracking-widest text-zinc-500">
                        {k}
                      </div>
                      <div className="mt-1 font-mono text-zinc-100">{v}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-4">
                  <span className="text-xs text-zinc-400">Total · 6h</span>
                  <span className="font-display text-lg font-semibold text-white">
                    Rp150.000
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
