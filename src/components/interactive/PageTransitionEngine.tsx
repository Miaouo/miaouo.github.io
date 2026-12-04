import React, { useEffect, useRef, useState } from 'react';
import { navigate } from 'astro:transitions/client';
import gsap from 'gsap';

const PROJECT_TRANSITION_MAP: Record<
  string,
  { lineColor: string; asciiTint: string; glowRgba: string }
> = {
  mumate: {
    lineColor: '#1C7FA8',
    asciiTint: '#74B6F2',
    glowRgba: '116, 182, 242',
  },
  'cleanzone-insight': {
    lineColor: '#4F46E5',
    asciiTint: '#7B89FF',
    glowRgba: '123, 137, 255',
  },
  moonphase: {
    lineColor: '#6C5CE7',
    asciiTint: '#B197FC',
    glowRgba: '177, 151, 252',
  },
  fitrealm: {
    lineColor: '#4F4F71',
    asciiTint: '#9BA5D9',
    glowRgba: '155, 165, 217',
  },
  'bus-station': {
    lineColor: '#FFB400',
    asciiTint: '#FFC247',
    glowRgba: '255, 194, 71',
  },
  parkio: {
    lineColor: '#10B981',
    asciiTint: '#52CFA0',
    glowRgba: '82, 207, 160',
  },
  'campus-fire-vr': {
    lineColor: '#E0523C',
    asciiTint: '#F27A63',
    glowRgba: '242, 122, 99',
  },
  'balenciaga-cacao': {
    lineColor: '#5C3A21',
    asciiTint: '#B8C0CC',
    glowRgba: '184, 192, 204',
  },
};

// Dense coiled spiral brush path covering -100..1100 in 1000x1000 viewBox
const SPIRAL_PATH =
  'M -80,140 C 340,-120 1120,-60 1080,460 C 1040,980 280,1140 -60,860 C -260,640 80,60 540,80 C 960,100 940,780 500,820 C 140,840 160,260 520,280 C 800,300 760,660 480,640 C 300,620 340,420 520,460 C 660,500 840,820 1120,1080';

const GLYPH_SET = ['#', '%', '*', '/', '+', '=', '-', ':', '.', '@'];

interface SwarmParticle {
  u: number;
  v: number;
  bx: number;
  by: number;
  stagger: number;
  glyph: string;
  isHatched: boolean;
  color: string;
  size: number;
}

