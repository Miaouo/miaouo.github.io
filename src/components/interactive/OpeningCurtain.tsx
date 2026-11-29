import { useEffect, useState } from 'react';
import LightTunnel from './LightTunnel';

export function OpeningCurtain() {
  const [phase, setPhase] = useState<'idle' | 'playing' | 'fading' | 'done'>('idle');
  const [barFull, setBarFull] = useState(false);

  useEffect(() => {
    try {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const seen = sessionStorage.getItem('mia_opening_seen') === '1';
      if (reduced || seen) {
        setPhase('done');
        return;
      }
      sessionStorage.setItem('mia_opening_seen', '1');
    } catch {
      // Fallback if sessionStorage blocked
    }

    setPhase('playing');
    const barRaf = requestAnimationFrame(() => setBarFull(true));
    const fadeTimer = setTimeout(() => setPhase('fading'), 2850);
    const doneTimer = setTimeout(() => setPhase('done'), 3600);
    return () => {
      cancelAnimationFrame(barRaf);
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'idle' || phase === 'done') return null;

  return (
    <div
      onClick={() => setPhase('fading')}
      role="presentation"
      className={`fixed inset-0 z-[70] flex cursor-pointer items-center justify-center bg-[#F6F9FC] transition-opacity duration-700 ${
        phase === 'fading' ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="absolute inset-0">
        <LightTunnel
          lightMode={true}
          cableColor="#1D4ED8"
          pulseColor="#0284C7"
          tunnelColor="#F6F9FC"
          tunnelOpacity={0.95}
          speed={1.65}
          cableCount={18}
          glow={0.95}
          intro={true}
        />
      </div>

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <span className="rounded-full border border-[#BFD4F2] bg-white/85 px-4 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1D4ED8] backdrop-blur-sm">
          PORTFOLIO · 25 / 26
        </span>
        <p className="mt-4 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-5xl">
          Mengjiao (Mia) Wang
        </p>
        <div
          aria-hidden="true"
          className="mt-5 h-[3px] w-40 overflow-hidden rounded-full bg-[#DCE5F0]"
        >
          <div
            className="h-full rounded-full bg-[#1D4ED8] transition-[width] ease-out"
            style={{
              width: barFull ? '100%' : '0%',
              transitionDuration: '2850ms',
            }}
          />
        </div>
        <p className="mt-3 font-mono text-xs text-[#64748B]">
          Click anywhere to enter ↗ · 点击任意处直接进入
        </p>
      </div>
    </div>
  );
}
