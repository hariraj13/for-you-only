import { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface HeartProps {
  phase: "idle" | "breaking" | "rejoining" | "whole" | "exploded";
  onClick: () => void;
  breakProgress: number;
  rejoinProgress: number;
  glowIntensity: number;
}

function createHeartShape(): THREE.Shape {
  const shape = new THREE.Shape();
  const x = 0, y = 0;
  shape.moveTo(x, y + 1.2);
  shape.bezierCurveTo(x, y + 1.8, x - 1.5, y + 1.8, x - 1.5, y + 0.6);
  shape.bezierCurveTo(x - 1.5, y - 0.3, x - 0.8, y - 1.0, x, y - 1.7);
  shape.bezierCurveTo(x + 0.8, y - 1.0, x + 1.5, y - 0.3, x + 1.5, y + 0.6);
  shape.bezierCurveTo(x + 1.5, y + 1.8, x, y + 1.8, x, y + 1.2);
  return shape;
}

export function Heart3D({ phase, onClick, breakProgress, rejoinProgress, glowIntensity }: HeartProps) {
  const heartRef = useRef<THREE.Group>(null);
  const leftRef = useRef<THREE.Group>(null);
  const rightRef = useRef<THREE.Group>(null);
  const glowRef = useRef<THREE.PointLight>(null);

  const heartGeometry = useMemo(() => {
    const shape = createHeartShape();
    const extrudeSettings = {
      depth: 0.5,
      bevelEnabled: true,
      bevelSegments: 8,
      steps: 2,
      bevelSize: 0.12,
      bevelThickness: 0.12,
    };
    const geo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    geo.center();
    return geo;
  }, []);

  const heartMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color(0xff1a4a),
    emissive: new THREE.Color(0xff0033),
    emissiveIntensity: 0.4,
    roughness: 0.2,
    metalness: 0.3,
  }), []);

  useFrame((state) => {
    if (!heartRef.current) return;
    const t = state.clock.elapsedTime;

    // Float animation
    heartRef.current.position.y = Math.sin(t * 0.8) * 0.15;

    // Slow rotation
    if (phase === "whole" || phase === "idle") {
      heartRef.current.rotation.y = Math.sin(t * 0.3) * 0.3;
    }

    // Glow pulse
    if (glowRef.current) {
      glowRef.current.intensity = (0.8 + Math.sin(t * 2) * 0.2) * glowIntensity;
    }

    // Update emissive
    heartMaterial.emissiveIntensity = 0.3 + Math.sin(t * 2) * 0.1 + (glowIntensity - 1) * 0.5;

    // Breaking animation
    if (phase === "breaking" && leftRef.current && rightRef.current) {
      const spread = breakProgress * 1.2;
      leftRef.current.position.x = -spread;
      leftRef.current.rotation.z = breakProgress * 0.3;
      rightRef.current.position.x = spread;
      rightRef.current.rotation.z = -breakProgress * 0.3;
    }

    // Rejoining animation
    if (phase === "rejoining" && leftRef.current && rightRef.current) {
      const spread = (1 - rejoinProgress) * 1.2;
      leftRef.current.position.x = -spread;
      leftRef.current.rotation.z = (1 - rejoinProgress) * 0.3;
      rightRef.current.position.x = spread;
      rightRef.current.rotation.z = -(1 - rejoinProgress) * 0.3;
    }
  });

  if (phase === "exploded") return null;

  return (
    <group ref={heartRef}>
      <pointLight ref={glowRef} color={0xff1144} intensity={1.5} distance={8} />
      <pointLight color={0xff4466} intensity={0.5} distance={15} position={[0, 0, 2]} />

      <group ref={leftRef}>
        <mesh
          geometry={heartGeometry}
          material={heartMaterial}
          onClick={onClick}
          castShadow
        />
      </group>

      {/* Invisible click surface */}
      <mesh onClick={onClick} visible={false}>
        <sphereGeometry args={[2, 8, 8]} />
        <meshBasicMaterial />
      </mesh>
    </group>
  );
}
