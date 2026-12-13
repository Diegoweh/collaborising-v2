import type React from "react";

// Decorative sunrise motif borrowed from the Collaborising logo.
export function SunRays({ className = "" }: { className?: string }) {
  const rays = Array.from({ length: 17 }, (_, i) => -80 + i * 10);
  return (
    <svg viewBox="0 0 200 110" className={`sun-rays ${className}`} aria-hidden fill="none">
      <g>
      {rays.map((deg, i) => {
        const rad = (deg * Math.PI) / 180;
        const inner = 30;
        const outer = i % 2 === 0 ? 100 : 80;
        return (
          <line
            key={deg}
            x1={100 + Math.sin(rad) * inner}
            y1={105 - Math.cos(rad) * inner}
            x2={100 + Math.sin(rad) * outer}
            y2={105 - Math.cos(rad) * outer}
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            style={{ "--i": i } as React.CSSProperties}
          />
        );
      })}
      </g>
      <circle cx="100" cy="105" r="20" fill="url(#sun-grad)" />
      <defs>
        <radialGradient id="sun-grad">
          <stop offset="0%" stopColor="#ffb648" />
          <stop offset="100%" stopColor="#f04e23" />
        </radialGradient>
      </defs>
    </svg>
  );
}
