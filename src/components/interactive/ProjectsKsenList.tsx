import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import type { CaseStudy, FilterGroup } from '../../data/projects';
import { useLang } from '../../lib/useLang';
import {
  MiaOvalBadgeSvg,
  WalkingSparkMascotSvg,
  WingedFastCraftSvg,
  GreenOkMakerSvg,
  CobaltExclaimSvg,
  YellowStarburstSvg,
} from './ExtrafazantStickers';

type ViewMode = 'split' | 'spread' | 'format';

interface Props {
  projects: CaseStudy[];
}

const ASCII_GLYPHS = ['@', '#', '%', '*', '+', ':', '.'];

const FORMAT_SPECS: Record<string, { aspect: string; formatLabel: string }> = {
  mumate: { aspect: 'aspect-[3/4]', formatLabel: 'MOBILE 9:19.5' },
  'cleanzone-insight': { aspect: 'aspect-[16/10]', formatLabel: 'WEB TELEMETRY 16:10' },
  moonphase: { aspect: 'aspect-[16/10]', formatLabel: 'CO-DESIGN ZINE 16:10' },
  fitrealm: { aspect: 'aspect-[4/4.6]', formatLabel: 'AR LOOKBOOK 4:4.6' },
  'bus-station': { aspect: 'aspect-[4/3]', formatLabel: 'SPATIAL CAD 4:3' },
  parkio: { aspect: 'aspect-[16/10]', formatLabel: 'IPAD 1194×834' },
  'campus-fire-vr': { aspect: 'aspect-[16/9]', formatLabel: 'STEAMVR 16:9' },
  'balenciaga-cacao': { aspect: 'aspect-[3/4]', formatLabel: 'EXHIBITION POSTER 3:4' },
};

const CORNER_STICKERS = [
  <MiaOvalBadgeSvg key="mw" className="w-20 h-14 drop-shadow-md" />,
  <WalkingSparkMascotSvg key="spark" className="w-16 h-20 drop-shadow-md" />,
  <CobaltExclaimSvg key="calm" className="w-24 h-16 drop-shadow-md" />,
  <GreenOkMakerSvg key="ok" className="w-22 h-18 drop-shadow-md" />,
  <YellowStarburstSvg key="star" className="w-16 h-16 drop-shadow-md" />,
  <WingedFastCraftSvg key="wing" className="w-24 h-14 drop-shadow-md" />,
];

