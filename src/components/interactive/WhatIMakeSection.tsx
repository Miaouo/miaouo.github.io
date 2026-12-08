import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLang } from '../../lib/useLang';
import {
  GreenOkMakerSvg,
  PinkBirdClubSvg,
  GradShowDieCutSvg,
  DmafLabDieCutSvg,
  FieldTestDieCutSvg,
  PopUpDieCutSvg,
} from './ExtrafazantStickers';

gsap.registerPlugin(ScrollTrigger);

const POLAROIDS_LEFT = [
  {
    src: '/images/projects/mumate/gradshow-booth.webp',
    sticker: <GradShowDieCutSvg className="w-44 h-18 sm:w-48 sm:h-20" />,
    roleEn: 'EXHIBITION / CARRIAGEWORKS 2025',
    roleZh: '毕业展 / CARRIAGEWORKS 2025',
    descEn: 'Exhibited MuMate live with our printed catalogue feature.',
    descZh: '于 Carriageworks 现场展陈 MuMate 与印刷画册。',
    tilt: '-rotate-2',
  },
  {
    src: '/images/craft/dmaf-metal-wood.webp',
    sticker: <DmafLabDieCutSvg className="w-40 h-18 sm:w-44 sm:h-20" />,
    roleEn: 'WORKSHOP CREDENTIAL / USYD DMAF TIMBER & METAL',
    roleZh: '工坊资质认证 / 悉大 DMaF 木工与金工实验室',
    descEn: 'Certified in USyd DMaF Timber & Metal labs — hand-folded sheet-metal & wood prototypes.',
    descZh: '考取悉大 DMaF 木工与金工实验室安全操作资质，独立完成折弯钣金与木作打样。',
    tilt: 'rotate-1',
  },
];

const POLAROIDS_RIGHT = [
  {
    src: '/images/projects/bus-station/testing-balloons.webp',
    sticker: <FieldTestDieCutSvg className="w-44 h-20 sm:w-48 sm:h-22" />,
    roleEn: 'PHYSICAL PROTOTYPE / WEEK 10 · SUS 81.25',
    roleZh: '实体测试 / 第 10 周 · SUS 81.25',
    descEn: 'Tested our full-scale cardboard Emotional First Aid Kit with 6 peers.',
    descZh: '搭建等比纸板站台并完成 6 人现场压力释放实测。',
    tilt: 'rotate-2',
  },
  {
    src: '/images/projects/moonphase/popup-campus-crowd.webp',
    sticker: <PopUpDieCutSvg className="w-44 h-18 sm:w-48 sm:h-20" />,
    roleEn: 'CAMPUS INSTALLATION / 25 VISITORS',
    roleZh: '校园快闪 / 25 人次互动',
    descEn: 'Set up an outdoor Read & Vote cardboard wall outside USyd.',
    descZh: '在悉尼大学广场搭建故事投票墙与击掌留言板。',
    tilt: '-rotate-1',
  },
];

const REAL_WORLD_CARDS = [
  ...POLAROIDS_LEFT.map((p, i) => ({
    ...p,
    badgePos: '-top-4 left-1 sm:-left-1' as const,
    // Generous non-overlapping 4-quadrant coordinates (fraction of table width/height)
    spreadDesktop: i === 0 ? { xFrac: 0.02, yFrac: 0.01, rot: -3.2 } : { xFrac: 0.06, yFrac: 0.56, rot: 2.2 },
  })),
  ...POLAROIDS_RIGHT.map((p, i) => ({
    ...p,
    badgePos: '-top-4 right-1 sm:-right-1' as const,
    spreadDesktop: i === 0 ? { xFrac: 0.68, yFrac: 0.01, rot: 3.0 } : { xFrac: 0.70, yFrac: 0.56, rot: -2.4 },
  })),
];

