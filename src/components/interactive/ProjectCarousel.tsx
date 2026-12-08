import React, { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { useLang } from '../../lib/useLang';

export interface CarouselSlide {
  src: string;
  captionEn: string;
  captionZh: string;
}

interface Props {
  slides: CarouselSlide[];
  accentColor?: string;
  dark?: boolean;
}

export function ProjectCarousel({ slides, accentColor = '#141413', dark = false }: Props) {
  const lang = useLang();
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'center' });
  const [selected, setSelected] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelected(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi, onSelect]);

  const prev = () => emblaApi?.scrollPrev();
  const next = () => emblaApi?.scrollNext();

  if (!slides.length) return null;
  const cur = slides[selected] || slides[0];

  return (
    <div
      className={`overflow-hidden rounded-2xl border p-4 sm:p-5 ${
        dark ? 'border-white/15 bg-[#1B1917] text-white' : 'border-black/10 bg-[#FAF9F6] text-[#141413]'
      }`}
    >
      <div className="overflow-hidden rounded-xl" ref={emblaRef}>
        <div className="flex items-center">
          {slides.map((s, i) => (
            <div key={`${s.src}-${i}`} className="min-w-0 flex-[0_0_100%] px-1">
              <div
                data-zoom
                data-caption-en={s.captionEn}
                data-caption-zh={s.captionZh}
                className={`group relative flex min-h-[260px] cursor-zoom-in items-center justify-center overflow-hidden rounded-xl p-3 sm:p-4 ${
                  dark ? 'bg-[#121110]' : 'bg-[#F3F2EE]'
                }`}
              >
                <img
                  src={s.src}
                  alt={s.captionEn}
                  loading="lazy"
                  decoding="async"
                  className="mx-auto max-h-[600px] w-auto max-w-full rounded-lg bg-white object-contain shadow-sm transition-transform duration-300 group-hover:scale-[1.01]"
                />
                <span
                  className={`pointer-events-none absolute top-3 right-3 rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold opacity-80 transition-opacity group-hover:opacity-100 ${
                    dark ? 'bg-black/70 text-white' : 'bg-[#141413]/80 text-white'
                  }`}
                >
                  {lang === 'zh' ? '点击放大原图' : 'Click to Zoom'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Caption & Prev/Next Controls */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1">
        <p className={`text-xs leading-snug sm:text-sm ${dark ? 'text-zinc-200' : 'text-[#3E3D39]'}`}>
          <span className="mr-2 font-mono font-bold" style={{ color: accentColor }}>
            {String(selected + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
          </span>
          {lang === 'zh' ? cur.captionZh : cur.captionEn}
        </p>

        {slides.length > 1 && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous slide"
              className={`h-8 w-8 rounded-full border text-xs transition-colors ${
                dark
                  ? 'border-white/20 bg-white/10 text-white hover:bg-white hover:text-black'
                  : 'border-black/15 bg-white text-[#141413] hover:bg-[#141413] hover:text-white'
              }`}
            >
              ←
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next slide"
              className={`h-8 w-8 rounded-full border text-xs transition-colors ${
                dark
                  ? 'border-white/20 bg-white/10 text-white hover:bg-white hover:text-black'
                  : 'border-black/15 bg-white text-[#141413] hover:bg-[#141413] hover:text-white'
              }`}
            >
              →
            </button>
          </div>
        )}
      </div>

      {/* Interactive Thumbnail Strip */}
      {slides.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {slides.map((s, idx) => {
            const isSel = idx === selected;
            return (
              <button
                key={`thumb-${s.src}-${idx}`}
                type="button"
                onClick={() => emblaApi?.scrollTo(idx)}
                className={`h-14 w-16 shrink-0 overflow-hidden rounded-lg border-2 p-0.5 transition-all ${
                  dark ? 'bg-black/40' : 'bg-white'
                } ${
                  isSel ? 'scale-105 opacity-100' : 'border-transparent opacity-60 hover:opacity-95'
                }`}
                style={{ borderColor: isSel ? accentColor : 'transparent' }}
                aria-label={`Slide ${idx + 1}`}
              >
                <img src={s.src} alt="" loading="lazy" decoding="async" className="h-full w-full rounded object-contain" />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
