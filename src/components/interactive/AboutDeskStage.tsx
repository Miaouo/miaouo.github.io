import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLang } from '../../lib/useLang';
import {
  MiaOvalBadgeSvg,
  WalkingSparkMascotSvg,
  WingedFastCraftSvg,
  GreenOkMakerSvg,
  CobaltExclaimSvg,
  YellowStarburstSvg,
} from './ExtrafazantStickers';

interface DeskStickerItem {
  id: string;
  render: (cls?: string) => React.ReactNode;
  rot: number;
  pos: React.CSSProperties;
}

const INITIAL_STICKERS: DeskStickerItem[] = [
  {
    id: 'mw-oval',
    render: (cls = 'w-24 h-16') => <MiaOvalBadgeSvg className={cls} />,
    rot: -8,
    pos: { top: '6%', left: '-4%' },
  },
  {
    id: 'walking-spark',
    render: (cls = 'w-20 h-24') => <WalkingSparkMascotSvg className={cls} />,
    rot: 6,
    pos: { top: '12%', right: '-6%' },
  },
  {
    id: 'calm-ux',
    render: (cls = 'w-28 h-20') => <CobaltExclaimSvg className={cls} />,
    rot: -5,
    pos: { bottom: '20%', left: '-6%' },
  },
  {
    id: 'real-ok',
    render: (cls = 'w-26 h-22') => <GreenOkMakerSvg className={cls} />,
    rot: 5,
    pos: { bottom: '18%', right: '-6%' },
  },
  {
    id: 'fast-wing',
    render: (cls = 'w-28 h-16') => <WingedFastCraftSvg className={cls} />,
    rot: -4,
    pos: { top: '48%', right: '-8%' },
  },
];

const STAMP_POOL = [
  { id: 'oval', render: () => <MiaOvalBadgeSvg className="w-20 h-14 drop-shadow-md" /> },
  { id: 'spark', render: () => <WalkingSparkMascotSvg className="w-16 h-20 drop-shadow-md" /> },
  { id: 'wing', render: () => <WingedFastCraftSvg className="w-24 h-14 drop-shadow-md" /> },
  { id: 'ok', render: () => <GreenOkMakerSvg className="w-22 h-18 drop-shadow-md" /> },
  { id: 'exclaim', render: () => <CobaltExclaimSvg className="w-24 h-16 drop-shadow-md" /> },
  { id: 'star', render: () => <YellowStarburstSvg className="w-18 h-18 drop-shadow-md" /> },
];

interface StampedSticker {
  uid: number;
  poolIdx: number;
  xPct: number;
  yPct: number;
  rot: number;
}

