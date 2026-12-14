import React, { useEffect, useRef, useState } from 'react';
import { navigate } from 'astro:transitions/client';
import gsap from 'gsap';

const PROJECT_LINE_COLOR: Record<string, string> = {
  mumate: '#1C7FA8',
  'cleanzone-insight': '#4F46E5',
  moonphase: '#6C5CE7',
  fitrealm: '#4F4F71',
  'bus-station': '#FFB400',
  parkio: '#10B981',
  'campus-fire-vr': '#E0523C',
  'balenciaga-cacao': '#5C3A21',
};

// Coiled spiral brush path for non-project navigation (Mode B)
const SPIRAL_PATH =
  'M -80,140 C 340,-120 1120,-60 1080,460 C 1040,980 280,1140 -60,860 C -260,640 80,60 540,80 C 960,100 940,780 500,820 C 140,840 160,260 520,280 C 800,300 760,660 480,640 C 300,620 340,420 520,460 C 660,500 840,820 1120,1080';

const DENSITY_RAMP = '+=*#%@';
const SCRAMBLE_CHARS = '#%@▒/*+=';
const MAX_PARTICLES = 4200;

const PHASE1_FADE_MS = 85;
const PHASE1_SCATTER_MS = 660;
const PHASE3_CONVERGE_MS = 820;
const PHASE3_REVEAL_MS = 240;
const TARGET_POLL_MS = 1200;
const FAILSAFE_MS = 6000;

type Rgb = [number, number, number];
type OverlayMode = 'idle' | 'spiral' | 'code';
type TransitionPhase = 'idle' | 'dissolve' | 'scatter' | 'shimmer' | 'converge' | 'reveal';

