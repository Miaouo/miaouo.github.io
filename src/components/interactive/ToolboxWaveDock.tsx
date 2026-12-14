import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useLang } from '../../lib/useLang';

interface ToolItem {
  id: string;
  name: string;
  projects: { slug?: string; href?: string; title: string; titleZh?: string; color: string }[];
  icon: React.ReactNode;
}

const TOOLS: ToolItem[] = [
  {
    id: 'figma',
    name: 'Figma',
    projects: [
      { slug: 'mumate', title: '01 MuMate', color: '#1C7FA8' },
      { slug: 'fitrealm', title: '04 FitRealm', color: '#4F4F71' },
      { slug: 'parkio', title: '06 PARKIO', color: '#047857' },
    ],
    icon: (
      <svg viewBox="0 0 38 57" className="h-12 w-12 sm:h-14 sm:w-14 drop-shadow-sm">
        <path d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5z" fill="#1ABCFE" />
        <path d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 0z" fill="#0ACF83" />
        <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" fill="#FF7262" />
        <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#F24E1E" />
        <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#A259FF" />
      </svg>
    ),
  },
  {
    id: 'photoshop',
    name: 'Adobe Photoshop',
    projects: [
      { slug: 'mumate', title: '01 MuMate', color: '#1C7FA8' },
      { slug: 'balenciaga-cacao', title: '08 Balenciaga Cacao', color: '#0B0B0D' },
    ],
    icon: (
      <svg viewBox="0 0 48 48" className="h-12 w-12 sm:h-14 sm:w-14 drop-shadow-sm">
        <rect x="3" y="3" width="42" height="42" rx="10" fill="#001E36" />
        <text x="12" y="31" fill="#31A8FF" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="20">Ps</text>
      </svg>
    ),
  },
  {
    id: 'vscode',
    name: 'VS Code',
    projects: [
      { slug: 'cleanzone-insight', title: '02 CleanZone', color: '#007ACC' },
      { href: '/', title: 'This Portfolio Site', titleZh: '本作品集网站', color: '#0038FF' },
    ],
    icon: (
      <svg viewBox="0 0 48 48" className="h-12 w-12 sm:h-14 sm:w-14 drop-shadow-sm">
        <path d="M35.2 5.4L19.4 20.1 10.2 13.1 6 15.2v17.6l4.2 2.1 9.2-7 15.8 14.7 6.8-3.2V8.6l-6.8-3.2z" fill="#007ACC" />
        <path d="M35.2 5.4L19.4 20.1 35.2 34.4V5.4z" fill="#1F9CF0" opacity="0.9" />
        <path d="M35.2 14.8L24.5 24l10.7 9.2V14.8z" fill="#FFFFFF" opacity="0.22" />
      </svg>
    ),
  },
  {
    id: 'cursor',
    name: 'Cursor',
    projects: [
      { slug: 'cleanzone-insight', title: '02 CleanZone', color: '#141413' },
      { href: '/', title: 'This Portfolio Site', titleZh: '本作品集网站', color: '#0038FF' },
    ],
    icon: (
      <svg viewBox="0 0 48 48" className="h-12 w-12 sm:h-14 sm:w-14 drop-shadow-sm">
        <rect x="4" y="4" width="40" height="40" rx="11" fill="#141413" />
        <polygon points="24,10 37,17.5 24,25 11,17.5" fill="#FFFFFF" />
        <polygon points="11,17.5 24,25 24,38 11,30.5" fill="#A1A1AA" />
        <polygon points="37,17.5 24,25 24,38 37,30.5" fill="#52525B" />
      </svg>
    ),
  },
  {
    id: 'astro',
    name: 'Astro',
    projects: [{ href: '/', title: 'This Portfolio Site', titleZh: '本作品集网站', color: '#FF5D01' }],
    icon: (
      <svg viewBox="0 0 48 48" className="h-12 w-12 sm:h-14 sm:w-14 drop-shadow-sm">
        <path d="M16.5 5h15l10 30-8.8-3.6L24 12.2 15.3 31.4 6.5 35l10-30z" fill="#141413" />
        <path d="M18.2 34.5c1.5 5.2 5.8 8 5.8 8s4.3-2.8 5.8-8c-2 1.4-3.8 1.8-5.8 1.8s-3.8-.4-5.8-1.8z" fill="#FF5D01" />
      </svg>
    ),
  },
  {
    id: 'blender',
    name: 'Blender',
    projects: [{ slug: 'balenciaga-cacao', title: '08 Balenciaga Cacao', color: '#0B0B0D' }],
    icon: (
      <svg viewBox="0 0 48 48" className="h-12 w-12 sm:h-14 sm:w-14 drop-shadow-sm">
        <circle cx="27" cy="27" r="14" fill="#EA7600" />
        <circle cx="27" cy="27" r="7" fill="#FFFFFF" />
        <circle cx="27" cy="27" r="3.8" fill="#265787" />
        <path d="M7 18h16M10 27h9M13 11l12 9.5" stroke="#EA7600" strokeWidth="4.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'fusion',
    name: 'Fusion 360',
    projects: [{ slug: 'balenciaga-cacao', title: '08 Balenciaga Cacao', color: '#0B0B0D' }],
    icon: (
      <svg viewBox="0 0 48 48" className="h-12 w-12 sm:h-14 sm:w-14 drop-shadow-sm">
        <rect x="4" y="4" width="40" height="40" rx="10" fill="#FF6C00" />
        <path d="M15 13h18v5.5H21.5v5.5H31v5.5h-9.5V37H15V13z" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    id: 'rhino',
    name: 'Rhino 3D',
    projects: [{ slug: 'bus-station', title: '05 Emotional First Aid Kit', color: '#FFB400' }],
    icon: (
      <svg viewBox="0 0 48 48" className="h-12 w-12 sm:h-14 sm:w-14 drop-shadow-sm">
        <polygon points="7,35 14,16 29,11 41,20 36,35" fill="#1E293B" />
        <polygon points="36,20 45,10 42,25" fill="#FFB400" />
        <circle cx="29" cy="21" r="2" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    id: 'unity',
    name: 'Unity VR',
    projects: [{ slug: 'campus-fire-vr', title: '07 EmberEscape VR', color: '#C53D2C' }],
    icon: (
      <svg viewBox="0 0 48 48" className="h-12 w-12 sm:h-14 sm:w-14 drop-shadow-sm">
        <path d="M24 5l16.5 9.5v19L24 43 7.5 33.5v-19L24 5z" fill="#141413" />
        <path d="M24 5v19m0 0l16.5 9.5M24 24L7.5 33.5" stroke="#DF6C4F" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
  },
];

export function ToolboxWaveDock() {
  const lang = useLang();
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const quickScales = useRef<gsap.QuickToFunc[]>([]);
  const quickYs = useRef<gsap.QuickToFunc[]>([]);

  const activeIdx = hoveredIdx !== null ? hoveredIdx : selectedIdx;
  const activeTool = TOOLS[activeIdx];

  useEffect(() => {
    quickScales.current = btnRefs.current.map((el) =>
      el ? gsap.quickTo(el, 'scale', { duration: 0.24, ease: 'power3.out' }) : () => {}
    );
    quickYs.current = btnRefs.current.map((el) =>
      el ? gsap.quickTo(el, 'y', { duration: 0.24, ease: 'power3.out' }) : () => {}
    );
  }, []);

  // Zero-jitter physics: measure against untransformed outer slot, animate ONLY GPU scale & y
  const handlePointerMove = (e: React.PointerEvent) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cx = e.clientX;
    let closestIdx = 0;
    let minDist = Infinity;

    slotRefs.current.forEach((slot, i) => {
      if (!slot) return;
      const r = slot.getBoundingClientRect();
      const center = r.left + r.width / 2;
      const dist = Math.abs(cx - center);
      if (dist < minDist) {
        minDist = dist;
        closestIdx = i;
      }

      const maxRange = 120;
      const factor = Math.max(0, 1 - dist / maxRange);
      const bell = Math.sin((factor * Math.PI) / 2);
      const scale = 1 + bell * 0.48;
      const y = -bell * 14;

      quickScales.current[i]?.(scale);
      quickYs.current[i]?.(y);
    });

    setHoveredIdx(closestIdx);
  };

  const handlePointerLeave = () => {
    setHoveredIdx(null);
    quickScales.current.forEach((fn) => fn(1));
    quickYs.current.forEach((fn) => fn(0));
  };

  return (
    <div className="rounded-3xl border border-[#E4E0D8] bg-white p-6 sm:p-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E6C65]">
          {lang === 'zh' ? '交互工具箱 · 滑动波浪放大查看对应作品' : 'TOOLBOX DOCK · WAVE HOVER TO TRACE USED WORKS'}
        </p>
        <span className="rounded-full bg-[#141413] px-3.5 py-1 font-mono text-xs font-semibold text-white">
          {activeTool.name}
        </span>
      </div>

      {/* Zero-Reflow Fixed-Slot Borderless Wave Dock */}
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="mx-auto flex w-full max-w-4xl flex-wrap items-end justify-center gap-7 px-4 py-6 sm:flex-nowrap sm:gap-10 sm:px-6"
      >
        {TOOLS.map((tool, i) => {
          const isCurrent = activeIdx === i;
          return (
            <div
              key={tool.id}
              ref={(el) => {
                slotRefs.current[i] = el;
              }}
              className="relative flex items-center justify-center"
            >
              <button
                ref={(el) => {
                  btnRefs.current[i] = el;
                }}
                type="button"
                onClick={() => setSelectedIdx(i)}
                aria-label={tool.name}
                title={tool.name}
                className={`relative origin-bottom cursor-pointer bg-transparent p-1 transition-opacity ${
                  hoveredIdx !== null && !isCurrent ? 'opacity-80' : 'opacity-100'
                }`}
                style={{ willChange: 'transform', zIndex: isCurrent ? 20 : 1 }}
              >
                {tool.icon}
              </button>
            </div>
          );
        })}
      </div>

      {/* Linked Projects */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-2 border-t border-[#E4E0D8] pt-5">
        <span className="font-mono text-[11px] text-[#6E6C65]">
          {lang === 'zh' ? `${activeTool.name} 应用于：` : `${activeTool.name} used in:`}
        </span>
        {activeTool.projects.map((p) => {
          const dest = p.href || `/projects/${p.slug}`;
          const label = lang === 'zh' && p.titleZh ? p.titleZh : p.title;
          return (
            <a
              key={dest + p.title}
              href={dest}
              {...(p.slug ? { 'data-project-link': p.slug } : {})}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E0D8] bg-[#F7F6F2] px-3.5 py-1 font-mono text-xs font-medium text-[#141413] transition-colors hover:border-[#141413]"
            >
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: p.color }} />
              <span>{label} →</span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
