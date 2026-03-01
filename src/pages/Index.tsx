import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FloatingHearts } from "@/components/FloatingHearts";
import { GlowParticles } from "@/components/GlowParticles";
import { TypingText } from "@/components/TypingText";
import { JourneyTimeline } from "@/components/JourneyTimeline";
import { ProposalFinal } from "@/components/ProposalFinal";

type Stage = "intro" | "line2" | "cta" | "journey" | "final" | "yes";

export default function Index() {
  const [stage, setStage] = useState<Stage>("intro");
  const [showLine2, setShowLine2] = useState(false);
  const journeyRef = useRef<HTMLElement>(null);
  const finalRef = useRef<HTMLElement>(null);

  // Ambient music with better error handling
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [audioError, setAudioError] = useState(false);
  
  useEffect(() => {
    const audio = new Audio();
    audio.src = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3";
    audio.loop = true;
    audio.volume = 0.18;
    audio.preload = "none";
    audioRef.current = audio;

    const handleError = () => {
      setAudioError(true);
      console.warn("Background music failed to load - continuing without audio");
    };

    const tryPlay = () => {
      if (!audioError) {
        audio.play().catch(handleError);
      }
    };

    audio.addEventListener("error", handleError);
    document.addEventListener("click", tryPlay, { once: true });
    document.addEventListener("touchstart", tryPlay, { once: true });

    return () => {
      audio.pause();
      audio.removeEventListener("error", handleError);
      document.removeEventListener("click", tryPlay);
      document.removeEventListener("touchstart", tryPlay);
    };
  }, [audioError]);

  const handleIntroComplete = () => {
    setTimeout(() => {
      setShowLine2(true);
      setStage("line2");
    }, 400);
  };

  const handleLine2Complete = () => {
    setTimeout(() => setStage("cta"), 600);
  };

  const handleDestinyClick = () => {
    setStage("journey");
    setTimeout(() => {
      journeyRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const scrollToFinal = () => {
    setStage("final");
    setTimeout(() => {
      finalRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleYes = () => setStage("yes");

  return (
    <div className="relative min-h-screen font-serif">
      {/* Background layer - fixed to prevent glitching */}
      <div 
        className={`fixed inset-0 transition-all duration-1000 ${
          stage === "yes" ? "sunset-bg" : ""
        }`}
        style={{
          background:
            stage === "yes"
              ? undefined
              : "radial-gradient(ellipse at 50% 0%, hsl(345 50% 10%) 0%, hsl(340 30% 6%) 60%, hsl(230 30% 5%) 100%)",
          zIndex: -1
        }}
      />
      
      {/* Floating elements layer */}
      <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 1 }}>
        <FloatingHearts />
      </div>

      {/* ───── SECTION 1: LANDING ───── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20 overflow-hidden" style={{ zIndex: 10 }}>
        <GlowParticles />

        {/* Decorative rings */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div
            className="w-[600px] h-[600px] rounded-full opacity-[0.04]"
            style={{ border: "1px solid hsl(var(--rose-light))", position: "absolute" }}
          />
          <div
            className="w-[800px] h-[800px] rounded-full opacity-[0.03]"
            style={{ border: "1px solid hsl(var(--gold))", position: "absolute" }}
          />
        </div>

        {/* Top ornament */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="font-cursive text-3xl mb-8 glow-soft select-none"
          style={{ color: "hsl(var(--gold)/0.7)" }}
          role="banner"
          aria-label="Love story introduction"
        >
          ✦ a love story ✦
        </motion.div>

        {/* Line 1 typing */}
        <div className="glass rounded-3xl px-8 py-8 max-w-2xl w-full text-center mb-6 shadow-2xl"
          style={{ boxShadow: "0 8px 60px hsl(345 85% 40%/0.12)" }}
        >
          <TypingText
            lines={["From the moment you walked into my life…", "everything changed ❤️"]}
            typingSpeed={42}
            pauseBetween={700}
            onComplete={handleIntroComplete}
            className="font-cursive text-3xl md:text-4xl leading-snug glow-soft space-y-2"
            cursorClassName="bg-rose-light"
            key="line1"
          />
        </div>

        {/* Line 2 */}
        <AnimatePresence>
          {showLine2 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              className="glass rounded-3xl px-8 py-8 max-w-2xl w-full text-center mb-10"
              style={{ boxShadow: "0 8px 60px hsl(45 100%/0.08)" }}
            >
              <TypingText
                lines={[
                  "You are not just my love…",
                  "You are my peace, my happiness,",
                  "my forever. 🌹",
                ]}
                typingSpeed={38}
                pauseBetween={800}
                onComplete={handleLine2Complete}
                className="font-serif-soft text-xl md:text-2xl leading-relaxed space-y-1"
                cursorClassName="bg-gold"
                key="line2"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* CTA button */}
        <AnimatePresence>
          {stage === "cta" || stage === "journey" || stage === "final" || stage === "yes" ? (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              onClick={handleDestinyClick}
              className="btn-yes px-8 py-4 rounded-2xl font-dancing text-xl text-white font-semibold tracking-wide select-none transform-gpu"
              aria-label="Continue to our journey story"
            >
              Click if you believe in destiny ✨
            </motion.button>
          ) : null}
        </AnimatePresence>
      </section>

      {/* ───── SECTION 2: JOURNEY ───── */}
      <section
        ref={journeyRef}
        className="relative min-h-screen py-24 px-4"
        style={{ zIndex: 10 }}
      >
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="text-center mb-16"
        >
          <p
            className="font-cursive text-2xl mb-3"
            style={{ color: "hsl(var(--gold)/0.7)" }}
          >
            ✦ the story of us ✦
          </p>
          <h2
            className="font-cursive text-5xl md:text-6xl glow-rose"
            style={{ color: "hsl(var(--rose-light))" }}
          >
            Our Journey
          </h2>
          <div
            className="mx-auto mt-4 h-px w-32"
            style={{ background: "linear-gradient(to right, transparent, hsl(var(--rose)/0.5), transparent)" }}
          />
        </motion.div>

        <JourneyTimeline />

        {/* Scroll to final */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="flex justify-center mt-20"
        >
          <button
            onClick={scrollToFinal}
            className="btn-yes px-8 py-4 rounded-2xl font-dancing text-xl text-white font-semibold tracking-wide"
          >
            Continue our story… 💌
          </button>
        </motion.div>
      </section>

      {/* ───── SECTION 3: PROPOSAL ───── */}
      <section
        ref={finalRef}
        className="relative min-h-screen"
        style={{
          background:
            stage === "yes"
              ? undefined
              : "radial-gradient(ellipse at 50% 100%, hsl(348 60% 12%) 0%, transparent 70%)",
          zIndex: 10
        }}
      >
        {/* Divider */}
        <div className="flex items-center justify-center gap-4 py-6 px-8">
          <div className="flex-1 h-px" style={{ background: "linear-gradient(to right, transparent, hsl(var(--rose)/0.3))" }} />
          <span className="text-2xl animate-heartbeat">💖</span>
          <div className="flex-1 h-px" style={{ background: "linear-gradient(to left, transparent, hsl(var(--rose)/0.3))" }} />
        </div>

        <ProposalFinal onYes={handleYes} />

        {/* YES result */}
        <AnimatePresence>
          {stage === "yes" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="fixed inset-0 flex flex-col items-center justify-center z-[9999] px-4"
              style={{ 
                backgroundColor: "rgba(0, 0, 0, 0.9)",
                backdropFilter: "blur(15px)"
              }}
            >
              <div
                className="glass-gold rounded-3xl px-12 py-16 max-w-2xl w-full text-center relative z-[10000]"
                style={{ boxShadow: "0 0 100px hsl(var(--gold)/0.4), 0 0 200px hsl(var(--rose)/0.3)" }}
              >
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, duration: 0.5, type: "spring" }}
                  className="text-8xl mb-6 animate-heartbeat"
                >
                  💍✨
                </motion.div>
                
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.7 }}
                  className="font-cursive text-4xl md:text-5xl glow-gold mb-6"
                  style={{ color: "hsl(var(--gold))" }}
                >
                  Good Choice! 🎉
                </motion.h2>
                
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.7 }}
                  className="font-dancing text-2xl md:text-3xl glow-rose mb-4"
                  style={{ color: "hsl(var(--rose-light))" }}
                >
                  You'll never feel sad about this choice 💖
                </motion.p>
                
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9, duration: 0.7 }}
                  className="font-serif-soft text-lg md:text-xl leading-relaxed mb-8"
                  style={{ color: "hsl(var(--rose-pale))" }}
                >
                  This is the beginning of our forever story.<br />
                  Every day will be filled with love, laughter,<br />
                  and endless beautiful moments together. 🌹✨
                </motion.p>
                
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.1, duration: 0.5 }}
                  className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                >
                  <button
                    onClick={() => window.location.reload()}
                    className="btn-yes px-8 py-4 rounded-xl font-dancing text-lg text-white font-semibold"
                  >
                    Experience it Again ✨
                  </button>
                  <button
                    onClick={() => setStage("intro")}
                    className="btn-no px-8 py-4 rounded-xl font-dancing text-lg font-semibold"
                    style={{ 
                      background: "linear-gradient(135deg, hsl(var(--gold)/0.2), hsl(var(--rose)/0.2))",
                      border: "1px solid hsl(var(--gold)/0.3)",
                      color: "hsl(var(--gold))"
                    }}
                  >
                    Start Over 💫
                  </button>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 px-4">
        <p
          className="font-cursive text-xl"
          style={{ color: "hsl(var(--rose)/0.4)" }}
        >
          made with every heartbeat ❤️
        </p>
      </footer>
    </div>
  );
}
