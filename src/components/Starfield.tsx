"use client";

export function Starfield() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>
      {Array.from({ length: 24 }).map((_, i) => (
        <span
          key={i}
          className="absolute h-px w-px rounded-full bg-white animate-pulse-glow"
          style={{
            left: `${(i * 17) % 100}%`,
            top: `${(i * 23) % 100}%`,
            opacity: 0.1 + (i % 5) * 0.08,
            animationDelay: `${(i % 10) * 0.3}s`,
          }}
        />
      ))}
    </div>
  );
}
