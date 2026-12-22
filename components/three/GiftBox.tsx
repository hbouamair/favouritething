"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import type { Group } from "three";

export function GiftBox({
  opening,
  onOpen,
}: {
  opening: boolean;
  onOpen: () => void;
}) {
  const group = useRef<Group>(null);
  const lid = useRef<Group>(null);
  const openAmount = useRef(0);

  useFrame((_, delta) => {
    if (group.current && !opening) {
      group.current.rotation.y += delta * 0.35;
    }
    if (lid.current) {
      openAmount.current += ((opening ? 1 : 0) - openAmount.current) * Math.min(1, delta * 3);
      lid.current.position.y = 0.72 + openAmount.current * 0.85;
      lid.current.rotation.x = -openAmount.current * 0.7;
      lid.current.rotation.z = openAmount.current * 0.18;
    }
  });

  return (
    <Float speed={opening ? 0 : 1.4} rotationIntensity={0.15} floatIntensity={0.4}>
      <group
        ref={group}
        position={[0, -0.35, 0]}
        scale={0.8}
        onClick={(event) => {
          event.stopPropagation();
          onOpen();
        }}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
      >
        <mesh position={[0, 0.15, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.7, 1.15, 1.7]} />
          <meshStandardMaterial color="#ffc2d8" roughness={0.28} metalness={0.04} />
        </mesh>
        <mesh position={[0, 0.15, 0]}>
          <boxGeometry args={[0.22, 1.17, 1.72]} />
          <meshStandardMaterial color="#e8c4a0" roughness={0.25} metalness={0.45} />
        </mesh>
        <mesh position={[0, 0.15, 0]}>
          <boxGeometry args={[1.72, 1.17, 0.22]} />
          <meshStandardMaterial color="#e8c4a0" roughness={0.25} metalness={0.45} />
        </mesh>

        <group ref={lid} position={[0, 0.72, 0]}>
          <mesh castShadow>
            <boxGeometry args={[1.82, 0.22, 1.82]} />
            <meshStandardMaterial color="#ffb0cc" roughness={0.28} metalness={0.05} />
          </mesh>
          <mesh>
            <boxGeometry args={[0.24, 0.24, 1.84]} />
            <meshStandardMaterial color="#f0d2a8" roughness={0.22} metalness={0.5} />
          </mesh>
          <mesh>
            <boxGeometry args={[1.84, 0.24, 0.24]} />
            <meshStandardMaterial color="#f0d2a8" roughness={0.22} metalness={0.5} />
          </mesh>
          <mesh position={[-0.22, 0.22, 0]} rotation={[0, 0, 0.5]}>
            <torusGeometry args={[0.2, 0.055, 12, 24]} />
            <meshStandardMaterial color="#f0d2a8" roughness={0.2} metalness={0.55} />
          </mesh>
          <mesh position={[0.22, 0.22, 0]} rotation={[0, 0, -0.5]}>
            <torusGeometry args={[0.2, 0.055, 12, 24]} />
            <meshStandardMaterial color="#f0d2a8" roughness={0.2} metalness={0.55} />
          </mesh>
        </group>
      </group>
    </Float>
  );
}
