'use client';

import { useEffect, useRef, useState } from 'react';

export default function CursorAmbience() {
  const glowRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [isLightBg, setIsLightBg] = useState(false);

  useEffect(() => {
    // Skip on coarse/touch pointers
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let rafId = 0;
    let targetX = -200;
    let targetY = -200;
    let currentX = -200;
    let currentY = -200;

    const animate = () => {
      currentX += (targetX - currentX) * 0.28;
      currentY += (targetY - currentY) * 0.28;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${currentX - 48}px, ${currentY - 48}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    const handlePointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);

      const el = e.target as HTMLElement | null;
      const themed = el?.closest?.('[data-cursor-theme]');
      const theme = themed?.getAttribute('data-cursor-theme');
      setIsLightBg(theme === 'light');
    };

    const handleMouseLeave = () => setVisible(false);

    rafId = requestAnimationFrame(animate);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-[9999] w-24 h-24 rounded-full transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
      style={{
        background: isLightBg
          ? 'radial-gradient(circle, rgba(5, 48, 103, 0.42) 0%, rgba(14, 72, 139, 0.22) 45%, rgba(5, 48, 103, 0) 75%)'
          : 'radial-gradient(circle, rgba(238, 250, 255, 0.42) 0%, rgba(235, 245, 248, 0.20) 45%, rgba(238, 250, 255, 0) 75%)',
        filter: 'blur(4px)',
        transition: 'background 220ms ease, opacity 200ms ease',
      }}
    />
  );
}
