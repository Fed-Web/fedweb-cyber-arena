import PricingCard from './PricingCard';
import { tiers } from '../data/pricing';

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-neon-cyan/40 to-transparent" />

      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow">Specs & Pricing</span>
          <h2 className="heading-lg mt-4 text-white">
            Pick your <span className="text-grad">battle station</span>
          </h2>
          <p className="mt-4 text-balance text-zinc-400">
            Every rig in the house is hand-built around a 10M IDR-class
            performance target — Ryzen CPUs, RTX GPUs, and high-refresh
            displays. Choose the tier that matches your grind.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:gap-7 md:grid-cols-2 xl:grid-cols-3">
          {tiers.map((tier) => (
            <PricingCard key={tier.id} tier={tier} />
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-xl text-center text-xs text-zinc-500">
          Prices in IDR. Booking pack hours valid for 30 days. Student discount
          15% on weekdays before 5 PM.
        </p>
      </div>
    </section>
  );
}
