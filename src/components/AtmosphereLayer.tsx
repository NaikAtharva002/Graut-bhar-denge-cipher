import { useEffect, useRef } from 'react';

const GLYPHS = '01X#$%▓▒░?/*_[]';

export function AtmosphereLayer() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let lastTime = 0;
    const fontSize = 14;
    let columns = 0;
    let drops: number[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      columns = Math.max(12, Math.floor(window.innerWidth / 22));
      drops = Array.from({ length: columns }, () => Math.random() * -40);
    };

    resize();
    window.addEventListener('resize', resize);

    const drawStaticFrame = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;
      for (let i = 0; i < columns; i++) {
        const char = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        const x = i * 22;
        const y = Math.random() * window.innerHeight;
        ctx.fillStyle = Math.random() > 0.9 ? 'rgba(255, 48, 48, 0.16)' : 'rgba(182, 255, 0, 0.1)';
        ctx.fillText(char, x, y);
      }
    };

    if (prefersReduced) {
      drawStaticFrame();
      return () => window.removeEventListener('resize', resize);
    }

    const render = (time: number) => {
      if (document.hidden) {
        animationId = requestAnimationFrame(render);
        return;
      }

      if (time - lastTime >= 75) {
        lastTime = time;
        ctx.fillStyle = 'rgba(8, 8, 8, 0.16)';
        ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
        ctx.font = `${fontSize}px "JetBrains Mono", monospace`;

        for (let i = 0; i < columns; i++) {
          const text = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          const x = i * 22;
          const y = drops[i] * fontSize;

          if (Math.random() > 0.965) {
            ctx.fillStyle = 'rgba(255, 48, 48, 0.35)';
          } else if (Math.random() > 0.85) {
            ctx.fillStyle = 'rgba(182, 255, 0, 0.28)';
          } else {
            ctx.fillStyle = 'rgba(182, 255, 0, 0.1)';
          }

          ctx.fillText(text, x, y);

          if (y > window.innerHeight && Math.random() > 0.975) {
            drops[i] = 0;
          }
          drops[i] += 0.85;
        }
      }

      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-65"
      />
      <div
        aria-hidden="true"
        className="crt-scanlines pointer-events-none fixed inset-0 z-40 opacity-35"
      />
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none fixed inset-0 z-40 opacity-35 mix-blend-overlay"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(0,0,0,0.72)_100%)]"
      />
    </>
  );
}
