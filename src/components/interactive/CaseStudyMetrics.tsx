import { motion } from 'motion/react';
import CountUp from './CountUp';
import SpotlightCard from './SpotlightCard';

export interface MetricItem {
  value: string;
  labelEn: string;
  labelZh: string;
}

interface CaseStudyMetricsProps {
  items: MetricItem[];
}

function parseNumericMetric(raw: string): { to: number; decimals: number; suffix: string } | null {
  const m = /^(\d+(?:\.\d+)?)(%|\s+[A-Za-z]+)?$/.exec(raw.trim());
  if (!m) return null;
  const numStr = m[1];
  const dotIdx = numStr.indexOf('.');
  const decimals = dotIdx >= 0 ? numStr.length - dotIdx - 1 : 0;
  return {
    to: Number(numStr),
    decimals,
    suffix: m[2] || '',
  };
}

export function CaseStudyMetrics({ items }: CaseStudyMetricsProps) {
  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-3">
      {items.map((m) => {
        const parsed = parseNumericMetric(m.value);
        return (
          <SpotlightCard
            key={m.value + m.labelEn}
            theme="light"
            spotlightColor="#1D4ED8"
            spotlightSize={230}
            proximity={110}
            borderGlow={0.85}
            className="rounded-2xl border border-[#DCE5F0] bg-white p-4"
          >
            <p className="font-display text-2xl font-bold text-[#1D4ED8]">
              {parsed ? (
                <CountUp
                  to={parsed.to}
                  from={0}
                  decimals={parsed.decimals}
                  suffix={parsed.suffix}
                  duration={1.1}
                  mode="roll"
                  trigger="view"
                  replayOnHover={true}
                />
              ) : (
                <motion.span
                  initial={{ opacity: 0, y: 6 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block"
                >
                  {m.value}
                </motion.span>
              )}
            </p>
            <p className="mt-1 text-xs leading-snug text-[#64748B]">
              <span data-en>{m.labelEn}</span>
              <span data-zh>{m.labelZh}</span>
            </p>
          </SpotlightCard>
        );
      })}
    </div>
  );
}
