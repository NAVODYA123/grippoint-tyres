type TyreGraphicProps = {
  selectedSize: string;
  rim: number;
  wheelTurns: number;
};

export function TyreGraphic({
  selectedSize,
  rim,
  wheelTurns,
}: TyreGraphicProps) {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className="absolute left-4 top-4 z-10 rounded-full border border-line bg-ink/80 px-4 py-2 text-xs font-bold uppercase tracking-widest text-zinc-400 backdrop-blur">
        Live size finder
      </div>
      <svg
        viewBox="0 0 600 600"
        role="img"
        aria-label={`Illustration of a tyre with size ${selectedSize}`}
        className="h-auto w-full"
      >
        <defs>
          <path
            id="sidewall-text-path"
            d="M 300,300 m -210,0 a 210,210 0 1,1 420,0 a 210,210 0 1,1 -420,0"
          />
          <radialGradient id="sidewall" cx="35%" cy="25%">
            <stop offset="0%" stopColor="#34383f" />
            <stop offset="55%" stopColor="#17191e" />
            <stop offset="100%" stopColor="#08090b" />
          </radialGradient>
        </defs>
        <circle cx="300" cy="300" r="258" fill="#090a0c" stroke="#292c32" strokeWidth="8" />
        <g
          className="wheel-spin"
          style={{ transform: `rotate(${wheelTurns * 36}deg)` }}
        >
          <circle cx="300" cy="300" r="238" fill="url(#sidewall)" stroke="#090a0c" strokeWidth="16" />
          {Array.from({ length: 28 }).map((_, index) => (
            <line
              key={index}
              x1="300"
              y1="64"
              x2="300"
              y2="88"
              stroke="#0a0b0d"
              strokeWidth="12"
              strokeLinecap="round"
              transform={`rotate(${index * (360 / 28)} 300 300)`}
            />
          ))}
        </g>
        <g
          className="wheel-rim"
          style={{ transform: `scale(${0.78 + (rim - 16) * 0.11})` }}
        >
          <circle cx="300" cy="300" r="128" fill="#090a0c" stroke="#5a606b" strokeWidth="14" />
          <circle cx="300" cy="300" r="102" fill="#15171b" stroke="#facc15" strokeWidth="8" />
          {Array.from({ length: 8 }).map((_, index) => (
            <g key={index} transform={`rotate(${index * 45} 300 300)`}>
              <rect x="290" y="198" width="20" height="102" rx="10" fill="#6b717c" />
            </g>
          ))}
          <circle cx="300" cy="300" r="42" fill="#090a0c" stroke="#facc15" strokeWidth="10" />
          <circle cx="300" cy="300" r="12" fill="#facc15" />
        </g>
        <text fill="#facc15" fontSize="18" fontWeight="900" letterSpacing="3">
          <textPath href="#sidewall-text-path" startOffset="4%">
            {selectedSize} · GRIPPOINT · ROAD READY ·
          </textPath>
        </text>
        <text x="300" y="310" fill="#ffffff" fontSize="34" fontWeight="900" textAnchor="middle">
          {selectedSize}
        </text>
        <text x="300" y="338" fill="#a1a1aa" fontSize="12" fontWeight="700" letterSpacing="3" textAnchor="middle">
          SELECTED SIZE
        </text>
      </svg>
    </div>
  );
}
