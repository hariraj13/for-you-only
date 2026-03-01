import { useRef, useState, useEffect, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Text, OrbitControls, Environment } from "@react-three/drei";
import * as THREE from "three";
import { StarField } from "./StarField";
import { Heart3D } from "./Heart3D";
import { ParticleSystem } from "./ParticleSystem";
import { Fireworks } from "./Fireworks";
import { FloatingButton } from "./FloatingButton";

type Phase =
  | "intro"
  | "breaking"
  | "rejoining"
  | "whole"
  | "exploding"
  | "forming"
  | "question"
  | "yes"
  | "no";

function CameraController({ phase }: { phase: Phase }) {
  const { camera } = useThree();
  const targetZ = useRef(14);
  const targetAngle = useRef(0);

  useEffect(() => {
    if (phase === "intro") targetZ.current = 8;
    if (phase === "yes") targetAngle.current = 1;
  }, [phase]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    // Gentle orbit
    const orbitRadius = phase === "yes" ? 9 : 8;
    const orbitSpeed = phase === "yes" ? 0.4 : 0.12;

    camera.position.x = Math.sin(t * orbitSpeed) * orbitRadius * 0.3;
    camera.position.z = orbitRadius + Math.cos(t * orbitSpeed) * orbitRadius * 0.2;
    camera.position.y = Math.sin(t * 0.08) * 1.5;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

function SceneContent() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [breakProgress, setBreakProgress] = useState(0);
  const [rejoinProgress, setRejoinProgress] = useState(0);
  const [glowIntensity, setGlowIntensity] = useState(1);
  const [noRunAway, setNoRunAway] = useState(false);
  const phaseTimerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    // Phase timeline
    phaseTimerRef.current = setTimeout(() => setPhase("breaking"), 4000);
    return () => clearTimeout(phaseTimerRef.current);
  }, []);

  useEffect(() => {
    if (phase === "breaking") {
      let progress = 0;
      const interval = setInterval(() => {
        progress += 0.025;
        setBreakProgress(progress);
        if (progress >= 1) {
          clearInterval(interval);
          setTimeout(() => setPhase("rejoining"), 400);
        }
      }, 30);
      return () => clearInterval(interval);
    }

    if (phase === "rejoining") {
      let progress = 0;
      const interval = setInterval(() => {
        progress += 0.02;
        setRejoinProgress(progress);
        setGlowIntensity(1 + progress * 2);
        if (progress >= 1) {
          clearInterval(interval);
          setTimeout(() => setPhase("whole"), 300);
        }
      }, 30);
      return () => clearInterval(interval);
    }
  }, [phase]);

  const handleHeartClick = () => {
    if (phase !== "whole") return;
    setPhase("exploding");
    setTimeout(() => setPhase("forming"), 1200);
    setTimeout(() => setPhase("question"), 2800);
  };

  const handleYes = () => setPhase("yes");

  const handleNo = () => {
    // Make NO button run away, cycle positions
    setNoRunAway(false);
    setTimeout(() => setNoRunAway(true), 10);
  };

  const heartPhase =
    phase === "intro" ? "idle"
    : phase === "breaking" ? "breaking"
    : phase === "rejoining" ? "rejoining"
    : phase === "whole" ? "whole"
    : "exploded";

  const particlePhase =
    phase === "exploding" ? "exploding"
    : phase === "forming" ? "forming"
    : "done";

  const showParticles = ["exploding", "forming", "question", "yes"].includes(phase);

  return (
    <>
      <CameraController phase={phase} />

      {/* Ambient lighting */}
      <ambientLight intensity={0.15} color={0x220011} />
      <pointLight position={[10, 10, 10]} intensity={0.3} color={0xffeedd} />
      <pointLight position={[-10, -10, -5]} intensity={0.2} color={0x1122ff} />

      <StarField />

      <Heart3D
        phase={heartPhase}
        onClick={handleHeartClick}
        breakProgress={breakProgress}
        rejoinProgress={rejoinProgress}
        glowIntensity={glowIntensity}
      />

      <ParticleSystem
        active={showParticles}
        phase={particlePhase}
        progress={phase === "forming" ? 0.8 : 1}
      />

      <Fireworks active={phase === "yes"} />

      {/* Intro text */}
      {(phase === "intro" || phase === "breaking") && (
        <Text
          position={[0, -3, 0]}
          fontSize={0.45}
          color="#ffccdd"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.02}
          outlineColor="#ff0044"
        >
          I found my forever…
        </Text>
      )}

      {/* Whole heart hint */}
      {phase === "whole" && (
        <>
          <Text
            position={[0, -2.8, 0]}
            fontSize={0.55}
            color="#ffaacc"
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.02}
            outlineColor="#ff0066"
          >
            And it's YOU ❤️
          </Text>
          <Text
            position={[0, -3.5, 0]}
            fontSize={0.22}
            color="#ff6688"
            anchorX="center"
            anchorY="middle"
          >
            (tap the heart)
          </Text>
        </>
      )}

      {/* Question phase */}
      {(phase === "question" || phase === "yes" || phase === "no") && (
        <Text
          position={[0, 2.8, 0]}
          fontSize={0.48}
          color="#ffddee"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.02}
          outlineColor="#ff0055"
          maxWidth={8}
          textAlign="center"
        >
          Will You Be My Girlfriend?
        </Text>
      )}

      {/* YES/NO buttons — shown in question phase */}
      {phase === "question" && (
        <>
          <FloatingButton
            text="YES 💍✨"
            position={[-1.5, 1.2, 0]}
            color="#b8860b"
            glowColor="#ffd700"
            onClick={handleYes}
          />
          <FloatingButton
            text="NO"
            position={[1.5, 1.2, 0]}
            color="#333344"
            glowColor="#445566"
            onClick={handleNo}
            shake={true}
            runAway={noRunAway}
          />
          {noRunAway && (
            <Text
              position={[0, 0.2, 0]}
              fontSize={0.35}
              color="#ffaacc"
              anchorX="center"
              anchorY="middle"
            >
              Not an option 😌
            </Text>
          )}
        </>
      )}

      {/* YES result */}
      {phase === "yes" && (
        <>
          <Text
            position={[0, -2.5, 0]}
            fontSize={0.6}
            color="#ffd700"
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.03}
            outlineColor="#ff6600"
            maxWidth={10}
            textAlign="center"
          >
            She Said YES 💍✨
          </Text>
        </>
      )}
    </>
  );
}

export function ProposalScene() {
  return (
    <div className="w-full h-screen" style={{ background: "hsl(230, 35%, 5%)" }}>
      <Canvas
        camera={{ position: [0, 0, 14], fov: 60 }}
        shadows
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.2,
        }}
      >
        <Suspense fallback={null}>
          <SceneContent />
        </Suspense>
      </Canvas>
    </div>
  );
}