interface RectBox {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface GlyphSample {
  x: number;
  y: number;
  ch: string;
  rgb: Rgb;
  alpha: number;
}

interface ActiveParticle {
  fx: number;
  fy: number;
  cx: number;
  cy: number;
  tx: number;
  ty: number;
  x: number;
  y: number;
  ch: string;
  targetCh: string;
  fc: Rgb;
  tc: Rgb;
  fa: number;
  ta: number;
  delay: number;
}

interface DrawBox {
  sx: number;
  sy: number;
  sw: number;
  sh: number;
  dx: number;
  dy: number;
  dw: number;
  dh: number;
}

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function easeOutCubic(t: number): number {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
}

function easeInOutCubic(t: number): number {
  const c = clamp01(t);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

function isUsableRect(r: DOMRect | null | undefined, minW = 60, minH = 60): r is DOMRect {
  return !!r && r.width >= minW && r.height >= minH && r.bottom > 0 && r.top < window.innerHeight;
}

function parseRgbString(str: string | null | undefined, fallback: Rgb = [247, 246, 242]): Rgb {
  if (!str) return fallback;
  const m = str.match(/rgba?\(\s*([\d.]+)\s*[,\s]\s*([\d.]+)\s*[,\s]\s*([\d.]+)(?:\s*[,/]\s*([\d.]+))?/i);
  if (!m) return fallback;
  if (m[4] !== undefined && parseFloat(m[4]) === 0) return fallback;
  return [Math.round(Number(m[1])), Math.round(Number(m[2])), Math.round(Number(m[3]))];
}

function getPageBgRgb(): Rgb {
  const themeEl = document.querySelector('[data-project-theme]') as HTMLElement | null;
  if (themeEl) {
    const bg = getComputedStyle(themeEl).backgroundColor;
    if (bg && bg !== 'transparent' && !bg.endsWith(', 0)')) {
      return parseRgbString(bg);
    }
  }
  return parseRgbString(getComputedStyle(document.body).backgroundColor, [247, 246, 242]);
}

function lerpRgb(a: Rgb, b: Rgb, t: number): string {
  const r = Math.round(a[0] + (b[0] - a[0]) * t);
  const g = Math.round(a[1] + (b[1] - a[1]) * t);
  const bl = Math.round(a[2] + (b[2] - a[2]) * t);
  return `rgb(${r},${g},${bl})`;
}

function shuffle<T>(arr: T[]): T[] {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

function computeObjectFitBox(img: HTMLImageElement, w: number, h: number): DrawBox {
  const nw = img.naturalWidth || w;
  const nh = img.naturalHeight || h;
  const fit = getComputedStyle(img).objectFit || 'fill';
  const imgRatio = nw / nh;
  const boxRatio = w / h;

  if (fit === 'cover') {
    if (imgRatio > boxRatio) {
      const sw = nh * boxRatio;
      return { sx: (nw - sw) * 0.5, sy: 0, sw, sh: nh, dx: 0, dy: 0, dw: w, dh: h };
    }
    const sh = nw / boxRatio;
    return { sx: 0, sy: (nh - sh) * 0.5, sw: nw, sh, dx: 0, dy: 0, dw: w, dh: h };
  }

  if (fit === 'contain') {
    if (imgRatio > boxRatio) {
      const dh = w / imgRatio;
      return { sx: 0, sy: 0, sw: nw, sh: nh, dx: 0, dy: (h - dh) * 0.5, dw: w, dh };
    }
    const dw = h * imgRatio;
    return { sx: 0, sy: 0, sw: nw, sh: nh, dx: (w - dw) * 0.5, dy: 0, dw, dh: h };
  }

  return { sx: 0, sy: 0, sw: nw, sh: nh, dx: 0, dy: 0, dw: w, dh: h };
}

function drawCroppedImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  rect: RectBox,
  radius: number,
  alpha: number
) {
  if (alpha <= 0.005 || !img.complete || img.naturalWidth === 0) return;
  const box = computeObjectFitBox(img, rect.width, rect.height);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  if (radius > 0 && typeof ctx.roundRect === 'function') {
    ctx.roundRect(rect.left, rect.top, rect.width, rect.height, radius);
  } else {
    ctx.rect(rect.left, rect.top, rect.width, rect.height);
  }
  ctx.clip();
  ctx.drawImage(
    img,
    box.sx,
    box.sy,
    box.sw,
    box.sh,
    rect.left + box.dx,
    rect.top + box.dy,
    box.dw,
    box.dh
  );
  ctx.restore();
}

function parseHexRgb(hexStr: string, fallback: Rgb = [28, 127, 168]): Rgb {
  const hex = hexStr.replace('#', '');
  if (hex.length !== 6) return fallback;
  return [parseInt(hex.slice(0, 2), 16), parseInt(hex.slice(2, 4), 16), parseInt(hex.slice(4, 6), 16)];
}

function buildFallbackGlyphs(rect: RectBox, cell: number, accentHex: string, bgRgb: Rgb): GlyphSample[] {
  const cols = Math.max(4, Math.floor(rect.width / cell));
  const rows = Math.max(4, Math.floor(rect.height / cell));
  const accentRgb = parseHexRgb(accentHex);
  const inkRgb: Rgb = bgRgb[0] + bgRgb[1] + bgRgb[2] > 380 ? [24, 24, 22] : [235, 234, 228];

  const out: GlyphSample[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (Math.random() > 0.62) continue;
      out.push({
        x: rect.left + (c + 0.5) * cell,
        y: rect.top + (r + 0.5) * cell,
        ch: DENSITY_RAMP[Math.floor(Math.random() * DENSITY_RAMP.length)],
        rgb: Math.random() < 0.68 ? accentRgb : inkRgb,
        alpha: 0.62 + Math.random() * 0.36,
      });
    }
  }
  if (out.length > MAX_PARTICLES) {
    const stride = Math.ceil(out.length / MAX_PARTICLES);
    return out.filter((_, i) => i % stride === 0);
  }
  return out;
}

function sampleImageToGlyphs(
  img: HTMLImageElement,
  rect: RectBox,
  cell: number,
  bgRgb: Rgb,
  accentHex: string
): GlyphSample[] {
  if (!img.complete || img.naturalWidth === 0 || rect.width < 16 || rect.height < 16) {
    return buildFallbackGlyphs(rect, cell, accentHex, bgRgb);
  }

  const cols = Math.max(1, Math.floor(rect.width / cell));
  const rows = Math.max(1, Math.floor(rect.height / cell));
  const off = document.createElement('canvas');
  off.width = cols;
  off.height = rows;
  const octx = off.getContext('2d', { willReadFrequently: true });
  if (!octx) return buildFallbackGlyphs(rect, cell, accentHex, bgRgb);

  try {
    octx.fillStyle = `rgb(${bgRgb[0]},${bgRgb[1]},${bgRgb[2]})`;
    octx.fillRect(0, 0, cols, rows);
    const box = computeObjectFitBox(img, cols, rows);
    octx.drawImage(img, box.sx, box.sy, box.sw, box.sh, box.dx, box.dy, box.dw, box.dh);
    const data = octx.getImageData(0, 0, cols, rows).data;

    const [bgR, bgG, bgB] = bgRgb;
    const bgLum = (0.2126 * bgR + 0.7152 * bgG + 0.0722 * bgB) / 255;
    const isLightBg = bgLum > 0.5;
    const accentRgb = parseHexRgb(accentHex);
    const out: GlyphSample[] = [];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const idx = (r * cols + c) * 4;
        const cr = data[idx];
        const cg = data[idx + 1];
        const cb = data[idx + 2];
        const ca = data[idx + 3];
        if (ca < 20) continue;

        const lum = (0.2126 * cr + 0.7152 * cg + 0.0722 * cb) / 255;
        const rgbDist = Math.hypot(cr - bgR, cg - bgG, cb - bgB) / 255;
        const lumContrast = isLightBg ? 1 - lum : lum;
        const d = Math.min(1, 1.65 * rgbDist + lumContrast * 0.4);
        if (d < 0.06) continue;

        // Slight contrast lift on light paper so pale pixels stay legible without losing original colors
        let outR = cr;
        let outG = cg;
        let outB = cb;
        if (isLightBg) {
          const darken = lum > 0.68 ? 0.82 : 0.92;
          const tint = lum > 0.72 ? 0.08 : 0;
          outR = Math.round(cr * darken * (1 - tint) + accentRgb[0] * tint);
          outG = Math.round(cg * darken * (1 - tint) + accentRgb[1] * tint);
          outB = Math.round(cb * darken * (1 - tint) + accentRgb[2] * tint);
        }

        const rampIdx = Math.min(DENSITY_RAMP.length - 1, Math.floor(d * DENSITY_RAMP.length));
        out.push({
          x: rect.left + (c + 0.5) * cell,
          y: rect.top + (r + 0.5) * cell,
          ch: DENSITY_RAMP[rampIdx],
          rgb: [outR, outG, outB],
          alpha: 0.55 + 0.45 * Math.min(1, 1.45 * d),
        });
      }
    }

    if (!out.length) return buildFallbackGlyphs(rect, cell, accentHex, bgRgb);
    if (out.length > MAX_PARTICLES) {
      const stride = Math.ceil(out.length / MAX_PARTICLES);
      return out.filter((_, i) => i % stride === 0);
    }
    return out;
  } catch {
    return buildFallbackGlyphs(rect, cell, accentHex, bgRgb);
  }
}

