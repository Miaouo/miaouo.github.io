import ScrollVelocity from './ScrollVelocity';

export function VelocityMarquee() {
  return (
    <ScrollVelocity
      texts={[
        '01 MUMATE · 02 CLEANZONE INSIGHT · 03 MOONPHASE · 04 FITREALM · 05 PARKIO · 06 CAMPUS FIRE VR · INTERACTION DESIGN · SYDNEY',
      ]}
      velocity={38}
      numCopies={4}
      skewWithVelocity={2.5}
      pauseOnHover={true}
      fontSize={12}
      fontWeight={600}
      color="#64748B"
      className="border-b border-[#DCE5F0]/80 bg-white/85 py-3 font-mono uppercase tracking-[0.16em]"
    />
  );
}
