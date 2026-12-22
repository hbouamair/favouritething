"use client";

const HEARTS = Array.from({ length: 9 }, (_, i) => ({
  id: i,
  left: `${(i * 19 + 6) % 100}%`,
  delay: `${(i % 5) * 0.8}s`,
  duration: `${11 + (i % 4)}s`,
  size: 10 + (i % 4) * 4,
  opacity: 0.16 + (i % 3) * 0.07,
}));

export function FloatingHearts() {
  return (
    <div className="hearts" aria-hidden="true">
      {HEARTS.map((heart) => (
        <span
          key={heart.id}
          className="heart"
          style={{
            left: heart.left,
            animationDelay: heart.delay,
            animationDuration: heart.duration,
            width: heart.size,
            height: heart.size,
            opacity: heart.opacity,
          }}
        />
      ))}
    </div>
  );
}
