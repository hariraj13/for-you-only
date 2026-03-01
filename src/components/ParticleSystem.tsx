import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ParticleSystemProps {
  active: boolean;
  phase: "exploding" | "forming" | "done";
  progress: number;
}

export function ParticleSystem({ active, phase, progress }: ParticleSystemProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const timeRef = useRef(0);

  const count = 800;

  const { positions, velocities, colors, targets } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const targets = new Float32Array(count * 3);

    // Random explosion velocities
    for (let i = 0; i < count; i++) {
      positions[i * 3] = 0;
      positions[i * 3 + 1] = 0;
      positions[i * 3 + 2] = 0;

      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const speed = 2 + Math.random() * 4;
      velocities[i * 3] = speed * Math.sin(phi) * Math.cos(theta);
      velocities[i * 3 + 1] = speed * Math.sin(phi) * Math.sin(theta);
      velocities[i * 3 + 2] = speed * Math.cos(phi) * 0.3;

      // Rose/gold colors
      const t = Math.random();
      colors[i * 3] = 1.0;
      colors[i * 3 + 1] = t * 0.3;
      colors[i * 3 + 2] = t * 0.2;

      // Target positions forming text pattern
      // Spread out in a heart shape for the "text" formation
      const angle = (i / count) * Math.PI * 20;
      const r = 0.1 + (i / count) * 3.5;
      targets[i * 3] = Math.cos(angle) * r * 2.5 - 2;
      targets[i * 3 + 1] = Math.sin(angle * 0.7) * r * 0.8;
      targets[i * 3 + 2] = (Math.random() - 0.5) * 0.5;
    }

    return { positions, velocities, colors, targets };
  }, []);

  const currentPositions = useMemo(() => new Float32Array(positions), [positions]);

  useFrame((_, delta) => {
    if (!pointsRef.current || !active) return;
    timeRef.current += delta;

    const posAttr = pointsRef.current.geometry.attributes.position;
    const arr = posAttr.array as Float32Array;

    if (phase === "exploding") {
      for (let i = 0; i < count; i++) {
        arr[i * 3] += velocities[i * 3] * delta * (1 - progress);
        arr[i * 3 + 1] += velocities[i * 3 + 1] * delta * (1 - progress);
        arr[i * 3 + 2] += velocities[i * 3 + 2] * delta * (1 - progress);
      }
    } else if (phase === "forming") {
      const spread = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        spread[i * 3] = velocities[i * 3] * 0.5;
        spread[i * 3 + 1] = velocities[i * 3 + 1] * 0.5;
        spread[i * 3 + 2] = velocities[i * 3 + 2] * 0.5 * 0.3;
      }

      for (let i = 0; i < count; i++) {
        arr[i * 3] += (targets[i * 3] - arr[i * 3]) * delta * 2 * progress;
        arr[i * 3 + 1] += (targets[i * 3 + 1] - arr[i * 3 + 1]) * delta * 2 * progress;
        arr[i * 3 + 2] += (targets[i * 3 + 2] - arr[i * 3 + 2]) * delta * 2 * progress;
      }
    }

    posAttr.needsUpdate = true;
    pointsRef.current.rotation.y = timeRef.current * 0.05;
  });

  if (!active) return null;

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={currentPositions}
          count={count}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          array={colors}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        vertexColors
        transparent
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        opacity={0.9}
      />
    </points>
  );
}
