import { ArrowUpRight } from 'lucide-react';
import { fnbItems } from '../data/amenities';

export default function FoodAndBeverage() {
  return (
    <section id="fnb" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-neon-violet/[0.04] to-transparent" />

      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow">Food & Beverage</span>
          <h2 className="heading-lg mt-4 text-white">
            Fueled by a <span className="text-grad">full kitchen</span>
          </h2>
          <p className="mt-4 text-balance text-zinc-400">
            No instant noodle stations here. Order from a real menu — barista
            coffee, hot meals, and energy drinks — delivered to your booth in
            under 10 minutes.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {fnbItems.map((item) => (
            <article
              key={item.title}
              className="group glow-border relative overflow-hidden rounded-3xl bg-ink-900/60 p-6 backdrop-blur transition hover:bg-ink-900/80"
            >
              <div className="relative z-10 flex h-full flex-col">
                <div className="flex items-center justify-between">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-gradient-to-br from-neon-cyan/15 to-neon-violet/15 text-white">
                    <item.icon className="h-5 w-5 text-neon-cyan" />
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-zinc-300">
                    {item.price}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {item.desc}
                </p>
                <a
                  href="#book"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-neon-cyan transition hover:gap-2.5"
                >
                  See full menu
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
