import { useRef } from 'react';
import SpotlightCard from './SpotlightCard';
import { TimelineAnimation } from '@/components/ui/timeline-animation';

export interface InfoGridItem {
  titleEn: string;
  titleZh: string;
  detailEn: string;
  detailZh: string;
}

interface SpotlightInfoGridProps {
  items: InfoGridItem[];
  accentTitle?: boolean;
  className?: string;
}

const itemVariants = {
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      delay: Math.min(i * 0.09, 0.36),
      duration: 0.42,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
  hidden: {
    opacity: 0,
    y: 14,
    filter: 'blur(6px)',
  },
};

export function SpotlightInfoGrid({
  items,
  accentTitle = false,
  className = 'mt-5',
}: SpotlightInfoGridProps) {
  const wrapRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={wrapRef} className={`${className} grid gap-4 sm:grid-cols-3`.trim()}>
      {items.map((item, idx) => (
        <TimelineAnimation
          key={item.titleEn}
          as="div"
          animationNum={idx}
          timelineRef={wrapRef}
          customVariants={itemVariants}
          className="h-full"
        >
          <SpotlightCard
            theme="light"
            spotlightColor="#1D4ED8"
            spotlightSize={250}
            proximity={120}
            borderGlow={0.85}
            className="h-full rounded-2xl border border-[#DCE5F0] bg-white p-5"
          >
            <h3
              className={`font-display text-sm font-bold ${
                accentTitle ? 'text-[#1D4ED8]' : 'text-[#0F172A]'
              }`}
            >
              <span data-en>{item.titleEn}</span>
              <span data-zh>{item.titleZh}</span>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#334155]">
              <span data-en>{item.detailEn}</span>
              <span data-zh>{item.detailZh}</span>
            </p>
          </SpotlightCard>
        </TimelineAnimation>
      ))}
    </div>
  );
}
