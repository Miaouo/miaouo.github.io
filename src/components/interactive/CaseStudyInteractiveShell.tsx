import React, { useEffect, useState } from 'react';
import { useLang } from '../../lib/useLang';

interface RailProps {
  slug: string;
  primaryColor: string;
  primaryInk: string;
  borderColor: string;
  surfaceColor: string;
  mutedColor: string;
  inkColor: string;
}

function MuMateDoubleRibbonSvg() {
  return (
    <svg viewBox="0 0 120 76" fill="none" className="h-14 w-20" aria-label="MuMate Monogram">
      {/* Left Ribbon */}
      <path
        d="M14 62V14L60 40L106 14V62L92 70V34L60 52L28 34V70L14 62Z"
        stroke="#3CA6B8"
        strokeWidth="3.2"
        strokeLinejoin="round"
        fill="#EAF6FE"
      />
      {/* Interlocking Isometric Cross */}
      <path
        d="M28 22L60 40L92 22M28 56L48 44M92 56L72 44"
        stroke="#1C7FA8"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CaseStudyRail({
  slug,
  primaryColor,
  primaryInk,
  borderColor,
  surfaceColor,
  mutedColor,
}: RailProps) {
  const lang = useLang();
  const [rotY, setRotY] = useState(0);
  const [activeSec, setActiveSec] = useState<'stage' | 'context' | 'process'>('stage');

  useEffect(() => {
    const onScroll = () => {
      // Upright Y-axis rotation on scroll ONLY (never sideways flip!)
      setRotY((window.scrollY * 0.2) % 360);

      const sec2 = document.getElementById('sec-context');
      const sec3 = document.getElementById('sec-process');
      const threshold = window.innerHeight * 0.42;
      if (sec3 && sec3.getBoundingClientRect().top <= threshold) {
        setActiveSec('process');
      } else if (sec2 && sec2.getBoundingClientRect().top <= threshold) {
        setActiveSec('context');
      } else {
        setActiveSec('stage');
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems: { id: 'stage' | 'context' | 'process'; href: string; num: string; en: string; zh: string }[] = [
    { id: 'stage', href: '#sec-stage', num: '01', en: 'Interactive Stage', zh: '交互舞台' },
    { id: 'context', href: '#sec-context', num: '02', en: 'Context & Logic', zh: '背景与逻辑' },
    { id: 'process', href: '#sec-process', num: '03', en: 'Process Archive', zh: '迭代档案' },
  ];

  return (
    <aside className="hidden lg:block lg:sticky lg:top-32 space-y-6">
      {/* Upright Vector MuMate Double-Ribbon Monogram (Y-axis tilt on scroll) */}
      <div
        className="flex flex-col items-center justify-center rounded-2xl border p-5"
        style={{ borderColor, backgroundColor: surfaceColor }}
      >
        <div
          style={{
            transform: `perspective(420px) rotateY(${rotY}deg)`,
            transition: 'transform 60ms linear',
          }}
        >
          <MuMateDoubleRibbonSvg />
        </div>
        <span className="mt-2 font-mono text-[9px] uppercase tracking-[0.2em]" style={{ color: mutedColor }}>
          MUMATE · 2025
        </span>
      </div>

      {/* Live Scroll-Spy TOC */}
      <nav aria-label="Case study sections" className="divide-y border-y" style={{ borderColor }}>
        {navItems.map((item) => {
          const active = activeSec === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              className="flex items-center justify-between py-3 font-mono text-[11px] transition-opacity"
              style={{
                color: active ? primaryColor : mutedColor,
                fontWeight: active ? 700 : 400,
              }}
            >
              <span>
                {item.num} · {lang === 'zh' ? item.zh : item.en}
              </span>
              <span
                className="h-1.5 w-1.5 rounded-full transition-opacity"
                style={{ backgroundColor: primaryColor, opacity: active ? 1 : 0 }}
              />
            </a>
          );
        })}
      </nav>

      {/* Single-Word Process Button */}
      <div>
        <a
          href={`/projects/${slug}/process`}
          className="flex w-full items-center justify-center rounded-full px-4 py-2 font-mono text-xs font-semibold transition-transform hover:-translate-y-0.5"
          style={{ backgroundColor: primaryColor, color: primaryInk }}
        >
          {lang === 'zh' ? '迭代' : 'Process'}
        </a>
      </div>
    </aside>
  );
}

export function CacaoDiamondMark() {
  const [rotY, setRotY] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const onScroll = () => setRotY((window.scrollY * 0.2) % 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className="h-11 w-11 text-[#3D2314]"
      style={{ transform: `perspective(360px) rotateY(${rotY}deg)` }}
    >
      <polygon points="32,4 58,24 32,60 6,24" stroke="currentColor" strokeWidth="1.5" />
      <polyline points="6,24 32,32 58,24" stroke="currentColor" strokeWidth="1.2" />
      <line x1="32" y1="4" x2="32" y2="60" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}
