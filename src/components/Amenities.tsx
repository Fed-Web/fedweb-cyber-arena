import { amenities } from '../data/amenities';

export default function Amenities() {
  return (
    <section id="amenities" className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:items-end">
          <div>
            <span className="section-eyebrow">Inside the Arena</span>
            <h2 className="heading-lg mt-4 text-white">
              Built for <span className="text-grad">long sessions</span>, not
              short stints.
            </h2>
            <p className="mt-4 max-w-md text-zinc-400">
              Every detail is dialed in — air, light, sound, and seating —
              because performance starts before you even click "ready up".
            </p>
          </div>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {amenities.map((a) => (
            <li
              key={a.title}
              className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-900/60 p-5 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-neon-cyan/40 hover:bg-ink-900/80"
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-neon-cyan/10 blur-2xl opacity-0 transition group-hover:opacity-100" />
              <div className="relative">
                <div className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-neon-cyan transition group-hover:border-neon-cyan/40 group-hover:shadow-[0_0_20px_rgba(34,211,238,0.25)]">
                  <a.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-white">
                  {a.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                  {a.desc}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
