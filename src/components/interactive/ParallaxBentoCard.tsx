import { useRef, useState, type PointerEvent } from 'react';

export interface ParallaxBentoProps {
  slug: string;
  order: string;
  year: string;
  titleEn: string;
  titleZh: string;
  taglineEn: string;
  taglineZh: string;
  categoryEn: string;
  categoryZh: string;
  roleEn: string;
  roleZh: string;
  imgSrc: string;
  imgAlt: string;
  badgeEn?: string;
  badgeZh?: string;
  wide?: boolean;
  reversed?: boolean;
}

export function ParallaxBentoCard({
  slug,
  order,
  year,
  titleEn,
  titleZh,
  taglineEn,
  taglineZh,
  categoryEn,
  categoryZh,
  roleEn,
  roleZh,
  imgSrc,
  imgAlt,
  badgeEn,
  badgeZh,
  wide = false,
  reversed = false,
}: ParallaxBentoProps) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, active: false });

  const onMove = (e: PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = ((e.clientX - r.left) / Math.max(1, r.width)) * 100;
    const py = ((e.clientY - r.top) / Math.max(1, r.height)) * 100;
    const nx = (px / 100 - 0.5) * 2;
    const ny = (py / 100 - 0.5) * 2;
    setTilt({ rx: -ny * 4.2, ry: nx * 4.2, mx: px, my: py, active: true });
  };

  const onLeave = () => {
    setTilt((prev) => ({ ...prev, rx: 0, ry: 0, active: false }));
  };

  const copyBlock = (
    <div className="relative z-10 flex flex-1 flex-col justify-between p-6 sm:p-8 lg:p-9">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-2xl font-light text-[#93B4E8] sm:text-3xl">{order}</span>
          {badgeEn ? (
            <span className="rounded-full border border-[#BFD4F2] bg-[#EDF3F9] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#1D4ED8]">
              <span data-en>{badgeEn}</span>
              <span data-zh>{badgeZh || badgeEn}</span>
            </span>
          ) : (
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#64748B]">
              <span data-en>{categoryEn}</span>
              <span data-zh>{categoryZh}</span>
            </span>
          )}
        </div>

        <h3 className="mt-4 font-display text-2xl leading-snug font-bold text-[#0F172A] transition-colors group-hover:text-[#1D4ED8] sm:text-3xl">
          <span data-en>{titleEn}</span>
          <span data-zh>{titleZh}</span>
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-[#334155]">
          <span data-en>{taglineEn}</span>
          <span data-zh>{taglineZh}</span>
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#EDF3F9] pt-4">
        <span className="font-mono text-[11px] text-[#64748B]">
          <span data-en>{roleEn}</span>
          <span data-zh>{roleZh}</span> · {year}
        </span>
        <span className="shrink-0 whitespace-nowrap font-mono text-xs font-semibold text-[#1D4ED8] group-hover:underline">
          <span data-en>Explore →</span>
          <span data-zh>查看详情 →</span>
        </span>
      </div>
    </div>
  );

  const isContained = slug === 'fitrealm' && !wide;

  const imageBlock = (
    <div
      className={`relative overflow-hidden ${isContained ? 'bg-white' : 'bg-[#EDF3F9]'} ${wide ? 'aspect-[16/10] lg:aspect-auto lg:min-h-[360px]' : 'aspect-[4/3] w-full'}`}
      style={{
        transform: tilt.active ? 'translateZ(20px)' : 'translateZ(0px)',
        transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      <img
        src={imgSrc}
        alt={imgAlt}
        loading="eager"
        className={`h-full w-full ${isContained ? 'object-contain p-2' : 'object-cover object-center'} transition-transform duration-500 group-hover:scale-[1.03]`}
      />
    </div>
  );

  return (
    <div style={{ perspective: '1000px' }} className="h-full">
      <a
        ref={cardRef}
        href={`/projects/${slug}`}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{
          transformStyle: 'preserve-3d',
          transform: tilt.active
            ? `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`
            : 'rotateX(0deg) rotateY(0deg)',
          transition: tilt.active
            ? 'transform 90ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 250ms ease'
            : 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 250ms ease',
        }}
        className={`group relative overflow-hidden rounded-2xl border border-[#DCE5F0] bg-white shadow-2xs transition-colors hover:border-[#93B4E8] hover:shadow-xl hover:shadow-blue-950/10 ${
          wide ? 'grid lg:grid-cols-2' : 'flex h-full flex-col'
        }`}
      >
        {/* Dynamic Gradient Mesh Hover Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(420px circle at ${tilt.mx}% ${tilt.my}%, rgba(29, 78, 216, 0.08), rgba(56, 189, 248, 0.05) 35%, transparent 65%)`,
          }}
        />

        {wide ? (
          reversed ? (
            <>
              {imageBlock}
              {copyBlock}
            </>
          ) : (
            <>
              {copyBlock}
              {imageBlock}
            </>
          )
        ) : (
          <>
            {imageBlock}
            {copyBlock}
          </>
        )}
      </a>
    </div>
  );
}
