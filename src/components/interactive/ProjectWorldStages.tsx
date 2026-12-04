import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLang } from '../../lib/useLang';
import { ProjectCarousel } from './ProjectCarousel';

gsap.registerPlugin(ScrollTrigger);

/* -------------------------------------------------------------------------- */
/* 01. MuMate — Interactive 4-Module Calm-Finance Stage + nuvo Parallax       */
/* -------------------------------------------------------------------------- */
const MUMATE_MODULES = [
  {
    id: 'home',
    tabEn: '01 · Home Budget',
    tabZh: '01 · 首页预算',
    titleEn: 'Calm Daily Safe-to-Spend',
    titleZh: '温和透明的每日可支配余额',
    descEn: 'Replaces anxiety-inducing red overdraft alerts with calm child-expense categories and clear weekly breathing room.',
    descZh: '用子女开销分类与温和的周度余量替代刺眼的红色超支弹窗，让单亲妈妈一眼看清本周可用金额。',
    img: '/images/projects/mumate/screen-home.webp',
    kpi1Label: 'Left to Spend',
    kpi1Val: '$160.50',
    kpi2Label: 'Weekly Rhythm',
    kpi2Val: 'On Track',
    pill: 'Zero Red Overdraft Alerts',
  },
  {
    id: 'privacy',
    tabEn: '02 · Privacy First',
    tabZh: '02 · 前置隐私',
    titleEn: 'Plain-Language Bank Consent',
    titleZh: '上传流水前先用大白话讲清隐私',
    descEn: 'Before any statement upload, MuMate explains local encryption boundaries in everyday language rather than legal jargon.',
    descZh: '在任何银行流水上传步骤前，先用平实语言说明本地加密与只读边界，消除信息安全顾虑。',
    img: '/images/projects/mumate/screen-why-bank-statement.webp',
    kpi1Label: 'Encryption',
    kpi1Val: 'Local-Only',
    kpi2Label: 'Trust Score',
    kpi2Val: '94% Clear',
    pill: 'No Cloud Resale · Read-Only',
  },
  {
    id: 'analysis',
    tabEn: '03 · Gentle Reflection',
    tabZh: '03 · 温和复盘',
    titleEn: 'Calm Monthly Spending Reflection',
    titleZh: '温和的月度开销复盘与提醒',
    descEn: 'Instead of harsh red warnings, MuMate frames category overspending with gentle weekly cooking & habit nudges.',
    descZh: '用温和的分类复盘卡片替代焦虑弹窗，给出切实可行的日常调整建议。',
    img: '/images/projects/mumate/screen-report.webp',
    kpi1Label: 'Usability',
    kpi1Val: 'SUS 82.5',
    kpi2Label: 'Hierarchy',
    kpi2Val: '3-Step Flow',
    pill: 'Validated via Think-Aloud',
  },
  {
    id: 'goals',
    tabEn: '04 · Child Goals',
    tabZh: '04 · 孩子档案',
    titleEn: 'Dedicated Child Expense & Tuition Profile',
    titleZh: '子女专属开销与学费储蓄档案',
    descEn: 'Dedicated child profiles help mothers track childcare, tuition, and family savings separately from daily bills.',
    descZh: '将孩子照护、学费与家庭储蓄从日常账单中独立出来，建立清晰可预测的安全感。',
    img: '/images/projects/mumate/screen-child-profile.webp',
    kpi1Label: 'Tuition Goal',
    kpi1Val: '80% Funded',
    kpi2Label: 'Exhibited',
    kpi2Val: 'Grad Show ’25',
    pill: 'Carriageworks Finalist',
  },
];

