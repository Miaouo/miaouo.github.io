import TiltedCard from './TiltedCard';

interface CaseStudyHeroCardProps {
  heroImage: string;
  heroAlt: string;
  isPortrait: boolean;
}

export function CaseStudyHeroCard({ heroImage, heroAlt, isPortrait }: CaseStudyHeroCardProps) {
  return (
    <div
      data-zoom
      data-caption={heroAlt}
      className={
        isPortrait
          ? 'mx-auto aspect-[3/4] w-[290px] max-w-full cursor-zoom-in sm:w-[340px]'
          : 'mt-8 aspect-[16/10] max-h-[540px] w-full max-w-full cursor-zoom-in'
      }
    >
      <TiltedCard
        containerWidth="100%"
        containerHeight="100%"
        imageWidth="100%"
        imageHeight="100%"
        rotateAmplitude={isPortrait ? 6.5 : 4.5}
        scaleOnHover={1.015}
        showTooltip={false}
        glare={0.16}
        shadow={0.28}
        radius={18}
      >
        <div className="flex h-full w-full items-center justify-center rounded-[18px] border border-[#DCE5F0] bg-white p-2 sm:p-3">
          <img
            src={heroImage}
            alt={heroAlt}
            draggable={false}
            className="h-full w-full rounded-xl object-contain"
          />
        </div>
      </TiltedCard>
    </div>
  );
}
