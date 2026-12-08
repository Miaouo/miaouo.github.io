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
  // Exact anchor coordinates on the 1692 x 1960 sbwebdesign.ch curve
  x: number;
  y: number;
}

// Faithful sbwebdesign.ch 1692-wide process geometry (exact anchors so curve NEVER crosses text, extra bottom clearance for Step 06)
const PROCESS_REF_W = 1692;
const PROCESS_REF_H = 2120;

// Verbatim sbwebdesign.ch cubic Bezier loop curve (0..1607.4) + smooth matching extension to 1955 for Step 06
const SB_PROCESS_PATH =
  'M 247.76 0 ' +
  'C 252.4 13.3 258.0 56.0 275.6 79.8 ' +
  'C 293.1 103.5 323.9 123.3 352.9 142.6 ' +
  'C 381.9 161.9 418.8 182.9 449.6 195.8 ' +
  'C 480.4 208.7 508.0 217.9 537.8 220.0 ' +
  'C 567.6 222.0 606.5 217.3 628.5 207.9 ' +
  'C 650.4 198.4 667.5 178.1 669.5 163.2 ' +
  'C 671.6 148.3 657.5 129.7 640.5 118.4 ' +
  'C 623.6 107.2 591.8 96.7 568.0 95.5 ' +
  'C 544.3 94.3 516.1 100.5 497.9 111.2 ' +
  'C 479.8 121.9 467.3 139.8 459.3 159.5 ' +
  'C 451.2 179.3 448.4 206.9 449.6 229.6 ' +
  'C 450.8 252.4 459.7 276.0 466.5 296.1 ' +
  'C 473.4 316.2 485.8 335.8 490.7 350.5 ' +
  'C 495.5 365.2 497.9 371.8 495.5 384.3 ' +
  'C 493.1 396.8 489.3 411.3 476.2 425.4 ' +
  'C 463.1 439.5 436.3 453.6 417.0 468.9 ' +
  'C 397.6 484.2 374.3 499.1 360.2 517.3 ' +
  'C 346.1 535.4 333.6 557.6 332.4 577.7 ' +
  'C 331.1 597.8 340.6 623.2 352.9 638.1 ' +
  'C 365.2 653.0 378.3 662.3 406.1 667.1 ' +
  'C 433.9 672.0 474.6 670.6 519.7 667.1 ' +
  'C 564.8 663.7 626.4 649.8 676.8 646.6 ' +
  'C 727.2 643.4 783.2 643.6 821.8 647.8 ' +
  'C 860.5 652.0 877.0 669.5 908.8 672.0 ' +
  'C 940.7 674.4 992.4 670.6 1012.8 662.3 ' +
  'C 1033.1 654.0 1031.7 635.7 1030.9 622.4 ' +
  'C 1030.1 609.1 1019.4 589.2 1007.9 582.5 ' +
  'C 996.5 575.9 973.5 575.9 962.0 582.5 ' +
  'C 950.5 589.2 939.1 609.1 939.1 622.4 ' +
  'C 939.1 635.7 940.5 652.8 962.0 662.3 ' +
  'C 983.6 671.8 1041.4 673.2 1068.4 679.2 ' +
  'C 1095.4 685.3 1108.7 690.9 1124.0 698.6 ' +
  'C 1139.3 706.2 1153.6 712.7 1160.2 725.1 ' +
  'C 1166.9 737.6 1165.5 756.6 1163.9 773.5 ' +
  'C 1162.2 790.4 1162.8 810.1 1150.6 826.7 ' +
  'C 1138.3 843.2 1120.7 858.3 1090.1 872.6 ' +
  'C 1059.5 886.9 1009.6 901.6 966.9 912.5 ' +
  'C 924.2 923.3 876.2 929.2 833.9 937.9 ' +
  'C 791.6 946.5 748.9 956.4 713.1 964.4 ' +
  'C 677.2 972.5 644.6 976.5 618.8 986.2 ' +
  'C 593.0 995.9 574.9 1008.4 558.4 1022.5 ' +
  'C 541.8 1036.6 527.9 1051.9 519.7 1070.8 ' +
  'C 511.4 1089.7 506.4 1115.1 508.8 1136.1 ' +
  'C 511.2 1157.0 518.3 1179.6 534.2 1196.5 ' +
  'C 550.1 1213.4 578.5 1229.1 604.3 1237.6 ' +
  'C 630.1 1246.0 660.3 1249.3 688.9 1247.2 ' +
  'C 717.5 1245.2 748.7 1233.5 775.9 1225.5 ' +
  'C 803.1 1217.4 826.3 1208.6 852.0 1198.9 ' +
  'C 877.8 1189.2 912.3 1180.0 930.6 1167.5 ' +
  'C 948.9 1155.0 961.6 1137.9 962.0 1124.0 ' +
  'C 962.4 1110.1 946.3 1092.5 933.0 1084.1 ' +
  'C 919.7 1075.6 897.2 1070.6 882.3 1073.2 ' +
  'C 867.4 1075.8 852.0 1085.7 843.6 1099.8 ' +
  'C 835.1 1113.9 833.9 1137.3 831.5 1157.8 ' +
  'C 829.1 1178.4 830.1 1202.1 829.1 1223.1 ' +
  'C 828.1 1244.0 829.1 1267.4 825.5 1283.5 ' +
  'C 821.8 1299.6 813.6 1308.5 807.3 1319.8 ' +
  'C 801.1 1331.0 791.6 1335.5 788.0 1351.2 ' +
  'C 784.4 1366.9 785.0 1390.5 785.6 1414.0 ' +
  'C 786.2 1437.6 789.6 1460.4 791.6 1492.6 ' +
  'C 793.6 1524.8 796.6 1588.3 797.7 1607.4 ' +
  'C 800.0 1658.0 826.0 1712.0 882.0 1756.0 ' +
  'C 932.0 1796.0 962.0 1824.0 960.0 1858.0 ' +
  'C 958.0 1894.0 916.0 1930.0 842.0 1955.0';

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
    x: 495.5,
    y: 384.3,
  },
  {
    num: '02',
    titleEn: 'Define',
    titleZh: '提炼痛点',
    textEn: 'Synthesise evidence via thematic analysis and multi-source triangulation to pinpoint real user pain points and goals.',
    textZh: '通过主题分析与多源三角验证，锁定真实用户痛点与核心设计目标。',
    metaEn: 'Thematic Analysis · Triangulation',
    metaZh: '主题分析 · 三角验证',
    side: 'right',
    x: 1163.9,
    y: 773.5,
  },
  {
    num: '03',
    titleEn: 'Co-Design & Ideate',
    titleZh: '共创与发散',
    textEn: 'Co-design with participants to map information architecture, calm boundaries, sketches, and alternative concepts.',
    textZh: '与参与者共创梳理信息架构与交互边界，用草图与多方案探索让人安心的使用节奏。',
    metaEn: 'Co-Design · IA · Sketching',
    metaZh: '共创工坊 · 信息架构 · 发散',
    side: 'left',
    x: 508.8,
    y: 1136.1,
  },
  {
    num: '04',
    titleEn: 'Prototype',
    titleZh: '交互原型',
    textEn: 'Build fast across any medium — Figma systems, D3/p5 live code, Unity VR scenes, or 1:1 physical mockups.',
    textZh: '不限媒介快速打样：Figma 系统、D3/p5 代码、Unity VR 或 1:1 实体模型。',
    metaEn: 'Figma · Code · Physical',
    metaZh: 'Figma · 代码 · 实体',
    side: 'right',
    x: 962.0,
    y: 1124.0,
  },
  {
    num: '05',
    titleEn: 'Evaluate & Iterate',
    titleZh: '实测迭代',
    textEn: 'Validate through Heuristic Evaluation (HE), Think-Aloud usability sessions, SUS scoring, and A/B comparisons.',
    textZh: '结合启发式专家评估（HE）、出声思考、SUS 可用性评分与 A/B 对比测试持续迭代。',
    metaEn: 'HE · Think-Aloud · SUS · A/B',
    metaZh: '专家评估 HE · 出声思考 · SUS',
    side: 'left',
    x: 791.6,
    y: 1492.6,
  },
  {
    num: '06',
    titleEn: 'Craft & Deliver',
    titleZh: '细节交付',
    textEn: 'Polish accessibility contrast (WCAG AAA), micro-interactions, and physical craft until every detail feels effortless.',
    textZh: '把无障碍对比度、微动效与实体工艺打磨到位，直到一切自然顺手。',
    metaEn: 'WCAG AAA · Shipped Craft',
    metaZh: '无障碍 · 成品落地',
    side: 'right',
    x: 960.0,
    y: 1858.0,
  },
];

