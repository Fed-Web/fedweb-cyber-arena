import { ArrowRight, PlayCircle, Zap, Wifi, Cpu } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden pt-28 sm:pt-36"
    >
      {/* Background layers */}
      <div className="absolute inset-0 -z-10 bg-radial-glow" />
      <div className="absolute inset-0 -z-10 bg-grid-faint [background-size:42px_42px] [mask-image:radial-gradient(ellipse_at_center,_black_30%,_transparent_75%)] opacity-60" />
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[60vh] scanline opacity-30" />

      {/* Floating orbs */}
      <div className="pointer-events-none absolute -left-24 top-24 -z-10 h-72 w-72 rounded-full bg-neon-cyan/20 blur-3xl animate-float" />
      <div
        className="pointer-events-none absolute -right-32 top-40 -z-10 h-80 w-80 rounded-full bg-neon-violet/20 blur-3xl animate-float"
        style={{ animationDelay: '-2.5s' }}
      />

      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-eyebrow animate-pulse-soft">
            <span className="h-1.5 w-1.5 rounded-full bg-neon-cyan shadow-[0_0_10px_#22d3ee]" />
            Now open · Jakarta · 24/7
          </span>

          <h1 className="heading-xl mt-6 text-white">
            Elevate Your <span className="text-grad">Gaming</span>
            <br className="hidden sm:block" /> Experience
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-balance text-base leading-relaxed text-zinc-400 sm:text-lg">
            A premium e-sports arena built around comfort, speed, and serious
            hardware. RTX rigs, 240Hz panels, and silky 1Gbps fiber — tuned for
            ranked grinds, scrims, and squad nights.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="#book" className="btn-primary">
              Book a Rig
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#pricing" className="btn-secondary">
              <PlayCircle className="h-4 w-4" />
              View Pricing
            </a>
          </div>

          {/* Stat strip */}
          <ul className="mx-auto mt-12 grid max-w-3xl grid-cols-3 gap-3 sm:gap-6">
            {[
              { icon: Cpu, label: 'RTX-class GPUs', value: '40+' },
              { icon: Zap, label: 'Refresh rate', value: '240Hz' },
              { icon: Wifi, label: 'Fiber uplink', value: '1Gbps' },
            ].map((s) => (
              <li
                key={s.label}
                className="glow-border rounded-2xl bg-white/[0.03] p-4 sm:p-5 backdrop-blur"
              >
                <div className="relative z-10 flex flex-col items-center gap-1.5 text-center">
                  <s.icon className="h-5 w-5 text-neon-cyan" />
                  <span className="font-display text-xl font-semibold text-white sm:text-2xl">
                    {s.value}
                  </span>
                  <span className="text-[11px] uppercase tracking-wider text-zinc-400">
                    {s.label}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Hero "monitor" mockup */}
        <HeroMockup />
      </div>
    </section>
  );
}

function HeroMockup() {
  return (
    <div className="relative mx-auto mt-16 max-w-5xl px-2 sm:mt-20">
      <div className="glow-border relative overflow-hidden rounded-3xl bg-ink-900/80 p-1.5 shadow-[0_30px_120px_-20px_rgba(34,211,238,0.25)] backdrop-blur">
        <div className="relative overflow-hidden rounded-[20px] border border-white/[0.06] bg-ink-900">
          {/* fake terminal header */}
          <div className="flex items-center gap-2 border-b border-white/[0.05] bg-ink-950/60 px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/60" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/60" />
            <span className="ml-3 font-mono text-[11px] uppercase tracking-widest text-zinc-500">
              cyber-arena ▸ rig-status.live
            </span>
          </div>

          {/* mock content */}
          <div className="grid grid-cols-1 gap-4 p-6 md:grid-cols-3">
            {[
              {
                tag: 'RIG-12 · VIP',
                title: 'Valorant',
                meta: '240 FPS · 4ms · Diamond',
                accent: 'from-neon-cyan/40 to-transparent',
              },
              {
                tag: 'RIG-07 · PRO',
                title: 'CS2',
                meta: '380 FPS · 2ms · Faceit lvl 9',
                accent: 'from-neon-violet/40 to-transparent',
              },
              {
                tag: 'RIG-23 · REG',
                title: 'Mobile Legends',
                meta: '120 FPS · Mythic',
                accent: 'from-neon-green/40 to-transparent',
              },
            ].map((card) => (
              <div
                key={card.tag}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-800/50 p-4 transition hover:border-neon-cyan/40"
              >
                <div
                  className={`absolute inset-0 -z-0 bg-gradient-to-br ${card.accent} opacity-0 transition group-hover:opacity-100`}
                />
                <div className="relative">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                    {card.tag}
                  </div>
                  <div className="mt-2 font-display text-lg font-semibold text-white">
                    {card.title}
                  </div>
                  <div className="mt-1 text-xs text-zinc-400">{card.meta}</div>
                  <div className="mt-4 flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-neon-green animate-pulse-soft" />
                    <span className="text-[11px] font-medium uppercase tracking-wider text-neon-green">
                      Live
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reflection / glow */}
      <div className="pointer-events-none absolute inset-x-12 -bottom-12 h-24 rounded-full bg-neon-cyan/15 blur-3xl" />
    </div>
  );
}