async function waitForImageReady(img: HTMLImageElement, timeoutMs = TARGET_POLL_MS): Promise<void> {
  if (!img.complete) {
    await new Promise<void>((resolve) => {
      const timer = window.setTimeout(done, timeoutMs);
      function done() {
        window.clearTimeout(timer);
        img.removeEventListener('load', done);
        img.removeEventListener('error', done);
        resolve();
      }
      img.addEventListener('load', done, { once: true });
      img.addEventListener('error', done, { once: true });
    });
  }
  if (typeof img.decode === 'function' && img.naturalWidth > 0) {
    await Promise.race([
      img.decode().catch(() => undefined),
      new Promise<void>((r) => window.setTimeout(r, 400)),
    ]);
  }
}

export function PageTransitionEngine() {
  const [mode, setMode] = useState<OverlayMode>('idle');
  const [phase, setPhase] = useState<TransitionPhase>('idle');
  const [spiralColor, setSpiralColor] = useState('#0038FF');

  const spiralPathRef = useRef<SVGPathElement | null>(null);
  const codeCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number>(0);
  const activeRunId = useRef<number>(0);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const hiddenImgsRef = useRef<HTMLImageElement[]>([]);
  const cleanupRef = useRef<(() => void) | null>(null);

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
    return () => document.removeEventListener('astro:after-swap', syncLang);
  }, []);

  useEffect(() => {
    const hideImgInstant = (img: HTMLImageElement) => {
      img.style.transition = 'none';
      img.style.opacity = '0';
      // Force reflow so the instant opacity lock takes effect before canvas takes over
      void img.offsetWidth;
      if (!hiddenImgsRef.current.includes(img)) hiddenImgsRef.current.push(img);
    };

    const restoreHiddenImgs = () => {
      const imgs = hiddenImgsRef.current;
      hiddenImgsRef.current = [];
      for (const img of imgs) {
        if (!img.isConnected) continue;
        img.style.opacity = '';
        requestAnimationFrame(() => {
          if (img.isConnected) img.style.transition = '';
        });
      }
    };

    const resetVisualOverlays = () => {
      const canvas = codeCanvasRef.current;
      if (canvas) {
        canvas.getContext('2d')?.clearRect(0, 0, canvas.width, canvas.height);
      }
      const path = spiralPathRef.current;
      if (path) {
        const len = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: `${len} ${len}`,
          strokeDashoffset: len,
          strokeWidth: 90,
        });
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
      if (cleanupRef.current) {
        cleanupRef.current();
        cleanupRef.current = null;
      }
      delete document.documentElement.dataset.customTransition;
      resetVisualOverlays();
      restoreHiddenImgs();
      setPhase('idle');
      setMode('idle');
    };

    const runSpiralWipe = (href: string, color = '#0038FF') => {
      cancelActive();
      const runId = activeRunId.current;
      document.documentElement.dataset.customTransition = 'active';
      setSpiralColor(color);
      setMode('spiral');

      requestAnimationFrame(() => {
        if (activeRunId.current !== runId) return;
        const path = spiralPathRef.current;
        if (!path) {
          delete document.documentElement.dataset.customTransition;
          navigate(href);
          setMode('idle');
          return;
        }
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: `${len} ${len}`, strokeDashoffset: len, strokeWidth: 90 });

        let swapDone = false;
        let fallbackTimer = 0;
        let onSwap: (() => void) | null = null;

        const finishWipe = () => {
          if (swapDone || activeRunId.current !== runId) return;
          swapDone = true;
          window.clearTimeout(fallbackTimer);
          if (onSwap) {
            document.removeEventListener('astro:after-swap', onSwap);
            onSwap = null;
          }
          requestAnimationFrame(() => {
            const mainEl = document.querySelector('main');
            if (mainEl) {
              gsap.fromTo(mainEl, { y: 28 }, { y: 0, duration: 0.45, ease: 'power3.out', clearProps: 'transform' });
            }
          });
          const outTl = gsap.timeline({
            onComplete: () => {
              if (activeRunId.current === runId) {
                delete document.documentElement.dataset.customTransition;
                setMode('idle');
              }
            },
          });
          tlRef.current = outTl;
          outTl.to(path, { strokeDashoffset: -len, strokeWidth: 60, duration: 0.42, ease: 'power2.inOut' });
        };

        cleanupRef.current = () => {
          window.clearTimeout(fallbackTimer);
          if (onSwap) {
            document.removeEventListener('astro:after-swap', onSwap);
            onSwap = null;
          }
        };

        const tl = gsap.timeline();
        tlRef.current = tl;
        tl.to(path, { strokeDashoffset: 0, strokeWidth: 420, duration: 0.38, ease: 'power2.inOut' }).add(() => {
          if (activeRunId.current !== runId) return;
          onSwap = () => finishWipe();
          document.addEventListener('astro:after-swap', onSwap);
          fallbackTimer = window.setTimeout(finishWipe, 2500);
          navigate(href);
        });
      });
    };

    // Mode A: ksenpanchenko-style Pixel-Sampled Glyph Shared-Element Transition
    // Phase 1A (180ms img->glyph) -> 1B (720ms Bezier scatter + bg cover) -> 2 (route swap + idle shimmer) -> 3A (850ms converge to dest cover) -> 3B (260ms glyph->img crossfade)
    const runGlyphTransition = (
      href: string,
      slug: string,
      sourceImg: HTMLImageElement | null,
      rawStartRect: DOMRect,
      direction: 'enter' | 'return'
    ) => {
      cancelActive();
      const runId = activeRunId.current;
      const accentHex = PROJECT_LINE_COLOR[slug] || '#0038FF';
      const fromBg = getPageBgRgb();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const dpr = Math.min(vw < 768 ? 1.5 : 2, window.devicePixelRatio || 1);
      const cell = vw < 768 ? 8 : 11;

      const startRect: RectBox = isUsableRect(rawStartRect)
        ? { left: rawStartRect.left, top: rawStartRect.top, width: rawStartRect.width, height: rawStartRect.height }
        : {
            left: vw * 0.5 - Math.min(280, vw * 0.35),
            top: vh * 0.5 - Math.min(180, vh * 0.25),
            width: Math.min(560, vw * 0.7),
            height: Math.min(360, vh * 0.5),
          };
      const sourceRadius = sourceImg ? parseFloat(getComputedStyle(sourceImg).borderRadius) || 0 : 16;

      // Sample live thumbnail pixels into color-preserving ASCII glyphs before route swap
      const samples = sourceImg
        ? sampleImageToGlyphs(sourceImg, startRect, cell, fromBg, accentHex)
        : buildFallbackGlyphs(startRect, cell, accentHex, fromBg);

      // Build shuffled full-viewport grid targets for scatter phase
      const gridCols = Math.ceil(vw / cell);
      const gridRows = Math.ceil(vh / cell);
      const slots: [number, number][] = [];
      for (let r = 0; r < gridRows; r++) {
        for (let c = 0; c < gridCols; c++) {
          slots.push([(c + 0.5) * cell, (r + 0.5) * cell]);
        }
      }
      shuffle(slots);

      const centerX = startRect.left + startRect.width * 0.5;
      const centerY = startRect.top + startRect.height * 0.5;
      const maxDist = Math.hypot(startRect.width * 0.5, startRect.height * 0.5) || 1;
      const glyphFont = `700 ${cell + 1}px "JetBrains Mono", ui-monospace, monospace`;

      let particles: ActiveParticle[] = samples.map((s, i) => {
        const slot = slots[i % slots.length];
        const distRatio = Math.hypot(s.x - centerX, s.y - centerY) / maxDist;
        return {
          fx: s.x,
          fy: s.y,
          cx: (s.x + slot[0]) * 0.5 + (Math.random() - 0.5) * 220,
          cy: (s.y + slot[1]) * 0.5 + (Math.random() - 0.5) * 220,
          tx: slot[0],
          ty: slot[1],
          x: s.x,
          y: s.y,
          ch: s.ch,
          targetCh: s.ch,
          fc: s.rgb,
          tc: s.rgb,
          fa: s.alpha,
          ta: s.alpha,
          delay: Math.min(0.14, 0.1 * distRatio + 0.05 * Math.random()),
        };
      });

      document.documentElement.dataset.customTransition = 'active';
      setMode('code');
      setPhase('dissolve');

      let failsafeTimer = 0;
      let pollTimer = 0;
      let swapHandler: (() => void) | null = null;

      cleanupRef.current = () => {
        window.clearTimeout(failsafeTimer);
        window.clearTimeout(pollTimer);
        if (swapHandler) {
          document.removeEventListener('astro:after-swap', swapHandler);
          swapHandler = null;
        }
      };

      failsafeTimer = window.setTimeout(() => {
        if (activeRunId.current === runId) cancelActive();
      }, FAILSAFE_MS);

      const findDestImg = (): HTMLImageElement | null => {
        if (direction === 'enter') {
          return document.querySelector('[data-hero-stage] img') as HTMLImageElement | null;
        }
        const preview = document.querySelector('[data-ksen-preview-img]') as HTMLImageElement | null;
        if (preview && isUsableRect(preview.getBoundingClientRect())) return preview;
        return document.querySelector('main a[data-project-link] img') as HTMLImageElement | null;
      };

      const renderFrame = (
        ctx: CanvasRenderingContext2D,
        bgStr: string,
        bgAlpha: number,
        glyphAlphaMult = 1
      ) => {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, vw, vh);
        if (bgAlpha > 0.005) {
          ctx.globalAlpha = bgAlpha;
          ctx.fillStyle = bgStr;
          ctx.fillRect(0, 0, vw, vh);
        }
        ctx.font = glyphFont;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        if (glyphAlphaMult > 0.005) {
          for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            const a = p.fa * glyphAlphaMult;
            if (a < 0.02) continue;
            ctx.globalAlpha = a;
            ctx.fillStyle = `rgb(${p.fc[0]},${p.fc[1]},${p.fc[2]})`;
            ctx.fillText(p.ch, p.x, p.y);
          }
        }
        ctx.globalAlpha = 1;
      };

      requestAnimationFrame(() => {
        if (activeRunId.current !== runId) return;
        const canvas = codeCanvasRef.current;
        if (!canvas) {
          navigate(href);
          cancelActive();
          return;
        }

        canvas.width = Math.max(1, Math.round(vw * dpr));
        canvas.height = Math.max(1, Math.round(vh * dpr));
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          navigate(href);
          cancelActive();
          return;
        }

        if (sourceImg) hideImgInstant(sourceImg);
        const fromBgStr = `rgb(${fromBg[0]},${fromBg[1]},${fromBg[2]})`;
        const leaveStart = performance.now();
        let scatterEntered = false;

        // Phase 2: Idle shimmer loop while destination DOM & cover image settle
        const startIdleAndSwap = () => {
          if (activeRunId.current !== runId) return;
          setPhase('shimmer');
          let idleRunning = true;

          const idleTick = () => {
            if (!idleRunning || activeRunId.current !== runId) return;
            for (let k = 0; k < 40 && particles.length > 0; k++) {
              const p = particles[Math.floor(Math.random() * particles.length)];
              p.ch = SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
            }
            renderFrame(ctx, fromBgStr, 1, 1);
            rafRef.current = requestAnimationFrame(idleTick);
          };
          rafRef.current = requestAnimationFrame(idleTick);

          const beginConverge = async () => {
            if (activeRunId.current !== runId) return;
            // Instant scroll reset bypasses Lenis & smooth-scroll so getBoundingClientRect is exact
            (window as unknown as { __lenis?: { scrollTo: (y: number, o?: { immediate?: boolean; force?: boolean }) => void } }).__lenis?.scrollTo(0, { immediate: true, force: true });
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
            const toBg = getPageBgRgb();

            // Poll briefly for destination hero image to mount & lay out
            const pollDeadline = performance.now() + TARGET_POLL_MS;
            let destImg = findDestImg();
            while (!destImg && performance.now() < pollDeadline) {
              await new Promise<void>((r) => {
                pollTimer = window.setTimeout(r, 40);
              });
              if (activeRunId.current !== runId) return;
              destImg = findDestImg();
            }

            let destRect: RectBox | null = null;
            let destRadius = 16;
            let targets: GlyphSample[] = [];

            if (destImg) {
              hideImgInstant(destImg);
              await waitForImageReady(destImg, TARGET_POLL_MS);
              if (activeRunId.current !== runId) return;
              const r = destImg.getBoundingClientRect();
              if (isUsableRect(r)) {
                destRect = { left: r.left, top: r.top, width: r.width, height: r.height };
                destRadius = parseFloat(getComputedStyle(destImg).borderRadius) || 0;
                targets = sampleImageToGlyphs(destImg, destRect, cell, toBg, accentHex);
              }
            }

            idleRunning = false;
            cancelAnimationFrame(rafRef.current);

            if (!destRect || !targets.length) {
              // Destination has no visible hero in first fold: fade curtain out cleanly
              const fadeStart = performance.now();
              setPhase('reveal');
              const fadeOut = (now: number) => {
                if (activeRunId.current !== runId) return;
                const p = clamp01((now - fadeStart) / 320);
                const k = 1 - easeInOutCubic(p);
                renderFrame(ctx, lerpRgb(fromBg, toBg, p), k, k);
                if (p < 1) {
                  rafRef.current = requestAnimationFrame(fadeOut);
                } else {
                  cancelActive();
                }
              };
              rafRef.current = requestAnimationFrame(fadeOut);
              return;
            }

            // Pair live viewport particles with shuffled destination cover glyphs
            shuffle(targets);
            const destCx = destRect.left + destRect.width * 0.5;
            const destCy = destRect.top + destRect.height * 0.5;
            const maxDestDist = Math.hypot(vw * 0.5, vh * 0.5) || 1;
            const count = Math.max(particles.length, targets.length);
            const paired: ActiveParticle[] = new Array(count);

            for (let i = 0; i < count; i++) {
              const cur = particles[i];
              const tgt = targets[i];
              const fx = cur ? cur.x : Math.random() * vw;
              const fy = cur ? cur.y : Math.random() * vh;
              const tx = tgt ? tgt.x : fx + (Math.random() - 0.5) * 120;
              const ty = tgt ? tgt.y : fy + (Math.random() - 0.5) * 120;
              const distFromCenter = Math.hypot(fx - destCx, fy - destCy) / maxDestDist;

              paired[i] = {
                fx,
                fy,
                cx: (fx + tx) * 0.5 + (Math.random() - 0.5) * 200,
                cy: (fy + ty) * 0.5 + (Math.random() - 0.5) * 200,
                tx,
                ty,
                x: fx,
                y: fy,
                ch: cur ? cur.ch : SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)],
                targetCh: tgt ? tgt.ch : cur.ch,
                fc: cur ? cur.fc : tgt.rgb,
                tc: tgt ? tgt.rgb : cur.fc,
                fa: cur ? cur.fa : 0,
                ta: tgt ? tgt.alpha : 0,
                // Outer particles converge slightly earlier toward center cover
                delay: Math.min(0.28, (1 - clamp01(distFromCenter)) * 0.18 + 0.1 * Math.random()),
              };
            }
            particles = paired;

            setPhase('converge');
            const convStart = performance.now();
            let revealEntered = false;

            const enterTick = (now: number) => {
              if (activeRunId.current !== runId) return;
              const elapsed = now - convStart;

              if (elapsed < PHASE3_CONVERGE_MS) {
                const p = clamp01(elapsed / PHASE3_CONVERGE_MS);
                const bgColor = lerpRgb(fromBg, toBg, easeInOutCubic(clamp01(p / 0.45)));
                const bgAlpha = 1 - easeInOutCubic(clamp01((p - 0.35) / 0.6));

                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
                ctx.clearRect(0, 0, vw, vh);
                if (bgAlpha > 0.005) {
                  ctx.globalAlpha = bgAlpha;
                  ctx.fillStyle = bgColor;
                  ctx.fillRect(0, 0, vw, vh);
                }

                ctx.font = glyphFont;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';

                for (let i = 0; i < particles.length; i++) {
                  const pt = particles[i];
                  const localP = clamp01((p - pt.delay) / (1 - pt.delay));
                  const t = easeInOutCubic(localP);
                  const inv = 1 - t;
                  pt.x = inv * inv * pt.fx + 2 * inv * t * pt.cx + t * t * pt.tx;
                  pt.y = inv * inv * pt.fy + 2 * inv * t * pt.cy + t * t * pt.ty;
                  const a = pt.fa + (pt.ta - pt.fa) * t;
                  if (a < 0.02) continue;

                  if (localP < 0.92 && Math.random() < 0.28) {
                    pt.ch = SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
                  } else if (localP >= 0.92) {
                    pt.ch = pt.targetCh;
                  }

                  ctx.globalAlpha = a;
                  ctx.fillStyle = lerpRgb(pt.fc, pt.tc, t);
                  ctx.fillText(pt.ch, pt.x, pt.y);
                }
                ctx.globalAlpha = 1;
                rafRef.current = requestAnimationFrame(enterTick);
                return;
              }

              // Phase 3B (260ms): Crossfade settled glyphs into crisp destination image
              if (!revealEntered) {
                revealEntered = true;
                setPhase('reveal');
                for (let i = 0; i < particles.length; i++) {
                  particles[i].x = particles[i].tx;
                  particles[i].y = particles[i].ty;
                  particles[i].ch = particles[i].targetCh;
                  particles[i].fc = particles[i].tc;
                  particles[i].fa = particles[i].ta;
                }
              }

              const rp = clamp01((elapsed - PHASE3_CONVERGE_MS) / PHASE3_REVEAL_MS);
              const e = easeInOutCubic(rp);

              ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
              ctx.clearRect(0, 0, vw, vh);
              if (destImg && destRect) {
                drawCroppedImage(ctx, destImg, destRect, destRadius, e);
              }
              if (1 - e > 0.01) {
                ctx.font = glyphFont;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                for (let i = 0; i < particles.length; i++) {
                  const pt = particles[i];
                  const a = pt.fa * (1 - e);
                  if (a < 0.02) continue;
                  ctx.globalAlpha = a;
                  ctx.fillStyle = `rgb(${pt.fc[0]},${pt.fc[1]},${pt.fc[2]})`;
                  ctx.fillText(pt.ch, pt.x, pt.y);
                }
                ctx.globalAlpha = 1;
              }

              if (rp < 1) {
                rafRef.current = requestAnimationFrame(enterTick);
              } else {
                // Hand back crisp real DOM image, then clear canvas cleanly
                restoreHiddenImgs();
                requestAnimationFrame(() => {
                  if (activeRunId.current === runId) cancelActive();
                });
              }
            };

            rafRef.current = requestAnimationFrame(enterTick);
          };

          swapHandler = () => {
            if (activeRunId.current !== runId) return;
            if (swapHandler) {
              document.removeEventListener('astro:after-swap', swapHandler);
              swapHandler = null;
            }
            window.setTimeout(() => {
              void beginConverge();
            }, 40);
          };
          document.addEventListener('astro:after-swap', swapHandler);

          // Route swap fires ONLY after the 900ms leave animation has sealed the viewport
          navigate(href);
        };

        const leaveTick = (now: number) => {
          if (activeRunId.current !== runId) return;
          const elapsed = now - leaveStart;

          // Overlap fast image dissolve (0..85ms) with smooth immediate particle scatter
          const fadeP = easeOutCubic(elapsed / PHASE1_FADE_MS);
          if (!scatterEntered && elapsed >= PHASE1_FADE_MS * 0.5) {
            scatterEntered = true;
            setPhase('scatter');
          }

          const sp = clamp01(elapsed / PHASE1_SCATTER_MS);
          const bgAlpha = easeOutCubic(clamp01((sp - 0.06) / 0.62));

          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.clearRect(0, 0, vw, vh);
          if (bgAlpha > 0.005) {
            ctx.globalAlpha = bgAlpha;
            ctx.fillStyle = fromBgStr;
            ctx.fillRect(0, 0, vw, vh);
          }

          if (sourceImg && fadeP < 0.995) {
            drawCroppedImage(ctx, sourceImg, startRect, sourceRadius, 1 - fadeP);
          }

          ctx.font = glyphFont;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';

          for (let i = 0; i < particles.length; i++) {
            const pt = particles[i];
            const localP = clamp01((sp - pt.delay) / (1 - pt.delay));
            const t = easeOutCubic(localP);
            const inv = 1 - t;
            pt.x = inv * inv * pt.fx + 2 * inv * t * pt.cx + t * t * pt.tx;
            pt.y = inv * inv * pt.fy + 2 * inv * t * pt.cy + t * t * pt.ty;
            if (localP > 0.04 && localP < 0.94 && Math.random() < 0.3) {
              pt.ch = SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
            }
            const a = pt.fa * Math.min(1, fadeP * 1.15);
            if (a < 0.02) continue;
            ctx.globalAlpha = a;
            ctx.fillStyle = `rgb(${pt.fc[0]},${pt.fc[1]},${pt.fc[2]})`;
            ctx.fillText(pt.ch, pt.x, pt.y);
          }
          ctx.globalAlpha = 1;

          if (sp < 1) {
            rafRef.current = requestAnimationFrame(leaveTick);
          } else {
            startIdleAndSwap();
          }
        };

        rafRef.current = requestAnimationFrame(leaveTick);
      });
    };

    const findSourceImage = (anchor: HTMLAnchorElement, target: HTMLElement | null): HTMLImageElement | null => {
      const candidates = [
        target?.closest('img') as HTMLImageElement | null,
        anchor.querySelector('img') as HTMLImageElement | null,
        anchor.closest('.group')?.querySelector('img') as HTMLImageElement | null,
        document.querySelector('[data-ksen-preview-img]') as HTMLImageElement | null,
      ];
      for (const img of candidates) {
        if (img && img.complete && img.naturalWidth > 0 && isUsableRect(img.getBoundingClientRect())) {
          return img;
        }
      }
      return null;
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
      if (url.pathname === window.location.pathname) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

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
      const isReturningToProjectList =
        !!currentSlug && !isCurrentlyInProcess && /^\/projects\/?$/.test(url.pathname);

      // Mode A1: Entering a project -> Pixel-sampled glyph transition
      if (targetSlug && !(isCurrentlyInProcess && currentSlug === targetSlug)) {
        const srcImg = findSourceImage(anchor, target);
        const bookStage = anchor.closest('#monograph')?.querySelector('[data-ksen-book-stage]') as HTMLElement | null;
        const startRect = srcImg
          ? srcImg.getBoundingClientRect()
          : bookStage && isUsableRect(bookStage.getBoundingClientRect(), 80, 60)
            ? bookStage.getBoundingClientRect()
            : anchor.getBoundingClientRect();

        runGlyphTransition(url.pathname + url.search + url.hash, targetSlug, srcImg, startRect, 'enter');
        return;
      }

      // Mode A2: Returning from a project detail page to /projects
      if (isReturningToProjectList && currentSlug) {
        const heroImg = document.querySelector('[data-hero-stage] img') as HTMLImageElement | null;
        const usableHero =
          heroImg && heroImg.complete && heroImg.naturalWidth > 0 && isUsableRect(heroImg.getBoundingClientRect())
            ? heroImg
            : null;
        const startRect = usableHero ? usableHero.getBoundingClientRect() : anchor.getBoundingClientRect();
        runGlyphTransition(url.pathname + url.search + url.hash, currentSlug, usableHero, startRect, 'return');
        return;
      }

      // Mode B: SVG Spiral Brush Wipe for /process & top-level navigation
      if (targetProcessMatch) {
        runSpiralWipe(url.pathname + url.search + url.hash, PROJECT_LINE_COLOR[targetProcessMatch[1]] || '#0038FF');
        return;
      }
      if (currentSlug && PROJECT_LINE_COLOR[currentSlug]) {
        runSpiralWipe(url.pathname + url.search + url.hash, PROJECT_LINE_COLOR[currentSlug]);
        return;
      }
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
    <div
      aria-hidden="true"
      data-transition-mode={mode}
      data-transition-phase={phase}
      style={{ width: '100vw', height: '100vh' }}
      className="pointer-events-none fixed inset-0 z-[10000] overflow-hidden"
    >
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

      <canvas
        ref={codeCanvasRef}
        style={{ width: '100vw', height: '100vh' }}
        className={`fixed inset-0 z-20 ${mode === 'code' ? 'block' : 'hidden'}`}
      />
    </div>
  );
}
