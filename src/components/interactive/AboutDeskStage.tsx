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

  const quickFacts = [
    {
      labelEn: 'BASED IN',
      labelZh: '坐标',
      valEn: 'Sydney, Australia',
      valZh: '悉尼 · 澳大利亚',
      accent: '#0038FF',
    },
    {
      labelEn: 'EDUCATION',
      labelZh: '专业背景',
      valEn: 'B.Des Interaction · USyd',
      valZh: '悉尼大学 · 交互设计',
      accent: '#FF5A00',
    },
    {
      labelEn: 'LANGUAGES',
      labelZh: '语言',
      valEn: 'EN · 中文 · 日本語',
      valZh: '中文 · EN · 日本語',
      accent: '#141413',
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
            ? '悉尼大学交互设计学士毕业生。相比让人刷到停不下来的界面，我更喜欢做那些让人觉得舒服的软件和实体交互。'
            : 'Interaction Design graduate from the University of Sydney. Instead of building interfaces that keep people endlessly scrolling, I prefer making software and physical objects that feel calm and comfortable.'}
        </motion.p>

        {/* Clean 3-Column Personal Meta Strip (Design Principles live exclusively in the flingable card deck below) */}
        <div className="mt-10 grid gap-4 border-y border-[#E4E0D8] py-6 sm:grid-cols-3">
          {quickFacts.map((item, idx) => (
            <motion.div
              key={item.labelEn}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.16 + idx * 0.06 }}
              className="space-y-1"
            >
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em]" style={{ color: item.accent }}>
                {lang === 'zh' ? item.labelZh : item.labelEn}
              </p>
              <p className="font-display text-sm font-bold text-[#141413] sm:text-base">
                {lang === 'zh' ? item.valZh : item.valEn}
              </p>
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

export interface BilingualSkill {
  en: string;
  zh: string;
}

export interface WorkflowStageGroup {
  num: string;
  titleEn: string;
  titleZh: string;
  summaryEn: string;
  summaryZh: string;
  items: BilingualSkill[];
}

export interface LanguageItem {
  nameEn: string;
  nameZh: string;
  levelEn: string;
  levelZh: string;
}

export function InteractiveToolkitLedger({
  groups,
  languages,
}: {
  groups: WorkflowStageGroup[];
  languages: LanguageItem[];
}) {
  const lang = useLang();

  return (
    <div className="mt-12 rounded-3xl border border-[#E4E0D8] bg-white p-6 sm:p-10">
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#0038FF]">
            {lang === 'zh' ? '从调研到落地 · 四阶段能力图谱' : 'END-TO-END WORKFLOW · CORE CAPABILITIES'}
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-bold text-[#141413] sm:text-3xl">
            {lang === 'zh' ? '我如何把想法做成真实作品' : 'How I Take Ideas from Research to Reality'}
          </h2>
        </div>
        <span className="font-mono text-xs text-[#6E6C65]">
          {lang === 'zh' ? '04 阶段闭环' : '04 STAGES'}
        </span>
      </div>

      {/* 2x2 Clean Bilingual Workflow Cards */}
      <div className="grid gap-5 md:grid-cols-2">
        {groups.map((grp) => (
          <div
            key={grp.num}
            className="flex flex-col justify-between rounded-2xl border border-[#E4E0D8] bg-[#FAF9F5] p-5 transition-colors hover:border-[#0038FF]/40 sm:p-6"
          >
            <div>
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-xs font-bold text-[#0038FF]">{grp.num}</span>
                <h3 className="font-display text-lg font-bold text-[#141413]">
                  {lang === 'zh' ? grp.titleZh : grp.titleEn}
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#52504A]">
                {lang === 'zh' ? grp.summaryZh : grp.summaryEn}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#E4E0D8]/80 pt-4">
              {grp.items.map((item) => (
                <span
                  key={item.en}
                  className="rounded-full border border-[#E4E0D8] bg-white px-3 py-1 text-xs font-medium text-[#141413]"
                >
                  {lang === 'zh' ? item.zh : item.en}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Compact Bilingual Languages Strip */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E4E0D8] bg-[#F7F6F2] px-5 py-3.5">
        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#6E6C65]">
          {lang === 'zh' ? '语言能力' : 'LANGUAGES'}
        </span>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[#141413]">
          {languages.map((l) => (
            <span key={l.nameEn} className="inline-flex items-baseline gap-1.5">
              <strong className="font-semibold">{lang === 'zh' ? l.nameZh : l.nameEn}</strong>
              <span className="text-[#6E6C65]">· {lang === 'zh' ? l.levelZh : l.levelEn}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
