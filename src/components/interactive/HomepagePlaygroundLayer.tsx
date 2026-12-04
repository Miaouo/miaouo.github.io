import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLang } from '../../lib/useLang';
import {
  MiaOvalBadgeSvg,
  WalkingSparkMascotSvg,
  WingedFastCraftSvg,
  GreenOkMakerSvg,
  CobaltExclaimSvg,
  YellowStarburstSvg,
  PinkBirdClubSvg,
} from './ExtrafazantStickers';

const STICKER_FACTORY = [
  () => <MiaOvalBadgeSvg className="w-20 h-14 drop-shadow-lg" />,
  () => <WalkingSparkMascotSvg className="w-16 h-20 drop-shadow-lg" />,
  () => <WingedFastCraftSvg className="w-24 h-14 drop-shadow-lg" />,
  () => <GreenOkMakerSvg className="w-22 h-18 drop-shadow-lg" />,
  () => <CobaltExclaimSvg className="w-24 h-16 drop-shadow-lg" />,
  () => <YellowStarburstSvg className="w-16 h-16 drop-shadow-lg" />,
  () => <PinkBirdClubSvg className="w-24 h-18 drop-shadow-lg" />,
];

interface StampedSticker {
  id: number;
  x: number;
  y: number;
  rot: number;
  kind: number;
}

export function HomepagePlaygroundLayer() {
  const lang = useLang();
  const [stamps, setStamps] = useState<StampedSticker[]>([]);
  const [isFinePointer, setIsFinePointer] = useState(false);
  const [cursorMode, setCursorMode] = useState<'blank' | 'interactive'>('blank');

  const trailCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const badgeRef = useRef<HTMLDivElement | null>(null);
  const pointerPos = useRef({ x: -200, y: -200, active: false });

  // 1. Desktop Custom Ink-Ribbon Cursor Trail + Blank-Space Hint
  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;
    setIsFinePointer(true);

    const nodes = Array.from({ length: 14 }, () => ({ x: -200, y: -200 }));
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      pointerPos.current = { x: e.clientX, y: e.clientY, active: true };
      const target = e.target as HTMLElement | null;
      const onInteractive = Boolean(
        target?.closest('a, button, input, video, iframe, [data-zoom], [data-fan-card], #monograph, [role="tab"], [data-no-stamp]')
      );
      setCursorMode(onInteractive ? 'interactive' : 'blank');

      if (badgeRef.current) {
        badgeRef.current.style.transform = `translate3d(${e.clientX + 16}px, ${e.clientY + 16}px, 0)`;
        badgeRef.current.style.opacity = onInteractive ? '0' : '1';
      }
    };

    const onLeave = () => {
      pointerPos.current.active = false;
      if (badgeRef.current) badgeRef.current.style.opacity = '0';
    };

    const tick = () => {
      const canvas = trailCanvasRef.current;
      if (canvas) {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        if (canvas.width !== Math.round(vw * dpr) || canvas.height !== Math.round(vh * dpr)) {
          canvas.width = Math.round(vw * dpr);
          canvas.height = Math.round(vh * dpr);
        }

        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.clearRect(0, 0, vw, vh);

          if (pointerPos.current.active) {
            nodes[0].x += (pointerPos.current.x - nodes[0].x) * 0.45;
            nodes[0].y += (pointerPos.current.y - nodes[0].y) * 0.45;
            for (let i = 1; i < nodes.length; i++) {
              nodes[i].x += (nodes[i - 1].x - nodes[i].x) * 0.36;
              nodes[i].y += (nodes[i - 1].y - nodes[i].y) * 0.36;
            }

            const palette = ['#0038FF', '#FF77CD', '#FFB400'];
            for (let i = 0; i < nodes.length - 1; i++) {
              const t = 1 - i / nodes.length;
              ctx.beginPath();
              ctx.moveTo(nodes[i].x, nodes[i].y);
              ctx.lineTo(nodes[i + 1].x, nodes[i + 1].y);
              ctx.strokeStyle = palette[i % palette.length];
              ctx.lineWidth = Math.max(1.2, t * 7);
              ctx.lineCap = 'round';
              ctx.globalAlpha = t * 0.52;
              ctx.stroke();
            }

            // Crisp cursor ring
            ctx.globalAlpha = 0.85;
            ctx.beginPath();
            ctx.arc(nodes[0].x, nodes[0].y, 6, 0, Math.PI * 2);
            ctx.strokeStyle = '#0038FF';
            ctx.lineWidth = 1.6;
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
        }
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  // 2. Click Any Blank Space on Homepage to Pop an Extrafazant Sticker
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.defaultPrevented) return;
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (
        target.closest(
          'a, button, input, video, iframe, figure, [data-zoom], [data-fan-card], #monograph, [role="tab"], [data-no-stamp], header, footer'
        )
      ) {
        return;
      }

      setStamps((prev) => [
        ...prev.slice(-17),
        {
          id: Date.now() + Math.random(),
          x: e.pageX,
          y: e.pageY,
          rot: Math.round((Math.random() - 0.5) * 30),
          kind: prev.length % STICKER_FACTORY.length,
        },
      ]);
    };

    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  return (
    <>
      {/* Desktop Ink-Ribbon Mouse Trail Canvas + Floating Click Prompt */}
      {isFinePointer && (
        <>
          <canvas
            ref={trailCanvasRef}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[60] h-full w-full"
          />
          <div
            ref={badgeRef}
            aria-hidden="true"
            className="pointer-events-none fixed top-0 left-0 z-[61] rounded-full bg-[#141413]/85 px-2.5 py-0.5 font-mono text-[10px] font-bold text-white shadow-md transition-opacity duration-150"
            style={{ opacity: cursorMode === 'blank' ? 0.9 : 0 }}
          >
            {lang === 'zh' ? '✦ 点空白贴纸' : '✦ Click to stamp'}
          </div>
        </>
      )}

      {/* User-Stamped Stickers Layer (Page Coordinates) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
        <AnimatePresence>
          {stamps.map((s) => (
            <motion.div
              key={s.id}
              initial={{ scale: 0, rotate: s.rot - 24, opacity: 0 }}
              animate={{ scale: 1, rotate: s.rot, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 420, damping: 16 }}
              style={{ left: `${s.x}px`, top: `${s.y}px` }}
              className="absolute -translate-x-1/2 -translate-y-1/2"
            >
              {STICKER_FACTORY[s.kind]()}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Clear Stamped Stickers Pill */}
      {stamps.length > 0 && (
        <button
          type="button"
          data-no-stamp
          onClick={() => setStamps([])}
          className="fixed right-5 bottom-20 z-50 rounded-full border-2 border-[#0038FF] bg-white px-4 py-1.5 font-mono text-xs font-bold text-[#0038FF] shadow-lg transition-transform hover:scale-105"
        >
          {lang === 'zh' ? `✦ 已贴 ${stamps.length} 枚 · 清空` : `✦ ${stamps.length} stickers · Clear`}
        </button>
      )}
    </>
  );
}
