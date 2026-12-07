import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLang } from '../../lib/useLang';
import { ScrollRibbon } from './ScrollRibbon';

gsap.registerPlugin(ScrollTrigger);

// ============================================================================
// 1. Manifesto: Word-by-word scroll illumination (opacity 0.14 -> 1)
// ============================================================================
const MANIFESTO_EN =
  'I am *Mengjiao (Mia) Wang*, an Interaction Design graduate in Sydney. What I build should feel *calm*, grounded in *real people*, and crafted down to the last *tactile detail*.';
const MANIFESTO_ZH = [
  { text: '我是 ', key: false },
  { text: '王梦娇 · Mengjiao (Mia) Wang', key: true },
  { text: '，悉尼大学交互设计毕业生。相比制造焦虑的界面，我更想做出真正源于 ', key: false },
  { text: '真实的人', key: true },
  { text: '、兼顾 ', key: false },
  { text: '实体造物与代码细节', key: true },
  { text: '、让人 ', key: false },
  { text: '安心好用', key: true },
  { text: ' 的交互体验。', key: false },
];

export function AboutManifestoReveal() {
  const lang = useLang();
  const textRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>('[data-m-word]'));
    if (!words.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      words.forEach((w) => {
        w.style.opacity = '1';
        w.classList.add('is-read');
      });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(words, { opacity: 0.14 });
      gsap.fromTo(
        words,
        { opacity: 0.14 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.12,
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            end: 'bottom 45%',
            scrub: 0.6,
          },
          onUpdate() {
            for (const w of words) {
              w.classList.toggle('is-read', Number(gsap.getProperty(w, 'opacity')) > 0.88);
            }
          },
        }
      );
    }, textRef);

    return () => ctx.revert();
  }, [lang]);

  const enTokens = MANIFESTO_EN.split(/(\*[^*]+\*)/g).flatMap((chunk, cIdx) => {
    const isKey = chunk.startsWith('*') && chunk.endsWith('*');
    const clean = isKey ? chunk.slice(1, -1) : chunk;
    return clean
      .split(/\s+/)
      .filter(Boolean)
      .map((word, wIdx) => ({ id: `${cIdx}-${wIdx}`, text: word, key: isKey }));
  });

  return (
    <section className="relative mt-16 overflow-hidden border-t border-[#E4E0D8] py-16 sm:py-24">
      <p className="mb-6 font-mono text-xs uppercase tracking-[0.18em] text-[#6E6C65]">
        <span className="text-[#0038FF]">// </span>
        {lang === 'zh' ? '关于我的设计观' : 'HOW I SEE DESIGN'}
      </p>
      <p
        ref={textRef}
        className="ml-auto max-w-[22em] font-display text-3xl leading-[1.2] font-light tracking-[-0.025em] text-[#141413] sm:text-5xl lg:text-[3.6rem]"
      >
        {lang === 'zh'
          ? MANIFESTO_ZH.map((seg, i) => (
              <span
                key={i}
                data-m-word
                className={`transition-colors duration-300 ${
                  seg.key ? 'font-bold [&.is-read]:text-[#0038FF]' : ''
                }`}
              >
                {seg.text}
              </span>
            ))
          : enTokens.map((t) => (
              <React.Fragment key={t.id}>
                <span
                  data-m-word
                  className={`inline-block transition-colors duration-300 ${
                    t.key ? 'font-bold [&.is-read]:text-[#0038FF]' : ''
                  }`}
                >
                  {t.text}
                </span>{' '}
              </React.Fragment>
            ))}
      </p>
    </section>
  );
}

