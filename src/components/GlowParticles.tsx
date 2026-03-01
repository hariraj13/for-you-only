import { useMemo } from "react";

export function GlowParticles() {
  const particles = useMemo(() => {
    return Array.from({ length: 60 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: `${2 + Math.random() * 4}px`,
      color: i % 3 === 0
        ? "hsl(345 85% 65%)"
        : i % 3 === 1
        ? "hsl(45 100% 65%)"
        : "hsl(350 80% 80%)",
      dur: `${4 + Math.random() * 8}s`,
      del: `${-(Math.random() * 8)}s`,
      dx: `${(Math.random() - 0.5) * 120}px`,
      dy: `${-(40 + Math.random() * 120)}px`,
    }));
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            background: p.color,
            boxShadow: `0 0 6px ${p.color}, 0 0 12px ${p.color}`,
            ["--dur" as string]: p.dur,
            ["--del" as string]: p.del,
            ["--dx" as string]: p.dx,
            ["--dy" as string]: p.dy,
          }}
        />
      ))}
    </div>
  );
}
