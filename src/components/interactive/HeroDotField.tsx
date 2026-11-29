import DotGrid from './DotGrid';

export function HeroDotField() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <DotGrid
        dotSize={4.5}
        gap={26}
        shape="circle"
        baseColor="#CBD5E1"
        activeColor="#1D4ED8"
        proximity={145}
        strength={0.22}
        shockRadius={230}
        shockStrength={4}
        clickShock={true}
        opacity={0.78}
        fade={0.18}
        intro={true}
        className="h-full w-full"
      />
    </div>
  );
}
