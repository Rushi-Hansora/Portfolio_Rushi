import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
  speed: number;
  tint: string;
}

export const AmbientParticles: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const palette = ["194, 164, 255", "234, 229, 236", "127, 64, 255", "251, 141, 255"];
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const count = width < 768 ? 26 : 46;
    const particles: Particle[] = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.9 + Math.random() * 1.9,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -0.08 - Math.random() * 0.18,
      alpha: 0.18 + Math.random() * 0.42,
      phase: Math.random() * Math.PI * 2,
      speed: 0.015 + Math.random() * 0.02,
      tint: palette[idx % palette.length],
    }));

    const mouse = { x: 0, y: 0 };
    const onMove = (e: MouseEvent) => {
      mouse.x = (e.clientX / width - 0.5) * 18;
      mouse.y = (e.clientY / height - 0.5) * 18;
    };

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    let rafId = 0;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const isReduced = document.documentElement.getAttribute("data-motion") === "reduced";

      if (!isReduced) {
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          p.phase += p.speed;

          if (p.y < -12) {
            p.y = height + 12;
            p.x = Math.random() * width;
          }
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;

          const twinkle = 0.55 + Math.sin(p.phase) * 0.45;
          ctx.beginPath();
          ctx.arc(p.x + mouse.x * (p.r * 0.35), p.y + mouse.y * (p.r * 0.35), p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.tint}, ${(p.alpha * twinkle).toFixed(3)})`;
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="ambient-particles-canvas" aria-hidden="true" />;
};
