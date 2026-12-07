import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollRibbonProps {
  d: string;
  viewBox?: string;
  stroke?: string;
  strokeWidth?: number;
  opacity?: number;
  className?: string;
}

export function ScrollRibbon({
  d,
  viewBox = '0 0 1440 900',
  stroke = '#0038FF',
  strokeWidth = 42,
  opacity = 0.88,
  className = '',
}: ScrollRibbonProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const path = pathRef.current;
    if (!svg || !path) return;

    const len = path.getTotalLength();
    path.style.strokeDasharray = `${len} ${len}`;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      path.style.strokeDashoffset = '0';
      return;
    }

    path.style.strokeDashoffset = `${len}`;
    const triggerEl = svg.parentElement || svg;
    const ctx = gsap.context(() => {
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: triggerEl,
          start: 'top 90%',
          end: 'bottom 25%',
          scrub: 0.75,
        },
      });
    }, svgRef);

    return () => ctx.revert();
  }, [d]);

  return (
    <svg
      ref={svgRef}
      viewBox={viewBox}
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      className={`sb-ribbon pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible ${className}`}
    >
      <path
        ref={pathRef}
        d={d}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ vectorEffect: 'non-scaling-stroke', opacity }}
      />
    </svg>
  );
}
