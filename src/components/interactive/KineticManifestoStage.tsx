import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLang } from '../../lib/useLang';
import { soundEngine } from '../../lib/soundEngine';
import { SwapText } from './TactileInteractionEngine';

gsap.registerPlugin(ScrollTrigger);

const GHOST_TOOLS = [
  'FIGMA',
  'D3.JS',
  'BLENDER',
  'RHINO 3D',
  'UNITY VR',
  'FUSION 360',
  'ASTRO',
  'GSAP',
  'CARDBOARD',
  'SUS LAB',
];

const BEAT_META = [
  { code: '01 / 03', en: 'TOOLS', zh: '工具会变' },
  { code: '02 / 03', en: 'FOCUS', zh: '镜头对焦' },
  { code: '03 / 03', en: 'CRAFT', zh: '亲手勾勒' },
];

const UNDERLINE_PATH_D = 'M4 17 C 54 6, 114 23, 178 11 C 228 3, 266 15, 296 12';
const UNDERLINE_ACCENT_D = 'M14 21 C 74 13, 146 25, 214 16 C 254 11, 276 17, 290 15';

export function KineticManifestoStage() {
  const lang = useLang();
  const sectionRef = useRef<HTMLElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const gridRef = useRef<SVGSVGElement | null>(null);
  const penPathRef = useRef<SVGPathElement | null>(null);

  const [beat, setBeat] = useState(0);
  const [progress, setProgress] = useState(0);
  const [typedLen, setTypedLen] = useState(0);
  const [manualDraw, setManualDraw] = useState<number | null>(null);
  const [penTip, setPenTip] = useState({ xPct: 1.5, yPct: 68, len: 310 });

  const lastBeatRef = useRef(0);
  const lastTypedRef = useRef(0);
  const manualTweenRef = useRef<gsap.core.Tween | null>(null);

  const promptLine = lang === 'zh' ? '画线框谁都会。' : 'ANYONE CAN WIREFRAME.';

  useEffect(() => {
    const sec = sectionRef.current;
    const pin = pinRef.current;
    if (!sec || !pin) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setBeat(2);
      setProgress(1);
      setTypedLen(promptLine.length);
      return;
    }

    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      // Pure CSS sticky track (lg:h-[365svh]) + non-pinning ScrollTrigger = zero pin-spacer reflow during transitions
      const st = ScrollTrigger.create({
        trigger: sec,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.35,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          setProgress(p);
          setManualDraw(null);
          const nextBeat = p < 0.26 ? 0 : p < 0.74 ? 1 : 2;
          if (nextBeat !== lastBeatRef.current) {
            lastBeatRef.current = nextBeat;
            setBeat(nextBeat);
            soundEngine.playTick(1 + nextBeat * 0.05);
          }
          if (nextBeat === 1) {
            // Sub-phase 2A (0.26 -> 0.41): crisp typing of line 1
            const localT = gsap.utils.clamp(0, 1, (p - 0.26) / 0.15);
            const chars = Math.round(localT * promptLine.length);
            if (chars > lastTypedRef.current) {
              soundEngine.playKey();
            }
            lastTypedRef.current = chars;
            setTypedLen(chars);
          } else if (nextBeat > 1) {
            setTypedLen(promptLine.length);
          } else {
            lastTypedRef.current = 0;
            setTypedLen(0);
          }
        },
      });
      return () => st.kill();
    });

    mm.add('(max-width: 899px)', () => {
      setTypedLen(promptLine.length);
    });

    return () => {
      manualTweenRef.current?.kill();
      mm.revert();
    };
  }, [promptLine.length]);

  // Beat 3 real SVG pen stroke progress (either scroll-driven or smooth pen-draw tween when clicked)
  const scrollDraw = beat === 2 ? gsap.utils.clamp(0, 1, (progress - 0.76) / 0.18) : 0;
  const strokeDraw = manualDraw !== null ? manualDraw : scrollDraw;

  // Keep the Mia Pen nib locked to the exact Bezier path point as the stroke draws
  useEffect(() => {
    const path = penPathRef.current;
    if (beat !== 2 || !path) return;
    try {
      const total = path.getTotalLength() || 310;
      const pt = path.getPointAtLength(Math.max(0, Math.min(1, strokeDraw)) * total);
      setPenTip({
        xPct: (pt.x / 300) * 100,
        yPct: (pt.y / 28) * 100,
        len: total,
      });
    } catch {}
  }, [beat, strokeDraw, lang]);

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const svg = gridRef.current;
    if (!svg) return;
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
    const ny = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
    svg.style.transform = `translate3d(${(nx * -18).toFixed(1)}px, ${(ny * -12).toFixed(1)}px, 0)`;
  };

  const jumpToBeat = (idx: number) => {
    soundEngine.playClick();
    if (window.innerWidth < 900) {
      setBeat(idx);
      setTypedLen(promptLine.length);
      if (idx === 2) {
        manualTweenRef.current?.kill();
        const obj = { d: 0 };
        setManualDraw(0);
        manualTweenRef.current = gsap.to(obj, {
          d: 1,
          duration: 0.95,
          ease: 'power2.inOut',
          onUpdate: () => setManualDraw(obj.d),
        });
      }
      return;
    }
    const sec = sectionRef.current;
    if (!sec) return;
    const rect = sec.getBoundingClientRect();
    const secTop = rect.top + window.scrollY;
    const totalScrollDist = Math.max(1, sec.offsetHeight - window.innerHeight);
    const targets = [0.12, 0.66, 0.94];
    window.scrollTo({
      top: secTop + totalScrollDist * targets[idx],
      behavior: 'smooth',
    });
  };

  // Beat 1 ghost tool roll progress
  const rollShiftPct = gsap.utils.clamp(0, 1, progress / 0.3) * 58;
  const activeToolIdx = Math.min(GHOST_TOOLS.length - 1, Math.floor((progress / 0.3) * GHOST_TOOLS.length));

  // Beat 2 camera-lens rack-focus curve (0.40 -> 0.65 active focus pull, 0.65 -> 0.74 crisp locked dwell)
  const rawFocusT = beat === 1 ? gsap.utils.clamp(0, 1, (progress - 0.4) / 0.24) : beat > 1 ? 1 : 0;
  // Optical focus pull easing: starts heavy blur (22px), subtle lens breathe, snaps crisp at end
  const focusEase = 1 - Math.pow(1 - rawFocusT, 2.4);
  const blurPx = beat === 1 ? Math.max(0, (1 - focusEase) * 22) : 0;
  const lensScale = beat === 1 ? 1 + (1 - focusEase) * 0.055 : 1;
  const line2Opacity = beat === 1 ? 0.24 + focusEase * 0.76 : 1;
  const bracketSnapped = beat === 1 && rawFocusT > 0.78;
  const focusDistanceM = (0.45 + focusEase * 1.35).toFixed(2);

  return (
    <section
      ref={sectionRef}
      onPointerMove={onPointerMove}
      className="relative w-full border-y border-[#E4E0D8] bg-[#F7F6F2] text-[#141413] lg:h-[365svh]"
    >
      <div
        ref={pinRef}
        className="relative flex min-h-[78svh] w-full flex-col justify-between overflow-hidden bg-[#F7F6F2] px-5 py-16 sm:px-8 lg:sticky lg:top-0 lg:h-[100svh] lg:py-20"
      >
        {/* Architectural Light-Mode Perspective Grid */}
        <svg
          ref={gridRef}
          aria-hidden="true"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -inset-6 z-0 h-[calc(100%+48px)] w-[calc(100%+48px)] transition-transform duration-300 ease-out"
        >
          <g stroke="rgba(20, 20, 19, 0.065)" strokeWidth="1">
            {[-700, -440, -240, -90, 90, 240, 440, 700].map((dx, i) => (
              <line key={`top-${i}`} x1="720" y1="450" x2={720 + dx * 2.1} y2="0" />
            ))}
            {[-700, -440, -240, -90, 90, 240, 440, 700].map((dx, i) => (
              <line key={`bot-${i}`} x1="720" y1="450" x2={720 + dx * 2.1} y2="900" />
            ))}
          </g>
          <line x1="0" y1="450" x2="1440" y2="450" stroke="rgba(0, 56, 255, 0.08)" strokeWidth="1" />
          <line x1="720" y1="0" x2="720" y2="900" stroke="rgba(0, 56, 255, 0.07)" strokeWidth="1" />
          {[75, 165, 250, 325, 575, 650, 735, 825].map((y, i) => (
            <line key={`h-${i}`} x1="0" y1={y} x2="1440" y2={y} stroke="rgba(20, 20, 19, 0.05)" strokeWidth="1" />
          ))}
        </svg>

        {/* Subtle Corner Blueprint Crosshairs */}
        <span aria-hidden="true" className="pointer-events-none absolute top-6 left-6 z-10 font-mono text-xs text-[#141413]/30">+</span>
        <span aria-hidden="true" className="pointer-events-none absolute top-6 right-6 z-10 font-mono text-xs text-[#141413]/30">+</span>
        <span aria-hidden="true" className="pointer-events-none absolute bottom-6 left-6 z-10 font-mono text-xs text-[#141413]/30">+</span>
        <span aria-hidden="true" className="pointer-events-none absolute bottom-6 right-6 z-10 font-mono text-xs text-[#141413]/30">+</span>

        {/* Top Beat Indicator Bar */}
        <div className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between gap-4 pt-4">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#6E6C65]">
            // {lang === 'zh' ? '设计主张' : 'MANIFESTO'}
          </p>

          <div className="inline-flex items-center gap-1 rounded-full border border-[#E4E0D8] bg-white/85 p-1 shadow-xs backdrop-blur-sm">
            {BEAT_META.map((b, idx) => {
              const active = beat === idx;
              return (
                <button
                  key={b.code}
                  type="button"
                  onClick={() => jumpToBeat(idx)}
                  className={`rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] transition-all ${
                    active ? 'bg-[#0038FF] text-white shadow-xs' : 'text-[#6E6C65] hover:text-[#141413]'
                  }`}
                >
                  {b.code}
                </button>
              );
            })}
          </div>

          <p className="hidden font-mono text-[11px] uppercase tracking-[0.14em] tabular-nums text-[#6E6C65] sm:block">
            {beat === 0
              ? `TOOL · ${GHOST_TOOLS[activeToolIdx]}`
              : beat === 1
                ? bracketSnapped
                  ? 'AF-S LOCKED · f/1.8'
                  : `MF PULL · ${focusDistanceM}m`
                : 'SYDNEY · USYD ’26'}
          </p>
        </div>

        {/* Center Stage */}
        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center py-8 text-center">
          {/* BEAT 01 */}
          {beat === 0 && (
            <div className="relative flex w-full flex-col items-center justify-center py-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-[3.1em] -translate-y-1/2 overflow-hidden select-none font-display font-black uppercase tracking-[-0.04em]"
                style={{
                  fontSize: 'clamp(56px, 12.5vw, 200px)',
                  lineHeight: 0.92,
                  maskImage: 'linear-gradient(180deg, transparent 0%, #000 32%, #000 68%, transparent 100%)',
                  WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, #000 32%, #000 68%, transparent 100%)',
                }}
              >
                <div
                  className="flex flex-col items-center transition-transform duration-150 ease-out"
                  style={{ transform: `translate3d(0, -${rollShiftPct.toFixed(2)}%, 0)` }}
                >
                  {[...GHOST_TOOLS, ...GHOST_TOOLS.slice(0, 3)].map((tool, i) => (
                    <span
                      key={`${tool}-${i}`}
                      className="block whitespace-nowrap"
                      style={{
                        color: 'transparent',
                        WebkitTextStroke: '1.25px rgba(20, 20, 19, 0.14)',
                      }}
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <span className="mb-4 font-mono text-xs font-medium tracking-[0.2em] text-[#0038FF]">
                01 / 03
              </span>
              <h2
                className="font-display font-black uppercase text-[#141413]"
                style={{
                  fontSize: lang === 'zh' ? 'clamp(36px, 6.2vw, 96px)' : 'clamp(42px, 7.6vw, 134px)',
                  lineHeight: lang === 'zh' ? 1.1 : 0.88,
                  letterSpacing: lang === 'zh' ? '-0.02em' : '-0.04em',
                }}
              >
                {lang === 'zh' ? (
                  <>
                    工具随每个项目<br />
                    不断更迭<span className="text-[#0038FF]">。</span>
                  </>
                ) : (
                  <>
                    THE TOOLS
                    <br />
                    CHANGE
                    <br />
                    EVERY PROJECT<span className="text-[#0038FF]">.</span>
                  </>
                )}
              </h2>
              <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E6C65]">
                {lang === 'zh' ? '向下滚动 · 或点击上方编号切换' : 'SCROLL TO FOCUS · OR CLICK STEPS ABOVE'}
              </p>
            </div>
          )}

          {/* BEAT 02: Extended Camera-Lens Rack-Focus Pull (Blur 22px -> Crisp AF Lock) */}
          {beat === 1 && (
            <div className="relative flex w-full flex-col items-center justify-center py-6">
              <div className="mb-4 inline-flex items-center gap-3 font-mono text-xs font-medium tracking-[0.2em] text-[#0038FF]">
                <span>02 / 03</span>
                <span className="h-3 w-px bg-[#0038FF]/30" />
                <span className="tabular-nums text-[10px]">
                  {bracketSnapped
                    ? lang === 'zh'
                      ? '对焦锁定 · f/1.8'
                      : 'AF LOCKED · f/1.8'
                    : lang === 'zh'
                      ? `拉焦中 · 模糊 ${blurPx.toFixed(1)}px`
                      : `RACK FOCUS · ${blurPx.toFixed(1)}px`}
                </span>
              </div>

              <h2
                className="font-display font-black uppercase text-[#141413]"
                style={{
                  fontSize: lang === 'zh' ? 'clamp(32px, 5.6vw, 86px)' : 'clamp(36px, 6.8vw, 118px)',
                  lineHeight: lang === 'zh' ? 1.15 : 0.92,
                  letterSpacing: lang === 'zh' ? '-0.02em' : '-0.038em',
                }}
              >
                <span className="inline-flex flex-wrap items-center justify-center gap-x-3">
                  <span className="font-mono text-[#0038FF]">&gt;</span>
                  <span>
                    {promptLine.slice(0, Math.max(1, typedLen))}
                    {typedLen < promptLine.length && (
                      <span className="ml-0.5 inline-block h-[0.82em] w-[0.07em] translate-y-[0.06em] bg-[#0038FF] animate-pulse" />
                    )}
                  </span>
                  {typedLen >= promptLine.length && (
                    <span className="inline-flex h-[0.68em] items-center rounded-md border border-[#0038FF] bg-[#0038FF] px-2 font-mono text-[0.34em] font-bold text-white shadow-sm">
                      ↵
                    </span>
                  )}
                </span>

                {/* Camera Lens Defocus -> Optical Rack-Focus Lock */}
                <span
                  className="mt-4 block will-change-[filter,transform,opacity]"
                  style={{
                    filter: `blur(${blurPx.toFixed(2)}px)`,
                    transform: `scale(${lensScale.toFixed(4)})`,
                    opacity: line2Opacity,
                  }}
                >
                  {lang === 'zh' ? (
                    <>
                      少有人在{' '}
                      <span className="relative mx-1 inline-block px-3.5 py-0.5 text-[#0038FF]">
                        真实世界
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -inset-1.5 transition-all duration-300 ease-out"
                          style={{
                            transform: `scale(${bracketSnapped ? 1 : 1.42})`,
                            opacity: bracketSnapped ? 1 : 0.25,
                          }}
                        >
                          <i className="absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-[#0038FF]" />
                          <i className="absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2 border-[#0038FF]" />
                          <i className="absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-[#0038FF]" />
                          <i className="absolute right-0 bottom-0 h-4 w-4 border-r-2 border-b-2 border-[#0038FF]" />
                        </span>
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -right-4 -bottom-6 flex items-center gap-1 transition-all duration-300"
                          style={{ opacity: bracketSnapped ? 1 : 0, transform: bracketSnapped ? 'scale(1)' : 'scale(0.8)' }}
                        >
                          <svg viewBox="0 0 18 18" className="h-4 w-4 text-[#0038FF] drop-shadow-xs">
                            <path d="M2 1.5L15 8.5L9.2 10L7 15.5L2 1.5Z" fill="currentColor" stroke="#FFFFFF" strokeWidth="1.4" />
                          </svg>
                          <span className="rounded bg-[#0038FF] px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-normal text-white shadow-xs">
                            Mia
                          </span>
                        </span>
                      </span>{' '}
                      里验证。
                    </>
                  ) : (
                    <>
                      FEW TEST IN THE{' '}
                      <span className="relative mx-1.5 inline-block px-3.5 py-0.5 text-[#0038FF]">
                        REAL WORLD
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -inset-1.5 transition-all duration-300 ease-out"
                          style={{
                            transform: `scale(${bracketSnapped ? 1 : 1.42})`,
                            opacity: bracketSnapped ? 1 : 0.25,
                          }}
                        >
                          <i className="absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-[#0038FF] sm:h-6 sm:w-6" />
                          <i className="absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2 border-[#0038FF] sm:h-6 sm:w-6" />
                          <i className="absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-[#0038FF] sm:h-6 sm:w-6" />
                          <i className="absolute right-0 bottom-0 h-4 w-4 border-r-2 border-b-2 border-[#0038FF] sm:h-6 sm:w-6" />
                        </span>
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute right-2 -bottom-6 flex items-center gap-1 transition-all duration-300"
                          style={{ opacity: bracketSnapped ? 1 : 0, transform: bracketSnapped ? 'scale(1)' : 'scale(0.8)' }}
                        >
                          <svg viewBox="0 0 18 18" className="h-4 w-4 text-[#0038FF] drop-shadow-xs">
                            <path d="M2 1.5L15 8.5L9.2 10L7 15.5L2 1.5Z" fill="currentColor" stroke="#FFFFFF" strokeWidth="1.4" />
                          </svg>
                          <span className="rounded bg-[#0038FF] px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-normal text-white shadow-xs">
                            Mia
                          </span>
                        </span>
                      </span>
                      .
                    </>
                  )}
                </span>
              </h2>
            </div>
          )}

          {/* BEAT 03: True Pen-Drawn Stroke (stroke-dashoffset + moving Mia Pen Nib along Bezier) */}
          {beat === 2 && (
            <div className="relative flex w-full max-w-4xl flex-col items-center justify-center rounded-3xl border border-[#E4E0D8] bg-white/88 px-6 py-10 shadow-[0_24px_64px_-32px_rgba(20,20,19,0.16)] backdrop-blur-sm sm:px-12 sm:py-14">
              <span className="mb-3 font-mono text-xs font-medium tracking-[0.2em] text-[#0038FF]">
                03 / 03 · USYD INTERACTION DESIGN
              </span>
              <h2
                className="font-display font-black uppercase text-[#141413]"
                style={{
                  fontSize: lang === 'zh' ? 'clamp(34px, 5.4vw, 76px)' : 'clamp(36px, 5.8vw, 90px)',
                  lineHeight: lang === 'zh' ? 1.12 : 0.92,
                  letterSpacing: lang === 'zh' ? '-0.02em' : '-0.04em',
                }}
              >
                {lang === 'zh' ? (
                  <>
                    把复杂调研做成
                    <br />
                    <span className="whitespace-nowrap">
                      <span className="relative inline-block text-[#0038FF]">
                        温和好用的作品
                        <span className="pointer-events-none absolute -bottom-4 left-0 h-6 w-full">
                          <svg viewBox="0 0 300 28" preserveAspectRatio="none" aria-hidden="true" className="h-full w-full overflow-visible">
                            <path
                              d={UNDERLINE_ACCENT_D}
                              fill="none"
                              stroke="#FF7A2F"
                              strokeWidth="3.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              opacity="0.52"
                              strokeDasharray={penTip.len}
                              strokeDashoffset={penTip.len * (1 - strokeDraw)}
                            />
                            <path
                              ref={penPathRef}
                              d={UNDERLINE_PATH_D}
                              fill="none"
                              stroke="#FF5A00"
                              strokeWidth="8.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeDasharray={penTip.len}
                              strokeDashoffset={penTip.len * (1 - strokeDraw)}
                            />
                          </svg>
                          {/* Animated Mia Pen Nib Physically Drawing the Curve */}
                          <span
                            aria-hidden="true"
                            className="absolute flex items-start gap-1 transition-opacity duration-200"
                            style={{
                              left: `${penTip.xPct.toFixed(2)}%`,
                              top: `${penTip.yPct.toFixed(2)}%`,
                              transform: 'translate(-2px, -2px)',
                              opacity: strokeDraw > 0.01 && strokeDraw < 0.995 ? 1 : 0,
                            }}
                          >
                            <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#FF5A00] drop-shadow-sm">
                              <path
                                d="M3 21l3.6-1.2L19.5 6.9a1.8 1.8 0 0 0 0-2.5l-.9-.9a1.8 1.8 0 0 0-2.5 0L3.2 16.4 3 21z"
                                fill="#FF5A00"
                                stroke="#FFFFFF"
                                strokeWidth="1.6"
                                strokeLinejoin="round"
                              />
                            </svg>
                            <span className="mt-3 rounded bg-[#FF5A00] px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-normal text-white shadow-xs">
                              Mia
                            </span>
                          </span>
                        </span>
                      </span>
                      。
                    </span>
                  </>
                ) : (
                  <>
                    RESEARCH TURNED
                    <br />
                    <span className="whitespace-nowrap">
                      <span className="relative inline-block text-[#0038FF]">
                        CALM &amp; WORKING
                        <span className="pointer-events-none absolute -bottom-4 left-0 h-6 w-full">
                          <svg viewBox="0 0 300 28" preserveAspectRatio="none" aria-hidden="true" className="h-full w-full overflow-visible">
                            <path
                              d={UNDERLINE_ACCENT_D}
                              fill="none"
                              stroke="#FF7A2F"
                              strokeWidth="3.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              opacity="0.52"
                              strokeDasharray={penTip.len}
                              strokeDashoffset={penTip.len * (1 - strokeDraw)}
                            />
                            <path
                              ref={penPathRef}
                              d={UNDERLINE_PATH_D}
                              fill="none"
                              stroke="#FF5A00"
                              strokeWidth="8.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeDasharray={penTip.len}
                              strokeDashoffset={penTip.len * (1 - strokeDraw)}
                            />
                          </svg>
                          {/* Animated Mia Pen Nib Physically Drawing the Curve */}
                          <span
                            aria-hidden="true"
                            className="absolute flex items-start gap-1 transition-opacity duration-200"
                            style={{
                              left: `${penTip.xPct.toFixed(2)}%`,
                              top: `${penTip.yPct.toFixed(2)}%`,
                              transform: 'translate(-2px, -2px)',
                              opacity: strokeDraw > 0.01 && strokeDraw < 0.995 ? 1 : 0,
                            }}
                          >
                            <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#FF5A00] drop-shadow-sm">
                              <path
                                d="M3 21l3.6-1.2L19.5 6.9a1.8 1.8 0 0 0 0-2.5l-.9-.9a1.8 1.8 0 0 0-2.5 0L3.2 16.4 3 21z"
                                fill="#FF5A00"
                                stroke="#FFFFFF"
                                strokeWidth="1.6"
                                strokeLinejoin="round"
                              />
                            </svg>
                            <span className="mt-3 rounded bg-[#FF5A00] px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-normal text-white shadow-xs">
                              Mia
                            </span>
                          </span>
                        </span>
                      </span>
                      .
                    </span>
                  </>
                )}
              </h2>
              <p className="mt-7 max-w-xl text-sm leading-relaxed text-[#52504A] sm:text-base">
                {lang === 'zh'
                  ? '嗨，我是王梦娇（Mia），毕业于悉尼大学交互设计专业。平时既做 App 和网页界面，也喜欢进工坊做实体模型和交互原型，我不太想只把设计停留在图纸上。'
                  : "Hi, I'm Mia Wang — an Interaction Design graduate from the University of Sydney. I design apps and web interfaces, and love building physical models and interactive prototypes rather than leaving ideas on paper."}
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="#monograph"
                  data-sweep
                  data-magnetic="0.22"
                  className="mia-btn-sweep mia-swap-host inline-flex items-center gap-2.5 rounded-full border border-[#141413] bg-[#141413] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white"
                  style={{ ['--sweep-bg' as string]: '#0038FF', ['--sweep-fg' as string]: '#FFFFFF' }}
                >
                  <SwapText text={lang === 'zh' ? '翻阅 8 个精选项目' : 'EXPLORE 8 WORKS'} />
                  <span aria-hidden="true">↓</span>
                </a>
                <a
                  href="/projects"
                  data-sweep
                  className="mia-btn-sweep mia-swap-host inline-flex items-center gap-2 rounded-full border border-[#141413]/25 bg-white px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#141413]"
                  style={{ ['--sweep-bg' as string]: '#0038FF', ['--sweep-fg' as string]: '#FFFFFF' }}
                >
                  <SwapText text={lang === 'zh' ? '全部项目目录' : 'PROJECT INDEX'} />
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Blueprint Telemetry Hairline */}
        <div className="relative z-20 mx-auto w-full max-w-6xl">
          <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6C65]">
            <span>
              {BEAT_META[beat].code} — {lang === 'zh' ? BEAT_META[beat].zh : BEAT_META[beat].en}
            </span>
            <span>SYD 33.89S 151.19E</span>
          </div>
          <div className="h-[1.5px] w-full overflow-hidden bg-[#E4E0D8]">
            <div
              className="h-full origin-left bg-[#0038FF] transition-transform duration-100"
              style={{ transform: `scaleX(${Math.max(0.08, progress)})` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
