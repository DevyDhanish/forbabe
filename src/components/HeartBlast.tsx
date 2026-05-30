import { useMemo } from "react";

const EMOJIS = ["❤️", "💖", "💘", "💕", "💗", "💝", "🌹", "💞", "💓"];

export function HeartBlast() {
  const hearts = useMemo(() => {
    return Array.from({ length: 80 }).map((_, i) => {
      const angle = Math.random() * Math.PI * 2;
      const dist = 200 + Math.random() * 500;
      return {
        id: i,
        emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
        tx: Math.cos(angle) * dist,
        ty: Math.sin(angle) * dist,
        size: 24 + Math.random() * 40,
        delay: Math.random() * 0.6,
      };
    });
  }, []);

  return (
    <div className="fixed inset-0 z-50 pointer-events-none overflow-hidden flex items-center justify-center bg-background/40 backdrop-blur-sm animate-pop-in">
      <h2 className="relative z-10 text-center text-5xl sm:text-7xl md:text-8xl font-extrabold bg-gradient-to-br from-primary via-accent to-primary bg-clip-text text-transparent drop-shadow-lg px-4 animate-heartbeat">
        I LOVVVVVVEEEEE YOUUUUU BABBBEEEEEE! 💖
      </h2>
      {hearts.map((h) => (
        <span
          key={h.id}
          className="absolute left-1/2 top-1/2 animate-burst"
          style={{
            fontSize: h.size,
            // @ts-expect-error css vars
            "--tx": `${h.tx}px`,
            "--ty": `${h.ty}px`,
            animationDelay: `${h.delay}s`,
          }}
        >
          {h.emoji}
        </span>
      ))}
    </div>
  );
}