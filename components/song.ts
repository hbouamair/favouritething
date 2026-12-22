import { gift } from "@/lib/gift";

let audio: HTMLAudioElement | null = null;
let started = false;
let userMuted = false;
let ducked = false;

function applyPlayback() {
  if (!audio) return;
  audio.muted = userMuted || ducked;
  if (!userMuted && !ducked && audio.paused && started) {
    void audio.play().catch(() => undefined);
  }
  if ((userMuted || ducked) && !audio.paused) {
    audio.pause();
  }
}

export function startLoveSong(onReady?: () => void) {
  if (typeof window === "undefined" || started) return;

  const el = document.createElement("audio");
  el.loop = true;
  el.preload = "auto";
  el.setAttribute("playsinline", "true");

  gift.songSources.forEach((source) => {
    const node = document.createElement("source");
    node.src = source.src;
    node.type = source.type;
    el.appendChild(node);
  });

  el.style.display = "none";
  document.body.appendChild(el);
  audio = el;
  const playPromise = el.play();
  void playPromise
    .then(() => {
      started = true;
      applyPlayback();
      onReady?.();
    })
    .catch(() => {
      el.remove();
      audio = null;
      started = false;
    });
}

export function setLoveSongMuted(next: boolean) {
  userMuted = next;
  applyPlayback();
}

export function isLoveSongMuted() {
  return userMuted;
}

export function pauseLoveSongForVideo() {
  ducked = true;
  applyPlayback();
}

export function resumeLoveSongAfterVideo() {
  ducked = false;
  applyPlayback();
}

export function isLoveSongStarted() {
  return started;
}
