"use client";

import { gift } from "@/lib/gift";

export function LoveLetter({ onBack }: { onBack: () => void }) {
  return (
    <section className="letter-wrap">
      <article className="letter">
        <p className="age-stamp">{gift.age}</p>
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
        <p className="signoff">
          {gift.letterSignoff}
          <span>{gift.fromName}</span>
        </p>
      </article>
      <button className="ghost-btn" type="button" onClick={onBack}>
        Back to our memories
      </button>
    </section>
  );
}
