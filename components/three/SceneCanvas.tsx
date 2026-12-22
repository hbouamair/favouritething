"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls, Sparkles } from "@react-three/drei";
import { useEffect } from "react";
import { PerspectiveCamera } from "three";
import { Cake } from "./Cake";
import { GiftBox } from "./GiftBox";

function CameraRig() {
  const { camera, size } = useThree();

  useEffect(() => {
    const portrait = size.width / size.height < 0.8;
    camera.position.set(0, 1.0, portrait ? 9.6 : 6.1);
    camera.lookAt(0, 0.1, 0);
    if (camera instanceof PerspectiveCamera) {
      camera.fov = portrait ? 48 : 42;
      camera.aspect = size.width / size.height;
      camera.updateProjectionMatrix();
    }
  }, [camera, size.height, size.width]);

  return null;
}

export type SceneMode = "gift" | "cake" | "memories";

export function SceneCanvas({
  mode,
  opening,
  candlesLit,
  onOpenGift,
}: {
  mode: SceneMode;
  opening: boolean;
  candlesLit: boolean;
  onOpenGift: () => void;
}) {
  return (
    <Canvas
      className="scene-canvas"
      camera={{ position: [0, 1.0, 6.1], fov: 42 }}
      dpr={[1, 1.4]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
      }}
    >
      <CameraRig />
      <ambientLight intensity={0.95} />
      <directionalLight position={[4, 6, 3]} intensity={1.45} color="#fff6ee" />
      <pointLight position={[-3, 2.2, 2]} intensity={0.8} color="#ffb6d0" />
      <pointLight
        position={[0, 2.4, 0.4]}
        intensity={mode === "cake" && candlesLit ? 1.15 : 0.3}
        color="#ffcc88"
      />

      {mode === "gift" ? <GiftBox opening={opening} onOpen={onOpenGift} /> : null}
      {mode === "cake" ? <Cake lit={candlesLit} /> : null}

      <Sparkles count={28} scale={5} size={2.4} speed={0.3} color="#ffe6f0" />
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        minPolarAngle={Math.PI / 3.1}
        maxPolarAngle={Math.PI / 2.05}
        autoRotate={mode === "cake"}
        autoRotateSpeed={0.5}
      />
    </Canvas>
  );
}