export function MuMateStage({ figmaUrl }: { figmaUrl?: string }) {
  const lang = useLang();
  const [modIdx, setModIdx] = useState(0);
  const [loadEmbed, setLoadEmbed] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const nuvoRef = useRef<HTMLDivElement | null>(null);

  const cur = MUMATE_MODULES[modIdx];
  const embedUrl = figmaUrl
    ? `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(figmaUrl)}`
    : '';

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointer({ x: nx, y: ny });
  };

  return (
    <div className="space-y-0">
      {/* nuvo Floating Parallax + 4-Module Interactive Switcher */}
      <div
        ref={nuvoRef}
        onPointerMove={onPointerMove}
        onPointerLeave={() => setPointer({ x: 0, y: 0 })}
        className="relative overflow-hidden rounded-t-3xl border border-b-0 border-[#D6ECFA] bg-gradient-to-br from-[#EAF6FE] via-[#F9FCFF] to-[#FEF9D7]/70 p-6 pb-14 sm:p-10 sm:pb-16"
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#1C7FA8]">
              {lang === 'zh' ? '交互模块切换台 · FIGMA' : 'INTERACTIVE 4-MODULE APP STAGE'}
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#111111]">
              {lang === 'zh' ? cur.titleZh : cur.titleEn}
            </h2>
          </div>
          {figmaUrl && (
            <a
              href={figmaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#1C7FA8] px-4 py-2 font-mono text-xs font-semibold text-white hover:opacity-90"
            >
              {lang === 'zh' ? '新窗口全屏体验 ↗' : 'Open Fullscreen Figma ↗'}
            </a>
          )}
        </div>

        {/* 4-Module Switcher Pills */}
        <div className="mb-7 flex flex-wrap gap-2" role="tablist" aria-label="MuMate Modules">
          {MUMATE_MODULES.map((m, idx) => {
            const active = idx === modIdx;
            return (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setModIdx(idx)}
                className={`rounded-full border px-4 py-1.5 font-mono text-xs font-semibold transition-all ${
                  active
                    ? 'border-[#111111] bg-[#111111] text-white shadow-sm'
                    : 'border-[#BFE3F7] bg-white/90 text-[#1C7FA8] hover:border-[#1C7FA8]'
                }`}
              >
                {lang === 'zh' ? m.tabZh : m.tabEn}
              </button>
            );
          })}
        </div>

        <div className="relative mx-auto grid max-w-4xl items-center gap-8 md:grid-cols-[1.05fr_0.95fr]">
          {/* Animated Screen Preview + Floating Glass KPI Cards */}
          <div className="relative flex min-h-[340px] items-center justify-center py-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={cur.id}
                initial={{ opacity: 0, y: 12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.96 }}
                transition={{ duration: 0.28 }}
                className="flex w-full items-center justify-center"
              >
                <div className="max-h-[410px] w-[225px] overflow-y-auto rounded-[28px] border-[3px] border-[#111111]/15 bg-white shadow-xl">
                  <img
                    src={cur.img}
                    alt={cur.titleEn}
                    data-zoom
                    className="w-full object-cover object-top"
                  />
                </div>
              </motion.div>
            </AnimatePresence>

            {/* 3 Floating Glass KPI Cards */}
            <div
              className="pointer-events-none absolute top-2 left-0 rounded-2xl border border-white/80 bg-white/90 px-3.5 py-2.5 shadow-lg backdrop-blur-md transition-transform duration-300"
              style={{ transform: `translate3d(${pointer.x * -10}px, ${pointer.y * -8}px, 0)` }}
            >
              <p className="font-mono text-[9px] uppercase tracking-wider text-[#1C7FA8]">{cur.kpi1Label}</p>
              <p className="font-display text-lg font-bold text-[#111111]">{cur.kpi1Val}</p>
            </div>

            <div
              className="pointer-events-none absolute right-0 top-12 rounded-2xl border border-white/80 bg-[#FEF9D7]/95 px-3.5 py-2.5 shadow-lg backdrop-blur-md transition-transform duration-300"
              style={{ transform: `translate3d(${pointer.x * 12}px, ${pointer.y * -6}px, 0)` }}
            >
              <p className="font-mono text-[9px] uppercase tracking-wider text-[#854D0E]">{cur.kpi2Label}</p>
              <p className="font-display text-lg font-bold text-[#111111]">{cur.kpi2Val}</p>
            </div>

            <div
              className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 rounded-full border border-[#8FD0F4] bg-[#111111]/90 px-4 py-1.5 text-white shadow-xl backdrop-blur-md transition-transform duration-300"
              style={{ transform: `translate3d(${pointer.x * 7}px, ${pointer.y * 9}px, 0)` }}
            >
              <span className="font-mono text-[10px]">{cur.pill}</span>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-sm leading-relaxed text-[#334155]">
              {lang === 'zh' ? cur.descZh : cur.descEn}
            </p>
            {figmaUrl && !loadEmbed && (
              <button
                type="button"
                onClick={() => setLoadEmbed(true)}
                className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 font-mono text-xs font-semibold text-white transition-transform hover:-translate-y-0.5"
              >
                ▶ {lang === 'zh' ? '在此加载可交互 Figma 原型' : 'Load Interactive Figma Embed'}
              </button>
            )}
          </div>
        </div>

        {/* SeamTransitions Curved Wave Bottom */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 54"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-8 w-full text-white sm:h-11"
        >
          <path d="M0,48 C320,4 880,4 1200,48 L1200,54 L0,54 Z" fill="currentColor" />
        </svg>
      </div>

      {/* Interactive Embed + Carriageworks Spread */}
      <div className="space-y-6 rounded-b-3xl border border-t-0 border-[#D6ECFA] bg-white p-6 sm:p-8">
        {loadEmbed && (
          <div className="overflow-hidden rounded-2xl border border-[#D6ECFA] bg-[#F8FCFF]">
            <iframe
              src={embedUrl}
              title="MuMate Interactive Figma Prototype"
              className="h-[540px] w-full border-0"
              allowFullScreen
              sandbox="allow-scripts allow-same-origin allow-popups"
            />
          </div>
        )}

        <div className="grid gap-5 md:grid-cols-2">
          <figure data-zoom data-caption-en="MuMate printed spread in ADP Grad Show 2025 book" data-caption-zh="2025 ADP 毕业展印刷画册实拍" className="overflow-hidden rounded-2xl border border-[#D6ECFA] bg-[#F8FCFF] p-3">
            <div className="aspect-[4/3] overflow-hidden rounded-xl">
              <img src="/images/projects/mumate/gradshow-book.webp" alt="ADP Grad Show Book" className="h-full w-full object-cover" />
            </div>
            <figcaption className="mt-2.5 px-1 font-mono text-xs text-[#52606D]">
              {lang === 'zh' ? '2025 ADP 毕业展印刷画册收录' : 'Featured in 2025 ADP Grad Show Catalogue'}
            </figcaption>
          </figure>
          <figure data-zoom data-caption-en="Carriageworks exhibition booth" data-caption-zh="Carriageworks 实体展位" className="overflow-hidden rounded-2xl border border-[#D6ECFA] bg-[#F8FCFF] p-3">
            <div className="aspect-[4/3] overflow-hidden rounded-xl">
              <img src="/images/projects/mumate/gradshow-booth.webp" alt="Carriageworks Booth" className="h-full w-full object-cover" />
            </div>
            <figcaption className="mt-2.5 px-1 font-mono text-xs text-[#52606D]">
              {lang === 'zh' ? 'Carriageworks 毕业展实体展位' : 'Carriageworks Live Exhibition Booth'}
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 02. CleanZone — Color-Coded 4-Zone Sensor Blueprint + Connected Lines      */
/* -------------------------------------------------------------------------- */
const CLEANZONE_ZONES = [
  {
    id: 'z1',
    name: 'Research Lab',
    co2: 424,
    pct: 42,
    spl: '44 dB',
    lux: '0 lux',
    ruleEn: 'Morning Hours · Ideal for cleaning',
    ruleZh: '晨间低噪 · 适宜清洁',
    color: '#10B981',
    softFill: 'rgba(16, 185, 129, 0.14)',
    badgeBg: '#ECFDF5',
    bx: 0.021,
    bw: 0.222,
  },
  {
    id: 'z2',
    name: 'Innovation Center',
    co2: 484,
    pct: 54,
    spl: '42 dB',
    lux: '0 lux',
    ruleEn: 'Morning Hours · Ideal for cleaning',
    ruleZh: '晨间低噪 · 适宜清洁',
    color: '#4F46E5',
    softFill: 'rgba(79, 70, 229, 0.14)',
    badgeBg: '#EEF2FF',
    bx: 0.262,
    bw: 0.224,
  },
  {
    id: 'z3',
    name: 'Training Hub',
    co2: 446,
    pct: 46,
    spl: '42 dB',
    lux: '0 lux',
    ruleEn: 'Morning Hours · Ideal for cleaning',
    ruleZh: '晨间低噪 · 适宜清洁',
    color: '#0284C7',
    softFill: 'rgba(2, 132, 199, 0.14)',
    badgeBg: '#F0F9FF',
    bx: 0.503,
    bw: 0.224,
  },
  {
    id: 'z4',
    name: 'Collaboration Space',
    co2: 440,
    pct: 45,
    spl: '42 dB',
    lux: '0 lux',
    ruleEn: 'Morning Hours · Ideal for cleaning',
    ruleZh: '晨间低噪 · 适宜清洁',
    color: '#7C3AED',
    softFill: 'rgba(124, 58, 237, 0.14)',
    badgeBg: '#F5F3FF',
    bx: 0.744,
    bw: 0.224,
  },
];

interface ZoneConnectorGeom {
  id: string;
  rx: number;
  ry: number;
  rw: number;
  rh: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  svgW: number;
  svgH: number;
}

export function CleanZoneStage() {
  const lang = useLang();
  const [hovered, setHovered] = useState<string | null>('z1');
  const gridRef = useRef<HTMLDivElement | null>(null);
  const diagramWrapRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [connectors, setConnectors] = useState<ZoneConnectorGeom[]>([]);

  const measureConnectors = () => {
    const wrap = diagramWrapRef.current;
    const img = imgRef.current;
    if (!wrap || !img) return;
    const wrapRect = wrap.getBoundingClientRect();
    const imgRect = img.getBoundingClientRect();
    if (wrapRect.width < 40 || imgRect.width < 40) return;

    const next: ZoneConnectorGeom[] = CLEANZONE_ZONES.map((z, idx) => {
      const card = cardRefs.current[idx];
      const rx = imgRect.left - wrapRect.left + z.bx * imgRect.width;
      const ry = imgRect.top - wrapRect.top + 0.32 * imgRect.height;
      const rw = z.bw * imgRect.width;
      const rh = 0.42 * imgRect.height;
      const x1 = rx + rw * 0.5;
      const y1 = ry + rh;

      let x2 = x1;
      let y2 = y1 + 36;
      if (card) {
        const cRect = card.getBoundingClientRect();
        x2 = cRect.left - wrapRect.left + cRect.width * 0.5;
        y2 = cRect.top - wrapRect.top;
      }

      return {
        id: z.id,
        rx,
        ry,
        rw,
        rh,
        x1,
        y1,
        x2,
        y2,
        svgW: wrapRect.width,
        svgH: wrapRect.height,
      };
    });
    setConnectors(next);
  };

  useEffect(() => {
    const el = gridRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll('[data-sensor-rule]'),
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 80%', once: true },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const raf = requestAnimationFrame(measureConnectors);
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measureConnectors) : null;
    if (ro && diagramWrapRef.current) ro.observe(diagramWrapRef.current);
    window.addEventListener('resize', measureConnectors);
    return () => {
      cancelAnimationFrame(raf);
      ro?.disconnect();
      window.removeEventListener('resize', measureConnectors);
    };
  }, []);

  return (
    <div ref={gridRef} className="relative overflow-hidden rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8">
      <div data-sensor-rule className="mb-4 h-px w-full origin-left bg-[#4F46E5]/30" />

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#4F46E5]">
            {lang === 'zh'
              ? '四区传感器实时对照 · 按颜色连线追踪上方看板对应分区'
              : '4-ZONE LIVE SENSOR MAP · COLOR-CODED & CONNECTED TO CARDS'}
          </p>
        </div>
        <div className="flex gap-2">
          <a
            href="/demos/cleanzone/index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#4F46E5] px-4 py-1.5 font-mono text-xs font-semibold text-white"
          >
            {lang === 'zh' ? '打开实机看板 ↗' : 'Live Dashboard ↗'}
          </a>
          <a
            href="/demos/cleanzone/landing.html"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-[#CBD5E1] bg-white px-4 py-1.5 font-mono text-xs font-medium text-[#0F172A]"
          >
            {lang === 'zh' ? '展示首页 ↗' : 'Landing ↗'}
          </a>
        </div>
      </div>

      {/* Connected Blueprint + 4 Color-Coded Zone Cards inside ONE measured container */}
      <div ref={diagramWrapRef} className="relative mb-8 space-y-10">
        {/* Top Real Screenshot Frame */}
        <div className="relative overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white p-2 sm:p-3">
          <img
            ref={imgRef}
            src="/images/projects/cleanzone/smart-recommendations.webp"
            alt="CleanZone Smart Cleaning Recommendations 4 Zones"
            onLoad={measureConnectors}
            className="w-full rounded-xl object-contain"
          />
        </div>

        {/* End-to-End Connected Color-Coded SVG Overlay (lg+ where 4 columns align directly below) */}
        {connectors.length === 4 && (
          <svg
            aria-hidden="true"
            viewBox={`0 0 ${connectors[0].svgW} ${connectors[0].svgH}`}
            className="pointer-events-none absolute inset-0 z-20 hidden h-full w-full lg:block"
          >
            {CLEANZONE_ZONES.map((z, idx) => {
              const g = connectors[idx];
              if (!g) return null;
              const isFocus = hovered === null || hovered === z.id;
              const midY = (g.y1 + g.y2) * 0.5;
              const pathD = `M ${g.x1} ${g.y1} C ${g.x1} ${midY}, ${g.x2} ${midY}, ${g.x2} ${g.y2}`;
              return (
                <g key={z.id} opacity={isFocus ? 1 : 0.22} style={{ transition: 'opacity 200ms ease' }}>
                  <rect
                    x={g.rx}
                    y={g.ry}
                    width={g.rw}
                    height={g.rh}
                    rx={10}
                    fill={hovered === z.id ? z.softFill : 'transparent'}
                    stroke={z.color}
                    strokeWidth={hovered === z.id ? 2.8 : 1.6}
                  />
                  <path
                    d={pathD}
                    fill="none"
                    stroke={z.color}
                    strokeWidth={hovered === z.id ? 2.6 : 1.5}
                    strokeDasharray={hovered === z.id ? undefined : '5 4'}
                  />
                  <circle cx={g.x1} cy={g.y1} r={hovered === z.id ? 4.5 : 3.2} fill={z.color} />
                  <circle cx={g.x2} cy={g.y2} r={hovered === z.id ? 4.5 : 3.2} fill={z.color} />
                </g>
              );
            })}
          </svg>
        )}

        {/* Bottom 4 Color-Coded Zone Cards */}
        <div className="relative z-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CLEANZONE_ZONES.map((z, idx) => {
            const dim = hovered !== null && hovered !== z.id;
            return (
              <div
                key={z.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                onMouseEnter={() => setHovered(z.id)}
                onClick={() => setHovered(z.id)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  borderColor: hovered === z.id ? z.color : '#CBD5E1',
                  boxShadow: hovered === z.id ? `0 12px 28px -12px ${z.color}55` : undefined,
                }}
                className={`cursor-pointer rounded-2xl border-2 bg-white p-4 transition-all duration-300 ${
                  dim ? 'opacity-45' : 'opacity-100'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold"
                    style={{ backgroundColor: z.badgeBg, color: z.color }}
                  >
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: z.color }} />
                    0{idx + 1}
                  </span>
                  <span className="font-mono text-[10px] text-[#475569]">
                    {z.co2} ppm · {z.spl}
                  </span>
                </div>
                <p className="mt-2.5 font-display text-sm font-bold text-[#0F172A]">{z.name}</p>
                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#F1F5F9]">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${z.pct}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: z.color }}
                  />
                </div>
                <p className="mt-2.5 font-mono text-[11px] font-semibold" style={{ color: z.color }}>
                  {lang === 'zh' ? z.ruleZh : z.ruleEn}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <ProjectCarousel
        accentColor="#4F46E5"
        slides={[
          { src: '/images/projects/cleanzone/smart-recommendations.webp', captionEn: 'Recommended vs. avoid time-slot cards', captionZh: '分时段智能清扫建议卡片' },
          { src: '/images/projects/cleanzone/cleaning-schedule.webp', captionEn: 'Daily zone cleaning timeline', captionZh: '每日分区排班时间轴' },
          { src: '/images/projects/cleanzone/historical-trends.webp', captionEn: '7-day CO2, SPL & Lux sensor trends', captionZh: '7 日 CO2 / 噪声 / 光照趋势' },
          { src: '/images/projects/cleanzone/cleanliness-satisfaction.webp', captionEn: 'Zone comfort & satisfaction metrics', captionZh: '区域舒适度与满意度分析' },
        ]}
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 03. MoonPhase (LUNE) — Sketch Moon + STACKS Organic Watercolor Blobs       */
/* -------------------------------------------------------------------------- */
const LUNE_STEPS = [
  {
    id: 'popup',
    num: 'STEP 01',
    blobColor: '#DBC4FF',
    blobColor2: '#9FAFD9',
    titleEn: 'Campus Pop-Up (25 Visitors)',
    titleZh: '第一步 · 校园快闪共鸣墙（25 人次）',
    descEn: 'Passersby read real PMDD quotes on a cardboard "Read & Vote" board and left support messages on a "High Five" handprint board.',
    descZh: '在悉尼大学广场搭建纸板“阅读投票墙”与“击掌支持板”，邀请路人了解 PMDD 群体隐形压力并写下支持。',
    imgs: ['/images/projects/moonphase/popup-vote-board.webp', '/images/projects/moonphase/popup-highfive.webp'],
  },
  {
    id: 'workshop',
    num: 'STEP 02',
    blobColor: '#68B894',
    blobColor2: '#DBC4FF',
    titleEn: 'Co-Design Workshops (n=7)',
    titleZh: '第二步 · 两轮共创工作坊（n=7）',
    descEn: 'As Facilitator A, I guided 7 participants to draw cyclical mood scales and support needs on physical cardboard instead of clinical forms.',
    descZh: '作为 Facilitator A 引导 7 位参与者直接在纸板上绘制周期情绪起伏与真实需求，避免医疗量表的压迫感。',
    imgs: ['/images/projects/moonphase/field-hands-drawing.webp', '/images/projects/moonphase/field-emotion-board.webp'],
  },
  {
    id: 'app',
    num: 'STEP 03',
    blobColor: '#EE6C82',
    blobColor2: '#DBC4FF',
    titleEn: 'LUNE App & v2.0 Ethical Guardrails',
    titleZh: '第三步 · LUNE 应用与 2.0 伦理防护',
    descEn: 'Translated workshop findings into calm mood logging (UP / So-so / Down) and removed streak pressure + added AI overuse reminders in v2.0.',
    descZh: '将共创洞察落地为柔和的情绪日志，并在 2.0 中去掉转发积分压力、加入 AI 对话适度边界提醒。',
    imgs: ['/images/projects/moonphase/v2-personalization.webp', '/images/projects/moonphase/v2-ai-boundary.webp'],
  },
];

export function MoonPhaseStage() {
  const lang = useLang();
  const [stepIdx, setStepIdx] = useState(0);
  const cur = LUNE_STEPS[stepIdx];

  return (
    <div className="relative overflow-hidden rounded-3xl border border-[#E9DDFF] bg-white p-6 sm:p-8">
      {/* STACKS Organic Watercolor Blobs */}
      <motion.div
        aria-hidden="true"
        animate={{ backgroundColor: cur.blobColor, scale: [1, 1.08, 1] }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-[45%_55%_65%_35%/50%_40%_60%_50%] opacity-35 blur-2xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ backgroundColor: cur.blobColor2, scale: [1.05, 0.96, 1.05] }}
        transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-[60%_40%_35%_65%/45%_55%_45%_55%] opacity-30 blur-2xl"
      />

      <div className="relative z-10 mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#E9DDFF] pb-4">
        <div className="flex items-center gap-3">
          {/* R3FSketchMaterial-inspired Hand-Drawn Hatched Moon */}
          <svg viewBox="0 0 48 48" className="h-9 w-9 shrink-0 animate-[spin_24s_linear_infinite]">
            <path
              d="M30 8A16 16 0 1 0 40 32A13 13 0 1 1 30 8Z"
              fill="#DBC4FF"
              stroke="#1E1B2E"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M16 20l4 3m-5 4l5 3m-3 4l6 2" stroke="#1E1B2E" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6C5CE7]">
            {lang === 'zh' ? 'LUNE 设计脉络 · 3 步看懂这个项目' : 'LUNE DESIGN STORY · 3 CLEAR STAGES'}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {LUNE_STEPS.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setStepIdx(i)}
              className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold transition-all ${
                stepIdx === i
                  ? 'bg-[#6C5CE7] text-white shadow-sm'
                  : 'bg-[#FAF6FF] text-[#1E1B2E] hover:bg-[#DBC4FF]/50'
              }`}
            >
              {s.num}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={cur.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25 }}
          className="relative z-10 grid items-center gap-6 lg:grid-cols-[0.85fr_1.15fr]"
        >
          <div className="space-y-3">
            <span
              className="inline-block rounded-full px-3 py-1 font-mono text-[10px] font-bold text-[#1E1B2E]"
              style={{ backgroundColor: cur.blobColor }}
            >
              {cur.num}
            </span>
            <h2 className="font-display text-2xl font-bold text-[#1E1B2E]">
              {lang === 'zh' ? cur.titleZh : cur.titleEn}
            </h2>
            <p className="text-sm leading-relaxed text-[#4C4469]">
              {lang === 'zh' ? cur.descZh : cur.descEn}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {cur.imgs.map((src) => (
              <figure
                key={src}
                data-zoom
                className="overflow-hidden rounded-2xl border border-[#E9DDFF] bg-white/90 p-2 shadow-sm"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-xl bg-white">
                  <img src={src} alt={cur.titleEn} className="h-full w-full object-cover" />
                </div>
              </figure>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 04. FitRealm — Pinned 4-Column Scroll Stage (diegogomes.nl/#lua Inspired)  */
/* -------------------------------------------------------------------------- */
const FITREALM_COLUMNS = [
  { num: '01', name: 'OBSIDIAN INK', hex: '#1A1A24', text: '#F5F5FA', share: '10% ACCENT', ratio: '16.02:1 AAA' },
  { num: '02', name: 'SLATE VIOLET', hex: '#4F4F71', text: '#F5F5FA', share: '10% CTA', ratio: '7.81:1 AAA' },
  { num: '03', name: 'PERIWINKLE', hex: '#8C95C4', text: '#1A1A24', share: '30% SURFACE', ratio: '7.19:1 AAA' },
  { num: '04', name: 'MIST CANVAS', hex: '#F5F5FA', text: '#1A1A24', share: '60% CANVAS', ratio: 'BASE AAA' },
];

const FITREALM_CHAPTERS = [
  { id: 0, code: '01', en: 'PALETTE', zh: '四色体系', fig: 'FIG. 04.1', capEn: '60 / 30 / 10 WCAG AAA PALETTE', capZh: '60 / 30 / 10 无障碍四色体系' },
  { id: 1, code: '02', en: 'WORDMARK', zh: '分割字标', fig: 'FIG. 04.2', capEn: 'WORDMARK IN FOUR COLOURS', capZh: '四色分割衬线字标' },
  { id: 2, code: '03', en: 'PAIRINGS', zh: '对比度配对', fig: 'FIG. 04.3', capEn: 'WCAG AAA CONTRAST PAIRINGS', capZh: '高对比度前背景配对' },
  { id: 3, code: '04', en: 'AR STUDIO', zh: '试衣实机', fig: 'FIG. 04.4', capEn: 'PRIVACY CONSENT & AR STUDIO', capZh: '前置相机授权与虚拟试衣' },
];

const FITREALM_STEPS = [
  {
    id: 'home',
    tabEn: '01 · Home & Saved Models',
    tabZh: '01 · 首页与既往模型',
    img: '/images/projects/fitrealm/mockup-home-cropped.webp',
  },
  {
    id: 'upload',
    tabEn: '02 · Camera Consent',
    tabZh: '02 · 相机隐私告知',
    img: '/images/projects/fitrealm/mockup-upload-cropped.webp',
  },
  {
    id: 'body',
    tabEn: '03 · Body Calibration',
    tabZh: '03 · 体型参数校准',
    img: '/images/projects/fitrealm/iter-body-shape.webp',
  },
];

export function FitRealmStage() {
  const lang = useLang();
  const runwayRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0.32); // Start visible even before scrolling

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const el = runwayRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
        const raw = (-rect.top + 118) / scrollable;
        setProgress(Math.max(0, Math.min(1, raw)));
      }
      raf = 0;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const activeBeat = progress < 0.24 ? 0 : progress < 0.52 ? 1 : progress < 0.77 ? 2 : 3;
  const ch = FITREALM_CHAPTERS[activeBeat];
  // Smooth horizontal parallax on wordmark as user scrolls through Beat 2
  const wordmarkShiftX = (progress - 0.38) * 140;

  const scrollToBeat = (beatIdx: number) => {
    const el = runwayRef.current;
    if (!el) return;
    const targets = [0.06, 0.38, 0.64, 0.88];
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const elTop = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: elTop - 118 + scrollable * targets[beatIdx],
      behavior: 'smooth',
    });
  };

  return (
    <div ref={runwayRef} className="relative h-[320vh] w-full">
      <div className="sticky top-[118px] h-[calc(100vh-118px)] min-h-[520px] w-full overflow-hidden">
        {/* 4 Edge-to-Edge Vertical Color Columns */}
        <div className="grid h-full w-full grid-cols-4">
          {FITREALM_COLUMNS.map((col, idx) => (
            <div
              key={col.num}
              style={{ backgroundColor: col.hex, color: col.text }}
              className="relative flex h-full flex-col justify-end px-3 pb-16 sm:px-6"
            >
              {/* Bottom-left Column Swatch Spec (Exact match to 01..04 bottom labels) */}
              <div className="font-mono text-[10px] leading-relaxed tracking-wider sm:text-[11px]">
                <p className="opacity-70">{col.num}</p>
                <p className="font-bold">{col.name}</p>
                <p className="opacity-85">{col.hex}</p>
              </div>
              {/* Subtle vertical seam hairline */}
              {idx > 0 && (
                <span aria-hidden="true" className="pointer-events-none absolute top-0 bottom-0 left-0 w-px bg-black/5" />
              )}
            </div>
          ))}
        </div>

        {/* Top-Left Figure Pill + Dynamic Caption */}
        <div className="pointer-events-none absolute top-6 left-5 z-20 flex flex-wrap items-center gap-3 sm:left-8">
          <span className="bg-white px-3 py-1 font-mono text-[11px] font-bold tracking-widest text-[#141413] shadow-sm">
            {ch.fig}
          </span>
          <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-white drop-shadow-sm">
            {lang === 'zh' ? ch.capZh : ch.capEn}
          </span>
        </div>

        {/* Top-Right Live HTML Prototype Pill */}
        <a
          href="/demos/fitrealm/index.html"
          target="_blank"
          rel="noopener noreferrer"
          className="absolute top-6 right-5 z-20 rounded-full bg-[#1A1A24] px-4 py-1.5 font-mono text-[11px] font-semibold text-white shadow-md transition-transform hover:-translate-y-0.5 sm:right-8"
        >
          {lang === 'zh' ? '体验 HTML 原型 ↗' : 'Open HTML Prototype ↗'}
        </a>

        {/* Left Floating Chapter Selector Box (01 PALETTE / 02 WORDMARK / 03 PAIRINGS / 04 AR STUDIO) */}
        <div className="absolute top-1/2 left-5 z-20 hidden -translate-y-1/2 bg-[#111118]/88 p-4 font-mono text-[11px] text-white/65 shadow-xl backdrop-blur-md md:block sm:left-8">
          <div className="space-y-2.5">
            {FITREALM_CHAPTERS.map((item) => {
              const isAct = item.id === activeBeat;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToBeat(item.id)}
                  className={`flex w-full items-center gap-2.5 text-left transition-all ${
                    isAct ? 'translate-x-1 font-bold text-white' : 'hover:text-white/90'
                  }`}
                >
                  <span
                    className={`inline-block h-1.5 w-1.5 border ${
                      isAct ? 'border-white bg-white' : 'border-white/50 bg-transparent'
                    }`}
                  />
                  <span>{item.code}</span>
                  <span>{lang === 'zh' ? item.zh : item.en}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Center Scroll-Driven Choreography */}
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-6">
          {/* BEAT 1: 01 PALETTE */}
          {activeBeat === 0 && (
            <motion.div
              key="beat-0"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="grid w-full max-w-5xl grid-cols-4 gap-4 text-center"
            >
              {FITREALM_COLUMNS.map((c) => (
                <div key={c.num} style={{ color: c.text }} className="space-y-2">
                  <p className="font-mono text-xs font-bold opacity-75">{c.share}</p>
                  <p className="font-art text-4xl sm:text-6xl">{c.num}</p>
                  <p className="font-mono text-[11px] font-semibold">{c.ratio}</p>
                </div>
              ))}
            </motion.div>
          )}

          {/* BEAT 2: 02 WORDMARK IN FOUR COLOURS (Split Light/Dark across the 50% Column Seam!) */}
          {activeBeat === 1 && (
            <div
              className="relative flex w-full items-center justify-center select-none"
              style={{ transform: `translate3d(${wordmarkShiftX.toFixed(1)}px, 0, 0)` }}
            >
              {/* Left Half: #F5F5FA Mist White over Dark Columns 1 & 2 */}
              <span
                className="font-art uppercase tracking-tight text-[#F5F5FA]"
                style={{
                  fontSize: 'clamp(4.2rem, 13.5vw, 12rem)',
                  lineHeight: 0.9,
                  clipPath: 'inset(0 50% 0 0)',
                }}
              >
                FITREALM
              </span>
              {/* Right Half: #1A1A24 Obsidian Ink over Light Columns 3 & 4 */}
              <span
                aria-hidden="true"
                className="absolute font-art uppercase tracking-tight text-[#1A1A24]"
                style={{
                  fontSize: 'clamp(4.2rem, 13.5vw, 12rem)',
                  lineHeight: 0.9,
                  clipPath: 'inset(0 0 0 50%)',
                }}
              >
                FITREALM
              </span>
              {/* Center + Crosshair */}
              <span
                aria-hidden="true"
                className="absolute -top-6 left-[48%] font-mono text-lg font-light text-[#8C95C4]"
              >
                +
              </span>
            </div>
          )}

          {/* BEAT 3: 03 PAIRINGS */}
          {activeBeat === 2 && (
            <motion.div
              key="beat-2"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="grid w-full max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4"
            >
              {[
                { bg: '#1A1A24', fg: '#F5F5FA', ratio: '16.02:1', label: 'Ink on Mist' },
                { bg: '#4F4F71', fg: '#FFFFFF', ratio: '7.81:1', label: 'White on Violet' },
                { bg: '#8C95C4', fg: '#1A1A24', ratio: '7.19:1', label: 'Ink on Periwinkle' },
                { bg: '#F5F5FA', fg: '#4F4F71', ratio: '7.81:1', label: 'Violet on Mist' },
              ].map((pair) => (
                <div
                  key={pair.label}
                  style={{ backgroundColor: pair.bg, color: pair.fg }}
                  className="rounded-2xl border border-black/15 p-5 shadow-xl"
                >
                  <p className="font-mono text-[10px] font-bold uppercase opacity-75">WCAG AAA</p>
                  <p className="mt-2 font-display text-3xl font-black">{pair.ratio}</p>
                  <p className="mt-1 font-mono text-xs">{pair.label}</p>
                </div>
              ))}
            </motion.div>
          )}

          {/* BEAT 4: 04 AR STUDIO SCREENS */}
          {activeBeat === 3 && (
            <motion.div
              key="beat-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="pointer-events-auto grid w-full max-w-4xl grid-cols-3 gap-4"
            >
              {FITREALM_STEPS.map((st) => (
                <figure
                  key={st.id}
                  data-zoom
                  className="overflow-hidden rounded-2xl border border-black/15 bg-white p-2 shadow-2xl transition-transform hover:-translate-y-1"
                >
                  <div className="aspect-[4/3] overflow-hidden rounded-xl bg-[#F5F5FA]">
                    <img src={st.img} alt={st.tabEn} className="h-full w-full object-contain p-1" />
                  </div>
                  <figcaption className="mt-2 px-1 font-mono text-[10px] font-bold text-[#1A1A24]">
                    {lang === 'zh' ? st.tabZh : st.tabEn}
                  </figcaption>
                </figure>
              ))}
            </motion.div>
          )}
        </div>

        {/* Bottom SCROLL Progress Bar (Exact match to screenshot) */}
        <div className="pointer-events-none absolute right-5 bottom-5 left-5 z-20 sm:right-8 sm:left-8">
          <p className="mb-2 font-mono text-[10px] font-bold tracking-[0.2em] text-white/85">
            SCROLL
          </p>
          <div className="h-[1.5px] w-full bg-white/25">
            <div
              className="h-full origin-left bg-white transition-transform duration-75"
              style={{ transform: `scaleX(${Math.max(0.05, progress)})` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 05. Emotional First Aid Kit — LED Marquee + Spinning + + Fixed 1–6 Pins    */
/* -------------------------------------------------------------------------- */
const BUS_PINS = [
  {
    id: 1,
    x: '34%',
    y: '36%',
    img: '/images/projects/bus-station/pin-1-broadcast.webp',
    titleEn: '01 · Voice Broadcast & Arrival Totem',
    titleZh: '01 · 顶部语音播报与到站灯柱',
    descEn: 'Audio-visual bus arrival totem ensuring commuters never miss a bus while playing.',
    descZh: '声画同步播报到站信息，避免通勤者互动解压时错过公交。',
  },
  {
    id: 2,
    x: '68%',
    y: '41%',
    img: '/images/projects/bus-station/pin-2-led-banner.webp',
    titleEn: '02 · Live LED Countdown Strip',
    titleZh: '02 · 实时 LED 倒计时横幅',
    descEn: 'High-contrast "BUS 370 WILL ARRIVE IN 5 MINUTES" bar easing TfNSW delay uncertainty.',
    descZh: '高对比度实时到站滚动屏，直接回应 90.7% 受访者的盲等焦虑。',
  },
  {
    id: 3,
    x: '59%',
    y: '55%',
    img: '/images/projects/bus-station/cardboard-front.webp',
    titleEn: '03 · Smile Printer (Cardboard Test)',
    titleZh: '03 · 微笑打印机（纸板实测）',
    descEn: 'Captures smiling expressions into funny cartoon prints—tested in Week 10 (SUS 81.25).',
    descZh: '第 10 周纸板实测验证：只记录笑脸而非愤怒，打印趣味卡通卡片。',
  },
  {
    id: 4,
    x: '86%',
    y: '80%',
    img: '/images/projects/bus-station/pin-4-kickpad.webp',
    titleEn: '04 · "kick me" Vent Kick Pad',
    titleZh: '04 · "kick me" 高回弹发泄踢垫',
    descEn: 'Cushioned lower pad converting late-bus frustration into safe physical stress release.',
    descZh: '底部高弹性减压踢垫，把晚点烦躁直接转化为安全的肢体释放。',
  },
  {
    id: 5,
    x: '76%',
    y: '55%',
    img: '/images/projects/bus-station/pin-5-bigscreen.webp',
    titleEn: '05 · Balloon Blasting Big Screen',
    titleZh: '05 · 大屏幕气球对战 + 双打气筒',
    descEn: 'Head-to-head digital balloon inflation screen paired with dual physical pumps.',
    descZh: '双人竞赛大屏实时显示膨胀进度，配合双打气筒制造快乐互动。',
  },
  {
    id: 6,
    x: '94%',
    y: '56%',
    img: '/images/projects/bus-station/pin-6-side-3d.webp',
    altImg: '/images/projects/bus-station/cardboard-side-fidgets.webp',
    titleEn: '06 · Side Decompression Toy Wall',
    titleZh: '06 · 侧面静谧解压玩具墙',
    descEn: 'Quiet tactile pop-it & bubble-wrap side panel designed for introverted commuters.',
    descZh: '专为内向通勤者设置的侧面捏捏乐与气泡膜区，含 3D 建模与纸板实拍。',
  },
];

export function BusStationStage() {
  const lang = useLang();
  const [pinId, setPinId] = useState(1);
  const [sideMode, setSideMode] = useState<'3d' | 'real'>('3d');
  const cur = BUS_PINS.find((p) => p.id === pinId) || BUS_PINS[0];
  const displayImg = cur.id === 6 && sideMode === 'real' && cur.altImg ? cur.altImg : cur.img;

  return (
    <div className="space-y-8">
      {/* Live LED Marquee + Spinning 3D + */}
      <div className="flex items-center justify-between gap-4 overflow-hidden rounded-2xl border border-[#22211F] bg-[#22211F] px-4 py-3 text-[#FFB400]">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FFB400] font-display text-xl font-black text-[#22211F] animate-[spin_8s_linear_infinite]">
          +
        </div>
        <div className="flex-1 overflow-hidden">
          <p className="whitespace-nowrap font-mono text-xs font-bold tracking-[0.2em] uppercase animate-pulse">
            BUS 370 WILL ARRIVE IN 5 MINUTES · EMOTIONAL FIRST AID KIT · WEEK 10 SUS 81.25 · SYDNEY
          </p>
        </div>
      </div>

      {/* Interactive 1–6 Pins + Dynamic Photo Switching */}
      <div className="rounded-3xl border border-[#F0E4C4] bg-white p-6 sm:p-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#22211F]">
            {lang === 'zh' ? 'RHINO 3D 标点导览（点击 1–6 同步切换右侧对应实景）' : 'SHELTER PINS (CLICK 1–6 TO SWITCH MODULE VIEW)'}
          </p>
          <span className="rounded-full bg-[#FFB400] px-3 py-1 font-mono text-[11px] font-bold text-[#22211F]">
            #FFB400 · #22211F (11.10:1)
          </span>
        </div>

        <div className="grid items-center gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="relative overflow-hidden rounded-2xl border border-[#F0E4C4] bg-[#FFF9EE]">
            <img
              src="/images/projects/bus-station/rhino-front.webp"
              alt="Emotional First Aid Kit Rhino 3D"
              className="w-full object-contain"
            />
            {BUS_PINS.map((pin) => {
              const isSel = pin.id === pinId;
              return (
                <button
                  key={pin.id}
                  type="button"
                  onClick={() => setPinId(pin.id)}
                  style={{ left: pin.x, top: pin.y }}
                  aria-label={pin.titleEn}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full border-2 font-mono text-xs font-bold shadow-md transition-transform ${
                    isSel
                      ? 'scale-125 border-white bg-[#22211F] text-[#FFB400]'
                      : 'border-[#22211F] bg-[#FFB400] text-[#22211F] hover:scale-110'
                  }`}
                >
                  {pin.id}
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-[#F0E4C4] bg-[#FFF9EE] p-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${cur.id}-${sideMode}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-block rounded-full bg-[#22211F] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#FFB400]">
                      MODULE 0{cur.id}
                    </span>
                    {cur.id === 6 && (
                      <div className="flex gap-1 rounded-full bg-white p-0.5 border border-[#F0E4C4]">
                        <button
                          type="button"
                          onClick={() => setSideMode('3d')}
                          className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                            sideMode === '3d' ? 'bg-[#22211F] text-[#FFB400]' : 'text-[#5C5852]'
                          }`}
                        >
                          {lang === 'zh' ? '3D 侧面' : '3D Side'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setSideMode('real')}
                          className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                            sideMode === 'real' ? 'bg-[#22211F] text-[#FFB400]' : 'text-[#5C5852]'
                          }`}
                        >
                          {lang === 'zh' ? '纸板实拍' : 'Cardboard'}
                        </button>
                      </div>
                    )}
                  </div>
                  <h3 className="mt-2.5 font-display text-xl font-bold text-[#22211F]">
                    {lang === 'zh' ? cur.titleZh : cur.titleEn}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5C5852]">
                    {lang === 'zh' ? cur.descZh : cur.descEn}
                  </p>
                </div>

                {cur.id === 5 ? (
                  <figure className="overflow-hidden rounded-xl border border-[#F0E4C4] bg-black p-1.5">
                    <div className="aspect-[4/3] overflow-hidden rounded-lg bg-black">
                      <video
                        src="/videos/bus-balloon-screen.mp4"
                        poster={cur.img}
                        autoPlay
                        loop
                        muted
                        playsInline
                        controls
                        className="h-full w-full object-contain"
                      />
                    </div>
                  </figure>
                ) : (
                  <figure
                    data-zoom
                    data-caption-en={cur.titleEn}
                    data-caption-zh={cur.titleZh}
                    className="overflow-hidden rounded-xl border border-[#F0E4C4] bg-white p-1.5"
                  >
                    <div className="aspect-[4/3] overflow-hidden rounded-lg bg-[#FFFDF7]">
                      <img src={displayImg} alt={cur.titleEn} className="h-full w-full object-contain" />
                    </div>
                  </figure>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* 4-Stage Rhino 3D Render Evolution Carousel */}
      <div className="rounded-3xl border border-[#F0E4C4] bg-white p-6 sm:p-8">
        <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#22211F]">
          {lang === 'zh' ? 'RHINO 3D 渲染配色四轮演进（点击放大或左右切换）' : '4-STAGE RHINO 3D RENDER & COLOR EVOLUTION'}
        </p>
        <ProjectCarousel
          accentColor="#D97706"
          slides={[
            { src: '/images/projects/bus-station/render-v1-white.webp', captionEn: 'Stage 1: Monochrome white shelter concept', captionZh: '阶段 1：纯白结构初版建模' },
            { src: '/images/projects/bus-station/render-v2-mint.webp', captionEn: 'Stage 2: Pastel mint green color test', captionZh: '阶段 2：薄荷绿配色尝试' },
            { src: '/images/projects/bus-station/render-v3-amber-accent.webp', captionEn: 'Stage 3: White shell with amber canopy & totem', captionZh: '阶段 3：白墙配琥珀檐口与导视柱' },
            { src: '/images/projects/bus-station/rhino-front.webp', captionEn: 'Stage 4 (Final): Official Amber #FFB400 & Charcoal #22211F', captionZh: '阶段 4（终版）：官方琥珀黄 #FFB400 与暖炭黑' },
          ]}
        />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 06. PARKIO — Clean Multi-Surface Hardware Stage (Mobile / iPad / CarPlay)  */
/* -------------------------------------------------------------------------- */
const PARKIO_SURFACES = [
  {
    id: 'mobile',
    label: '01 MOBILE',
    ratio: '9:19.5 · 390×844',
    bg: '#102A22',
    accent: '#36CF9A',
    titleEn: 'iPhone Quick Discovery & Liquid Timer',
    titleZh: '手机端车位探索与液位环形倒计时',
    descEn: 'Cleanly framed mobile screens for pre-trip bay lookup and active liquid-wave session countdowns.',
    descZh: '出发前快速检索周边车位价格与空位，泊车后通过液位环形计时器掌握剩余时长。',
    imgs: [
      '/images/projects/parkio/mobile-home-clean.webp',
      '/images/projects/parkio/screen-ongoing.webp',
    ],
  },
  {
    id: 'ipad',
    label: '02 IPAD LANDSCAPE',
    ratio: '1.43:1 · 1194×834',
    bg: '#0E1412',
    accent: '#C8F560',
    titleEn: '1194×834 Landscape In-Car Pivot',
    titleZh: '1194×834 横屏车载 iPad 重构',
    descEn: 'Pivoted from portrait to landscape split-view so the tablet never blocks windshield sightlines.',
    descZh: '从竖屏彻底重构为 1194×834 横屏双栏，避免遮挡挡风玻璃视野并降低驾驶分心。',
    imgs: ['/images/projects/parkio/ipad-booking.webp'],
  },
  {
    id: 'carplay',
    label: '03 CARPLAY',
    ratio: '16:9 · 1280×720',
    bg: '#0B2419',
    accent: '#6EE7A0',
    titleEn: 'NSW L/P Safe CarPlay Voice Handoff',
    titleZh: '符合新州 L/P 牌交规的 CarPlay 语音视图',
    descEn: 'Hands-free voice guidance and single-glance bay confirmation compliant with NSW road rules.',
    descZh: '行车途中全面切换语音交互与大字报站视图，满足 L/P 牌驾照零触碰法规。',
    imgs: ['/images/projects/parkio/carplay.webp'],
  },
];

export function ParkioStage({ figmaUrl }: { figmaUrl?: string }) {
  const lang = useLang();
  const [surfaceIdx, setSurfaceIdx] = useState(0);
  const [loadEmbed, setLoadEmbed] = useState(false);

  const cur = PARKIO_SURFACES[surfaceIdx];
  const embedUrl = figmaUrl
    ? `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(figmaUrl)}`
    : '';

  return (
    <div className="overflow-hidden rounded-3xl border border-[#24332C] bg-[#17201C] text-[#F4F6F8]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#24332C] px-6 py-4 sm:px-8">
        <div className="flex flex-wrap gap-2">
          {PARKIO_SURFACES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSurfaceIdx(i)}
              className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold transition-all ${
                surfaceIdx === i
                  ? 'bg-[#C8F560] text-[#0E1311] shadow-sm'
                  : 'bg-[#0E1311] text-[#9CA3AF] hover:text-white'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {figmaUrl && (
            <button
              type="button"
              onClick={() => setLoadEmbed((v) => !v)}
              className="rounded-full border border-[#24332C] bg-[#0E1311] px-4 py-1.5 font-mono text-xs font-semibold text-[#C8F560]"
            >
              {loadEmbed
                ? lang === 'zh' ? '收起 Figma' : 'Hide Figma'
                : lang === 'zh' ? '▶ 加载 Figma 原型' : '▶ Load Figma'}
            </button>
          )}
          {figmaUrl && (
            <a
              href={figmaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#10B981] px-4 py-1.5 font-mono text-xs font-semibold text-[#06120E]"
            >
              {lang === 'zh' ? '新窗口打开 ↗' : 'Open Figma ↗'}
            </a>
          )}
        </div>
      </div>

      {/* Smooth Multi-Surface Hardware Stage (No layout distortion) */}
      <div
        style={{ backgroundColor: cur.bg }}
        className="relative overflow-hidden p-6 text-white transition-colors duration-500 sm:p-10"
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em]" style={{ color: cur.accent }}>
            SCREEN RATIO · {cur.ratio}
          </span>
          <span className="font-mono text-[11px] text-white/60">
            {cur.label}
          </span>
        </div>

        <div className="grid min-h-[410px] items-center gap-8 lg:grid-cols-[0.78fr_1.22fr]">
          <AnimatePresence mode="wait">
            <motion.div
              key={`txt-${cur.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
            >
              <h2 className="font-display text-2xl font-bold sm:text-3xl">
                {lang === 'zh' ? cur.titleZh : cur.titleEn}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                {lang === 'zh' ? cur.descZh : cur.descEn}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex min-h-[380px] items-center justify-center">
            <AnimatePresence mode="wait">
              {cur.id === 'mobile' ? (
                <motion.div
                  key="mobile"
                  initial={{ opacity: 0, y: 16, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.96 }}
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-wrap items-center justify-center gap-5"
                >
                  {cur.imgs.map((src) => (
                    <figure
                      key={src}
                      data-zoom
                      className="w-[162px] overflow-hidden rounded-[1.8rem] border-[5px] border-[#1E2B25] bg-white shadow-2xl sm:w-[192px]"
                    >
                      <div className="aspect-[390/844] w-full overflow-hidden bg-white">
                        <img src={src} alt={cur.titleEn} className="h-full w-full object-cover object-top" />
                      </div>
                    </figure>
                  ))}
                </motion.div>
              ) : (
                <motion.figure
                  key={cur.id}
                  data-zoom
                  initial={{ opacity: 0, y: 16, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.96 }}
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full max-w-[540px] overflow-hidden rounded-[1.4rem] border-[6px] border-[#1E2B25] bg-[#0B0F0E] p-1.5 shadow-2xl"
                >
                  <img
                    src={cur.imgs[0]}
                    alt={cur.titleEn}
                    className="w-full rounded-xl object-contain"
                  />
                </motion.figure>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {loadEmbed && (
        <div className="border-t border-[#24332C] bg-[#0E1311] p-4">
          <iframe
            src={embedUrl}
            title="PARKIO Interactive Figma Prototype"
            className="h-[540px] w-full rounded-2xl border-0"
            allowFullScreen
            sandbox="allow-scripts allow-same-origin allow-popups"
          />
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 07. EmberEscape VR — telescope-zoom Scroll Depth + securify Stats ONLY     */
/* -------------------------------------------------------------------------- */
export function FireVRStage() {
  const zoomWrapRef = useRef<HTMLDivElement | null>(null);
  const zoomImgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const wrap = zoomWrapRef.current;
    const img = zoomImgRef.current;
    if (!wrap || !img || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        img,
        { scale: 1 },
        {
          scale: 1.18,
          ease: 'none',
          scrollTrigger: {
            trigger: wrap,
            start: 'top 85%',
            end: 'bottom 20%',
            scrub: 0.4,
          },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={zoomWrapRef}
      className="relative overflow-hidden rounded-3xl border border-[#292524] bg-[#1C1917] text-white"
    >
      <div className="aspect-[16/8.5] w-full overflow-hidden">
        <img
          ref={zoomImgRef}
          src="/images/projects/campus-fire-vr/hero-corridor-fire.webp"
          alt="EmberEscape VR Corridor Depth View"
          className="h-full w-full object-cover opacity-80"
        />
      </div>
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-black/85 via-black/35 to-black/45 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#DF6C4F]">
            STEAMVR CORRIDOR · DEPTH VIEW
          </span>
          <div className="flex items-center gap-3">
            <span className="h-px w-12 rotate-[20deg] bg-white/45" />
            <span className="font-display text-2xl font-bold">91.9%</span>
            <span className="font-mono text-[11px] text-white/75">want VR drill</span>
          </div>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <p className="font-display text-3xl font-bold tracking-tight sm:text-5xl">
            judge / decide / <span className="text-[#DF6C4F]">escape</span>
          </p>
          <div className="flex items-center gap-3">
            <span className="font-display text-2xl font-bold">7 / 9</span>
            <span className="h-px w-10 -rotate-[20deg] bg-white/45" />
            <span className="font-mono text-[11px] text-white/75">guided choice win</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 08. Balenciaga Cacao — Liquid Chrome Sheen + Dual Fusion 360 CAD Videos    */
/* -------------------------------------------------------------------------- */
export function BalenciagaCacaoStage() {
  const lang = useLang();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, sheen: 50 });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setTilt({
      rx: (0.5 - py) * 8,
      ry: (px - 0.5) * 10,
      sheen: Math.round(px * 100),
    });
  };

  return (
    <div className="space-y-6">
      {/* Liquid Chrome Specular Sheen Poster Showcase */}
      <div
        onPointerMove={onMove}
        onPointerLeave={() => setTilt({ rx: 0, ry: 0, sheen: 50 })}
        style={{ perspective: '1200px' }}
        className="relative overflow-hidden rounded-3xl border border-[#D4D7DF] bg-white p-6 sm:p-8"
      >
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#3D2314]">
            {lang === 'zh' ? '终版海报与实物对照 · BLENDER 渲染' : 'BLENDER STUDIO POSTER & PHYSICAL PROTOTYPES'}
          </p>
          <span className="rounded-full bg-[#0B0B0D] px-3 py-1 font-mono text-[11px] font-semibold text-white">
            #F1F2F4 · #3D2314 · #0B0B0D
          </span>
        </div>

        <div className="grid items-center gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div
            className="relative overflow-hidden rounded-2xl border border-[#D4D7DF] bg-[#0B0B0D] p-3 transition-transform duration-200"
            style={{ transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-25"
              style={{
                background: `linear-gradient(115deg, transparent ${tilt.sheen - 20}%, rgba(255,255,255,0.55) ${tilt.sheen}%, transparent ${tilt.sheen + 20}%)`,
              }}
            />
            <img
              src="/images/projects/balenciaga-cacao/poster-final.webp"
              alt="Balenciaga Cacao Final Studio Poster"
              data-zoom
              className="mx-auto max-h-[600px] w-full rounded-xl object-contain"
            />
          </div>

          <div className="grid gap-4">
            <figure data-zoom className="overflow-hidden rounded-2xl border border-[#D4D7DF] bg-[#F1F2F4] p-2.5">
              <img
                src="/images/projects/balenciaga-cacao/physical-chocolate.webp"
                alt="Edible Vacuum-Cast Dark Chocolate Prototype"
                className="aspect-[4/3] w-full rounded-xl object-cover"
              />
              <figcaption className="mt-2 px-1 font-mono text-xs text-[#3D2314]">
                {lang === 'zh' ? '01 · 3D 打印母模真空吸塑与真实黑巧浇筑' : '01 · Vacuum-molded & cast dark chocolate'}
              </figcaption>
            </figure>
            <figure data-zoom className="overflow-hidden rounded-2xl border border-[#D4D7DF] bg-[#F1F2F4] p-2.5">
              <img
                src="/images/projects/balenciaga-cacao/physical-wood.webp"
                alt="Glue-Free Laser-Cut Mortise Wood Box"
                className="aspect-[4/3] w-full rounded-xl object-cover"
              />
              <figcaption className="mt-2 px-1 font-mono text-xs text-[#3D2314]">
                {lang === 'zh' ? '02 · 激光切割无胶榫卯木盒实拍' : '02 · Laser-cut glue-free mortise wood box'}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      {/* Dual Fusion 360 CAD Motion Videos */}
      <div className="rounded-3xl border border-[#D4D7DF] bg-white p-6 sm:p-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0B0B0D]">
            {lang === 'zh' ? 'FUSION 360 结构演进实录（早期白模开合 vs. 终版榫卯爆炸装配）' : 'FUSION 360 CAD MOTION STUDIES'}
          </p>
          <span className="rounded-full bg-[#E4E6EB] px-3 py-1 font-mono text-[11px] font-semibold text-[#0B0B0D]">
            2 CAD Videos
          </span>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <figure className="overflow-hidden rounded-2xl border border-[#D4D7DF] bg-[#F1F2F4] p-3">
            <video
              src="/videos/cacao-mortise-exploded.mp4"
              controls
              muted
              playsInline
              preload="metadata"
              className="aspect-video w-full rounded-xl bg-black"
            />
            <figcaption className="mt-2.5 px-1 font-mono text-xs text-[#3D2314]">
              {lang === 'zh' ? '终版 · Fusion 360 无胶榫卯木盒爆炸装配演示' : 'Final · Glue-Free Mortise Joinery Exploded Assembly'}
            </figcaption>
          </figure>

          <figure className="overflow-hidden rounded-2xl border border-[#D4D7DF] bg-[#F1F2F4] p-3">
            <video
              src="/videos/cacao-whitemodel-cad.mp4"
              controls
              muted
              playsInline
              preload="metadata"
              className="aspect-video w-full rounded-xl bg-black"
            />
            <figcaption className="mt-2.5 px-1 font-mono text-xs text-[#52525B]">
              {lang === 'zh' ? '早期废弃版 · 白色棱柱结构开合测试' : 'Abandoned Early Concept · White Shell Opening Study'}
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  );
}
