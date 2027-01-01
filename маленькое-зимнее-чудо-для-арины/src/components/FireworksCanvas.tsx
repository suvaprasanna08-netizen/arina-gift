import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
  gravity: number;
}

interface Rocket {
  x: number;
  y: number;
  targetY: number;
  vy: number;
  color: string;
}

const PALETTE = [
  '#E8C98A', // champagne gold
  '#FFF1CF', // warm ivory gold
  '#BFD8F2', // icy blue
  '#F0C6D4', // soft pastel pink
  '#C7B8EA', // lavender
];

export function FireworksCanvas({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const spawnBurstRef = useRef<((x: number, y: number) => void) | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let width = canvas.clientWidth || window.innerWidth;
    let height = canvas.clientHeight || 680;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      if (!canvas.parentElement) return;
      width = canvas.parentElement.clientWidth;
      height = canvas.parentElement.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const particles: Particle[] = [];
    const rockets: Rocket[] = [];

    const createBurst = (x: number, y: number, color?: string) => {
      const baseColor = color || PALETTE[Math.floor(Math.random() * PALETTE.length)];
      const secondary = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      const count = 48 + Math.floor(Math.random() * 26);

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
        const speed = 1.2 + Math.random() * 3.1;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.0085 + Math.random() * 0.009,
          color: i % 3 === 0 ? secondary : baseColor,
          size: 1.2 + Math.random() * 1.9,
          gravity: 0.028,
        });
      }
      // delicate inner ring
      for (let i = 0; i < 16; i++) {
        const angle = (Math.PI * 2 * i) / 16;
        const speed = 0.6 + Math.random() * 0.8;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 0.95,
          decay: 0.015,
          color: '#FFF8EB',
          size: 1.4,
          gravity: 0.015,
        });
      }
    };

    spawnBurstRef.current = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      createBurst(clientX - rect.left, clientY - rect.top);
    };

    const launchRocket = () => {
      if (!active) return;
      rockets.push({
        x: width * (0.14 + Math.random() * 0.72),
        y: height + 10,
        targetY: height * (0.12 + Math.random() * 0.34),
        vy: -5.2 - Math.random() * 2.2,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
      });
    };

    let rafId = 0;
    let lastLaunch = 0;

    const render = (ts: number) => {
      ctx.clearRect(0, 0, width, height);

      if (active && ts - lastLaunch > 1700 + Math.random() * 1100) {
        launchRocket();
        lastLaunch = ts;
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.y += r.vy;
        r.vy *= 0.985;

        ctx.beginPath();
        ctx.arc(r.x, r.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = r.color;
        ctx.fill();

        if (r.y <= r.targetY || r.vy > -1.2) {
          createBurst(r.x, r.y, r.color);
          rockets.splice(i, 1);
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.985;
        p.alpha -= p.decay;

        if (p.alpha <= 0.02) {
          particles.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      rafId = window.requestAnimationFrame(render);
    };

    if (active) {
      createBurst(width * 0.25, height * 0.24, '#E8C98A');
      setTimeout(() => createBurst(width * 0.76, height * 0.2, '#F0C6D4'), 450);
    }

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      onClick={(e) => spawnBurstRef.current?.(e.clientX, e.clientY)}
      title="Нажмите на небо, чтобы запустить салют"
      className="absolute inset-0 z-10 h-full w-full cursor-pointer"
    />
  );
}