export function SbCollisionAndProcess() {
  const lang = useLang();

  const collisionTrackRef = useRef<HTMLElement | null>(null);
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
      // 1. Research × Craft Zero-Yank CSS Sticky Collision (Pure clean canvas, zero background lines)
      if (collisionTrackRef.current && !reduced) {
        const track = collisionTrackRef.current;
        gsap
          .timeline({
            scrollTrigger: {
              trigger: track,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.45,
              invalidateOnRefresh: true,
            },
          })
          .fromTo(track.querySelector('[data-col-a]'), { xPercent: -95 }, { xPercent: 0, ease: 'power2.out', duration: 0.85 }, 0)
          .fromTo(track.querySelector('[data-col-b]'), { xPercent: 95 }, { xPercent: 0, ease: 'power2.out', duration: 0.85 }, 0)
          .fromTo(track.querySelector('[data-col-x]'), { scale: 0, rotate: -150 }, { scale: 1, rotate: 0, ease: 'power2.out', duration: 0.65 }, 0.18);
      }

      // 2. Faithful sbwebdesign.ch Winding SVG Process Route + Scroll Rider
      const map = mapRef.current;
      const svg = svgRef.current;
      const route = routeRef.current;
      const trail = trailRef.current;
      const rider = riderRef.current;
      if (map && svg && route && trail && rider) {
        const stepsEls = Array.from(map.querySelectorAll<HTMLLIElement>('[data-process-step]'));
        let totalLen = 1;
        let stopLengths: number[] = [];
        let reachedIdx = -2;

        const computeStopLengths = () => {
          totalLen = trail.getTotalLength() || 1;
          const samples = 96;
          const sampledPts: { d: number; x: number; y: number }[] = [];
          for (let i = 0; i <= samples; i++) {
            const d = (i / samples) * totalLen;
            const pt = trail.getPointAtLength(d);
            sampledPts.push({ d, x: pt.x, y: pt.y });
          }
          // Monotonic nearest-point lookup along the verbatim SVG path
          let minSearchIdx = 0;
          stopLengths = PROCESS_STEPS.map((st) => {
            let bestDist = Infinity;
            let bestIdx = minSearchIdx;
            for (let i = minSearchIdx; i < sampledPts.length; i++) {
              const dist = Math.hypot(sampledPts[i].x - st.x, sampledPts[i].y - st.y);
              if (dist < bestDist) {
                bestDist = dist;
                bestIdx = i;
              }
            }
            minSearchIdx = bestIdx;
            return sampledPts[bestIdx].d;
          });
        };

        const layoutPath = () => {
          const w = map.clientWidth;
          const scale = w / PROCESS_REF_W;
          const h = Math.round(PROCESS_REF_H * scale);
          map.style.height = `${h}px`;
          svg.setAttribute('viewBox', `0 0 ${PROCESS_REF_W} ${PROCESS_REF_H}`);
          svg.setAttribute('width', String(w));
          svg.setAttribute('height', String(h));

          route.setAttribute('d', SB_PROCESS_PATH);
          trail.setAttribute('d', SB_PROCESS_PATH);
          computeStopLengths();
          trail.style.strokeDasharray = `${totalLen}`;

          stepsEls.forEach((el, idx) => {
            const st = PROCESS_STEPS[idx];
            const px = st.x * scale;
            const py = st.y * scale;
            el.style.top = `${py - 10}px`;
            if (st.side === 'right') {
              el.style.left = `${px}px`;
              el.style.right = '';
            } else {
              el.style.right = `${w - px}px`;
              el.style.left = '';
            }
          });
        };

        const updateRider = (p: number) => {
          const dist = totalLen * p;
          trail.style.strokeDashoffset = `${totalLen - dist}`;
          const pt = trail.getPointAtLength(dist);
          rider.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
          const nowReached = stopLengths.filter((len) => dist >= len - 8).length - 1;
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
            start: 'top 62%',
            end: 'bottom 72%',
            scrub: 0.65,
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

      // 3. Outro Giant Marquee + Exact-Circle Looping Ribbon + Dead-Center Circle CTA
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
      {/* Screen 6: Research × Craft Zero-Yank CSS Sticky Collision (Pure clean warm paper — zero background lines) */}
      <section ref={collisionTrackRef} className="relative h-[185svh] bg-[#F7F6F2]">
        <div
          className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden bg-[#F7F6F2] px-4 font-display text-[clamp(38px,11vw,210px)] leading-none font-extrabold tracking-[-0.06em] whitespace-nowrap select-none"
        >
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

      {/* Screen 7: Faithful sbwebdesign.ch Cobalt #0038FF Process Route */}
      <section id="process" className="overflow-hidden bg-[#0038FF] pt-24 pb-36 text-[#F7F6F2] sm:pt-32 sm:pb-44">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/80">
            // {lang === 'zh' ? '从发现问题到细节落地 · 06 步闭环' : 'INTERACTION DESIGN LIFECYCLE · 06 STEPS'}
          </p>
          <h2 className="mt-3 font-display text-[clamp(66px,14vw,220px)] leading-[0.82] font-black tracking-[-0.055em] text-white">
            {lang === 'zh' ? '我的方法。' : 'The Process.'}
          </h2>
        </div>

        <div ref={mapRef} className="relative mx-auto mt-10 w-full max-w-[1692px] px-5 lg:px-0">
          <svg
            ref={svgRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 hidden overflow-visible lg:block"
          >
            <path
              ref={routeRef}
              fill="none"
              stroke="rgba(255,255,255,0.34)"
              strokeWidth="2.4"
              strokeDasharray="2 10"
              strokeLinecap="round"
            />
            <path
              ref={trailRef}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="4.2"
              strokeLinecap="round"
              style={{ filter: 'drop-shadow(0 0 10px rgba(255,255,255,0.75))' }}
            />
            <g ref={riderRef}>
              <circle r="22" fill="rgba(255,255,255,0.24)" className="process-rider-halo" />
              <circle r="9" fill="#FFFFFF" style={{ filter: 'drop-shadow(0 0 10px #FFFFFF)' }} />
            </g>
          </svg>

          <ol className="m-0 list-none space-y-10 p-0 lg:space-y-0">
            {PROCESS_STEPS.map((step) => (
              <li
                key={step.num}
                data-process-step
                className={`process-step group border-t border-white/25 pt-6 lg:absolute lg:w-[min(24vw,340px)] lg:border-t-0 lg:pt-0 ${
                  step.side === 'right' ? 'lg:pl-9 lg:text-left' : 'lg:pr-9 lg:text-right'
                } [&:not(.is-reached)>div]:lg:translate-y-4 [&:not(.is-reached)>div]:lg:opacity-35`}
              >
                <i
                  aria-hidden="true"
                  className={`process-step-dot absolute top-1 hidden h-4 w-4 rounded-full border-2 border-[#F7F6F2] bg-[#0038FF] shadow-[0_0_0_6px_#0038FF] transition-all duration-300 lg:block group-[.is-reached]:scale-125 group-[.is-reached]:bg-[#F7F6F2] ${
                    step.side === 'right' ? '-left-2' : '-right-2'
                  }`}
                />
                <div className="transition-all duration-500">
                  <span className="block font-mono text-xs text-white/75">{step.num}</span>
                  <h3 className="mt-1 font-display text-3xl leading-[0.98] font-extrabold tracking-tight text-white sm:text-5xl">
                    {lang === 'zh' ? step.titleZh : step.titleEn}
                  </h3>
                  <p
                    className={`mt-3 max-w-[28ch] text-sm leading-relaxed text-white/88 sm:text-base ${
                      step.side === 'left' ? 'lg:ml-auto' : ''
                    }`}
                  >
                    {lang === 'zh' ? step.textZh : step.textEn}
                  </p>
                  <span className="mt-2.5 block font-mono text-[11px] text-white/75">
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
