import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ScratchCard } from "@/components/ScratchCard";
import { LoveButton } from "@/components/LoveButton";
import { HeartBlast } from "@/components/HeartBlast";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "For You 💖" },
      { name: "description", content: "A little love note, made just for you." },
      { property: "og:title", content: "For You 💖" },
      { property: "og:description", content: "A little love note, made just for you." },
    ],
  }),
  component: Index,
});

function Index() {
  const [revealed, setRevealed] = useState(false);
  const [blast, setBlast] = useState(false);

  return (
    <main className="min-h-screen w-full px-4 py-10 sm:py-16 flex flex-col items-center gap-12">
      <header className="text-center max-w-2xl">
        <p className="text-sm uppercase tracking-[0.3em] text-primary/70 font-semibold">
          A little surprise
        </p>
        <h1 className="mt-3 text-4xl sm:text-5xl md:text-6xl font-extrabold bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent">
          HIII PYAAARUU BABEEEEEE 😍
        </h1>
        <p className="mt-4 text-base sm:text-lg text-foreground/80">
          I made this just for you. Scratch the card below.
        </p>
      </header>

      <section className="w-full">
        <ScratchCard revealed={revealed} onReveal={() => setRevealed(true)} />
      </section>

      {revealed && (
        <section className="w-full max-w-2xl animate-pop-in">
          <LoveButton done={blast} onComplete={() => setBlast(true)} />
        </section>
      )}

      <footer className="text-center text-sm text-muted-foreground pb-6">
        Made with 💖 just for you bebu 💝 ummmaaa
      </footer>

      {blast && <HeartBlast />}
    </main>
  );
}
