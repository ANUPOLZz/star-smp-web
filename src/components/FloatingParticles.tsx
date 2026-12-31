import type { CSSProperties } from 'react';

interface ParticleSpec {
  left: string;
  top: string;
  size: number;
  color: string;
  glow: string;
  duration: string;
  delay: string;
  driftX: string;
}

const PARTICLES: ParticleSpec[] = [
  { left: '8%', top: '26%', size: 4, color: '#FFD43B', glow: 'rgba(245,183,0,0.75)', duration: '7.5s', delay: '0s', driftX: '14px' },
  { left: '19%', top: '72%', size: 3, color: '#C084FC', glow: 'rgba(168,85,247,0.8)', duration: '8.2s', delay: '-2.1s', driftX: '-12px' },
  { left: '34%', top: '20%', size: 3, color: '#F5B700', glow: 'rgba(245,183,0,0.7)', duration: '9.1s', delay: '-4.2s', driftX: '10px' },
  { left: '46%', top: '62%', size: 5, color: '#A855F7', glow: 'rgba(168,85,247,0.75)', duration: '6.8s', delay: '-1.4s', driftX: '-16px' },
  { left: '58%', top: '24%', size: 4, color: '#FFD43B', glow: 'rgba(255,212,59,0.8)', duration: '8.6s', delay: '-3.5s', driftX: '18px' },
  { left: '72%', top: '78%', size: 4, color: '#A855F7', glow: 'rgba(168,85,247,0.75)', duration: '7.9s', delay: '-0.8s', driftX: '-14px' },
  { left: '84%', top: '34%', size: 3, color: '#FFD43B', glow: 'rgba(245,183,0,0.75)', duration: '6.4s', delay: '-2.7s', driftX: '12px' },
  { left: '92%', top: '66%', size: 5, color: '#C084FC', glow: 'rgba(192,132,252,0.75)', duration: '9.4s', delay: '-5.0s', driftX: '-10px' },
  { left: '64%', top: '52%', size: 3, color: '#FDE047', glow: 'rgba(253,224,71,0.75)', duration: '7.2s', delay: '-1.9s', driftX: '15px' },
  { left: '26%', top: '48%', size: 4, color: '#A855F7', glow: 'rgba(168,85,247,0.75)', duration: '8.8s', delay: '-4.6s', driftX: '-8px' },
];

export function FloatingParticles() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {PARTICLES.map((p, idx) => {
        const style = {
          left: p.left,
          top: p.top,
          width: `${p.size}px`,
          height: `${p.size}px`,
          backgroundColor: p.color,
          boxShadow: `0 0 ${p.size * 3}px ${p.glow}`,
          '--duration': p.duration,
          '--delay': p.delay,
          '--drift-x': p.driftX,
        } as CSSProperties;

        return (
          <span
            key={idx}
            style={style}
            className={`floating-particle absolute ${idx % 3 === 0 ? 'rotate-45 rounded-[1px]' : 'rounded-full'}`}
          />
        );
      })}
    </div>
  );
}
