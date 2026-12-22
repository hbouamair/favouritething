"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gift } from "@/lib/gift";
import { playBirthdaySparkle, playBlow, playOpenChime } from "./audio";
import {
  isLoveSongMuted,
  isLoveSongStarted,
  pauseLoveSongForVideo,
  resumeLoveSongAfterVideo,
  setLoveSongMuted,
  startLoveSong,
} from "./song";
import { Confetti } from "./Confetti";
import { FloatingHearts } from "./FloatingHearts";
import { LoveLetter } from "./LoveLetter";
import { Memories } from "./Memories";
import { SceneLoader } from "./SceneLoader";
import type { SceneMode } from "./three/SceneCanvas";

type Stage = "gift" | "opening" | "cake" | "wish" | "memories" | "letter";

export function GiftExperience() {
  const [stage, setStage] = useState<Stage>("gift");
  const [candlesLit, setCandlesLit] = useState(true);
  const [burst, setBurst] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [musicReady, setMusicReady] = useState(false);

  const showScene = stage === "gift" || stage === "opening" || stage === "cake" || stage === "wish";
  const sceneMode: SceneMode = stage === "gift" || stage === "opening" ? "gift" : "cake";

  useEffect(() => {
    const onPlay = (event: Event) => {
      if (event.target instanceof HTMLVideoElement) pauseLoveSongForVideo();
    };
    const onPause = (event: Event) => {
      if (!(event.target instanceof HTMLVideoElement)) return;
      const stillPlaying = [...document.querySelectorAll("video")].some(
        (video) => !video.paused,
      );
      if (!stillPlaying) resumeLoveSongAfterVideo();
    };
    document.addEventListener("play", onPlay, true);
    document.addEventListener("pause", onPause, true);
    document.addEventListener("ended", onPause, true);
    return () => {
      document.removeEventListener("play", onPlay, true);
      document.removeEventListener("pause", onPause, true);
      document.removeEventListener("ended", onPause, true);
    };
  }, []);

  const openGift = () => {
    if (stage !== "gift") return;
    playOpenChime();
    startLoveSong(() => {
      setMusicReady(true);
      setMusicOn(true);
    });
    setStage("opening");
    window.setTimeout(() => setStage("cake"), 900);
  };

  const toggleMusic = () => {
    if (!isLoveSongStarted()) return;
    const nextMuted = !isLoveSongMuted();
    setLoveSongMuted(nextMuted);
    setMusicOn(!nextMuted);
  };

  const blowCandles = () => {
    if (stage !== "cake") return;
    playBlow();
    setCandlesLit(false);
    setBurst(true);
    playBirthdaySparkle();
    setStage("wish");
  };

  return (
    <div className={`experience stage-${stage}`}>
      <div className="age-watermark" aria-hidden="true">
        {gift.age}
      </div>
      <FloatingHearts />
      <Confetti active={burst} />
      {musicReady ? (
        <button
          className="music-btn"
          type="button"
          onClick={toggleMusic}
          aria-pressed={musicOn}
        >
          {musicOn ? "Music on" : "Music off"}
        </button>
      ) : null}

      {showScene ? (
        <div className="canvas-layer">
          <SceneLoader
            mode={sceneMode}
            opening={stage === "opening"}
            candlesLit={candlesLit}
            onOpenGift={openGift}
          />
        </div>
      ) : null}

      <AnimatePresence mode="wait">
        {stage === "gift" || stage === "opening" ? (
          <motion.div
            key="intro"
            className="overlay intro"
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
          >
            <div className="overlay-top">
              <p className="eyebrow">{gift.introEyebrow}</p>
              <h1>
                {gift.introTitle}, <em>{gift.herName}</em>
              </h1>
              <p className="age-line">turning {gift.age}</p>
            </div>
            <div className="overlay-bottom">
              <p className="hint">{gift.introHint}</p>
              <button className="primary-btn" type="button" onClick={openGift}>
                Open your gift
              </button>
            </div>
          </motion.div>
        ) : null}

        {stage === "cake" ? (
          <motion.div
            key="cake"
            className="overlay cake-ui"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <div className="overlay-top">
              <p className="eyebrow">Make a wish</p>
              <h1>
                {gift.cakeTitle}, <em>{gift.herName}</em>
              </h1>
            </div>
            <div className="overlay-bottom">
              <p className="hint">{gift.cakeHint}</p>
              <button className="primary-btn" type="button" onClick={blowCandles}>
                {gift.blowLabel}
              </button>
            </div>
          </motion.div>
        ) : null}

        {stage === "wish" ? (
          <motion.div
            key="wish"
            className="overlay cake-ui"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="overlay-top">
              <p className="eyebrow">{gift.wishMade}</p>
              <h1>
                Happy {gift.age}, <em>{gift.herName}</em>
              </h1>
            </div>
            <div className="overlay-bottom">
              <p className="hint">The candles went out. Your frames are waiting.</p>
              <button
                className="primary-btn"
                type="button"
                onClick={() => setStage("memories")}
              >
                See your memories
              </button>
            </div>
          </motion.div>
        ) : null}

        {stage === "memories" ? (
          <motion.div
            key="memories"
            className="scroll-layer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Memories onLetter={() => setStage("letter")} />
          </motion.div>
        ) : null}

        {stage === "letter" ? (
          <motion.div
            key="letter"
            className="scroll-layer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <LoveLetter onBack={() => setStage("memories")} />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
