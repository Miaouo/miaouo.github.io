import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLang } from '../../lib/useLang';

gsap.registerPlugin(ScrollTrigger);

export function HeroOpeningStage() {
  const lang = useLang();
  const [badgeDeg, setBadgeDeg] = useState(0);
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const onScrollBadge = () => {
      setBadgeDeg((window.scrollY * 0.28) % 360);
    };
    window.addEventListener('scroll', onScrollBadge, { passive: true });

    const ctx = gsap.context(() => {
      const wrap = heroRef.current;
      if (!wrap) return;

      const lines = wrap.querySelectorAll<HTMLElement>('[data-hero-line]');
      const stickers = wrap.querySelectorAll<HTMLElement>('[data-hero-sticker]');
      const squiggle = wrap.querySelector<SVGPathElement>('[data-hero-squiggle]');

      gsap.fromTo(
        lines,
        { yPercent: 105, rotate: (i) => (i % 2 === 0 ? -1.2 : 1.2) },
        {
          yPercent: 0,
          rotate: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: wrap, start: 'top 80%', once: true },
          onComplete: () => {
            lines.forEach((l) => {
              if (l.parentElement) l.parentElement.style.overflow = 'visible';
            });
          },
        }
      );

      gsap.fromTo(
        stickers,
        { scale: 0.72, opacity: 0, rotate: -10 },
        {
          scale: 1,
          opacity: 1,
          rotate: (i) => (i % 2 === 0 ? -6 : 6),
          duration: 0.5,
          stagger: 0.07,
          ease: 'back.out(1.6)',
          scrollTrigger: { trigger: wrap, start: 'top 80%', once: true },
        }
      );

      if (squiggle) {
        const len = squiggle.getTotalLength();
        gsap.fromTo(
          squiggle,
          { strokeDasharray: len, strokeDashoffset: len },
          {
            strokeDashoffset: 0,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: { trigger: wrap, start: 'top 75%', once: true },
          }
        );
      }

      const row1 = wrap.querySelector<HTMLElement>('[data-scroll-row="1"]');
      const row2 = wrap.querySelector<HTMLElement>('[data-scroll-row="2"]');
      if (row1 && row2) {
        gsap.fromTo(
          row1,
          { x: 0 },
          {
            x: -75,
            ease: 'none',
            scrollTrigger: { trigger: wrap, start: 'top bottom', end: 'bottom top', scrub: 0.45 },
          }
        );
        gsap.fromTo(
          row2,
          { x: 0 },
          {
            x: 75,
            ease: 'none',
            scrollTrigger: { trigger: wrap, start: 'top bottom', end: 'bottom top', scrub: 0.45 },
          }
        );
      }

      stickers.forEach((st, idx) => {
        gsap.fromTo(
          st,
          { y: 20 },
          {
            y: idx % 2 === 0 ? -42 : -70,
            rotate: idx % 2 === 0 ? -12 : 12,
            ease: 'none',
            scrollTrigger: { trigger: wrap, start: 'top bottom', end: 'bottom top', scrub: 0.5 },
          }
        );
      });

      const monographEl = document.getElementById('monograph');
      if (monographEl) {
        gsap.fromTo(
          monographEl,
          { scale: 0.94, y: 36 },
          {
            scale: 1,
            y: 0,
            ease: 'none',
            scrollTrigger: { trigger: monographEl, start: 'top 95%', end: 'top 38%', scrub: 0.5 },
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
    <section
      ref={heroRef}
      className="relative flex w-full flex-col justify-center overflow-hidden border-t border-[#E4E0D8] bg-[#F7F6F2] py-24 text-[#141413] sm:py-32"
    >
      {/* Preserved Die-Cut Margin Stickers */}
      <span
        data-hero-sticker
        aria-hidden="true"
        className="hidden md:inline-block absolute top-14 left-10 -rotate-6 rounded-full border-2 border-[#0038FF] bg-white px-3.5 py-1 font-mono text-[11px] font-bold tracking-wider text-[#0038FF] shadow-md"
      >
        USYD B.DES ’26
      </span>
      <span
        data-hero-sticker
        aria-hidden="true"
        className="hidden md:inline-block absolute top-20 right-12 rotate-6 rounded-full border-2 border-[#FF5A00] bg-[#FFB400] px-3.5 py-1 font-mono text-[11px] font-bold tracking-wider text-[#141413] shadow-md"
      >
        GRAD SHOW ’25
      </span>
      <span
        data-hero-sticker
        aria-hidden="true"
        className="hidden lg:inline-block absolute bottom-16 left-14 rotate-3 rounded-full bg-[#FF77CD] px-3.5 py-1 font-mono text-[11px] font-bold tracking-wider text-[#141413] shadow-md"
      >
        SYDNEY · AU
      </span>

      {/* Preserved Rotating Circular Scroll Badge */}
      <a
        href="#monograph"
        aria-label="Scroll to monograph"
        className="hidden md:flex absolute right-10 bottom-14 z-20 h-24 w-24 items-center justify-center rounded-full bg-[#C7D2FE] text-[#0038FF] shadow-md transition-transform hover:scale-105"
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

      {/* Centered Editorial Statement */}
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-5 text-center sm:px-8">
        <p className="font-art text-xl italic text-[#3E3D39] sm:text-2xl">
          {lang === 'zh'
            ? '交互设计 · 实时数据 · 实体原型 · VR'
            : 'Interaction systems, live data & tactile prototypes'}
        </p>

        <h2 className="mt-4 font-display text-4xl leading-[0.98] font-black tracking-tight text-[#141413] sm:text-7xl lg:text-[5rem]">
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
        </h2>

        <p className="mt-6 max-w-xl text-sm leading-relaxed text-[#3E3D39] sm:text-base">
          {lang === 'zh'
            ? '我是王梦娇（Mengjiao (Mia) Wang），悉尼大学交互设计毕业生。把复杂调研变成真实可触、温和好用的产品。'
            : "I'm Mengjiao (Mia) Wang — University of Sydney Interaction Design graduate turning research into working, calm products."}
        </p>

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
        </div>
      </div>
    </section>
  );
}
