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

    let drag: { x: number; y: number; maxMove: number; card: HTMLElement } | null = null;
    const onDown = (e: PointerEvent) => {
      const top = order[0];
      if (!top || busy || !(e.target instanceof Node) || !top.contains(e.target)) return;
      deck.setPointerCapture(e.pointerId);
      drag = { x: e.clientX, y: e.clientY, maxMove: 0, card: top };
      top.classList.add('cursor-grabbing');
    };
    const onMove = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      const dy = e.clientY - drag.y;
      drag.maxMove = Math.max(drag.maxMove, Math.hypot(dx, dy));
      if (drag.maxMove >= 6) {
        gsap.set(drag.card, { x: dx, rotation: dx * 0.06 });
      }
    };
    const onUp = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      const maxMove = drag.maxMove;
      const card = drag.card;
      card.classList.remove('cursor-grabbing');
      drag = null;
      if (e.type === 'pointerup' && maxMove < 8) {
        fling(1);
      } else if (Math.abs(dx) > 110 || (Math.abs(dx) > 30 && Math.abs(e.movementX) > 7)) {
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
            window.__miaGhosts?.say(0, lang === 'zh' ? '点击或拖走卡片试试 →' : 'Click or drag a card →', 2600);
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
            <span>{lang === 'zh' ? '点击或拖拽卡片切换 ·' : 'Click or drag a card ·'}</span>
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
// 3. Off the Clock — Spring-Repulsion Personal Interests Cloud
// ============================================================================
type PillStyle = 'brand' | 'hot' | 'outline' | 'plain';

interface InterestPill {
  id: string;
  en: string;
  zh: string;
  style: PillStyle;
  noteEn: string;
  noteZh: string;
  buddyExpr: 'happy' | 'love' | 'laughing' | 'wink' | 'cool' | '3d' | 'research';
}

// Ordered intentionally for balanced 4 + 4 + 3 staggered desktop composition
// matching sbwebdesign.ch visual rhythm: 2 indigo : 2 orange : 2 thin-outline : 5 airy plain words
const PERSONAL_INTERESTS: InterestPill[] = [
  // Row 1 (4): plain · brand · plain · hot
  {
    id: 'music',
    en: 'Music',
    zh: '音乐',
    style: 'plain',
    noteEn: 'Pop, Hip-Hop, R&B, Guofeng, and ACG all living together on one chaotic shuffle playlist.',
    noteZh: '流行、嘻哈说唱、R&B、古风和二次元全都在随机播放。',
    buddyExpr: 'happy',
  },
  {
    id: 'cats',
    en: 'Cats',
    zh: '猫咪',
    style: 'brand',
    noteEn: 'Living with a 4-year-old Silver Shaded cat, and yes, I always carry cat treats in my bag.',
    noteZh: '家里养着一只 4 岁的银渐层，出门随身携带猫条',
    buddyExpr: 'love',
  },
  {
    id: 'food-hunting',
    en: 'Food Hunting',
    zh: '探店',
    style: 'plain',
    noteEn: 'Certified foodie. My favorite weekend plan is wandering around to find hidden spots and great eats.',
    noteZh: '资深吃货一枚，周末最大的快乐之一就是到处挖宝藏小店和好吃的。',
    buddyExpr: 'happy',
  },
  {
    id: 'lolita',
    en: 'Lolita',
    zh: 'Lolita',
    style: 'hot',
    noteEn: 'Ten years into Lolita fashion. Half my closet is permanently reserved for dresses.',
    noteZh: '十年资深 lo 娘，衣柜里永远为小裙子留着位置',
    buddyExpr: 'love',
  },
  // Row 2 (4): outline · plain · brand · plain
  {
    id: 'diy',
    en: 'DIY',
    zh: 'DIY',
    style: 'outline',
    noteEn: 'Perler beads, paint-by-numbers, cross-stitch, clay, and woodworking. If it involves making things by hand, I have probably tried it.',
    noteZh: '拼豆、数字油画、十字绣、泥塑、木工全都折腾过',
    buddyExpr: '3d',
  },
  {
    id: 'novels',
    en: 'Novels',
    zh: '小说',
    style: 'plain',
    noteEn: 'My personal record is finishing a 200,000-word novel in a single day.',
    noteZh: '最快一天就能啃完 20 万字的小说',
    buddyExpr: 'happy',
  },
  {
    id: 'sillytavern',
    en: 'SillyTavern',
    zh: 'SillyTavern',
    style: 'brand',
    noteEn: 'Spending my free time tinkering with local LLM front-ends, character cards, and custom UI themes.',
    noteZh: '业余爱折腾大模型前端和角色卡配置还有美化',
    buddyExpr: 'research',
  },
  {
    id: 'anime',
    en: 'Anime',
    zh: '动漫',
    style: 'plain',
    noteEn: 'Just a casual watcher, not a hardcore completionist. Good recommendations are always welcome!',
    noteZh: '不是硬核追番党，平时偶尔看看，有好看的随时欢迎安利！',
    buddyExpr: 'laughing',
  },
  // Row 3 (3): outline · plain · hot (balanced bottom row, zero orphan)
  {
    id: 'jk',
    en: 'JK Uniform',
    zh: 'JK',
    style: 'outline',
    noteEn: 'Worn JK uniforms for eight years. I own a whole closet of plaid skirts, but sailor collars are still my favorite :)',
    noteZh: '穿了八年 JK，有一衣柜的格裙，但最喜欢水手服：）',
    buddyExpr: 'wink',
  },
  {
    id: 'night-owl',
    en: 'Night Owl',
    zh: '熬夜',
    style: 'plain',
    noteEn: 'Most of my good ideas show up after midnight, and that is usually when real work begins.',
    noteZh: '晚上的灵感充沛，工作大部分都在晚上开启',
    buddyExpr: 'wink',
  },
  {
    id: 'gaming',
    en: 'Gaming',
    zh: '游戏',
    style: 'hot',
    noteEn: 'Valorant, Naraka: Bladepoint, League of Legends, plus everything on Steam from big AAA titles to tiny indie games.',
    noteZh: '瓦罗兰特、永劫无间、英雄联盟，Steam 里从 3A 大作到独立小游戏',
    buddyExpr: 'cool',
  },
];

const TOOL_CLASS: Record<PillStyle, string> = {
  brand: 'bg-[#3A1FFF] text-white font-bold px-[0.82em] py-[0.24em] shadow-xs',
  hot: 'bg-[#FF5A00] text-[#141413] font-bold px-[0.82em] py-[0.24em] shadow-xs',
  outline: 'border-[1.5px] border-[#141413] bg-[#F7F6F2]/80 text-[#141413] font-bold px-[0.82em] py-[0.24em]',
  plain: 'text-[#141413] font-normal px-[0.3em] py-[0.14em]',
};

const ROW_STAGGER_Y = [
  [-10, -26, 6, -18],
  [8, -6, 18, -14],
  [12, -10, -4],
];

export function OffTheClockCloud() {
  const lang = useLang();
  const secRef = useRef<HTMLElement | null>(null);
  const fieldRef = useRef<HTMLDivElement | null>(null);
  const [picked, setPicked] = useState<InterestPill | null>(null);

  useEffect(() => {
    const field = fieldRef.current;
    if (!field) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const els = Array.from(field.querySelectorAll<HTMLButtonElement>('[data-phys-tool]'));

    const bodies = els.map((el) => ({
      el,
      w: el.offsetWidth || 100,
      h: el.offsetHeight || 44,
      homeX: 0,
      homeY: 0,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
    }));

    const computeHomes = () => {
      const fw = field.clientWidth;
      const fh = field.clientHeight;
      if (fw < 40 || fh < 40) return;

      const padX = fw < 520 ? 12 : 24;
      const padY = 20;
      const usableW = Math.max(120, fw - padX * 2);
      const usableH = Math.max(180, fh - padY * 2);

      for (const b of bodies) {
        b.w = b.el.offsetWidth || 96;
        b.h = b.el.offsetHeight || 42;
      }

      const rowSizes = fw < 520 ? [2, 3, 2, 2, 2] : fw < 780 ? [3, 3, 3, 2] : [4, 4, 3];
      const totalRows = rowSizes.length;
      let cursor = 0;

      rowSizes.forEach((count, r) => {
        const slice = bodies.slice(cursor, cursor + count);
        cursor += count;
        if (!slice.length) return;

        const sumW = slice.reduce((acc, b) => acc + b.w, 0);
        const freeW = Math.max(16, usableW - sumW);
        // Slightly inset 3-item bottom row horizontally so it feels organically centered like sbwebdesign.ch
        const sideWeight = count === 3 && fw >= 780 ? 0.65 : 0.35;
        const slots = Math.max(1, count - 1) + sideWeight * 2;
        const unitGap = freeW / slots;
        const rowShift = fw >= 780 ? (r === 1 ? 18 : r === 2 ? -6 : 0) : 0;

        let curX = padX + unitGap * sideWeight + rowShift;
        slice.forEach((b, c) => {
          const jitterY = fw >= 780 ? (ROW_STAGGER_Y[r]?.[c] ?? 0) : (c % 2 === 0 ? -6 : 6);
          const baseY = padY + ((r + 0.5) / totalRows) * usableH - b.h * 0.5 + jitterY;
          b.homeX = Math.min(Math.max(curX, padX), Math.max(padX, fw - b.w - padX));
          b.homeY = Math.min(Math.max(baseY, padY), Math.max(padY, fh - b.h - padY));
          curX += b.w + unitGap;
        });
      });

      // 48-iteration deterministic AABB relaxation solver -> guarantees ZERO overlap at rest
      const gapX = fw < 520 ? 14 : 30;
      const gapY = fw < 520 ? 14 : 24;
      for (let iter = 0; iter < 48; iter++) {
        let moved = false;
        for (let i = 0; i < bodies.length; i++) {
          for (let j = i + 1; j < bodies.length; j++) {
            const a = bodies[i];
            const b = bodies[j];
            const dx = b.homeX + b.w * 0.5 - (a.homeX + a.w * 0.5);
            const dy = b.homeY + b.h * 0.5 - (a.homeY + a.h * 0.5);
            const overlapX = (a.w + b.w) * 0.5 + gapX - Math.abs(dx);
            const overlapY = (a.h + b.h) * 0.5 + gapY - Math.abs(dy);
            if (overlapX > 0 && overlapY > 0) {
              moved = true;
              if (overlapX < overlapY) {
                const dir = dx === 0 ? (i < j ? 1 : -1) : Math.sign(dx);
                const push = overlapX * 0.52;
                a.homeX -= dir * push;
                b.homeX += dir * push;
              } else {
                const dir = dy === 0 ? (i < j ? 1 : -1) : Math.sign(dy);
                const push = overlapY * 0.52;
                a.homeY -= dir * push;
                b.homeY += dir * push;
              }
            }
          }
        }
        for (const b of bodies) {
          b.homeX = Math.min(Math.max(b.homeX, padX), Math.max(padX, fw - b.w - padX));
          b.homeY = Math.min(Math.max(b.homeY, padY), Math.max(padY, fh - b.h - padY));
        }
        if (!moved) break;
      }
    };

    computeHomes();
    bodies.forEach((b) => {
      b.x = b.homeX;
      b.y = reduced ? b.homeY : b.homeY - 70 - Math.random() * 80;
      b.el.style.transform = `translate3d(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px, 0)`;
    });

    const rafInit = requestAnimationFrame(() => {
      computeHomes();
      if (reduced) {
        bodies.forEach((b) => {
          b.x = b.homeX;
          b.y = b.homeY;
          b.el.style.transform = `translate3d(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px, 0)`;
        });
      }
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

      const fw = field.clientWidth;
      const fh = field.clientHeight;
      const padX = fw < 520 ? 10 : 18;
      const padY = 14;

      // 1. Home spring + pointer repulsion
      for (const b of bodies) {
        let fx = (b.homeX - b.x) * 0.075;
        let fy = (b.homeY - b.y) * 0.075;
        if (ptr && !reduced && ptrEnergy > 0.04) {
          const cx = b.x + b.w * 0.5;
          const cy = b.y + b.h * 0.5;
          const dx = cx - ptr.x;
          const dy = cy - ptr.y;
          const dist = Math.hypot(dx, dy) || 1;
          const radius = 155;
          if (dist < radius) {
            const push = Math.pow(1 - dist / radius, 2) * 7.6 * Math.min(1, ptrEnergy);
            fx += (dx / dist) * push;
            fy += (dy / dist) * push;
          }
        }
        b.vx = (b.vx + fx * dt) * 0.81;
        b.vy = (b.vy + fy * dt) * 0.81;
      }

      // 2. Real-time pill-to-pill separation so moving pills push each other instead of overlapping
      const liveGap = 14;
      for (let i = 0; i < bodies.length; i++) {
        for (let j = i + 1; j < bodies.length; j++) {
          const a = bodies[i];
          const b = bodies[j];
          const dx = b.x + b.w * 0.5 - (a.x + a.w * 0.5);
          const dy = b.y + b.h * 0.5 - (a.y + a.h * 0.5);
          const ox = (a.w + b.w) * 0.5 + liveGap - Math.abs(dx);
          const oy = (a.h + b.h) * 0.5 + liveGap - Math.abs(dy);
          if (ox > 0 && oy > 0) {
            if (ox < oy) {
              const dir = dx === 0 ? (i < j ? 1 : -1) : Math.sign(dx);
              const f = ox * 0.16 * dt;
              a.vx -= dir * f;
              b.vx += dir * f;
            } else {
              const dir = dy === 0 ? (i < j ? 1 : -1) : Math.sign(dy);
              const f = oy * 0.16 * dt;
              a.vy -= dir * f;
              b.vy += dir * f;
            }
          }
        }
      }

      // 3. Integrate & clamp strictly inside field bounds
      for (const b of bodies) {
        b.x = Math.min(Math.max(b.x + b.vx * dt, padX), Math.max(padX, fw - b.w - padX));
        b.y = Math.min(Math.max(b.y + b.vy * dt, padY), Math.max(padY, fh - b.h - padY));
        const rot = Math.max(-10, Math.min(10, b.vx * 0.65));
        b.el.style.transform = `translate3d(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg)`;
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
            window.__miaGhosts?.say(1, lang === 'zh' ? '鼠标滑过去拨一拨' : 'Sweep your mouse over', 2400);
            gsap.delayedCall(2.6, () => window.__miaGhosts?.idle(1));
          },
        });
      }
    }, secRef);

    return () => {
      cancelAnimationFrame(rafInit);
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
        d="M-40 240 C260 440 520 560 760 430 C980 310 1200 540 1500 470"
        stroke="#3A1FFF"
        strokeWidth={32}
        opacity={0.92}
      />

      <header className="relative z-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#52504A]">
            <span className="text-[#3A1FFF]">// </span>
            {lang === 'zh' ? '屏幕之外的我' : 'OFF THE CLOCK'}
          </p>
          <h2 className="mt-2 font-display text-5xl leading-[0.88] font-extrabold tracking-[-0.055em] text-[#141413] sm:text-8xl">
            {lang === 'zh' ? '画布之外的日常。' : 'Life outside Figma.'}
          </h2>
        </div>
        <p className="font-mono text-xs text-[#6E6C65]">
          {lang === 'zh' ? '划过拨开 · 点击看注脚' : 'Sweep to scatter · Click for a note'}
        </p>
      </header>

      <div
        ref={fieldRef}
        className="relative z-10 mt-8 h-[440px] w-full overflow-hidden sm:h-[460px]"
      >
        {PERSONAL_INTERESTS.map((item) => {
          const isPicked = picked?.id === item.id;
          const activeClass =
            item.style === 'plain'
              ? isPicked
                ? 'text-[#3A1FFF] underline decoration-[#3A1FFF] decoration-2 underline-offset-8'
                : 'hover:text-[#3A1FFF]'
              : isPicked
                ? 'shadow-lg brightness-105'
                : 'hover:brightness-105';
          return (
            <button
              key={item.id}
              type="button"
              data-phys-tool
              onPointerDown={() => {
                setPicked(item);
                window.dispatchEvent(
                  new CustomEvent('mia:buddy-react', {
                    detail: { expr: item.buddyExpr, msg: lang === 'zh' ? item.zh : item.en },
                  })
                );
              }}
              onClick={() => setPicked(item)}
              className={`absolute top-0 left-0 cursor-pointer rounded-full font-display text-[clamp(18px,2.05vw,29px)] leading-tight tracking-[-0.025em] whitespace-nowrap will-change-transform select-none transition-colors ${TOOL_CLASS[item.style]} ${activeClass}`}
            >
              {lang === 'zh' ? item.zh : item.en}
            </button>
          );
        })}
      </div>

      {picked && (
        <div className="relative z-10 mt-2 flex flex-wrap items-center gap-2.5 rounded-2xl border border-[#E4E0D8] bg-white/90 px-4 py-3 text-sm text-[#3E3D39] shadow-xs backdrop-blur-xs">
          <span className="rounded-full bg-[#3A1FFF] px-2.5 py-0.5 font-mono text-[11px] font-bold text-white">
            {lang === 'zh' ? picked.zh : picked.en}
          </span>
          <span>{lang === 'zh' ? picked.noteZh : picked.noteEn}</span>
        </div>
      )}
    </section>
  );
}

export { OffTheClockCloud as SpringPhysicalToolbox };
