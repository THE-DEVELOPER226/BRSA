import React, { useEffect, useState } from 'react';

export default function GrowthLine() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight);
      setProgress(Math.min(1, Math.max(0, scrolled)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      aria-hidden
      className="fixed left-0 top-0 w-0.5 z-50 pointer-events-none hidden md:block"
      style={{ height: '100vh' }}
    >
      <div className="relative w-full h-full bg-border">
        <div
          className="absolute top-0 left-0 w-full bg-forest origin-top transition-[height] duration-150"
          style={{ height: `${progress * 100}%` }}
        />
      </div>
    </div>
  );
}