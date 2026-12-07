import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLang } from '../../lib/useLang';
import {
  MiaOvalBadgeSvg,
  WalkingSparkMascotSvg,
  WingedFastCraftSvg,
  GreenOkMakerSvg,
  CobaltExclaimSvg,
  PinkBirdClubSvg,
  GradShowDieCutSvg,
  DmafLabDieCutSvg,
  FieldTestDieCutSvg,
  PopUpDieCutSvg,
} from './ExtrafazantStickers';

gsap.registerPlugin(ScrollTrigger);

type ModalType = 'figma' | '3d' | 'code' | null;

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

/** Real project visual showcase for CODE card (replaces code-drawn geometric graphic) */
function RealCodeWorksPoster() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#FFF6F0] p-3 text-[#141413]">
      <div className="relative z-10 flex items-center justify-between">
        <span className="bg-[#FF5A00] px-2 py-0.5 font-mono text-[9px] font-bold text-white">
          LIVE CODE
        </span>
        <span className="font-mono text-[9px] font-bold text-[#141413]">D3 · P5 · VR</span>
      </div>

      <div className="relative z-10 my-2 grid flex-1 grid-rows-2 gap-2">
        <div className="overflow-hidden border-2 border-[#FF5A00] bg-white p-1 shadow-sm transition-transform duration-500 group-hover:-translate-y-1">
          <img
            src="/images/projects/cleanzone/smart-recommendations.webp"
            alt="CleanZone Live Telemetry Dashboard"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="overflow-hidden border border-black/15 bg-black p-1 shadow-sm transition-transform duration-500 group-hover:translate-y-1">
          <img
            src="/images/projects/campus-fire-vr/hero-corridor-fire.webp"
            alt="EmberEscape Unity SteamVR"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between bg-white/95 px-2.5 py-1 font-mono text-[9px] font-bold text-[#FF5A00]">
        <span>D3.js · p5.js · GSAP</span>
        <span>Unity C#</span>
      </div>
    </div>
  );
}

const REAL_WORLD_CARDS = [
  ...POLAROIDS_LEFT.map((p, i) => ({
    ...p,
    badgePos: '-top-5 -left-2' as const,
    spreadDesktop: i === 0 ? { left: 5, top: 3, rot: -4 } : { left: 8, top: 44, rot: 3 },
  })),
  ...POLAROIDS_RIGHT.map((p, i) => ({
    ...p,
    badgePos: '-top-5 -right-2' as const,
    spreadDesktop: i === 0 ? { left: 56, top: 2, rot: 4 } : { left: 57, top: 43, rot: -3 },
  })),
];

