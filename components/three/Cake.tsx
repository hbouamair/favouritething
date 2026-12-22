"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group, Mesh } from "three";

function FrostingDrips({
  radius,
  y,
  color,
  count = 12,
}: {
  radius: number;
  y: number;
  color: string;
  count?: number;
}) {
  const drips = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const angle = (i / count) * Math.PI * 2;
        const length = 0.1 + (i % 3) * 0.045;
        return { angle, length, key: i };
      }),
    [count],
  );

  return (
    <group>
      {drips.map((drip) => (
        <mesh
          key={drip.key}
          position={[
            Math.cos(drip.angle) * radius,
            y - drip.length / 2,
            Math.sin(drip.angle) * radius,
          ]}
        >
          <capsuleGeometry args={[0.042, drip.length, 4, 8]} />
          <meshStandardMaterial color={color} roughness={0.32} />
        </mesh>
      ))}
    </group>
  );
}

function Berry({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshStandardMaterial color="#d6456d" roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.08, 0]}>
        <coneGeometry args={[0.045, 0.06, 8]} />
        <meshStandardMaterial color="#6f9b62" roughness={0.6} />
      </mesh>
    </group>
  );
}

function Candle({
  position,
  lit,
}: {
  position: [number, number, number];
  lit: boolean;
}) {
  const flame = useRef<Mesh>(null);
  const glow = useRef<Mesh>(null);

  useFrame(({ clock }) => {
    if (!lit || !flame.current) return;
    const t = clock.elapsedTime;
    flame.current.scale.set(
      1 + Math.sin(t * 11 + position[0] * 8) * 0.12,
      1 + Math.sin(t * 14 + position[2] * 6) * 0.18,
      1 + Math.cos(t * 10) * 0.1,
    );
    if (glow.current) {
      glow.current.scale.setScalar(1 + Math.sin(t * 8) * 0.08);
    }
  });

  return (
    <group position={position}>
      <mesh position={[0, 0.16, 0]}>
        <cylinderGeometry args={[0.035, 0.038, 0.32, 12]} />
        <meshStandardMaterial color="#fff4f8" roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.33, 0]}>
        <cylinderGeometry args={[0.008, 0.008, 0.05, 8]} />
        <meshStandardMaterial color="#4a3038" />
      </mesh>
      {lit ? (
        <>
          <mesh ref={flame} position={[0, 0.44, 0]}>
            <coneGeometry args={[0.038, 0.13, 12]} />
            <meshStandardMaterial
              color="#ffd27a"
              emissive="#ffb347"
              emissiveIntensity={2.6}
              roughness={0.2}
            />
          </mesh>
          <mesh ref={glow} position={[0, 0.43, 0]}>
            <sphereGeometry args={[0.09, 12, 12]} />
            <meshBasicMaterial color="#ffcc88" transparent opacity={0.2} />
          </mesh>
        </>
      ) : (
        <mesh position={[0, 0.4, 0]}>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshStandardMaterial color="#cbb8be" transparent opacity={0.45} />
        </mesh>
      )}
    </group>
  );
}

export function Cake({ lit }: { lit: boolean }) {
  const group = useRef<Group>(null);

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.18;
  });

  const candles: [number, number, number][] = [
    [0, 1.18, 0],
    [0.28, 1.18, 0.16],
    [-0.28, 1.18, 0.16],
    [0.18, 1.18, -0.26],
    [-0.18, 1.18, -0.26],
  ];

  return (
    <group ref={group} position={[0, -0.72, 0]} scale={0.84}>
      <mesh position={[0, 0.04, 0]} receiveShadow>
        <cylinderGeometry args={[1.55, 1.62, 0.08, 48]} />
        <meshStandardMaterial color="#fff7f2" roughness={0.25} metalness={0.15} />
      </mesh>
      <mesh position={[0, 0.09, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.52, 0.035, 12, 48]} />
        <meshStandardMaterial color="#e8c4a0" roughness={0.22} metalness={0.55} />
      </mesh>

      <mesh position={[0, 0.38, 0]} castShadow>
        <cylinderGeometry args={[1.18, 1.22, 0.52, 48]} />
        <meshStandardMaterial color="#ff8fb8" roughness={0.34} />
      </mesh>
      <mesh position={[0, 0.64, 0]}>
        <cylinderGeometry args={[1.2, 1.2, 0.08, 48]} />
        <meshStandardMaterial color="#fff0f5" roughness={0.3} />
      </mesh>
      <FrostingDrips radius={1.18} y={0.62} color="#fff0f5" count={14} />

      <mesh position={[0, 0.9, 0]} castShadow>
        <cylinderGeometry args={[0.86, 0.9, 0.44, 48]} />
        <meshStandardMaterial color="#ffb3d0" roughness={0.32} />
      </mesh>
      <mesh position={[0, 1.12, 0]}>
        <cylinderGeometry args={[0.88, 0.88, 0.08, 48]} />
        <meshStandardMaterial color="#fff7fb" roughness={0.28} />
      </mesh>
      <FrostingDrips radius={0.86} y={1.1} color="#fff7fb" count={12} />

      <Berry position={[0.42, 1.2, 0.28]} />
      <Berry position={[-0.38, 1.2, 0.32]} />
      <Berry position={[0.08, 1.2, -0.46]} />
      <Berry position={[-0.5, 0.7, 0.55]} />
      <Berry position={[0.62, 0.7, -0.4]} />

      {candles.map((position, index) => (
        <Candle key={index} position={position} lit={lit} />
      ))}
    </group>
  );
}
