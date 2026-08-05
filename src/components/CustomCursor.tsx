import React, { useEffect, useState } from 'react';

interface TrailPoint {
  x: number;
  y: number;
  id: number;
  size: number;
  rotation: number;
}

export const CustomCursor: React.FC = () => {
  const [trail, setTrail] = useState<TrailPoint[]>([]);
  const [isPointer, setIsPointer] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Only enable trailing petals on devices with mouse pointer
    if (typeof window === 'undefined' || window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    let nextId = 0;
    let lastTime = 0;

    const handleMouseMove = (e: MouseEvent) => {
      setVisible(true);
      const now = Date.now();
      
      // Check if hovering over clickable element
      const target = e.target as HTMLElement | null;
      if (target) {
        const isClickable = !!target.closest('button, a, input, select, textarea, [role="button"], .clickable');
        setIsPointer(isClickable);
      }

      // Add trail point throttled
      if (now - lastTime > 45) {
        lastTime = now;
        setTrail(prev => [
          ...prev.slice(-10),
          {
            x: e.clientX,
            y: e.clientY,
            id: nextId++,
            size: Math.random() * 6 + 6,
            rotation: Math.random() * 360
          }
        ]);
      }
    };

    const handleMouseLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    const interval = setInterval(() => {
      setTrail(prev => (prev.length > 0 ? prev.slice(1) : prev));
    }, 60);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      clearInterval(interval);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      {trail.map((p, idx) => {
        const opacity = (idx + 1) / trail.length * 0.45;
        return (
          <div
            key={p.id}
            className="absolute -translate-x-1/2 -translate-y-1/2 transition-transform duration-300"
            style={{
              left: `${p.x}px`,
              top: `${p.y}px`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              transform: `rotate(${p.rotation}deg) scale(${opacity})`,
              opacity
            }}
          >
            <svg viewBox="0 0 20 20" fill="none" className="w-full h-full">
              <path
                d="M10 2 C13 5 17 8 17 12 C17 16 13 18 10 19 C7 18 3 16 3 12 C3 8 7 5 10 2 Z"
                fill="#F472B6"
              />
            </svg>
          </div>
        );
      })}
    </div>
  );
};
