import React, { useEffect, useState, useCallback } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  type: 'bubble' | 'star';
  size: number;
  color: string;
}

const COLORS = [
  '#60A5FA', // blue-400
  '#F472B6', // pink-400
  '#34D399', // emerald-400
  '#FBBF24', // amber-400
  '#A78BFA', // violet-400
  '#F87171', // red-400
];

const ClickEffect: React.FC = () => {
  const [particles, setParticles] = useState<Particle[]>([]);

  const addParticle = useCallback((x: number, y: number) => {
    const id = Date.now();
    const type = Math.random() > 0.5 ? 'bubble' : 'star';
    const size = Math.random() * 20 + 10;
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];

    const newParticle: Particle = { id, x, y, type, size, color };

    setParticles((prev) => [...prev, newParticle]);

    // Remove particle after animation ends
    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => p.id !== id));
    }, 1000);
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      // Create multiple particles on each click for a "burst" effect
      for (let i = 0; i < 5; i++) {
        const offsetX = (Math.random() - 0.5) * 40;
        const offsetY = (Math.random() - 0.5) * 40;
        addParticle(e.clientX + offsetX, e.clientY + offsetY);
      }
    };

    window.addEventListener('mousedown', handleClick);
    return () => window.removeEventListener('mousedown', handleClick);
  }, [addParticle]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className={`particle ${p.type}`}
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            backgroundColor: p.type === 'bubble' ? 'transparent' : 'transparent',
            borderColor: p.color,
            color: p.color,
            '--particle-color': p.color,
          } as React.CSSProperties}
        >
          {p.type === 'star' && (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          )}
          {p.type === 'bubble' && (
            <div className="w-full h-full rounded-full border-2 border-current opacity-70 shadow-[0_0_10px_currentColor]" />
          )}
        </div>
      ))}
    </div>
  );
};

export default ClickEffect;
