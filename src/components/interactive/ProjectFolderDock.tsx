import { useEffect, useRef, useState } from 'react';
import FolderFloat from './FolderFloat';

export function ProjectFolderDock() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const sync = () => {
      setCompact(el.clientWidth > 0 && el.clientWidth < 340);
    };
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const items = [
    { label: '01 MuMate', value: '/projects/mumate' },
    { label: '02 CleanZone', value: '/projects/cleanzone-insight' },
    { label: '03 MoonPhase', value: '/projects/moonphase' },
    { label: '04 FitRealm', value: '/projects/fitrealm' },
    { label: '05 PARKIO', value: '/projects/parkio' },
    { label: '06 Fire VR', value: '/projects/campus-fire-vr' },
  ];

  return (
    <div
      ref={stageRef}
      className="relative mt-2 flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#C9DCF8]/90 bg-gradient-to-br from-[#EAF2FF] via-[#F2F7FF] to-[#DCEAFE]/90 px-3 pt-7 pb-4"
    >
      {/* Subtle Blueprint Grid + Cobalt Glow Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(29,78,216,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(29,78,216,0.06)_1px,transparent_1px)] bg-[size:20px_20px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 left-1/2 h-44 w-64 -translate-x-1/2 rounded-full bg-[#60A5FA]/25 blur-2xl"
      />

      <div className="relative z-10 flex w-full items-center justify-between px-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#64748B]">
        <span>ARCHIVE · 01—06</span>
        <span className="text-[#1D4ED8]/80">PHYSICS DOCK</span>
      </div>

      <div className="relative z-10 flex h-[304px] w-full items-end justify-center overflow-visible sm:h-[320px]">
        <FolderFloat
          items={items}
          label="2025 → 2023"
          sublabel="6 WORKS"
          trigger="hover"
          closeOnSelect={false}
          physics={true}
          drift={0.25}
          folderColor="#1D4ED8"
          frontColor="#2563EB"
          paperColor="#E0ECFF"
          itemColor="#FFFFFF"
          itemTextColor="#0F172A"
          labelColor="#FFFFFF"
          width={compact ? 216 : 256}
          height={compact ? 150 : 174}
          radius={compact ? 16 : 18}
          spread={compact ? 122 : 148}
          lift={compact ? 20 : 24}
          onSelect={(slugPath) => {
            if (slugPath) window.location.href = slugPath;
          }}
        />
      </div>

      <p className="relative z-10 mt-3 text-center font-mono text-[11px] text-[#475569]">
        <span data-en>Hover &amp; drag floating chips or click any project ↗</span>
        <span data-zh>悬停展开文件夹 · 可拖拽小卡片或点击直达项目 ↗</span>
      </p>
    </div>
  );
}
