import { useRef, useState, type PointerEvent } from 'react';

interface CaseStudyHeroCardProps {
  heroImage: string;
  heroAlt: string;
  isPortrait: boolean;
}

export function CaseStudyHeroCard({ heroImage, heroAlt, isPortrait }: CaseStudyHeroCardProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, active: false });

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect || !rect.width || !rect.height) return;
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    const ry = ((px - 50) / 50) * (isPortrait ? 5.5 : 4);
    const rx = -((py - 50) / 50) * (isPortrait ? 5.5 : 4);
    setTilt({ rx, ry, mx: px, my: py, active: true });
  };

  const onLeave = () => {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50, active: false });
  };

  return (
    <div
      data-zoom
      data-caption={heroAlt}
      className="mx-auto w-fit max-w-full cursor-zoom-in"
      style={{ perspective: '1000px' }}
    >
      <div
        ref={frameRef}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className="relative w-fit max-w-full overflow-hidden rounded-2xl border border-[#DCE5F0] bg-white p-2 shadow-xl shadow-slate-900/10 sm:p-2.5"
        style={{
          transform: tilt.active
            ? `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) scale(1.015)`
            : 'rotateX(0deg) rotateY(0deg) scale(1)',
          transition: tilt.active
            ? 'transform 120ms ease-out'
            : 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)',
          transformStyle: 'preserve-3d',
        }}
      >
        <img
          src={heroImage}
          alt={heroAlt}
          draggable={false}
          className={
            isPortrait
              ? 'block max-h-[460px] w-auto max-w-full rounded-xl object-contain sm:max-h-[540px]'
              : 'block max-h-[460px] w-auto max-w-full rounded-xl object-contain sm:max-h-[500px]'
          }
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${tilt.mx}% ${tilt.my}%, rgba(255,255,255,0.28), transparent 60%)`,
          }}
        />
      </div>
    </div>
  );
}
