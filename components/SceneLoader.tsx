"use client";

import dynamic from "next/dynamic";
import type { SceneMode } from "./three/SceneCanvas";

const SceneCanvas = dynamic(
  () => import("./three/SceneCanvas").then((mod) => mod.SceneCanvas),
  {
    ssr: false,
    loading: () => <div className="scene-loading">Opening chapter 24…</div>,
  },
);

export function SceneLoader(props: {
  mode: SceneMode;
  opening: boolean;
  candlesLit: boolean;
  onOpenGift: () => void;
}) {
  return <SceneCanvas {...props} />;
}
