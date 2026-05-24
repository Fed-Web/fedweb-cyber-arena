type LogoProps = {
  className?: string;
};

export default function Logo({ className = '' }: LogoProps) {
  return (
    <a
      href="#home"
      aria-label="Cyber Arena home"
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      <span className="relative grid h-9 w-9 place-items-center">
        <span className="absolute inset-0 rounded-lg bg-gradient-to-br from-neon-cyan/40 to-neon-violet/40 blur-md opacity-70 transition group-hover:opacity-100" />
        <svg
          viewBox="0 0 64 64"
          className="relative h-9 w-9"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="logoGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
          </defs>
          <rect
            x="2"
            y="2"
            width="60"
            height="60"
            rx="12"
            fill="#0a0c14"
            stroke="url(#logoGrad)"
            strokeWidth="2"
          />
          <path
            d="M16 22 L32 14 L48 22 L48 42 L32 50 L16 42 Z"
            fill="none"
            stroke="url(#logoGrad)"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="32" r="5" fill="url(#logoGrad)" />
        </svg>
      </span>
      <span className="font-display text-base font-semibold tracking-[0.18em] text-white sm:text-lg">
        CYBER<span className="text-neon-cyan">/</span>ARENA
      </span>
    </a>
  );
}
