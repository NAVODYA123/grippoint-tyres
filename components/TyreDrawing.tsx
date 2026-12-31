"use client";

import { useId, useRef, useState } from "react";

type TyreDrawingProps = {
  size: string;
  rim: number;
  wheelTurns?: number;
  className?: string;
  compact?: boolean;
  enableTilt?: boolean;
};

export function TyreDrawing({
  size,
  rim,
  wheelTurns = 0,
  className,
  compact = false,
  enableTilt = false,
}: TyreDrawingProps) {
  const id = useId().replace(/:/g, "");
  const clipId = `${id}-rim-crop`;
  const sizePathId = `${id}-size-path`;
  const glowId = `${id}-glow`;
  const reflectionId = `${id}-reflection`;
  const containerRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const rimScale = 0.78 + (rim - 16) * 0.11;

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!enableTilt || event.pointerType === "touch") return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return;

    const bounds = containerRef.current?.getBoundingClientRect();
    if (!bounds) return;

    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    setTilt({ x: y * -5, y: x * 7 });
  }

  function resetTilt() {
    setTilt({ x: 0, y: 0 });
  }

  return (
    <div
      ref={containerRef}
      className={`aspect-square ${className ?? ""}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      style={{
        transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: "transform 180ms ease-out",
      }}
    >
      <svg
        viewBox="0 0 600 600"
        role="img"
        aria-label={`Tyre illustration for ${size}`}
        className="h-full w-full"
      >
        <defs>
          <clipPath id={clipId}>
            <circle cx="300" cy="300" r="216" />
          </clipPath>
          <path
            id={sizePathId}
            d="M 300,300 m -245,0 a 245,245 0 1,1 490,0 a 245,245 0 1,1 -490,0"
          />
          <radialGradient id={glowId}>
            <stop offset="0%" stopColor="#facc15" stopOpacity=".42" />
            <stop offset="55%" stopColor="#facc15" stopOpacity=".16" />
            <stop offset="100%" stopColor="#facc15" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={reflectionId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity=".24" />
            <stop offset="32%" stopColor="#ffffff" stopOpacity=".08" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>

        <ellipse cx="300" cy="518" rx="214" ry="30" fill="#000" opacity=".72" />
        <circle cx="300" cy="300" r="278" fill={`url(#${glowId})`} />

        <g
          className="wheel-spin"
          style={{ transform: `rotate(${wheelTurns * 396}deg)` }}
        >
          <image
            href="/images/tyre-front.webp"
            x="0"
            y="0"
            width="600"
            height="600"
            preserveAspectRatio="xMidYMid meet"
          />

          <g
            className="wheel-rim"
            style={{ transform: `scale(${rimScale})` }}
          >
            <g clipPath={`url(#${clipId})`}>
              <image
                href="/images/tyre-front.webp"
                x="0"
                y="0"
                width="600"
                height="600"
                preserveAspectRatio="xMidYMid meet"
              />
            </g>
          </g>
        </g>

        <path
          d="M88 300 A212 212 0 0 1 512 300"
          fill="none"
          stroke={`url(#${reflectionId})`}
          strokeWidth="18"
          opacity=".7"
        />

        <text
          fill="#facc15"
          fontSize="24"
          fontWeight="900"
          letterSpacing={compact ? "2" : "3"}
          paintOrder="stroke"
          stroke="#090a0c"
          strokeWidth={compact ? "5" : "4"}
          strokeLinejoin="round"
        >
          <textPath href={`#${sizePathId}`} startOffset="19%">
            {size}
          </textPath>
        </text>
      </svg>
    </div>
  );
}
