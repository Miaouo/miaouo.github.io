import { useRef } from 'react';
import SpotlightCard from './SpotlightCard';
import { TimelineAnimation } from '@/components/ui/timeline-animation';

export interface PersonalNoteItem {
  emoji: string;
  labelEn: string;
  labelZh: string;
  detailEn: string;
  detailZh: string;
}

export interface ToolboxGroupItem {
  titleEn: string;
  titleZh: string;
  items: string[];
}

interface AboutNotesProps {
  notes: PersonalNoteItem[];
}

interface AboutToolboxProps {
  groups: ToolboxGroupItem[];
}

const cardRevealVariants = {
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      delay: Math.min(i * 0.08, 0.4),
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
  hidden: {
    opacity: 0,
    y: 16,
    filter: 'blur(6px)',
  },
};

export function AboutNotesGrid({ notes }: AboutNotesProps) {
  const wrapRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={wrapRef} className="mt-5 grid gap-4 sm:grid-cols-2">
      {notes.map((note, idx) => (
        <TimelineAnimation
          key={note.labelEn}
          as="div"
          animationNum={idx}
          timelineRef={wrapRef}
          customVariants={cardRevealVariants}
          className="h-full"
        >
          <SpotlightCard
            theme="light"
            spotlightColor="#1D4ED8"
            spotlightSize={280}
            proximity={120}
            borderGlow={0.85}
            className="h-full rounded-2xl border border-[#DCE5F0] bg-white/95 p-5"
          >
            <div className="flex gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EDF3F9] text-lg">
                {note.emoji}
              </span>
              <div>
                <h3 className="font-display text-base font-bold text-[#0F172A]">
                  <span data-en>{note.labelEn}</span>
                  <span data-zh>{note.labelZh}</span>
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                  <span data-en>{note.detailEn}</span>
                  <span data-zh>{note.detailZh}</span>
                </p>
              </div>
            </div>
          </SpotlightCard>
        </TimelineAnimation>
      ))}
    </div>
  );
}

export function AboutToolboxGrid({ groups }: AboutToolboxProps) {
  const wrapRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={wrapRef} className="mt-4 grid gap-4 md:grid-cols-3">
      {groups.map((grp, idx) => (
        <TimelineAnimation
          key={grp.titleEn}
          as="div"
          animationNum={idx}
          timelineRef={wrapRef}
          customVariants={cardRevealVariants}
          className="h-full"
        >
          <SpotlightCard
            theme="light"
            spotlightColor="#1D4ED8"
            spotlightSize={260}
            proximity={120}
            borderGlow={0.85}
            className="h-full rounded-2xl border border-[#DCE5F0] bg-white p-5"
          >
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0F172A]">
              <span data-en>{grp.titleEn}</span>
              <span data-zh>{grp.titleZh}</span>
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {grp.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#DCE5F0] bg-[#F6F9FC] px-3 py-1 font-mono text-[11px] text-[#334155]"
                >
                  {item}
                </span>
              ))}
            </div>
          </SpotlightCard>
        </TimelineAnimation>
      ))}
    </div>
  );
}
