export function MonogramNP({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative flex items-center justify-center border border-[#D1D5DB] bg-[#F9FAFB] p-8 sm:p-12 dark:border-[#262E3D] dark:bg-[#111622] ${className}`}
      aria-label="Monogramma architettonico NP di NEXAPULSE"
    >
      {/* Subtle architectural coordinate crosshairs */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 left-3 h-3 w-3 border-t border-l border-[#14213D]/40 dark:border-white/30"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 right-3 h-3 w-3 border-t border-r border-[#14213D]/40 dark:border-white/30"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-[#14213D]/40 dark:border-white/30"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-3 bottom-3 h-3 w-3 border-r border-b border-[#14213D]/40 dark:border-white/30"
      />

      <div className="relative flex w-full max-w-[340px] flex-col items-center">
        {/* Precision SVG NP Monogram */}
        <svg
          viewBox="0 0 280 280"
          role="img"
          aria-labelledby="np-monogram-title"
          className="h-auto w-full max-w-[260px]"
        >
          <title id="np-monogram-title">Monogramma NP NEXAPULSE</title>

          {/* Subtle structural grid lines */}
          <g
            stroke="currentColor"
            strokeWidth="0.75"
            className="text-[#D1D5DB] dark:text-[#232B3B]"
          >
            <line x1="20" y1="40" x2="260" y2="40" />
            <line x1="20" y1="140" x2="260" y2="140" />
            <line x1="20" y1="240" x2="260" y2="240" />
            <line x1="40" y1="20" x2="40" y2="260" />
            <line x1="140" y1="20" x2="140" y2="260" />
            <line x1="240" y1="20" x2="240" y2="260" />
            <rect x="40" y="40" width="200" height="200" fill="none" />
          </g>

          {/* Interlocking Architectural N + P */}
          {/* Letter N in Deep Navy (#14213D) / White in dark */}
          <path
            d="M 64 208 V 72 H 84 L 152 174 V 72 H 172 V 208 H 152 L 84 106 V 208 H 64 Z"
            className="fill-[#14213D] dark:fill-white transition-colors duration-200"
          />

          {/* Letter P overlapping with crisp geometric precision */}
          <path
            d="M 152 72 H 196 C 221 72 234 86 234 111 C 234 136 221 150 196 150 H 172 V 208 H 152 V 72 Z M 172 91 V 131 H 193 C 207 131 214 124 214 111 C 214 98 207 91 193 91 H 172 Z"
            className="fill-[#111111] dark:fill-[#93C5FD] transition-colors duration-200"
          />

          {/* Precision Accent Rule */}
          <rect
            x="64"
            y="222"
            width="152"
            height="2"
            className="fill-[#14213D] dark:fill-[#93C5FD]"
          />
        </svg>

        <div className="mt-6 flex w-full items-center justify-between border-t border-[#D1D5DB] pt-4 text-xs tracking-wide text-[#4B5563] dark:border-[#262E3D] dark:text-[#9CA3AF]">
          <span className="font-mono font-medium tabular-nums">NP · BS</span>
          <span>Strategy · Content · Results</span>
        </div>
      </div>
    </div>
  );
}
