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
    <Carousel options={{ loop: true, align: 'start' }} isScale={false} className="mt-6 w-full">
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#64748B]">
          <span data-en>Interactive Screen Carousel (Drag or Click)</span>
          <span data-zh>界面交互轮播（支持左右拖拽或按键切换）</span>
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

      <SliderContainer className="-ml-4 flex">
        {slides.map((s) => (
          <Slider
            key={s.src}
            className={
              s.isPhone
                ? 'pl-4 basis-[76%] sm:basis-1/2 lg:basis-1/3'
                : 'pl-4 basis-[92%] sm:basis-[82%]'
            }
          >
            <figure
              data-zoom
              data-caption-en={s.captionEn}
              data-caption-zh={s.captionZh}
              className="group flex h-full cursor-zoom-in flex-col justify-between overflow-hidden rounded-2xl border border-[#DCE5F0] bg-white p-3.5 shadow-2xs transition-colors hover:border-[#93B4E8]"
            >
              <div
                className={`flex items-center justify-center overflow-hidden rounded-xl ${
                  s.isPhone ? 'bg-[#F8FAFC] p-3' : 'bg-[#F8FAFC]'
                }`}
              >
                <img
                  src={s.src}
                  alt={s.captionEn}
                  className={
                    s.isPhone
                      ? 'max-h-[360px] w-auto rounded-[16px] border border-[#DCE5F0] object-contain shadow-xs transition-transform duration-300 group-hover:scale-[1.015]'
                      : 'max-h-[420px] w-full rounded-lg object-contain transition-transform duration-300 group-hover:scale-[1.015]'
                  }
                />
              </div>
              <figcaption className="mt-3 px-1 text-xs leading-relaxed text-[#334155]">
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