function drawHatchedSquare(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  color: string,
  alpha: number
) {
  const x0 = cx - size * 0.5;
  const y0 = cy - size * 0.5;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  ctx.rect(x0, y0, size, size);
  ctx.clip();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  for (let d = -size; d <= size * 2; d += 2.4) {
    ctx.beginPath();
    ctx.moveTo(x0 + d, y0 + size);
    ctx.lineTo(x0 + d + size, y0);
    ctx.stroke();
  }
  ctx.restore();
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

type OverlayMode = 'idle' | 'spiral' | 'code';

export function PageTransitionEngine() {
  const [mode, setMode] = useState<OverlayMode>('idle');
  const [spiralColor, setSpiralColor] = useState('#0038FF');

  const spiralPathRef = useRef<SVGPathElement | null>(null);
  const codeCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number>(0);
  const activeRunId = useRef<number>(0);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const lockedHeroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const syncLang = () => {
      try {
        const saved = sessionStorage.getItem('mia_session_lang');
        const lang = saved === 'zh' ? 'zh' : 'en';
        document.documentElement.dataset.lang = lang;
        document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
      } catch {
        document.documentElement.dataset.lang = 'en';
      }
    };

    document.addEventListener('astro:after-swap', syncLang);
    return () => {
      document.removeEventListener('astro:after-swap', syncLang);
    };
  }, []);

  useEffect(() => {
    const restoreHero = () => {
      if (lockedHeroRef.current) {
        lockedHeroRef.current.style.opacity = '1';
        lockedHeroRef.current.style.transition = '';
        lockedHeroRef.current = null;
      }
    };

    const cancelActive = () => {
      activeRunId.current += 1;
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }
      restoreHero();
      setMode('idle');
    };

    const animateSpiral = (color: string, onCovered: () => void, onDone: () => void) => {
      const path = spiralPathRef.current;
      if (!path) {
        onCovered();
        onDone();
        return;
      }
      setSpiralColor(color);
      const len = path.getTotalLength();
      gsap.set(path, {
        strokeDasharray: `${len} ${len}`,
        strokeDashoffset: len,
        strokeWidth: 90,
      });

      const tl = gsap.timeline({ onComplete: onDone });
      tlRef.current = tl;
      tl.to(path, {
        strokeDashoffset: 0,
        strokeWidth: 420,
        duration: 0.44,
        ease: 'power2.inOut',
      })
        .add(onCovered)
        .to(path, {
          strokeDashoffset: -len,
          strokeWidth: 60,
          duration: 0.48,
          ease: 'power2.inOut',
        });
    };

    // Mode B: Extrafazant Coiled SVG Spiral Brush Wipe (Project Representative Color on Exit, #0038FF Base)
    const runSpiralWipe = (href: string, color = '#0038FF') => {
      const runId = ++activeRunId.current;
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }
      restoreHero();

      setMode('spiral');
      requestAnimationFrame(() => {
        if (activeRunId.current !== runId) return;
        animateSpiral(
          color,
          () => {
            if (activeRunId.current !== runId) return;
            navigate(href);
            requestAnimationFrame(() => {
              const mainEl = document.querySelector('main');
              if (mainEl) {
                gsap.fromTo(
                  mainEl,
                  { y: 36 },
                  { y: 0, duration: 0.55, ease: 'power3.out', clearProps: 'transform' }
                );
              }
            });
          },
          () => {
            if (activeRunId.current === runId) setMode('idle');
          }
        );
      });
    };

    // Mode A: Ksen Image-to-Image Particle Swarm + Gradient Glow + Converge-Back-to-Image
    const runKsenSwarmToImageTransition = (
      href: string,
      slug: string,
      rawStartRect: DOMRect
    ) => {
      const runId = ++activeRunId.current;
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }
      restoreHero();

      const entry = PROJECT_TRANSITION_MAP[slug] || {
        lineColor: '#0038FF',
        asciiTint: '#74B6F2',
        glowRgba: '116, 182, 242',
      };

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const startRect = {
        left: rawStartRect.width > 60 ? rawStartRect.left : vw * 0.5 - 180,
        top: rawStartRect.height > 60 ? rawStartRect.top : vh * 0.5 - 130,
        width: Math.max(220, rawStartRect.width),
        height: Math.max(160, rawStartRect.height),
      };

      // Generate 1650 dense-core ASCII & 45° hatched-square particles mapped (u, v) from source image
      const COUNT = 1650;
      const maxSpread = Math.min(vw, vh) * 0.44;
      const particles: SwarmParticle[] = new Array(COUNT);
      for (let i = 0; i < COUNT; i++) {
        const u = Math.random();
        const v = Math.random();
        // Isotropic Gaussian-like radial scatter from 0px outward so the cloud core stays lush & dense (no hollow ring)
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.pow(Math.random(), 2.15) * maxSpread;
        const bx = Math.cos(angle) * radius * 1.18;
        const by = Math.sin(angle) * radius * 0.92;
        const pick = Math.random();
        const color =
          pick < 0.56
            ? '#E6EEF8'
            : pick < 0.88
              ? entry.asciiTint
              : '#7C8EA6';

        particles[i] = {
          u,
          v,
          bx,
          by,
          stagger: Math.random() * 0.14,
          glyph: GLYPH_SET[Math.floor(Math.random() * GLYPH_SET.length)],
          isHatched: Math.random() < 0.14,
          color,
          size: 11 + Math.floor(Math.random() * 3),
        };
      }

      setMode('code');

      requestAnimationFrame(() => {
        if (activeRunId.current !== runId) return;
        const canvas = codeCanvasRef.current;
        if (!canvas) {
          navigate(href);
          cancelActive();
          return;
        }

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.max(1, Math.round(vw * dpr));
        canvas.height = Math.max(1, Math.round(vh * dpr));

        let targetRect = {
          left: vw * 0.5 - 240,
          top: 180,
          width: 480,
          height: 340,
        };
        let navigated = false;
        let targetLocked = false;

        const totalMs = 1320;
        const start = performance.now();

        const tick = (now: number) => {
          if (activeRunId.current !== runId) return;
          const p = Math.min(1, (now - start) / totalMs);

          // Route swap at p = 0.40 right inside the suspended hold beat!
          if (p >= 0.40 && !navigated) {
            navigated = true;
            navigate(href);
          }

          // Lock onto destination [data-hero-stage] image so swarm converges directly back into it
          if (navigated && !targetLocked) {
            const heroEl = (
              document.querySelector('[data-hero-stage] img') ||
              document.querySelector('[data-hero-stage]')
            ) as HTMLElement | null;
            if (heroEl) {
              const r = heroEl.getBoundingClientRect();
              if (r.width > 60 && r.height > 60) {
                targetRect = { left: r.left, top: r.top, width: r.width, height: r.height };
                lockedHeroRef.current = heroEl;
                heroEl.style.transition = 'none';
                heroEl.style.opacity = '0';
                targetLocked = true;
              }
            }
          }

          // Re-materialize destination hero image as particles condense back into it (Beat 3)
          if (lockedHeroRef.current) {
            if (p >= 0.78) {
              const fadeIn = Math.min(1, (p - 0.78) / 0.18);
              lockedHeroRef.current.style.opacity = fadeIn.toFixed(3);
            } else {
              lockedHeroRef.current.style.opacity = '0';
            }
          }

          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.clearRect(0, 0, vw, vh);

            // 1. Clean matte Ksen dark scrim (#121316) with smooth hold across route swap
            let scrimAlpha: number;
            if (p < 0.22) {
              scrimAlpha = (p / 0.22) * 0.93;
            } else if (p < 0.78) {
              scrimAlpha = 0.93;
            } else {
              scrimAlpha = Math.max(0, 0.93 * (1 - (p - 0.78) / 0.22));
            }
            ctx.fillStyle = `rgba(18, 19, 22, ${scrimAlpha.toFixed(3)})`;
            ctx.fillRect(0, 0, vw, vh);

            // 2. Draw 3-beat dense-core ASCII & 45° hatched-square swarm
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';

            const swarmFadeIn = Math.min(1, p / 0.10);
            const swarmFadeOut = p > 0.84 ? Math.max(0, 1 - (p - 0.84) / 0.16) : 1;
            const baseParticleAlpha = swarmFadeIn * swarmFadeOut;
            const shimmerTick = Math.floor(now / 110);

            for (let i = 0; i < COUNT; i++) {
              const pt = particles[i];
              const sx = startRect.left + pt.u * startRect.width;
              const sy = startRect.top + pt.v * startRect.height;
              const tx = targetRect.left + pt.u * targetRect.width;
              const ty = targetRect.top + pt.v * targetRect.height;

              let tFlight: number;
              let billow: number;
              if (p < 0.24) {
                const lp1 = Math.max(0, Math.min(1, (p - pt.stagger * 0.35) / (0.24 - pt.stagger * 0.35)));
                const burst = 1 - Math.pow(1 - lp1, 4);
                tFlight = burst * 0.45;
                billow = burst;
              } else if (p <= 0.60) {
                // Beat 2 ("顿一下"): Suspended in mid-air with gentle zero-gravity breathing float
                tFlight = 0.45;
                billow = 1.0;
              } else {
                const lp3 = Math.max(0, Math.min(1, (p - 0.60 - pt.stagger * 0.35) / (0.34 - pt.stagger * 0.35)));
                const pull = easeInOutCubic(lp3);
                tFlight = 0.45 + pull * 0.55;
                billow = 1.0 - pull;
              }

              // Subtle zero-gravity drift during the hold beat
              const holdFloat = p >= 0.22 && p <= 0.64 ? Math.sin(now * 0.0055 + i * 0.7) * 3.5 : 0;
              const holdFloatY = p >= 0.22 && p <= 0.64 ? Math.cos(now * 0.0048 + i * 0.9) * 3.5 : 0;

              const px = sx + (tx - sx) * tFlight + pt.bx * billow + holdFloat;
              const py = sy + (ty - sy) * tFlight + pt.by * billow + holdFloatY;

              if (px < -20 || px > vw + 20 || py < -20 || py > vh + 20) continue;

              const pAlpha = baseParticleAlpha * (0.68 + 0.32 * billow);

              if (pt.isHatched) {
                drawHatchedSquare(
                  ctx,
                  px,
                  py,
                  10,
                  pt.color === '#E2ECF8' ? '#94A3B8' : pt.color,
                  pAlpha * 0.85
                );
              } else {
                // Subtle glyph shimmer on ~12% of glyphs during the suspended hold beat
                const glyph =
                  p >= 0.24 && p <= 0.60 && i % 8 === 0
                    ? GLYPH_SET[(i + shimmerTick) % GLYPH_SET.length]
                    : pt.glyph;
                ctx.globalAlpha = pAlpha;
                ctx.fillStyle = pt.color;
                ctx.font = `600 ${pt.size}px "JetBrains Mono", monospace`;
                ctx.fillText(glyph, px, py);
              }
            }
            ctx.globalAlpha = 1;
          }

          if (p < 1) {
            rafRef.current = requestAnimationFrame(tick);
          } else {
            restoreHero();
            setMode('idle');
          }
        };

        rafRef.current = requestAnimationFrame(tick);
      });
    };

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target && anchor.target !== '_self') return;
      if (anchor.hasAttribute('download')) return;

      const rawHref = anchor.getAttribute('href') || '';
      if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) return;

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.origin);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;
      if (url.pathname.startsWith('/demos/')) return;
      if (url.pathname === window.location.pathname && url.hash) return;
      if (url.pathname === window.location.pathname) return;

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      e.preventDefault();
      e.stopImmediatePropagation();

      const currentPath = window.location.pathname;
      const currentProjectMatch = currentPath.match(/^\/projects\/([^/]+)/);
      const currentSlug = currentProjectMatch ? currentProjectMatch[1] : null;
      const isCurrentlyInProcess = /^\/projects\/[^/]+\/process\/?$/.test(currentPath);

      const targetProjectSlug = anchor.getAttribute('data-project-link');
      const targetCaseMatch = url.pathname.match(/^\/projects\/([^/]+)\/?$/);
      const targetSlug =
        targetProjectSlug ||
        (targetCaseMatch && !/^\/projects\/[^/]+\/process/.test(url.pathname) ? targetCaseMatch[1] : null);
      const targetProcessMatch = url.pathname.match(/^\/projects\/([^/]+)\/process\/?$/);

      // Mode A: Entering a project -> Ksen Image-to-Image Particle Swarm + Gradient + Converge-Back-to-Image
      if (targetSlug && !(isCurrentlyInProcess && currentSlug === targetSlug)) {
        const directImg =
          (target?.closest('img') as HTMLImageElement | null) ||
          (anchor.querySelector('img') as HTMLImageElement | null);
        const previewImg = document.querySelector('[data-ksen-preview-img]') as HTMLImageElement | null;
        const bookStage = anchor.closest('#monograph')?.querySelector('[data-ksen-book-stage]') as HTMLElement | null;

        let startRect = anchor.getBoundingClientRect();
        if (directImg && directImg.getBoundingClientRect().width > 60) {
          startRect = directImg.getBoundingClientRect();
        } else if (previewImg && previewImg.getBoundingClientRect().width > 80) {
          startRect = previewImg.getBoundingClientRect();
        } else if (bookStage && bookStage.getBoundingClientRect().width > 80) {
          startRect = bookStage.getBoundingClientRect();
        }

        runKsenSwarmToImageTransition(url.pathname + url.search + url.hash, targetSlug, startRect);
        return;
      }

      // Mode B1: Entering /process -> Project representative color spiral
      if (targetProcessMatch) {
        const pSlug = targetProcessMatch[1];
        const col = PROJECT_TRANSITION_MAP[pSlug]?.lineColor || '#0038FF';
        runSpiralWipe(url.pathname + url.search + url.hash, col);
        return;
      }

      // Mode B2: Cutting OUT from a project -> Project representative color spiral
      if (currentSlug && PROJECT_TRANSITION_MAP[currentSlug]) {
        runSpiralWipe(url.pathname + url.search + url.hash, PROJECT_TRANSITION_MAP[currentSlug].lineColor);
        return;
      }

      // Mode B3: Base top-level navigation -> #0038FF cobalt blue spiral
      runSpiralWipe(url.pathname + url.search + url.hash, '#0038FF');
    };

    window.addEventListener('click', onClick, true);
    window.addEventListener('popstate', cancelActive);
    return () => {
      window.removeEventListener('click', onClick, true);
      window.removeEventListener('popstate', cancelActive);
      cancelActive();
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Mode B: Extrafazant Coiled SVG Spiral Brush Wipe */}
      <svg
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        className={`absolute inset-0 z-10 h-full w-full ${mode === 'spiral' ? 'block' : 'hidden'}`}
      >
        <path
          ref={spiralPathRef}
          d={SPIRAL_PATH}
          fill="none"
          stroke={spiralColor}
          strokeWidth="90"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Mode A: Ksen Image-to-Image Particle Swarm + Gradient Glow */}
      <canvas
        ref={codeCanvasRef}
        className={`fixed inset-0 z-20 h-full w-full ${mode === 'code' ? 'block' : 'hidden'}`}
      />
    </div>
  );
}
