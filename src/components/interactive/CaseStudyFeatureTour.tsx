import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

export interface TourFeatureItem {
  titleEn: string;
  titleZh: string;
  detailEn: string;
  detailZh: string;
}

export interface TourSlideItem {
  src: string;
  captionEn: string;
  captionZh: string;
}

interface CaseStudyFeatureTourProps {
  features: TourFeatureItem[];
  slides: TourSlideItem[];
  fallbackImg: string;
  fallbackAlt: string;
}

export function CaseStudyFeatureTour({
  features,
  slides,
  fallbackImg,
  fallbackAlt,
}: CaseStudyFeatureTourProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  if (!features.length) return null;

  const slideCount = slides.length;
  const activeSlide =
    slideCount > 0
      ? slides[activeIdx % slideCount]
      : { src: fallbackImg, captionEn: fallbackAlt, captionZh: fallbackAlt };

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[0.46fr_0.54fr] lg:gap-12">
      <div className="min-w-0">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#0284C7]">
          <span data-en>03 · System &amp; Feature Tour</span>
          <span data-zh>03 · 核心方案与交互导览</span>
        </p>
        <h2 className="mt-2 font-display text-4xl leading-[1.02] font-bold tracking-[-0.03em] text-[#0F172A] sm:text-5xl">
          <span data-en>
            What We
            <br />
            Made
          </span>
          <span data-zh>
            系统功能
            <br />
            分步导览
          </span>
        </h2>

        <ol className="mt-7 space-y-2.5" role="tablist" aria-label="Feature walkthrough tabs">
          {features.map((feat, idx) => {
            const active = idx === activeIdx;
            return (
              <li key={feat.titleEn}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveIdx(idx)}
                  className={`w-full rounded-2xl border p-4 text-left transition-all duration-200 sm:p-5 ${
                    active
                      ? 'border-[#1D4ED8] bg-[#EDF3F9]/85 shadow-xs'
                      : 'border-[#DCE5F0] bg-white hover:border-[#93B4E8] hover:bg-[#F8FAFC]'
                  }`}
                >
                  <div className="flex items-baseline gap-3">
                    <span
                      className={`font-mono text-xs font-semibold ${
                        active ? 'text-[#1D4ED8]' : 'text-[#94A3B8]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-base font-bold text-[#0F172A]">
                        <span data-en>{feat.titleEn}</span>
                        <span data-zh>{feat.titleZh}</span>
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                        <span data-en>{feat.detailEn}</span>
                        <span data-zh>{feat.detailZh}</span>
                      </p>
                    </div>
                  </div>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="mt-5 flex items-center gap-3">
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-[#E2E8F0]">
            <div
              className="h-full rounded-full bg-[#1D4ED8] transition-all duration-300"
              style={{ width: `${((activeIdx + 1) / features.length) * 100}%` }}
            />
          </div>
          <span className="font-mono text-[11px] font-medium text-[#64748B]">
            0{activeIdx + 1} / 0{features.length}
          </span>
        </div>
      </div>

      <div className="min-w-0 lg:sticky lg:top-24">
        <AnimatePresence mode="wait">
          <motion.figure
            key={`${activeIdx}-${activeSlide.src}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            data-zoom
            data-caption-en={activeSlide.captionEn}
            data-caption-zh={activeSlide.captionZh}
            className="mx-auto w-fit max-w-full cursor-zoom-in overflow-hidden rounded-2xl border border-[#DCE5F0] bg-[#F8FAFC] p-3 shadow-sm sm:p-4"
          >
            <div className="flex items-center justify-center overflow-hidden rounded-xl bg-white p-1.5">
              <img
                src={activeSlide.src}
                alt={activeSlide.captionEn}
                className="max-h-[380px] w-auto max-w-full rounded-lg object-contain sm:max-h-[460px]"
              />
            </div>
            <figcaption className="mt-3 max-w-[440px] px-1 text-xs leading-relaxed text-[#334155]">
              <span data-en>{activeSlide.captionEn}</span>
              <span data-zh>{activeSlide.captionZh}</span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
    </div>
  );
}
