import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface FireworkShell {
  position: THREE.Vector3;
  particles: Float32Array;
  velocities: Float32Array;
  colors: Float32Array;
  age: number;
  maxAge: number;
}

export function Fireworks({ active }: { active: boolean }) {
  const shellsRef = useRef<FireworkShell[]>([]);
  const groupRef = useRef<THREE.Group>(null);
  const spawnTimerRef = useRef(0);

  const MAX_SHELLS = 8;
  const PARTICLES_PER_SHELL = 120;

  function createShell(): FireworkShell {
    const particles = new Float32Array(PARTICLES_PER_SHELL * 3);
    const velocities = new Float32Array(PARTICLES_PER_SHELL * 3);
    const colors = new Float32Array(PARTICLES_PER_SHELL * 3);

    const hues = [0, 30, 60, 180, 270, 320];
    const hue = hues[Math.floor(Math.random() * hues.length)];
    const color = new THREE.Color().setHSL(hue / 360, 1, 0.6);

    for (let i = 0; i < PARTICLES_PER_SHELL; i++) {
      particles[i * 3] = 0;
      particles[i * 3 + 1] = 0;
      particles[i * 3 + 2] = 0;

      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const speed = 3 + Math.random() * 4;
      velocities[i * 3] = speed * Math.sin(phi) * Math.cos(theta);
      velocities[i * 3 + 1] = speed * Math.sin(phi) * Math.sin(theta);
      velocities[i * 3 + 2] = speed * Math.cos(phi) * 0.5;

      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    return {
      position: new THREE.Vector3(
        (Math.random() - 0.5) * 20,
        4 + Math.random() * 12,
        (Math.random() - 0.5) * 10
      ),
      particles,
      velocities,
      colors,
      age: 0,
      maxAge: 2 + Math.random(),
    };
  }

  useFrame((_, delta) => {
    if (!active || !groupRef.current) return;

    spawnTimerRef.current += delta;
    if (spawnTimerRef.current > 0.4 && shellsRef.current.length < MAX_SHELLS) {
      shellsRef.current.push(createShell());
      spawnTimerRef.current = 0;
    }

    // Update shells
    shellsRef.current = shellsRef.current.filter((shell) => shell.age < shell.maxAge);
    shellsRef.current.forEach((shell) => {
      shell.age += delta;
      const decay = 1 - shell.age / shell.maxAge;
      for (let i = 0; i < PARTICLES_PER_SHELL; i++) {
        shell.particles[i * 3] += shell.velocities[i * 3] * delta * decay;
        shell.particles[i * 3 + 1] += (shell.velocities[i * 3 + 1] - 2 * shell.age) * delta;
        shell.particles[i * 3 + 2] += shell.velocities[i * 3 + 2] * delta * decay;
      }
    });

    // Force re-render by updating group
    groupRef.current.rotation.y += delta * 0.0;
  });

  if (!active) return null;

  return (
    <group ref={groupRef}>
      {shellsRef.current.map((shell, idx) => (
        <FireworkShellMesh key={idx} shell={shell} />
      ))}
    </group>
  );
}

function FireworkShellMesh({ shell }: { shell: FireworkShell }) {
  const pointsRef = useRef<THREE.Points>(null);

  useFrame(() => {
    if (pointsRef.current) {
      const posAttr = pointsRef.current.geometry.attributes.position;
      (posAttr.array as Float32Array).set(shell.particles);
      posAttr.needsUpdate = true;
    }
  });

  const initPositions = useMemo(() => new Float32Array(shell.particles), [shell]);

  return (
    <points ref={pointsRef} position={shell.position}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={initPositions}
          count={initPositions.length / 3}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          array={shell.colors}
          count={shell.colors.length / 3}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.12}
        vertexColors
        transparent
        opacity={Math.max(0, 1 - shell.age / shell.maxAge)}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
