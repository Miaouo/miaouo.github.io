import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLang } from '../../lib/useLang';
import { ProjectCarousel } from './ProjectCarousel';
import {
  SwatchContrastFlood,
  InteractiveTypeSpecimen,
  ConnectedScreenStrip,
  ScrollUnlockRoadmap,
  CountUpStatBand,
} from './CaseStudyPrimitives';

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
    img: '/images/projects/mumate/figma-clean-02-home.webp',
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
    img: '/images/projects/mumate/figma-clean-01-privacy.webp',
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
    descEn: 'Instead of harsh red warnings, MuMate frames category spending with gentle weekly cooking and habit nudges.',
    descZh: '用温和的分类复盘卡片替代焦虑弹窗，给出切实可行的日常调整建议。',
    img: '/images/projects/mumate/screen-report.webp',
    kpi1Label: 'Cadence',
    kpi1Val: 'Monthly',
    kpi2Label: 'Hierarchy',
    kpi2Val: '3-Step Flow',
    pill: 'Non-Judgmental Reflection',
  },
  {
    id: 'goals',
    tabEn: '04 · Child Goals',
    tabZh: '04 · 孩子档案',
    titleEn: 'Dedicated Child Expense & Tuition Profile',
    titleZh: '子女专属开销与学费储蓄档案',
    descEn: 'Dedicated child profiles help mothers track childcare, tuition, and family savings separately from daily bills.',
    descZh: '将孩子照护、学费与家庭储蓄从日常账单中独立出来，建立清晰可预测的安全感。',
    img: '/images/projects/mumate/figma-clean-03-tuition.webp',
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

        <div className="mx-auto grid max-w-3xl gap-5 sm:grid-cols-2">
          <figure data-zoom data-caption-en="MuMate printed spread in ADP Grad Show 2025 book" data-caption-zh="2025 ADP 毕业展印刷画册实拍" className="overflow-hidden rounded-2xl border border-[#D6ECFA] bg-[#F8FCFF] p-3">
            <div className="aspect-[3/4] overflow-hidden rounded-xl bg-white">
              <img src="/images/projects/mumate/gradshow-book.webp" alt="ADP Grad Show Book" loading="lazy" decoding="async" className="h-full w-full object-cover" />
            </div>
            <figcaption className="mt-2.5 px-1 font-mono text-xs text-[#52606D]">
              {lang === 'zh' ? '2025 ADP 毕业展印刷画册收录' : 'Featured in 2025 ADP Grad Show Catalogue'}
            </figcaption>
          </figure>
          <figure data-zoom data-caption-en="Carriageworks exhibition booth" data-caption-zh="Carriageworks 实体展位" className="overflow-hidden rounded-2xl border border-[#D6ECFA] bg-[#F8FCFF] p-3">
            <div className="aspect-[3/4] overflow-hidden rounded-xl bg-white">
              <img src="/images/projects/mumate/gradshow-booth.webp" alt="Carriageworks Booth" loading="lazy" decoding="async" className="h-full w-full object-cover" />
            </div>
            <figcaption className="mt-2.5 px-1 font-mono text-xs text-[#52606D]">
              {lang === 'zh' ? 'Carriageworks 毕业展实体展位' : 'Carriageworks Live Exhibition Booth'}
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Verified 5-Screen Clean 440x956 Figma Flow (Zero floating-navbar overlap) + Zero-Anxiety Palette */}
      <div className="pt-8 space-y-8">
        <ConnectedScreenStrip
          figCode="FIG. 01.2"
          titleEn="5-Screen Calm-Finance Flow"
          titleZh="5 屏温和财务核心旅程"
          accentColor="#1C7FA8"
          borderColor="#D6ECFA"
          screens={[
            { num: '01', img: '/images/projects/mumate/figma-clean-01-privacy.webp', labelEn: 'Privacy First', labelZh: '前置隐私说明', scrollable: false },
            { num: '02', img: '/images/projects/mumate/figma-clean-02-home.webp', labelEn: 'Budget Home', labelZh: '家庭预算首页', scrollable: false },
            { num: '03', img: '/images/projects/mumate/figma-clean-03-tuition.webp', labelEn: 'Tuition Goals', labelZh: '子女学费目标', scrollable: false },
            { num: '04', img: '/images/projects/mumate/figma-clean-04-summary.webp', labelEn: 'Monthly Summary', labelZh: '温和月度复盘', scrollable: false },
            { num: '05', img: '/images/projects/mumate/figma-clean-05-profile.webp', labelEn: 'Profile & Care', labelZh: '个人与隐私管理', scrollable: false },
          ]}
        />

        <SwatchContrastFlood
          figCode="FIG. 01.3"
          titleEn="Zero-Anxiety Finance Palette"
          titleZh="去焦虑温和色彩系统"
          borderColor="#D6ECFA"
          swatches={[
            {
              name: 'Calm Teal',
              hex: '#1C7FA8',
              fg: '#FFFFFF',
              roleEn: 'Primary navigation, brand mark & safe-to-spend cues',
              roleZh: '主视觉标志与日常可用余量引导色',
              ratio: 4.78,
              grade: 'AA',
              pairLabel: 'White on Teal',
            },
            {
              name: 'Sky Budget',
              hex: '#8ECAE6',
              fg: '#133C55',
              roleEn: 'Hero Family Budget Overview card & Mabel child budget',
              roleZh: '家庭预算总览卡片与子女分类底色',
              ratio: 7.45,
              grade: 'AAA',
              pairLabel: 'Deep Harbour on Sky',
            },
            {
              name: 'Gentle Sun',
              hex: '#FEF9D7',
              fg: '#5C4308',
              roleEn: 'Warm monthly reflection & Hellen child profile accents',
              roleZh: '温和月度复盘与子女档案暖黄强调',
              ratio: 8.85,
              grade: 'AAA',
              pairLabel: 'Warm Umber on Sun',
            },
            {
              name: 'Deep Harbour',
              hex: '#133C55',
              fg: '#F8FCFF',
              roleEn: 'High-legibility headings & balance figures',
              roleZh: '高可读性数字余额与标题文字',
              ratio: 11.42,
              grade: 'AAA',
              pairLabel: 'Mist on Harbour',
            },
          ]}
        />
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

const CLEANZONE_TIME_SLOTS = [
  {
    id: 'morning',
    time: '07:30',
    labelEn: 'Pre-Work',
    labelZh: '晨间开工前',
    summaryEn: 'All 4 zones are unoccupied with low CO2 (~420–480 ppm) and quiet 42–44 dB — ideal full-floor cleaning window.',
    summaryZh: '四个办公区尚未满员，CO2 稳定在 420–480 ppm、噪声 42–44 dB，是全楼深度清扫的黄金窗口。',
    zones: [
      { name: 'Research Lab', co2: 424, spl: 44, lux: 12, statusEn: 'Morning Hours', statusZh: '晨间空窗', actionEn: 'Ideal to clean', actionZh: '适宜清扫', color: '#3B82F6', bg: '#DBEAFE' },
      { name: 'Innovation Center', co2: 484, spl: 42, lux: 8, statusEn: 'Morning Hours', statusZh: '晨间空窗', actionEn: 'Ideal to clean', actionZh: '适宜清扫', color: '#3B82F6', bg: '#DBEAFE' },
      { name: 'Training Hub', co2: 446, spl: 42, lux: 5, statusEn: 'Morning Hours', statusZh: '晨间空窗', actionEn: 'Ideal to clean', actionZh: '适宜清扫', color: '#3B82F6', bg: '#DBEAFE' },
      { name: 'Collaboration Space', co2: 440, spl: 42, lux: 10, statusEn: 'Morning Hours', statusZh: '晨间空窗', actionEn: 'Ideal to clean', actionZh: '适宜清扫', color: '#3B82F6', bg: '#DBEAFE' },
    ],
  },
  {
    id: 'focus',
    time: '10:30',
    labelEn: 'Focus Peak',
    labelZh: '上午专注高峰',
    summaryEn: 'Research Lab & Innovation Center show elevated CO2 (>640 ppm) and steady occupancy — skip noisy vacuuming, focus only on light touch-up in Training Hub.',
    summaryZh: '研发实验室与创新中心 CO2 升至 640+ ppm 且有人专注办公，系统自动提示避让，仅建议在轻度活动的培训区快速整理。',
    zones: [
      { name: 'Research Lab', co2: 668, spl: 54, lux: 420, statusEn: 'Working', statusZh: '专注办公', actionEn: 'Do not disturb', actionZh: '请勿打扰', color: '#EF4444', bg: '#FEE2E2' },
      { name: 'Innovation Center', co2: 712, spl: 61, lux: 460, statusEn: 'Meeting', statusZh: '会议进行中', actionEn: 'Avoid area', actionZh: '避开该区域', color: '#DC2626', bg: '#FECACA' },
      { name: 'Training Hub', co2: 518, spl: 47, lux: 310, statusEn: 'Chatting', statusZh: '轻度交流', actionEn: 'Quick tidy OK', actionZh: '可快速整理', color: '#D97706', bg: '#FEF3C7' },
      { name: 'Collaboration Space', co2: 645, spl: 58, lux: 410, statusEn: 'Working', statusZh: '专注办公', actionEn: 'Do not disturb', actionZh: '请勿打扰', color: '#EF4444', bg: '#FEE2E2' },
    ],
  },
  {
    id: 'lunch',
    time: '12:30',
    labelEn: 'Lunch Vacate',
    labelZh: '午休离席空档',
    summaryEn: 'CO2 is decaying while SPL drops below 46 dB in Innovation Center & Collaboration Space — "Just Left" rule triggers a midday refresh window.',
    summaryZh: '创新中心与协作空间 CO2 正在回落、噪声降至 46 dB 以下，触发 “Just Left 刚离开” 规则，适合午间快速保洁。',
    zones: [
      { name: 'Research Lab', co2: 540, spl: 48, lux: 280, statusEn: 'Resting', statusZh: '午间小憩', actionEn: 'Avoid disturbance', actionZh: '避免打扰休息', color: '#EA580C', bg: '#FED7AA' },
      { name: 'Innovation Center', co2: 492, spl: 43, lux: 220, statusEn: 'Just Left', statusZh: '刚离开', actionEn: 'Ideal midday clean', actionZh: '极佳午间窗口', color: '#059669', bg: '#D1FAE5' },
      { name: 'Training Hub', co2: 462, spl: 41, lux: 180, statusEn: 'Just Left', statusZh: '刚离开', actionEn: 'Ideal midday clean', actionZh: '极佳午间窗口', color: '#059669', bg: '#D1FAE5' },
      { name: 'Collaboration Space', co2: 505, spl: 45, lux: 260, statusEn: 'Just Left', statusZh: '刚离开', actionEn: 'Ideal midday clean', actionZh: '极佳午间窗口', color: '#059669', bg: '#D1FAE5' },
    ],
  },
  {
    id: 'afternoon',
    time: '15:00',
    labelEn: 'Sprint Reviews',
    labelZh: '下午会议潮',
    summaryEn: 'Peak SPL (66 dB) and CO2 (748 ppm) inside Collaboration Space — dashboard reroutes cleaners to empty Training Hub first.',
    summaryZh: '协作空间处于会议高峰（748 ppm / 66 dB），系统自动引导保洁员优先前往空置的培训区。',
    zones: [
      { name: 'Research Lab', co2: 632, spl: 53, lux: 430, statusEn: 'Working', statusZh: '专注办公', actionEn: 'Do not disturb', actionZh: '请勿打扰', color: '#EF4444', bg: '#FEE2E2' },
      { name: 'Innovation Center', co2: 590, spl: 56, lux: 390, statusEn: 'Chatting', statusZh: '轻度讨论', actionEn: 'Quick tidy OK', actionZh: '可快速整理', color: '#D97706', bg: '#FEF3C7' },
      { name: 'Training Hub', co2: 458, spl: 42, lux: 140, statusEn: 'Just Left', statusZh: '刚离开', actionEn: 'Ideal cleaning window', actionZh: '适宜立即清扫', color: '#059669', bg: '#D1FAE5' },
      { name: 'Collaboration Space', co2: 748, spl: 66, lux: 480, statusEn: 'Meeting', statusZh: '会议进行中', actionEn: 'Avoid area', actionZh: '避开该区域', color: '#DC2626', bg: '#FECACA' },
    ],
  },
  {
    id: 'evening',
    time: '19:30',
    labelEn: 'After Hours',
    labelZh: '晚间下班后',
    summaryEn: 'Lux drops to 0–15 and CO2 stabilizes across all 4 spaces — Evening Hours priority clears Innovation Center (16 weekly complaints) first.',
    summaryZh: '光照归零、传感器读数全面平稳，系统按投诉频次（创新中心 16 次最高）排序生成晚间重点清扫路线。',
    zones: [
      { name: 'Research Lab', co2: 432, spl: 41, lux: 0, statusEn: 'Evening Hours', statusZh: '下班空场', actionEn: 'Safe to clean', actionZh: '安全全清', color: '#4F46E5', bg: '#E0E7FF' },
      { name: 'Innovation Center', co2: 458, spl: 42, lux: 0, statusEn: 'Evening Hours', statusZh: '下班空场', actionEn: 'Priority #1 (16 reports)', actionZh: '优先清扫（16次反馈）', color: '#4F46E5', bg: '#E0E7FF' },
      { name: 'Training Hub', co2: 422, spl: 40, lux: 0, statusEn: 'Evening Hours', statusZh: '下班空场', actionEn: 'Safe to clean', actionZh: '安全全清', color: '#4F46E5', bg: '#E0E7FF' },
      { name: 'Collaboration Space', co2: 417, spl: 40, lux: 0, statusEn: 'Evening Hours', statusZh: '下班空场', actionEn: 'Safe to clean', actionZh: '安全全清', color: '#4F46E5', bg: '#E0E7FF' },
    ],
  },
];

