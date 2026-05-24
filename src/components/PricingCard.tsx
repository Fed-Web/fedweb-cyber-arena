import { Check, ArrowRight, Cpu, Monitor, MemoryStick, Mouse, Headphones } from 'lucide-react';
import type { Tier } from '../data/pricing';

const accentMap = {
  cyan: {
    ring: 'hover:shadow-neon hover:border-neon-cyan/50',
    text: 'text-neon-cyan',
    chipBg: 'bg-neon-cyan/10 border-neon-cyan/30 text-neon-cyan',
    btn: 'btn-secondary',
  },
  violet: {
    ring: 'hover:shadow-neon-violet hover:border-neon-violet/50',
    text: 'text-neon-violet',
    chipBg: 'bg-neon-violet/10 border-neon-violet/30 text-neon-violet',
    btn: 'btn-primary',
  },
  green: {
    ring: 'hover:shadow-neon-green hover:border-neon-green/50',
    text: 'text-neon-green',
    chipBg: 'bg-neon-green/10 border-neon-green/30 text-neon-green',
    btn: 'btn-secondary',
  },
} as const;

const specIconMap: Record<string, typeof Cpu> = {
  CPU: Cpu,
  GPU: Monitor,
  Memory: MemoryStick,
  Display: Monitor,
  Peripherals: Mouse,
  Audio: Headphones,
};

function formatIDR(value: number) {
  return new Intl.NumberFormat('id-ID').format(value);
}

export default function PricingCard({ tier }: { tier: Tier }) {
  const a = accentMap[tier.accent];

  return (
    <article
      className={[
        'relative flex h-full flex-col rounded-3xl border bg-ink-900/60 p-6 backdrop-blur transition-all duration-300 sm:p-7',
        tier.highlight
          ? 'border-neon-violet/50 shadow-neon-violet'
          : 'border-white/[0.07]',
        a.ring,
      ].join(' ')}
    >
      {tier.highlight && (
        <div className="pointer-events-none absolute inset-0 -z-0 rounded-3xl bg-gradient-to-b from-neon-violet/[0.08] via-transparent to-transparent" />
      )}

      <header className="relative">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-2xl font-semibold tracking-tight text-white">
            {tier.name}
          </h3>
          {tier.badge && (
            <span
              className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest ${a.chipBg}`}
            >
              {tier.badge}
            </span>
          )}
        </div>
        <p className="mt-2 text-sm leading-relaxed text-zinc-400">
          {tier.blurb}
        </p>

        <div className="mt-6 flex items-end gap-2">
          <span className="font-display text-4xl font-bold text-white">
            Rp{formatIDR(tier.priceHour)}
          </span>
          <span className="mb-1 text-sm text-zinc-500">/hour</span>
        </div>
        <div className="mt-1 text-xs text-zinc-500">
          or{' '}
          <span className="font-semibold text-zinc-300">
            Rp{formatIDR(tier.pricePackage.price)}
          </span>{' '}
          / {tier.pricePackage.label ?? `${tier.pricePackage.hours}h pack`}
        </div>
      </header>

      <div className="my-6 neon-divider" />

      <div className="relative">
        <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
          Hardware
        </div>
        <ul className="mt-3 grid grid-cols-1 gap-2.5">
          {tier.specs.map((s) => {
            const Icon = specIconMap[s.label] ?? Cpu;
            return (
              <li
                key={s.label}
                className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.05] bg-white/[0.02] px-3 py-2.5"
              >
                <span className="flex items-center gap-2 text-xs uppercase tracking-wider text-zinc-500">
                  <Icon className={`h-3.5 w-3.5 ${a.text}`} />
                  {s.label}
                </span>
                <span className="text-right font-mono text-[12px] text-zinc-200">
                  {s.value}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-6 relative">
        <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
          Includes
        </div>
        <ul className="mt-3 space-y-2">
          {tier.perks.map((perk) => (
            <li key={perk} className="flex items-start gap-2.5 text-sm text-zinc-300">
              <Check className={`mt-0.5 h-4 w-4 flex-shrink-0 ${a.text}`} />
              <span>{perk}</span>
            </li>
          ))}
        </ul>
      </div>

      <a
        href="#book"
        className={`${a.btn} mt-7 w-full`}
        aria-label={`Book ${tier.name} tier`}
      >
        Book {tier.name}
        <ArrowRight className="h-4 w-4" />
      </a>
    </article>
  );
}