// ============================================================================
// 2. Values: Draggable & Flingable 5-Card Principle Deck (Zero Dark Slabs)
// ============================================================================
const VALUES_CARDS = [
  {
    tone: 'bg-[#0038FF] text-white',
    titleEn: 'Listen first.',
    titleZh: '先听真实的人。',
    textEn: 'Before drawing a single pixel, run contextual inquiry, Think-Aloud sessions, and co-design workshops.',
    textZh: '在画第一根线之前，先做田野访谈、出声思考实测与参与式共创。',
  },
  {
    tone: 'bg-[#FF5A00] text-[#141413]',
    titleEn: 'Calm over noise.',
    titleZh: '克制胜过焦虑。',
    textEn: 'Plain-language privacy, gentle pacing, and WCAG AAA clarity — software should never exhaust people.',
    textZh: '用大白话讲清隐私、温和节奏与 WCAG AAA 对比度，让软件不消耗人。',
  },
  {
    tone: 'bg-white text-[#141413] border-2 border-[#141413]',
    titleEn: 'Right craft, any medium.',
    titleZh: '顺手的媒介都上场。',
    textEn: 'Figma systems, D3.js telemetry, Blender / Rhino CAD, DMaF sheet-metal, or Unity VR — whatever fits the problem.',
    textZh: 'Figma、D3.js 数据可视化、Blender/Rhino、金工木作或 Unity VR，按需组合。',
  },
  {
    tone: 'bg-[#FFB400] text-[#141413]',
    titleEn: 'Test with real hands.',
    titleZh: '拿实物去碰真实反馈。',
    textEn: 'Full-scale cardboard transit kits and campus pop-up walls reveal friction no screen mockup catches.',
    textZh: '等比纸板站台与校园快闪投票墙，能暴露屏幕原型永远测不出的问题。',
  },
  {
    tone: 'bg-[#EFECE6] text-[#141413] border-2 border-[#0038FF]',
    titleEn: 'Details are design.',
    titleZh: '细节本身就是设计。',
    textEn: 'The spacing, the motion curve, the one pixel — that is where people feel someone truly cared.',
    textZh: '字距、缓动曲线和那一个像素，正是人们感受到“有人认真做过”的地方。',
  },
];

