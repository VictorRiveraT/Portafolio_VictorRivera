import { useEffect, useRef } from 'react';

interface DynamicBackgroundProps {
  darkMode: boolean;
}

interface Sparkle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
  speed: number;
  color: string;
  isStar: boolean;
}

const DARK_COLORS = ['#34d399', '#6ee7b7', '#86efac', '#5eead4', '#fde68a'];
const LIGHT_COLORS = ['#059669', '#10b981', '#14b8a6', '#22c55e', '#d97706'];

export function DynamicBackground({ darkMode }: DynamicBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const palette = darkMode ? DARK_COLORS : LIGHT_COLORS;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const count = Math.min(44, Math.max(22, Math.floor((width * height) / 38000)));
    const sparkles: Sparkle[] = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28 - 0.06,
      size: Math.random() * 3.1 + 1.7,
      alpha: Math.random() * 0.45 + 0.2,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.025 + 0.012,
      color: palette[idx % palette.length],
      isStar: idx % 3 === 0,
    }));

    const onPointerMove = (event: PointerEvent) => {
      mouseRef.current = { x: event.clientX, y: event.clientY };
    };

    const onPointerLeave = () => {
      mouseRef.current = { x: -1000, y: -1000 };
    };

    const drawFourPointStar = (x: number, y: number, r: number) => {
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const angle = (i * Math.PI) / 4;
        const radius = i % 2 === 0 ? r * 1.9 : r * 0.55;
        const px = x + Math.cos(angle) * radius;
        const py = y + Math.sin(angle) * radius;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Soft emerald cursor aura
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      if (mx > -500 && my > -500) {
        const grad = ctx.createRadialGradient(mx, my, 0, mx, my, 210);
        if (darkMode) {
          grad.addColorStop(0, 'rgba(52, 211, 153, 0.13)');
          grad.addColorStop(0.5, 'rgba(110, 231, 183, 0.05)');
          grad.addColorStop(1, 'rgba(12, 18, 15, 0)');
        } else {
          grad.addColorStop(0, 'rgba(16, 185, 129, 0.11)');
          grad.addColorStop(0.5, 'rgba(52, 211, 153, 0.04)');
          grad.addColorStop(1, 'rgba(243, 248, 245, 0)');
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(mx, my, 210, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const p of sparkles) {
        if (!prefersReduced) {
          p.phase += p.speed;
          p.x += p.vx;
          p.y += p.vy;

          const dx = p.x - mx;
          const dy = p.y - my;
          const dist = Math.hypot(dx, dy);
          if (dist < 110 && dist > 1) {
            const force = (110 - dist) / 110;
            p.x += (dx / dist) * force * 1.15;
            p.y += (dy / dist) * force * 1.15;
          }

          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;
          if (p.y < -20) p.y = height + 20;
          if (p.y > height + 20) p.y = -20;
        }

        const twinkle = 0.45 + 0.55 * Math.sin(p.phase);
        ctx.globalAlpha = p.alpha * twinkle * (darkMode ? 0.9 : 0.55);
        ctx.fillStyle = p.color;

        if (p.isStar) {
          drawFourPointStar(p.x, p.y, p.size);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.85, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      if (!prefersReduced) {
        animationId = window.requestAnimationFrame(render);
      }
    };

    render();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [darkMode]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Drifting cozy emerald & mint ambient blobs */}
      <div className="animate-blob-1 absolute -top-28 -left-24 h-[26rem] w-[26rem] rounded-full bg-[#34d399]/14 blur-[115px] dark:bg-[#10b981]/14" />
      <div className="animate-blob-2 absolute top-1/3 -right-24 h-[28rem] w-[28rem] rounded-full bg-[#6ee7b7]/14 blur-[125px] dark:bg-[#5eead4]/11" />
      <div className="animate-blob-1 absolute -bottom-32 left-1/3 h-[26rem] w-[26rem] rounded-full bg-[#86efac]/14 blur-[120px] dark:bg-[#34d399]/10" />

      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
