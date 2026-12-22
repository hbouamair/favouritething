"use client";

import { gift } from "@/lib/gift";

export function LoveLetter({ onBack }: { onBack: () => void }) {
  return (
    <section className="letter-wrap">
      <article className="letter">
        <div className="letter-ribbon" aria-hidden="true">
          {gift.age}
        </div>
        <p className="letter-kicker">For you, sweetheart, on your {gift.age}th birthday</p>
        <div className="letter-layout">
          <figure className="letter-photo">
            <span className="letter-tape" aria-hidden="true" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={gift.letterPhoto} alt={gift.letterPhotoCaption} />
            <figcaption>{gift.letterPhotoCaption}</figcaption>
          </figure>
          <div className="letter-copy">
            <p className="eyebrow">{gift.letterTitle}</p>
            <h2>
              Happy Birthday, <em>{gift.herName}</em>
            </h2>
            <div className="letter-poem">
              {gift.letterPoem.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            {gift.letterBody.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <div className="letter-close">
              <p className="signoff">
                {gift.letterSignoff}
                <span>{gift.fromName}</span>
              </p>
              <div className="letter-seal" aria-hidden="true">
                {gift.age}
              </div>
            </div>
          </div>
        </div>
      </article>
      <button className="ghost-btn" type="button" onClick={onBack}>
        Back to our memories
      </button>
    </section>
  );
}
