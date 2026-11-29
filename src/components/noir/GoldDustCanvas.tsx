import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from './motion';

interface GoldDustCanvasProps {
  className?: string;
  count?: number;
}

interface Mote {
  x: number;
  y: number;
  r: number;
  vy: number;
  driftAmp: number;
  driftFreq: number;
  phase: number;
  alpha: number;
}

export function GoldDustCanvas({ className = '', count = 26 }: GoldDustCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion()) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let isVisible = false;
    let rafId: number | null = null;
    let motes: Mote[] = [];

    const seedMotes = () => {
      motes = Array.from({ length: count }, (_, idx) => {
        const seed = (idx + 1) * 9301 + 49297;
        const rand = (offset: number) => {
          const val = Math.sin(seed + offset * 127.1) * 43758.5453;
          return val - Math.floor(val);
        };
        return {
          x: rand(1) * width,
          y: rand(2) * height,
          r: 1.1 + rand(3) * 2.1,
          vy: 0.14 + rand(4) * 0.28,
          driftAmp: 0.22 + rand(5) * 0.45,
          driftFreq: 0.0007 + rand(6) * 0.001,
          phase: rand(7) * Math.PI * 2,
          alpha: 0.2 + rand(8) * 0.48,
        };
      });
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedMotes();
    };

    const draw = (time: number) => {
      if (!isVisible) {
        rafId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      for (const m of motes) {
        m.y -= m.vy;
        m.x += Math.sin(time * m.driftFreq + m.phase) * m.driftAmp;

        if (m.y < -12) {
          m.y = height + 12;
        }
        if (m.x < -12) m.x = width + 12;
        if (m.x > width + 12) m.x = -12;

        const twinkle = 0.55 + 0.45 * Math.sin(time * 0.0016 + m.phase);
        const a = m.alpha * twinkle;

        const grad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 3.4);
        grad.addColorStop(0, `rgba(246, 235, 208, ${a.toFixed(3)})`);
        grad.addColorStop(0.45, `rgba(217, 184, 108, ${(a * 0.55).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(197, 155, 67, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r * 3.4, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    const startLoop = () => {
      if (rafId === null && isVisible) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
        if (isVisible) {
          startLoop();
        } else if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(canvas);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', resize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden="true"
    />
  );
}
