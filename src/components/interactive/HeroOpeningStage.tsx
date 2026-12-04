import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLang } from '../../lib/useLang';

gsap.registerPlugin(ScrollTrigger);

const OPENING_SPIRAL_PATH =
  'M -80,140 C 340,-120 1120,-60 1080,460 C 1040,980 280,1140 -60,860 C -260,640 80,60 540,80 C 960,100 940,780 500,820 C 140,840 160,260 520,280 C 800,300 760,660 480,640 C 300,620 340,420 520,460 C 660,500 840,820 1120,1080';

const MARQUEE_ITEMS = [
  'FIGMA SYSTEMS',
  'D3.JS TELEMETRY',
  'P5.JS & GSAP',
  'BLENDER 3D',
  'FUSION 360 CAD',
  'RHINO 3D',
  'UNITY STEAMVR',
  'CO-DESIGN',
];

export function HeroOpeningStage() {
  const lang = useLang();
  const [showOpeningSpiral, setShowOpeningSpiral] = useState(false);
  const [badgeDeg, setBadgeDeg] = useState(0);

  const heroRef = useRef<HTMLElement | null>(null);
  const spiralRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const alreadyPlayed = sessionStorage.getItem('mia_extrafazant_open') === '1';
    if (!alreadyPlayed) {
      setShowOpeningSpiral(true);
      sessionStorage.setItem('mia_extrafazant_open', '1');
      requestAnimationFrame(() => {
        const path = spiralRef.current;
        if (path) {
          const len = path.getTotalLength();
          gsap.fromTo(
            path,
            { strokeDasharray: `${len} ${len}`, strokeDashoffset: 0, strokeWidth: 420 },
            {
              strokeDashoffset: -len,
              strokeWidth: 40,
              duration: 0.9,
              ease: 'power2.inOut',
              onComplete: () => setShowOpeningSpiral(false),
            }
          );
        } else {
          setShowOpeningSpiral(false);
        }
      });
    }

    const onScrollBadge = () => {
      setBadgeDeg((window.scrollY * 0.28) % 360);
    };
    window.addEventListener('scroll', onScrollBadge, { passive: true });

    const ctx = gsap.context(() => {
      const wrap = heroRef.current;
      if (!wrap) return;

      // Extrafazant .line-mask upward headline reveal + blue underline draw-in
      const lines = wrap.querySelectorAll<HTMLElement>('[data-hero-line]');
      const stickers = wrap.querySelectorAll<HTMLElement>('[data-hero-sticker]');
      const squiggle = wrap.querySelector<SVGPathElement>('[data-hero-squiggle]');

      gsap.fromTo(
        lines,
        { yPercent: 105, rotate: (i) => (i % 2 === 0 ? -1.2 : 1.2) },
        {
          yPercent: 0,
          rotate: 0,
          duration: 0.48,
          stagger: 0.08,
          ease: 'power3.out',
          delay: 0.04,
          onComplete: () => {
            lines.forEach((l) => {
              if (l.parentElement) l.parentElement.style.overflow = 'visible';
            });
          },
        }
      );

      gsap.fromTo(
        stickers,
        { scale: 0.7, opacity: 0, rotate: -10 },
        {
          scale: 1,
          opacity: 1,
          rotate: (i) => (i % 2 === 0 ? -6 : 6),
          duration: 0.4,
          stagger: 0.06,
          ease: 'back.out(1.6)',
          delay: 0.12,
        }
      );

      if (squiggle) {
        const len = squiggle.getTotalLength();
        gsap.fromTo(
          squiggle,
          { strokeDasharray: len, strokeDashoffset: len },
          {
            strokeDashoffset: 0,
            duration: 0.5,
            ease: 'power2.out',
            delay: 0.18,
          }
        );
      }

      // Mandelo + Extrafazant Scroll Choreography (NEVER fades headline opacity to 0!)
      const row1 = wrap.querySelector<HTMLElement>('[data-scroll-row="1"]');
      const row2 = wrap.querySelector<HTMLElement>('[data-scroll-row="2"]');
      if (row1 && row2) {
        gsap.fromTo(
          row1,
          { x: 0 },
          {
            x: -75,
            ease: 'none',
            scrollTrigger: { trigger: wrap, start: 'top top', end: 'bottom top', scrub: 0.45 },
          }
        );
        gsap.fromTo(
          row2,
          { x: 0 },
          {
            x: 75,
            ease: 'none',
            scrollTrigger: { trigger: wrap, start: 'top top', end: 'bottom top', scrub: 0.45 },
          }
        );
      }

      // Margin stickers parallax drift on scroll
      stickers.forEach((st, idx) => {
        gsap.fromTo(
          st,
          { y: 0 },
          {
            y: idx % 2 === 0 ? -48 : -84,
            rotate: idx % 2 === 0 ? -14 : 14,
            ease: 'none',
            scrollTrigger: { trigger: wrap, start: 'top top', end: 'bottom top', scrub: 0.5 },
          }
        );
      });

      // Bottom marquee scrub acceleration
      const marquee = wrap.querySelector<HTMLElement>('[data-hero-marquee]');
      if (marquee) {
        gsap.fromTo(
          marquee,
          { x: 0 },
          {
            x: -180,
            ease: 'none',
            scrollTrigger: { trigger: wrap, start: 'top top', end: 'bottom top', scrub: 0.4 },
          }
        );
      }

      // Screen 2 Monograph smooth scale-in rise on scroll
      const monographEl = document.getElementById('monograph');
      if (monographEl) {
        gsap.fromTo(
          monographEl,
          { scale: 0.93, y: 40 },
          {
            scale: 1,
            y: 0,
            ease: 'none',
            scrollTrigger: { trigger: monographEl, start: 'top 95%', end: 'top 35%', scrub: 0.5 },
          }
        );
      }
    }, heroRef);

    return () => {
      window.removeEventListener('scroll', onScrollBadge);
      ctx.revert();
    };
  }, []);

  return (
    <>
      {showOpeningSpiral && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9998] overflow-hidden">
          <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" className="h-full w-full">
            <path
              ref={spiralRef}
              d={OPENING_SPIRAL_PATH}
              fill="none"
              stroke="#0038FF"
              strokeWidth="420"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}

      <section
        ref={heroRef}
        className="relative flex min-h-[calc(100vh-65px)] w-full flex-col justify-between overflow-hidden bg-[#F7F6F2] pt-10 pb-0 text-[#141413] sm:pt-14"
      >
        {/* Playful Extrafazant Die-Cut Margin Stickers */}
        <span
          data-hero-sticker
          aria-hidden="true"
          className="hidden md:inline-block absolute top-16 left-10 -rotate-6 rounded-full border-2 border-[#0038FF] bg-white px-3.5 py-1 font-mono text-[11px] font-bold tracking-wider text-[#0038FF] shadow-md"
        >
          USYD B.DES ’26
        </span>
        <span
          data-hero-sticker
          aria-hidden="true"
          className="hidden md:inline-block absolute top-24 right-12 rotate-6 rounded-full border-2 border-[#FF5A00] bg-[#FFB400] px-3.5 py-1 font-mono text-[11px] font-bold tracking-wider text-[#141413] shadow-md"
        >
          GRAD SHOW ’25
        </span>
        <span
          data-hero-sticker
          aria-hidden="true"
          className="hidden lg:inline-block absolute bottom-28 left-14 rotate-3 rounded-full bg-[#FF77CD] px-3.5 py-1 font-mono text-[11px] font-bold tracking-wider text-[#141413] shadow-md"
        >
          SYDNEY · AU
        </span>

        {/* Extrafazant Rotating Circular Scroll Badge */}
        <a
          href="#monograph"
          aria-label="Scroll to monograph"
          className="hidden md:flex absolute right-10 bottom-24 z-20 h-24 w-24 items-center justify-center rounded-full bg-[#C7D2FE] text-[#0038FF] shadow-md transition-transform hover:scale-105"
          style={{ transform: `rotate(${badgeDeg}deg)` }}
        >
          <svg viewBox="0 0 100 100" className="h-full w-full">
            <defs>
              <path id="miaScrollCircle" d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0" />
            </defs>
            <text fill="currentColor" fontSize="9.5" fontWeight="700" letterSpacing="2.4" className="font-mono uppercase">
              <textPath href="#miaScrollCircle">THIS IS HOW WE SCROLL · 2026 · </textPath>
            </text>
          </svg>
          <span className="absolute font-mono text-sm font-bold">↓</span>
        </a>

        {/* Centered Monumental Extrafazant Mixed-Typography Hero */}
        <div className="relative z-10 mx-auto my-auto flex max-w-5xl flex-col items-center px-5 text-center sm:px-8">
          <p className="font-art text-xl italic text-[#3E3D39] sm:text-2xl">
            {lang === 'zh'
              ? '交互设计 · 实时数据 · 实体原型 · VR'
              : 'Interaction systems, live data & tactile prototypes'}
          </p>

          <h1 className="mt-4 font-display text-4xl leading-[0.98] font-black tracking-tight text-[#141413] sm:text-7xl lg:text-[5.25rem]">
            <span className="block overflow-hidden">
              <span data-hero-line data-scroll-row="1" className="inline-block">
                {lang === 'zh' ? '从田野出发，' : 'FIELD RESEARCH'}
              </span>
            </span>
            <span className="mt-1 block overflow-hidden">
              <span data-hero-line data-scroll-row="2" className="inline-block">
                {lang === 'zh' ? (
                  <>
                    做让人<span className="font-art font-normal italic">舒服的</span>交互
                  </>
                ) : (
                  <>
                    THAT FEELS <span className="font-art font-normal italic">CALM</span>
                  </>
                )}
              </span>
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-sm leading-relaxed text-[#3E3D39] sm:text-base">
            {lang === 'zh'
              ? '我是 Mia（王梦娇），悉尼大学交互设计毕业生。把复杂调研变成真实可触、温和好用的产品。'
              : "I'm Mia Wang — University of Sydney Interaction Design graduate turning research into working, calm products."}
          </p>

          {/* Hand-Drawn Blue Squiggle CTA + Projects Link */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
            <a
              href="#monograph"
              className="group relative inline-flex items-center gap-3 font-art text-2xl text-[#141413] transition-transform hover:-translate-y-0.5"
            >
              <span className="relative">
                {lang === 'zh' ? '向下翻阅作品' : 'Explore 8 works'}
                <svg viewBox="0 0 180 12" fill="none" className="absolute -bottom-2 left-0 w-full text-[#0038FF]">
                  <path
                    data-hero-squiggle
                    d="M2 8 C34 2, 66 11, 96 5 C126 0, 152 10, 178 4"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className="inline-flex h-7 w-7 items-center justify-center bg-[#0038FF] font-mono text-sm font-bold text-white transition-transform group-hover:translate-y-0.5">
                ↓
              </span>
            </a>

            <a
              href="/projects"
              className="rounded-full border border-[#141413]/20 bg-white px-5 py-2 font-mono text-xs font-semibold text-[#141413] transition-colors hover:border-[#0038FF] hover:text-[#0038FF]"
            >
              {lang === 'zh' ? '全部项目 →' : 'Projects →'}
            </a>
          </div>
        </div>

        {/* Bottom Cobalt-Blue Craft Marquee Ribbon */}
        <div className="relative z-10 mt-10 w-full overflow-hidden border-y border-[#0038FF]/15 bg-[#0038FF] py-3 text-white">
          <div data-hero-marquee className="flex w-max items-center gap-8 whitespace-nowrap font-mono text-xs font-bold tracking-[0.2em]">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span key={idx} className="inline-flex items-center gap-8">
                <span>{item}</span>
                <span className="text-[#FFB400]">✦</span>
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
