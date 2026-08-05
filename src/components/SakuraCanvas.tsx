import React, { useEffect, useRef } from 'react';

interface Petal {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  angle: number;
  angleSpeed: number;
  opacity: number;
  color: string;
  flipSpeed: number;
  flip: number;
}

export const SakuraCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const colors = [
      'rgba(244, 114, 182, ', // pink-400
      'rgba(251, 207, 232, ', // pink-200
      'rgba(249, 168, 212, ', // pink-300
      'rgba(253, 164, 175, '  // rose-300
    ];

    const petalCount = Math.min(45, Math.floor(width / 35));
    const petals: Petal[] = [];

    for (let i = 0; i < petalCount; i++) {
      petals.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 8 + 7,
        speedY: Math.random() * 0.9 + 0.6,
        speedX: Math.random() * 0.8 - 0.2,
        angle: Math.random() * Math.PI * 2,
        angleSpeed: (Math.random() - 0.5) * 0.02,
        opacity: Math.random() * 0.45 + 0.35,
        color: colors[Math.floor(Math.random() * colors.length)],
        flipSpeed: Math.random() * 0.03 + 0.01,
        flip: Math.random() * Math.PI
      });
    }

    const drawPetal = (p: Petal) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.scale(1, Math.sin(p.flip));

      ctx.beginPath();
      // Draw organic sakura petal shape
      ctx.moveTo(0, -p.size);
      ctx.bezierCurveTo(p.size * 0.8, -p.size * 0.7, p.size * 0.9, p.size * 0.4, 0, p.size);
      ctx.bezierCurveTo(-p.size * 0.9, p.size * 0.4, -p.size * 0.8, -p.size * 0.7, 0, -p.size);

      ctx.fillStyle = `${p.color}${p.opacity})`;
      ctx.fill();

      // Subtle petal central vein / highlight
      ctx.beginPath();
      ctx.moveTo(0, -p.size * 0.5);
      ctx.lineTo(0, p.size * 0.7);
      ctx.strokeStyle = `rgba(255, 255, 255, ${p.opacity * 0.6})`;
      ctx.lineWidth = 0.8;
      ctx.stroke();

      ctx.restore();
    };

    let wind = 0;
    let windTarget = 0.5;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth gentle wind fluctuation
      wind += (windTarget - wind) * 0.01;
      if (Math.random() < 0.01) {
        windTarget = (Math.random() - 0.3) * 1.5;
      }

      petals.forEach(p => {
        p.y += p.speedY;
        p.x += p.speedX + wind;
        p.angle += p.angleSpeed;
        p.flip += p.flipSpeed;

        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        if (p.x > width + 20) {
          p.x = -20;
        } else if (p.x < -20) {
          p.x = width + 20;
        }

        drawPetal(p);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10 opacity-70"
      aria-hidden="true"
    />
  );
};