export function WhatIMakeSection() {
  const lang = useLang();
  const [modal, setModal] = useState<ModalType>(null);
  const fanRowRef = useRef<HTMLDivElement | null>(null);
  const makeTitleRef = useRef<HTMLHeadingElement | null>(null);
  const deskSectionRef = useRef<HTMLDivElement | null>(null);
  const deskPinRef = useRef<HTMLDivElement | null>(null);
  const deskRibbonRef = useRef<SVGPathElement | null>(null);
  const deskTableRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      // Character-by-character scroll lift on "WHAT I MAKE" heading (diegogomes-style)
      const heading = makeTitleRef.current;
      if (heading) {
        const chars = heading.querySelectorAll<HTMLElement>('[data-make-ch]');
        if (chars.length) {
          gsap.fromTo(
            chars,
            { yPercent: 115, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.68,
              stagger: 0.032,
              ease: 'power3.out',
              scrollTrigger: { trigger: heading, start: 'top 86%', once: true, refreshPriority: 45 },
            }
          );
        }
      }
      const row = fanRowRef.current;
      if (row) {
        const cards = row.querySelectorAll('[data-fan-card]');
        if (cards.length >= 3) {
          gsap.fromTo(
            cards[0],
            { x: 90, rotate: 0, y: 56 },
            {
              x: 0,
              rotate: -3.5,
              y: 0,
              ease: 'none',
              scrollTrigger: { trigger: row, start: 'top 92%', end: 'top 36%', scrub: 0.5, refreshPriority: 44 },
            }
          );
          gsap.fromTo(
            cards[1],
            { y: 64, scale: 0.93 },
            {
              y: 0,
              scale: 1,
              ease: 'none',
              scrollTrigger: { trigger: row, start: 'top 92%', end: 'top 36%', scrub: 0.5, refreshPriority: 44 },
            }
          );
          gsap.fromTo(
            cards[2],
            { x: -90, rotate: 0, y: 56 },
            {
              x: 0,
              rotate: 3.5,
              y: 0,
              ease: 'none',
              scrollTrigger: { trigger: row, start: 'top 92%', end: 'top 36%', scrub: 0.5, refreshPriority: 44 },
            }
          );
        }
      }

      // Fuse sbwebdesign "Jede davon von Hand" pinned scroll-spread with Mia's 4 real-world polaroids + stickers
      const deskSec = deskSectionRef.current;
      const deskPin = deskPinRef.current;
      const deskRibbon = deskRibbonRef.current;
      const deskTable = deskTableRef.current;
      if (deskSec && deskPin && deskTable) {
        const prints = Array.from(deskTable.querySelectorAll<HTMLElement>('[data-real-print]'));
        const mm = gsap.matchMedia();
        mm.add('(min-width: 900px)', () => {
          const ribLen = deskRibbon ? deskRibbon.getTotalLength() : 0;
          if (deskRibbon && ribLen > 0) {
            deskRibbon.style.strokeDasharray = `${ribLen} ${ribLen}`;
            deskRibbon.style.strokeDashoffset = `${ribLen}`;
          }
          prints.forEach((el, i) => {
            gsap.set(el, {
              left: '50%',
              top: '50%',
              xPercent: -50,
              yPercent: -50,
              rotation: (i % 2 === 0 ? -1 : 1) * (3 + i * 2.5),
              zIndex: i + 1,
            });
          });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: deskSec,
              pin: deskPin,
              pinSpacing: true,
              start: 'top top',
              end: '+=125%',
              scrub: 0.6,
              invalidateOnRefresh: true,
              refreshPriority: 40,
            },
          });

          if (deskRibbon && ribLen > 0) {
            tl.to(deskRibbon, { strokeDashoffset: 0, duration: 1, ease: 'none' }, 0);
          }

          prints.forEach((el, i) => {
            const target = REAL_WORLD_CARDS[i].spreadDesktop;
            tl.to(
              el,
              {
                left: `${target.left}%`,
                top: `${target.top}%`,
                xPercent: 0,
                yPercent: 0,
                rotation: target.rot,
                duration: 1,
                ease: 'power3.inOut',
              },
              i * 0.08
            );
          });

          return () => {
            prints.forEach((el) => gsap.set(el, { clearProps: 'all' }));
          };
        });
      }
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!modal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModal(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modal]);

  return (
    <div className="w-full space-y-24">
      {/* Part A: Extrafazant "WAT WE DOEN" 3 Bold Color-Bordered Posters + Orbiting Lines & Stickers */}
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative mb-10 text-center">
          <div className="pointer-events-none hidden md:block absolute -top-4 left-12 -rotate-12">
            <MiaOvalBadgeSvg className="w-20 h-14 drop-shadow-md" />
          </div>
          <div className="pointer-events-none hidden md:block absolute -top-2 right-14 rotate-12">
            <CobaltExclaimSvg className="w-24 h-16 drop-shadow-md" />
          </div>

          <p className="font-art text-xl italic text-[#3E3D39]">
            {lang === 'zh' ? '核心能力' : 'What I Do'}
          </p>
          <h2
            ref={makeTitleRef}
            className="mt-1 font-display text-4xl font-black tracking-tight text-[#141413] sm:text-5xl"
          >
            {[...'WHAT I '].map((ch, idx) => (
              <span key={`a-${idx}`} className="inline-block overflow-hidden align-bottom">
                <span data-make-ch className="inline-block">
                  {ch === ' ' ? '\u00A0' : ch}
                </span>
              </span>
            ))}
            <span className="font-art font-normal">
              {[...'MAKE'].map((ch, idx) => (
                <span key={`b-${idx}`} className="inline-block overflow-hidden align-bottom">
                  <span data-make-ch className="inline-block">
                    {ch}
                  </span>
                </span>
              ))}
            </span>
          </h2>
        </div>

        <div ref={fanRowRef} className="relative mx-auto max-w-5xl">
          {/* Perched Illustrated Stickers on Card Edges */}
          <div className="pointer-events-none hidden md:block absolute -top-8 -left-6 z-20 -rotate-12">
            <WingedFastCraftSvg className="w-28 h-16 drop-shadow-md" />
          </div>
          <div className="pointer-events-none hidden md:block absolute -top-10 -right-5 z-20 rotate-12">
            <WalkingSparkMascotSvg className="w-20 h-24 drop-shadow-md" />
          </div>

          <div className="relative z-10 grid grid-cols-1 gap-7 md:grid-cols-3 md:gap-6">
            {/* Card 1: Cobalt #0038FF — FIGMA */}
            <button
              type="button"
              data-fan-card
              onClick={() => setModal('figma')}
              className="group relative flex flex-col overflow-hidden bg-[#0038FF] p-3.5 pb-6 text-left text-white shadow-[0_24px_45px_-20px_rgba(0,56,255,0.45)] transition-shadow duration-300 hover:z-10 hover:shadow-2xl"
            >
              <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-[#EEF4FF] p-3 text-[#141413]">
                <div
                  className="absolute inset-0 opacity-45"
                  style={{
                    backgroundImage: 'radial-gradient(#93C5FD 1px, transparent 1px)',
                    backgroundSize: '14px 14px',
                  }}
                />
                <div className="relative flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="bg-[#0038FF] px-2 py-0.5 font-mono text-[9px] font-bold text-white">
                      AUTO LAYOUT
                    </span>
                    <span className="font-mono text-[9px] text-[#0038FF]">FIGMA</span>
                  </div>
                  <div className="my-2 grid grid-cols-2 gap-2">
                    <div className="overflow-hidden border-2 border-[#0038FF] bg-white p-1 shadow-md transition-transform duration-500 group-hover:-translate-y-1">
                      <img
                        src="/images/projects/mumate/screen-home.webp"
                        alt="MuMate UI"
                        className="aspect-[9/14] w-full object-cover object-top"
                      />
                    </div>
                    <div className="mt-4 overflow-hidden border border-black/15 bg-white p-1 shadow-md transition-transform duration-500 group-hover:translate-y-1">
                      <img
                        src="/images/projects/parkio/mobile-home-clean.webp"
                        alt="PARKIO UI"
                        className="aspect-[9/14] w-full object-cover object-top"
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-between bg-white/90 px-2.5 py-1 font-mono text-[9px] text-[#0038FF]">
                    <span>Design Systems</span>
                    <span>04 Prototypes</span>
                  </div>
                </div>
              </div>
              <div className="mt-5 px-2 text-center">
                <p className="font-display text-3xl font-black tracking-tight">FIGMA</p>
                <p className="mt-1 text-xs text-blue-100">
                  {lang === 'zh' ? '界面系统与多端交互原型 · 点击查看' : 'UI systems & interactive prototypes'}
                </p>
              </div>
            </button>

            {/* Card 2: Hot Pink #FF77CD — 3D MODEL */}
            <button
              type="button"
              data-fan-card
              onClick={() => setModal('3d')}
              className="group relative flex flex-col overflow-hidden bg-[#FF77CD] p-3.5 pb-6 text-left text-white shadow-[0_24px_45px_-20px_rgba(255,119,205,0.5)] transition-shadow duration-300 hover:z-10 hover:shadow-2xl"
            >
              <div className="aspect-[4/4.3] w-full overflow-hidden bg-[#141416] p-2">
                <img
                  src="/images/projects/balenciaga-cacao/cover-cacao.webp"
                  alt="Balenciaga Cacao Blender Chrome Render"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="mt-5 px-2 text-center">
                <p className="font-display text-3xl font-black tracking-tight">3D MODEL</p>
                <p className="mt-1 text-xs text-pink-50">
                  {lang === 'zh' ? 'Blender · Fusion 360 · Rhino 3D · 实体打样' : 'Blender, Fusion 360 & Rhino 3D'}
                </p>
              </div>
            </button>

            {/* Card 3: Tangerine #FF5A00 — CODE (Bright Isometric Geometric Tower Poster) */}
            <button
              type="button"
              data-fan-card
              onClick={() => setModal('code')}
              className="group relative flex flex-col overflow-hidden bg-[#FF5A00] p-3.5 pb-6 text-left text-white shadow-[0_24px_45px_-20px_rgba(255,90,0,0.45)] transition-shadow duration-300 hover:z-10 hover:shadow-2xl"
            >
              <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-[#FFF6F0]">
                <RealCodeWorksPoster />
              </div>
              <div className="mt-5 px-2 text-center">
                <p className="font-display text-3xl font-black tracking-tight">CODE</p>
                <p className="mt-1 text-xs text-orange-50">
                  {lang === 'zh' ? 'D3.js · p5.js · 前端动效与 Unity C#' : 'D3.js, p5.js, Astro, GSAP & Unity C#'}
                </p>
              </div>
            </button>
          </div>
        </div>

        {/* Extrafazant-style CTA with Hand-Drawn Blue Wavy Underline + Blue Arrow Square */}
        <div className="mt-10 flex justify-center">
          <a
            href="/projects"
            className="group inline-flex items-center gap-3 font-art text-2xl text-[#141413] transition-transform hover:-translate-y-0.5"
          >
            <span className="relative">
              {lang === 'zh' ? '查看全部项目' : 'Explore all projects'}
              <svg
                viewBox="0 0 180 12"
                fill="none"
                className="absolute -bottom-2 left-0 w-full text-[#0038FF]"
              >
                <path
                  d="M2 8 C32 2, 62 11, 92 5 C122 0, 150 10, 178 4"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="inline-flex h-7 w-7 items-center justify-center bg-[#0038FF] font-mono text-sm font-bold text-white transition-transform group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>
      </div>

      {/* Part B: "IN THE REAL WORLD" × sbwebdesign "Jede davon von Hand" Pinned Scroll-Spreading Polaroid Desk (All Stickers Preserved!) */}
      <div
        ref={deskSectionRef}
        className="relative w-full border-t border-[#DDD6C7] bg-[#EFECE6]"
      >
        <div
          ref={deskPinRef}
          className="relative w-full overflow-hidden bg-[#EFECE6] px-5 py-14 sm:px-8 lg:h-[100svh] lg:pt-20 lg:pb-8"
        >
          <svg
            viewBox="0 0 1440 900"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
          >
            <path
              ref={deskRibbonRef}
              d="M1480 -40 C1220 190 1300 390 1000 520 C700 650 380 510 180 720 C60 840 40 920 -100 980"
              stroke="#0038FF"
              strokeWidth={44}
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ vectorEffect: 'non-scaling-stroke', opacity: 0.78 }}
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
                className={`group relative overflow-visible cursor-pointer bg-white p-3 pb-4 shadow-[0_22px_50px_-20px_rgba(20,20,19,0.28)] transition-shadow duration-300 hover:z-[60]! hover:shadow-[0_36px_75px_-18px_rgba(20,20,19,0.42)] lg:absolute lg:w-[min(34vw,380px)] ${p.tilt}`}
              >
                <div className={`pointer-events-none absolute ${p.badgePos} z-20 drop-shadow-xl transition-transform duration-300 group-hover:scale-110`}>
                  {p.sticker}
                </div>
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EFECE6]">
                  <img
                    src={p.src}
                    alt={p.descEn}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="mt-3 px-1">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#141413]">
                    {lang === 'zh' ? p.roleZh : p.roleEn}
                  </p>
                  <p className="mt-0.5 font-art text-base leading-snug text-[#3E3D39]">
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

      {/* Modal for Figma / 3D Model / Code */}
      {modal && (
        <div
          data-no-stamp
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/85 p-4 backdrop-blur-sm"
          onClick={() => setModal(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-[#F7F6F2] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between gap-4 border-b border-[#E4E0D8] pb-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#6E6C65]">
                {modal === '3d'
                  ? lang === 'zh'
                    ? '3D 建模与实体制作 · BLENDER / FUSION 360 / RHINO'
                    : '3D MODELING & PHYSICAL FABRICATION'
                  : modal === 'figma'
                    ? lang === 'zh'
                      ? 'FIGMA 界面与跨端系统作品'
                      : 'FIGMA INTERFACE & SYSTEM WORKS'
                    : lang === 'zh'
                      ? 'CODE · 前端数据可视化与 UNITY VR'
                      : 'CODE · FRONT-END DATA, MOTION & UNITY VR'}
              </p>
              <button
                type="button"
                onClick={() => setModal(null)}
                className="rounded-full border border-[#E4E0D8] bg-white px-3.5 py-1.5 font-mono text-xs font-medium text-[#141413] hover:bg-[#141413] hover:text-white"
              >
                ESC · Close ✕
              </button>
            </div>

            {modal === '3d' && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[
                  {
                    slug: 'balenciaga-cacao',
                    title: '08 Balenciaga Cacao',
                    subEn: 'Blender Chrome Render & Laser-Cut Mortise Wood Box',
                    subZh: 'Blender 镀铬渲染与 Fusion 360 榫卯木盒实拍',
                    img: '/images/projects/balenciaga-cacao/cover-cacao.webp',
                  },
                  {
                    slug: 'bus-station',
                    title: '05 Emotional First Aid Kit',
                    subEn: 'Rhino 3D Shelter & Week 10 Cardboard Prototype',
                    subZh: 'Rhino 3D 站台建模与第 10 周纸板实测',
                    img: '/images/projects/bus-station/rhino-front.webp',
                  },
                ].map((item) => (
                  <a
                    key={item.slug}
                    href={`/projects/${item.slug}`}
                    onClick={() => setModal(null)}
                    data-project-link={item.slug}
                    className="group overflow-hidden rounded-2xl border border-[#E4E0D8] bg-white p-3"
                  >
                    <div className="aspect-[4/3] overflow-hidden rounded-xl bg-[#F1F2F4]">
                      <img src={item.img} alt={item.title} className="h-full w-full object-contain transition-transform group-hover:scale-[1.03]" />
                    </div>
                    <p className="mt-2.5 font-display text-base font-bold text-[#141413]">{item.title} →</p>
                    <p className="text-xs text-[#6E6C65]">{lang === 'zh' ? item.subZh : item.subEn}</p>
                  </a>
                ))}
              </div>
            )}

            {modal === 'figma' && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[
                  {
                    slug: 'mumate',
                    title: '01 MuMate',
                    subEn: 'Solo-parenting budgeting & privacy onboarding',
                    subZh: '单亲妈妈记账与前置隐私引导',
                    img: '/images/projects/mumate/screen-home.webp',
                    color: '#1C7FA8',
                  },
                  {
                    slug: 'fitrealm',
                    title: '04 FitRealm',
                    subEn: 'WCAG AAA 60/30/10 virtual try-on flow',
                    subZh: 'WCAG AAA 规范与 AR 虚拟试衣',
                    img: '/images/projects/fitrealm/mockup-home-cropped.webp',
                    color: '#4F4F71',
                  },
                  {
                    slug: 'parkio',
                    title: '06 PARKIO',
                    subEn: 'Mobile, 1194×834 Landscape iPad & CarPlay',
                    subZh: '手机、横屏 iPad 与 CarPlay 协同',
                    img: '/images/projects/parkio/mobile-home-clean.webp',
                    color: '#047857',
                  },
                  {
                    slug: 'moonphase',
                    title: '03 MoonPhase (LUNE)',
                    subEn: 'Ethical PMDD co-care community screens',
                    subZh: '温和去污名化的 PMDD 共创社区',
                    img: '/images/projects/moonphase/v2-personalization.webp',
                    color: '#6C5CE7',
                  },
                ].map((f) => (
                  <a
                    key={f.slug}
                    href={`/projects/${f.slug}`}
                    onClick={() => setModal(null)}
                    data-project-link={f.slug}
                    className="group overflow-hidden rounded-2xl border border-[#E4E0D8] bg-white p-3 transition-shadow hover:shadow-md"
                  >
                    <div className="aspect-[16/10] overflow-hidden rounded-xl bg-[#F4F6F8]">
                      <img src={f.img} alt={f.title} className="h-full w-full object-contain p-2 transition-transform group-hover:scale-[1.03]" />
                    </div>
                    <p className="mt-2.5 font-display text-base font-bold" style={{ color: f.color }}>{f.title}</p>
                    <p className="text-xs text-[#6E6C65]">{lang === 'zh' ? f.subZh : f.subEn}</p>
                  </a>
                ))}
              </div>
            )}

            {modal === 'code' && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <a
                  href="/projects/cleanzone-insight"
                  onClick={() => setModal(null)}
                  data-project-link="cleanzone-insight"
                  className="group overflow-hidden rounded-2xl border border-[#E4E0D8] bg-white p-3"
                >
                  <div className="aspect-[16/10] overflow-hidden rounded-xl bg-[#F8FAFC]">
                    <img src="/images/projects/cleanzone/smart-recommendations.webp" alt="CleanZone Live D3 Dashboard" className="h-full w-full object-cover" />
                  </div>
                  <p className="mt-2.5 font-display text-base font-bold text-[#4F46E5]">02 CleanZone Insight →</p>
                  <p className="text-xs text-[#6E6C65]">D3.js · Chart.js · Plotly Environmental Telemetry</p>
                </a>
                <a
                  href="/projects/campus-fire-vr"
                  onClick={() => setModal(null)}
                  data-project-link="campus-fire-vr"
                  className="group overflow-hidden rounded-2xl border border-[#E4E0D8] bg-white p-3"
                >
                  <div className="aspect-[16/10] overflow-hidden rounded-xl bg-[#1C1917]">
                    <img src="/images/projects/campus-fire-vr/hero-corridor-fire.webp" alt="EmberEscape VR" className="h-full w-full object-cover" />
                  </div>
                  <p className="mt-2.5 font-display text-base font-bold text-[#C53D2C]">07 EmberEscape VR →</p>
                  <p className="text-xs text-[#6E6C65]">Unity 3D · SteamVR · C# Classroom Fire Escape</p>
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
