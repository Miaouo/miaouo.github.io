import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLang } from '../../lib/useLang';
import { soundEngine } from '../../lib/soundEngine';

gsap.registerPlugin(ScrollTrigger);

/* ========================================================================== */
/* 1. SwatchContrastFlood (diegogomes.nl/#lua + kritikaa/#nest)               */
/* ========================================================================== */
export interface SwatchToken {
  name: string;
  hex: string;
  fg: string;
  roleEn: string;
  roleZh: string;
  ratio: number;
  grade: 'AAA' | 'AA';
  pairLabel: string;
}

export function SwatchContrastFlood({
  figCode,
  titleEn,
  titleZh,
  swatches,
  borderColor = '#E4E0D8',
}: {
  figCode: string;
  titleEn: string;
  titleZh: string;
  swatches: SwatchToken[];
  borderColor?: string;
}) {
  const lang = useLang();
  const [activeIdx, setActiveIdx] = useState(0);
  const [prevIdx, setPrevIdx] = useState(0);
  const [floodOriginPct, setFloodOriginPct] = useState(50);
  const [floodKey, setFloodKey] = useState(0);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [displayRatio, setDisplayRatio] = useState(swatches[0]?.ratio ?? 7);

  const cur = swatches[activeIdx] || swatches[0];
  const prev = swatches[prevIdx] || swatches[0];

  const activate = (idx: number) => {
    if (idx === activeIdx) return;
    setPrevIdx(activeIdx);
    setActiveIdx(idx);
    setFloodOriginPct(((idx + 0.5) / swatches.length) * 100);
    setFloodKey((k) => k + 1);
    const obj = { val: displayRatio };
    gsap.to(obj, {
      val: swatches[idx].ratio,
      duration: 0.65,
      ease: 'power3.out',
      onUpdate: () => setDisplayRatio(Number(obj.val.toFixed(2))),
    });
  };

  const handleCopy = (sw: SwatchToken, idx: number) => {
    activate(idx);
    window.__miaCopy?.(sw.hex);
    setCopiedHex(sw.hex);
    window.setTimeout(() => {
      setCopiedHex((c) => (c === sw.hex ? null : c));
    }, 1300);
  };

  return (
    <div className="overflow-hidden rounded-3xl border bg-white p-5 sm:p-8" style={{ borderColor }}>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#52504A]">
          {figCode} · {lang === 'zh' ? titleZh : titleEn}
        </p>
        <span className="font-mono text-[10px] uppercase tracking-wider text-[#6E6C65]">
          {lang === 'zh' ? '悬停预览对比度 · 点击复制色值' : 'HOVER TO PREVIEW · CLICK TO COPY HEX'}
        </span>
      </div>

      {/* Circular Clip-Path Contrast Flood Preview */}
      <div
        className="relative overflow-hidden rounded-2xl border p-6 sm:p-8"
        style={{ borderColor, backgroundColor: prev.hex, color: prev.fg }}
      >
        <motion.div
          key={floodKey}
          initial={{ clipPath: `circle(0% at ${floodOriginPct}% 100%)` }}
          animate={{ clipPath: `circle(155% at ${floodOriginPct}% 100%)` }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
          style={{ backgroundColor: cur.hex }}
        />

        <div className="relative z-10 flex flex-wrap items-end justify-between gap-6" style={{ color: cur.fg }}>
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-current/25 px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest">
              WCAG {cur.grade} · {cur.pairLabel}
            </span>
            <h3 className="mt-3 font-display text-3xl font-black tracking-tight sm:text-5xl">
              {cur.name}
            </h3>
            <p className="mt-1 font-mono text-xs opacity-80">
              {cur.hex} · {lang === 'zh' ? cur.roleZh : cur.roleEn}
            </p>
          </div>

          <div className="text-right">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] opacity-75">
              {lang === 'zh' ? '对比度比值' : 'CONTRAST RATIO'}
            </p>
            <p className="font-display text-4xl font-black tabular-nums sm:text-5xl">
              {displayRatio.toFixed(2)} : 1
            </p>
          </div>
        </div>
      </div>

      {/* Flex-Expanding Interactive Swatch Bar */}
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        {swatches.map((sw, idx) => {
          const isAct = idx === activeIdx;
          const isCopied = copiedHex === sw.hex;
          return (
            <button
              key={sw.hex}
              type="button"
              data-swatch
              onMouseEnter={() => activate(idx)}
              onFocus={() => activate(idx)}
              onClick={() => handleCopy(sw, idx)}
              style={{
                backgroundColor: sw.hex,
                color: sw.fg,
                flexGrow: isAct ? 1.65 : 1,
                borderColor: 'rgba(20,20,19,0.12)',
              }}
              className="group flex min-h-[78px] flex-1 basis-0 flex-col justify-between rounded-2xl border p-3.5 text-left transition-all duration-500 ease-out active:scale-[0.98]"
            >
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-bold opacity-80">
                <span>0{idx + 1}</span>
                <span>{isCopied ? (lang === 'zh' ? '已复制 ✓' : 'COPIED ✓') : sw.grade}</span>
              </div>
              <div>
                <p className="font-display text-sm font-bold leading-tight">{sw.name}</p>
                <p className="font-mono text-[10px] opacity-80">{sw.hex}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ========================================================================== */
/* 2. InteractiveTypeSpecimen (kritikaa/#vyooo + #nest)                       */
/* ========================================================================== */
export function InteractiveTypeSpecimen({
  figCode,
  fontName,
  sampleEn,
  sampleZh,
  accentColor = '#0038FF',
  borderColor = '#E4E0D8',
}: {
  figCode: string;
  fontName: string;
  sampleEn: string;
  sampleZh: string;
  accentColor?: string;
  borderColor?: string;
}) {
  const lang = useLang();
  const [weight, setWeight] = useState(700);
  const [activeSpace, setActiveSpace] = useState(16);
  const weights = [
    { w: 400, label: 'Regular' },
    { w: 500, label: 'Medium' },
    { w: 700, label: 'Bold' },
    { w: 900, label: 'Black' },
  ];
  const spacings = [8, 16, 24, 32, 40];

  return (
    <div className="overflow-hidden rounded-3xl border bg-white p-5 sm:p-8" style={{ borderColor }}>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em]" style={{ color: accentColor }}>
          {figCode} · {lang === 'zh' ? `字体与间距实验台 · ${fontName}` : `TYPE & SPACING LAB · ${fontName}`}
        </p>
        <span className="font-mono text-[10px] uppercase tracking-wider text-[#6E6C65]">
          WEIGHT {weight} · SPACE {activeSpace}PX
        </span>
      </div>

      <div className="grid gap-6 md:grid-cols-[0.85fr_1.15fr]">
        {/* Live Weight-Morphing aA Specimen */}
        <div
          className="flex flex-col justify-between rounded-2xl border bg-[#FAF9F6] p-6"
          style={{ borderColor }}
        >
          <p
            className="font-display leading-none tracking-tight text-[#141413] transition-all duration-300"
            style={{ fontSize: 'clamp(68px, 9vw, 112px)', fontWeight: weight }}
          >
            aA
          </p>
          <div className="mt-5 flex flex-wrap gap-1.5">
            {weights.map((item) => {
              const active = weight === item.w;
              return (
                <button
                  key={item.w}
                  type="button"
                  onClick={() => {
                    setWeight(item.w);
                    soundEngine.playTick(0.95 + item.w / 3000);
                  }}
                  style={
                    active
                      ? { backgroundColor: accentColor, color: '#FFFFFF', borderColor: accentColor }
                      : { borderColor }
                  }
                  className="rounded-full border bg-white px-3 py-1 font-mono text-[11px] font-semibold text-[#3E3D39] transition-all"
                >
                  {item.w} · {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Sample + Click-Locked Proportional Spacing Bars */}
        <div className="flex flex-col justify-between gap-5">
          <div className="rounded-2xl border bg-[#FAF9F6] p-5" style={{ borderColor }}>
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#6E6C65]">
              {lang === 'zh' ? '实时排版预览' : 'LIVE COPY PREVIEW'}
            </p>
            <p
              className="mt-2 font-display text-2xl leading-snug text-[#141413] transition-all duration-300 sm:text-3xl"
              style={{ fontWeight: weight }}
            >
              {lang === 'zh' ? sampleZh : sampleEn}
            </p>
          </div>

          <div className="space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#6E6C65]">
              {lang === 'zh' ? '8px 网格间距比例（点击切换检视）' : '8PX SPACING TOKENS (CLICK TO INSPECT)'}
            </p>
            <div className="space-y-1.5">
              {spacings.map((sp) => {
                const isAct = activeSpace === sp;
                return (
                  <button
                    key={sp}
                    type="button"
                    onClick={() => {
                      setActiveSpace(sp);
                      soundEngine.playTick(0.92 + sp / 120);
                    }}
                    className={`flex w-full items-center gap-3 rounded-lg px-2 py-1 text-left transition-colors ${
                      isAct ? 'bg-[#FAF9F6]' : 'hover:bg-[#FAF9F6]/70'
                    }`}
                  >
                    <span
                      className="w-10 font-mono text-[11px] font-semibold tabular-nums transition-colors"
                      style={{ color: isAct ? accentColor : '#3E3D39' }}
                    >
                      {sp}px
                    </span>
                    <span
                      className="h-2.5 rounded-full transition-all duration-300"
                      style={{
                        width: `${sp * 3.8}px`,
                        maxWidth: '75%',
                        backgroundColor: isAct ? accentColor : '#D6D3CB',
                      }}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ========================================================================== */
/* 3. ConnectedScreenStrip (supports both standard & tall scrollable screens) */
/* ========================================================================== */
export interface FlowScreenItem {
  num: string;
  img: string;
  labelEn: string;
  labelZh: string;
  scrollable?: boolean;
}

export function ConnectedScreenStrip({
  figCode,
  titleEn,
  titleZh,
  screens,
  accentColor = '#0038FF',
  borderColor = '#E4E0D8',
}: {
  figCode: string;
  titleEn: string;
  titleZh: string;
  screens: FlowScreenItem[];
  accentColor?: string;
  borderColor?: string;
}) {
  const lang = useLang();

  return (
    <div className="overflow-hidden rounded-3xl border bg-white p-5 sm:p-8" style={{ borderColor }}>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em]" style={{ color: accentColor }}>
          {figCode} · {lang === 'zh' ? titleZh : titleEn}
        </p>
        <span className="font-mono text-[10px] uppercase tracking-wider text-[#6E6C65]">
          {screens.some((s) => s.scrollable)
            ? lang === 'zh'
              ? '长图可在手机框内上下滑动 · 点击看全图'
              : 'SCROLL INSIDE TALL SCREENS · CLICK TO ZOOM'
            : lang === 'zh'
              ? `${screens.length} 屏洁净界面 · 点击放大检视`
              : `${screens.length} CLEAN SCREENS · CLICK TO ZOOM`}
        </span>
      </div>

      <div className="relative">
        {/* Horizontal connecting rail behind phones on desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[40%] right-6 left-6 hidden h-px md:block"
          style={{
            background: `linear-gradient(90deg, transparent, ${accentColor}55 12%, ${accentColor}55 88%, transparent)`,
          }}
        />

        <div className="relative z-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-5 md:overflow-visible md:pb-0">
          {screens.map((s) => (
            <figure
              key={s.num}
              className="group flex w-[58vw] shrink-0 snap-center flex-col items-center md:w-auto"
            >
              <div
                className="relative w-full overflow-hidden rounded-[22px] border bg-[#FAF9F6] p-1.5 shadow-sm transition-all duration-500 ease-out group-hover:-translate-y-2 group-hover:shadow-lg"
                style={{ borderColor }}
              >
                <div
                  className={`aspect-[9/19.5] w-full rounded-[16px] bg-white ${
                    s.scrollable ? 'overflow-y-auto overscroll-contain' : 'overflow-hidden'
                  }`}
                >
                  <img
                    src={s.img}
                    alt={s.labelEn}
                    data-zoom
                    data-caption-en={`${s.num} · ${s.labelEn}`}
                    data-caption-zh={`${s.num} · ${s.labelZh}`}
                    className={s.scrollable ? 'block h-auto w-full' : 'h-full w-full object-cover object-top'}
                  />
                </div>
                {s.scrollable && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-2.5 bottom-2.5 rounded-full bg-white/92 px-2 py-0.5 font-mono text-[8px] font-bold tracking-wider shadow-xs"
                    style={{ color: accentColor }}
                  >
                    SCROLL ↓
                  </span>
                )}
              </div>

              {/* Hanging dashed stem + pill badge */}
              <span
                aria-hidden="true"
                className="h-5 w-0 border-l border-dashed transition-colors duration-300"
                style={{ borderColor: `${accentColor}88` }}
              />
              <figcaption
                className="rounded-full border bg-[#FAF9F6] px-3 py-1 font-mono text-[10px] font-semibold text-[#141413] transition-all duration-300 group-hover:border-transparent group-hover:bg-[var(--strip-accent)] group-hover:text-white"
                style={{
                  borderColor,
                  ['--strip-accent' as string]: accentColor,
                }}
              >
                <span className="mr-1 opacity-65">{s.num}</span>
                <span>{lang === 'zh' ? s.labelZh : s.labelEn}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ========================================================================== */
/* 4. ScrollUnlockRoadmap & CountUpStatBand (#explore + #elevated)            */
/* ========================================================================== */
export interface RoadmapStop {
  num: string;
  titleEn: string;
  titleZh: string;
  descEn: string;
  descZh: string;
  tag: string;
}

export function ScrollUnlockRoadmap({
  figCode,
  titleEn,
  titleZh,
  stops,
  accentColor = '#6C5CE7',
  softBg = '#FAF6FF',
  borderColor = '#E9DDFF',
}: {
  figCode: string;
  titleEn: string;
  titleZh: string;
  stops: RoadmapStop[];
  accentColor?: string;
  softBg?: string;
  borderColor?: string;
}) {
  const lang = useLang();
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const [unlockedCount, setUnlockedCount] = useState(stops.length);
  const [selectedIdx, setSelectedIdx] = useState(0);

  useEffect(() => {
    const el = wrapRef.current;
    const path = pathRef.current;
    if (!el || !path || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setUnlockedCount(stops.length);
      return;
    }
    const totalLen = path.getTotalLength();
    path.style.strokeDasharray = `${totalLen}`;
    path.style.strokeDashoffset = `${totalLen}`;
    setUnlockedCount(1);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 78%',
        end: 'bottom 58%',
        scrub: 0.45,
        onUpdate: (self) => {
          const p = self.progress;
          path.style.strokeDashoffset = `${totalLen * (1 - p)}`;
          const count = Math.max(1, Math.min(stops.length, Math.ceil(p * stops.length + 0.15)));
          setUnlockedCount(count);
        },
      });
    }, el);
    return () => ctx.revert();
  }, [stops.length]);

  const active = stops[selectedIdx] || stops[0];
  const pct = Math.round((unlockedCount / stops.length) * 100);

  return (
    <div ref={wrapRef} className="overflow-hidden rounded-3xl border bg-white p-5 sm:p-8" style={{ borderColor }}>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em]" style={{ color: accentColor }}>
            {figCode} · {lang === 'zh' ? titleZh : titleEn}
          </p>
          <p className="mt-1 text-xs text-[#6E6C65]">
            {lang === 'zh' ? '随滚动逐步点亮共创节点 · 点击任意节点查看详情' : 'Unlocks along scroll · Click any milestone to inspect'}
          </p>
        </div>
        <div
          className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-[11px] font-bold tabular-nums"
          style={{ borderColor, backgroundColor: softBg, color: accentColor }}
        >
          <span>{unlockedCount} / {stops.length}</span>
          <span>· {pct}%</span>
        </div>
      </div>

      {/* Desktop Winding SVG Route + 6 Interactive Milestone Nodes */}
      <div className="relative py-4">
        <svg
          aria-hidden="true"
          viewBox="0 0 1000 120"
          preserveAspectRatio="none"
          className="pointer-events-none absolute top-1/2 left-0 hidden h-24 w-full -translate-y-1/2 md:block"
        >
          <path
            d="M 40 60 C 140 12, 220 108, 340 60 S 540 12, 660 60 S 860 108, 960 60"
            fill="none"
            stroke={borderColor}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            ref={pathRef}
            d="M 40 60 C 140 12, 220 108, 340 60 S 540 12, 660 60 S 860 108, 960 60"
            fill="none"
            stroke={accentColor}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>

        <div className="relative z-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
          {stops.map((st, idx) => {
            const isOpen = idx < unlockedCount;
            const isSel = idx === selectedIdx;
            return (
              <button
                key={st.num}
                type="button"
                onClick={() => {
                  setSelectedIdx(idx);
                  soundEngine.playTick(0.95 + idx * 0.05);
                }}
                style={{
                  borderColor: isSel ? accentColor : borderColor,
                  backgroundColor: isSel ? softBg : '#FFFFFF',
                }}
                className={`flex flex-col items-center rounded-2xl border p-3.5 text-center transition-all duration-300 hover:-translate-y-1 ${
                  isOpen ? 'opacity-100' : 'opacity-45'
                }`}
              >
                <span
                  style={{
                    backgroundColor: isOpen ? accentColor : '#EFECE6',
                    color: isOpen ? '#FFFFFF' : '#6E6C65',
                  }}
                  className="flex h-9 w-9 items-center justify-center rounded-xl font-mono text-xs font-bold shadow-xs transition-transform duration-300"
                >
                  {st.num}
                </span>
                <p className="mt-2.5 font-display text-xs font-bold leading-snug text-[#141413]">
                  {lang === 'zh' ? st.titleZh : st.titleEn}
                </p>
                <span className="mt-1 font-mono text-[9px] uppercase tracking-wider text-[#6E6C65]">
                  {st.tag}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Milestone Detail Card */}
      <div
        className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-4 sm:p-5"
        style={{ borderColor, backgroundColor: softBg }}
      >
        <div>
          <span className="font-mono text-[10px] font-bold uppercase tracking-widest" style={{ color: accentColor }}>
            NODE {active.num} · {active.tag}
          </span>
          <h3 className="mt-1 font-display text-lg font-bold text-[#141413]">
            {lang === 'zh' ? active.titleZh : active.titleEn}
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-[#4C4469]">
            {lang === 'zh' ? active.descZh : active.descEn}
          </p>
        </div>
      </div>
    </div>
  );
}

export interface CountUpStat {
  value: number;
  suffix?: string;
  decimals?: number;
  labelEn: string;
  labelZh: string;
}

export function CountUpStatBand({
  stats,
  accentColor = '#6C5CE7',
  softBg = '#FAF6FF',
  borderColor = '#E9DDFF',
  dark = false,
}: {
  stats: CountUpStat[];
  accentColor?: string;
  softBg?: string;
  borderColor?: string;
  dark?: boolean;
}) {
  const lang = useLang();
  const ref = useRef<HTMLDivElement | null>(null);
  const [vals, setVals] = useState<number[]>(stats.map((s) => s.value));

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setVals(stats.map(() => 0));
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 86%',
        once: true,
        onEnter: () => {
          stats.forEach((s, idx) => {
            const obj = { v: 0 };
            gsap.to(obj, {
              v: s.value,
              duration: 1.15,
              delay: idx * 0.08,
              ease: 'power3.out',
              onUpdate: () => {
                setVals((prev) => {
                  const next = [...prev];
                  next[idx] = obj.v;
                  return next;
                });
              },
            });
          });
        },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={ref}
      className="grid gap-3 rounded-3xl border p-5 sm:grid-cols-2 lg:grid-cols-4 sm:p-6"
      style={{ borderColor, backgroundColor: softBg }}
    >
      {stats.map((s, idx) => (
        <div
          key={s.labelEn}
          className={`rounded-2xl border p-4 shadow-xs ${dark ? 'bg-[#161412]/90' : 'bg-white/95'}`}
          style={{ borderColor }}
        >
          <p className="font-display text-3xl font-black tabular-nums sm:text-4xl" style={{ color: accentColor }}>
            {(vals[idx] ?? s.value).toFixed(s.decimals ?? 0)}
            {s.suffix ?? ''}
          </p>
          <p className={`mt-1 text-xs leading-snug ${dark ? 'text-[#D6CFC7]' : 'text-[#4C4469]'}`}>
            {lang === 'zh' ? s.labelZh : s.labelEn}
          </p>
        </div>
      ))}
    </div>
  );
}
