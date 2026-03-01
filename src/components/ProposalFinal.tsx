import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

interface ProposalFinalProps {
  onYes: () => void;
}

export function ProposalFinal({ onYes }: ProposalFinalProps) {
  const [noClicks, setNoClicks] = useState(0);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [yesClicked, setYesClicked] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const noMessages = [
    "Nice try… destiny already decided 😏",
    "That button is cursed. Try YES instead 😌",
    "Hmm… interesting choice. Still no? 🤔",
    "You seem lost. The YES button is right there 💁",
    "Okay I respect the persistence… but no 😂",
    "Destiny says YES. Just saying 💫",
  ];

  const handleNo = () => {
    const container = containerRef.current;
    if (!container) return;
    const { width, height } = container.getBoundingClientRect();
    const newX = (Math.random() - 0.5) * (width * 0.7);
    const newY = (Math.random() - 0.5) * (height * 0.5);
    setNoPos({ x: newX, y: newY });
    setNoClicks((c) => c + 1);
  };

  const handleYes = useCallback(() => {
    if (yesClicked) return; // Prevent multiple clicks
    setYesClicked(true);

    // Multi-burst confetti
    const colors = ["#ff1a4a", "#ffd700", "#ff69b4", "#ff6b6b", "#ffb347", "#ffffff"];

    const burst = (origin: { x: number; y: number }) =>
      confetti({
        particleCount: 80,
        spread: 70,
        origin,
        colors,
        shapes: ["circle", "square"],
        scalar: 1.2,
        gravity: 0.9,
        ticks: 200,
      });

    burst({ x: 0.3, y: 0.6 });
    setTimeout(() => burst({ x: 0.7, y: 0.5 }), 200);
    setTimeout(() => burst({ x: 0.5, y: 0.4 }), 400);
    setTimeout(() => {
      confetti({
        particleCount: 120,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors,
        ticks: 250,
      });
      confetti({
        particleCount: 120,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors,
        ticks: 250,
      });
    }, 600);

    setTimeout(() => onYes(), 1000); // Increased delay to ensure confetti shows
  }, [onYes, yesClicked]);

  const noMessage = noMessages[Math.min(noClicks - 1, noMessages.length - 1)];

  return (
    <div ref={containerRef} className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20 overflow-hidden">

      {/* Big glowing heart */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="text-8xl md:text-9xl mb-8 select-none pulse-glow animate-heartbeat"
      >
        💍
      </motion.div>

      {/* Main question */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.3 }}
        className="font-cursive text-5xl md:text-7xl lg:text-8xl text-center mb-4 glow-rose"
        style={{ color: "hsl(var(--rose-light))" }}
      >
        Will You Be Mine
      </motion.h2>
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.6 }}
        className="font-cursive text-5xl md:text-7xl lg:text-8xl text-center mb-10 glow-gold"
        style={{ color: "hsl(var(--gold))" }}
      >
        Forever? ✨
      </motion.h2>

      {/* Sub text */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="font-serif-soft text-center max-w-md mb-14 leading-relaxed"
        style={{ color: "hsl(var(--rose-pale))", fontSize: "1.15rem" }}
      >
        I promise to love you in every version of you,<br />
        through every season, in every lifetime. 🌹
      </motion.p>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 1.1, duration: 0.7 }}
        className="relative flex gap-6 items-center justify-center flex-wrap"
      >
        {/* YES */}
        <button
          onClick={handleYes}
          disabled={yesClicked}
          className={`btn-yes relative px-10 py-4 rounded-2xl font-dancing text-2xl text-white font-bold tracking-wide z-10 select-none transition-all duration-200 transform-gpu ${
            yesClicked ? 'scale-105 opacity-80' : 'hover:scale-102'
          }`}
          style={{ minWidth: "160px" }}
          aria-label="Accept the proposal - Say Yes"
        >
          {yesClicked ? '💖 YES! 🎉' : '💖 YES'}
        </button>

        {/* NO — moves away */}
        <AnimatePresence mode="popLayout">
          <motion.button
            key={noClicks}
            onClick={handleNo}
            animate={{ x: noPos.x, y: noPos.y }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="btn-no px-10 py-4 rounded-2xl font-dancing text-2xl font-bold tracking-wide cursor-pointer select-none"
            style={{ minWidth: "130px", color: "hsl(var(--muted-foreground))" }}
            aria-label="Decline the proposal - Say No (button will move away)"
          >
            😈 NO
          </motion.button>
        </AnimatePresence>
      </motion.div>

      {/* NO message */}
      <AnimatePresence>
        {noClicks > 0 && (
          <motion.p
            key={noClicks}
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="mt-8 font-dancing text-xl text-center"
            style={{ color: "hsl(var(--rose-light))" }}
          >
            {noMessage}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
