import { useState } from 'react';

interface BeforeAfterCompareProps {
  labelEn: string;
  labelZh: string;
  beforeImg: string;
  afterImg: string;
}

export function BeforeAfterCompare({
  labelEn,
  labelZh,
  beforeImg,
  afterImg,
}: BeforeAfterCompareProps) {
  const [mode, setMode] = useState<'slider' | 'split'>('slider');
  const [pos, setPos] = useState(50);

  return (
    <div className="mt-4">
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] text-[#64748B]">
          <span data-en>
            {mode === 'slider' ? 'Drag slider to compare Before / After' : 'Click either frame to zoom in'}
          </span>
          <span data-zh>
            {mode === 'slider' ? '拖动滑杆直观对比前后改版变化' : '点击任意画面可放大查看细节'}
          </span>
        </span>
        <div className="inline-flex rounded-full border border-[#DCE5F0] bg-[#F6F9FC] p-0.5 font-mono text-[11px]">
          <button
            type="button"
            onClick={() => setMode('slider')}
            className={`rounded-full px-3 py-1 transition-colors ${
              mode === 'slider' ? 'bg-[#1D4ED8] text-white' : 'text-[#64748B] hover:text-[#0F172A]'
            }`}
          >
            <span data-en>Interactive Slider</span>
            <span data-zh>滑杆对比</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('split')}
            className={`rounded-full px-3 py-1 transition-colors ${
              mode === 'split' ? 'bg-[#1D4ED8] text-white' : 'text-[#64748B] hover:text-[#0F172A]'
            }`}
          >
            <span data-en>Side-by-Side</span>
            <span data-zh>并排对照</span>
          </button>
        </div>
      </div>

      {mode === 'slider' ? (
        <div className="relative aspect-[16/10] w-full select-none overflow-hidden rounded-xl border border-[#DCE5F0] bg-white">
          <img
            src={afterImg}
            alt={`${labelEn} — After`}
            draggable={false}
            className="h-full w-full object-contain p-2"
          />

          <div
            className="pointer-events-none absolute inset-0 bg-white"
            style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          >
            <img
              src={beforeImg}
              alt={`${labelEn} — Before`}
              draggable={false}
              className="h-full w-full object-contain p-2"
            />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-[#1D4ED8]"
            style={{ left: `${pos}%` }}
          >
            <div className="absolute top-1/2 left-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#1D4ED8] font-mono text-xs font-bold text-white shadow-md">
              ↔
            </div>
          </div>

          <span className="pointer-events-none absolute top-2.5 left-2.5 z-10 rounded-full bg-[#0F172A]/80 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
            Before
          </span>
          <span className="pointer-events-none absolute top-2.5 right-2.5 z-10 rounded-full bg-[#1D4ED8]/90 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
            After
          </span>

          <input
            type="range"
            min={0}
            max={100}
            value={pos}
            onChange={(e) => setPos(Number(e.target.value))}
            aria-label={`${labelEn || labelZh} Before and After comparison slider`}
            className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
          />
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          <figure
            data-zoom
            data-caption={`${labelEn} — Before`}
            className="overflow-hidden rounded-xl border border-[#DCE5F0] bg-[#F8FAFC] p-2"
          >
            <div className="aspect-[16/10] w-full overflow-hidden rounded-lg bg-white">
              <img src={beforeImg} alt={`${labelEn} — Before`} className="h-full w-full object-contain" />
            </div>
          </figure>
          <figure
            data-zoom
            data-caption={`${labelEn} — After`}
            className="overflow-hidden rounded-xl border border-[#DCE5F0] bg-[#F8FAFC] p-2"
          >
            <div className="aspect-[16/10] w-full overflow-hidden rounded-lg bg-white">
              <img src={afterImg} alt={`${labelEn} — After`} className="h-full w-full object-contain" />
            </div>
          </figure>
        </div>
      )}
    </div>
  );
}
