import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ParallaxBentoCard } from './ParallaxBentoCard';

export interface ProjectGridItem {
  slug: string;
  order: string;
  year: string;
  filterGroup: 'mobile' | 'data' | 'experience';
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
}

interface ProjectsInteractiveGridProps {
  items: ProjectGridItem[];
}

const FILTERS = [
  { id: 'all', en: 'All (6)', zh: '全部 (6)' },
  { id: 'mobile', en: 'Mobile & Multi-Device', zh: '移动与跨端' },
  { id: 'data', en: 'Data & Web', zh: '数据与网页' },
  { id: 'experience', en: 'Co-Design & VR', zh: '共创与 VR' },
] as const;

export function ProjectsInteractiveGrid({ items }: ProjectsInteractiveGridProps) {
  const [active, setActive] = useState<'all' | 'mobile' | 'data' | 'experience'>('all');

  const filtered = active === 'all' ? items : items.filter((it) => it.filterGroup === active);

  return (
    <div>
      <div
        className="mt-6 flex flex-wrap gap-2"
        role="group"
        aria-label="Filter projects"
      >
        {FILTERS.map((f) => {
          const isCurrent = active === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setActive(f.id)}
              className={`relative rounded-full px-4 py-1.5 font-mono text-xs font-medium transition-colors ${
                isCurrent
                  ? 'text-white'
                  : 'border border-[#DCE5F0] bg-white text-[#334155] hover:border-[#1D4ED8] hover:text-[#1D4ED8]'
              }`}
            >
              {isCurrent && (
                <motion.span
                  layoutId="activeFilterPill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[#1D4ED8]"
                />
              )}
              <span className="relative z-10">
                <span data-en>{f.en}</span>
                <span data-zh>{f.zh}</span>
              </span>
            </button>
          );
        })}
      </div>

      <motion.div
        layout
        className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((item) => (
            <motion.div
              key={item.slug}
              layout
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="min-w-0"
            >
              <ParallaxBentoCard
                slug={item.slug}
                order={item.order}
                year={item.year}
                titleEn={item.titleEn}
                titleZh={item.titleZh}
                taglineEn={item.taglineEn}
                taglineZh={item.taglineZh}
                categoryEn={item.categoryEn}
                categoryZh={item.categoryZh}
                roleEn={item.roleEn}
                roleZh={item.roleZh}
                imgSrc={item.imgSrc}
                imgAlt={item.imgAlt}
                badgeEn={item.badgeEn}
                badgeZh={item.badgeZh}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