export function CleanZoneStage() {
  const lang = useLang();
  const [hovered, setHovered] = useState<string | null>('z1');
  const [slotIdx, setSlotIdx] = useState(2);
  const [showLiveEmbed, setShowLiveEmbed] = useState(false);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const diagramWrapRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [connectors, setConnectors] = useState<ZoneConnectorGeom[]>([]);

  const activeSlot = CLEANZONE_TIME_SLOTS[slotIdx] || CLEANZONE_TIME_SLOTS[0];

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

      {/* CleanZone-Native Interactive 24h Sensor Decision Simulator + Live Embedded D3 App */}
      <div className="space-y-8">
        <div className="rounded-2xl border border-[#CBD5E1] bg-white p-5 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E2E8F0] pb-5">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4F46E5]">
                FIG. 02.2 · {lang === 'zh' ? '24 小时传感决策规则模拟器（还原 script.js 逻辑）' : '24H SENSOR DECISION SIMULATOR (FROM LIVE SCRIPT.JS RULES)'}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#475569] sm:text-sm">
                {lang === 'zh'
                  ? '切换一天中的 5 个典型时段，观察 CleanZone 如何依据 CO2、噪声与光照组合实时判定每间房是否适合清扫。'
                  : 'Scrub across 5 daily office windows to see how CleanZone combines CO2, sound (dB), and light (lux) rules into cleaner-ready actions.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowLiveEmbed((v) => !v)}
              className="rounded-full border border-[#4F46E5] bg-[#EEF2FF] px-4 py-1.5 font-mono text-[11px] font-semibold text-[#4F46E5] transition-colors hover:bg-[#4F46E5] hover:text-white"
            >
              {showLiveEmbed
                ? lang === 'zh'
                  ? '收起实机 D3 看板'
                  : 'Hide Live D3 App'
                : lang === 'zh'
                  ? '▶ 在此加载真实 D3/Chart.js 看板'
                  : '▶ Embed Live D3/Chart.js App'}
            </button>
          </div>

          {/* 5 Time-Window Selector Pills */}
          <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="CleanZone time windows">
            {CLEANZONE_TIME_SLOTS.map((slot, i) => {
              const active = i === slotIdx;
              return (
                <button
                  key={slot.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSlotIdx(i)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-xs font-semibold transition-all ${
                    active
                      ? 'border-[#4F46E5] bg-[#4F46E5] text-white shadow-xs'
                      : 'border-[#CBD5E1] bg-[#F8FAFC] text-[#334155] hover:border-[#4F46E5]/50'
                  }`}
                >
                  <span className="tabular-nums">{slot.time}</span>
                  <span className="opacity-85">{lang === 'zh' ? slot.labelZh : slot.labelEn}</span>
                </button>
              );
            })}
          </div>

          {/* Live 4-Zone Sensor Telemetry Cards */}
          <div className="mt-5 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {activeSlot.zones.map((z) => (
              <div
                key={z.name}
                className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold"
                      style={{ backgroundColor: z.bg, color: z.color }}
                    >
                      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: z.color }} />
                      {lang === 'zh' ? z.statusZh : z.statusEn}
                    </span>
                  </div>
                  <p className="mt-2.5 font-display text-sm font-bold text-[#0F172A]">{z.name}</p>

                  <div className="mt-3 grid grid-cols-3 gap-1.5 rounded-xl border border-[#E2E8F0] bg-white p-2 text-center font-mono">
                    <div>
                      <p className="text-[9px] text-[#64748B]">CO2</p>
                      <p className="text-[11px] font-bold tabular-nums text-[#0F172A]">{z.co2}</p>
                    </div>
                    <div className="border-x border-[#F1F5F9]">
                      <p className="text-[9px] text-[#64748B]">SPL</p>
                      <p className="text-[11px] font-bold tabular-nums text-[#0F172A]">{z.spl}dB</p>
                    </div>
                    <div>
                      <p className="text-[9px] text-[#64748B]">LUX</p>
                      <p className="text-[11px] font-bold tabular-nums text-[#0F172A]">{z.lux}</p>
                    </div>
                  </div>
                </div>

                <p className="mt-3 font-mono text-[11px] font-semibold" style={{ color: z.color }}>
                  → {lang === 'zh' ? z.actionZh : z.actionEn}
                </p>
              </div>
            ))}
          </div>

          {/* Live Natural-Language Recommendation Banner */}
          <div className="mt-4 rounded-xl border border-[#C7D2FE] bg-[#EEF2FF]/70 px-4 py-3 text-xs leading-relaxed text-[#1E1B4B] sm:text-sm">
            <span className="mr-2 font-mono text-[10px] font-bold uppercase tracking-wider text-[#4F46E5]">
              {activeSlot.time} · INSIGHT
            </span>
            {lang === 'zh' ? activeSlot.summaryZh : activeSlot.summaryEn}
          </div>

          {/* Optional Embedded Real Working D3/Chart.js Dashboard */}
          {showLiveEmbed && (
            <div className="mt-5 overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white shadow-inner">
              <iframe
                src="/demos/cleanzone/index.html"
                title="CleanZone Insight Live D3/Chart.js Dashboard"
                className="h-[620px] w-full border-0"
              />
            </div>
          )}
        </div>

        {/* 3 Real Full Dashboard Views — Dual-Role Product Overview */}
        <div className="rounded-2xl border border-[#CBD5E1] bg-white p-5 sm:p-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4F46E5]">
              FIG. 02.3 · {lang === 'zh' ? '三大核心实机视图与双角色协同' : 'THREE CORE DASHBOARD VIEWS · DUAL-ROLE WORKFLOW'}
            </p>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
              {lang === 'zh' ? '点击任意图表放大检视' : 'CLICK ANY VIEW TO ZOOM'}
            </span>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {[
              {
                num: '01',
                img: '/images/projects/cleanzone/cleaning-schedule.webp',
                titleEn: 'Horizontal D3 Weekly Heatmap',
                titleZh: '横向 D3 周排班热力图',
                descEn: 'Maps Mon–Fri × 07:00–19:00 occupancy across color-coded cells so cleaning staff scan quiet service windows in seconds.',
                descZh: '按 Mon–Fri × 07:00–19:00 横向矩阵呈现各区空闲度，让保洁团队一眼锁定低打扰清扫窗口。',
              },
              {
                num: '02',
                img: '/images/projects/cleanzone/historical-trends.webp',
                titleEn: '4-Series Sensor & Suitability Trends',
                titleZh: '四曲线环境与适宜度趋势',
                descEn: 'Overlays CO2, sound (dB), complaints, and a composite Cleaning Suitability index so facility managers see why each slot scores high.',
                descZh: '同屏叠加 CO2、噪声、反馈频次与绿色“清洁适宜度”综合曲线，辅助运营经理掌握排班依据。',
              },
              {
                num: '03',
                img: '/images/projects/cleanzone/cleanliness-satisfaction.webp',
                titleEn: 'Zone Complaint & Priority Ranking',
                titleZh: '分区反馈频次与优先级排行',
                descEn: 'Ranks weekly raw complaint counts across all four office zones (Innovation Center leading at 16) for clear shift prioritization.',
                descZh: '按四区每周真实反馈次数直排（创新中心 16 次居首），让日常重点清扫目标一目了然。',
              },
            ].map((view) => (
              <figure
                key={view.num}
                data-zoom
                data-caption-en={`${view.titleEn} — ${view.descEn}`}
                data-caption-zh={`${view.titleZh} — ${view.descZh}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#4F46E5]/40 hover:bg-white hover:shadow-md"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-xl border border-[#E2E8F0] bg-white p-1.5">
                  <img
                    src={view.img}
                    alt={view.titleEn}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="mt-3.5 flex-1 px-1">
                  <span className="font-mono text-[10px] font-bold text-[#4F46E5]">VIEW {view.num}</span>
                  <h3 className="mt-1 font-display text-base font-bold text-[#0F172A]">
                    {lang === 'zh' ? view.titleZh : view.titleEn}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                    {lang === 'zh' ? view.descZh : view.descEn}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 03. MoonPhase (LUNE) — Pure Product Experience Showcase + Portrait Frames  */
/* -------------------------------------------------------------------------- */
const LUNE_PILLARS = [
  {
    id: 'inclusive',
    num: '01 · IDENTITY',
    tabZh: '01 · 多元身份与极简模式',
    tabEn: '01 · Inclusive & Simple',
    blobColor: '#DBC4FF',
    blobColor2: '#9FAFD9',
    titleEn: 'Inclusive Identity & Simplified Care Mode',
    titleZh: '包容多元身份与零压力极简关怀模式',
    descEn: 'Users choose or skip identity and role tags (diagnosed or supporter) at their own pace, with a dedicated Simplified Mode featuring voice-reading, large typography, and "?" plain-language explainers.',
    descZh: '支持自由多选或跳过身份与角色（体验者或支持者），内置语音朗读、大字号极简模式与医学词汇 “?” 白话释义，让不同认知与语言背景的人都能安心使用。',
    imgs: ['/images/projects/moonphase/v2-personalization.webp'],
  },
  {
    id: 'ai',
    num: '02 · AI CARE',
    tabZh: '02 · 温和 AI 边界倾听',
    tabEn: '02 · AI Boundary Care',
    blobColor: '#68B894',
    blobColor2: '#DBC4FF',
    titleEn: 'Non-Judgmental AI Listening with Healthy Boundaries',
    titleZh: '无评判 AI 情绪倾听与健康使用边界',
    descEn: 'Listens gently and distills raw thoughts into soft mood markers ("Empty · Irritated · Tired"), paired with rest reminders after extended chats so AI supports rather than replaces real human connection.',
    descZh: '在情绪低谷期提供无评判倾听并将倾诉提炼为柔和词标（疲惫、空落、易怒），同时在长时间对话后温和提醒休息，守住不替代真实人际关系的边界。',
    imgs: ['/images/projects/moonphase/v2-ai-boundary.webp'],
  },
  {
    id: 'community',
    num: '03 · COMMUNITY',
    tabZh: '03 · 共护社区与共鸣之声',
    tabEn: '03 · Co-Caring Community',
    blobColor: '#EE6C82',
    blobColor2: '#DBC4FF',
    titleEn: 'Co-Caring Community & Voices That Resonate Today',
    titleZh: '去点赞焦虑的共护社区与「今日共鸣之声」',
    descEn: 'Replaces popularity-driven likes with user-generated identity tags (#Caregiver, #Nonbinary) and a daily curated feed elevating authentic, first-time voices and bedtime anonymous sharing.',
    descZh: '打破流量点赞竞争，支持用户自由共创身份标签并在首页每日呈现「今日共鸣之声」，让真诚而安静的表达同样被看见。',
    imgs: ['/images/projects/moonphase/v2-community.webp', '/images/projects/moonphase/v2-feed.webp'],
  },
  {
    id: 'reality',
    num: '04 · CONNECTION',
    tabZh: '04 · 现实微联结任务卡',
    tabEn: '04 · Real-World Cards',
    blobColor: '#9FAFD9',
    blobColor2: '#68B894',
    titleEn: 'Opt-In Reality Support Task Cards',
    titleZh: '无连续打卡压力的现实微联结任务卡',
    descEn: 'Small, optional real-life micro-actions invite users gently back to supportive friends and calm daily grounding—never ranked, never mandatory, and free of streak-loss guilt.',
    descZh: '通过轻盈、非强制的日常小行动温和引导用户回到真实人际联结，不设排行榜、不搞连续打卡惩罚，只提供慢慢陪伴的温柔节奏。',
    imgs: ['/images/projects/moonphase/v2-connection-task.webp'],
  },
];

const MEI_DAY_MOMENTS = [
  {
    time: '08:30 · MORNING',
    titleEn: 'Soft-Mode Mood Calendar',
    titleZh: '晨间柔和模式预警',
    descEn: 'Waking up irritable, Mei sees her cycle entering a low-energy window and activates Soft Mode with one calm tap.',
    descZh: '清晨感到莫名低落时，周期日历温和提示进入低能量阶段，一键开启柔光低噪界面。',
  },
  {
    time: '14:15 · AFTERNOON',
    titleEn: 'Safe Venting & Soft Markers',
    titleZh: '午后安全倾诉与情绪词标',
    descEn: 'Feeling flat and overwhelmed, she vents freely to the AI companion, which reflects her state gently without clinical labels.',
    descZh: '午后疲惫时向 AI 自由倾诉，系统不贴病历标签，仅温柔归整为“疲惫、需要安静”的情绪词卡。',
  },
  {
    time: '19:40 · EVENING',
    titleEn: 'Anonymous Co-Care Stories',
    titleZh: '晚间共护社区与科学科普',
    descEn: 'Browsing peer stories and sharing an explainer article with a loved one helps her feel understood without exhausting explanations.',
    descZh: '在社区阅读相似经历，并将温和科普卡片转发给亲友，省去反复自证与解释的心力消耗。',
  },
  {
    time: '22:50 · BEDTIME',
    titleEn: 'Night Sky Anonymous Sharing',
    titleZh: '睡前「夜空寄语」舒缓陪伴',
    descEn: 'Before sleep, she sends one quiet sentence to the Night Sky and reads another gentle note—seen without social pressure.',
    descZh: '临睡前把一句心里话寄往夜空，读到陌生人同样温柔的只言片语，无社交负担地安心入睡。',
  },
];

/** Exported for `/projects/moonphase/process` (Iterations Page ONLY) */
export function MoonPhaseEthicalRoadmap() {
  return (
    <ScrollUnlockRoadmap
      figCode="PROCESS ROADMAP"
      titleEn="Ethical Co-Design Roadmap (Pop-Up → Workshops → v2.0)"
      titleZh="从校园快闪、两轮共创工坊到 v2.0 伦理重设计演进路线"
      accentColor="#6C5CE7"
      softBg="#FAF6FF"
      borderColor="#E9DDFF"
      stops={[
        {
          num: '01',
          tag: 'FIELD',
          titleEn: 'Campus Pop-Up',
          titleZh: '校园快闪墙',
          descEn: '25 passersby read anonymous PMDD experiences on our cardboard wall and left High-Five encouragement notes.',
          descZh: '25 位路人在纸板快闪墙阅读匿名 PMDD 经历并留下击掌鼓励贴纸，打破隐性羞耻。',
        },
        {
          num: '02',
          tag: 'WORKSHOP 1',
          titleEn: 'Metaphor Drawing',
          titleZh: '手绘情绪隐喻',
          descEn: 'Replaced cold medical questionnaires with cardboard drawing boards so participants could express cyclical shifts safely.',
          descZh: '用纸板画板替代冰冷的医疗症状表，让 7 位参与者用刺猬、过山车等隐喻自由表达。',
        },
        {
          num: '03',
          tag: 'SYNTHESIS',
          titleEn: 'Word Cards & Coding',
          titleZh: '词卡与主题编码',
          descEn: 'Clustered participant language into gentle UP / So-so / Down mood states instead of severity scores.',
          descZh: '提炼共创词卡与主题编码，将“症状严重度评分”改写为柔和的 UP / So-so / Down 状态语言。',
        },
        {
          num: '04',
          tag: 'PROTOTYPE',
          titleEn: 'LUNE v1.0',
          titleZh: 'LUNE 1.0 原型',
          descEn: 'Built initial community sharing, cyclical check-ins, and AI reflection flows in Figma.',
          descZh: '在 Figma 中完成初版周期日志、温和社区与 AI 陪伴倾听原型。',
        },
        {
          num: '05',
          tag: 'ETHICS',
          titleEn: 'Harm & Bias Audit',
          titleZh: '伦理风险审计',
          descEn: 'Audited v1 for dark patterns: share-for-points gamification created guilt, and unbounded AI chat risked over-reliance.',
          descZh: '反思发现初版隐患：转发积分与点赞机制制造情绪消费，无边界 AI 对话可能诱发依赖与隔离。',
        },
        {
          num: '06',
          tag: 'SHIP',
          titleEn: 'LUNE v2.0 Redesign',
          titleZh: 'LUNE 2.0 伦理定稿',
          descEn: 'Removed all streak pressure, added Simplified Mode, AI rest reminders, and Reality Support Task Cards.',
          descZh: '彻底移除打卡压力，新增多元身份与极简朗读模式、AI 休息边界提醒与现实联结任务卡。',
        },
      ]}
    />
  );
}

export function MoonPhaseStage() {
  const lang = useLang();
  const [stepIdx, setStepIdx] = useState(0);
  const cur = LUNE_PILLARS[stepIdx];

  return (
    <div className="relative overflow-hidden rounded-3xl border border-[#E9DDFF] bg-white p-6 sm:p-8">
      {/* Organic Watercolor Blobs */}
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
            {lang === 'zh' ? 'LUNE 核心产品体验 · 4 大关怀支柱' : 'LUNE CORE EXPERIENCE · 4 CARE PILLARS'}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {LUNE_PILLARS.map((s, i) => (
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
              {lang === 'zh' ? s.tabZh : s.tabEn}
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
          className="relative z-10 grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr]"
        >
          <div className="space-y-3">
            <span
              className="inline-block rounded-full px-3 py-1 font-mono text-[10px] font-bold text-[#1E1B2E]"
              style={{ backgroundColor: cur.blobColor }}
            >
              {cur.num}
            </span>
            <h2 className="font-display text-2xl font-bold text-[#1E1B2E] sm:text-3xl">
              {lang === 'zh' ? cur.titleZh : cur.titleEn}
            </h2>
            <p className="text-sm leading-relaxed text-[#4C4469] sm:text-base">
              {lang === 'zh' ? cur.descZh : cur.descEn}
            </p>
          </div>

          {/* Proper 9:16 Portrait Mobile Frames (zero vertical cropping!) */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            {cur.imgs.map((src) => (
              <figure
                key={src}
                data-zoom
                data-caption-en={cur.titleEn}
                data-caption-zh={cur.titleZh}
                className="w-[215px] overflow-hidden rounded-3xl border-2 border-[#E9DDFF] bg-[#FAF6FF] p-2 shadow-lg sm:w-[238px]"
              >
                <div className="aspect-[9/16] w-full overflow-hidden rounded-2xl bg-white">
                  <img src={src} alt={cur.titleEn} loading="lazy" decoding="async" className="h-full w-full object-contain" />
                </div>
              </figure>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Pure Product Care Principles + Emotional Metaphors + Day-in-the-Life Experience */}
      <div className="relative z-10 mt-10 space-y-8 border-t border-[#E9DDFF] pt-8">
        <CountUpStatBand
          accentColor="#6C5CE7"
          softBg="#FAF6FF"
          borderColor="#E9DDFF"
          stats={[
            { value: 4, labelEn: 'Core gentle care modules', labelZh: '四大核心温和陪伴模块' },
            { value: 2, labelEn: 'Dedicated perspectives: Self & Supporter', labelZh: '兼顾体验者与支持者双视角' },
            { value: 0, labelEn: 'Guilt-inducing streak timers or rankings', labelZh: '零连续打卡焦虑与点赞排行' },
            { value: 100, suffix: '%', labelEn: 'Opt-in sharing & identity autonomy', labelZh: '完全由用户自主掌控的分享边界' },
          ]}
        />

        {/* Anti-Stigma Emotional Metaphor Vocabulary */}
        <div>
          <p className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6C5CE7]">
            FIG. 03.1 · {lang === 'zh' ? '去污名化情绪视觉语言（替代冷冰冰的医疗量表）' : 'ANTI-STIGMA EMOTIONAL LANGUAGE (REPLACING CLINICAL SCORES)'}
          </p>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                img: '/images/projects/moonphase/metaphor-hedgehog.webp',
                tag: 'BOUNDARY',
                en: 'The Hedgehog — Protective shell during low-energy luteal days',
                zh: '刺猬隐喻 — 低能量期需要被尊重的“不社交保护壳”',
              },
              {
                img: '/images/projects/moonphase/metaphor-rabbit.webp',
                tag: 'SENSITIVITY',
                en: 'The Rabbit — Hyper-alert emotional signals needing calm language',
                zh: '兔子隐喻 — 高度敏感期的情绪波动需要极度温和的界面语气',
              },
              {
                img: '/images/projects/moonphase/metaphor-rollercoaster.webp',
                tag: 'CYCLICAL',
                en: 'The Rollercoaster — Rapid mood swings reframed without clinical blame',
                zh: '过山车隐喻 — 将剧烈情绪起伏去污名化、可视化而非贴病历标签',
              },
            ].map((m) => (
              <figure
                key={m.tag}
                data-zoom
                data-caption-en={m.en}
                data-caption-zh={m.zh}
                className="group overflow-hidden rounded-2xl border border-[#E9DDFF] bg-[#FAF6FF]/70 p-3 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-md"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-xl bg-white p-2">
                  <img src={m.img} alt={m.en} loading="lazy" decoding="async" className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.04]" />
                </div>
                <figcaption className="mt-3 px-1">
                  <span className="inline-block rounded-full bg-white px-2.5 py-0.5 font-mono text-[9px] font-bold tracking-wider text-[#6C5CE7]">
                    {m.tag}
                  </span>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4C4469]">
                    {lang === 'zh' ? m.zh : m.en}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Day-in-the-Life Gentle Experience Journey (From deco3000.pdf P2) */}
        <div className="rounded-2xl border border-[#E9DDFF] bg-[#FAF6FF]/75 p-5 sm:p-7">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6C5CE7]">
            FIG. 03.2 · {lang === 'zh' ? '典型一日温和陪伴体验（Mei 的一天）' : 'A DAY WITH MOONPHASE · MEI’S CALM JOURNEY'}
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MEI_DAY_MOMENTS.map((item) => (
              <div key={item.time} className="rounded-2xl border border-[#E9DDFF] bg-white p-4 shadow-xs">
                <p className="font-mono text-[10px] font-bold tracking-wider text-[#6C5CE7]">{item.time}</p>
                <h3 className="mt-2 font-display text-base font-bold text-[#1E1B2E]">
                  {lang === 'zh' ? item.titleZh : item.titleEn}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5A5278]">
                  {lang === 'zh' ? item.descZh : item.descEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 04. FitRealm — Authentic 60/30/10 Palette + True #lua Stage & Touchpoints  */
/* -------------------------------------------------------------------------- */
const FITREALM_COLUMNS = [
  { num: '01', name: 'SLATE VIOLET', hex: '#4F4F71', text: '#F5F5FA', share: '30% SECONDARY', ratio: '7.19:1 AAA' },
  { num: '02', name: 'PERIWINKLE', hex: '#8C95C4', text: '#1A1A1A', share: '30% SECONDARY', ratio: '7.21:1 AAA' },
  { num: '03', name: 'SOFT LILAC', hex: '#E2E5F4', text: '#1A1A1A', share: '60% SURFACE', ratio: '13.40:1 AAA' },
  { num: '04', name: 'MIST CANVAS', hex: '#F5F5FA', text: '#1A1A1A', share: '60% MAIN', ratio: '16.02:1 AAA' },
];

const FITREALM_CHAPTERS = [
  { id: 0, code: '01', en: 'PALETTE', zh: '四色体系', fig: 'FIG. 04.1', capEn: '60 / 30 / 10 COOL-TONE PALETTE', capZh: '60 / 30 / 10 官方冷调紫灰色板' },
  { id: 1, code: '02', en: 'WORDMARK', zh: '分割字标', fig: 'FIG. 04.2', capEn: 'WORDMARK IN FOUR COLOURS', capZh: '四色分割衬线字标' },
  { id: 2, code: '03', en: 'SLATE VIOLET', zh: '紫灰收束', fig: 'FIG. 04.3', capEn: 'COLLAPSING TO SIGNATURE VIOLET', capZh: '色带渐次收束至主紫灰' },
];

export function FitRealmStage({ figmaUrl }: { figmaUrl?: string }) {
  const lang = useLang();
  const runwayRef = useRef<HTMLDivElement | null>(null);
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const colRefs = useRef<(HTMLDivElement | null)[]>([]);
  const innerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const paletteSpecRefs = useRef<(HTMLDivElement | null)[]>([]);
  const subtitleRef = useRef<HTMLParagraphElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  const [activeBeat, setActiveBeat] = useState(0);
  const lastBeatRef = useRef(0);
  const [hoveredTouch, setHoveredTouch] = useState<number | null>(null);
  const [showProtoEmbed, setShowProtoEmbed] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let targetP = 0;
    let smoothP = 0;
    let rafId = 0;

    const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
    const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

    const readTarget = () => {
      const el = runwayRef.current;
      if (!el) return 0;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      return clamp01(-rect.top / scrollable);
    };

    const render = (p: number) => {
      const sticky = stickyRef.current;
      const vw = sticky ? sticky.clientWidth : window.innerWidth;

      // Smooth continuous phase curves (ZERO hard unmounts or jumps!)
      const paletteOut = 1 - easeOutCubic(clamp01((p - 0.14) / 0.14));
      const wordIn = easeOutCubic(clamp01((p - 0.16) / 0.16));
      const wordY = (1 - wordIn) * 28;
      const wordScale = 0.96 + wordIn * 0.04 + easeOutCubic(clamp01((p - 0.72) / 0.28)) * 0.07;
      const subIn = easeOutCubic(clamp01((p - 0.78) / 0.16));

      // Rightmost 3 columns glide smoothly rightward (0.46 -> 0.86) unmasking Slate Violet
      const collapses = [
        0,
        easeInOutCubic(clamp01((p - 0.7) / 0.16)),
        easeInOutCubic(clamp01((p - 0.59) / 0.16)),
        easeInOutCubic(clamp01((p - 0.48) / 0.16)),
      ];

      FITREALM_COLUMNS.forEach((_, idx) => {
        const colEl = colRefs.current[idx];
        const innerEl = innerRefs.current[idx];
        const wordEl = wordRefs.current[idx];
        const specEl = paletteSpecRefs.current[idx];

        const baseLeftPx = (idx * vw) / 4;
        const leftPx = idx === 0 ? 0 : baseLeftPx + (vw - baseLeftPx) * collapses[idx];

        if (colEl) {
          colEl.style.transform = `translate3d(${leftPx.toFixed(2)}px, 0, 0)`;
        }
        // Counter-translate inner viewport-width layer so every band's FITREALM stays pixel-locked dead-center!
        if (innerEl) {
          innerEl.style.width = `${vw}px`;
          innerEl.style.transform = `translate3d(${(-leftPx).toFixed(2)}px, 0, 0)`;
        }
        if (wordEl) {
          wordEl.style.opacity = wordIn.toFixed(3);
          wordEl.style.transform = `translate3d(0, ${wordY.toFixed(2)}px, 0) scale(${wordScale.toFixed(4)})`;
        }
        if (specEl) {
          specEl.style.opacity = paletteOut.toFixed(3);
          specEl.style.transform = `translate3d(0, ${((1 - paletteOut) * -18).toFixed(2)}px, 0)`;
        }
      });

      if (subtitleRef.current) {
        subtitleRef.current.style.opacity = subIn.toFixed(3);
        subtitleRef.current.style.transform = `translate3d(0, ${((1 - subIn) * 14).toFixed(2)}px, 0)`;
      }
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.max(0.05, p).toFixed(4)})`;
      }

      const nextBeat = p < 0.24 ? 0 : p < 0.58 ? 1 : 2;
      if (nextBeat !== lastBeatRef.current) {
        lastBeatRef.current = nextBeat;
        setActiveBeat(nextBeat);
      }
    };

    const tick = () => {
      targetP = readTarget();
      if (reduced) {
        smoothP = targetP;
      } else {
        smoothP += (targetP - smoothP) * 0.14;
        if (Math.abs(targetP - smoothP) < 0.0004) smoothP = targetP;
      }
      render(smoothP);
      if (Math.abs(targetP - smoothP) >= 0.0004) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const kick = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    targetP = readTarget();
    smoothP = targetP;
    render(smoothP);

    window.addEventListener('scroll', kick, { passive: true });
    window.addEventListener('resize', kick, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', kick);
      window.removeEventListener('resize', kick);
    };
  }, []);

  const ch = FITREALM_CHAPTERS[activeBeat];

  const scrollToBeat = (beatIdx: number) => {
    const el = runwayRef.current;
    if (!el) return;
    const targets = [0.05, 0.36, 0.92];
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const elTop = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: elTop + scrollable * targets[beatIdx],
      behavior: 'smooth',
    });
  };

  return (
    <div className="w-full space-y-14">
      {/* Butter-Smooth 60fps rAF-Lerped #lua 4-Band Stage (Pixel-locked per-band clipped FITREALM) */}
      <div ref={runwayRef} className="relative h-[260vh] w-full">
        <div
          ref={stickyRef}
          className="sticky top-0 h-[100svh] min-h-[540px] w-full overflow-hidden bg-[#4F4F71]"
        >
          <div className="relative h-full w-full">
            {FITREALM_COLUMNS.map((col, idx) => (
              <div
                key={col.num}
                ref={(el) => {
                  colRefs.current[idx] = el;
                }}
                style={{
                  backgroundColor: col.hex,
                  color: col.text,
                  width: idx === 0 ? '100%' : '25.2%',
                  zIndex: idx + 1,
                  willChange: 'transform',
                }}
                className="absolute top-0 bottom-0 left-0 overflow-hidden"
              >
                {/* Pixel-Locked Viewport-Centered Wordmark Clipped Strictly by This Column's Real Moving Edge */}
                <div
                  ref={(el) => {
                    innerRefs.current[idx] = el;
                  }}
                  aria-hidden={idx > 0}
                  style={{ willChange: 'transform' }}
                  className="pointer-events-none absolute top-0 left-0 flex h-full items-center justify-center select-none"
                >
                  <span
                    ref={(el) => {
                      wordRefs.current[idx] = el;
                    }}
                    className="block py-[0.22em] font-art uppercase tracking-tight"
                    style={{
                      color: col.text,
                      fontSize: 'clamp(3.8rem, 12.8vw, 11.5rem)',
                      lineHeight: 0.95,
                      opacity: 0,
                      willChange: 'transform, opacity',
                    }}
                  >
                    FITREALM
                  </span>
                </div>

                {/* Column Center Palette Spec (Fades smoothly out as FITREALM fades in) */}
                <div
                  ref={(el) => {
                    paletteSpecRefs.current[idx] = el;
                  }}
                  style={{
                    width: idx === 0 ? '25%' : '100%',
                    willChange: 'transform, opacity',
                  }}
                  className="pointer-events-none relative z-10 flex h-full flex-col items-center justify-center px-2 text-center"
                >
                  <p className="font-mono text-[10px] font-bold opacity-80 sm:text-xs">{col.share}</p>
                  <p className="mt-1 font-art text-4xl sm:text-6xl">{col.num}</p>
                  <p className="mt-1 font-mono text-[10px] font-semibold sm:text-[11px]">{col.ratio}</p>
                </div>

                {/* Bottom-Left Swatch Spec */}
                <div className="pointer-events-none absolute bottom-16 left-3 z-10 font-mono text-[10px] leading-relaxed tracking-wider sm:left-6 sm:text-[11px]">
                  <p className="opacity-70">{col.num}</p>
                  <p className="font-bold">{col.name}</p>
                  <p className="opacity-85">{col.hex}</p>
                </div>

                {idx > 0 && (
                  <span aria-hidden="true" className="pointer-events-none absolute top-0 bottom-0 left-0 w-px bg-black/8" />
                )}
              </div>
            ))}
          </div>

          {/* Final Collapse Subtitle (Fades smoothly in over Slate Violet) */}
          <p
            ref={subtitleRef}
            style={{ opacity: 0, willChange: 'transform, opacity' }}
            className="pointer-events-none absolute top-[66%] left-1/2 z-20 -translate-x-1/2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.22em] text-[#E2E5F4] sm:text-xs"
          >
            60% #F5F5FA · 30% #8C95C4 / #4F4F71 · 10% #1A1A1A
          </p>

          {/* Top-Left Figure Pill */}
          <div className="pointer-events-none absolute top-20 left-5 z-20 flex flex-wrap items-center gap-3 sm:left-8">
            <span className="bg-white px-3 py-1 font-mono text-[11px] font-bold tracking-widest text-[#1A1A1A] shadow-sm">
              {ch.fig}
            </span>
            <span className="rounded-full bg-[#4F4F71]/85 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.16em] text-white backdrop-blur-sm">
              {lang === 'zh' ? ch.capZh : ch.capEn}
            </span>
          </div>

          {/* Top-Right Live Figma Prototype Link */}
          {figmaUrl && (
            <a
              href={figmaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute top-20 right-5 z-20 rounded-full bg-white px-4 py-1.5 font-mono text-[11px] font-semibold text-[#4F4F71] shadow-md transition-transform hover:-translate-y-0.5 sm:right-8"
            >
              {lang === 'zh' ? '新窗口体验 Figma 原型 ↗' : 'Play Figma Prototype ↗'}
            </a>
          )}

          {/* Top-Center Horizontal Chapter Selector (Aligned with top pills, zero overlap with any column text) */}
          <div className="absolute top-20 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-1 rounded-full bg-[#4F4F71]/92 p-1 font-mono text-[10px] text-white/75 shadow-lg backdrop-blur-md lg:inline-flex">
            {FITREALM_CHAPTERS.map((item) => {
              const isAct = item.id === activeBeat;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToBeat(item.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 transition-all ${
                    isAct ? 'bg-white font-bold text-[#4F4F71] shadow-xs' : 'font-normal text-white/75 hover:text-white'
                  }`}
                >
                  <span>{item.code}</span>
                  <span>{lang === 'zh' ? item.zh : item.en}</span>
                </button>
              );
            })}
          </div>

          {/* Bottom SCROLL Progress Bar */}
          <div className="pointer-events-none absolute right-5 bottom-5 left-5 z-20 sm:right-8 sm:left-8">
            <p className="mb-2 font-mono text-[10px] font-bold tracking-[0.2em] text-white/85">SCROLL</p>
            <div className="h-[1.5px] w-full bg-white/25">
              <div
                ref={progressBarRef}
                className="h-full origin-left bg-white"
                style={{ transform: 'scaleX(0.05)', willChange: 'transform' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Generous Asymmetric Product Touchpoints Showcase */}
      <div className="mx-auto max-w-6xl space-y-10 px-5 sm:px-8">
        <div>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4F4F71]">
                FIG. 04.4 · {lang === 'zh' ? '核心产品界面与体验触点' : 'CORE PRODUCT TOUCHPOINTS'}
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-black tracking-tight text-[#1A1A1A] sm:text-4xl">
                {lang === 'zh' ? '首页衣橱、前置隐私拍照引导与 AR 虚拟试衣间' : 'Storefront, Upfront Privacy & AR Fitting Studio'}
              </h2>
            </div>
            {figmaUrl && (
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowProtoEmbed((v) => !v)}
                  className="rounded-full border border-[#4F4F71] bg-white px-4 py-2 font-mono text-xs font-semibold text-[#4F4F71] transition-colors hover:bg-[#4F4F71] hover:text-white"
                >
                  {showProtoEmbed
                    ? lang === 'zh'
                      ? '收起内嵌 Figma 原型'
                      : 'Hide Embedded Prototype'
                    : lang === 'zh'
                      ? '▶ 在此直接试玩 Figma 原型'
                      : '▶ Play Figma Prototype Inline'}
                </button>
                <a
                  href={figmaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#4F4F71] px-4 py-2 font-mono text-xs font-semibold text-[#F5F5FA] transition-colors hover:bg-[#1A1A1A]"
                >
                  {lang === 'zh' ? '新窗口打开 Figma ↗' : 'Open in Figma ↗'}
                </a>
              </div>
            )}
          </div>

          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            {/* Left Square-Matched Hero Mockup */}
            <figure
              data-zoom
              data-caption-en="01 · Storefront & Saved Models (WCAG AAA 60/30/10 Home)"
              data-caption-zh="01 · 首页衣橱与既往模型入口（WCAG AAA 60/30/10）"
              onMouseEnter={() => setHoveredTouch(0)}
              onMouseLeave={() => setHoveredTouch(null)}
              className={`group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#D7DCF0] bg-white p-4 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl ${
                hoveredTouch !== null && hoveredTouch !== 0 ? 'opacity-50 scale-[0.985]' : 'opacity-100'
              }`}
            >
              <div className="aspect-square overflow-hidden rounded-2xl bg-[#F5F5FA]">
                <img
                  src="/images/projects/fitrealm/mockup-home-cropped.webp"
                  alt="FitRealm WCAG AAA Home Screen on Marble Stand"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-4 flex items-center justify-between gap-3 px-1">
                <div>
                  <span className="font-mono text-[10px] font-bold tracking-widest text-[#4F4F71]">01 / 03</span>
                  <p className="font-display text-lg font-bold text-[#1A1A1A]">
                    {lang === 'zh' ? '首页衣橱与既往模型入口' : 'Storefront & Saved Models'}
                  </p>
                </div>
                <span className="rounded-full bg-[#F5F5FA] px-3 py-1 font-mono text-[10px] font-semibold text-[#4F4F71]">
                  Click to zoom ↗
                </span>
              </figcaption>
            </figure>

            {/* Right Stacked Cards — Matched Aspect Ratios, Pure Product Features */}
            <div className="grid gap-6">
              <figure
                data-zoom
                data-caption-en="02 · Upfront Camera Privacy & Guided Full-Body Upload"
                data-caption-zh="02 · 前置相机隐私说明与正反拍照指引"
                onMouseEnter={() => setHoveredTouch(1)}
                onMouseLeave={() => setHoveredTouch(null)}
                className={`group overflow-hidden rounded-3xl border border-[#D7DCF0] bg-white p-4 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl ${
                  hoveredTouch !== null && hoveredTouch !== 1 ? 'opacity-50 scale-[0.985]' : 'opacity-100'
                }`}
              >
                <div className="aspect-[16/9] overflow-hidden rounded-2xl bg-[#F5F5FA]">
                  <img
                    src="/images/projects/fitrealm/mockup-upload-cropped.webp"
                    alt="FitRealm Body Upload Guidance Mockup"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="mt-3.5 flex items-center justify-between gap-3 px-1">
                  <div>
                    <span className="font-mono text-[10px] font-bold tracking-widest text-[#4F4F71]">02 / 03</span>
                    <p className="font-display text-lg font-bold text-[#1A1A1A]">
                      {lang === 'zh' ? '前置拍照隐私引导与模型管理' : 'Upfront Privacy & Guided Body Upload'}
                    </p>
                  </div>
                  <span className="font-mono text-[10px] text-[#4F4F71]">Privacy-First</span>
                </figcaption>
              </figure>

              <div
                onMouseEnter={() => setHoveredTouch(2)}
                onMouseLeave={() => setHoveredTouch(null)}
                className={`group grid items-center gap-4 overflow-hidden rounded-3xl border border-[#D7DCF0] bg-white p-4 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl sm:grid-cols-[0.44fr_0.56fr] ${
                  hoveredTouch !== null && hoveredTouch !== 2 ? 'opacity-50 scale-[0.985]' : 'opacity-100'
                }`}
              >
                <figure
                  data-zoom
                  data-caption-en="03 · AR Virtual Fitting Studio Preview"
                  data-caption-zh="03 · AR 虚拟试衣间实景预览"
                  className="mx-auto aspect-[3/4] w-full max-w-[190px] overflow-hidden rounded-2xl bg-[#F5F5FA]"
                >
                  <img
                    src="/images/projects/fitrealm/orig/ar-room.webp"
                    alt="FitRealm AR Fitting Room"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </figure>
                <div className="space-y-3 px-1">
                  <span className="font-mono text-[10px] font-bold tracking-widest text-[#4F4F71]">03 / 03 · AR STUDIO</span>
                  <p className="font-display text-xl font-bold text-[#1A1A1A]">
                    {lang === 'zh' ? 'AR 虚拟试衣与多体型实时预览' : 'AR Try-On Room & Silhouette Preview'}
                  </p>
                  <p className="text-xs leading-relaxed text-[#5B5A6B] sm:text-sm">
                    {lang === 'zh'
                      ? '结合专属 AI 身材模型与一键收藏历史记录，实时预览不同版型上身轮廓，降低跨品牌网购退换顾虑。'
                      : 'Pairs saved personal AI body models with instant favorites and history so shoppers compare silhouettes accurately before checkout.'}
                  </p>
                  <div className="flex gap-2 pt-1">
                    {['/images/projects/fitrealm/orig/prod-black-dress.webp', '/images/projects/fitrealm/orig/prod-linen.webp', '/images/projects/fitrealm/orig/prod-floral-dress.webp'].map((src) => (
                      <div key={src} className="aspect-[3/4] w-12 overflow-hidden rounded-lg border border-[#D7DCF0] bg-[#F5F5FA]">
                        <img src={src} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {showProtoEmbed && figmaUrl && (
            <div className="mt-6 overflow-hidden rounded-3xl border border-[#D7DCF0] bg-white p-3 shadow-md">
              <iframe
                src={`https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(figmaUrl)}`}
                title="FitRealm Interactive Figma Prototype"
                allowFullScreen
                className="h-[820px] w-full rounded-2xl border-0"
              />
            </div>
          )}
        </div>

        {/* Verified Official 60/30/10 WCAG AAA Contrast Lab (Exact ratios from wcag-golden-ratio.webp, ZERO green!) */}
        <SwatchContrastFlood
          figCode="FIG. 04.5"
          titleEn="Official 60/30/10 WCAG AAA Contrast Lab"
          titleZh="官方 60/30/10 无障碍对比度实验室（与验证图一致）"
          borderColor="#D7DCF0"
          swatches={[
            {
              name: 'Mist Canvas',
              hex: '#F5F5FA',
              fg: '#4F4F71',
              roleEn: '60% Main Color — calm editorial ground letting garments stand out',
              roleZh: '60% 主画布色——克制的浅雾冷白让服装主体更聚焦',
              ratio: 7.19,
              grade: 'AAA',
              pairLabel: '#4F4F71 on #F5F5FA',
            },
            {
              name: 'Periwinkle',
              hex: '#8C95C4',
              fg: '#000000',
              roleEn: '30% Secondary Color — interactive cards, favorites & sliders',
              roleZh: '30% 辅助色——交互卡片、收藏图标与体型滑块',
              ratio: 7.21,
              grade: 'AAA',
              pairLabel: '#000000 on #8C95C4',
            },
            {
              name: 'Slate Violet',
              hex: '#4F4F71',
              fg: '#F5F5FA',
              roleEn: '30% Secondary Deep — active navigation & primary brand labels',
              roleZh: '30% 深紫灰辅色——选中状态与核心品牌标签',
              ratio: 7.19,
              grade: 'AAA',
              pairLabel: '#F5F5FA on #4F4F71',
            },
            {
              name: 'Soft Lilac',
              hex: '#E2E5F4',
              fg: '#1A1A1A',
              roleEn: '10% Ink Accent Pair — #1A1A1A on #F5F5FA reaches 16.02:1 AAA',
              roleZh: '10% 墨色强调搭配（#1A1A1A 配浅底对比度达 16.02:1 AAA）',
              ratio: 16.02,
              grade: 'AAA',
              pairLabel: '#1A1A1A on #F5F5FA',
            },
          ]}
        />

        <InteractiveTypeSpecimen
          figCode="FIG. 04.6"
          fontName="Satoshi / Inter"
          sampleEn="Try silhouettes with confidence — upfront camera consent and WCAG AAA legibility."
          sampleZh="自信预览上身版型——前置相机隐私说明与全链路 WCAG AAA 高可读性。"
          accentColor="#4F4F71"
          borderColor="#D7DCF0"
        />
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
    img: '/images/projects/bus-station/pin-3-smile-printer.webp',
    titleEn: '03 · Smile Cartoon Printer',
    titleZh: '03 · 微笑卡通打印机',
    descEn: 'Captures smiling expressions on camera and prints personalized cartoon keepsake cards within seconds to brighten delayed waits.',
    descZh: '镜头捕捉通勤者的微笑瞬间，数秒内自动生成并打印趣味卡通卡片留念，把焦躁候车转化为惊喜时刻。',
  },
  {
    id: 4,
    x: '86%',
    y: '80%',
    img: '/images/projects/bus-station/pin-4-kickpad.webp',
    titleEn: '04 · "kick me" Vent Kick Pad',
    titleZh: '04 · "kick me" 高回弹发泄踢垫',
    descEn: 'Cushioned lower pad with high-elasticity absorption converting late-bus frustration into safe physical stress release.',
    descZh: '底部高回弹缓冲踢垫安全吸收踢击力度，把晚点烦躁直接转化为痛快的肢体情绪释放。',
  },
  {
    id: 5,
    x: '76%',
    y: '55%',
    img: '/images/projects/bus-station/pin-5-bigscreen.webp',
    titleEn: '05 · Balloon Blasting Big Screen',
    titleZh: '05 · 双人气球对战大屏与打气筒',
    descEn: 'Head-to-head digital balloon inflation screen paired with dual physical pumps turning waiting strangers into playful teammates.',
    descZh: '双人竞赛大屏实时显示膨胀进度，配合双实体打气筒制造轻松互动，让陌生通勤者忘却等待时间。',
  },
  {
    id: 6,
    x: '94%',
    y: '56%',
    img: '/images/projects/bus-station/pin-6-side-3d.webp',
    titleEn: '06 · Side Quiet Decompression Wall',
    titleZh: '06 · 侧面静谧解压玩具墙（内向者专区）',
    descEn: 'Semi-private tactile side panel designed for introverted commuters, stocked with reusable eco bubble-fidgets, slow-rebound squishies, and one-handed spinners.',
    descZh: '专为内向通勤者打造的侧面半私密触觉区，集成可循环环保按压气泡、慢回弹捏捏乐与单手解压陀螺。',
  },
];

const BUS_EVOLUTION = [
  {
    code: '01',
    tagEn: 'WHITE SHELL',
    tagZh: '纯白体块',
    tint: '#F7F7FA',
    chipBg: '#E5E7EB',
    chipFg: '#22211F',
    img: '/images/projects/bus-station/render-v1-white.webp',
    titleEn: 'Stage 01 · Monochrome Structural Form',
    titleZh: '阶段 01 · 纯白候车亭体块与功能分区',
    descEn: 'Initial Rhino 3D massing establishing the cantilevered roof, detached arrival totem, dual displays, pump tray, and right-wall tactile pegboard.',
    descZh: '初版 Rhino 3D 建模确立悬挑顶棚、独立到站灯柱、双交互屏、双打气筒托盘与右侧减压洞洞板分区。',
  },
  {
    code: '02',
    tagEn: 'PASTEL MINT',
    tagZh: '薄荷绿试色',
    tint: '#EFF9F4',
    chipBg: '#C6EFE0',
    chipFg: '#134E3A',
    img: '/images/projects/bus-station/render-v2-mint.webp',
    titleEn: 'Stage 02 · Calming Mint Palette Trial',
    titleZh: '阶段 02 · 舒缓薄荷绿配色测试',
    descEn: 'Tested pastel mint walls and aqua framing for visual calmness, but street-visibility review showed low contrast against Sydney overcast skies.',
    descZh: '尝试柔和薄荷绿墙面与冰蓝框架以缓解焦虑，但街道远距可视性评审发现其在阴雨天对比度不足。',
  },
  {
    code: '03',
    tagEn: 'AMBER TRIM',
    tagZh: '琥珀导视过渡',
    tint: '#FBF6E8',
    chipBg: '#F3DC9B',
    chipFg: '#22211F',
    img: '/images/projects/bus-station/render-v3-amber-accent.webp',
    titleEn: 'Stage 03 · Ochre Totem & Live Timetable',
    titleZh: '阶段 03 · 琥珀导视柱与踢垫引入',
    descEn: 'Introduced warm ochre accent framing, real bus timetable status badges on the totem, coral pump tray, and the initial side stress-relief kick box.',
    descZh: '引入暖琥珀灯柱与顶棚镶边，加入实时公交到站状态栏、珊瑚色打气筒托盘及初版侧面踢垫。',
  },
  {
    code: '04',
    tagEn: 'FINAL #FFB400',
    tagZh: '终版琥珀黄',
    tint: '#FFF8E3',
    chipBg: '#FFB400',
    chipFg: '#22211F',
    img: '/images/projects/bus-station/rhino-front.webp',
    titleEn: 'Stage 04 · Official #FFB400 & #22211F Final',
    titleZh: '阶段 04 · 官方琥珀黄 #FFB400 与暖炭黑终版',
    descEn: 'Locked #FFB400 (vitality & dopamine warmth, Jonauskaite et al., 2018) paired with #22211F roof/totem, live LED countdown marquee, and labeled "kick me" pad.',
    descZh: '定稿官方琥珀黄 #FFB400（情绪心理学活力暖色）搭配暖炭黑 #22211F 顶棚灯柱、红色 LED 到站屏与 “kick me” 减压踢垫。',
  },
];

/** Exported for `/projects/bus-station/process` (Iterations Page ONLY) — defaults to Stage 01 Pure White! */
export function BusRhinoEvolutionStepper() {
  const lang = useLang();
  const [evoIdx, setEvoIdx] = useState(0);
  const evo = BUS_EVOLUTION[evoIdx];

  return (
    <div
      style={{ backgroundColor: evo.tint }}
      className="overflow-hidden rounded-3xl border border-[#F0E4C4] p-6 transition-colors duration-500 sm:p-8"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D97706]">
            RHINO 3D · {lang === 'zh' ? '四轮体块与配色演进（默认从纯白起步 · 点击切换阶段）' : '4-STAGE COLOR & FORM EVOLUTION (STARTS FROM PURE WHITE)'}
          </p>
          <h3 className="mt-1 font-display text-2xl font-bold text-[#22211F]">
            {lang === 'zh' ? evo.titleZh : evo.titleEn}
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5 rounded-full border border-[#F0E4C4] bg-white/90 p-1">
          {BUS_EVOLUTION.map((st, idx) => {
            const active = idx === evoIdx;
            return (
              <button
                key={st.code}
                type="button"
                onClick={() => setEvoIdx(idx)}
                style={active ? { backgroundColor: st.chipBg, color: st.chipFg } : undefined}
                className={`rounded-full px-3 py-1 font-mono text-[11px] font-bold transition-all ${
                  active ? 'shadow-xs' : 'text-[#5C5852] hover:text-[#22211F]'
                }`}
              >
                {st.code} · {lang === 'zh' ? st.tagZh : st.tagEn}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid items-center gap-6 lg:grid-cols-[1.25fr_0.75fr]">
        <AnimatePresence mode="wait">
          <motion.figure
            key={evo.code}
            data-zoom
            data-caption-en={evo.titleEn}
            data-caption-zh={evo.titleZh}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24 }}
            className="overflow-hidden rounded-2xl border border-[#F0E4C4] bg-white p-3 shadow-sm"
          >
            <div className="aspect-[16/10] overflow-hidden rounded-xl bg-[#FAF9F6]">
              <img src={evo.img} alt={evo.titleEn} className="h-full w-full object-contain" />
            </div>
          </motion.figure>
        </AnimatePresence>

        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-[#4A4640] sm:text-base">
            {lang === 'zh' ? evo.descZh : evo.descEn}
          </p>
          <div className="grid grid-cols-4 gap-2">
            {BUS_EVOLUTION.map((st, idx) => (
              <button
                key={st.code}
                type="button"
                onClick={() => setEvoIdx(idx)}
                className={`overflow-hidden rounded-xl border bg-white p-1 transition-all ${
                  idx === evoIdx ? 'border-[#22211F] ring-2 ring-[#FFB400]' : 'border-[#F0E4C4] opacity-70 hover:opacity-100'
                }`}
              >
                <img src={st.img} alt={st.tagEn} loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-lg object-cover" />
                <span className="mt-1 block font-mono text-[9px] font-bold text-[#22211F]">{st.code}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function BusStationStage() {
  const lang = useLang();
  const [pinId, setPinId] = useState(1);
  const cur = BUS_PINS.find((p) => p.id === pinId) || BUS_PINS[0];

  return (
    <div className="space-y-8">
      {/* Live LED Marquee + Spinning 3D + */}
      <div className="flex items-center justify-between gap-4 overflow-hidden rounded-2xl border border-[#22211F] bg-[#22211F] px-4 py-3 text-[#FFB400]">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FFB400] font-display text-xl font-black text-[#22211F] animate-[spin_8s_linear_infinite]">
          +
        </div>
        <div className="flex-1 overflow-hidden">
          <p className="whitespace-nowrap font-mono text-xs font-bold tracking-[0.2em] uppercase animate-pulse">
            BUS 370 WILL ARRIVE IN 5 MINUTES · EMOTIONAL FIRST AID KIT · SYDNEY TRANSIT SHELTER
          </p>
        </div>
      </div>

      {/* Commuter Context & Spatial Highlights Band */}
      <CountUpStatBand
        accentColor="#D97706"
        softBg="#FFF9EE"
        borderColor="#F0E4C4"
        stats={[
          { value: 90.7, decimals: 1, suffix: '%', labelEn: 'Commuters reporting wait impatience', labelZh: '受访通勤者表示候车焦躁不安' },
          { value: 95.3, decimals: 1, suffix: '%', labelEn: 'Default to passive phone scrolling at stops', labelZh: '候车时默认低头刷手机消磨时间' },
          { value: 69.9, decimals: 1, suffix: '%', labelEn: 'TfNSW Sydney bus on-time baseline', labelZh: '悉尼 TfNSW 公交准点率基准' },
          { value: 6, labelEn: 'Tactile & digital stress-relief modules', labelZh: '六大实体触觉与数字交互模块' },
        ]}
      />

      {/* Interactive 1–6 Pins + Clean Final Module Preview */}
      <div className="rounded-3xl border border-[#F0E4C4] bg-white p-6 sm:p-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#22211F]">
            FIG. 05.1 · {lang === 'zh' ? 'RHINO 3D 六大模块标点导览（点击 1–6 查看对应功能）' : 'SHELTER MODULES (CLICK 1–6 TO INSPECT EACH FEATURE)'}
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
                key={cur.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#22211F] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#FFB400]">
                    MODULE 0{cur.id}
                  </span>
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
                      <img src={cur.img} alt={cur.titleEn} loading="lazy" decoding="async" className="h-full w-full object-contain" />
                    </div>
                  </figure>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* NEW FIG. 05.2 — Dual-Personality Spatial Architecture & Exhibition Overview (Pure Intro!) */}
      <div className="rounded-3xl border border-[#F0E4C4] bg-[#FFF9EE]/80 p-6 sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D97706]">
              FIG. 05.2 · {lang === 'zh' ? '双人格空间分区与全貌展板' : 'DUAL-PERSONALITY SPATIAL ARCHITECTURE & OVERVIEW'}
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold text-[#22211F]">
              {lang === 'zh' ? '正面社交解压广场 × 侧面内向者静谧触觉角' : 'Front Social Play Arena × Side Quiet Tactile Sanctuary'}
            </h3>
          </div>
          <span className="rounded-full border border-[#22211F]/15 bg-white px-3 py-1 font-mono text-[10px] font-bold text-[#22211F]">
            WEATHERPROOF METAL · ECO FIDGETS
          </span>
        </div>

        <div className="grid items-center gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <figure
            data-zoom
            data-caption-en="Emotional First Aid Kit — Final Exhibition Overview Poster"
            data-caption-zh="Emotional First Aid Kit 候车减压装置终版展板"
            className="overflow-hidden rounded-2xl border border-[#F0E4C4] bg-white p-2.5 shadow-sm"
          >
            <div className="aspect-[1600/1123] overflow-hidden rounded-xl bg-[#FFFDF7]">
              <img
                src="/images/projects/bus-station/poster-a4.webp"
                alt="Emotional First Aid Kit Exhibition Poster"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          </figure>

          <div className="space-y-4">
            <div className="rounded-2xl border border-[#F0E4C4] bg-white p-5">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#D97706]">
                ZONE A · {lang === 'zh' ? '正面活跃互动区' : 'FRONT SOCIAL ARENA'}
              </span>
              <h4 className="mt-1.5 font-display text-lg font-bold text-[#22211F]">
                {lang === 'zh' ? '释放压力、打破沉默的趣味交互' : 'Playful Catharsis & Instant Arrival Clarity'}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5C5852] sm:text-sm">
                {lang === 'zh'
                  ? '集成了双人气球充气竞赛屏、高回弹 “kick me” 踢垫与微笑卡通打印机，上方配有声画同步的实时公交倒计时灯柱，边玩边等绝不误车。'
                  : 'Combines dual-pump balloon racing, a cushioned “kick me” pad, and the Smile Cartoon Printer under an audio-visual arrival totem so commuters unwind without missing a bus.'}
              </p>
            </div>

            <div className="rounded-2xl border border-[#F0E4C4] bg-white p-5">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#22211F]">
                ZONE B · {lang === 'zh' ? '侧面静谧触觉区' : 'SIDE INTROVERT SANCTUARY'}
              </span>
              <h4 className="mt-1.5 font-display text-lg font-bold text-[#22211F]">
                {lang === 'zh' ? '照顾内向通勤者的私密减压角落' : 'Private One-Handed Tactile Grounding'}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5C5852] sm:text-sm">
                {lang === 'zh'
                  ? '面向不愿在公共视线中央互动的内向者，侧面配置可循环环保按压气泡、慢回弹捏捏乐与单手平衡陀螺，配合高强度全天候金属支架持久耐用。'
                  : 'Tucked on the side wall for commuters preferring quiet solitude: reusable eco bubble-fidgets, slow-rebound squishies, and balanced spinners housed in a weatherproof metal frame.'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Verified Appendix Color Contrast Spec (Exact 11.10:1 from color-spec.webp) */}
      <SwatchContrastFlood
        figCode="FIG. 05.3"
        titleEn="Verified Shelter Palette & Contrast Spec (Appendix)"
        titleZh="官方候车亭配色与 11.10:1 无障碍对比度验证"
        borderColor="#F0E4C4"
        swatches={[
          {
            name: 'Dopamine Amber',
            hex: '#FFB400',
            fg: '#200000',
            roleEn: 'Primary shelter body — vitality & warmth (Jonauskaite et al., 2018)',
            roleZh: '候车亭主墙面色——传递活力与积极唤醒情绪（附对比度实测）',
            ratio: 11.1,
            grade: 'AAA',
            pairLabel: '#200000 on #FFB400',
          },
          {
            name: 'Shelter Charcoal',
            hex: '#22211F',
            fg: '#FFB400',
            roleEn: 'Secondary frame — arrival totem, cantilevered roof & LED ticker',
            roleZh: '辅助结构色——到站灯柱、悬挑顶棚与 LED 滚动屏底色',
            ratio: 9.85,
            grade: 'AAA',
            pairLabel: '#FFB400 on #22211F',
          },
          {
            name: 'Warm Paper',
            hex: '#FFFDF7',
            fg: '#22211F',
            roleEn: 'Signage & story surface keeping commuter prompts approachable',
            roleZh: '站内信息与图文背景底色，保持明亮亲和的可读性',
            ratio: 15.72,
            grade: 'AAA',
            pairLabel: '#22211F on #FFFDF7',
          },
          {
            name: 'Deep Espresso Ink',
            hex: '#200000',
            fg: '#FFB400',
            roleEn: 'Verified small & large text ink passing 4.5/5 WCAG contrast audit',
            roleZh: '验证报告实测正文墨色，小字与大标题均达 AAA 级可读标准',
            ratio: 11.1,
            grade: 'AAA',
            pairLabel: '#200000 on #FFB400',
          },
        ]}
      />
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
    titleEn: '1194×834 Landscape In-Car Cockpit',
    titleZh: '1194×834 横屏车载 iPad 驾驶舱界面',
    descEn: 'Engineered as a landscape split-view with dark icon rail and angled bay picker so the tablet sits low without blocking windshield sightlines.',
    descZh: '采用 1194×834 横屏双栏与左侧深色快捷栏布局，自然贴合车内中控视野，不遮挡前风挡视线。',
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

const PARKIO_JOURNEY = [
  {
    code: '01',
    pill: 'WELCOME',
    surface: 'iPhone',
    orientation: 'portrait' as const,
    img: '/images/projects/parkio/screen-welcome.webp',
    titleEn: 'Calm Mint Onboarding',
    titleZh: '薄荷绿低压力启动页',
    descEn: 'Greets drivers with a crisp single-tap entry point and friendly 3D vehicle motif for immediate bay lookup.',
    descZh: '以清新薄荷渐变与 3D 小车视觉打造轻快入口，让驾驶者出发前一键进入寻位流程。',
  },
  {
    code: '02',
    pill: 'DISCOVER',
    surface: 'iPhone',
    orientation: 'portrait' as const,
    img: '/images/projects/parkio/mobile-home-clean.webp',
    titleEn: 'Map & Nearby Cards',
    titleZh: '周边地图与实时价格卡',
    descEn: 'Live pin density, Sydney Uni & CBD photo cards, and high-contrast lime-highlighted bottom dock.',
    descZh: '直观展示周边绿色 P 标点、地标停车场价格卡与高对比度荧光黄底栏状态。',
  },
  {
    code: '03',
    pill: 'INSPECT',
    surface: 'iPhone',
    orientation: 'portrait' as const,
    img: '/images/projects/parkio/screen-detail.webp',
    titleEn: 'Transparent Pricing & Reviews',
    titleZh: '透明计费与真实车友评价',
    descEn: 'Surfaces $15.00 AUD/h rates, opening hours, smart-parking tags, and peer reviews before booking.',
    descZh: '预订前透明呈现小时费率、营业时间、智慧车场标签与真实用户评分。',
  },
  {
    code: '04',
    pill: 'BOOK',
    surface: 'iPad 1194×834',
    orientation: 'landscape' as const,
    img: '/images/projects/parkio/ipad-booking.webp',
    titleEn: 'Landscape In-Car Bay & Time Flow',
    titleZh: '横屏车载 iPad 选位与时段预订',
    descEn: '1194×834 landscape split-view pairing a dark left icon rail with an angled bay picker, calendar, and 1–6h duration selector.',
    descZh: '1194×834 横屏双栏：左侧深色快捷栏配合倾斜车位图、日历与时长选择器，兼顾中控操作效率与前窗视野。',
  },
  {
    code: '05',
    pill: 'DRIVE',
    surface: 'CarPlay',
    orientation: 'landscape' as const,
    img: '/images/projects/parkio/carplay.webp',
    titleEn: 'NSW L/P Hands-Free CarPlay Handoff',
    titleZh: '符合新州 L/P 交规的 CarPlay 语音接力',
    descEn: 'Voice-guided 200m U-turn cues, green route overlay, speed limit indicator, and single-glance ETA pill.',
    descZh: '行车全程语音引导 200m 掉头、绿色路线与醒目 ETA 到站胶囊，满足新州零触碰法规。',
  },
];

const PARKIO_TOKENS = [
  { name: 'Liquid Ring Green', hex: '#0AB54B', fg: '#06120E', roleEn: 'Ongoing circular wave timer', roleZh: '泊车中液位环形动效主色' },
  { name: 'Slide-to-End Teal', hex: '#00D19E', fg: '#06120E', roleEn: 'Swipe bar & toggle accents', roleZh: '滑动结束条与开关交互色' },
  { name: 'Active Dock Lime', hex: '#E3F54A', fg: '#0E1311', roleEn: 'Bottombar selected tab ring', roleZh: '黑色底栏当前激活高亮色' },
  { name: 'Bottombar Obsidian', hex: '#000000', fg: '#F4F6F8', roleEn: 'Floating nav dock & primary CTA', roleZh: '悬浮胶囊导航与主按钮底色' },
];

export function ParkioStage({ figmaUrl }: { figmaUrl?: string }) {
  const lang = useLang();
  const [surfaceIdx, setSurfaceIdx] = useState(0);
  const [journeyIdx, setJourneyIdx] = useState(0);
  const [typeFont, setTypeFont] = useState<'Montserrat' | 'Poppins'>('Montserrat');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [loadEmbed, setLoadEmbed] = useState(false);

  const cur = PARKIO_SURFACES[surfaceIdx];
  const jCur = PARKIO_JOURNEY[journeyIdx];
  const embedUrl = figmaUrl
    ? `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(figmaUrl)}`
    : '';

  return (
    <div className="space-y-8">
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

        {/* Smooth Multi-Surface Hardware Stage */}
        <div
          style={{ backgroundColor: cur.bg }}
          className="relative overflow-hidden p-6 text-white transition-colors duration-500 sm:p-10"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em]" style={{ color: cur.accent }}>
              FIG. 06.1 · SCREEN RATIO · {cur.ratio}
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

      {/* #vyooo/#nest-Inspired Animated 5-Step Multi-Surface Parking Flow */}
      <div className="overflow-hidden rounded-3xl border border-[#24332C] bg-[#17201C] p-6 text-[#F4F6F8] sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#36CF9A]">
              FIG. 06.2 · {lang === 'zh' ? '五步跨端泊车体验旅程（iPhone → 车载 iPad → CarPlay）' : '5-STEP CROSS-DEVICE PARKING EXPERIENCE'}
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold text-white">
              {lang === 'zh' ? jCur.titleZh : jCur.titleEn}
            </h3>
          </div>
          <span className="mia-pulse-pill rounded-full border border-[#36CF9A]/40 bg-[#102A22] px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#C8F560]">
            {jCur.code} · {jCur.surface}
          </span>
        </div>

        {/* Animated Marching-Ants Stepper Rail */}
        <div className="relative mb-6">
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 12"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-1/2 right-6 left-6 hidden h-3 -translate-y-1/2 md:block"
          >
            <line
              x1="0"
              y1="6"
              x2="1000"
              y2="6"
              stroke="#36CF9A"
              strokeOpacity="0.45"
              strokeWidth="2"
              strokeDasharray="6 6"
              className="mia-dash-h"
            />
          </svg>
          <div className="relative z-10 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
            {PARKIO_JOURNEY.map((st, idx) => {
              const active = idx === journeyIdx;
              return (
                <button
                  key={st.code}
                  type="button"
                  onClick={() => setJourneyIdx(idx)}
                  className={`flex flex-col items-start rounded-2xl border p-3 text-left transition-all ${
                    active
                      ? 'border-[#C8F560] bg-[#102A22] shadow-md'
                      : 'border-[#24332C] bg-[#0E1311]/90 hover:border-[#36CF9A]/50'
                  }`}
                >
                  <div className="flex w-full items-center justify-between font-mono text-[10px] font-bold">
                    <span className={active ? 'text-[#C8F560]' : 'text-[#36CF9A]'}>{st.code}</span>
                    <span className="text-white/55">{st.surface}</span>
                  </div>
                  <p className="mt-1.5 font-display text-sm font-bold text-white">
                    {st.pill}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid items-center gap-6 rounded-2xl border border-[#24332C] bg-[#0E1311] p-5 sm:p-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.figure
                key={jCur.code}
                data-zoom
                data-caption-en={jCur.titleEn}
                data-caption-zh={jCur.titleZh}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className={
                  jCur.orientation === 'portrait'
                    ? 'w-[210px] overflow-hidden rounded-[2rem] border-[5px] border-[#24332C] bg-white shadow-2xl'
                    : 'w-full overflow-hidden rounded-2xl border border-[#24332C] bg-[#F2F1EC] p-2 shadow-xl'
                }
              >
                <img
                  src={jCur.img}
                  alt={jCur.titleEn}
                  className={jCur.orientation === 'portrait' ? 'aspect-[9/19.5] w-full object-cover object-top' : 'aspect-[16/9] w-full rounded-xl object-contain'}
                />
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="space-y-4">
            <span className="inline-flex rounded-full bg-[#10B981]/15 px-3 py-1 font-mono text-[11px] font-bold text-[#36CF9A]">
              STEP {jCur.code} / 05 · {jCur.surface}
            </span>
            <h4 className="font-display text-2xl font-bold text-white">
              {lang === 'zh' ? jCur.titleZh : jCur.titleEn}
            </h4>
            <p className="text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
              {lang === 'zh' ? jCur.descZh : jCur.descEn}
            </p>
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setJourneyIdx((i) => (i - 1 + PARKIO_JOURNEY.length) % PARKIO_JOURNEY.length)}
                className="rounded-full border border-[#24332C] bg-[#17201C] px-4 py-1.5 font-mono text-xs text-white/85 hover:border-[#36CF9A]"
              >
                ← {lang === 'zh' ? '上一步' : 'Prev'}
              </button>
              <button
                type="button"
                onClick={() => setJourneyIdx((i) => (i + 1) % PARKIO_JOURNEY.length)}
                className="rounded-full bg-[#C8F560] px-4 py-1.5 font-mono text-xs font-bold text-[#0E1311]"
              >
                {lang === 'zh' ? '下一步' : 'Next'} →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Verified UI Guideline Sheet + Click-to-Copy Tokens & Montserrat/Poppins Type Spec */}
      <div className="overflow-hidden rounded-3xl border border-[#24332C] bg-[#17201C] p-6 text-[#F4F6F8] sm:p-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#36CF9A]">
            FIG. 06.3 · {lang === 'zh' ? '官方 UI 设计系统与可复制色卡' : 'OFFICIAL UI GUIDELINE & DESIGN TOKENS'}
          </p>
          <div className="inline-flex rounded-full border border-[#24332C] bg-[#0E1311] p-0.5 font-mono text-[10px]">
            {(['Montserrat', 'Poppins'] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setTypeFont(f)}
                className={`rounded-full px-3 py-1 font-bold transition-colors ${
                  typeFont === f ? 'bg-[#36CF9A] text-[#06120E]' : 'text-white/65 hover:text-white'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <figure
            data-zoom
            data-caption-en="PARKIO — Official UI Guideline (Montserrat, Poppins, Bottombar & Liquid Wave Components)"
            data-caption-zh="PARKIO 官方 UI 规范（Montserrat/Poppins 字体、底部胶囊与液位倒计时组件）"
            className="overflow-hidden rounded-2xl border border-[#24332C] bg-[#F2F1EC] p-2.5"
          >
            <img
              src="/images/projects/parkio/iter-ui-guideline.webp"
              alt="PARKIO Official UI Guideline"
              className="w-full rounded-xl object-contain"
            />
          </figure>

          <div className="space-y-4">
            <div className="rounded-2xl border border-[#24332C] bg-[#0E1311] p-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#36CF9A]">
                {lang === 'zh' ? `规范字体 · ${typeFont}` : `GUIDELINE TYPEFACE · ${typeFont}`}
              </p>
              <p className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
                {typeFont === 'Montserrat'
                  ? 'WELCOME BACK · USYD B2 A18'
                  : 'Slide To End It Up · $15.00 AUD/h'}
              </p>
              <p className="mt-1 font-mono text-[11px] text-white/60">
                {typeFont === 'Montserrat'
                  ? 'Headings, bay codes & HUD numeric readouts'
                  : 'Body labels, pricing pills & driver alerts'}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {PARKIO_TOKENS.map((tok) => {
                const isCopied = copiedHex === tok.hex;
                return (
                  <button
                    key={tok.hex}
                    type="button"
                    data-swatch
                    onClick={() => {
                      window.__miaCopy?.(tok.hex);
                      setCopiedHex(tok.hex);
                      window.setTimeout(() => setCopiedHex((c) => (c === tok.hex ? null : c)), 1200);
                    }}
                    style={{ backgroundColor: tok.hex, color: tok.fg }}
                    className="flex min-h-[82px] flex-col justify-between rounded-2xl border border-white/15 p-3 text-left transition-transform hover:-translate-y-0.5 active:scale-[0.98]"
                  >
                    <div className="flex w-full items-center justify-between font-mono text-[10px] font-bold opacity-85">
                      <span>{tok.hex}</span>
                      <span>{isCopied ? '✓' : 'COPY'}</span>
                    </div>
                    <div>
                      <p className="font-display text-sm font-bold leading-tight">{tok.name}</p>
                      <p className="mt-0.5 text-[10px] opacity-80">{lang === 'zh' ? tok.roleZh : tok.roleEn}</p>
                    </div>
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

/* -------------------------------------------------------------------------- */
/* 07. EmberEscape VR — Pure Product Architecture & 4 Campus Fire Scenarios   */
/* -------------------------------------------------------------------------- */
const FIRE_VR_EXPERIENCE = [
  {
    code: '01',
    tagEn: 'ARCHITECTURE',
    tagZh: '双模架构',
    accent: '#F59E0B',
    type: 'image' as const,
    img: '/images/projects/campus-fire-vr/module-architecture.webp',
    titleEn: '01 · Dual-Mode System Architecture',
    titleZh: '01 · 零压力学习模式 + 四场景限时实训双模架构',
    descEn: 'Separates an untimed Study Model (safety videos, equipment tutorials, knowledge quizzes) from timed Fire Rescue Operations so university learners master fundamentals before stepping into smoke and countdowns.',
    descZh: '将系统清晰划分为零压力“学习模式”（消防视频、器材图文、知识测验）与四大计时实训关卡，让大学生先建立安全常识，再进入真实烟雾火场演练。',
  },
  {
    code: '02',
    tagEn: '4 ZONES',
    tagZh: '四大校园场景',
    accent: '#E0523C',
    type: 'zones' as const,
    titleEn: '02 · Four Authentic Campus Fire Scenarios',
    titleZh: '02 · 覆盖 17–25 岁大学生的四大校园火场环境',
    descEn: 'Modeled around the exact spaces students navigate daily—each with distinct ignition sources, smoke spread speed, and safe exit decisions.',
    descZh: '围绕高校学生日常高频出入的四类建筑空间设计差异化起火源、烟雾蔓延速度与安全撤离路线。',
  },
  {
    code: '03',
    tagEn: 'MECHANICS',
    tagZh: '求生交互机制',
    accent: '#38BDF8',
    type: 'image' as const,
    img: '/images/projects/campus-fire-vr/cover-screens.webp',
    titleEn: '03 · Guided Crisis Decisions & Survival Tools',
    titleZh: '03 · 危机决策提示、湿毛巾合成与座机报警交互',
    descEn: 'Interactive VR prompts display clear time penalties and exit directions (stairs vs. elevator), alongside wet-towel crafting (water + cloth), landline emergency dialing, fire extinguishers, and gas masks.',
    descZh: '火场中提供清晰的时间消耗与楼梯/电梯出口指引，并支持“水+衣物”合成湿毛巾防烟、校园座机一键报警、灭火器与防毒面具操作。',
  },
  {
    code: '04',
    tagEn: 'UNITY VR',
    tagZh: 'SteamVR 实景',
    accent: '#F59E0B',
    type: 'image' as const,
    img: '/images/projects/campus-fire-vr/hero-corridor-fire.webp',
    titleEn: '04 · Standalone Unity 3D + SteamVR Build',
    titleZh: '04 · 独立可运行的 Unity 3D + SteamVR 教室走廊火场',
    descEn: 'Engineered in Unity 3D with real-time flame and smoke particle simulation, spatial fire-alarm audio, difficulty tiers, and multi-language controls packaged as a downloadable Windows VR build.',
    descZh: '基于 Unity 3D 与 SteamVR 独立开发，具备实时火焰烟雾粒子、空间火警音效、多语言与难度分级设置，提供可直接下载运行的 Windows 实训包。',
  },
];

const CAMPUS_FIRE_ZONES = [
  {
    code: 'Z-01',
    nameEn: 'Classroom',
    nameZh: '教学楼教室',
    hazardEn: 'Electrical & projector ignition, crowded aisle evacuation, landline alarm & wet-towel prep.',
    hazardZh: '讲台电路与设备起火、过道疏散判断、教室座机报警与湿毛巾防烟准备。',
  },
  {
    code: 'Z-02',
    nameEn: 'Laboratory',
    nameZh: '实验楼实验室',
    hazardEn: 'Chemical & equipment flare-ups requiring rapid fire-size assessment and extinguisher choice.',
    hazardZh: '仪器与易燃试剂火情，训练快速判断火势大小与正确选用灭火器材。',
  },
  {
    code: 'Z-03',
    nameEn: 'Library',
    nameZh: '高校图书馆',
    hazardEn: 'Dense bookshelves accelerating smoke spread—testing low-crawl visibility & stairwell routing.',
    hazardZh: '密集书架加速浓烟扩散，考验低姿防烟与安全楼梯出口识别能力。',
  },
  {
    code: 'Z-04',
    nameEn: 'Dormitory',
    nameZh: '学生宿舍楼',
    hazardEn: 'Nighttime low-visibility escape decisions: checking door heat, avoiding elevators, calling rescue.',
    hazardZh: '夜间低照度自救场景：门温判断、规避电梯陷阱与迅速发出求救信号。',
  },
];

export function FireVRStage() {
  const lang = useLang();
  const [stageIdx, setStageIdx] = useState(0);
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
          scale: 1.16,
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

  const cur = FIRE_VR_EXPERIENCE[stageIdx];

  return (
    <div className="space-y-8">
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
              FIG. 07.1 · STEAMVR CORRIDOR · DEPTH VIEW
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
              <span className="font-display text-2xl font-bold">2 × 4</span>
              <span className="h-px w-10 -rotate-[20deg] bg-white/45" />
              <span className="font-mono text-[11px] text-white/75">modes &amp; campus zones</span>
            </div>
          </div>
        </div>
      </div>

      {/* Campus Fire-Safety Context Stat Band */}
      <CountUpStatBand
        dark
        accentColor="#F59E0B"
        softBg="#211D1A"
        borderColor="#352E29"
        stats={[
          { value: 91.9, decimals: 1, suffix: '%', labelEn: 'Students wanting VR fire-escape drills', labelZh: '受访学生期待用 VR 进行消防演练' },
          { value: 64.9, decimals: 1, suffix: '%', labelEn: 'Did not know optimal campus escape routes', labelZh: '不清楚教学楼与宿舍最佳逃生路线' },
          { value: 54.1, decimals: 1, suffix: '%', labelEn: 'Uncertain how to assess fire size before acting', labelZh: '难以快速判断火势大小再做逃生决策' },
          { value: 4, labelEn: 'Campus fire zones: Library, Lab, Class, Dorm', labelZh: '四大校园火场实训空间全覆盖' },
        ]}
      />

      {/* Dual-Mode Architecture & Core VR Experience Overview (ZERO sketches/A-B tests!) */}
      <div className="overflow-hidden rounded-3xl border border-[#352E29] bg-[#211D1A] p-6 text-[#F5F2EB] sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em]" style={{ color: cur.accent }}>
              FIG. 07.2 · {lang === 'zh' ? '双模式架构与四大校园实训体验' : 'DUAL-MODE ARCHITECTURE & VR EXPERIENCE OVERVIEW'}
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold text-white">
              {lang === 'zh' ? cur.titleZh : cur.titleEn}
            </h3>
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-full border border-[#352E29] bg-[#161412] p-1">
            {FIRE_VR_EXPERIENCE.map((st, idx) => {
              const active = idx === stageIdx;
              return (
                <button
                  key={st.code}
                  type="button"
                  onClick={() => setStageIdx(idx)}
                  className={`rounded-full px-3 py-1 font-mono text-[11px] font-bold transition-all ${
                    active ? 'bg-[#E0523C] text-white shadow-xs' : 'text-[#B8AFA6] hover:text-white'
                  }`}
                >
                  {st.code} · {lang === 'zh' ? st.tagZh : st.tagEn}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-5">
          <AnimatePresence mode="wait">
            {cur.type === 'zones' ? (
              <motion.div
                key="zones"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24 }}
                className="grid gap-4 sm:grid-cols-2"
              >
                {CAMPUS_FIRE_ZONES.map((z) => (
                  <div key={z.code} className="rounded-2xl border border-[#352E29] bg-[#161412] p-5">
                    <span className="font-mono text-[10px] font-bold tracking-widest text-[#F59E0B]">{z.code}</span>
                    <h4 className="mt-1.5 font-display text-xl font-bold text-white">
                      {lang === 'zh' ? z.nameZh : z.nameEn}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[#D6CFC7] sm:text-sm">
                      {lang === 'zh' ? z.hazardZh : z.hazardEn}
                    </p>
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.figure
                key={cur.code}
                data-zoom
                data-caption-en={cur.titleEn}
                data-caption-zh={cur.titleZh}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24 }}
                className={`overflow-hidden rounded-2xl border border-[#352E29] p-3 shadow-lg ${
                  cur.code === '01' ? 'bg-white' : 'bg-[#12100E]'
                }`}
              >
                <img
                  src={cur.img}
                  alt={cur.titleEn}
                  loading="lazy"
                  decoding="async"
                  className="mx-auto max-h-[430px] w-full rounded-xl object-contain"
                />
              </motion.figure>
            )}
          </AnimatePresence>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#352E29] bg-[#161412] p-4 sm:p-5">
            <p className="max-w-3xl text-sm leading-relaxed text-[#E7E2DC] sm:text-base">
              {lang === 'zh' ? cur.descZh : cur.descEn}
            </p>
            {cur.type === 'image' && (
              <span className="shrink-0 font-mono text-[11px] uppercase tracking-wider text-[#F59E0B]">
                {lang === 'zh' ? '点击大图缩放检视 ↗' : 'Click figure to inspect ↗'}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 08. Balenciaga Cacao — 3-Chapter Pure Showcase: Poster / Wood Box / Cacao  */
/* -------------------------------------------------------------------------- */
const CACAO_MODELING_VIEWS = [
  {
    code: 'CAD 01 / 04',
    kind: 'Fusion 360',
    img: '/images/projects/balenciaga-cacao/cad-chocolate-bb-v3.webp',
    aspect: 'aspect-[4/3]',
    fit: 'object-contain',
    titleEn: 'Heptagonal Double-B Dark Cacao CAD',
    titleZh: 'Fusion 360 七边形双 B 浮雕黑巧主模',
    noteEn: 'Sculptural seven-sided geometry centering the embossed BB monogram with radial ribbed flanks.',
    noteZh: '七边形雕塑几何聚焦中央 Double-B 浮雕，四周分布精密放射状棱纹。',
  },
  {
    code: 'CAD 02 / 04',
    kind: 'Fusion 360',
    img: '/images/projects/balenciaga-cacao/iter-model-cad-bb.webp',
    aspect: 'aspect-[4/3]',
    fit: 'object-cover',
    titleEn: 'Radial Ribbed Crown & Bevel Study',
    titleZh: '放射棱纹与倒角坡度参数建模',
    noteEn: 'Chamfer and fillet parameters tuned for crisp shadow grooves and clean physical demolding.',
    noteZh: '通过倒角与圆角参数精确控制棱纹深浅，兼顾光影锋利度与物理脱模手感。',
  },
  {
    code: 'CAD 03 / 04',
    kind: 'Fusion 360',
    img: '/images/projects/balenciaga-cacao/cad-chocolate.webp',
    aspect: 'aspect-[4/3]',
    fit: 'object-contain',
    titleEn: 'Hourglass-Inspired Curved Facets',
    titleZh: '沙漏包弧线启发的切面结构视图',
    noteEn: 'Subtle curved edges inspired by Balenciaga’s Hourglass silhouette replacing rigid flat bars.',
    noteZh: '融入 Balenciaga 经典 Hourglass 沙漏包的微曲轮廓，打破传统方正巧克力形态。',
  },
  {
    code: 'RENDER 04 / 04',
    kind: 'Blender Cycles',
    img: '/images/projects/balenciaga-cacao/render-chocolate-closeup.webp',
    aspect: 'aspect-[4/3]',
    fit: 'object-cover',
    titleEn: 'Blender Procedural Cocoa Shader Closeup',
    titleZh: 'Blender 程序化黑巧材质与布光特写',
    noteEn: 'Noise Texture, Color Ramp, Bump, and Principled BSDF nodes reproducing satin-gloss tempered cacao.',
    noteZh: '以 Noise、Color Ramp、Bump 与 Principled BSDF 节点还原调温黑巧的细腻微光。',
  },
];

export function BalenciagaCacaoStage() {
  const lang = useLang();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, sheen: 50 });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setTilt({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 9,
      sheen: Math.round(px * 100),
    });
  };

  return (
    <div className="space-y-10">
      {/* ================================================================= */}
      {/* CHAPTER 01: 海报部分 — Portrait-Matched Studio Poster Showcase     */}
      {/* ================================================================= */}
      <div
        onPointerMove={onMove}
        onPointerLeave={() => setTilt({ rx: 0, ry: 0, sheen: 50 })}
        style={{ perspective: '1200px' }}
        className="relative overflow-hidden rounded-3xl border border-[#D4D7DF] bg-white p-6 sm:p-8"
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#3D2314]">
              FIG. 08.1 · {lang === 'zh' ? '海报部分 · 概念视觉与 BLENDER 影棚渲染' : 'PART 01 · STUDIO POSTER & VISUAL IDENTITY'}
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold text-[#0B0B0D]">
              {lang === 'zh' ? '冷银全息棱锥与曜石黑先锋海报' : 'Liquid Chrome Prism & Obsidian Concept Poster'}
            </h3>
          </div>
          <span className="rounded-full bg-[#0B0B0D] px-3 py-1 font-mono text-[11px] font-semibold text-white">
            BLENDER STUDIO · 1131×1600
          </span>
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-[0.86fr_1.14fr]">
          {/* Exact Portrait 1131:1600 Frame — ZERO black horizontal sidebars! */}
          <div className="flex justify-center">
            <div
              className="relative w-full max-w-[390px] overflow-hidden rounded-2xl border border-[#D4D7DF] bg-[#0B0B0D] shadow-2xl transition-transform duration-200"
              style={{ transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 opacity-25"
                style={{
                  background: `linear-gradient(115deg, transparent ${tilt.sheen - 20}%, rgba(255,255,255,0.55) ${tilt.sheen}%, transparent ${tilt.sheen + 20}%)`,
                }}
              />
              <figure
                data-zoom
                data-caption-en="Balenciaga Cacao — Final Blender Studio Concept Poster"
                data-caption-zh="Balenciaga Cacao 终版 Blender 影棚概念海报"
                className="aspect-[1131/1600] w-full overflow-hidden"
              >
                <img
                  src="/images/projects/balenciaga-cacao/poster-final.webp"
                  alt="Balenciaga Cacao Final Studio Poster"
                  className="h-full w-full object-cover"
                />
              </figure>
            </div>
          </div>

          <div className="space-y-5">
            <p className="text-sm leading-relaxed text-[#3F3F46] sm:text-base">
              {lang === 'zh'
                ? '海报围绕 Balenciaga 前卫、反叛且未来主义的几何美学展开。采用对称菱形对角线构图与半启视角，让观者隐约窥见内部悬浮的七边形黑巧，既传达包装的可开合互动结构，又保留高级定制般的神秘张力。'
                : 'Built around Balenciaga’s avant-garde, futuristic geometry, the poster uses a symmetrical diagonal composition and half-open perspective—revealing the faceted cacao core inside while preserving couture-grade mystery.'}
            </p>

            <div className="grid gap-3.5 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#E4E6EB] bg-[#F8F9FA] p-4">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#3D2314]">
                  {lang === 'zh' ? '双聚光灯影棚布光' : 'DUAL-SPOT LIGHTING'}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#52525B]">
                  {lang === 'zh'
                    ? '底部定向聚光自下而上勾勒外壳棱角与 Double-B 徽标，内部专属光束精准打亮黑巧切面微光。'
                    : 'A bottom-up rim spot carves out the prism edges and Double-B mark, paired with an interior spot illuminating cacao facets.'}
                </p>
              </div>
              <div className="rounded-2xl border border-[#E4E6EB] bg-[#F8F9FA] p-4">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0B0B0D]">
                  {lang === 'zh' ? '全息铬金属与工业基底' : 'HOLOGRAPHIC CHROME SHADER'}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#52525B]">
                  {lang === 'zh'
                    ? 'Blender 调校 Metallic 0.58 / Roughness 0.364 全息金属外盒，与深炭黑排印形成锋利冷峻的高级对比。'
                    : 'Tuned Metallic 0.58 and Roughness 0.364 holographic reflections over deep obsidian typography for crisp industrial contrast.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================================================================= */}
      {/* CHAPTER 02: 木盒部分 — Glue-Free Mortise Packaging + Exploded CAD  */}
      {/* ================================================================= */}
      <div className="rounded-3xl border border-[#D4D7DF] bg-white p-6 sm:p-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0B0B0D]">
              FIG. 08.2 · {lang === 'zh' ? '木盒部分 · 无胶传统榫卯结构包装' : 'PART 02 · GLUE-FREE MORTISE WOOD PACKAGING'}
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold text-[#0B0B0D]">
              {lang === 'zh' ? '传统无胶榫卯结构的菱形木盒' : 'Glue-Free Traditional Mortise-and-Tenon Birch Box'}
            </h3>
          </div>
          <span className="rounded-full bg-[#E4E6EB] px-3 py-1 font-mono text-[11px] font-semibold text-[#0B0B0D]">
            FUSION 360 · LASER-CUT BIRCH
          </span>
        </div>

        {/* Final Mortise Assembly Video + Craft Narrative */}
        <div className="mb-6 grid items-center gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <figure className="overflow-hidden rounded-2xl border border-[#D4D7DF] bg-[#0B0B0D] p-2.5">
            <video
              src="/videos/cacao-mortise-exploded.mp4"
              controls
              muted
              playsInline
              preload="metadata"
              className="aspect-video w-full rounded-xl bg-black"
            />
            <figcaption className="mt-2 px-1 font-mono text-xs text-white/75">
              {lang === 'zh' ? 'Fusion 360 无胶榫卯菱形木盒拆装结构演示' : 'Fusion 360 Glue-Free Mortise-and-Tenon Assembly Demo'}
            </figcaption>
          </figure>

          <div className="space-y-4">
            <p className="text-sm leading-relaxed text-[#3F3F46] sm:text-base">
              {lang === 'zh'
                ? '包装外壳的锋利棱面呼应 Balenciaga 鞋履与包袋的凌厉线条，内部咬合则借鉴中国传统木构榫卯工艺（也呼应外公曾做手工木作的家族记忆）。所有激光切割桦木板件经过精确板厚与槽宽计算，无需一滴胶水即可干式严密拼装。'
                : 'Its sharp facets echo Balenciaga’s architectural footwear and bags, while its dry-join shell draws from traditional Chinese mortise-and-tenon woodworking—inspired by my grandfather’s wooden furniture craft. Precision laser-cut birch panels lock together cleanly with zero glue.'}
            </p>
            <div className="rounded-2xl border border-[#E4E6EB] bg-[#F8F9FA] p-4">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#3D2314]">
                {lang === 'zh' ? '顶开结构 × 镂空 BB 触觉标识' : 'TOP-OPENING MECHANISM × BB CUTOUT'}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#52525B]">
                {lang === 'zh'
                  ? '上下双半对称扣合保证结构稳固度，侧面精准镂空 Double-B 徽标，兼具品牌视觉识别与开箱抓握触感。'
                  : 'Symmetrical top-opening halves ensure structural rigidity while precision side Double-B cutouts act as both emblem and tactile unboxing grip.'}
              </p>
            </div>
          </div>
        </div>

        {/* Matched-Ratio Wood Box CAD (Portrait 3:4) + Physical Birch Box (Square 1:1) */}
        <div className="grid gap-5 md:grid-cols-2">
          <figure
            data-zoom
            data-caption-en="Fusion 360 Parametric Mortise-and-Tenon Packaging CAD"
            data-caption-zh="Fusion 360 无胶榫卯菱形外盒参数化建模"
            className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#D4D7DF] bg-[#F8F9FA] p-3.5"
          >
            <div className="aspect-square overflow-hidden rounded-xl bg-white p-3">
              <img
                src="/images/projects/balenciaga-cacao/cad-packaging.webp"
                alt="Fusion 360 Mortise Packaging CAD"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-contain"
              />
            </div>
            <figcaption className="mt-3 px-1">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#3D2314]">WOOD BOX · CAD</span>
              <p className="mt-0.5 font-display text-base font-bold text-[#0B0B0D]">
                {lang === 'zh' ? 'Fusion 360 参数化榫卯卡槽建模' : 'Parametric Mortise & Tenon Shell CAD'}
              </p>
            </figcaption>
          </figure>

          <figure
            data-zoom
            data-caption-en="Physical Glue-Free Laser-Cut Birch Mortise Box"
            data-caption-zh="激光切割无胶榫卯桦木盒实体成品"
            className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#D4D7DF] bg-[#F8F9FA] p-3.5"
          >
            <div className="aspect-square overflow-hidden rounded-xl bg-white">
              <img
                src="/images/projects/balenciaga-cacao/physical-wood.webp"
                alt="Glue-Free Laser-Cut Mortise Wood Box"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 px-1">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#3D2314]">WOOD BOX · PHYSICAL</span>
              <p className="mt-0.5 font-display text-base font-bold text-[#0B0B0D]">
                {lang === 'zh' ? '无胶榫卯桦木盒实体拼装成品' : 'Glue-Free Laser-Cut Birch Prototype'}
              </p>
            </figcaption>
          </figure>
        </div>
      </div>

      {/* ================================================================= */}
      {/* CHAPTER 03: 巧克力部分 — 3 CAD + 1 Blender Render + 1 Physical     */}
      {/* ================================================================= */}
      <div className="rounded-3xl border border-[#D4D7DF] bg-white p-6 sm:p-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#3D2314]">
              FIG. 08.3 · {lang === 'zh' ? '巧克力部分 · 3D 雕塑建模、渲染与实物对照' : 'PART 03 · SCULPTURAL CACAO MODELING & REAL CAST'}
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold text-[#0B0B0D]">
              {lang === 'zh' ? '3 组 Fusion 360 建模 + 1 组 Blender 材质特写 + 1 件可食用黑巧成品' : '3 Fusion 360 CAD Studies + 1 Blender Render + 1 Edible Prototype'}
            </h3>
          </div>
          <span className="rounded-full bg-[#3D2314] px-3 py-1 font-mono text-[10px] font-semibold text-white">
            4 3D VIEWS · 1 PHYSICAL CAST
          </span>
        </div>

        {/* 4-Card 3D Modeling & Render Showcase (3 Fusion 360 CAD + 1 Blender Render) */}
        <div className="grid gap-5 sm:grid-cols-2">
          {CACAO_MODELING_VIEWS.map((item) => (
            <figure
              key={item.code}
              data-zoom
              data-caption-en={`${item.code} · ${item.titleEn} — ${item.noteEn}`}
              data-caption-zh={`${item.code} · ${item.titleZh} —— ${item.noteZh}`}
              className="group overflow-hidden rounded-2xl border border-[#D4D7DF] bg-[#F8F9FA] p-3.5 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg"
            >
              <div className={`${item.aspect} overflow-hidden rounded-xl bg-white p-2`}>
                <img
                  src={item.img}
                  alt={item.titleEn}
                  loading="lazy"
                  decoding="async"
                  className={`h-full w-full rounded-lg ${item.fit} transition-transform duration-500 group-hover:scale-[1.03]`}
                />
              </div>
              <figcaption className="mt-3 px-1">
                <div className="flex items-center justify-between font-mono text-[10px] font-bold tracking-wider">
                  <span className="text-[#3D2314]">{item.code}</span>
                  <span className="rounded-full bg-[#E4E6EB] px-2 py-0.5 text-[#0B0B0D]">{item.kind}</span>
                </div>
                <p className="mt-1.5 font-display text-base font-bold text-[#0B0B0D]">
                  {lang === 'zh' ? item.titleZh : item.titleEn}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#52525B]">
                  {lang === 'zh' ? item.noteZh : item.noteEn}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Single Physical Chocolate Reference (EXACTLY ONE chocolate photo!) */}
        <div className="mt-6 grid items-center gap-6 rounded-2xl border border-[#D4D7DF] bg-[#F8F9FA] p-4 sm:p-6 md:grid-cols-[0.44fr_0.56fr]">
          <figure
            data-zoom
            data-caption-en="Final Edible Vacuum-Cast Dark Chocolate Prototype"
            data-caption-zh="真实黑巧真空吸塑翻模成品（唯一实物对照）"
            className="mx-auto aspect-square w-full max-w-[300px] overflow-hidden rounded-2xl border border-[#D4D7DF] bg-white p-1.5 shadow-sm"
          >
            <img
              src="/images/projects/balenciaga-cacao/physical-chocolate.webp"
              alt="Edible Vacuum-Cast Dark Chocolate Prototype"
              loading="lazy"
              decoding="async"
              className="h-full w-full rounded-xl object-cover"
            />
          </figure>

          <div className="space-y-3">
            <span className="inline-block rounded-full bg-[#3D2314] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
              PHYSICAL EDITION · 01 / 01
            </span>
            <h4 className="font-display text-2xl font-bold text-[#0B0B0D]">
              {lang === 'zh' ? '从数字建模到真实可食用黑巧' : 'From Parametric Geometry to Edible Dark Cacao'}
            </h4>
            <p className="text-sm leading-relaxed text-[#52525B]">
              {lang === 'zh'
                ? '巧克力造型汲取 Balenciaga 经典 Hourglass 沙漏包的微曲弧度与钱夹压纹质感，以七边形立体切面衬托中央 Double-B 浮雕。经 3D 打印母模与食品级真空吸塑翻模浇筑后，实体黑巧完整还原了数字模型上的每一道放射状棱纹与温润高光。'
                : 'Echoing Balenciaga’s Hourglass curves and textured leather goods, the heptagonal dark-chocolate piece puts the embossed Double-B mark at center stage. Cast from a 3D-printed master via food-safe vacuum molding, the edible prototype preserves every radial ridge in glossy tempered cacao.'}
            </p>
          </div>
        </div>
      </div>

      {/* Atelier Material & Palette Contrast Spec */}
      <SwatchContrastFlood
        figCode="FIG. 08.4"
        titleEn="Atelier Material & Surface Palette"
        titleZh="工坊材质与冷银黑巧视觉色板"
        borderColor="#D4D7DF"
        swatches={[
          {
            name: 'Gallery Alabaster',
            hex: '#F1F2F4',
            fg: '#0B0B0D',
            roleEn: 'Exhibition wall surface letting chrome and birch stand crisp',
            roleZh: '画廊浅灰白基底，凸显冷银镜面与自然桦木肌理',
            ratio: 17.61,
            grade: 'AAA',
            pairLabel: '#0B0B0D on #F1F2F4',
          },
          {
            name: 'Tempered Cacao',
            hex: '#3D2314',
            fg: '#F1F2F4',
            roleEn: 'Glossy faceted dark chocolate praline surface',
            roleZh: '可食用黑巧本体色，兼具高光几何切面与温润质感',
            ratio: 12.82,
            grade: 'AAA',
            pairLabel: '#F1F2F4 on #3D2314',
          },
          {
            name: 'Liquid Chrome',
            hex: '#C4C8D0',
            fg: '#0B0B0D',
            roleEn: 'Blender metallic specular shader & luxury packaging foil',
            roleZh: 'Blender 程序化液态金属反射与先锋冷调质感',
            ratio: 11.79,
            grade: 'AAA',
            pairLabel: '#0B0B0D on #C4C8D0',
          },
          {
            name: 'Atelier Obsidian',
            hex: '#0B0B0D',
            fg: '#FFFFFF',
            roleEn: 'Studio poster backdrop & sharp typographic framing',
            roleZh: '终版海报黑底与高对比度工业风排印框架',
            ratio: 19.65,
            grade: 'AAA',
            pairLabel: '#FFFFFF on #0B0B0D',
          },
        ]}
      />
    </div>
  );
}
