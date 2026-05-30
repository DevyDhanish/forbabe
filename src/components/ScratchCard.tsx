import { useEffect, useRef, useState } from "react";

interface Props {
  onReveal: () => void;
  revealed: boolean;
}

export function ScratchCard({ onReveal, revealed }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawing = useRef(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
      // pink scratch coating
      const grad = ctx.createLinearGradient(0, 0, rect.width, rect.height);
      grad.addColorStop(0, "#ff8aae");
      grad.addColorStop(1, "#ff5577");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, rect.width, rect.height);
      ctx.fillStyle = "rgba(255,255,255,0.85)";
      ctx.font = "bold 22px system-ui";
      ctx.textAlign = "center";
      ctx.fillText("✨ Scratch me ✨", rect.width / 2, rect.height / 2 - 6);
      ctx.font = "14px system-ui";
      ctx.fillText("(drag to reveal)", rect.width / 2, rect.height / 2 + 18);
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  const getPos = (e: PointerEvent | React.PointerEvent) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const scratch = (x: number, y: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 28, 0, Math.PI * 2);
    ctx.fill();
  };

  const checkProgress = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { width, height } = canvas;
    const data = ctx.getImageData(0, 0, width, height).data;
    let clear = 0;
    const step = 200;
    for (let i = 3; i < data.length; i += 4 * step) {
      if (data[i] === 0) clear++;
    }
    const total = data.length / (4 * step);
    const pct = clear / total;
    setProgress(pct);
    if (pct > 0.5 && !revealed) onReveal();
  };

  return (
    <div className="relative w-full aspect-[4/3] sm:aspect-[5/3] max-w-xl mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-primary/30 bg-card">
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 py-8">
        <div className="text-5xl sm:text-6xl mb-3 animate-heartbeat">💖</div>
        <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-2">
          I love you bhotttt zyaaadaaa bebuusiiii 🥰
        </h2>
        <p className="text-base sm:text-lg text-foreground/80 leading-relaxed">
          ummmmmaaa ummmmmmaaa ummmmmaaa ummmmaaa bammashiii bammshiii ummmmma pyaaaru bebuu 💗💓😍🥰
        </p>
      </div>
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 w-full h-full touch-none cursor-grab active:cursor-grabbing transition-opacity duration-500 ${
          revealed ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
        onPointerDown={(e) => {
          isDrawing.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          const { x, y } = getPos(e);
          scratch(x, y);
        }}
        onPointerMove={(e) => {
          if (!isDrawing.current) return;
          const { x, y } = getPos(e);
          scratch(x, y);
        }}
        onPointerUp={() => {
          isDrawing.current = false;
          checkProgress();
        }}
      />
      {!revealed && progress > 0 && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs text-white/90 bg-primary/70 rounded-full px-3 py-1 pointer-events-none">
          {Math.round(progress * 100)}% revealed
        </div>
      )}
    </div>
  );
}