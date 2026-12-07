import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLang } from '../../lib/useLang';

gsap.registerPlugin(ScrollTrigger);

interface ProcessStepItem {
  num: string;
  titleEn: string;
  titleZh: string;
  textEn: string;
  textZh: string;
  metaEn: string;
  metaZh: string;
  side: 'left' | 'right';
}

const PROCESS_STEPS: ProcessStepItem[] = [
  {
    num: '01',
    titleEn: 'Discover',
    titleZh: '发现问题',
    textEn: 'Start with secondary research, competitive review, and UX fieldwork — surveys, interviews, and contextual observation.',
    textZh: '从二手资料与竞品梳理入手，结合问卷、用户访谈与情境观察深入真实场景。',
    metaEn: 'Secondary · Surveys · Interviews',
    metaZh: '二手资料 · 问卷 · 访谈',
    side: 'right',
  },
  {
    num: '02',
    titleEn: 'Define',
    titleZh: '提炼痛点',
    textEn: 'Synthesise evidence via thematic analysis and multi-source triangulation to pinpoint real user pain points and goals.',
    textZh: '通过主题分析与多源三角验证，锁定真实用户痛点与核心设计目标。',
    metaEn: 'Thematic Analysis · Triangulation',
    metaZh: '主题分析 · 三角验证',
    side: 'left',
  },
  {
    num: '03',
    titleEn: 'Co-Design & Ideate',
    titleZh: '共创与发散',
    textEn: 'Co-design with participants to map information architecture, calm boundaries, sketches, and alternative concepts.',
    textZh: '与参与者共创梳理信息架构与交互边界，用草图与多方案探索让人安心的使用节奏。',
    metaEn: 'Co-Design · IA · Sketching',
    metaZh: '共创工坊 · 信息架构 · 发散',
    side: 'right',
  },
  {
    num: '04',
    titleEn: 'Prototype',
    titleZh: '交互原型',
    textEn: 'Build fast across any medium — Figma systems, D3/p5 live code, Unity VR scenes, or 1:1 physical mockups.',
    textZh: '不限媒介快速打样：Figma 系统、D3/p5 代码、Unity VR 或 1:1 实体模型。',
    metaEn: 'Figma · Code · Physical',
    metaZh: 'Figma · 代码 · 实体',
    side: 'left',
  },
  {
    num: '05',
    titleEn: 'Evaluate & Iterate',
    titleZh: '实测迭代',
    textEn: 'Validate through Heuristic Evaluation (HE), Think-Aloud usability sessions, SUS scoring, and A/B comparisons.',
    textZh: '结合启发式专家评估（HE）、出声思考、SUS 可用性评分与 A/B 对比测试持续迭代。',
    metaEn: 'HE · Think-Aloud · SUS · A/B',
    metaZh: '专家评估 HE · 出声思考 · SUS',
    side: 'right',
  },
  {
    num: '06',
    titleEn: 'Craft & Deliver',
    titleZh: '细节交付',
    textEn: 'Polish accessibility contrast (WCAG AAA), micro-interactions, and physical craft until every detail feels effortless.',
    textZh: '把无障碍对比度、微动效与实体工艺打磨到位，直到一切自然顺手。',
    metaEn: 'WCAG AAA · Shipped Craft',
    metaZh: '无障碍 · 成品落地',
    side: 'left',
  },
];

// Normalized 1400-wide winding Catmull-Rom waypoints + 6 well-spaced step stops (zero vertical overlap)
const RAW_POINTS: (number | [number, number])[] = [
  [270, 0], [320, 82], [450, 148], [585, 178], [640, 138], [590, 96], [505, 112], [475, 184], [495, 255],
  0,
  [515, 335], [435, 435], [375, 510], [455, 578], [665, 592], [870, 582], [965, 610],
  1,
  [1020, 690], [975, 780], [800, 855], [600, 905], [485, 960],
  2,
  [445, 1055], [500, 1155], [665, 1215], [845, 1255], [950, 1310],
  3,
  [995, 1405], [925, 1495], [755, 1555], [565, 1605], [485, 1665],
  4,
  [455, 1765], [535, 1860], [720, 1915], [870, 1965], [925, 2020],
  5,
  [890, 2125], [810, 2210],
];

function catmullRomSegments(pts: { x: number; y: number }[]): string[] {
  const fmt = (p: { x: number; y: number }) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
  const segs: string[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    segs.push(` C ${fmt(c1)} ${fmt(c2)} ${fmt(p2)}`);
  }
  return segs;
}