export function AboutDeskStage() {
  const lang = useLang();
  const deskRef = useRef<HTMLDivElement | null>(null);
  const [stamps, setStamps] = useState<StampedSticker[]>([]);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [popId, setPopId] = useState<string | null>(null);

  const stampSticker = (customX?: number, customY?: number) => {
    const nextIdx = stamps.length % STAMP_POOL.length;
    const xPct = customX ?? 12 + ((stamps.length * 29) % 72);
    const yPct = customY ?? 14 + ((stamps.length * 37) % 68);
    const rot = ((stamps.length * 19) % 32) - 16;
    setStamps((prev) => [
      ...prev.slice(-11),
      { uid: Date.now() + Math.random(), poolIdx: nextIdx, xPct, yPct, rot },
    ]);
  };

  const onPortraitMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / Math.max(1, r.width);
    const py = (e.clientY - r.top) / Math.max(1, r.height);
    setTilt({ rx: (0.5 - py) * 7, ry: (px - 0.5) * 9 });
  };

  const principles = [
    {
      num: '01',
      badgeBg: '#0038FF',
      badgeFg: '#FFFFFF',
      en: 'Listen to real people first',
      zh: '先听真实的人怎么说',
      subEn: 'Contextual inquiry, Think-Aloud sessions & co-design before drawing pixels.',
      subZh: '在画第一根线之前，先做田野访谈、出声思考与共创工坊。',
    },
    {
      num: '02',
      badgeBg: '#FF77CD',
      badgeFg: '#141413',
      en: 'Use the right craft to bring ideas to life',
      zh: '用趁手的工艺把想法做出来',
      subEn: 'Figma systems, D3.js telemetry, Blender / Rhino CAD, sheet-metal & Unity VR.',
      subZh: 'Figma 组件、D3.js 数据可视化、Blender/Rhino 建模、金工木作与 Unity VR 按需上阵。',
    },
    {
      num: '03',
      badgeBg: '#FFB400',
      badgeFg: '#141413',
      en: 'Make things that feel calm',
      zh: '做让人安心、不制造焦虑的设计',
      subEn: 'Plain-language privacy, gentle pacing, WCAG AAA contrast & tactile clarity.',
      subZh: '用大白话讲清隐私，用克制的节奏与高对比度减少界面焦虑。',
    },
  ];

  return (
    <div ref={deskRef} className="relative grid items-start gap-12 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="min-w-0">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="font-mono text-xs uppercase tracking-[0.18em] text-[#0038FF]"
        >
          {lang === 'zh' ? '00 · 关于王梦娇 (Mia)' : '00 · About Mengjiao (Mia) Wang'}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="mt-4 font-display text-4xl leading-[1.06] font-bold tracking-tight text-[#141413] sm:text-6xl"
        >
          {lang === 'zh' ? (
            <>
              做界面、做原型，也做<span className="font-art font-normal">能摸到的</span>交互。
            </>
          ) : (
            <>
              I build interfaces, prototypes &amp; <span className="font-art font-normal italic">tactile</span> things.
            </>
          )}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-[#3E3D39] sm:text-lg"
        >
          {lang === 'zh'
            ? '刚从悉尼大学交互设计专业毕业。相比让人刷到停不下来的界面，我更喜欢做那些让人觉得舒服的软件和实体交互。'
            : 'Recent Interaction Design graduate from the University of Sydney. Instead of building interfaces that keep people endlessly scrolling, I prefer making software and physical objects that feel calm and comfortable.'}
        </motion.p>

        {/* Extrafazant Colored Numbered Manifesto Slabs */}
        <div className="mt-10 divide-y divide-[#E4E0D8] border-y border-[#E4E0D8]">
          {principles.map((item, idx) => (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.16 + idx * 0.08 }}
              whileHover={{ x: 6 }}
              className="group grid gap-3 py-5 sm:grid-cols-[64px_1fr] sm:items-center"
            >
              <span
                className="inline-flex h-8 w-12 items-center justify-center rounded-full font-mono text-xs font-black shadow-xs transition-transform group-hover:scale-110"
                style={{ backgroundColor: item.badgeBg, color: item.badgeFg }}
              >
                {item.num}
              </span>
              <div>
                <p className="font-display text-lg font-bold text-[#141413]">
                  {lang === 'zh' ? item.zh : item.en}
                </p>
                <p className="mt-0.5 text-xs text-[#6E6C65]">{lang === 'zh' ? item.subZh : item.subEn}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Right Sticky Portrait Canvas + Extrafazant Illustrated Cartoon Stickers & Interactive Stamper */}
      <div className="relative min-w-0 lg:sticky lg:top-24">
        <div
          onPointerMove={onPortraitMove}
          onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
          style={{ perspective: '1000px' }}
          className="relative mx-auto w-full max-w-[400px] rounded-3xl border-2 border-[#0038FF] bg-white p-6 shadow-[8px_8px_0px_#0038FF]"
        >
          <p className="mb-3 flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-wider text-[#0038FF]">
            <span>{lang === 'zh' ? '设计师桌面 · 拖拽或点击盖章' : 'DESIGNER DESK · DRAG OR STAMP'}</span>
            <span>{String(INITIAL_STICKERS.length + stamps.length).padStart(2, '0')}</span>
          </p>

          <motion.figure
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition: 'transform 180ms ease-out',
            }}
            className="overflow-hidden rounded-2xl border border-[#E4E0D8] bg-[#F7F6F2] p-2.5 shadow-sm"
          >
            <div className="aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#EFECE6]">
              <img
                src="/images/mia-cafe.webp"
                alt="Portrait of Mengjiao (Mia) Wang"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <figcaption className="mt-2.5 flex items-center justify-between px-1 font-mono text-[11px] font-medium text-[#3E3D39]">
              <span>{lang === 'zh' ? 'Mia · 悉尼' : 'Mia · Sydney'}</span>
              <span>B.Des ’26 · DMaF Lab</span>
            </figcaption>
          </motion.figure>

          {/* 5 Extrafazant Illustrated Cartoon/Badge Die-Cut Stickers (Draggable + Click-Bounce) */}
          {INITIAL_STICKERS.map((st) => (
            <motion.div
              key={st.id}
              drag
              dragConstraints={deskRef}
              dragMomentum={false}
              whileDrag={{ scale: 1.15, zIndex: 40 }}
              whileHover={{ scale: 1.12, rotate: st.rot + 8 }}
              animate={popId === st.id ? { scale: [1, 1.3, 0.92, 1], rotate: [st.rot, st.rot + 18, st.rot] } : { rotate: st.rot }}
              transition={{ type: 'spring', stiffness: 360, damping: 16 }}
              onClick={() => setPopId(st.id)}
              style={st.pos}
              className="absolute z-20 cursor-grab select-none drop-shadow-lg active:cursor-grabbing"
            >
              {st.render()}
            </motion.div>
          ))}

          {/* Extra User-Stamped Stickers */}
          <AnimatePresence>
            {stamps.map((s) => (
              <motion.div
                key={s.uid}
                drag
                dragConstraints={deskRef}
                dragMomentum={false}
                initial={{ scale: 0, rotate: s.rot - 25, opacity: 0 }}
                animate={{ scale: 1, rotate: s.rot, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                style={{ left: `${s.xPct}%`, top: `${s.yPct}%` }}
                className="absolute z-30 -translate-x-1/2 -translate-y-1/2 cursor-grab select-none active:cursor-grabbing"
              >
                {STAMP_POOL[s.poolIdx].render()}
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Interactive Playful Sticker Stamper Controls */}
          <div className="mt-4 flex items-center justify-between gap-2">
            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              whileHover={{ y: -2 }}
              onClick={() => stampSticker()}
              className="flex-1 rounded-full bg-[#FF5A00] px-4 py-2 font-mono text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#0038FF]"
            >
              {lang === 'zh' ? '✦ 点我贴一枚贴纸' : '✦ Stamp a Sticker'}
            </motion.button>
            {stamps.length > 0 && (
              <button
                type="button"
                onClick={() => setStamps([])}
                className="rounded-full border border-[#E4E0D8] bg-[#F7F6F2] px-3 py-2 font-mono text-[11px] font-semibold text-[#52504A] hover:border-[#141413] hover:text-[#141413]"
              >
                {lang === 'zh' ? '清空' : 'Clear'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const TOOL_PROJECT_MAP: Record<string, { slug: string; title: string }[]> = {
  Figma: [
    { slug: 'mumate', title: '01 MuMate' },
    { slug: 'fitrealm', title: '04 FitRealm' },
    { slug: 'parkio', title: '06 PARKIO' },
    { slug: 'moonphase', title: '03 MoonPhase' },
  ],
  'D3.js': [{ slug: 'cleanzone-insight', title: '02 CleanZone' }],
  'Chart.js': [{ slug: 'cleanzone-insight', title: '02 CleanZone' }],
  'p5.js': [{ slug: 'cleanzone-insight', title: '02 CleanZone' }],
  Astro: [{ slug: 'mumate', title: 'Portfolio Architecture' }],
  Blender: [{ slug: 'balenciaga-cacao', title: '08 Balenciaga Cacao' }],
  'Fusion 360': [{ slug: 'balenciaga-cacao', title: '08 Balenciaga Cacao' }],
  'Rhino 3D': [{ slug: 'bus-station', title: '05 First Aid Kit' }],
  'Laser Cutting': [{ slug: 'balenciaga-cacao', title: '08 Balenciaga Cacao' }],
  'DMaF Timber & Metal Lab': [{ slug: 'bus-station', title: '05 Physical Craft' }],
  'Unity / SteamVR (Basic)': [{ slug: 'campus-fire-vr', title: '07 EmberEscape VR' }],
  SUS: [
    { slug: 'bus-station', title: '05 First Aid Kit (81.25)' },
    { slug: 'parkio', title: '06 PARKIO (70.25%)' },
  ],
  'Think-Aloud Protocol': [
    { slug: 'mumate', title: '01 MuMate' },
    { slug: 'cleanzone-insight', title: '02 CleanZone' },
  ],
  'Co-Design Workshops': [{ slug: 'moonphase', title: '03 MoonPhase' }],
};

export interface ToolkitGroup {
  num: string;
  titleEn: string;
  titleZh: string;
  items: string[];
}

export function InteractiveToolkitLedger({ groups }: { groups: ToolkitGroup[] }) {
  const lang = useLang();
  const [selectedTool, setSelectedTool] = useState<string>('Figma');
  const linked = TOOL_PROJECT_MAP[selectedTool] || [];

  return (
    <div className="mt-12 rounded-3xl border border-[#E4E0D8] bg-white p-6 sm:p-10">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#0038FF]">
            {lang === 'zh' ? '工具清单 · 点击关联对应项目' : 'BEYOND THE DOCK · PROJECT-LINKED TOOLKIT'}
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-bold text-[#141413] sm:text-3xl">
            {lang === 'zh' ? '软件栈、研究方法与语言能力' : 'Tools, Methods & Languages'}
          </h2>
        </div>
        <span className="font-mono text-xs text-[#6E6C65]">05 CATEGORIES</span>
      </div>

      {/* Active Tool -> Project Jump Bar */}
      <div className="mb-6 flex flex-wrap items-center gap-2 rounded-2xl border border-[#E4E0D8] bg-[#F7F6F2] px-4 py-3">
        <span className="font-mono text-[11px] font-bold text-[#141413]">{selectedTool}:</span>
        {linked.length > 0 ? (
          linked.map((p) => (
            <a
              key={p.slug + p.title}
              href={`/projects/${p.slug}`}
              data-project-link={p.slug}
              className="rounded-full bg-[#0038FF] px-3 py-1 font-mono text-[11px] font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              {p.title} →
            </a>
          ))
        ) : (
          <span className="font-mono text-[11px] text-[#6E6C65]">
            {lang === 'zh' ? '通用于多个研究与课程冲刺项目' : 'Applied across multiple research & studio sprints'}
          </span>
        )}
      </div>

      <div className="divide-y divide-[#E4E0D8]">
        {groups.map((grp) => (
          <div key={grp.num} className="grid gap-4 py-5 md:grid-cols-[240px_1fr] md:items-start">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-xs font-bold text-[#0038FF]">{grp.num}</span>
              <h3 className="font-display text-base font-bold text-[#141413]">
                {lang === 'zh' ? grp.titleZh : grp.titleEn}
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {grp.items.map((item) => {
                const hasLinks = Boolean(TOOL_PROJECT_MAP[item]);
                const active = selectedTool === item;
                return (
                  <motion.button
                    key={item}
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedTool(item)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs transition-colors ${
                      active
                        ? 'border-[#0038FF] bg-[#0038FF] text-white'
                        : 'border-[#E4E0D8] bg-[#F7F6F2] text-[#141413] hover:border-[#0038FF]'
                    }`}
                  >
                    {hasLinks && (
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          active ? 'bg-[#FFB400]' : 'bg-[#0038FF]'
                        }`}
                      />
                    )}
                    <span>{item}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
