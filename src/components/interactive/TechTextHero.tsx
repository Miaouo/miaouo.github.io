import { useEffect, useRef, useState } from 'react';
import TechText from './TechText';

export function TechTextHero() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [fontSize, setFontSize] = useState(56);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const sync = () => {
      const w = el.clientWidth;
      if (w > 0) {
        setFontSize(Math.max(46, Math.min(82, Math.floor(w / 6.5))));
      }
    };
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={wrapRef}
      className="relative h-[78px] w-full select-none sm:h-[96px] lg:h-[110px]"
      aria-label="MIA WANG Interactive Vector Display"
    >
      <TechText
        text="MIA WANG"
        fontFamily="Space Grotesk, Inter, sans-serif"
        fontWeight={700}
        fontSize={fontSize}
        letterSpacing={-0.04}
        color="#0F172A"
        accentColor="#1D4ED8"
        align="left"
        reach={130}
        dashLength={4}
        dashGap={2.5}
        strokeWidth={1.35}
        labels={true}
        selection={true}
        draggable={true}
        guides={true}
        intro="none"
        className="h-full w-full"
      />
    </div>
  );
}
