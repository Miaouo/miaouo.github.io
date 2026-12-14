import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  Carousel,
  SliderContainer,
  Slider,
  SliderPrevButton,
  SliderNextButton,
  SliderDotButton,
  SliderSnapDisplay,
} from '@/components/ui/carousel';

export interface CarouselSlide {
  src: string;
  captionEn: string;
  captionZh: string;
  isPhone?: boolean;
}

interface ShowcaseCarouselProps {
  slides: CarouselSlide[];
}

export function ShowcaseCarousel({ slides }: ShowcaseCarouselProps) {
  if (!slides.length) return null;

  return (
    <Carousel
      options={{ loop: false, align: 'start', containScroll: 'trimSnaps' }}
      isScale={false}
      className="mt-8 w-full"
    >
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#64748B]">
          <span data-en>Interactive Screen Carousel · Adaptive Fit (Drag or Click)</span>
          <span data-zh>界面交互轮播 · 自适应原图比例（支持拖拽与点击放大）</span>
        </p>
        <div className="flex items-center gap-2">
          <SliderSnapDisplay className="mr-2 font-mono text-xs text-[#64748B] mix-blend-normal" />
          <SliderPrevButton
            aria-label="Previous slide"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DCE5F0] bg-white text-[#334155] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
          </SliderPrevButton>
          <SliderNextButton
            aria-label="Next slide"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DCE5F0] bg-white text-[#334155] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] disabled:opacity-40"
          >
            <ChevronRight className="h-4 w-4" />
          </SliderNextButton>
        </div>
      </div>

      <SliderContainer className="-ml-4 flex items-stretch">
        {slides.map((s) => (
          <Slider
            key={s.src}
            className="pl-4 basis-auto shrink-0 max-w-[86vw] sm:max-w-[680px]"
          >
            <figure
              data-zoom
              data-caption-en={s.captionEn}
              data-caption-zh={s.captionZh}
              className="group flex h-full w-fit max-w-full cursor-zoom-in flex-col justify-between overflow-hidden rounded-2xl border border-[#DCE5F0] bg-white p-3 shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#93B4E8] hover:shadow-md"
            >
              <div className="flex min-w-[184px] items-center justify-center overflow-hidden rounded-xl bg-[#F8FAFC] p-1">
                <img
                  src={s.src}
                  alt={s.captionEn}
                  className="h-[240px] w-auto max-w-[80vw] rounded-lg object-contain transition-transform duration-300 group-hover:scale-[1.015] sm:h-[340px] sm:max-w-[640px] lg:h-[390px]"
                />
              </div>
              <figcaption className="mt-2.5 w-0 min-w-full px-1 text-xs leading-relaxed text-[#334155]">
                <span data-en>{s.captionEn}</span>
                <span data-zh>{s.captionZh}</span>
              </figcaption>
            </figure>
          </Slider>
        ))}
      </SliderContainer>

      <div className="mt-4 flex justify-center">
        <SliderDotButton activeClass="bg-[#1D4ED8]" />
      </div>
    </Carousel>
  );
}
