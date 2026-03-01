import { useMemo } from "react";

const HEARTS = ["❤️", "💖", "💗", "💕", "🌹", "💝", "✨", "💫"];

export function FloatingHearts() {
  const hearts = useMemo(() => {
    return Array.from({ length: 28 }, (_, i) => ({
      id: i,
      emoji: HEARTS[i % HEARTS.length],
      left: `${Math.random() * 100}%`,
      duration: `${10 + Math.random() * 16}s`,
      delay: `${-(Math.random() * 18)}s`,
      size: `${14 + Math.random() * 22}px`,
      opacity: 0.12 + Math.random() * 0.22,
      rot: `${(Math.random() - 0.5) * 40}deg`,
      scale: 0.6 + Math.random() * 0.8,
    }));
  }, []);

  return (
    <>
      {hearts.map((h) => (
        <span
          key={h.id}
          className="floating-heart select-none"
          style={{
            left: h.left,
            bottom: "-10%",
            fontSize: h.size,
            ["--duration" as string]: h.duration,
            ["--delay" as string]: h.delay,
            ["--opacity" as string]: h.opacity,
            ["--rot" as string]: h.rot,
            ["--scale" as string]: h.scale,
          }}
        >
          {h.emoji}
        </span>
      ))}
    </>
  );
}
