import { useEffect, useRef, useState } from 'react';
import BounceCards from './BounceCards';

const GALLERY_PHOTOS = [
  {
    src: '/images/mia-mountain.webp',
    alt: 'Mia smiling in front of golden sunrise snow mountain and lake',
    labelEn: 'Golden Sunrise ✌️',
    labelZh: '日照金山 ✌️',
  },
  {
    src: '/images/mia-portrait.webp',
    alt: 'Mia touching fern leaves in sunlit Sydney courtyard',
    labelEn: 'Sydney Courtyard',
    labelZh: '悉尼午后光影',
  },
  {
    src: '/images/mia-cafe.webp',
    alt: 'Mia at a weekend cafe in Sydney',
    labelEn: 'Weekend Brunch',
    labelZh: '周末咖啡馆日常',
  },
];

export function AboutBounceGallery() {
  const outerRef = useRef<HTMLDivElement>(null);
  const [boxWidth, setBoxWidth] = useState(260);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const el = outerRef.current;
    if (!el) return;
    const sync = () => {
      const inner = Math.floor(el.clientWidth - 36);
      if (inner > 0) setBoxWidth(Math.min(364, Math.max(220, inner)));
    };
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const compact = boxWidth < 316;
  const active = GALLERY_PHOTOS[activeIdx] || GALLERY_PHOTOS[0];

  return (
    <div
      ref={outerRef}
      className="mx-auto w-full max-w-[404px] select-none overflow-hidden rounded-3xl border border-dashed border-[#BFD4F2]/95 bg-white/75 p-4 shadow-2xs backdrop-blur-xs sm:p-5"
    >
      <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#64748B]">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#1D4ED8]" />
          <span>SNAPS · 03 FRAMES</span>
        </span>
        <span className="shrink-0">HOVER OR CLICK</span>
      </div>

      <div className="mt-2 flex w-full items-center justify-center overflow-hidden">
        <BounceCards
          images={GALLERY_PHOTOS.map((p) => ({ src: p.src, alt: p.alt }))}
          containerWidth={boxWidth}
          containerHeight={compact ? 236 : 300}
          cardSize={compact ? 124 : 172}
          spread={compact ? 52 : 76}
          rotation={9}
          arc={12}
          animationDelay={0}
          animationStagger={0.04}
          bounciness={0.62}
          enableHover={true}
          pushDistance={compact ? 26 : 42}
          hoverScale={1.07}
          borderWidth={4}
          borderColor="#FFFFFF"
          radius={16}
          shadow={true}
          onCardClick={(idx) => setActiveIdx(idx)}
        />
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#EDF3F9] pt-3">
        <div className="flex flex-wrap gap-1.5">
          {GALLERY_PHOTOS.map((p, idx) => (
            <button
              key={p.src}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`rounded-full px-2.5 py-1 font-mono text-[10px] transition-colors ${
                idx === activeIdx
                  ? 'bg-[#1D4ED8] text-white'
                  : 'border border-[#DCE5F0] bg-white text-[#64748B] hover:border-[#1D4ED8] hover:text-[#1D4ED8]'
              }`}
            >
              <span data-en>{p.labelEn}</span>
              <span data-zh>{p.labelZh}</span>
            </button>
          ))}
        </div>
        <span className="font-mono text-[10px] text-[#1D4ED8]">
          0{activeIdx + 1} / 03
        </span>
      </div>
      <p className="sr-only">{active.alt}</p>
    </div>
  );
}
