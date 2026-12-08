import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import type { IterationStage, ProjectIteration, ProjectTheme } from '../../data/projects';
import { ProjectCarousel } from './ProjectCarousel';
import { BusRhinoEvolutionStepper, MoonPhaseEthicalRoadmap } from './ProjectWorldStages';
import { useLang } from '../../lib/useLang';

interface Props {
  slug?: string;
  iterations: ProjectIteration[];
  theme: ProjectTheme;
}

const STAGES: { id: 'all' | IterationStage; en: string; zh: string }[] = [
  { id: 'all', en: 'All', zh: '全部' },
  { id: 'early', en: '01 Research & Concepts', zh: '01 调研与概念' },
  { id: 'testing', en: '02 Testing & Pivots', zh: '02 测试与重构' },
  { id: 'final', en: '03 Refinements', zh: '03 细化与演进' },
];

export function ProcessArchiveView({ slug, iterations, theme }: Props) {
  const lang = useLang();
  const [stage, setStage] = useState<'all' | IterationStage>('all');

  const visible = stage === 'all' ? iterations : iterations.filter((i) => i.stage === stage);
  const dark = Boolean(theme.isDark);

  return (
    <div>
      {/* Animated Stage Filter */}
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter process stages">
        {STAGES.map((s) => {
          const active = stage === s.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setStage(s.id)}
              className="rounded-full border px-4 py-1.5 font-mono text-xs font-medium transition-all"
              style={{
                backgroundColor: active ? theme.primary : theme.surface,
                color: active ? theme.primaryInk : theme.ink,
                borderColor: active ? theme.primary : theme.border,
              }}
            >
              {lang === 'zh' ? s.zh : s.en}
            </button>
          );
        })}
      </div>

      {/* Slider-Free Editorial Blocks */}
      <AnimatePresence mode="wait">
        <motion.div
          key={stage}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-8"
        >
          {visible.map((it, idx) => (
            <section
              key={`${it.stage}-${idx}`}
              className="rounded-3xl border p-6 sm:p-8"
              style={{ borderColor: theme.border, backgroundColor: theme.surface }}
            >
              <div className="mb-5">
                <span
                  className="inline-block rounded-full px-3 py-1 font-mono text-[11px] font-semibold"
                  style={{ backgroundColor: theme.accent, color: theme.ink }}
                >
                  {lang === 'zh' ? it.label.zh : it.label.en}
                </span>

                <p className="mt-3 text-base font-medium leading-relaxed" style={{ color: theme.ink }}>
                  {lang === 'zh' ? it.summary.zh : it.summary.en}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed" style={{ color: theme.muted }}>
                  {lang === 'zh' ? it.evidence.zh : it.evidence.en}
                </p>
              </div>

              {it.videos && it.videos.length > 0 && (
                <div className={`mb-6 grid gap-4 ${it.videos.length > 1 ? 'md:grid-cols-2' : 'grid-cols-1'}`}>
                  {it.videos.map((v) => (
                    <figure
                      key={v.src}
                      className="overflow-hidden rounded-2xl border p-2.5"
                      style={{ borderColor: theme.border, backgroundColor: theme.bg }}
                    >
                      <video
                        src={v.src}
                        poster={v.poster}
                        controls
                        muted
                        playsInline
                        preload="metadata"
                        className="aspect-video w-full rounded-xl bg-black"
                      />
                      <figcaption className="mt-2 px-1 font-mono text-xs" style={{ color: theme.muted }}>
                        {lang === 'zh' ? v.captionZh : v.captionEn}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              )}

              {it.images.length > 1 ? (
                <ProjectCarousel
                  slides={it.images}
                  accentColor={theme.primary}
                  dark={dark}
                />
              ) : it.images.length === 1 ? (
                <figure
                  data-zoom
                  data-caption-en={it.images[0].captionEn}
                  data-caption-zh={it.images[0].captionZh}
                  className="overflow-hidden rounded-2xl border p-3"
                  style={{ borderColor: theme.border, backgroundColor: theme.bg }}
                >
                  <div className="flex justify-center rounded-xl bg-white/95 p-2">
                    <img
                      src={it.images[0].src}
                      alt={it.images[0].captionEn}
                      loading="lazy"
                      decoding="async"
                      className="max-h-[620px] w-auto max-w-full rounded-lg object-contain"
                    />
                  </div>
                  <figcaption className="mt-2.5 px-1 font-mono text-xs" style={{ color: theme.muted }}>
                    {lang === 'zh' ? it.images[0].captionZh : it.images[0].captionEn}
                  </figcaption>
                </figure>
              ) : null}
            </section>
          ))}

          {/* Interactive Rhino 3D 4-Stage Color & Form Evolution (Defaults to Stage 01 Pure White!) */}
          {slug === 'bus-station' && (stage === 'all' || stage === 'final') && (
            <BusRhinoEvolutionStepper />
          )}

          {/* MoonPhase 6-Step Ethical Co-Design Roadmap (Moved cleanly into Iterations!) */}
          {slug === 'moonphase' && (stage === 'all' || stage === 'final') && (
            <MoonPhaseEthicalRoadmap />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
