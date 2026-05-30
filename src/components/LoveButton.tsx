import { useState } from "react";

interface Pop {
  id: number;
  x: number;
  y: number;
  emoji: string;
}

const MESSAGES = [
  "I love you 💕",
  "You're my favorite 🌸",
  "Forever yours 💖",
  "My sunshine ☀️",
  "Cutest ever 🥰",
  "My heart 💘",
  "Mine 😘",
  "You make me smile 😊",
  "You're my safe place 💞",
  "Always thinking of you 💭",
  "My happy place 💖",
  "You feel like home 🏡",
  "You're adorable 🥺",
  "My favorite person ❤️",
  "Lucky to have you 🍀",
  "You're my peace 🌷",
  "You mean everything 💘",
  "My forever favorite 💕",
  "Sweetest human alive 🍓",
  "You're my comfort 🤍",
  "My pretty soul 🌸",
  "My world 🌍",
  "You’re special 💫",
  "Forever us 💑",
  "Thinking of you 💭",
  "You’re my person 💕",
  "My favorite hello 👋",
  "My hardest goodbye 😢",
  "I adore you 🥰",
  "You complete me 💖",
  "My daily happiness ☀️",
  "You glow differently ✨",
  "I miss you 💌",
  "Can’t stop smiling because of you 😊",
  "My little star ⭐",
  "You’re precious 💎",
  "Sweetheart 💗",
  "You’re magic ✨",
  "My calm in chaos 🌊",
  "Endlessly yours 💞",
  "You make life sweeter 🍭",
  "You’re beautiful 🌹",
  "My lovely human 💐",
  "I’m proud of you ❤️",
  "You make me soft 🥹",
  "Always yours 💍",
  "You make my heart race 💓",
  "You’re my dream 🌙",
  "The best thing ever 💘",
  "You’re my warmth 🔥",
  "I choose you 💖",
  "My favorite notification 📱💕",
  "You’re worth everything 🌹",
  "You’re my peace of mind ☁️",
  "I treasure you 💎",
  "My cozy feeling 🧸",
  "You matter to me ❤️",
  "You’re my comfort person 🌷",
  "I cherish you 💌",
  "You make life brighter ☀️",
  "I’m obsessed with you 😭💕",
  "My forever crush 😘",
  "Still crushing on you 💘",
  "You’re unreal ✨",
  "I’d choose you every time 💖",
  "You’re my lucky charm 🍀",
  "My sweetest thought 🍯",
  "You’re my favorite habit 🌸",
  "I appreciate you 💞",
  "You’re enough ❤️",
  "My beautiful chaos 🌹",
  "You make everything better 🌈",
  "I’m grateful for you 🌷",
  "My lovely distraction 😘",
  "You’re my moon 🌙",
  "You shine bright ✨",
  "I care about you deeply 💕",
  "My soft spot 🧸",
  "Everything feels better with you 🌸",
  "You’re my favorite feeling 💓",
  "You’re the best part of my day ☀️",
  "You make my heart smile 😊",
  "I feel lucky with you 🍀",
  "You’re my cute problem 😭💕",
  "My sweet person 🍓",
  "I’m happier with you ❤️",
  "You’re my peace after storms 🌧️",
  "You’re my favorite thought 💭",
  "Made for me 💘",
  "You’re my sunshine on bad days ☀️",
  "I’m yours 💞",
  "I love your smile 😊",
  "My favorite cuddle thought 🧸",
  "You’re my tiny happiness 🌷",
  "You’re unforgettable 💫",
  "You own my heart 💖",
  "You’re my comfort zone 🏡",
  "My favorite memory maker 📸",
  "You make me blush 😳",
  "Forever and always 💍",
  "You’re my little happiness 🌸",
  "My sweetest chapter 📖💕",
  "You make life magical ✨",
  "You’re my everything ❤️",
  "My forever favorite person 💘",
  "I’m lucky you exist 🌎",
  "You make my world better 🌷",
  "You’re my dream come true 🌙",
  "You have my heart 💖",
  "You’re too cute 🥺",
  "My favorite soul 💕",
  "You make me feel warm ☀️",
  "I love us 💑",
  "My heart smiles for you 😊",
  "You’re my reason to grin 😁",
  "My sweetest hello 💌",
  "You’re always on my mind 💭"
];

interface Props {
  onComplete: () => void;
  done: boolean;
}

const TARGET = 100;

export function LoveButton({ onComplete, done }: Props) {
  const [count, setCount] = useState(0);
  const [pops, setPops] = useState<Pop[]>([]);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (done) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now() + Math.random();
    const msg = MESSAGES[Math.floor(Math.random() * MESSAGES.length)];
    setPops((p) => [...p, { id, x, y, emoji: msg }]);
    setTimeout(() => setPops((p) => p.filter((pp) => pp.id !== id)), 1200);

    const next = count + 1;
    setCount(next);
    if (next >= TARGET) onComplete();
  };

  const pct = Math.min(count / TARGET, 1);

  return (
    <div className="flex flex-col items-center gap-5 w-full">
      <p className="text-center text-base sm:text-lg text-foreground/80 max-w-md">
        Now press this button <span className="font-bold text-primary">100 times</span>{" "}
        — one tap for every reason I adore you.
      </p>

      <div className="relative">
        <button
          onClick={handleClick}
          disabled={done}
          className="relative select-none px-10 py-6 sm:px-14 sm:py-7 rounded-full bg-gradient-to-br from-primary to-accent text-primary-foreground text-xl sm:text-2xl font-bold shadow-xl hover:scale-105 active:scale-95 transition-transform animate-heartbeat disabled:opacity-50 disabled:cursor-not-allowed"
        >
          💗 Press me
        </button>
        {pops.map((p) => (
          <span
            key={p.id}
            style={{ left: p.x, top: p.y }}
            className="absolute pointer-events-none -translate-x-1/2 text-base sm:text-lg font-semibold text-primary whitespace-nowrap animate-float-up drop-shadow"
          >
            {p.emoji}
          </span>
        ))}
      </div>

      <div className="w-full max-w-md">
        <div className="flex justify-between text-sm font-semibold text-foreground/70 mb-1">
          <span>{count} / {TARGET}</span>
          <span>{Math.round(pct * 100)}%</span>
        </div>
        <div className="h-3 rounded-full bg-secondary overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-200"
            style={{ width: `${pct * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}