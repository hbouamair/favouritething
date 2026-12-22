"use client";

import { useEffect, useRef, useState } from "react";
import { gift, type Memory } from "@/lib/gift";

function PhotoCard({
  memory,
  featured = false,
}: {
  memory: Extract<Memory, { type: "photo" }>;
  featured?: boolean;
}) {
  return (
    <figure className={`shot ${featured ? "is-featured" : ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={memory.src} alt={memory.caption} loading={featured ? "eager" : "lazy"} decoding="async" />
      <figcaption>{memory.caption}</figcaption>
    </figure>
  );
}

function FilmCard({ memory }: { memory: Extract<Memory, { type: "video" }> }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    void videoRef.current?.play();
  }, [playing]);

  const play = () => {
    setPlaying(true);
  };

  return (
    <figure className="film">
      <div className="film-media">
        {playing ? (
          <video
            ref={videoRef}
            src={memory.src}
            poster={memory.poster}
            controls
            playsInline
            preload="none"
          />
        ) : (
          <button className="film-play" type="button" onClick={play} aria-label={`Play ${memory.caption}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={memory.poster} alt="" loading="lazy" decoding="async" />
            <span>Play</span>
          </button>
        )}
      </div>
      <figcaption>{memory.caption}</figcaption>
    </figure>
  );
}

export function Memories({ onLetter }: { onLetter: () => void }) {
  const featured = gift.photos.find((photo) => photo.featured) ?? gift.photos[0];
  const rest = gift.photos.filter((photo) => photo.src !== featured.src);

  return (
    <section className="memories">
      <header className="memories-head">
        <p className="eyebrow">Chapter {gift.age}</p>
        <h2>
          {gift.memoriesTitle.split(",")[0]}, <em>in frames</em>
        </h2>
        <p>{gift.memoriesSubtitle}</p>
      </header>

      <div className="gallery">
        <PhotoCard memory={featured} featured />
        <div className="gallery-side">
          {rest.map((photo) => (
            <PhotoCard key={photo.src} memory={photo} />
          ))}
        </div>
      </div>

      <div className="cinema">
        <p className="eyebrow">{gift.cinemaTitle}</p>
        <div className="film-row">
          {gift.videos.map((video) => (
            <FilmCard key={video.src} memory={video} />
          ))}
        </div>
      </div>

      <button className="primary-btn" type="button" onClick={onLetter}>
        Read my letter
      </button>
    </section>
  );
}
