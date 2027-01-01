import { useEffect, useRef } from 'react';

interface Snowflake {
  x: number;
  y: number;
  r: number;
  speedY: number;
  speedX: number;
  opacity: number;
  phase: number;
  isGold: boolean;
}

export function SnowCanvas({ intensity = 1 }: { intensity?: number }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const baseCount = width < 768 ? 55 : 95;
    const count = Math.round(baseCount * intensity);

    const flakes: Snowflake[] = Array.from({ length: count }, (_, i) => {
      const layer = Math.random();
      const isGold = i % 11 === 0;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: isGold ? 1.1 + Math.random() * 1.4 : 0.9 + layer * 2.4,
        speedY: 0.25 + layer * 0.85,
        speedX: (Math.random() - 0.5) * 0.22,
        opacity: isGold ? 0.35 + Math.random() * 0.45 : 0.25 + layer * 0.55,
        phase: Math.random() * Math.PI * 2,
        isGold,
      };
    });

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = f.isGold
          ? `rgba(240, 215, 160, ${f.opacity})`
          : `rgba(239, 245, 255, ${f.opacity})`;
        ctx.fill();
      }
    };

    if (prefersReduced) {
      drawStatic();
      return () => window.removeEventListener('resize', resize);
    }

    let rafId = 0;
    let time = 0;

    const render = () => {
      time += 0.008;
      ctx.clearRect(0, 0, width, height);

      for (const f of flakes) {
        f.y += f.speedY;
        f.x += f.speedX + Math.sin(time + f.phase) * 0.28;

        if (f.y > height + 10) {
          f.y = -10;
          f.x = Math.random() * width;
        }
        if (f.x > width + 10) f.x = -10;
        if (f.x < -10) f.x = width + 10;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        if (f.isGold) {
          const twinkle = 0.6 + 0.4 * Math.sin(time * 3 + f.phase);
          ctx.fillStyle = `rgba(238, 207, 138, ${f.opacity * twinkle})`;
        } else {
          ctx.fillStyle = `rgba(238, 244, 255, ${f.opacity})`;
        }
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30"
    />
  );
}