export function AboutValuesDeck() {
  const lang = useLang();
  const secRef = useRef<HTMLElement | null>(null);
  const deckRef = useRef<HTMLDivElement | null>(null);
  const nextBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const deck = deckRef.current;
    const nextBtn = nextBtnRef.current;
    if (!deck || !nextBtn) return;

    const cards = Array.from(deck.querySelectorAll<HTMLElement>('[data-value-card]'));
    if (!cards.length) return;
    let order = [...cards];
    let busy = false;

    const layout = (animate: boolean) => {
      order.forEach((card, idx) => {
        const vars = {
          x: 0,
          y: idx * 14,
          rotation: idx === 0 ? 0 : (idx % 2 ? 1 : -1) * (2.2 + idx * 1.1),
          scale: 1 - idx * 0.04,
          zIndex: order.length - idx,
          opacity: idx < 4 ? 1 : 0,
        };
        if (animate) gsap.to(card, { ...vars, duration: 0.58, ease: 'expo.out' });
        else gsap.set(card, vars);
        card.classList.toggle('cursor-grab', idx === 0);
        card.setAttribute('aria-hidden', String(idx !== 0));
      });
    };

    layout(false);

    const fling = (dir: number, startX = 0, startRot = 0) => {
      if (busy) return;
      busy = true;
      const top = order.shift();
      if (!top) {
        busy = false;
        return;
      }
      gsap.fromTo(
        top,
        { x: startX, rotation: startRot },
        {
          x: dir * Math.min(window.innerWidth * 0.85, 720),
          y: '-=100',
          rotation: dir * 36,
          opacity: 0,
          duration: 0.5,
          ease: 'power2.in',
          onComplete: () => {
            order.push(top);
            layout(true);
            busy = false;
          },
        }
      );
      layout(true);
    };

    const onNext = () => fling(1);
    nextBtn.addEventListener('click', onNext);

    let drag: { x: number; card: HTMLElement } | null = null;
    const onDown = (e: PointerEvent) => {
      const top = order[0];
      if (!top || busy || !(e.target instanceof Node) || !top.contains(e.target)) return;
      deck.setPointerCapture(e.pointerId);
      drag = { x: e.clientX, card: top };
      top.classList.add('cursor-grabbing');
    };
    const onMove = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      gsap.set(drag.card, { x: dx, rotation: dx * 0.06 });
    };
    const onUp = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      const card = drag.card;
      card.classList.remove('cursor-grabbing');
      drag = null;
      if (Math.abs(dx) > 110 || (Math.abs(dx) > 30 && Math.abs(e.movementX) > 7)) {
        fling(Math.sign(dx) || 1, dx, dx * 0.06);
      } else {
        gsap.to(card, { x: 0, rotation: 0, duration: 0.78, ease: 'elastic.out(1, 0.5)' });
      }
    };

    deck.addEventListener('pointerdown', onDown);
    deck.addEventListener('pointermove', onMove);
    deck.addEventListener('pointerup', onUp);
    deck.addEventListener('pointercancel', onUp);

    const ctx = gsap.context(() => {
      if (secRef.current && window.__miaGhosts) {
        ScrollTrigger.create({
          trigger: secRef.current,
          start: 'top 65%',
          once: true,
          onEnter: () => {
            window.__miaGhosts?.follow(0, deck, 0.45, 0.35);
            window.__miaGhosts?.say(0, lang === 'zh' ? '把卡片拖走试试 →' : 'Drag & fling a card →', 2600);
            gsap.delayedCall(2.8, () => window.__miaGhosts?.idle(0));
          },
        });
      }
    }, secRef);

    return () => {
      ctx.revert();
      nextBtn.removeEventListener('click', onNext);
      deck.removeEventListener('pointerdown', onDown);
      deck.removeEventListener('pointermove', onMove);
      deck.removeEventListener('pointerup', onUp);
      deck.removeEventListener('pointercancel', onUp);
    };
  }, [lang]);

  return (
    <section
      ref={secRef}
      className="relative overflow-hidden border-t border-[#E4E0D8] py-20 sm:py-28"
    >
      <ScrollRibbon
        d="M-100 740 C280 880 580 800 740 580 C900 360 1160 280 1290 410 C1430 550 1280 780 1080 760 C890 740 990 510 1540 360"
        stroke="#0038FF"
        strokeWidth={40}
        opacity={0.72}
      />

      <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#52504A]">
            <span className="text-[#0038FF]">// </span>
            {lang === 'zh' ? '我坚持的原则' : 'WHAT I BELIEVE'}
          </p>
          <h2 className="mt-3 font-display text-4xl leading-[0.92] font-extrabold tracking-[-0.045em] text-[#141413] sm:text-6xl">
            {lang === 'zh' ? (
              <>
                五句话，
                <br />
                不是口号。
              </>
            ) : (
              <>
                Five lines.
                <br />
                No buzzwords.
              </>
            )}
          </h2>
          <p className="mt-6 flex flex-wrap items-center gap-2 font-mono text-xs text-[#52504A]">
            <span>{lang === 'zh' ? '按住拖拽甩飞卡片 ·' : 'Drag & fling a card ·'}</span>
            <button
              ref={nextBtnRef}
              type="button"
              className="cursor-pointer rounded-full border border-[#141413] bg-white px-3.5 py-1 font-semibold text-[#141413] transition-colors hover:bg-[#141413] hover:text-white"
            >
              {lang === 'zh' ? '下一张 →' : 'next →'}
            </button>
          </p>
        </div>

        <div
          ref={deckRef}
          aria-live="polite"
          className="relative h-[380px] touch-pan-y select-none sm:h-[440px]"
        >
          {VALUES_CARDS.map((card, idx) => (
            <article
              key={card.titleEn}
              data-value-card
              className={`absolute inset-0 flex flex-col justify-between rounded-3xl p-7 shadow-[0_26px_54px_-18px_rgba(20,20,19,0.22)] sm:p-10 ${card.tone}`}
            >
              <p className="font-mono text-xs font-semibold opacity-75">
                {String(idx + 1).padStart(2, '0')} / {String(VALUES_CARDS.length).padStart(2, '0')}
              </p>
              <h3 className="font-display text-3xl leading-[0.95] font-extrabold tracking-[-0.04em] sm:text-5xl">
                {lang === 'zh' ? card.titleZh : card.titleEn}
              </h3>
              <p className="max-w-[34ch] text-sm leading-relaxed opacity-90 sm:text-base">
                {lang === 'zh' ? card.textZh : card.textEn}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// 3. Open 1:1 sbwebdesign.ch "Womit wir bauen" Spring-Repulsion Toolbox
// ============================================================================
interface PhysicalTool {
  label: string;
  projects?: { slug: string; title: string }[];
}

const SB_STYLE_CYCLE = ['plain', 'brand', 'plain', 'hot', 'plain', 'outline'] as const;

const CURATED_TOOLS: PhysicalTool[] = [
  { label: 'VS Code' },
  {
    label: 'Figma',
    projects: [
      { slug: 'mumate', title: '01 MuMate' },
      { slug: 'fitrealm', title: '04 FitRealm' },
      { slug: 'parkio', title: '06 PARKIO' },
    ],
  },
  { label: 'GSAP' },
  {
    label: 'D3.js',
    projects: [{ slug: 'cleanzone-insight', title: '02 CleanZone' }],
  },
  {
    label: 'Think-Aloud',
    projects: [
      { slug: 'mumate', title: '01 MuMate' },
      { slug: 'cleanzone-insight', title: '02 CleanZone' },
    ],
  },
  { label: 'Astro' },
  { label: 'HTML' },
  {
    label: 'Blender',
    projects: [{ slug: 'balenciaga-cacao', title: '08 Balenciaga Cacao' }],
  },
  { label: 'CSS' },
  {
    label: 'Unity VR',
    projects: [{ slug: 'campus-fire-vr', title: '07 EmberEscape VR' }],
  },
  {
    label: 'Co-Design',
    projects: [{ slug: 'moonphase', title: '03 MoonPhase' }],
  },
  {
    label: 'Rhino 3D',
    projects: [{ slug: 'bus-station', title: '05 First Aid Kit' }],
  },
  {
    label: 'SUS & HE',
    projects: [
      { slug: 'bus-station', title: '05 First Aid Kit' },
      { slug: 'parkio', title: '06 PARKIO' },
    ],
  },
  {
    label: 'Fusion 360',
    projects: [{ slug: 'balenciaga-cacao', title: '08 Balenciaga Cacao' }],
  },
  {
    label: 'p5.js',
    projects: [{ slug: 'cleanzone-insight', title: '02 CleanZone' }],
  },
];

const TOOL_CLASS: Record<(typeof SB_STYLE_CYCLE)[number], string> = {
  brand: 'bg-[#0038FF] text-white font-bold',
  hot: 'bg-[#FF5A00] text-[#141413] font-bold',
  outline: 'border-2 border-[#141413] text-[#141413] font-bold',
  plain: 'text-[#141413] font-light',
};

export function SpringPhysicalToolbox() {
  const lang = useLang();
  const secRef = useRef<HTMLElement | null>(null);
  const fieldRef = useRef<HTMLDivElement | null>(null);
  const [picked, setPicked] = useState<PhysicalTool | null>(null);

  useEffect(() => {
    const field = fieldRef.current;
    if (!field) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const els = Array.from(field.querySelectorAll<HTMLButtonElement>('[data-phys-tool]'));

    const bodies = els.map((el) => ({
      el,
      homeX: 0,
      homeY: 0,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
    }));

    // Exact 1:1 sbwebdesign.ch 5-column staggered home layout
    const computeHomes = () => {
      const w = field.clientWidth;
      const h = field.clientHeight;
      const cols = w < 480 ? 2 : w < 700 ? 3 : 5;
      const rows = Math.ceil(bodies.length / cols);

      bodies.forEach((b, i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const jx = Math.sin(i * 12.9898) * 0.28;
        const jy = Math.cos(i * 78.233) * 0.25;
        const rawX = ((col + 0.5 + jx + (row % 2) * 0.35) / (cols + 0.35)) * w - b.el.offsetWidth / 2;
        const rawY = ((row + 0.5 + jy) / rows) * h - b.el.offsetHeight / 2;
        b.homeX = Math.min(Math.max(rawX, 8), Math.max(8, w - b.el.offsetWidth - 8));
        b.homeY = Math.min(Math.max(rawY, 8), Math.max(8, h - b.el.offsetHeight - 8));
      });
    };

    computeHomes();
    bodies.forEach((b) => {
      b.x = b.homeX;
      b.y = reduced ? b.homeY : -200 - Math.random() * 300;
      b.el.style.transform = `translate(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px)`;
    });

    const ro = new ResizeObserver(computeHomes);
    ro.observe(field);
    document.fonts?.ready.then(computeHomes);

    let ptr: { x: number; y: number } | null = null;
    let ptrEnergy = 0;
    const onMove = (e: PointerEvent) => {
      const r = field.getBoundingClientRect();
      const nx = e.clientX - r.left;
      const ny = e.clientY - r.top;
      if (ptr) {
        const step = Math.hypot(nx - ptr.x, ny - ptr.y);
        ptrEnergy = Math.min(1.4, ptrEnergy + step * 0.025);
      } else {
        ptrEnergy = 0.85;
      }
      ptr = { x: nx, y: ny };
    };
    const onLeave = () => {
      ptr = null;
      ptrEnergy = 0;
    };
    field.addEventListener('pointermove', onMove);
    field.addEventListener('pointerleave', onLeave);

    let inView = false;
    const io = new IntersectionObserver(([entry]) => {
      inView = entry?.isIntersecting ?? false;
    });
    io.observe(field);

    const tick = (_time: number, deltaMs: number) => {
      if (!inView) return;
      const dt = Math.min(deltaMs / 1000, 0.033) * 60;
      ptrEnergy *= Math.pow(0.9, dt);
      for (const b of bodies) {
        let fx = (b.homeX - b.x) * 0.065;
        let fy = (b.homeY - b.y) * 0.065;
        if (ptr && !reduced && ptrEnergy > 0.04) {
          const cx = b.x + b.el.offsetWidth * 0.5;
          const cy = b.y + b.el.offsetHeight * 0.5;
          const dx = cx - ptr.x;
          const dy = cy - ptr.y;
          const dist = Math.hypot(dx, dy) || 1;
          const radius = 165;
          if (dist < radius) {
            const push = Math.pow(1 - dist / radius, 2) * 8.2 * Math.min(1, ptrEnergy);
            fx += (dx / dist) * push;
            fy += (dy / dist) * push;
          }
        }
        b.vx = (b.vx + fx * dt) * 0.82;
        b.vy = (b.vy + fy * dt) * 0.82;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.el.style.transform = `translate(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px) rotate(${(b.vx * 0.8).toFixed(1)}deg)`;
      }
    };
    gsap.ticker.add(tick);

    const ctx = gsap.context(() => {
      if (secRef.current && window.__miaGhosts) {
        ScrollTrigger.create({
          trigger: secRef.current,
          start: 'top 70%',
          once: true,
          onEnter: () => {
            window.__miaGhosts?.follow(1, field, 0.58, 0.4);
            window.__miaGhosts?.say(1, lang === 'zh' ? '鼠标滑过去试试' : 'Sweep your mouse over', 2400);
            gsap.delayedCall(2.6, () => window.__miaGhosts?.idle(1));
          },
        });
      }
    }, secRef);

    return () => {
      ctx.revert();
      ro.disconnect();
      io.disconnect();
      gsap.ticker.remove(tick);
      field.removeEventListener('pointermove', onMove);
      field.removeEventListener('pointerleave', onLeave);
    };
  }, [lang]);

  return (
    <section
      ref={secRef}
      className="relative mt-16 overflow-hidden border-t border-[#E4E0D8] py-20 sm:py-28"
    >
      <ScrollRibbon
        d="M-100 300 C200 150 400 650 720 500 C1040 350 1200 700 1540 600"
        stroke="#0038FF"
        strokeWidth={42}
        opacity={0.78}
      />

      <header className="relative z-10">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#52504A]">
          <span className="text-[#0038FF]">// </span>
          {lang === 'zh' ? '工具箱' : 'TOOLBOX'}
        </p>
        <h2 className="mt-2 font-display text-5xl leading-[0.88] font-extrabold tracking-[-0.055em] text-[#141413] sm:text-8xl">
          {lang === 'zh' ? '我用什么创造。' : 'What I build with.'}
        </h2>
      </header>

      {/* Open, borderless 1:1 sbwebdesign .tools__field */}
      <div
        ref={fieldRef}
        className="relative z-10 mt-10 h-[min(60svh,520px)] w-full overflow-hidden"
      >
        {CURATED_TOOLS.map((tool, idx) => {
          const styleKey = SB_STYLE_CYCLE[idx % SB_STYLE_CYCLE.length];
          return (
            <button
              key={tool.label}
              type="button"
              data-phys-tool
              onPointerDown={() => {
                setPicked(tool);
                const lower = tool.label.toLowerCase();
                if (/blender|rhino|fusion|unity/.test(lower)) {
                  window.dispatchEvent(
                    new CustomEvent('mia:buddy-react', { detail: { mood: '3d', msg: '3D & Craft' } })
                  );
                } else if (/think-aloud|co-design|sus/.test(lower)) {
                  window.dispatchEvent(
                    new CustomEvent('mia:buddy-react', { detail: { mood: 'research', msg: 'UX Insight' } })
                  );
                } else {
                  window.dispatchEvent(
                    new CustomEvent('mia:buddy-react', { detail: { mood: 'happy', msg: tool.label } })
                  );
                }
              }}
              onClick={() => setPicked(tool)}
              className={`absolute top-0 left-0 cursor-pointer rounded-full px-[0.7em] py-[0.24em] font-display text-[clamp(22px,2.8vw,44px)] tracking-[-0.03em] whitespace-nowrap will-change-transform select-none ${TOOL_CLASS[styleKey]}`}
            >
              {tool.label}
            </button>
          );
        })}
      </div>

      {/* Subtle inline project link only when a tool is clicked (keeps sbwebdesign layout clean by default) */}
      {picked && (
        <div className="relative z-10 mt-4 flex flex-wrap items-center gap-2 font-mono text-xs text-[#52504A]">
          <span className="font-bold text-[#141413]">{picked.label}:</span>
          {picked.projects && picked.projects.length > 0 ? (
            picked.projects.map((p) => (
              <a
                key={p.slug}
                href={`/projects/${p.slug}`}
                data-project-link={p.slug}
                className="rounded-full bg-[#0038FF] px-3 py-0.5 text-[11px] font-semibold text-white hover:bg-[#141413]"
              >
                {p.title} →
              </a>
            ))
          ) : (
            <span>{lang === 'zh' ? '贯穿全站与课程项目' : 'Used across portfolio & studio sprints'}</span>
          )}
        </div>
      )}
    </section>
  );
}
