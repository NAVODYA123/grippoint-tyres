"use client";

import { useId } from "react";

type TyreDrawingProps = {
  size: string;
  rim: number;
  wheelTurns?: number;
  tread?: "performance" | "suv" | "touring" | "all-season";
  className?: string;
  compact?: boolean;
};

export function TyreDrawing({
  size,
  rim,
  wheelTurns = 0,
  tread = "all-season",
  className,
  compact = false,
}: TyreDrawingProps) {
  const id = useId().replace(/:/g, "");
  const rubberId = `${id}-rubber`;
  const sidewallId = `${id}-sidewall`;
  const alloyId = `${id}-alloy`;
  const highlightId = `${id}-highlight`;
  const sizePathId = `${id}-size-path`;
  const brandPathId = `${id}-brand-path`;
  const treadCount = tread === "suv" ? 24 : tread === "performance" ? 36 : 32;
  const treadBlockWidth = tread === "suv" ? 34 : tread === "performance" ? 18 : 24;
  const treadBlockHeight = tread === "suv" ? 38 : tread === "performance" ? 22 : 28;
  const rimScale = 0.78 + (rim - 16) * 0.11;

  return (
    <svg
      viewBox="0 0 600 600"
      role="img"
      aria-label={`Tyre illustration for ${size}`}
      className={className}
    >
      <defs>
        <radialGradient id={rubberId} cx="38%" cy="28%" r="78%">
          <stop offset="0%" stopColor="#303236" />
          <stop offset="48%" stopColor="#17181b" />
          <stop offset="82%" stopColor="#08090a" />
          <stop offset="100%" stopColor="#020304" />
        </radialGradient>
        <radialGradient id={sidewallId} cx="34%" cy="26%" r="75%">
          <stop offset="0%" stopColor="#292b2f" />
          <stop offset="62%" stopColor="#101114" />
          <stop offset="100%" stopColor="#050608" />
        </radialGradient>
        <linearGradient id={alloyId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f3f4f6" />
          <stop offset="18%" stopColor="#737983" />
          <stop offset="42%" stopColor="#d9dde2" />
          <stop offset="72%" stopColor="#454b53" />
          <stop offset="100%" stopColor="#aeb4bc" />
        </linearGradient>
        <linearGradient id={highlightId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="42%" stopColor="#ffffff" stopOpacity=".42" />
          <stop offset="70%" stopColor="#ffffff" stopOpacity=".08" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <path
          id={sizePathId}
          d="M 300,300 m -190,0 a 190,190 0 1,1 380,0 a 190,190 0 1,1 -380,0"
        />
        <path
          id={brandPathId}
          d="M 300,300 m -218,0 a 218,218 0 1,1 436,0 a 218,218 0 1,1 -436,0"
        />
      </defs>

      <ellipse cx="300" cy="512" rx="205" ry="34" fill="#000" opacity=".62" />

      <circle cx="300" cy="300" r="258" fill={`url(#${rubberId})`} stroke="#020304" strokeWidth="10" />
      <circle cx="300" cy="300" r="232" fill={`url(#${sidewallId})`} stroke="#34363a" strokeWidth="3" />

      <g
        className="wheel-spin"
        style={{ transform: `rotate(${wheelTurns * 36}deg)` }}
      >
        {Array.from({ length: treadCount }).map((_, index) => (
          <g
            key={index}
            transform={`rotate(${index * (360 / treadCount)} 300 300)`}
          >
            <rect
              x={300 - treadBlockWidth / 2}
              y="52"
              width={treadBlockWidth}
              height={treadBlockHeight}
              rx={tread === "performance" ? 4 : 7}
              fill="#050607"
              stroke="#383a3e"
              strokeWidth="3"
            />
            <rect
              x={300 - treadBlockWidth / 2 + 5}
              y="58"
              width={Math.max(8, treadBlockWidth - 10)}
              height={treadBlockHeight - 12}
              rx="3"
              fill="#15171a"
            />
            {tread === "suv" && (
              <path
                d={`M ${300 - treadBlockWidth / 2 + 4} 78 L ${300 + treadBlockWidth / 2 - 4} 66`}
                stroke="#050607"
                strokeWidth="5"
              />
            )}
            {tread === "performance" && (
              <path
                d={`M ${300 - 7} 58 L ${300 + 7} 74`}
                stroke="#8a8d92"
                strokeOpacity=".35"
                strokeWidth="2"
              />
            )}
          </g>
        ))}
        {Array.from({ length: 40 }).map((_, index) => (
          <line
            key={`groove-${index}`}
            x1="300"
            y1="86"
            x2="300"
            y2="104"
            stroke="#050607"
            strokeWidth={tread === "performance" ? 3 : 5}
            transform={`rotate(${index * 9} 300 300)`}
          />
        ))}
      </g>

      <circle cx="300" cy="300" r="232" fill="none" stroke="#050607" strokeWidth="18" />
      <circle cx="300" cy="300" r="218" fill="none" stroke="#44474c" strokeOpacity=".42" strokeWidth="2" />
      <circle cx="300" cy="300" r="184" fill="none" stroke="#050607" strokeWidth="3" />
      <path
        d="M112 300 A188 188 0 0 1 488 300"
        fill="none"
        stroke={`url(#${highlightId})`}
        strokeWidth="10"
        opacity=".72"
      />

      <text
        fill="#d7d9dc"
        fontSize={compact ? "42" : "28"}
        fontWeight="900"
        letterSpacing="3"
      >
        <textPath href={`#${sizePathId}`} startOffset="19%">
          {size}
        </textPath>
      </text>
      <text
        fill="#facc15"
        fontSize={compact ? "30" : "19"}
        fontWeight="900"
        letterSpacing="4"
      >
        <textPath href={`#${brandPathId}`} startOffset="69%">
          GRIPPOINT
        </textPath>
      </text>

      <g
        className="wheel-rim"
        style={{ transform: `scale(${rimScale})` }}
      >
        <circle cx="300" cy="300" r="126" fill={`url(#${alloyId})`} stroke="#111318" strokeWidth="10" />
        <circle cx="300" cy="300" r="108" fill="#17191d" stroke="#858b94" strokeWidth="5" />
        <g
          className="wheel-spin"
          style={{ transform: `rotate(${wheelTurns * 36}deg)` }}
        >
          {Array.from({ length: 10 }).map((_, index) => (
            <g key={index} transform={`rotate(${index * 36} 300 300)`}>
              <path
                d="M292 202 L308 202 L318 286 L306 322 L294 322 L282 286 Z"
                fill={`url(#${alloyId})`}
                stroke="#15171b"
                strokeWidth="4"
                strokeLinejoin="round"
              />
              <path
                d="M296 208 L304 208 L310 282 L300 304 L290 282 Z"
                fill="#e0e3e7"
                opacity=".24"
              />
            </g>
          ))}
        </g>
        <circle cx="300" cy="300" r="48" fill={`url(#${alloyId})`} stroke="#17191d" strokeWidth="8" />
        <circle cx="300" cy="300" r="31" fill="#15171b" stroke="#b9bec6" strokeWidth="4" />
        {Array.from({ length: 5 }).map((_, index) => (
          <g key={index} transform={`rotate(${index * 72 + 18} 300 300)`}>
            <circle cx="300" cy="263" r="8" fill="#050608" stroke="#d1d5db" strokeWidth="3" />
          </g>
        ))}
        <circle cx="300" cy="300" r="12" fill={`url(#${alloyId})`} stroke="#050608" strokeWidth="4" />
      </g>
    </svg>
  );
}