/** "IN THE REAL WORLD" — Zero-yank GPU-transformed Polaroid desk + refined right-to-left calligraphic cobalt ribbon */
export function WhatIMakeSection() {
  const lang = useLang();
  const deskTrackRef = useRef<HTMLDivElement | null>(null);
  const deskRibbonRef = useRef<SVGPathElement | null>(null);
  const deskTableRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const deskTrack = deskTrackRef.current;
    const deskRibbon = deskRibbonRef.current;
    const deskTable = deskTableRef.current;
    if (!deskTrack || !deskTable) return;

    const prints = Array.from(deskTable.querySelectorAll<HTMLElement>('[data-real-print]'));
    const mm = gsap.matchMedia();

    mm.add('(min-width: 900px)', () => {
      const ribLen = deskRibbon ? deskRibbon.getTotalLength() : 0;
      if (deskRibbon && ribLen > 0) {
        gsap.set(deskRibbon, {
          strokeDasharray: `${ribLen} ${ribLen}`,
          strokeDashoffset: ribLen,
          opacity: 0,
        });
      }

      // Compute exact GPU translate deltas from dead-center to each quadrant so zero captions ever collide
      const getDelta = (el: HTMLElement, idx: number) => {
        const tw = deskTable.clientWidth || 1152;
        const th = deskTable.clientHeight || 620;
        const cw = el.offsetWidth || 320;
        const ch = el.offsetHeight || 256;
        const target = REAL_WORLD_CARDS[idx].spreadDesktop;
        const targetLeft = Math.max(0, Math.min(tw - cw, target.xFrac * tw));
        const targetTop = Math.max(0, Math.min(th - ch, target.yFrac * th));
        return {
          x: targetLeft - (tw - cw) * 0.5,
          y: targetTop - (th - ch) * 0.5,
          rot: target.rot,
        };
      };

      prints.forEach((el, i) => {
        gsap.set(el, {
          left: '50%',
          top: '50%',
          xPercent: -50,
          yPercent: -50,
          x: 0,
          y: 0,
          rotation: (i % 2 === 0 ? -1 : 1) * (2.5 + i * 2.2),
          zIndex: i + 1,
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: deskTrack,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.55,
          invalidateOnRefresh: true,
        },
      });

      if (deskRibbon && ribLen > 0) {
        // Pure right-to-left calligraphic sweep: hidden offscreen right at p=0, smoothly glides across the center corridor
        tl.to(deskRibbon, { opacity: 0.9, duration: 0.04, ease: 'none' }, 0.02);
        tl.to(deskRibbon, { strokeDashoffset: 0, duration: 0.94, ease: 'power1.inOut' }, 0.02);
      }

      prints.forEach((el, i) => {
        tl.to(
          el,
          {
            x: () => getDelta(el, i).x,
            y: () => getDelta(el, i).y,
            rotation: REAL_WORLD_CARDS[i].spreadDesktop.rot,
            duration: 0.88,
            ease: 'power2.inOut',
          },
          i * 0.06
        );
      });

      return () => {
        tl.kill();
        prints.forEach((el) => gsap.set(el, { clearProps: 'all' }));
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <div
      ref={deskTrackRef}
      className="relative w-full border-t border-[#DDD6C7] bg-[#EFECE6] lg:h-[225svh]"
    >
      <div className="relative w-full overflow-hidden bg-[#EFECE6] px-5 py-14 sm:px-8 lg:sticky lg:top-0 lg:h-[100svh] lg:pt-16 lg:pb-6">
        {/* Refined Right-to-Left Calligraphic Cobalt Ribbon (true proportional curve, enters cleanly below top badges) */}
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
        >
          <path
            ref={deskRibbonRef}
            d="M 1540 315 C 1280 245, 1070 405, 845 480 C 620 555, 420 445, 185 585 C 50 665, -30 705, -120 725"
            stroke="#0038FF"
            strokeWidth={24}
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ opacity: 0 }}
          />
        </svg>

        <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col">
          <div className="relative z-10 mb-6 flex flex-wrap items-end justify-between gap-4 lg:mb-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#52504A]">
                // {lang === 'zh' ? '屏幕之外 · 每一件都亲手打磨' : 'BEYOND THE SCREEN · EVERY PIECE BY HAND'}
              </p>
              <h2 className="mt-1.5 font-display text-4xl font-black tracking-tight text-[#141413] sm:text-6xl">
                IN THE REAL <span className="font-art font-normal italic">WORLD</span>
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <div
                aria-hidden="true"
                className="hidden sm:flex h-16 w-16 items-center justify-center rounded-full bg-[#C7D2FE] text-[#0038FF] shadow-md animate-[spin_20s_linear_infinite]"
              >
                <svg viewBox="0 0 100 100" className="h-full w-full">
                  <defs>
                    <path id="realWorldCircle" d="M 50,50 m -34,0 a 34,34 0 1,1 68,0 a 34,34 0 1,1 -68,0" />
                  </defs>
                  <text fill="currentColor" fontSize="9.5" fontWeight="800" letterSpacing="2" className="font-mono uppercase">
                    <textPath href="#realWorldCircle">FIELD TESTED · SYDNEY · </textPath>
                  </text>
                </svg>
              </div>
              <span
                aria-hidden="true"
                className="hidden sm:inline-block rotate-3 rounded-full border-2 border-[#FF5A00] bg-[#FFB400] px-3 py-1 font-mono text-[10px] font-black tracking-wider text-[#141413] shadow-md"
              >
                DMAF LAB CERTIFIED
              </span>
            </div>
          </div>

          <div
            ref={deskTableRef}
            className="relative z-10 grid flex-1 grid-cols-1 gap-8 md:grid-cols-2 lg:block lg:min-h-0"
          >
            {/* Center Overlapping Pink Bird Club Sticker */}
            <div className="pointer-events-none hidden lg:block absolute top-1/2 left-1/2 z-30 -translate-x-1/2 -translate-y-1/2">
              <PinkBirdClubSvg className="h-28 w-40 drop-shadow-xl" />
            </div>

            {REAL_WORLD_CARDS.map((p, idx) => (
              <figure
                key={p.src}
                data-real-print
                data-zoom
                data-caption-en={p.descEn}
                data-caption-zh={p.descZh}
                className={`group relative overflow-visible cursor-pointer bg-white p-2.5 pb-3 shadow-[0_22px_50px_-20px_rgba(20,20,19,0.28)] transition-shadow duration-300 hover:z-[60]! hover:shadow-[0_36px_75px_-18px_rgba(20,20,19,0.42)] lg:absolute lg:w-[min(26.5vw,324px)] ${p.tilt}`}
              >
                <div className={`pointer-events-none absolute ${p.badgePos} z-20 scale-90 drop-shadow-xl transition-transform duration-300 group-hover:scale-100`}>
                  {p.sticker}
                </div>
                <div className="relative aspect-[16/9.5] w-full overflow-hidden bg-[#EFECE6]">
                  <img
                    src={p.src}
                    alt={p.descEn}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="mt-2.5 px-1">
                  <p className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#141413]">
                    {lang === 'zh' ? p.roleZh : p.roleEn}
                  </p>
                  <p className="mt-0.5 font-art text-[15px] leading-snug text-[#3E3D39]">
                    {lang === 'zh' ? p.descZh : p.descEn}
                  </p>
                </figcaption>

                {idx === 3 && (
                  <div className="pointer-events-none hidden sm:block absolute -right-5 -bottom-7 z-20 rotate-6">
                    <GreenOkMakerSvg className="h-18 w-22 drop-shadow-lg" />
                  </div>
                )}
              </figure>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
