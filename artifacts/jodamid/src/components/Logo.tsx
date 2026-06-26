export function Logo({ size = 36 }: { size?: number }) {
  return (
    <div className="flex items-center gap-2">
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-label="JODAMID crest">
        <defs>
          <linearGradient id="jodaG" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="oklch(0.38 0.22 305)" />
            <stop offset="100%" stopColor="oklch(0.58 0.16 310)" />
          </linearGradient>
        </defs>
        <path d="M14 18 L20 26 L26 16 L32 26 L38 16 L44 26 L50 18 L48 30 L16 30 Z" fill="url(#jodaG)" />
        <circle cx="20" cy="26" r="2" fill="oklch(0.78 0.13 80)" />
        <circle cx="32" cy="26" r="2" fill="oklch(0.78 0.13 80)" />
        <circle cx="44" cy="26" r="2" fill="oklch(0.78 0.13 80)" />
        <path d="M18 32 H46 V44 C46 52 38 58 32 60 C26 58 18 52 18 44 Z" fill="url(#jodaG)" stroke="oklch(0.78 0.13 80)" strokeWidth="1.5" />
        <text x="32" y="50" textAnchor="middle" fontFamily="Playfair Display, serif" fontSize="18" fontWeight="700" fill="#FAF0F5">J</text>
      </svg>
      <div className="leading-none">
        <div className="font-display text-xl font-bold tracking-wide text-primary">JODAMID</div>
        <div className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Wear Your Crown</div>
      </div>
    </div>
  );
}
