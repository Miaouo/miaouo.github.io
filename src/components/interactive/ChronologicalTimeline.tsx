import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { TimelineAnimation } from '@/components/ui/timeline-animation';

export interface TimelineEntry {
  badge: string;
  period: string;
  titleEn: string;
  titleZh: string;
  subtitleEn: string;
  subtitleZh: string;
  detailEn: string;
  detailZh: string;
  href?: string;
}

interface ChronologicalTimelineProps {
  items: TimelineEntry[];
}

export function ChronologicalTimeline({ items }: ChronologicalTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 75%'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  const revealVariants = {
    visible: (i: number) => ({
      filter: 'blur(0px)',
      y: 0,
      opacity: 1,
      transition: {
        delay: Math.min(i * 0.12, 0.55),
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    }),
    hidden: {
      filter: 'blur(8px)',
      y: 18,
      opacity: 0,
    },
  };

  return (
    <div ref={containerRef} className="relative pl-7 sm:pl-9">
      {/* Static rail track + animated cobalt beam */}
      <div className="pointer-events-none absolute top-3 bottom-4 left-2.5 w-[2px] rounded-full bg-[#DCE5F0] sm:left-3">
        <motion.div
          style={{ scaleY: smoothProgress, transformOrigin: 'top' }}
          className="h-full w-full rounded-full bg-gradient-to-b from-[#1D4ED8] via-[#0284C7] to-[#38BDF8]"
        />
      </div>

      <div className="space-y-4">
        {items.map((item, idx) => {
          const cardBody = (
            <div className="group rounded-2xl border border-[#DCE5F0] bg-white p-5 transition-all hover:border-[#93B4E8] hover:shadow-md sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="rounded-full bg-[#EDF3F9] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#1D4ED8]">
                    {item.badge}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#64748B]">
                    <span data-en>{item.subtitleEn}</span>
                    <span data-zh>{item.subtitleZh}</span>
                  </span>
                </div>
                <span className="font-mono text-xs font-medium text-[#1D4ED8]">{item.period}</span>
              </div>

              <div className="mt-2.5 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-lg font-bold text-[#0F172A] transition-colors group-hover:text-[#1D4ED8] sm:text-xl">
                  <span data-en>{item.titleEn}</span>
                  <span data-zh>{item.titleZh}</span>
                </h3>
                {item.href && (
                  <span className="shrink-0 font-mono text-xs font-semibold text-[#1D4ED8] opacity-75 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100">
                    ↗
                  </span>
                )}
              </div>

              <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                <span data-en>{item.detailEn}</span>
                <span data-zh>{item.detailZh}</span>
              </p>
            </div>
          );

          return (
            <div key={`${item.badge}-${item.titleEn}`} className="relative">
              {/* Timeline node dot */}
              <span
                aria-hidden="true"
                className="absolute top-6 -left-[25px] h-3 w-3 rounded-full border-2 border-[#1D4ED8] bg-[#F6F9FC] shadow-xs sm:-left-[31px]"
              />
              <TimelineAnimation
                animationNum={idx}
                timelineRef={containerRef}
                customVariants={revealVariants}
              >
                {item.href ? (
                  <a href={item.href} className="block">
                    {cardBody}
                  </a>
                ) : (
                  cardBody
                )}
              </TimelineAnimation>
            </div>
          );
        })}
      </div>
    </div>
  );
}