function KsenAsciiHoverCanvas({
  active,
  colors,
}: {
  active: boolean;
  colors: string[];
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !active) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let t = 0;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const cell = 14;
      const cols = Math.ceil(w / cell);
      const rows = Math.ceil(h / cell);
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const wave = Math.sin(t * 2.5 + r * 0.45 + c * 0.35);
          if (wave < 0.08) continue;
          const col = colors[(r + c) % colors.length];
          const cx = c * cell + cell * 0.5;
          const cy = r * cell + cell * 0.5;
          ctx.globalAlpha = 0.25 + wave * 0.45;
          if ((r * 7 + c * 13) % 14 === 0) {
            ctx.strokeStyle = col;
            ctx.lineWidth = 1;
            ctx.strokeRect(cx - 4, cy - 4, 8, 8);
            ctx.beginPath();
            ctx.moveTo(cx - 4, cy + 4);
            ctx.lineTo(cx + 4, cy - 4);
            ctx.stroke();
            continue;
          }
          const idx = Math.floor(((wave + 1) * 0.5) * (ASCII_GLYPHS.length - 1));
          ctx.fillStyle = col;
          ctx.fillText(ASCII_GLYPHS[idx], cx, cy);
        }
      }
      ctx.globalAlpha = 1;

      if (!prefersReduced) {
        t += 0.035;
        raf = requestAnimationFrame(draw);
      }
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [active, colors]);

  if (!active) return null;
  return (
    <canvas
      ref={canvasRef}
      width={420}
      height={280}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

export function ProjectsKsenList({ projects }: Props) {
  const lang = useLang();
  const [filter, setFilter] = useState<'all' | FilterGroup>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('split');
  const [activeSlug, setActiveSlug] = useState<string>(projects[0]?.slug || 'mumate');
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  const visible = filter === 'all' ? projects : projects.filter((p) => p.filterGroup === filter);
  const preview = visible.find((p) => p.slug === activeSlug) || visible[0] || projects[0];
  const previewIdx = Math.max(0, projects.findIndex((p) => p.slug === preview.slug));

  const filterTabs: { id: 'all' | FilterGroup; en: string; zh: string }[] = [
    { id: 'all', en: `All (${projects.length})`, zh: `全部 (${projects.length})` },
    { id: 'product', en: 'UX & Product', zh: 'UX 与产品' },
    { id: 'data', en: 'Data & Code', zh: '数据与代码' },
    { id: 'spatial', en: 'Spatial & VR', zh: '空间与 VR' },
  ];

  const viewTabs: { id: ViewMode; en: string; zh: string }[] = [
    { id: 'split', en: 'Interactive Split', zh: '分栏预览' },
    { id: 'spread', en: 'Editorial Spread', zh: '双图画报' },
    { id: 'format', en: 'Format Wall', zh: '画幅墙' },
  ];

  return (
    <div className="space-y-8">
      {/* Unified Filter + View Switcher Bar (Clean Light Extrafazant Controls, ZERO Notes) */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E0D8] pb-5">
        <div className="flex flex-wrap gap-2">
          {filterTabs.map((t) => {
            const active = filter === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setFilter(t.id);
                  const nextList = t.id === 'all' ? projects : projects.filter((p) => p.filterGroup === t.id);
                  if (nextList.length && !nextList.some((p) => p.slug === activeSlug)) {
                    setActiveSlug(nextList[0].slug);
                  }
                }}
                className={`rounded-full border px-4 py-1.5 font-mono text-xs font-semibold transition-all ${
                  active
                    ? 'border-[#0038FF] bg-[#0038FF] text-white shadow-xs'
                    : 'border-[#E4E0D8] bg-white text-[#3E3D39] hover:border-[#0038FF] hover:text-[#0038FF]'
                }`}
              >
                {lang === 'zh' ? t.zh : t.en}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-full border border-[#E4E0D8] bg-white p-1">
            {viewTabs.map((v) => {
              const isOn = viewMode === v.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setViewMode(v.id)}
                  className={`rounded-full px-3.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                    isOn ? 'bg-[#141413] text-white' : 'text-[#6E6C65] hover:text-[#141413]'
                  }`}
                >
                  {lang === 'zh' ? v.zh : v.en}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* MODE 1: Interactive Split (Left Index + Right Light Extrafazant Color Stage) */}
      {viewMode === 'split' && (
        <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="divide-y divide-[#E4E0D8] border-b border-[#E4E0D8]">
            {visible.map((p) => {
              const isActive = preview?.slug === p.slug;
              return (
                <div
                  key={p.slug}
                  onMouseEnter={() => {
                    setActiveSlug(p.slug);
                    setHoveredSlug(p.slug);
                  }}
                  onMouseLeave={() => setHoveredSlug(null)}
                  className="group relative py-5 transition-colors"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <div className="flex min-w-0 items-baseline gap-4">
                      <span
                        className="font-mono text-xs font-bold transition-colors"
                        style={{ color: isActive ? p.theme.primary : '#6E6C65' }}
                      >
                        {p.order}
                      </span>
                      <a
                        href={`/projects/${p.slug}`}
                        data-project-link={p.slug}
                        data-particle-colors={p.theme.particleColors.join(',')}
                        onFocus={() => setActiveSlug(p.slug)}
                        className="font-display text-2xl font-bold tracking-tight text-[#141413] transition-transform group-hover:translate-x-1 sm:text-3xl"
                      >
                        {p.shortTitle}
                      </a>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <span
                        className="hidden rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold sm:inline-block"
                        style={{
                          backgroundColor: isActive ? p.theme.primary : '#EFECE6',
                          color: isActive ? p.theme.primaryInk : '#52504A',
                        }}
                      >
                        {p.course}
                      </span>
                      <a
                        href={`/projects/${p.slug}/process`}
                        className="rounded-full border border-[#E4E0D8] bg-white px-3 py-1 font-mono text-[11px] font-medium text-[#141413] transition-colors hover:border-[#141413] hover:bg-[#141413] hover:text-white"
                      >
                        {lang === 'zh' ? '迭代' : 'Process'}
                      </a>
                      <a
                        href={`/projects/${p.slug}`}
                        data-project-link={p.slug}
                        data-particle-colors={p.theme.particleColors.join(',')}
                        className="font-mono text-sm font-bold text-[#141413] transition-transform group-hover:translate-x-1"
                        aria-label={`Open ${p.shortTitle}`}
                      >
                        →
                      </a>
                    </div>
                  </div>

                  <p className="mt-1.5 pl-8 text-sm leading-relaxed text-[#52504A]">
                    {lang === 'zh' ? p.tagline.zh : p.tagline.en}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Right Sticky Light Extrafazant Stage (NO black background!) */}
          <div className="hidden lg:block lg:sticky lg:top-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={preview.slug}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="relative overflow-visible rounded-3xl border-2 bg-white p-6 shadow-[0_24px_60px_-28px_rgba(20,20,19,0.18)]"
                style={{ borderColor: preview.theme.primary }}
              >
                {/* Playful Extrafazant Illustrated Sticker perched on top-right corner */}
                <div className="pointer-events-none absolute -top-6 -right-4 z-20 rotate-6 transition-transform">
                  {CORNER_STICKERS[previewIdx % CORNER_STICKERS.length]}
                </div>

                <div className="mb-4 flex items-center justify-between gap-3 pr-14">
                  <span
                    className="inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider"
                    style={{
                      backgroundColor: preview.theme.primary,
                      color: preview.theme.primaryInk,
                    }}
                  >
                    {preview.order} · {preview.year} · {preview.course}
                  </span>
                  <span className="font-mono text-[11px] text-[#6E6C65]">
                    {lang === 'zh' ? preview.category.zh : preview.category.en}
                  </span>
                </div>

                <a
                  href={`/projects/${preview.slug}`}
                  data-project-link={preview.slug}
                  data-particle-colors={preview.theme.particleColors.join(',')}
                  className="group relative block overflow-hidden rounded-2xl border border-[#E4E0D8] bg-[#FAF8F4]"
                >
                  <img
                    data-ksen-preview-img
                    src={preview.cardImage}
                    alt={preview.heroAlt}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <KsenAsciiHoverCanvas
                    active={hoveredSlug === preview.slug}
                    colors={preview.theme.particleColors}
                  />
                </a>

                <div className="mt-5 flex items-baseline justify-between gap-3">
                  <h2 className="font-display text-2xl font-bold text-[#141413]">{preview.shortTitle}</h2>
                  <div className="flex gap-1.5">
                    {preview.theme.particleColors.slice(0, 4).map((hex) => (
                      <span
                        key={hex}
                        className="h-3 w-3 rounded-full border border-black/15"
                        style={{ backgroundColor: hex }}
                        title={hex}
                      />
                    ))}
                  </div>
                </div>

                <p className="mt-2 text-sm leading-relaxed text-[#4A4842]">
                  {lang === 'zh' ? preview.tagline.zh : preview.tagline.en}
                </p>

                <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[#E4E0D8] pt-4">
                  {preview.metrics.map((m) => (
                    <div key={m.value} className="rounded-xl bg-[#F7F6F2] p-2.5">
                      <p className="font-display text-sm font-extrabold" style={{ color: preview.theme.primary }}>
                        {m.value}
                      </p>
                      <p className="mt-0.5 text-[10px] leading-tight text-[#52504A]">
                        {lang === 'zh' ? m.label.zh : m.label.en}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* MODE 2: Light Extrafazant Editorial Spread */}
      {viewMode === 'spread' && (
        <div className="space-y-8">
          {visible.map((p, idx) => (
            <div
              key={p.slug}
              onMouseEnter={() => setHoveredSlug(p.slug)}
              onMouseLeave={() => setHoveredSlug(null)}
              className="group relative overflow-visible rounded-3xl border-2 bg-white p-5 shadow-xs transition-shadow hover:shadow-xl sm:p-7"
              style={{ borderColor: p.theme.primary }}
            >
              {idx % 2 === 0 && (
                <div className="pointer-events-none absolute -top-5 -right-3 z-10 hidden sm:block">
                  {CORNER_STICKERS[idx % CORNER_STICKERS.length]}
                </div>
              )}

              <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E0D8] pb-4">
                <div className="flex flex-wrap items-baseline gap-3">
                  <span
                    className="rounded-full px-3 py-0.5 font-mono text-xs font-bold"
                    style={{ backgroundColor: p.theme.primary, color: p.theme.primaryInk }}
                  >
                    {p.order} · {p.course}
                  </span>
                  <a
                    href={`/projects/${p.slug}`}
                    data-project-link={p.slug}
                    data-particle-colors={p.theme.particleColors.join(',')}
                    className="font-display text-2xl font-bold tracking-tight text-[#141413] hover:underline sm:text-3xl"
                  >
                    {p.shortTitle}
                  </a>
                  <span className="font-mono text-xs text-[#6E6C65]">
                    {lang === 'zh' ? p.category.zh : p.category.en}
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <a
                    href={`/projects/${p.slug}/process`}
                    className="rounded-full border border-[#E4E0D8] bg-[#F7F6F2] px-3.5 py-1.5 font-mono text-xs font-medium text-[#141413] transition-colors hover:bg-[#141413] hover:text-white"
                  >
                    {lang === 'zh' ? '迭代' : 'Process'}
                  </a>
                  <a
                    href={`/projects/${p.slug}`}
                    data-project-link={p.slug}
                    data-particle-colors={p.theme.particleColors.join(',')}
                    className="rounded-full px-4 py-1.5 font-mono text-xs font-bold transition-transform hover:-translate-y-0.5"
                    style={{
                      backgroundColor: p.theme.primary,
                      color: p.theme.primaryInk,
                    }}
                  >
                    {lang === 'zh' ? '查看项目 →' : 'Open →'}
                  </a>
                </div>
              </div>

              <a
                href={`/projects/${p.slug}`}
                data-project-link={p.slug}
                data-particle-colors={p.theme.particleColors.join(',')}
                className="grid gap-4 md:grid-cols-2"
              >
                <div className="relative overflow-hidden rounded-2xl border border-[#E4E0D8] bg-[#FAF8F4]">
                  <img
                    src={p.cardImage}
                    alt={p.heroAlt}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <KsenAsciiHoverCanvas active={hoveredSlug === p.slug} colors={p.theme.particleColors} />
                </div>
                <div className="relative overflow-hidden rounded-2xl border border-[#E4E0D8] bg-[#FAF8F4]">
                  <img
                    src={p.secondaryPreview}
                    alt={`${p.shortTitle} detail view`}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <KsenAsciiHoverCanvas active={hoveredSlug === p.slug} colors={p.theme.particleColors} />
                </div>
              </a>
            </div>
          ))}
        </div>
      )}

      {/* MODE 3: Format Wall (Clean Light Proportioned Frames) */}
      {viewMode === 'format' && (
        <div className="grid gap-8 md:grid-cols-2">
          {visible.map((p) => {
            const spec = FORMAT_SPECS[p.slug] || { aspect: 'aspect-[4/3]', formatLabel: 'CASE STUDY' };
            return (
              <div
                key={p.slug}
                onMouseEnter={() => setHoveredSlug(p.slug)}
                onMouseLeave={() => setHoveredSlug(null)}
                className="group rounded-3xl border-2 bg-white p-5 shadow-xs transition-shadow hover:shadow-lg"
                style={{ borderColor: p.theme.border }}
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#6E6C65]">
                    {p.order} · {spec.formatLabel}
                  </span>
                  <span
                    className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold"
                    style={{ backgroundColor: p.theme.primary, color: p.theme.primaryInk }}
                  >
                    {p.course}
                  </span>
                </div>

                <a
                  href={`/projects/${p.slug}`}
                  data-project-link={p.slug}
                  data-particle-colors={p.theme.particleColors.join(',')}
                  className={`relative block overflow-hidden rounded-2xl border border-[#E4E0D8] bg-[#FAF8F4] ${spec.aspect}`}
                >
                  <img
                    src={p.heroImage}
                    alt={p.heroAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <KsenAsciiHoverCanvas active={hoveredSlug === p.slug} colors={p.theme.particleColors} />
                </a>

                <div className="mt-4 flex items-baseline justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#141413]">{p.shortTitle}</h3>
                    <p className="mt-0.5 text-xs text-[#6E6C65]">
                      {lang === 'zh' ? p.tagline.zh : p.tagline.en}
                    </p>
                  </div>
                  <a
                    href={`/projects/${p.slug}/process`}
                    className="shrink-0 rounded-full border border-[#E4E0D8] bg-[#F7F6F2] px-3 py-1 font-mono text-[11px] font-medium text-[#141413] hover:bg-[#141413] hover:text-white"
                  >
                    {lang === 'zh' ? '迭代' : 'Process'}
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
