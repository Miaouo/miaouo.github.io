import React, { Component, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { LeafThrough, type LeafThroughHandle, type PageChangeDetail } from 'leafthrough/react';
import type { CaseStudy } from '../../data/projects';
import { useLang } from '../../lib/useLang';

interface Props {
  projects: CaseStudy[];
}

const MONOGRAPH_ZH_SUMMARY: Record<string, string> = {
  mumate: '为单亲母亲设计的温和理财 App · 2025 悉尼大学毕业展作品',
  'cleanzone-insight': '监测办公区空气与噪音的智能清洁排班工具',
  moonphase: '面向年轻人的情绪记录产品与校园共创装置',
  fitrealm: '移动端 AR 虚拟试穿体验设计',
  'bus-station': '面向通勤者的公交站台情绪舒缓实体装置',
  parkio: '覆盖手机、横屏 iPad 与 CarPlay 的智能停车系统',
  'campus-fire-vr': '校园火灾逃生 Unity VR 实训体验',
  'balenciaga-cacao': '无胶榫卯结构巧克力礼盒 3D 建模与实体打样',
};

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
  const stageWrapRef = useRef<HTMLDivElement | null>(null);
  const [mounted, setMounted] = useState(false);
  const [nearViewport, setNearViewport] = useState(false);
  const [webglError, setWebglError] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [viewMode, setViewMode] = useState<'book' | 'list'>('book');
  const previewBoxRef = useRef<HTMLDivElement | null>(null);
  const previewImgRef = useRef<HTMLImageElement | null>(null);
  const listWrapRef = useRef<HTMLOListElement | null>(null);

  useEffect(() => {
    if (viewMode !== 'list') return;
    const box = previewBoxRef.current;
    const img = previewImgRef.current;
    const list = listWrapRef.current;
    if (!box || !img || !list) return;

    const qx = gsap.quickTo(box, 'x', { duration: 0.45, ease: 'power3' });
    const qy = gsap.quickTo(box, 'y', { duration: 0.45, ease: 'power3' });
    const qrot = gsap.quickTo(box, 'rotation', { duration: 0.7, ease: 'power3' });
    gsap.set(box, { rotation: -4, scale: 0.65, autoAlpha: 0 });

    let lastX = 0;
    let rotTimer = 0;
    let activeRow: HTMLElement | null = null;

    const toggleShow = (on: boolean) =>
      gsap.to(box, {
        scale: on ? 1 : 0.65,
        autoAlpha: on ? 1 : 0,
        duration: on ? 0.36 : 0.22,
        ease: on ? 'expo.out' : 'power2.in',
        overwrite: 'auto',
      });

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const row = (document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-sb-work-row]') as HTMLElement | null);
      if (row !== activeRow) {
        activeRow?.classList.remove('is-active');
        activeRow = row;
        if (!row) {
          toggleShow(false);
        } else {
          row.classList.add('is-active');
          const src = row.dataset.image || '';
          if (src && img.getAttribute('src') !== src) img.src = src;
          gsap.fromTo(img, { scale: 1.12 }, { scale: 1, duration: 0.65, ease: 'expo.out' });
          toggleShow(true);
        }
      }
      const w = box.offsetWidth || 380;
      const h = box.offsetHeight || 220;
      const px = e.clientX + 36 + w <= window.innerWidth - 16 ? e.clientX + 36 : Math.max(16, e.clientX - 36 - w);
      const py = gsap.utils.clamp(16, Math.max(16, window.innerHeight - h - 16), e.clientY - h * 0.52);
      qx(px);
      qy(py);
      qrot(-4 + gsap.utils.clamp(-9, 9, (e.clientX - lastX) * 0.38));
      lastX = e.clientX;
      window.clearTimeout(rotTimer);
      rotTimer = window.setTimeout(() => qrot(-4), 130);
    };

    const onLeave = () => {
      activeRow?.classList.remove('is-active');
      activeRow = null;
      toggleShow(false);
    };

    list.addEventListener('pointermove', onMove);
    list.addEventListener('pointerleave', onLeave);
    return () => {
      window.clearTimeout(rotTimer);
      list.removeEventListener('pointermove', onMove);
      list.removeEventListener('pointerleave', onLeave);
    };
  }, [viewMode]);

  useEffect(() => {
    setMounted(true);
    const onSwap = () => setMounted(false);
    document.addEventListener('astro:before-swap', onSwap);
    return () => document.removeEventListener('astro:before-swap', onSwap);
  }, []);

  // Only boot the Three.js 3D book when the user scrolls near it (LeafThrough itself throttles texture loads to 4 concurrent)
  useEffect(() => {
    const el = stageWrapRef.current;
    if (!el || nearViewport) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setNearViewport(true);
          io.disconnect();
        }
      },
      { rootMargin: '420px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [nearViewport]);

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

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex rounded-full border border-[#DDD6C7] bg-white p-1 font-mono text-[11px] font-semibold">
            <button
              type="button"
              onClick={() => setViewMode('book')}
              className={`rounded-full px-3 py-1 transition-colors ${
                viewMode === 'book' ? 'bg-[#141413] text-white' : 'text-[#6E6C65] hover:text-[#141413]'
              }`}
            >
              {lang === 'zh' ? '3D 画册' : '3D Monograph'}
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`rounded-full px-3 py-1 transition-colors ${
                viewMode === 'list' ? 'bg-[#0038FF] text-white' : 'text-[#6E6C65] hover:text-[#141413]'
              }`}
            >
              {lang === 'zh' ? '极简索引' : 'Quick Index'}
            </button>
          </div>
          <a
            href="/projects"
            className="inline-flex w-fit items-center gap-1.5 font-mono text-xs font-medium text-[#141413] underline decoration-[#C8C3B8] underline-offset-4 transition-colors hover:decoration-[#141413]"
          >
            {lang === 'zh' ? `全部项目 (0${projects.length}) →` : `All Projects (0${projects.length}) →`}
          </a>
        </div>
      </div>

      {viewMode === 'list' ? (
        <div className="relative">
          <ol ref={listWrapRef} className="m-0 list-none border-b border-[#141413]/15 p-0">
            {projects.map((p) => (
              <li
                key={p.slug}
                data-sb-work-row
                data-image={p.cardImage}
                className="border-t border-[#141413]/15 transition-colors [&.is-active_a]:pl-4 [&.is-active_a]:text-[#0038FF]"
              >
                <a
                  href={`/projects/${p.slug}`}
                  data-project-link={p.slug}
                  className="grid grid-cols-[1fr_auto] items-baseline gap-4 py-5 transition-all duration-300 md:grid-cols-[minmax(max-content,1fr)_auto_4rem]"
                >
                  <span className="font-display text-2xl font-bold tracking-tight sm:text-4xl">
                    <span className="mr-3 font-mono text-xs font-medium text-[#6E6C65]">{p.order}</span>
                    {p.shortTitle}
                  </span>
                  <span className="hidden flex-wrap justify-end gap-1.5 font-mono text-[11px] md:flex">
                    {p.tools.slice(0, 4).map((t) => (
                      <span key={t} className="rounded-full border border-[#141413]/15 bg-white px-2.5 py-0.5 text-[#3E3D39]">
                        {t}
                      </span>
                    ))}
                  </span>
                  <span className="text-right font-mono text-xs text-[#6E6C65]">{p.year}</span>
                </a>
              </li>
            ))}
          </ol>

          <div
            ref={previewBoxRef}
            aria-hidden="true"
            className="pointer-events-none fixed left-0 top-0 z-30 hidden aspect-[16/10] w-[min(36vw,440px)] overflow-hidden rounded-2xl border border-black/10 bg-white shadow-2xl md:block"
          >
            <img ref={previewImgRef} alt="" className="h-full w-full object-cover" />
          </div>
        </div>
      ) : (
        <>

      {/* Real WebGL Three.js Leafthrough Magazine Stage (Deferred until near viewport) */}
      <div ref={stageWrapRef} data-ksen-book-stage className="relative mx-auto w-full py-2">
        {mounted && nearViewport && !webglError ? (
          <BookErrorBoundary fallback={fallbackView}>
            <div className="h-[440px] w-full rounded-2xl bg-[#F5F2EB] sm:h-[520px] lg:h-[580px]">
              <LeafThrough
                ref={bookRef}
                pages={MONOGRAPH_PAGES}
                startPage={1}
                preload={18}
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
        ) : webglError ? (
          fallbackView
        ) : (
          <div className="flex h-[440px] w-full items-center justify-center rounded-2xl border border-[#DDD6C7]/70 bg-[#F5F2EB] sm:h-[520px] lg:h-[580px]">
            <span className="font-mono text-xs tracking-widest text-[#6E6C65]">
              {lang === 'zh' ? '正在打开 3D 作品画册…' : 'OPENING 3D MONOGRAPH…'}
            </span>
          </div>
        )}
      </div>

      {/* Clean Active Work Bar with Chinese One-Line Guide */}
      <div className="mt-4 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#DDD6C7] bg-white/90 px-5 py-4 backdrop-blur-xs sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <span
            className="mt-1.5 h-3.5 w-3.5 shrink-0 rounded-full border border-black/15"
            style={{ backgroundColor: current.theme.primary }}
          />
          <div>
            <a
              href={`/projects/${current.slug}`}
              data-project-link={current.slug}
              data-particle-colors={current.theme.particleColors.join(',')}
              className="font-display text-lg font-bold text-[#141413] hover:underline"
            >
              {current.shortTitle}
              <span className="ml-2 font-mono text-[11px] font-medium text-[#6E6C65]">
                {current.order} / 0{projects.length}
              </span>
            </a>
            <p className="mt-0.5 text-xs leading-relaxed text-[#52504A] sm:text-sm">
              {lang === 'zh'
                ? MONOGRAPH_ZH_SUMMARY[current.slug] || current.tagline.zh
                : current.tagline.en}
            </p>
          </div>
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

      {/* 01–08 Compact Single-Row Quick-Jump Strip (never wraps to 2 awkward rows on desktop) */}
      <div
        className="mt-4 flex flex-nowrap items-center justify-start gap-1.5 overflow-x-auto pb-1 lg:justify-between"
        role="tablist"
        aria-label="Project quick jump"
      >
        {projects.map((p, i) => {
          const active = i === activeIdx;
          const compactLabel =
            p.slug === 'bus-station'
              ? 'First Aid Kit'
              : p.slug === 'balenciaga-cacao'
                ? 'Cacao'
                : p.slug === 'campus-fire-vr'
                  ? 'Fire VR'
                  : p.shortTitle;
          return (
            <button
              key={p.slug}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => jumpToProject(i)}
              className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] whitespace-nowrap transition-all ${
                active
                  ? 'border-[#141413] bg-[#141413] text-[#F7F6F2]'
                  : 'border-[#DDD6C7] bg-white text-[#3E3D39] hover:border-[#141413]'
              }`}
            >
              <span className="h-2 w-2 shrink-0 rounded-full border border-black/10" style={{ backgroundColor: p.theme.primary }} />
              <span className="font-semibold">{p.order}</span>
              <span>{compactLabel}</span>
            </button>
          );
        })}
      </div>
        </>
      )}
    </div>
  );
}