export function SbCollisionAndProcess() {
  const lang = useLang();

  const collisionPinRef = useRef<HTMLDivElement | null>(null);
  const collisionRibbonRef = useRef<SVGPathElement | null>(null);
  const mapRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const routeRef = useRef<SVGPathElement | null>(null);
  const trailRef = useRef<SVGPathElement | null>(null);
  const riderRef = useRef<SVGGElement | null>(null);
  const outroRef = useRef<HTMLElement | null>(null);
  const outroSvgRef = useRef<SVGSVGElement | null>(null);
  const outroRibbonRef = useRef<SVGPathElement | null>(null);
  const marqueeRef = useRef<HTMLHeadingElement | null>(null);
  const trackRef = useRef<HTMLSpanElement | null>(null);
  const outroBtnRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let outroRo: ResizeObserver | null = null;
    let refreshRaf = 0;

    const ctx = gsap.context(() => {
      // 1. Research × Craft Pinned Collision + Synchronized Complete Edge-to-Edge Ribbon
      if (collisionPinRef.current) {
        const colRibbon = collisionRibbonRef.current;
        const colLen = colRibbon ? colRibbon.getTotalLength() : 0;
        if (colRibbon && colLen > 0) {
          colRibbon.style.strokeDasharray = `${colLen} ${colLen}`;
          colRibbon.style.strokeDashoffset = reduced ? '0' : `${colLen}`;
        }
        if (!reduced) {
          const tl = gsap
            .timeline({
              scrollTrigger: {
                trigger: collisionPinRef.current,
                pin: true,
                pinSpacing: true,
                start: 'top top',
                end: '+=100%',
                scrub: true,
                invalidateOnRefresh: true,
                refreshPriority: 20,
              },
            })
            .from(collisionPinRef.current.querySelector('[data-col-a]'), { xPercent: -135, ease: 'none' }, 0)
            .from(collisionPinRef.current.querySelector('[data-col-b]'), { xPercent: 135, ease: 'none' }, 0)
            .from(collisionPinRef.current.querySelector('[data-col-x]'), { scale: 0, rotate: -180, ease: 'none' }, 0.2);

          if (colRibbon && colLen > 0) {
            tl.to(colRibbon, { strokeDashoffset: 0, ease: 'none', duration: 0.85 }, 0);
          }
        }
      }

      // 2. Process Winding Catmull-Rom SVG Route + Scroll Rider (6 Steps)
      const map = mapRef.current;
      const svg = svgRef.current;
      const route = routeRef.current;
      const trail = trailRef.current;
      const rider = riderRef.current;
      if (map && svg && route && trail && rider) {
        const stepsEls = Array.from(map.querySelectorAll<HTMLLIElement>('[data-process-step]'));
        const pts: { x: number; y: number }[] = [];
        const stopIndices: number[] = [];
        for (const item of RAW_POINTS) {
          if (typeof item === 'number') stopIndices[item] = pts.length - 1;
          else pts.push({ x: item[0], y: item[1] });
        }
        const maxY = Math.max(...pts.map((p) => p.y));

        let totalLen = 1;
        let stopLengths: number[] = [];
        let reachedIdx = -2;

        const layoutPath = () => {
          const w = map.clientWidth;
          const s = w / 1400;
          const scaled = pts.map((p) => ({ x: p.x * s, y: p.y * s }));
          const h = Math.round(maxY * s);
          map.style.height = `${h}px`;
          svg.setAttribute('width', String(w));
          svg.setAttribute('height', String(h));

          const segs = catmullRomSegments(scaled);
          let d = `M ${scaled[0].x.toFixed(1)} ${scaled[0].y.toFixed(1)}`;
          stopLengths = [];
          segs.forEach((seg, idx) => {
            d += seg;
            if (stopIndices.includes(idx + 1)) {
              trail.setAttribute('d', d);
              stopLengths.push(trail.getTotalLength());
            }
          });
          route.setAttribute('d', d);
          trail.setAttribute('d', d);
          totalLen = trail.getTotalLength() || 1;
          trail.style.strokeDasharray = `${totalLen}`;

          stepsEls.forEach((el, idx) => {
            const pt = scaled[stopIndices[idx]] || scaled[0];
            const side = PROCESS_STEPS[idx].side;
            el.style.top = `${pt.y - 12}px`;
            if (side === 'right') {
              el.style.left = `${Math.min(w - 320, pt.x)}px`;
              el.style.right = '';
            } else {
              el.style.right = `${Math.min(w - 320, w - pt.x)}px`;
              el.style.left = '';
            }
          });
        };

        const updateRider = (p: number) => {
          const dist = totalLen * p;
          trail.style.strokeDashoffset = `${totalLen - dist}`;
          const pt = trail.getPointAtLength(dist);
          rider.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
          const nowReached = stopLengths.filter((len) => dist >= len - 4).length - 1;
          if (nowReached !== reachedIdx) {
            reachedIdx = nowReached;
            stepsEls.forEach((el, idx) => el.classList.toggle('is-reached', idx <= nowReached));
          }
        };

        const mm = gsap.matchMedia();
        mm.add('(min-width: 900px)', () => {
          map.classList.add('is-drawn');
          layoutPath();
          if (reduced) {
            updateRider(1);
            return () => {
              map.classList.remove('is-drawn');
              map.style.height = '';
            };
          }
          map.classList.add('is-riding');
          updateRider(0);
          const st = ScrollTrigger.create({
            trigger: map,
            start: 'top 65%',
            end: 'bottom 70%',
            scrub: 0.75,
            invalidateOnRefresh: true,
            refreshPriority: 10,
            onRefresh: (self) => {
              layoutPath();
              updateRider(self.progress);
            },
            onUpdate: (self) => updateRider(self.progress),
          });
          return () => {
            st.kill();
            map.classList.remove('is-drawn', 'is-riding');
            map.style.height = '';
            stepsEls.forEach((el) => {
              el.style.top = '';
              el.style.left = '';
              el.style.right = '';
              el.classList.remove('is-reached');
            });
          };
        });
      }

      // 3. Outro Giant Marquee + Exact-Circle Looping Ribbon + Dead-Center Circle CTA (clean 02:58 composition + 1:1 sbwebdesign math)
      if (outroRef.current && outroSvgRef.current && outroRibbonRef.current) {
        const outroEl = outroRef.current;
        const outroSvg = outroSvgRef.current;
        const outroPath = outroRibbonRef.current;
        let ribbonLen = 1;
        let ribbonProgress = reduced ? 1 : 0;

        const buildOutroRibbon = () => {
          const w = Math.max(320, outroEl.clientWidth);
          const h = Math.max(420, outroEl.clientHeight);
          outroSvg.setAttribute('viewBox', `0 0 ${w} ${h}`);

          const btnSize = outroBtnRef.current?.offsetWidth || Math.min(210, Math.max(148, w * 0.145));
          const cx = w * 0.5;
          const cy = h * 0.5;
          const R = btnSize * 0.5 + Math.max(34, Math.min(52, w * 0.032));
          const k = R * 0.55228475;

          const d = [
            `M ${(-0.07 * w).toFixed(1)} ${(0.91 * h).toFixed(1)}`,
            `C ${(0.21 * w).toFixed(1)} ${(1.0 * h).toFixed(1)} ${(cx - R).toFixed(1)} ${(0.905 * h).toFixed(1)} ${(cx - R).toFixed(1)} ${cy.toFixed(1)}`,
            `C ${(cx - R).toFixed(1)} ${(cy - k).toFixed(1)} ${(cx - k).toFixed(1)} ${(cy - R).toFixed(1)} ${cx.toFixed(1)} ${(cy - R).toFixed(1)}`,
            `C ${(cx + k).toFixed(1)} ${(cy - R).toFixed(1)} ${(cx + R).toFixed(1)} ${(cy - k).toFixed(1)} ${(cx + R).toFixed(1)} ${cy.toFixed(1)}`,
            `C ${(cx + R).toFixed(1)} ${(cy + k).toFixed(1)} ${(cx + k).toFixed(1)} ${(cy + R).toFixed(1)} ${cx.toFixed(1)} ${(cy + R).toFixed(1)}`,
            `C ${(cx - k).toFixed(1)} ${(cy + R).toFixed(1)} ${(cx - R).toFixed(1)} ${(cy + k).toFixed(1)} ${(cx - R).toFixed(1)} ${cy.toFixed(1)}`,
            `C ${(cx - R).toFixed(1)} ${(cy - k).toFixed(1)} ${(cx - k).toFixed(1)} ${(cy - R).toFixed(1)} ${cx.toFixed(1)} ${(cy - R).toFixed(1)}`,
            `C ${(cx + R * 1.25).toFixed(1)} ${(cy - R).toFixed(1)} ${(0.76 * w).toFixed(1)} ${(0.18 * h).toFixed(1)} ${(1.07 * w).toFixed(1)} ${(0.067 * h).toFixed(1)}`,
          ].join(' ');

          outroPath.setAttribute('d', d);
          ribbonLen = outroPath.getTotalLength() || 1;
          outroPath.style.strokeDasharray = `${ribbonLen} ${ribbonLen}`;
          outroPath.style.strokeDashoffset = `${ribbonLen * (1 - ribbonProgress)}`;
        };

        buildOutroRibbon();
        outroRo = new ResizeObserver(buildOutroRibbon);
        outroRo.observe(outroEl);

        if (!reduced) {
          ScrollTrigger.create({
            trigger: outroEl,
            start: 'top 95%',
            end: 'bottom 98%',
            scrub: 0.6,
            invalidateOnRefresh: true,
            refreshPriority: 5,
            onRefresh: (self) => {
              ribbonProgress = self.progress;
              buildOutroRibbon();
            },
            onUpdate: (self) => {
              ribbonProgress = self.progress;
              outroPath.style.strokeDashoffset = `${ribbonLen * (1 - ribbonProgress)}`;
            },
          });
        }
      }

      if (!reduced && outroRef.current && marqueeRef.current && trackRef.current && outroBtnRef.current) {
        gsap.fromTo(
          trackRef.current,
          { xPercent: -16.6667 },
          {
            xPercent: -66.6667,
            duration: 28,
            ease: 'none',
            repeat: -1,
          }
        );
        gsap.fromTo(
          marqueeRef.current,
          { x: '10vw' },
          {
            x: '-10vw',
            ease: 'none',
            scrollTrigger: {
              trigger: outroRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
              invalidateOnRefresh: true,
              refreshPriority: 5,
            },
          }
        );
        gsap.fromTo(
          outroBtnRef.current,
          { opacity: 0, y: 24, scale: 0.92 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: { trigger: outroRef.current, start: 'top 88%', once: true, refreshPriority: 5 },
          }
        );
      }
    });

    // Sort & refresh all page ScrollTriggers once all sibling pinned islands and fonts settle
    const syncTriggers = () => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
      window.__lenis?.resize();
    };
    refreshRaf = requestAnimationFrame(() => requestAnimationFrame(syncTriggers));
    document.fonts?.ready.then(syncTriggers);
    window.addEventListener('load', syncTriggers, { once: true });

    return () => {
      cancelAnimationFrame(refreshRaf);
      window.removeEventListener('load', syncTriggers);
      outroRo?.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <>
      {/* Screen 6: Research × Craft Pinned Collision */}
      <section className="relative overflow-hidden bg-[#F7F6F2]">
        <div
          ref={collisionPinRef}
          className="relative flex h-[100svh] w-full items-center justify-center overflow-hidden bg-[#F7F6F2] px-4 font-display text-[clamp(38px,11vw,210px)] leading-none font-extrabold tracking-[-0.06em] whitespace-nowrap select-none"
        >
          <svg
            viewBox="0 0 1440 900"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
          >
            <path
              ref={collisionRibbonRef}
              d="M1540 160 C1200 110 980 390 720 460 C460 530 240 520 -100 740"
              stroke="#0038FF"
              strokeWidth={44}
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ vectorEffect: 'non-scaling-stroke', opacity: 0.78 }}
            />
          </svg>
          <span data-col-a className="relative z-10 text-[#0038FF]">
            {lang === 'zh' ? '调研' : 'Research'}
          </span>
          <span data-col-x className="relative z-10 px-[0.14em] font-extralight text-[#141413]">
            ×
          </span>
          <span data-col-b className="relative z-10 font-mono font-semibold tracking-[-0.08em] text-[#FF5A00]">
            {lang === 'zh' ? '造物' : 'Craft'}
          </span>
        </div>
      </section>

      {/* Screen 7: Cobalt #0038FF Accent Climax — 6-Step Winding SVG Process Route */}
      <section id="process" className="overflow-hidden bg-[#0038FF] py-24 text-[#F7F6F2] sm:py-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/80">
            // {lang === 'zh' ? '从发现问题到细节落地 · 06 步闭环' : 'INTERACTION DESIGN LIFECYCLE · 06 STEPS'}
          </p>
          <h2 className="mt-2 font-display text-5xl leading-[0.88] font-extrabold tracking-[-0.055em] text-white sm:text-8xl">
            {lang === 'zh' ? '我的方法。' : 'The Process.'}
          </h2>
        </div>

        <div ref={mapRef} className="relative mx-auto mt-14 max-w-[1440px] px-5 lg:px-0">
          <svg
            ref={svgRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 hidden overflow-visible lg:block"
          >
            <path
              ref={routeRef}
              fill="none"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="2"
              strokeDasharray="2 9"
              strokeLinecap="round"
            />
            <path
              ref={trailRef}
              fill="none"
              stroke="#F7F6F2"
              strokeWidth="4"
              strokeLinecap="round"
              style={{ filter: 'drop-shadow(0 0 8px rgba(255,255,255,0.65))' }}
            />
            <g ref={riderRef}>
              <circle r="21" fill="rgba(255,255,255,0.24)" className="process-rider-halo" />
              <circle r="8.5" fill="#FFFFFF" style={{ filter: 'drop-shadow(0 0 10px #FFFFFF)' }} />
            </g>
          </svg>

          <ol className="m-0 list-none space-y-10 p-0 lg:space-y-0">
            {PROCESS_STEPS.map((step) => (
              <li
                key={step.num}
                data-process-step
                className={`process-step group border-t border-white/25 pt-6 lg:absolute lg:w-[min(27vw,350px)] lg:border-t-0 lg:pt-0 ${
                  step.side === 'right' ? 'lg:pl-9 lg:text-left' : 'lg:pr-9 lg:text-right'
                } [&:not(.is-reached)>div]:lg:translate-y-5 [&:not(.is-reached)>div]:lg:opacity-30`}
              >
                <i
                  aria-hidden="true"
                  className={`process-step-dot absolute top-1 hidden h-4 w-4 rounded-full border-2 border-[#F7F6F2] bg-[#0038FF] shadow-[0_0_0_6px_#0038FF] transition-all duration-300 lg:block group-[.is-reached]:scale-125 group-[.is-reached]:bg-[#F7F6F2] ${
                    step.side === 'right' ? '-left-2' : '-right-2'
                  }`}
                />
                <div className="transition-all duration-500">
                  <span className="block font-mono text-xs text-white/75">{step.num}</span>
                  <h3 className="mt-1.5 font-display text-3xl leading-[0.98] font-bold tracking-tight text-white sm:text-4xl">
                    {lang === 'zh' ? step.titleZh : step.titleEn}
                  </h3>
                  <p
                    className={`mt-3 max-w-[30ch] text-sm leading-relaxed text-white/85 sm:text-base ${
                      step.side === 'left' ? 'lg:ml-auto' : ''
                    }`}
                  >
                    {lang === 'zh' ? step.textZh : step.textEn}
                  </p>
                  <span className="mt-3 inline-block rounded-full border border-white/30 px-3 py-0.5 font-mono text-[11px] text-white/90">
                    {lang === 'zh' ? step.metaZh : step.metaEn}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Screen 8: Clean Outro Giant Marquee + Exact-Circle Looping Ribbon + Dead-Center Circle CTA */}
      <section
        ref={outroRef}
        className="relative grid min-h-[88svh] place-items-center overflow-hidden bg-[#F7F6F2] text-[#141413]"
      >
        <svg
          ref={outroSvgRef}
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
        >
          <path
            ref={outroRibbonRef}
            stroke="#0038FF"
            strokeWidth={44}
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ opacity: 0.85 }}
          />
        </svg>

        <h2
          ref={marqueeRef}
          className="relative z-10 m-0 w-full overflow-visible whitespace-nowrap select-none"
        >
          <span ref={trackRef} className="inline-flex items-center will-change-transform">
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i} className="inline-flex shrink-0 items-center">
                <span className="px-[0.26em] font-display text-[clamp(72px,15vw,260px)] leading-none font-extrabold tracking-[-0.06em] text-[#141413]">
                  {lang === 'zh' ? '欢迎来信' : 'Curiosity welcome'}
                </span>
                <i aria-hidden="true" className="text-[clamp(34px,5vw,92px)] not-italic text-[#0038FF]">
                  ✦
                </i>
              </span>
            ))}
          </span>
        </h2>

        <div className="pointer-events-none absolute inset-0 z-20 grid place-items-center">
          <a
            ref={outroBtnRef}
            href="/about"
            className="pointer-events-auto group relative grid h-[clamp(148px,14.5vw,214px)] w-[clamp(148px,14.5vw,214px)] place-items-center rounded-full bg-[#0038FF] text-center font-display text-base leading-tight font-bold text-white shadow-[0_20px_60px_rgba(0,56,255,0.4)] transition-[background-color,transform] duration-300 hover:scale-105 hover:bg-[#FF5A00] sm:text-xl"
          >
            <span>
              {lang === 'zh' ? (
                <>
                  关于我 &amp;
                  <br />
                  简历联系
                </>
              ) : (
                <>
                  About &amp;
                  <br />
                  Contact
                </>
              )}
            </span>
            <i
              aria-hidden="true"
              className="absolute bottom-[18%] not-italic transition-transform duration-300 group-hover:translate-x-1 group-hover:-rotate-45"
            >
              →
            </i>
          </a>
        </div>
      </section>
    </>
  );
}
