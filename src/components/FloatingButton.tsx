import { useRef, useState, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import * as THREE from "three";

interface FloatingButtonProps {
  text: string;
  position: [number, number, number];
  color: string;
  glowColor: string;
  onClick: () => void;
  shake?: boolean;
  runAway?: boolean;
}

export function FloatingButton({
  text,
  position,
  color,
  glowColor,
  onClick,
  shake = false,
  runAway = false,
}: FloatingButtonProps) {
  const groupRef = useRef<THREE.Group>(null);
  const posRef = useRef(new THREE.Vector3(...position));
  const targetRef = useRef(new THREE.Vector3(...position));
  const [hovered, setHovered] = useState(false);
  const { viewport } = useThree();

  useEffect(() => {
    if (runAway) {
      const newX = (Math.random() - 0.5) * 8;
      const newY = (Math.random() - 0.5) * 6;
      targetRef.current.set(newX, newY, position[2]);
    }
  }, [runAway]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;

    if (shake && !runAway) {
      groupRef.current.position.x = posRef.current.x + Math.sin(t * 15) * 0.05;
      groupRef.current.position.y = posRef.current.y + Math.cos(t * 13) * 0.03;
    } else if (runAway) {
      posRef.current.lerp(targetRef.current, 0.05);
      groupRef.current.position.copy(posRef.current);
    } else {
      groupRef.current.position.x = posRef.current.x;
      groupRef.current.position.y = posRef.current.y + Math.sin(t * 1.2) * 0.05;
    }

    groupRef.current.scale.setScalar(hovered ? 1.1 : 1.0);
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Button background */}
      <mesh
        onClick={onClick}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      >
        <boxGeometry args={[2.2, 0.7, 0.15]} />
        <meshStandardMaterial
          color={color}
          emissive={glowColor}
          emissiveIntensity={hovered ? 0.8 : 0.4}
          roughness={0.2}
          metalness={0.6}
        />
      </mesh>

      <pointLight color={glowColor} intensity={0.5} distance={3} />

      <Text
        fontSize={0.28}
        color="white"
        anchorX="center"
        anchorY="middle"
        position={[0, 0, 0.1]}
        font={undefined}
      >
        {text}
      </Text>
    </group>
  );
}
