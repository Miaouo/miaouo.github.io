import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLang } from '../../lib/useLang';
import { soundEngine } from '../../lib/soundEngine';
import { SwapText } from './TactileInteractionEngine';

gsap.registerPlugin(ScrollTrigger);

interface CapabilityRow {
  num: string;
  slug: string;
  titleEn: string;
  titleZh: string;
  descEn: string;
  descZh: string;
  tags: string;
  ctaEn: string;
  ctaZh: string;
  trailImgs: string[];
}

const CAPABILITIES: CapabilityRow[] = [
  {
    num: '01',
    slug: 'mumate',
    titleEn: 'UX SYSTEMS & RESEARCH',
    titleZh: '交互系统与田野研究',
    descEn: 'Turning qualitative interviews, co-design workshops, and SUS testing into calm, trustworthy mobile products.',
    descZh: '从深度访谈、共创工作坊到 SUS 可用性实测，打磨温和可信赖的数字产品。',
    tags: 'Field Research · Co-Design · Figma · SUS',
    ctaEn: 'See MuMate',
    ctaZh: '查看 MuMate',
    trailImgs: [
      '/images/projects/mumate/figma-clean-02-home.webp',
      '/images/projects/mumate/gradshow-booth.webp',
      '/images/projects/moonphase/popup-vote-board.webp',
    ],
  },
  {
    num: '02',
    slug: 'cleanzone-insight',
    titleEn: 'INTERACTIVE DATA & WEB',
    titleZh: '实时数据可视化与前端',
    descEn: 'Live environmental sensor dashboards, scrollytelling sites, and interactive web builds shipped in real code.',
    descZh: '将环境传感器数据、动态图表与交互叙事直接用前端代码落地运行。',
    tags: 'HTML / CSS / JS · VS Code · Cursor · Astro',
    ctaEn: 'See CleanZone',
    ctaZh: '查看 CleanZone',
    trailImgs: [
      '/images/projects/cleanzone/smart-recommendations.webp',
      '/images/projects/cleanzone/historical-trends.webp',
      '/images/projects/cleanzone/slice-1-landing.webp',
    ],
  },
  {
    num: '03',
    slug: 'parkio',
    titleEn: 'MULTI-SURFACE & WCAG UI',
    titleZh: '多端协同与无障碍界面',
    descEn: 'Consistent 60/30/10 high-contrast design systems engineered across phone, landscape iPad, and CarPlay.',
    descZh: '覆盖手机、横屏车载 iPad 与 CarPlay 的高对比度无障碍设计系统。',
    tags: 'iOS · iPad Landscape · CarPlay · WCAG AAA',
    ctaEn: 'See PARKIO',
    ctaZh: '查看 PARKIO',
    trailImgs: [
      '/images/projects/parkio/ipad-booking.webp',
      '/images/projects/parkio/carplay.webp',
      '/images/projects/fitrealm/mockup-home-cropped.webp',
    ],
  },
  {
    num: '04',
    slug: 'balenciaga-cacao',
    titleEn: '3D CAD & PHYSICAL CRAFT',
    titleZh: '3D 建模与实体工坊打样',
    descEn: 'From Blender studio renders and Rhino transit shelters to laser-cut glue-free joinery and 1:1 cardboard tests.',
    descZh: '横跨 Blender 渲染、Rhino 空间建模、无胶榫卯激光切割与 1:1 纸板实体测试。',
    tags: 'Blender · Rhino 3D · Fusion 360 · DMaF Lab',
    ctaEn: 'See Cacao',
    ctaZh: '查看 Balenciaga Cacao',
    trailImgs: [
      '/images/projects/balenciaga-cacao/cover-cacao.webp',
      '/images/projects/balenciaga-cacao/physical-wood.webp',
      '/images/projects/bus-station/rhino-front.webp',
    ],
  },
  {
    num: '05',
    slug: 'campus-fire-vr',
    titleEn: 'SPATIAL & UNITY VR',
    titleZh: '空间交互与 Unity VR',
    descEn: 'High-stakes classroom fire-escape simulations engineered in Unity SteamVR and validated via A/B testing.',
    descZh: '基于 Unity SteamVR 构建的校园火灾逃生实训系统与 A/B 实测优化。',
    tags: 'Unity 3D · SteamVR · C# · A/B Testing',
    ctaEn: 'See EmberEscape',
    ctaZh: '查看 EmberEscape VR',
    trailImgs: [
      '/images/projects/campus-fire-vr/hero-corridor-fire.webp',
      '/images/projects/campus-fire-vr/cover-screens.webp',
      '/images/projects/campus-fire-vr/module-architecture.webp',
    ],
  },
];

