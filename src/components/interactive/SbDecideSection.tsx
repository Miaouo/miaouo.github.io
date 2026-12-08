import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLang } from '../../lib/useLang';

gsap.registerPlugin(ScrollTrigger);

const DECISIONS = [
  { key: 'size', en: 'Size', zh: '字号', sayEn: 'Bigger. Much bigger.', sayZh: '再大一点，更有存在感' },
  { key: 'weight', en: 'Weight', zh: '字重', sayEn: 'More weight', sayZh: '加重字重，稳住视觉' },
  { key: 'spacing', en: 'Spacing', zh: '间距', sayEn: 'Tighter tracking breathes better', sayZh: '收紧字距行高，版面更利落' },
  { key: 'colour', en: 'Color', zh: '色彩', sayEn: 'One cobalt accent is enough', sayZh: '一抹钴蓝强调就够了' },
  { key: 'detail', en: 'Detail', zh: '细节', sayEn: 'Feels right. Ship it ✓', sayZh: '细节到位，可以上线 ✓' },
];

export function SbDecideSection() {
  const lang = useLang();
  const langRef = useRef(lang);
  langRef.current = lang;

  const sectionRef = useRef<HTMLElement | null>(null);
  const boardRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLHeadingElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const dimsRef = useRef<HTMLSpanElement | null>(null);
  const numRef = useRef<HTMLElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const boardSizeRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const board = boardRef.current;
    const text = textRef.current;
    const frame = frameRef.current;
    const dims = dimsRef.current;
    const numEl = numRef.current;
    const labelEl = labelRef.current;
    const boardSizeEl = boardSizeRef.current;
    if (!section || !board || !text || !frame || !dims || !numEl || !labelEl || !boardSizeEl) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fields = new Map<string, HTMLElement>(
      Array.from(section.querySelectorAll<HTMLElement>('[data-field]')).map((el) => [el.dataset.field || '', el])
    );
    const valOf = (key: string) => fields.get(key)?.querySelector('b') || null;

    const deviceLabel = () => {
      const w = window.innerWidth;
      return w < 640 ? 'Mobile · 390' : w < 1100 ? 'Tablet · 834' : 'Desktop · 1440';
    };

    const computeTargetFs = () => {
      const br = board.getBoundingClientRect();
      const pad = parseFloat(getComputedStyle(board).paddingLeft) * 2;
      const availW = Math.max(220, br.width - pad);
      const isZh = langRef.current === 'zh';
      return Math.min(availW * (isZh ? 0.085 : 0.092), br.height * 0.145, isZh ? 76 : 92);
    };

    const startState = { fs: 16, wght: 400, ls: 0, lh: 1.5, board: '#FFFFFF', key: '#121212' };
    let endState = { fs: computeTargetFs(), wght: 790, ls: -0.045, lh: 0.96, board: '#F3F0E7', key: '#3A1FFF' };

    const ease = gsap.parseEase('power2.inOut');
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const lerpCol = (a: string, b: string, t: number) => gsap.utils.interpolate(a, b, t);

    const applyProgress = (progress: number) => {
      const steps = DECISIONS.map((_, idx) => ease(gsap.utils.clamp(0, 1, progress * 5 - idx)));
      const fs = lerp(startState.fs, endState.fs, steps[0]);
      const wght = lerp(startState.wght, endState.wght, steps[1]);
      const ls = lerp(startState.ls, endState.ls, steps[2]);
      const lh = lerp(lerp(startState.lh, 1.12, steps[0]), endState.lh, steps[2]);
      const boardBg = lerpCol(startState.board, endState.board, steps[3]);
      const keyCol = lerpCol(startState.key, endState.key, steps[3]);
      const draw = steps[4];

      text.style.setProperty('--fs', fs.toFixed(2));
      text.style.setProperty('--wght', wght.toFixed(0));
      text.style.setProperty('--opsz', Math.min(96, Math.max(12, fs * 0.78)).toFixed(0));
      text.style.setProperty('--ls', ls.toFixed(4));
      text.style.setProperty('--lh', lh.toFixed(3));
      text.style.setProperty('--draw', draw.toFixed(3));
      board.style.backgroundColor = boardBg;
      section.style.setProperty('--decide-key', keyCol);

      const fsB = valOf('size');
      if (fsB) fsB.textContent = `${Math.round(fs)} px`;
      const wB = valOf('weight');
      if (wB) wB.textContent = `${Math.round(wght / 10) * 10}`;
      const lsB = valOf('spacing');
      if (lsB) lsB.textContent = `${(ls * 100).toFixed(1)}%`;
      const lhB = valOf('spacing-2');
      if (lhB) lhB.textContent = `${Math.round(lh * 100)}%`;
      const colB = valOf('colour');
      if (colB) {
        const rgb = gsap.utils.splitColor(keyCol) as number[];
        const hex = `#${rgb
          .slice(0, 3)
          .map((c) => Math.round(c).toString(16).padStart(2, '0'))
          .join('')
          .toUpperCase()}`;
        colB.textContent = hex;
      }
      const detB = valOf('detail');
      if (detB) detB.textContent = draw > 0.02 ? `${Math.round(draw * 100)}%` : langRef.current === 'zh' ? '关' : 'Off';

      const br = board.getBoundingClientRect();
      const tr = text.getBoundingClientRect();
      frame.style.transform = `translate3d(${(tr.left - br.left - 8).toFixed(1)}px, ${(tr.top - br.top - 8).toFixed(1)}px, 0)`;
      frame.style.width = `${(tr.width + 16).toFixed(1)}px`;
      frame.style.height = `${(tr.height + 16).toFixed(1)}px`;
      dims.textContent = `${Math.round(tr.width)} × ${Math.round(tr.height)}`;
    };

    let activeStep = -1;
    const setStep = (idx: number) => {
      if (idx === activeStep) return;
      activeStep = idx;
      const isZh = langRef.current === 'zh';
      numEl.textContent = idx < 0 ? '00' : String(idx + 1).padStart(2, '0');
      labelEl.textContent = idx < 0 ? (isZh ? '初稿' : 'Draft') : isZh ? DECISIONS[idx].zh : DECISIONS[idx].en;

      fields.forEach((el, k) => {
        el.classList.toggle('is-active', idx >= 0 && k.startsWith(DECISIONS[idx].key));
      });

      const ghosts = window.__miaGhosts;
      if (!ghosts) return;
      if (idx < 0) {
        ghosts.idle(1);
        return;
      }
      const d = DECISIONS[idx];
      ghosts.follow(1, fields.get(d.key) || null, 0.2, 0.5);
      ghosts.say(1, isZh ? d.sayZh : d.sayEn, 2100);
      if (idx === DECISIONS.length - 1) {
        ghosts.follow(0, text, 0.72, 0.78);
        gsap.delayedCall(0.7, () => ghosts.say(0, isZh ? '我也来验收 👀' : 'Ready to build 👀', 2200));
      }
    };

    boardSizeEl.textContent = deviceLabel();
    if (reduced) {
      applyProgress(1);
      setStep(4);
      return;
    }

    applyProgress(0);
    // Pure CSS sticky track (lg:h-[360svh]) + non-pinning ScrollTrigger = ZERO pin-spacer DOM reflow!
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.25,
        invalidateOnRefresh: true,
        onRefresh: (self) => {
          endState = { ...endState, fs: computeTargetFs() };
          boardSizeEl.textContent = deviceLabel();
          applyProgress(self.progress);
        },
        onUpdate: (self) => {
          applyProgress(self.progress);
          setStep(self.progress < 0.02 ? -1 : Math.min(DECISIONS.length - 1, Math.floor(self.progress * 5)));
        },
        onLeave: () => {
          window.__miaGhosts?.idle(0);
          window.__miaGhosts?.idle(1);
        },
        onLeaveBack: () => {
          setStep(-1);
          window.__miaGhosts?.idle(0);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="decide"
      style={{
        ['--decide-key' as string]: '#121212',
        backgroundColor: '#1C1C1C',
        backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.11) 1px, transparent 1.2px)',
        backgroundSize: '22px 22px',
      }}
      className="relative border-y border-white/10 text-[#E9E6DC] lg:h-[360svh]"
    >
      <div className="w-full lg:sticky lg:top-0 lg:h-[100svh]">
        <div className="mx-auto grid min-h-[92svh] max-w-6xl grid-rows-[auto_1fr] gap-4 px-5 pt-20 pb-8 sm:px-8 sm:pt-24 sm:pb-8 lg:h-full">
          <header className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#A8A49B]">
              <span className="text-[#6F7BFF]">// </span>
              {lang === 'zh' ? '我如何思考设计' : 'HOW I THINK'}
            </p>
            <p className="font-mono text-xs text-[#A8A49B]" aria-hidden="true">
              {lang === 'zh' ? '决策' : 'Decision'}{' '}
              <b ref={numRef} className="font-bold text-white">
                00
              </b>
              /05{' '}
              <span
                ref={labelRef}
                className="ml-2 inline-block rounded-full bg-[#3A1FFF] px-2.5 py-0.5 text-[11px] font-semibold text-white"
              >
                {lang === 'zh' ? '初稿' : 'Draft'}
              </span>
            </p>
          </header>

          <div className="grid min-h-0 grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_272px]">
            {/* Crisp White Figma Artboard on Dark Dotted Workbench */}
            <div
              ref={boardRef}
              className="relative mt-5 flex min-h-[360px] items-center rounded-2xl border border-white/12 bg-white p-6 shadow-[0_32px_90px_-24px_rgba(0,0,0,0.65)] sm:p-12 lg:min-h-0"
            >
              <p className="absolute -top-6 left-0 flex items-center gap-1.5 font-mono text-[11px] text-[#A8A49B]">
                <svg viewBox="0 0 12 12" className="h-3 w-3 fill-none stroke-[#6F7BFF] stroke-[1.3]">
                  <path d="M3.5 1v10M8.5 1v10M1 3.5h10M1 8.5h10" />
                </svg>
                <span className="font-semibold text-[#E9E6DC]">Manifesto</span>
                <span ref={boardSizeRef} className="text-[#8E8A82]">
                  Desktop · 1440
                </span>
              </p>

              {/* Live Electric Cobalt Selection Frame */}
              <div
                ref={frameRef}
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 z-10 border-[1.5px] border-[#3A1FFF]"
              >
                <i className="absolute -top-1 -left-1 h-2.5 w-2.5 border-[1.5px] border-[#3A1FFF] bg-white" />
                <i className="absolute -top-1 -right-1 h-2.5 w-2.5 border-[1.5px] border-[#3A1FFF] bg-white" />
                <i className="absolute -bottom-1 -left-1 h-2.5 w-2.5 border-[1.5px] border-[#3A1FFF] bg-white" />
                <i className="absolute -right-1 -bottom-1 h-2.5 w-2.5 border-[1.5px] border-[#3A1FFF] bg-white" />
                <span
                  ref={dimsRef}
                  className="absolute top-[calc(100%+7px)] left-1/2 -translate-x-1/2 rounded bg-[#3A1FFF] px-1.5 py-0.5 font-mono text-[10px] font-semibold whitespace-nowrap text-white"
                >
                  480 × 32
                </span>
              </div>

              <h2
                ref={textRef}
                className="relative m-0 w-fit max-w-full font-display text-[#121212]"
                style={{
                  fontSize: 'calc(var(--fs, 16) * 1px)',
                  fontWeight: 'var(--wght, 400)' as unknown as number,
                  fontVariationSettings: '"opsz" var(--opsz, 14)',
                  letterSpacing: 'calc(var(--ls, 0) * 1em)',
                  lineHeight: 'var(--lh, 1.5)',
                }}
              >
                {lang === 'zh' ? (
                  <>
                    好用的产品由一千个微小决定组成，我把每一个都
                    <span className="relative inline-block whitespace-nowrap" style={{ color: 'var(--decide-key)' }}>
                      <svg
                        viewBox="0 0 300 24"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-1.5 left-0 h-3 w-full overflow-visible"
                        style={{ clipPath: 'inset(-50% calc((1 - var(--draw, 0)) * 100%) -50% 0)' }}
                      >
                        <path
                          d="M4 16 C 60 6, 120 22, 180 12 S 270 8, 296 14"
                          fill="none"
                          stroke="#FF5B2E"
                          strokeWidth="5"
                          strokeLinecap="round"
                          style={{ vectorEffect: 'non-scaling-stroke' }}
                        />
                      </svg>
                      亲手打磨
                    </span>
                    。
                  </>
                ) : (
                  <>
                    A calm product is a thousand small decisions. I craft each one{' '}
                    <span className="relative inline-block whitespace-nowrap" style={{ color: 'var(--decide-key)' }}>
                      <svg
                        viewBox="0 0 300 24"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-1.5 left-0 h-3 w-full overflow-visible"
                        style={{ clipPath: 'inset(-50% calc((1 - var(--draw, 0)) * 100%) -50% 0)' }}
                      >
                        <path
                          d="M4 16 C 60 6, 120 22, 180 12 S 270 8, 296 14"
                          fill="none"
                          stroke="#FF5B2E"
                          strokeWidth="5"
                          strokeLinecap="round"
                          style={{ vectorEffect: 'non-scaling-stroke' }}
                        />
                      </svg>
                      by hand
                    </span>
                    .
                  </>
                )}
              </h2>
            </div>

            {/* Authentic Dark Figma Properties Inspector Panel */}
            <aside
              aria-hidden="true"
              className="mt-0 self-start rounded-2xl border border-white/10 bg-[#252525]/95 p-2 font-mono text-xs shadow-[0_24px_50px_-20px_rgba(0,0,0,0.65)] lg:mt-5"
            >
              <p className="hidden border-b border-white/10 px-3 py-2.5 text-[#F3F0E7] lg:block">
                <b className="mr-2 text-[#6F7BFF]">T</b> Manifesto
              </p>
              <p className="hidden px-3 pt-3 pb-1 text-[10px] uppercase tracking-wider text-[#8E8A82] lg:block">
                {lang === 'zh' ? '排版' : 'Typography'}
              </p>
              <div className="grid grid-cols-2 gap-1 lg:block lg:space-y-0.5">
                <div className="hidden items-center justify-between rounded-lg px-3 py-1.5 text-[#B4B0A8] lg:flex">
                  <span>{lang === 'zh' ? '字体' : 'Font'}</span>
                  <b className="font-semibold text-white">Bricolage</b>
                </div>
                <div
                  data-field="size"
                  className="flex items-center justify-between rounded-lg border border-transparent px-2.5 py-1.5 text-[#B4B0A8] transition-colors [&.is-active]:border-[#6F7BFF] [&.is-active]:bg-[#3A1FFF]/25 [&.is-active]:text-white"
                >
                  <span>{lang === 'zh' ? '字号' : 'Size'}</span>
                  <b className="font-semibold tabular-nums text-white">16 px</b>
                </div>
                <div
                  data-field="weight"
                  className="flex items-center justify-between rounded-lg border border-transparent px-2.5 py-1.5 text-[#B4B0A8] transition-colors [&.is-active]:border-[#6F7BFF] [&.is-active]:bg-[#3A1FFF]/25 [&.is-active]:text-white"
                >
                  <span>{lang === 'zh' ? '字重' : 'Weight'}</span>
                  <b className="font-semibold tabular-nums text-white">400</b>
                </div>
                <div
                  data-field="spacing"
                  className="flex items-center justify-between rounded-lg border border-transparent px-2.5 py-1.5 text-[#B4B0A8] transition-colors [&.is-active]:border-[#6F7BFF] [&.is-active]:bg-[#3A1FFF]/25 [&.is-active]:text-white"
                >
                  <span>{lang === 'zh' ? '字距' : 'Tracking'}</span>
                  <b className="font-semibold tabular-nums text-white">0.0%</b>
                </div>
                <div
                  data-field="spacing-2"
                  className="flex items-center justify-between rounded-lg border border-transparent px-2.5 py-1.5 text-[#B4B0A8] transition-colors [&.is-active]:border-[#6F7BFF] [&.is-active]:bg-[#3A1FFF]/25 [&.is-active]:text-white"
                >
                  <span>{lang === 'zh' ? '行高' : 'Leading'}</span>
                  <b className="font-semibold tabular-nums text-white">150%</b>
                </div>

                <p className="hidden px-3 pt-3 pb-1 text-[10px] uppercase tracking-wider text-[#8E8A82] lg:block">
                  {lang === 'zh' ? '颜色' : 'Color'}
                </p>
                <div
                  data-field="colour"
                  className="flex items-center justify-between rounded-lg border border-transparent px-2.5 py-1.5 text-[#B4B0A8] transition-colors [&.is-active]:border-[#6F7BFF] [&.is-active]:bg-[#3A1FFF]/25 [&.is-active]:text-white"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <i
                      className="h-3 w-3 rounded-[3px] border border-white/25"
                      style={{ backgroundColor: 'var(--decide-key)' }}
                    />
                    {lang === 'zh' ? '强调' : 'Accent'}
                  </span>
                  <b className="font-semibold tabular-nums text-white">#121212</b>
                </div>

                <p className="hidden px-3 pt-3 pb-1 text-[10px] uppercase tracking-wider text-[#8E8A82] lg:block">
                  {lang === 'zh' ? '细节' : 'Detail'}
                </p>
                <div
                  data-field="detail"
                  className="flex items-center justify-between rounded-lg border border-transparent px-2.5 py-1.5 text-[#B4B0A8] transition-colors [&.is-active]:border-[#6F7BFF] [&.is-active]:bg-[#3A1FFF]/25 [&.is-active]:text-white"
                >
                  <span>{lang === 'zh' ? '下划线' : 'Underline'}</span>
                  <b className="font-semibold tabular-nums text-white">{lang === 'zh' ? '关' : 'Off'}</b>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
