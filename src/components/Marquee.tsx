const items = [
  'RTX 4060 Ti',
  'Ryzen 7 7800X3D',
  '240Hz QHD',
  '1Gbps Fiber',
  'Razer Huntsman',
  'HyperX Cloud II',
  'DDR5 6000 MT/s',
  '<8ms Ping',
  'Faceit Ready',
  'Tournament Floor',
];

export default function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-white/[0.06] bg-ink-900/40 py-5">
      <div
        className="flex w-max animate-marquee gap-12 whitespace-nowrap pr-12"
        aria-hidden="true"
      >
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-zinc-500"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-neon-cyan/70" />
            {item}
          </span>
        ))}
      </div>

      {/* edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink-950 to-transparent" />
    </div>
  );
}