const DAILY_STACK = [
  'Figma',
  'D3.js',
  'Astro',
  'GSAP',
  'Three.js',
  'Blender',
  'Rhino 3D',
  'Fusion 360',
  'Unity C#',
  'SteamVR',
  'DMaF Timber & Metal',
];

function RollTitle({ text }: { text: string }) {
  const hasCjk = /[\u4e00-\u9fff]/.test(text);
  if (hasCjk) {
    return (
      <span className="cap-ch">
        <span>{text}</span>
        <span className="cap-ch-b" aria-hidden="true">
          {text}
        </span>
      </span>
    );
  }
  let charIndex = 0;
  const words = text.split(' ');
  return (
    <span aria-label={text}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-flex flex-wrap gap-x-[0.26em] gap-y-1">
        {words.map((word, wIdx) => (
          <span key={wIdx} className="inline-flex whitespace-nowrap">
            {[...word].map((ch, cIdx) => {
              const i = charIndex++;
              return (
                <span key={cIdx} className="cap-ch" style={{ ['--i' as string]: i }}>
                  <span>{ch}</span>
                  <span className="cap-ch-b">{ch}</span>
                </span>
              );
            })}
          </span>
        ))}
      </span>
    </span>
  );
}

export function CapabilitiesListSection() {
  const lang = useLang();
  const wrapRef = useRef<HTMLElement | null>(null);
  const trailLayerRef = useRef<HTMLDivElement | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const lastPosRef = useRef({ x: 0, y: 0, initialized: false });
  const imgCursorRef = useRef<number[]>([0, 0, 0, 0, 0]);
  const liveCardsRef = useRef<HTMLElement[]>([]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      const rows = el.querySelectorAll<HTMLElement>('[data-cap-row]');
      gsap.fromTo(
        rows,
        { opacity: 0, y: 34 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.075,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 84%', once: true },
        }
      );
    }, el);
    return () => ctx.revert();
  }, []);

  // Quietly warm trail images when the capabilities section approaches viewport so hover cards never flash blank white
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    let warmed = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || warmed) return;
        warmed = true;
        io.disconnect();
        const urls = CAPABILITIES.flatMap((c) => c.trailImgs);
        let i = 0;
        const next = () => {
          if (i >= urls.length) return;
          const img = new Image();
          img.decoding = 'async';
          img.onload = img.onerror = () => {
            i += 1;
            window.setTimeout(next, 40);
          };
          img.src = urls[i];
        };
        next();
      },
      { rootMargin: '400px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const clearTrailCards = () => {
    liveCardsRef.current.splice(0).forEach((card) => {
      gsap.killTweensOf(card);
      card.remove();
    });
  };

  const spawnTrailCard = (rowIdx: number, clientX: number, clientY: number, dx: number) => {
    if (document.documentElement.dataset.customTransition === 'active') return;
    const layer = trailLayerRef.current;
    const section = wrapRef.current;
    if (!layer || !section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const sRect = section.getBoundingClientRect();
    const x = clientX - sRect.left;
    const y = clientY - sRect.top;

    const imgs = CAPABILITIES[rowIdx].trailImgs;
    const imgIdx = imgCursorRef.current[rowIdx] % imgs.length;
    imgCursorRef.current[rowIdx] += 1;

    // Cap live floating previews at 5 so the warm paper stays crisp
    if (liveCardsRef.current.length >= 5) {
      const oldest = liveCardsRef.current.shift();
      oldest?.remove();
    }

    const card = document.createElement('div');
    card.className =
      'pointer-events-none absolute top-0 left-0 z-30 overflow-hidden rounded-xl border border-[#141413]/12 bg-white p-1.5 shadow-[0_20px_45px_-16px_rgba(20,20,19,0.28)]';
    card.style.width = 'clamp(132px, 10.5vw, 184px)';
    card.style.aspectRatio = '4 / 3';
    card.style.transform = 'translate(-50%, -50%)';

    const img = document.createElement('img');
    img.src = imgs[imgIdx];
    img.alt = '';
    img.decoding = 'async';
    img.className = 'h-full w-full rounded-lg bg-[#EFECE6] object-cover';
    card.appendChild(img);
    layer.appendChild(card);
    liveCardsRef.current.push(card);

    soundEngine.playDrop(clientX / Math.max(1, window.innerWidth));

    const rot = Math.max(-11, Math.min(11, dx * 0.08)) + (Math.random() - 0.5) * 7;
    const dir = dx >= 0 ? 1 : -1;

    gsap.fromTo(
      card,
      { x, y: y + 20, rotate: rot * 1.4, scale: 0.62, opacity: 0 },
      {
        x,
        y,
        rotate: rot,
        scale: 1,
        opacity: 1,
        duration: 0.42,
        ease: 'expo.out',
        onComplete: () => {
          gsap.to(card, {
            delay: 0.46,
            opacity: 0,
            scale: 0.66,
            y: y - 44,
            x: x + dir * 32,
            rotate: rot + dir * 10,
            duration: 0.38,
            ease: 'power3.in',
            onComplete: () => {
              card.remove();
              liveCardsRef.current = liveCardsRef.current.filter((c) => c !== card);
            },
          });
        },
      }
    );
  };

  const handleRowEnter = (idx: number, e: React.PointerEvent<HTMLLIElement>) => {
    if (document.documentElement.dataset.customTransition === 'active') return;
    const r = e.currentTarget.getBoundingClientRect();
    const fromTop = e.clientY < r.top + r.height / 2;
    e.currentTarget.style.setProperty('--fo', fromTop ? '0%' : '100%');
    setHoveredIdx(idx);
    lastPosRef.current = { x: e.clientX, y: e.clientY, initialized: true };
    spawnTrailCard(idx, e.clientX, e.clientY, 0);
  };

  const handleRowMove = (idx: number, e: React.PointerEvent<HTMLLIElement>) => {
    if (document.documentElement.dataset.customTransition === 'active') return;
    if (!lastPosRef.current.initialized) {
      lastPosRef.current = { x: e.clientX, y: e.clientY, initialized: true };
      return;
    }
    const dx = e.clientX - lastPosRef.current.x;
    const dy = e.clientY - lastPosRef.current.y;
    if (Math.hypot(dx, dy) > 120) {
      lastPosRef.current = { x: e.clientX, y: e.clientY, initialized: true };
      spawnTrailCard(idx, e.clientX, e.clientY, dx);
    }
  };

  const handleRowLeave = (e: React.PointerEvent<HTMLLIElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const toTop = e.clientY < r.top + r.height / 2;
    e.currentTarget.style.setProperty('--fo', toTop ? '0%' : '100%');
    setHoveredIdx(null);
  };

  return (
    <section
      ref={wrapRef}
      id="capabilities"
      className="relative w-full overflow-x-clip border-t border-[#E4E0D8] bg-[#F7F6F2] pt-16 pb-14 text-[#141413] sm:pt-24 sm:pb-20"
    >
      {/* Floating Hover Image Trail Layer */}
      <div ref={trailLayerRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-30 overflow-hidden" />

      {/* Editorial 12-Col Section Header */}
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-end gap-6 pb-10 md:grid-cols-12 md:pb-14">
          <div className="md:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#6E6C65]">
              // 04 · {lang === 'zh' ? '核心能力与落地方向' : 'CAPABILITIES'}
            </p>
            <h2
              className="mt-3 font-display font-black uppercase text-[#141413]"
              style={{
                fontSize: lang === 'zh' ? 'clamp(36px, 5.4vw, 72px)' : 'clamp(44px, 7.2vw, 108px)',
                lineHeight: 0.86,
                letterSpacing: lang === 'zh' ? '-0.02em' : '-0.04em',
              }}
            >
              {lang === 'zh' ? '我做什么' : 'WHAT I BUILD'}
              <span className="ml-1.5 inline-block h-[0.2em] w-[0.2em] bg-[#0038FF] align-baseline" />
            </h2>
          </div>

          <div className="md:col-span-5">
            <p className="text-sm leading-relaxed text-[#52504A] sm:text-base">
              {lang === 'zh'
                ? '从田野调研到真实上线的交互系统、实体原型与空间体验。点击任意方向，直接进入最具代表性的完整案例。'
                : 'From field research to shipped interfaces, tactile hardware, and spatial simulations. Click any discipline to jump straight into its flagship case study.'}
            </p>
          </div>
        </div>
      </div>

      {/* 01–05 Interactive Full-Width Rows */}
      <ol className="mx-auto max-w-6xl border-t border-[#E4E0D8] px-5 sm:px-8">
        {CAPABILITIES.map((item, idx) => {
          const isHover = hoveredIdx === idx;
          const isDimmed = hoveredIdx !== null && hoveredIdx !== idx;
          return (
            <li
              key={item.num}
              data-cap-row
              onPointerEnter={(e) => handleRowEnter(idx, e)}
              onPointerMove={(e) => handleRowMove(idx, e)}
              onPointerLeave={handleRowLeave}
              className={`cap-row relative border-b border-[#E4E0D8] ${isHover ? 'is-hover border-[#0038FF]/35' : ''} ${
                isDimmed ? 'opacity-45' : 'opacity-100'
              }`}
            >
              {/* Cobalt left rail accent on hover */}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute top-0 bottom-0 left-0 w-[3px] bg-[#0038FF] transition-transform duration-300 ${
                  isHover ? 'scale-y-100' : 'scale-y-0'
                }`}
              />

              <a
                href={`/projects/${item.slug}`}
                data-project-link={item.slug}
                onClick={clearTrailCards}
                className="relative z-10 grid grid-cols-1 items-center gap-3 py-6 pl-2 pr-1 sm:py-8 md:grid-cols-[4rem_minmax(0,1.25fr)_minmax(0,1fr)_9.5rem] md:gap-x-6 md:pl-4"
              >
                {/* Index */}
                <span
                  className={`font-mono text-xs font-semibold tracking-[0.14em] transition-colors ${
                    isHover ? 'text-[#0038FF]' : 'text-[#6E6C65]'
                  }`}
                >
                  {item.num}
                </span>

                {/* Big Satoshi Rolling Title */}
                <div
                  className="font-display font-black uppercase text-[#141413]"
                  style={{
                    fontSize: lang === 'zh' ? 'clamp(22px, 2.5vw, 34px)' : 'clamp(24px, 3.1vw, 46px)',
                    lineHeight: lang === 'zh' ? 1.15 : 0.92,
                    letterSpacing: lang === 'zh' ? '-0.015em' : '-0.035em',
                  }}
                >
                  <RollTitle text={lang === 'zh' ? item.titleZh : item.titleEn} />
                </div>

                {/* Description + Mono Tool Tags */}
                <div className="space-y-2">
                  <p className="text-sm leading-relaxed text-[#52504A]">
                    {lang === 'zh' ? item.descZh : item.descEn}
                  </p>
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#6E6C65]">
                    {item.tags}
                  </p>
                </div>

                {/* Cover Preview Thumb (gives PageTransitionEngine real pixels to sample) + Diagonal Swap Arrow */}
                <div className="flex items-center justify-between gap-3 md:justify-end">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0038FF] md:hidden">
                    {lang === 'zh' ? item.ctaZh : item.ctaEn}
                  </span>
                  <div className="hidden h-16 w-[88px] shrink-0 overflow-hidden rounded-lg border border-[#141413]/12 bg-white p-0.5 shadow-xs sm:block">
                    <img
                      src={item.trailImgs[0]}
                      alt={item.titleEn}
                      className="h-full w-full rounded-[5px] object-cover object-top"
                    />
                  </div>
                  <span className="cap-arrow h-9 w-9 shrink-0 rounded-full border border-[#141413]/15 bg-white/80 font-mono text-base font-semibold text-[#141413]">
                    <span aria-hidden="true">↗</span>
                    <span aria-hidden="true">↗</span>
                  </span>
                </div>
              </a>
            </li>
          );
        })}
      </ol>

      {/* Bottom Stack Strip & All Projects Tactile CTA */}
      <div className="mx-auto mt-10 flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:px-8 lg:flex-row lg:items-center">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-2">
          <span className="mr-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#0038FF]">
            {lang === 'zh' ? '常用工具栈' : 'DAILY STACK'}
          </span>
          {DAILY_STACK.map((tool) => (
            <span
              key={tool}
              className="rounded-full border border-[#E4E0D8] bg-white px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#52504A]"
            >
              {tool}
            </span>
          ))}
        </div>

        <a
          href="/projects"
          data-sweep
          data-magnetic="0.2"
          className="mia-btn-sweep mia-swap-host inline-flex shrink-0 items-center gap-2.5 rounded-full border border-[#141413] bg-white px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#141413]"
          style={{ ['--sweep-bg' as string]: '#0038FF', ['--sweep-fg' as string]: '#FFFFFF' }}
        >
          <SwapText text={lang === 'zh' ? '查看全部 8 个项目' : 'ALL 8 PROJECTS'} />
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
