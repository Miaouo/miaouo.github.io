import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { useLang } from '../../lib/useLang';

gsap.registerPlugin(Draggable);

const POSITIONS = [
  { id: 'polaroid', x: 32, y: 24, rot: -7 },
  { id: 'cacao', x: 225, y: 28, rot: 6 },
  { id: 'ticket', x: 405, y: 40, rot: -4 },
  { id: 'bus', x: 145, y: 185, rot: 4 },
  { id: 'seal', x: 375, y: 180, rot: -8 },
  { id: 'script', x: 560, y: 145, rot: 7 },
];

export function DraggableStickerDesk() {
  const lang = useLang();
  const boardRef = useRef<HTMLDivElement | null>(null);
  const stickerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const draggablesRef = useRef<Draggable[]>([]);

  useEffect(() => {
    const board = boardRef.current;
    if (!board) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const place = (animate = false) => {
      const bw = board.clientWidth || 740;
      const scaleX = bw < 680 ? bw / 740 : 1;
      stickerRefs.current.forEach((el, i) => {
        if (!el) return;
        const p = POSITIONS[i];
        const x = Math.min(Math.max(10, p.x * scaleX), Math.max(10, bw - el.offsetWidth - 10));
        const y = bw < 680 ? Math.min(p.y * 0.85, 220) : p.y;
        if (animate && !prefersReduced) {
          gsap.to(el, { x, y, rotation: p.rot, scale: 1, duration: 0.45, ease: 'power3.out' });
        } else {
          gsap.set(el, { x, y, rotation: p.rot });
        }
      });
    };

    place(false);

    if (!prefersReduced) {
      let topZ = 30;
      draggablesRef.current = Draggable.create(stickerRefs.current.filter(Boolean), {
        bounds: board,
        edgeResistance: 0.72,
        onPress() {
          topZ += 1;
          gsap.to(this.target, { scale: 1.06, zIndex: topZ, duration: 0.16 });
        },
        onRelease() {
          gsap.to(this.target, { scale: 1, duration: 0.25, ease: 'power2.out' });
        },
      });
    }

    return () => {
      draggablesRef.current.forEach((d) => d.kill());
      draggablesRef.current = [];
    };
  }, []);

  const handleReset = () => {
    const board = boardRef.current;
    if (!board) return;
    const bw = board.clientWidth || 740;
    const scaleX = bw < 680 ? bw / 740 : 1;
    stickerRefs.current.forEach((el, i) => {
      if (!el) return;
      const p = POSITIONS[i];
      const x = Math.min(Math.max(10, p.x * scaleX), Math.max(10, bw - el.offsetWidth - 10));
      const y = bw < 680 ? Math.min(p.y * 0.85, 220) : p.y;
      gsap.to(el, { x, y, rotation: p.rot, scale: 1, duration: 0.48, ease: 'power3.out' });
    });
  };

  return (
    <div className="w-full">
      <div className="mb-3 flex items-center justify-between">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E6C65]">
          {lang === 'zh' ? '设计师桌角 · 拖拽收集贴纸' : 'MY DESK · DRAG DIE-CUT STICKERS'}
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="rounded-full border border-[#E4E0D8] bg-white px-3.5 py-1 font-mono text-[11px] font-medium text-[#141413] hover:border-[#141413]"
        >
          {lang === 'zh' ? '归位 Reset' : 'Reset'}
        </button>
      </div>

      <div
        ref={boardRef}
        className="desk-dot-grid relative h-[350px] w-full overflow-hidden rounded-3xl border border-[#E4E0D8] shadow-inner select-none"
      >
        {/* 1. Polaroid Wood Box Sticker with Masking Tape */}
        <div
          ref={(el) => { stickerRefs.current[0] = el; }}
          className="absolute top-0 left-0 cursor-grab active:cursor-grabbing"
        >
          <div className="relative w-36 bg-white p-2 pb-4 shadow-[0_14px_26px_-10px_rgba(20,20,19,0.32)] ring-1 ring-black/10">
            <span className="absolute -top-2.5 left-1/2 h-4 w-12 -translate-x-1/2 -rotate-2 bg-[#EFE2B8]/90 shadow-2xs" />
            <div className="aspect-[4/3] overflow-hidden bg-[#EFECE6]">
              <img src="/images/craft/wood-mortise-box.webp" alt="DECO2018 wood box" draggable={false} className="h-full w-full object-cover" />
            </div>
            <p className="mt-2 text-center font-mono text-[9px] font-semibold tracking-wider text-[#141413]">
              MORTISE JOINERY · &apos;24
            </p>
          </div>
        </div>

        {/* 2. Balenciaga Cacao Chrome Die-Cut Badge */}
        <div
          ref={(el) => { stickerRefs.current[1] = el; }}
          className="absolute top-0 left-0 cursor-grab active:cursor-grabbing"
        >
          <div className="w-32 rounded-3xl border-4 border-white bg-[#141416] p-2 text-white shadow-[0_14px_26px_-10px_rgba(20,20,19,0.4)]">
            <div className="aspect-square overflow-hidden rounded-2xl">
              <img src="/images/projects/balenciaga-cacao/cover-cacao.webp" alt="Balenciaga Cacao" draggable={false} className="h-full w-full object-cover" />
            </div>
            <p className="mt-1.5 text-center font-mono text-[9px] tracking-widest text-zinc-300">
              DECO2018 · 3D
            </p>
          </div>
        </div>

        {/* 3. Perforated Exhibition Ticket SVG */}
        <div
          ref={(el) => { stickerRefs.current[2] = el; }}
          className="absolute top-0 left-0 cursor-grab active:cursor-grabbing drop-shadow-[0_12px_18px_rgba(20,20,19,0.22)]"
        >
          <svg viewBox="0 0 220 96" className="w-52">
            <path
              d="M12,4 h196 a8,8 0 0 1 8,8 v22 a12,12 0 0 0 0,28 v22 a8,8 0 0 1 -8,8 h-196 a8,8 0 0 1 -8,-8 v-22 a12,12 0 0 0 0,-28 v-22 a8,8 0 0 1 8,-8 z"
              fill="#1C7FA8"
              stroke="#FFFFFF"
              strokeWidth="4"
            />
            <line x1="158" y1="12" x2="158" y2="84" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.6" />
            <text x="20" y="29" fill="#FEF9D7" fontSize="9" fontFamily="monospace" letterSpacing="2">CARRIAGEWORKS</text>
            <text x="20" y="54" fill="#FFFFFF" fontSize="16" fontWeight="bold" fontFamily="sans-serif">New Ground &apos;25</text>
            <text x="20" y="73" fill="#E0F2FE" fontSize="9" fontFamily="monospace">MUMATE · ADP SHOW</text>
            <text x="188" y="52" fill="#FFFFFF" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle" transform="rotate(-90 188 52)">ADMIT 01</text>
          </svg>
        </div>

        {/* 4. Sydney Transit Bus Shelter Sign */}
        <div
          ref={(el) => { stickerRefs.current[3] = el; }}
          className="absolute top-0 left-0 cursor-grab active:cursor-grabbing drop-shadow-[0_12px_18px_rgba(20,20,19,0.22)]"
        >
          <div className="flex items-center gap-2.5 rounded-2xl border-4 border-white bg-[#FFB400] px-4 py-2.5 text-[#22211F]">
            <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="currentColor">
              <path d="M4 6c0-2 3-3 8-3s8 1 8 3v10a2 2 0 0 1-2 2v1a1 1 0 0 1-2 0v-1H8v1a1 1 0 0 1-2 0v-1a2 2 0 0 1-2-2V6zm2 2v5h12V8H6zm1.5 8a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5zm9 0a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5z" />
            </svg>
            <div>
              <p className="font-mono text-[9px] font-bold tracking-wider uppercase">FIRST AID KIT</p>
              <p className="font-display text-sm font-bold leading-tight">SUS 81.25</p>
            </div>
          </div>
        </div>

        {/* 5. Circular Enamel USyd Studio Seal */}
        <div
          ref={(el) => { stickerRefs.current[4] = el; }}
          className="absolute top-0 left-0 cursor-grab active:cursor-grabbing drop-shadow-[0_12px_18px_rgba(20,20,19,0.22)]"
        >
          <svg viewBox="0 0 120 120" className="h-28 w-28">
            <circle cx="60" cy="60" r="54" fill="#141413" stroke="#FFFFFF" strokeWidth="5" />
            <circle cx="60" cy="60" r="42" fill="none" stroke="#F7F6F2" strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />
            <defs>
              <path id="usydSealPath" d="M 60,60 m -34,0 a 34,34 0 1,1 68,0 a 34,34 0 1,1 -68,0" />
            </defs>
            <text fill="#F7F6F2" fontSize="8.5" fontFamily="monospace" letterSpacing="2.2">
              <textPath href="#usydSealPath">USYD · INTERACTION DESIGN · </textPath>
            </text>
            <text x="60" y="64" fill="#8FD0F4" fontSize="14" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">B.DES</text>
          </svg>
        </div>

        {/* 6. Mia Vinyl Script Badge */}
        <div
          ref={(el) => { stickerRefs.current[5] = el; }}
          className="absolute top-0 left-0 cursor-grab active:cursor-grabbing drop-shadow-[0_12px_18px_rgba(20,20,19,0.22)]"
        >
          <div className="rounded-full border-4 border-white bg-[#D14836] px-5 py-2.5 text-white">
            <span className="font-art text-2xl leading-none">Mia · Sydney</span>
          </div>
        </div>
      </div>
    </div>
  );
}
