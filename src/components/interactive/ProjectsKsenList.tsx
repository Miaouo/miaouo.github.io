import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { CaseStudy, FilterGroup } from '../../data/projects';
import { useLang } from '../../lib/useLang';

gsap.registerPlugin(ScrollTrigger);

interface Props {
  projects: CaseStudy[];
}

// Soft light-paper ambient tint per project (zero dark slabs)
const SOFT_BG_TINT: Record<string, string> = {
  mumate: '#F2F8FD',
  'cleanzone-insight': '#F3F4FC',
  moonphase: '#F8F4FF',
  fitrealm: '#F5F5FA',
  'bus-station': '#FDF8EC',
  parkio: '#EFF8F4',
  'campus-fire-vr': '#FBF3F1',
  'balenciaga-cacao': '#F7F4F0',
};

export function ProjectsKsenList({ projects }: Props) {
  const lang = useLang();
  const [filter, setFilter] = useState<'all' | FilterGroup>('all');
  const [activeSlug, setActiveSlug] = useState<string>(projects[0]?.slug || 'mumate');
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const pillRef = useRef<HTMLDivElement | null>(null);

  const visible = filter === 'all' ? projects : projects.filter((p) => p.filterGroup === filter);
  const activeBg = SOFT_BG_TINT[activeSlug] || '#F7F6F2';

  const filterTabs: { id: 'all' | FilterGroup; en: string; zh: string }[] = [
    { id: 'all', en: `All (${projects.length})`, zh: `全部 (${projects.length})` },
    { id: 'product', en: 'UX & Product', zh: 'UX 与产品' },
    { id: 'data', en: 'Data & Code', zh: '数据与代码' },
    { id: 'spatial', en: 'Spatial & VR', zh: '空间与 VR' },
  ];

  useEffect(() => {
    const wrap = wrapRef.current;
    const pill = pillRef.current;
    if (!wrap) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const cleanups: (() => void)[] = [];

    // Floating cursor pill ("View ↗") over project image frames
    if (pill && !reduced) {
      const qx = gsap.quickTo(pill, 'x', { duration: 0.36, ease: 'power3' });
      const qy = gsap.quickTo(pill, 'y', { duration: 0.36, ease: 'power3' });
      gsap.set(pill, { xPercent: -50, yPercent: -50, scale: 0, autoAlpha: 0 });
      let shown = false;
      let ptr: { x: number; y: number } | null = null;

      const hidePill = () => {
        shown = false;
        gsap.to(pill, { scale: 0, autoAlpha: 0, duration: 0.18, overwrite: 'auto' });
      };

      const checkHit = () => {
        const el = ptr ? document.elementFromPoint(ptr.x, ptr.y) : null;
        const hit = !!el && !!el.closest('[data-gallery-media]');
        if (hit !== shown) {
          shown = hit;
          gsap.to(
            pill,
            hit
              ? { scale: 1, autoAlpha: 1, duration: 0.32, ease: 'back.out(2)', overwrite: 'auto' }
              : { scale: 0, autoAlpha: 0, duration: 0.18, overwrite: 'auto' }
          );
        }
      };
      const onMove = (e: PointerEvent) => {
        if (e.pointerType === 'touch') return;
        ptr = { x: e.clientX, y: e.clientY };
        qx(e.clientX);
        qy(e.clientY);
        checkHit();
      };
      const onLeave = () => {
        ptr = null;
        hidePill();
      };
      window.addEventListener('pointermove', onMove);
      document.documentElement.addEventListener('pointerleave', onLeave);
      window.addEventListener('blur', onLeave);
      window.addEventListener('scroll', checkHit, { passive: true });
      document.addEventListener('astro:before-swap', onLeave);
      cleanups.push(() => {
        hidePill();
        window.removeEventListener('pointermove', onMove);
        document.documentElement.removeEventListener('pointerleave', onLeave);
        window.removeEventListener('blur', onLeave);
        window.removeEventListener('scroll', checkHit);
        document.removeEventListener('astro:before-swap', onLeave);
      });
    }

    const ctx = gsap.context(() => {
      const rows = Array.from(wrap.querySelectorAll<HTMLElement>('[data-gallery-row]'));
      rows.forEach((row) => {
        const slug = row.dataset.slug || '';
        ScrollTrigger.create({
          trigger: row,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: () => slug && setActiveSlug(slug),
          onEnterBack: () => slug && setActiveSlug(slug),
        });

        if (reduced) return;
        const frame = row.querySelector<HTMLElement>('[data-gallery-curtain]');
        const img = frame?.querySelector('img');
        if (frame) {
          gsap.fromTo(
            frame,
            { clipPath: 'inset(16% 0% 16% 0% round 20px)', opacity: 0.2 },
            {
              clipPath: 'inset(0% 0% 0% 0% round 20px)',
              opacity: 1,
              duration: 0.9,
              ease: 'power3.out',
              scrollTrigger: { trigger: row, start: 'top 86%', once: true },
            }
          );
        }
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.14 },
            {
              scale: 1,
              duration: 1.15,
              ease: 'power3.out',
              scrollTrigger: { trigger: row, start: 'top 86%', once: true },
            }
          );
        }
      });
    }, wrapRef);

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, [filter]);

  const jumpToCase = (slug: string) => {
    setActiveSlug(slug);
    const el = document.getElementById(`case-${slug}`);
    if (!el) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -120 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      ref={wrapRef}
      style={{ backgroundColor: activeBg }}
      className="-mx-5 rounded-3xl px-5 py-6 transition-colors duration-700 sm:-mx-8 sm:px-8 sm:py-8"
    >
      {/* Floating Cursor Pill ("View ↗") */}
      <div
        ref={pillRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-40 hidden scale-0 rounded-full bg-[#0038FF] px-4 py-1.5 font-mono text-xs font-bold tracking-wider text-white opacity-0 shadow-xl md:block"
      >
        {lang === 'zh' ? '进入案例 ↗' : 'VIEW CASE ↗'}
      </div>

      {/* Clean Non-Sticky Two-Row Filter & Numbered Quick-Jump Bar (Never floats mid-screen when main nav hides) */}
      <div className="mb-10 space-y-3 rounded-2xl border border-[#141413]/10 bg-white/90 px-4 py-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {filterTabs.map((t) => {
              const isOn = filter === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setFilter(t.id);
                    const next = t.id === 'all' ? projects : projects.filter((p) => p.filterGroup === t.id);
                    if (next.length) setActiveSlug(next[0].slug);
                  }}
                  className={`cursor-pointer rounded-full px-3.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                    isOn
                      ? 'bg-[#0038FF] text-white'
                      : 'border border-[#141413]/12 bg-[#F7F6F2] text-[#3E3D39] hover:border-[#0038FF] hover:text-[#0038FF]'
                  }`}
                >
                  {lang === 'zh' ? t.zh : t.en}
                </button>
              );
            })}
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E6C65]">
            {lang === 'zh' ? `快速定位 · ${visible.length} 个项目` : `QUICK JUMP · ${visible.length} CASES`}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 border-t border-[#141413]/8 pt-3">
          {visible.map((p) => {
            const isCur = activeSlug === p.slug;
            return (
              <button
                key={p.slug}
                type="button"
                onClick={() => jumpToCase(p.slug)}
                className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[10px] font-semibold whitespace-nowrap transition-colors ${
                  isCur
                    ? 'bg-[#0038FF] text-white'
                    : 'border border-[#141413]/10 bg-[#F7F6F2] text-[#52504A] hover:border-[#0038FF]/40 hover:text-[#0038FF]'
                }`}
              >
                {p.order} {p.shortTitle}
              </button>
            );
          })}
        </div>
      </div>

      {/* Alternating 2-Column Exhibition Gallery (diegogomes.nl pacing + light breathing ground) */}
      <div className="divide-y divide-[#141413]/12">
        {visible.map((p, idx) => {
          const mediaLeft = idx % 2 === 1;
          const tiltClass = mediaLeft ? 'md:rotate-[1.2deg]' : 'md:-rotate-[1.2deg]';
          return (
            <article
              key={p.slug}
              id={`case-${p.slug}`}
              data-gallery-row
              data-slug={p.slug}
              className="grid items-center gap-8 py-14 first:pt-4 md:grid-cols-12 md:gap-12 md:py-20"
            >
              {/* Text Column */}
              <div
                className={`space-y-5 md:col-span-5 ${
                  mediaLeft ? 'md:order-2' : 'md:order-1'
                }`}
              >
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E6C65]">
                  <span className="font-bold" style={{ color: p.theme.primary }}>
                    FIG. {p.order} / 0{projects.length}
                  </span>
                  <span>·</span>
                  <span>{lang === 'zh' ? p.category.zh : p.category.en}</span>
                  <span>·</span>
                  <span>{p.year}</span>
                </div>

                <h2 className="font-display text-3xl leading-[1.02] font-extrabold tracking-[-0.035em] text-[#141413] sm:text-5xl">
                  <a
                    href={`/projects/${p.slug}`}
                    data-project-link={p.slug}
                    className="transition-colors hover:text-[#0038FF]"
                  >
                    {p.shortTitle}
                  </a>
                </h2>

                <p className="text-sm leading-relaxed text-[#3E3D39] sm:text-base">
                  {lang === 'zh' ? p.tagline.zh : p.tagline.en}
                </p>

                {/* Concise Key Metrics */}
                <div className="grid grid-cols-3 gap-2 border-y border-[#141413]/10 py-3.5">
                  {p.metrics.slice(0, 3).map((m) => (
                    <div key={m.value}>
                      <p className="font-display text-base font-extrabold sm:text-lg" style={{ color: p.theme.primary }}>
                        {m.value}
                      </p>
                      <p className="mt-0.5 text-[10px] leading-snug text-[#52504A]">
                        {lang === 'zh' ? m.label.zh : m.label.en}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Tools Chips */}
                <div className="flex flex-wrap gap-1.5">
                  {p.tools.slice(0, 4).map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-[#141413]/12 bg-white/80 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#3E3D39]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={`/projects/${p.slug}`}
                    data-project-link={p.slug}
                    className="inline-flex items-center gap-2 rounded-full bg-[#141413] px-5 py-2.5 font-mono text-xs font-semibold text-white transition-colors hover:bg-[#0038FF]"
                  >
                    <span>{lang === 'zh' ? '进入案例' : 'VIEW CASE'}</span>
                    <span aria-hidden="true">→</span>
                  </a>
                  <a
                    href={`/projects/${p.slug}/process`}
                    className="inline-flex items-center rounded-full border border-[#141413]/18 bg-white/90 px-4 py-2.5 font-mono text-xs font-medium text-[#141413] transition-colors hover:border-[#141413]"
                  >
                    {lang === 'zh' ? '迭代过程' : 'Process'}
                  </a>
                </div>
              </div>

              {/* Tilted Exhibition Media Frame */}
              <div className={`md:col-span-7 ${mediaLeft ? 'md:order-1' : 'md:order-2'}`}>
                <a
                  href={`/projects/${p.slug}`}
                  data-project-link={p.slug}
                  data-gallery-media
                  className={`group relative block transition-transform duration-500 ease-out hover:rotate-0 ${tiltClass}`}
                >
                  <div
                    data-gallery-curtain
                    className="relative overflow-hidden rounded-2xl border border-[#141413]/12 bg-white p-2.5 shadow-[0_24px_60px_-28px_rgba(20,20,19,0.22)] transition-all duration-300 group-hover:border-[#0038FF] group-hover:shadow-[0_32px_72px_-24px_rgba(0,56,255,0.22)]"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#EFECE6]">
                      <img
                        {...(idx === 0 ? { 'data-ksen-preview-img': '', fetchPriority: 'high' } : { loading: 'lazy' })}
                        decoding="async"
                        src={p.cardImage}
                        alt={p.heroAlt}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </div>

                    {/* diegogomes-style monospace bottom caption chip */}
                    <div className="mt-2.5 flex items-center justify-between px-1 font-mono text-[11px] text-[#52504A]">
                      <span>
                        {p.order} · {p.course}
                      </span>
                      <span className="rounded bg-[#F7F6F2] px-2 py-0.5 text-[10px] font-semibold text-[#141413]">
                        {p.year}
                      </span>
                    </div>
                  </div>
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
