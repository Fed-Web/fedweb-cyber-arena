import { Instagram, Youtube, MessageCircle, Music2, MapPin, Clock, Phone } from 'lucide-react';
import Logo from './Logo';
import { site, navLinks } from '../data/site';

const socialIcons: Record<string, typeof Instagram> = {
  ig: Instagram,
  yt: Youtube,
  dc: MessageCircle,
  tt: Music2,
};

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-ink-950">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon-cyan/40 to-transparent" />

      <div className="container-x py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-zinc-400">
              A premium e-sports arena in Jakarta. RTX hardware, 240Hz panels,
              barista coffee, and zero compromises.
            </p>

            <div className="mt-6 flex items-center gap-2">
              {site.socials.map((s) => {
                const Icon = socialIcons[s.key] ?? Instagram;
                return (
                  <a
                    key={s.key}
                    href={s.href}
                    aria-label={s.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 transition hover:-translate-y-0.5 hover:border-neon-cyan/40 hover:text-neon-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-zinc-300 transition hover:text-white"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
              Visit
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-3 text-zinc-300">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-neon-cyan" />
                {site.address}
              </li>
              <li className="flex items-center gap-3 text-zinc-300">
                <Clock className="h-4 w-4 flex-shrink-0 text-neon-cyan" />
                <span>{site.hours}</span>
                <span className="ml-1 inline-flex h-1.5 w-1.5 rounded-full bg-neon-green animate-pulse-soft" />
              </li>
              <li className="flex items-center gap-3 text-zinc-300">
                <Phone className="h-4 w-4 flex-shrink-0 text-neon-cyan" />
                <a
                  href={`tel:${site.phone.replace(/\s+/g, '')}`}
                  className="transition hover:text-white"
                >
                  {site.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <div>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-5">
            <a href="#" className="transition hover:text-zinc-300">
              Privacy
            </a>
            <a href="#" className="transition hover:text-zinc-300">
              Terms
            </a>
            <span className="font-mono uppercase tracking-widest">
              v1.0 · jakarta
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
