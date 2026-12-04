import React, { Component, useEffect, useRef, useState } from 'react';
import { LeafThrough, type LeafThroughHandle, type PageChangeDetail } from 'leafthrough/react';
import type { CaseStudy } from '../../data/projects';
import { useLang } from '../../lib/useLang';

interface Props {
  projects: CaseStudy[];
}

const MONOGRAPH_PAGES = Array.from({ length: 18 }, (_, i) => {
  const num = String(i + 1).padStart(2, '0');
  return `/images/monograph/page-${num}.webp`;
});

interface ErrorBoundaryState {
  hasError: boolean;
}

class BookErrorBoundary extends Component<{ children: React.ReactNode; fallback: React.ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export function LeafthroughBook({ projects }: Props) {
  const lang = useLang();
  const bookRef = useRef<LeafThroughHandle>(null);
  const [mounted, setMounted] = useState(false);
  const [webglError, setWebglError] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    setMounted(true);
    const onSwap = () => setMounted(false);
    document.addEventListener('astro:before-swap', onSwap);
    return () => document.removeEventListener('astro:before-swap', onSwap);
  }, []);

  const current = projects[activeIdx] || projects[0];

  const handlePageChange = (detail: PageChangeDetail) => {
    const firstPage = detail.visiblePages?.[0] ?? detail.page;
    const pIdx = Math.min(projects.length - 1, Math.max(0, Math.floor((firstPage - 1) / 2)));
    setActiveIdx(pIdx);
  };

  const jumpToProject = (idx: number) => {
    setActiveIdx(idx);
    const spreadPage = idx * 2 + 1;
    bookRef.current?.goTo(spreadPage);
  };

  const fallbackView = (
    <div className="grid overflow-hidden rounded-3xl border border-[#DDD6C7] bg-[#F5F2EB] md:grid-cols-2">
      <div className="flex flex-col justify-between p-8" style={{ backgroundColor: current.theme.bg }}>
        <div>
          <h3 className="font-display text-3xl font-bold" style={{ color: current.theme.ink }}>
            {current.shortTitle}
          </h3>
          <p className="mt-3 text-sm leading-relaxed" style={{ color: current.theme.muted }}>
            {lang === 'zh' ? current.tagline.zh : current.tagline.en}
          </p>
        </div>
      </div>
      <a
        href={`/projects/${current.slug}`}
        data-project-link={current.slug}
        data-particle-colors={current.theme.particleColors.join(',')}
        className="flex items-center justify-center bg-[#EFECE6] p-6"
      >
        <img src={current.cardImage} alt={current.heroAlt} className="max-h-[340px] rounded-2xl object-contain" />
      </a>
    </div>
  );

  return (
    <div className="w-full">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6E6C65]">
            {lang === 'zh'
              ? `01 — 0${projects.length} 个精选作品立体画册`
              : `01 — ALL 0${projects.length} PROJECTS 3D MONOGRAPH`}
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-bold text-[#141413] sm:text-3xl">
            {lang === 'zh' ? '拖拽或点击页角翻阅画册，或按编号直达项目' : 'Drag or click page corners to turn, or jump by index'}
          </h2>
        </div>

        <a
          href="/projects"
          className="inline-flex w-fit items-center gap-1.5 font-mono text-xs font-medium text-[#141413] underline decoration-[#C8C3B8] underline-offset-4 transition-colors hover:decoration-[#141413]"
        >
          {lang === 'zh' ? `全部项目 (0${projects.length}) →` : `All Projects (0${projects.length}) →`}
        </a>
      </div>

      {/* Real WebGL Three.js Leafthrough Magazine Stage */}
      <div data-ksen-book-stage className="relative mx-auto w-full py-2">
        {mounted && !webglError ? (
          <BookErrorBoundary fallback={fallbackView}>
            <div className="h-[440px] w-full sm:h-[520px] lg:h-[580px]">
              <LeafThrough
                ref={bookRef}
                pages={MONOGRAPH_PAGES}
                startPage={1}
                layout="auto"
                pageAspect={1.333}
                bleed={true}
                paper={{
                  grain: true,
                  inkGloss: 0.35,
                  wrinkles: 0.85,
                  bulge: 0.9,
                  backColor: '#F5F2EB',
                }}
                motion={{
                  curl: 1.05,
                  hoverLift: 0.04,
                  speed: 1.0,
                }}
                interaction={{
                  drag: true,
                  click: true,
                  hover: true,
                  keyboard: true,
                }}
                onPageChange={handlePageChange}
                onError={() => setWebglError(true)}
                className="h-full w-full"
              />
            </div>
          </BookErrorBoundary>
        ) : (
          fallbackView
        )}
      </div>

      {/* Clean Minimal Active Work Bar (No course/date clutter) */}
      <div className="mt-4 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#DDD6C7] bg-white/90 px-5 py-4 backdrop-blur-xs sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <span
            className="h-3.5 w-3.5 shrink-0 rounded-full border border-black/15"
            style={{ backgroundColor: current.theme.primary }}
          />
          <a
            href={`/projects/${current.slug}`}
            data-project-link={current.slug}
            data-particle-colors={current.theme.particleColors.join(',')}
            className="font-display text-lg font-bold text-[#141413] hover:underline"
          >
            {current.shortTitle}
            <span className="ml-2 font-sans text-xs font-normal text-[#6E6C65]">
              — {lang === 'zh' ? current.category.zh : current.category.en}
            </span>
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={`/projects/${current.slug}`}
            data-project-link={current.slug}
            data-particle-colors={current.theme.particleColors.join(',')}
            className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-transform hover:-translate-y-0.5"
            style={{ backgroundColor: current.theme.primary, color: current.theme.primaryInk }}
          >
            {lang === 'zh' ? '进入项目 →' : 'Open Case →'}
          </a>
          <a
            href={`/projects/${current.slug}/process`}
            className="inline-flex items-center rounded-full border border-[#DDD6C7] bg-[#F7F6F2] px-4 py-2 font-mono text-xs font-medium text-[#141413] hover:border-[#141413]"
          >
            {lang === 'zh' ? '迭代' : 'Process'}
          </a>
          <div className="ml-1 flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => bookRef.current?.prev()}
              aria-label="Previous spread"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DDD6C7] bg-white text-xs text-[#141413] hover:bg-[#141413] hover:text-white"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => bookRef.current?.next()}
              aria-label="Next spread"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DDD6C7] bg-white text-xs text-[#141413] hover:bg-[#141413] hover:text-white"
            >
              →
            </button>
          </div>
        </div>
      </div>

      {/* 01–08 Quick-Jump Strip */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2" role="tablist" aria-label="Project quick jump">
        {projects.map((p, i) => {
          const active = i === activeIdx;
          return (
            <button
              key={p.slug}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => jumpToProject(i)}
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-xs transition-all ${
                active
                  ? 'border-[#141413] bg-[#141413] text-[#F7F6F2]'
                  : 'border-[#DDD6C7] bg-white text-[#3E3D39] hover:border-[#141413]'
              }`}
            >
              <span className="h-2.5 w-2.5 rounded-full border border-black/10" style={{ backgroundColor: p.theme.primary }} />
              <span>{p.order}</span>
              <span className="hidden sm:inline">{p.shortTitle}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
