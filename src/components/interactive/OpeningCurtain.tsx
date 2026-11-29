import { useEffect, useState } from 'react';
import LightTunnel from './LightTunnel';

export function OpeningCurtain() {
  const [phase, setPhase] = useState<'idle' | 'playing' | 'fading' | 'done'>('idle');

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
    const fadeTimer = setTimeout(() => setPhase('fading'), 1250);
    const doneTimer = setTimeout(() => setPhase('done'), 1850);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'idle' || phase === 'done') return null;

  return (
    <div
      onClick={() => setPhase('fading')}
      role="presentation"
      className={`fixed inset-0 z-[70] flex cursor-pointer items-center justify-center bg-[#F6F9FC] transition-opacity duration-500 ${
        phase === 'fading' ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="absolute inset-0">
        <LightTunnel
          lightMode={true}
          cableColor="#1D4ED8"
          pulseColor="#0284C7"
          tunnelColor="#F6F9FC"
          tunnelOpacity={0.96}
          speed={1.4}
          cableCount={14}
          glow={0.85}
          intro={true}
        />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center">
        <span className="rounded-full border border-[#BFD4F2] bg-white/85 px-4 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1D4ED8] backdrop-blur-sm">
          PORTFOLIO · 25 / 26
        </span>
        <p className="mt-4 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-5xl">
          Mengjiao (Mia) Wang
        </p>
        <p className="mt-2 font-mono text-xs text-[#64748B]">
          Click anywhere to enter · 点击进入
        </p>
      </div>
    </div>
  );
}
