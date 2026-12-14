import React, { useEffect, useRef } from 'react';
import type * as ThreeNS from 'three';
import gsap from 'gsap';
import { useLang } from '../../lib/useLang';

// Zero-lag GPU-scaled HeroLiquid: Three.js WebGL ping-pong velocity FBO displacing crisp typography
// with cobalt (#3A1FFF) body + vivid orange (#FF5B2E) viscous fluid smear trail on pointer drag.
// Scaling (intro 0.42->1.0 & interactive corner-handle drag 0.35..1.45) executes 100% on GPU via uScale!
const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const FLUID_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uPrev;
  uniform vec2 uPointer;
  uniform vec2 uDelta;
  uniform float uAspect;
  uniform float uRadius;
  uniform float uDecay;

  void main() {
    vec2 curVel = texture2D(uPrev, vUv).xy;
    vec2 advUv = vUv - curVel * 0.0085;
    vec2 vel = texture2D(uPrev, clamp(advUv, 0.0, 1.0)).xy * uDecay;

    vec2 px = vec2(1.0 / 256.0, 1.0 / 144.0);
    vec2 blur = (
      texture2D(uPrev, clamp(advUv + vec2(px.x, 0.0), 0.0, 1.0)).xy +
      texture2D(uPrev, clamp(advUv - vec2(px.x, 0.0), 0.0, 1.0)).xy +
      texture2D(uPrev, clamp(advUv + vec2(0.0, px.y), 0.0, 1.0)).xy +
      texture2D(uPrev, clamp(advUv - vec2(0.0, px.y), 0.0, 1.0)).xy
    ) * 0.25 * uDecay;
    vel = mix(vel, blur, 0.28);

    vec2 diff = vUv - uPointer;
    diff.x *= uAspect;
    float d2 = dot(diff, diff);
    float splat = exp(-d2 / max(0.0001, uRadius * uRadius));
    vel += uDelta * splat * 1.45;
    vel = clamp(vel, vec2(-2.2), vec2(2.2));

    gl_FragColor = vec4(vel, 0.0, 1.0);
  }
`;

const DISPLAY_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uText;
  uniform sampler2D uVel;
  uniform float uTint;
  uniform float uLeave;
  uniform float uScale;
  uniform vec2 uCenter;

  float sampleScaledText(vec2 uv) {
    vec2 sUv = (uv - uCenter) / max(0.05, uScale) + uCenter;
    if (sUv.x < 0.0 || sUv.x > 1.0 || sUv.y < 0.0 || sUv.y > 1.0) return 0.0;
    return texture2D(uText, sUv).a;
  }

  void main() {
    vec2 v = texture2D(uVel, vUv).xy;
    float mag = length(v);

    vec2 scrollOff = vec2(0.0, -uLeave * 0.14);

    vec2 uvTrail1 = vUv - v * 0.105 + scrollOff;
    vec2 uvTrail2 = vUv - v * 0.165 + scrollOff;
    float trailA = max(
      sampleScaledText(uvTrail1),
      sampleScaledText(uvTrail2) * 0.85
    );

    vec2 uvMain = vUv - v * 0.042 + scrollOff;
    float mainA = sampleScaledText(uvMain);

    vec3 inkDark = vec3(0.078, 0.078, 0.075);
    vec3 inkBrand = vec3(0.227, 0.122, 1.0);
    vec3 inkHot = vec3(1.0, 0.357, 0.180);

    vec3 mainCol = mix(inkDark, inkBrand, uTint);
    float orangeShow = smoothstep(0.035, 0.24, mag) * trailA;

    float outA = max(mainA, orangeShow * 0.96);
    vec3 col = mix(inkHot, mainCol, clamp(mainA * 1.15, 0.0, 1.0));
    outA *= (1.0 - smoothstep(0.55, 1.0, uLeave));

    if (outA < 0.004) discard;
    gl_FragColor = vec4(col, outA);
  }
`;

const QUIPS_EN = [
  'Back to the grid 😉',
  'Nice try, 100% looked better',
  'Pixel-perfect, please',
  'I spent hours aligning that!',
];

const QUIPS_ZH = [
  '回到网格上 😉',
  '挺好玩，但原尺寸更好看',
  '请保持像素级对齐',
  '我调了好久的版式！',
];

export function SbFigmaHero() {
  const lang = useLang();
  const langRef = useRef(lang);
  langRef.current = lang;

  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wordRef = useRef<HTMLHeadingElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const frameDeviceRef = useRef<HTMLElement | null>(null);
  const boxRef = useRef<HTMLDivElement | null>(null);
  const sizeRef = useRef<HTMLSpanElement | null>(null);
  const paletteRef = useRef<HTMLDivElement | null>(null);
  const guideRef = useRef<HTMLDivElement | null>(null);
  const claimRef = useRef<HTMLParagraphElement | null>(null);
  const markWrapRef = useRef<HTMLSpanElement | null>(null);
  const markPathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const word = wordRef.current;
    const frame = frameRef.current;
    const box = boxRef.current;
    const sizeLabel = sizeRef.current;
    const palette = paletteRef.current;
    const guide = guideRef.current;
    const claim = claimRef.current;
    const markPath = markPathRef.current;
    if (!section || !canvas || !word || !frame || !box || !sizeLabel || !palette || !guide || !claim || !markPath) {
      return;
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const letterSpans = Array.from(word.querySelectorAll<HTMLElement>('[data-hero-ch]'));

    // Cached geometry relative to section (updated ONLY on init & debounced resize -> ZERO per-frame reflow!)
    let secW = section.clientWidth || window.innerWidth;
    let secH = section.clientHeight || window.innerHeight;
    let baseFontSize = 120;
    let baseWordBox = { cx: secW * 0.5, cy: secH * 0.5, width: secW * 0.72, height: 140 };

    const updateDeviceLabel = () => {
      if (frameDeviceRef.current) {
        frameDeviceRef.current.textContent = window.innerWidth < 760 ? 'Mobile' : 'Desktop';
      }
    };

    const fitWordAndMeasure = () => {
      secW = section.clientWidth || window.innerWidth;
      secH = section.clientHeight || window.innerHeight;
      updateDeviceLabel();

      const pad = Math.max(24, Math.min(48, secW * 0.04));
      word.style.transform = '';
      word.style.fontSize = '100px';
      const first = letterSpans[0];
      const last = letterSpans[letterSpans.length - 1];
      if (!first || !last) return;
      const spanW = Math.max(1, last.offsetLeft + last.offsetWidth - first.offsetLeft);
      const targetW = Math.max(240, secW - pad * 2);
      baseFontSize = Math.min(260, (100 * targetW) / spanW);
      word.style.fontSize = `${baseFontSize.toFixed(1)}px`;

      const sr = section.getBoundingClientRect();
      const rects = letterSpans.map((el) => el.getBoundingClientRect());
      const left = Math.min(...rects.map((r) => r.left)) - sr.left;
      const top = Math.min(...rects.map((r) => r.top)) - sr.top;
      const right = Math.max(...rects.map((r) => r.right)) - sr.left;
      const bottom = Math.max(...rects.map((r) => r.bottom)) - sr.top;
      baseWordBox = {
        cx: (left + right) * 0.5,
        cy: (top + bottom) * 0.5,
        width: Math.max(40, right - left),
        height: Math.max(30, bottom - top),
      };
    };

    const getScaledWordLocal = (s: number) => {
      const w = baseWordBox.width * s;
      const h = baseWordBox.height * s;
      return {
        left: baseWordBox.cx - w * 0.5,
        top: baseWordBox.cy - h * 0.5,
        width: w,
        height: h,
        right: baseWordBox.cx + w * 0.5,
        bottom: baseWordBox.cy + h * 0.5,
      };
    };

    const getFrameTargetLocal = () => {
      const pad = Math.max(16, Math.min(36, secW * 0.025));
      return { left: pad, top: 82, width: Math.max(120, secW - pad * 2), height: Math.max(220, secH - 104) };
    };

    const placeLocalBox = (el: HTMLElement, r: { left: number; top: number; width: number; height: number }) => {
      el.style.transform = `translate3d(${r.left.toFixed(1)}px, ${r.top.toFixed(1)}px, 0)`;
      el.style.width = `${Math.max(0, r.width).toFixed(1)}px`;
      el.style.height = `${Math.max(0, r.height).toFixed(1)}px`;
    };

    fitWordAndMeasure();

    // --- Zero-Lag Three.js HeroLiquid WebGL Pipeline (Dynamically imported after first paint!) ---
    let disposed = false;
    let renderer: ThreeNS.WebGLRenderer | null = null;
    let textCanvas: HTMLCanvasElement | null = null;
    let textTex: ThreeNS.CanvasTexture | null = null;
    let rtA: ThreeNS.WebGLRenderTarget | null = null;
    let rtB: ThreeNS.WebGLRenderTarget | null = null;
    let fluidMat: ThreeNS.ShaderMaterial | null = null;
    let displayMat: ThreeNS.ShaderMaterial | null = null;
    let fluidScene: ThreeNS.Scene | null = null;
    let displayScene: ThreeNS.Scene | null = null;
    let orthoCam: ThreeNS.OrthographicCamera | null = null;
    let quadGeo: ThreeNS.PlaneGeometry | null = null;

    const inkState = { tint: reduced ? 1 : 0, leave: 0, scale: reduced ? 1 : 0.42 };
    let ptrUv: { x: number; y: number; set: (x: number, y: number) => void } = {
      x: -10,
      y: -10,
      set(x: number, y: number) {
        this.x = x;
        this.y = y;
      },
    };
    let ptrDelta: {
      x: number;
      y: number;
      set: (x: number, y: number) => void;
      multiplyScalar: (s: number) => void;
    } = {
      x: 0,
      y: 0,
      set(x: number, y: number) {
        this.x = x;
        this.y = y;
      },
      multiplyScalar(s: number) {
        this.x *= s;
        this.y *= s;
      },
    };
    let textCenterUv: { x: number; y: number; set: (x: number, y: number) => void } = {
      x: 0.5,
      y: 0.5,
      set(x: number, y: number) {
        this.x = x;
        this.y = y;
      },
    };
    let lastClient = { x: 0, y: 0, active: false };
    let pointerTime = -Infinity;
    let autoSweepTime = -Infinity;
    let inView = true;
    let introRunning = false;
    let webglReady = false;
    // Active frames counter for WebGL idle sleep (0% GPU usage when calm!)
    let activeFrames = 12;

    const wakeWebGL = (frames = 90) => {
      if (frames > activeFrames) activeFrames = frames;
    };

    // Draw scale=1.0 text ONCE onto capped offscreen canvas (NEVER called per-frame!)
    const redrawBaseTextTexture = () => {
      if (!textCanvas || !textTex) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const maxDim = 1920;
      const scaleCap = Math.min(dpr, maxDim / Math.max(1, secW), maxDim / Math.max(1, secH));
      const cw = Math.max(1, Math.round(secW * scaleCap));
      const ch = Math.max(1, Math.round(secH * scaleCap));
      if (textCanvas.width !== cw || textCanvas.height !== ch) {
        textCanvas.width = cw;
        textCanvas.height = ch;
      }
      const ctx = textCanvas.getContext('2d');
      if (!ctx) return;
      ctx.setTransform(scaleCap, 0, 0, scaleCap, 0, 0);
      ctx.clearRect(0, 0, secW, secH);

      const prevTransform = word.style.transform;
      word.style.transform = '';
      const sr = section.getBoundingClientRect();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = `800 ${baseFontSize.toFixed(2)}px "Bricolage Grotesque", "Plus Jakarta Sans", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (const span of letterSpans) {
        const chText = span.textContent || '';
        if (!chText.trim()) continue;
        const r = span.getBoundingClientRect();
        const cx = r.left - sr.left + r.width * 0.5;
        const cy = r.top - sr.top + r.height * 0.54;
        ctx.fillText(chText, cx, cy);
      }

      word.style.transform = prevTransform;
      textCenterUv.set(baseWordBox.cx / Math.max(1, secW), 1 - baseWordBox.cy / Math.max(1, secH));
      if (displayMat) displayMat.uniforms.uCenter.value.set(textCenterUv.x, textCenterUv.y);
      textTex.needsUpdate = true;
      wakeWebGL(4);
    };

    if (!reduced) {
      import('three')
        .then((THREE) => {
          if (disposed) return;
          try {
            renderer = new THREE.WebGLRenderer({
              canvas,
              alpha: true,
              antialias: false,
              powerPreference: 'high-performance',
            });
            renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
            renderer.setSize(secW, secH, false);

            const hasHalfFloat = renderer.capabilities.isWebGL2 || renderer.extensions.has('OES_texture_half_float');
            const rtOpts: ThreeNS.RenderTargetOptions = {
              minFilter: THREE.LinearFilter,
              magFilter: THREE.LinearFilter,
              format: THREE.RGBAFormat,
              type: hasHalfFloat ? THREE.HalfFloatType : THREE.UnsignedByteType,
              depthBuffer: false,
              stencilBuffer: false,
            };
            rtA = new THREE.WebGLRenderTarget(256, 144, rtOpts);
            rtB = new THREE.WebGLRenderTarget(256, 144, rtOpts);

            textCanvas = document.createElement('canvas');
            textTex = new THREE.CanvasTexture(textCanvas);
            textTex.minFilter = THREE.LinearFilter;
            textTex.magFilter = THREE.LinearFilter;

            orthoCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
            quadGeo = new THREE.PlaneGeometry(2, 2);

            const vPtr = new THREE.Vector2(ptrUv.x, ptrUv.y);
            const vDelta = new THREE.Vector2(ptrDelta.x, ptrDelta.y);
            const vCenter = new THREE.Vector2(textCenterUv.x, textCenterUv.y);
            ptrUv = vPtr;
            ptrDelta = vDelta;
            textCenterUv = vCenter;

            fluidMat = new THREE.ShaderMaterial({
              vertexShader: VERT,
              fragmentShader: FLUID_FRAG,
              uniforms: {
                uPrev: { value: rtA.texture },
                uPointer: { value: vPtr },
                uDelta: { value: vDelta },
                uAspect: { value: secW / Math.max(1, secH) },
                uRadius: { value: 0.085 },
                uDecay: { value: 0.935 },
              },
              depthTest: false,
              depthWrite: false,
            });

            displayMat = new THREE.ShaderMaterial({
              vertexShader: VERT,
              fragmentShader: DISPLAY_FRAG,
              transparent: true,
              uniforms: {
                uText: { value: textTex },
                uVel: { value: rtB.texture },
                uTint: { value: inkState.tint },
                uLeave: { value: inkState.leave },
                uScale: { value: inkState.scale },
                uCenter: { value: vCenter.clone() },
              },
              depthTest: false,
              depthWrite: false,
            });

            fluidScene = new THREE.Scene();
            fluidScene.add(new THREE.Mesh(quadGeo, fluidMat));

            displayScene = new THREE.Scene();
            displayScene.add(new THREE.Mesh(quadGeo, displayMat));

            webglReady = true;
            word.style.transform = '';
            word.style.color = 'transparent';
            redrawBaseTextTexture();
            wakeWebGL(12);
          } catch {
            webglReady = false;
            word.style.color = inkState.tint > 0.5 ? '#3A1FFF' : '#141413';
          }
        })
        .catch(() => {
          webglReady = false;
        });
    }

    // Pure GPU scale updater (0 CPU canvas redraws, 0 getBoundingClientRect!)
    const applyScale = (scaleVal: number) => {
      inkState.scale = scaleVal;
      if (!webglReady) {
        word.style.transform = scaleVal === 1 ? '' : `scale(${scaleVal.toFixed(4)})`;
      } else {
        wakeWebGL(4);
      }
      const b = getScaledWordLocal(scaleVal);
      placeLocalBox(box, { left: b.left - 10, top: b.top - 10, width: b.width + 20, height: b.height + 20 });
      sizeLabel.textContent = `Bricolage · ${Math.round(baseFontSize * scaleVal)} px`;
      return b;
    };

    let resizeTimer = 0;
    const handleResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        fitWordAndMeasure();
        if (renderer && fluidMat) {
          renderer.setSize(secW, secH, false);
          fluidMat.uniforms.uAspect.value = secW / Math.max(1, secH);
        }
        redrawBaseTextTexture();
        if (box.classList.contains('is-on')) {
          applyScale(inkState.scale);
        }
      }, 90);
    };

    const ro = new ResizeObserver(handleResize);
    ro.observe(section);
    // Refresh once when Bricolage font finishes loading (lightweight, single texture pass)
    document.fonts?.load('800 100px "Bricolage Grotesque"', 'Mia Wang').then(() => {
      fitWordAndMeasure();
      redrawBaseTextTexture();
      if (box.classList.contains('is-on')) applyScale(inkState.scale);
    }).catch(() => {});

    const io = new IntersectionObserver(([entry]) => {
      inView = entry?.isIntersecting ?? true;
      if (inView) wakeWebGL(6);
    });
    io.observe(section);

    const injectFluidAtClient = (clientX: number, clientY: number, dx: number, dy: number) => {
      const sr = section.getBoundingClientRect();
      const nx = (clientX - sr.left) / Math.max(1, sr.width);
      const ny = 1 - (clientY - sr.top) / Math.max(1, sr.height);
      ptrUv.set(nx, ny);
      ptrDelta.set(
        gsap.utils.clamp(-1.4, 1.4, (dx / Math.max(1, sr.width)) * 26),
        gsap.utils.clamp(-1.4, 1.4, (-dy / Math.max(1, sr.height)) * 26)
      );
      wakeWebGL(95);
    };

    // Post-intro interactive draggable Figma bounding box (faithful sbwebdesign ft(t))
    let interactiveReady = reduced;
    let dragging = false;
    let dragStartScale = 1;
    let dragStartDist = 1;
    const dragState = { scale: 1 };

    const onSectionPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      pointerTime = performance.now();

      if (dragging) {
        const sr = section.getBoundingClientRect();
        const cx = sr.left + baseWordBox.cx;
        const cy = sr.top + baseWordBox.cy;
        const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
        dragState.scale = gsap.utils.clamp(0.35, 1.45, (dragStartScale * dist) / Math.max(20, dragStartDist));
        applyScale(dragState.scale);
        return;
      }

      const dx = lastClient.active ? e.clientX - lastClient.x : 0;
      const dy = lastClient.active ? e.clientY - lastClient.y : 0;
      lastClient = { x: e.clientX, y: e.clientY, active: true };
      injectFluidAtClient(e.clientX, e.clientY, dx, dy);

      if (interactiveReady && !introRunning && !reduced) {
        const sr = section.getBoundingClientRect();
        const lx = e.clientX - sr.left;
        const ly = e.clientY - sr.top;
        const b = getScaledWordLocal(dragState.scale);
        const near =
          inkState.leave < 0.01 &&
          lx > b.left - 40 &&
          lx < b.right + 40 &&
          ly > b.top - 40 &&
          ly < b.bottom + 40;
        if (near && !box.classList.contains('is-on')) {
          applyScale(dragState.scale);
        }
        box.classList.toggle('is-on', near);
        box.classList.toggle('is-live', near);
      }
    };

    const hideLiveBox = () => {
      if (dragging || introRunning) return;
      box.classList.remove('is-on', 'is-live');
    };

    const onBoxPointerDown = (e: PointerEvent) => {
      if (!interactiveReady || introRunning) return;
      if (!(e.target as HTMLElement | null)?.closest('[data-handle]')) return;
      e.preventDefault();
      gsap.killTweensOf(dragState);
      dragging = true;
      dragStartScale = dragState.scale;
      const sr = section.getBoundingClientRect();
      const cx = sr.left + baseWordBox.cx;
      const cy = sr.top + baseWordBox.cy;
      dragStartDist = Math.max(20, Math.hypot(e.clientX - cx, e.clientY - cy));
      section.classList.add('cursor-grabbing');
    };

    const onWindowPointerUp = () => {
      if (!dragging) return;
      dragging = false;
      section.classList.remove('cursor-grabbing');
      const movedEnough = Math.abs(dragState.scale - 1) > 0.06;
      gsap.to(dragState, {
        scale: 1,
        duration: 1.1,
        ease: 'elastic.out(1, 0.45)',
        onUpdate: () => {
          applyScale(dragState.scale);
        },
      });
      if (movedEnough) {
        const pool = langRef.current === 'zh' ? QUIPS_ZH : QUIPS_EN;
        const msg = pool[Math.floor(Math.random() * pool.length)];
        window.__miaGhosts?.say(1, msg, 2400);
      }
    };

    section.addEventListener('pointermove', onSectionPointerMove);
    section.addEventListener('pointerleave', hideLiveBox);
    box.addEventListener('pointerdown', onBoxPointerDown);
    window.addEventListener('pointerup', onWindowPointerUp);

    // Ambient gentle fluid wave across the letters when idle
    let sweepDir = true;
    let sweepTween: gsap.core.Tween | null = null;
    const sweepInterval = window.setInterval(() => {
      if (!inView || !webglReady || introRunning || dragging || document.hidden) return;
      const now = performance.now();
      if (now - pointerTime < 5800 || now - autoSweepTime < 6800) return;
      autoSweepTime = now;
      const dir = sweepDir;
      sweepDir = !sweepDir;
      const sr = section.getBoundingClientRect();
      const b = getScaledWordLocal(1);
      const sweep = { t: 0 };
      let prevX = sr.left + b.left + b.width * (dir ? 0.04 : 0.96);
      let prevY = sr.top + b.top + b.height * 0.5;
      sweepTween?.kill();
      sweepTween = gsap.to(sweep, {
        t: 1,
        duration: 2.1,
        ease: 'power1.inOut',
        onUpdate: () => {
          const prog = dir ? sweep.t : 1 - sweep.t;
          const sx = sr.left + b.left + b.width * (0.04 + 0.92 * prog);
          const sy = sr.top + b.top + b.height * (0.5 + 0.25 * Math.sin(sweep.t * Math.PI * 3));
          injectFluidAtClient(sx, sy, (sx - prevX) * 1.4, (sy - prevY) * 1.4);
          prevX = sx;
          prevY = sy;
        },
        onComplete: () => {
          sweepTween = null;
        },
      });
    }, 1400);

    const onScrollLeave = () => {
      hideLiveBox();
      const sr = section.getBoundingClientRect();
      const nextLeave = gsap.utils.clamp(0, 1, -sr.top / Math.max(1, sr.height * 0.72));
      if (Math.abs(nextLeave - inkState.leave) > 0.001) {
        inkState.leave = nextLeave;
        wakeWebGL(4);
      }
    };
    window.addEventListener('scroll', onScrollLeave, { passive: true });

    const renderTick = () => {
      if (!inView || !webglReady || document.hidden || activeFrames <= 0) return;
      if (!renderer || !rtA || !rtB || !fluidMat || !displayMat || !fluidScene || !displayScene || !orthoCam) return;

      activeFrames -= 1;

      fluidMat.uniforms.uPrev.value = rtA.texture;
      renderer.setRenderTarget(rtB);
      renderer.render(fluidScene, orthoCam);

      displayMat.uniforms.uVel.value = rtB.texture;
      displayMat.uniforms.uTint.value = inkState.tint;
      displayMat.uniforms.uLeave.value = inkState.leave;
      displayMat.uniforms.uScale.value = inkState.scale;
      renderer.setRenderTarget(null);
      renderer.render(displayScene, orthoCam);

      const tmp = rtA;
      rtA = rtB;
      rtB = tmp;
      ptrDelta.multiplyScalar(0.55);
    };
    gsap.ticker.add(renderTick);

    // Orange hand-drawn underline hover replay
    const markLen = markPath.getTotalLength() || 335;
    markPath.style.strokeDasharray = `${markLen} ${markLen}`;
    markPath.style.strokeDashoffset = reduced ? '0' : `${markLen}`;

    const onMarkEnter = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || introRunning || gsap.isTweening(markPath)) return;
      gsap.fromTo(markPath, { strokeDashoffset: markLen }, { strokeDashoffset: 0, duration: 0.7, ease: 'power2.inOut' });
    };
    const markWrap = markWrapRef.current;
    markWrap?.addEventListener('pointerenter', onMarkEnter);

    // Helper: screen coordinates of a point along the orange SVG underline path (exact sbwebdesign _(s))
    const getMarkScreenPoint = (t: number) => {
      const pt = markPath.getPointAtLength(markLen * gsap.utils.clamp(0, 1, t));
      const ctm = markPath.getScreenCTM();
      return ctm ? new DOMPoint(pt.x, pt.y).matrixTransform(ctm) : new DOMPoint(0, 0);
    };

    // Light-Canvas Faithful Figma Intro Choreography (NO black preloader, NO uIntro hide!)
    let introTl: gsap.core.Timeline | null = null;
    if (!reduced) {
      const seen = sessionStorage.getItem('mia_figma_hero_seen') === '1';
      sessionStorage.setItem('mia_figma_hero_seen', '1');
      const speed = seen ? 0.55 : 1;
      const isTouch = !window.matchMedia('(hover: hover)').matches;
      const ghosts = window.__miaGhosts;

      introRunning = true;
      const anim = { frame: 0, scale: 0.42, line: 0 };
      const ft = getFrameTargetLocal();

      gsap.set(section.querySelectorAll('[data-hero-meta]'), { opacity: 0, y: 18 });
      inkState.tint = 0;
      if (!webglReady) word.style.color = '#141413';
      applyScale(anim.scale);

      introTl = gsap.timeline({
        onComplete: () => {
          introRunning = false;
          interactiveReady = true;
          dragState.scale = 1;
          inkState.scale = 1;
          if (!webglReady) word.style.transform = '';
          box.classList.remove('is-on', 'is-live');
          frame.classList.remove('is-on');
          guide.classList.remove('is-on');
          palette.classList.remove('is-on', 'is-picked');
          wakeWebGL(4);
        },
      });

      introTl
        .call(() => {
          const sr = section.getBoundingClientRect();
          ghosts?.place(0, sr.left + ft.left, sr.top + ft.top, true);
          frame.classList.add('is-on');
          placeLocalBox(frame, { ...ft, width: 0, height: 0 });
        }, [], 0.04)
        .to(anim, {
          frame: 1,
          duration: 0.72 * speed,
          ease: 'power2.inOut',
          onUpdate: () => {
            const w = ft.width * anim.frame;
            const h = ft.height * anim.frame;
            placeLocalBox(frame, { left: ft.left, top: ft.top, width: w, height: h });
            const srTop = section.getBoundingClientRect().top;
            ghosts?.place(0, ft.left + w, srTop + ft.top + h);
          },
        }, 0.14 * speed)
        .call(() => {
          const sr = section.getBoundingClientRect();
          const b = getScaledWordLocal(anim.scale);
          ghosts?.place(1, sr.left + b.left + b.width * 0.56, sr.top + b.top + b.height * 0.55);
          ghosts?.say(1, langRef.current === 'zh' ? 'Bricolage，特粗' : 'Bricolage, bold', 1500);
          box.classList.add('is-on');
          const b2 = applyScale(anim.scale);
          ghosts?.place(0, sr.left + b2.right + 10, sr.top + b2.bottom + 10);
        }, [], 0.92 * speed)
        .to(anim, {
          scale: 1,
          duration: 0.95 * speed,
          ease: 'power2.inOut',
          onUpdate: () => {
            const b = applyScale(anim.scale);
            const srTop = section.getBoundingClientRect().top;
            ghosts?.place(0, b.right + 10, srTop + b.bottom + 10);
          },
        }, 1.2 * speed)
        .call(() => {
          const b = getScaledWordLocal(1);
          palette.style.transform = `translate3d(${Math.min(b.right - 108, secW - 180)}px, ${Math.max(88, b.top - 56)}px, 0)`;
          palette.classList.add('is-on');
          const lastSwatch = palette.lastElementChild?.getBoundingClientRect();
          if (lastSwatch) {
            ghosts?.place(1, lastSwatch.left + lastSwatch.width / 2, lastSwatch.top + lastSwatch.height / 2);
          }
        }, [], 2.25 * speed)
        .call(() => {
          palette.classList.add('is-picked');
          ghosts?.say(1, '#3A1FFF 💙', 1400);
          if (!webglReady) word.style.color = '#3A1FFF';
          const sr = section.getBoundingClientRect();
          const b = getScaledWordLocal(1);
          injectFluidAtClient(sr.left + b.left + b.width * 0.42, sr.top + b.top + b.height * 0.5, 45, -24);
        }, [], 2.68 * speed)
        .to(inkState, {
          tint: 1,
          duration: 0.52,
          ease: 'power1.inOut',
          onUpdate: () => wakeWebGL(6),
        }, 2.68 * speed)
        .call(() => {
          palette.classList.remove('is-on');
          box.classList.remove('is-on');
          gsap.to(section.querySelectorAll('[data-hero-meta]'), {
            opacity: 1,
            y: 0,
            duration: 0.78,
            ease: 'power3.out',
            stagger: 0.08,
          });
        }, [], 3.18 * speed)
        // Ghost 0 flies to exact start of orange underline & physically draws it!
        .call(() => {
          const pt = getMarkScreenPoint(0);
          if (pt.x > 0 && pt.y > 0) ghosts?.place(0, pt.x, pt.y);
        }, [], 3.45 * speed)
        .to(anim, {
          line: 1,
          duration: 0.82 * speed,
          ease: 'power2.inOut',
          onUpdate: () => {
            markPath.style.strokeDashoffset = `${markLen * (1 - anim.line)}`;
            const pt = getMarkScreenPoint(anim.line);
            if (pt.x > 0 && pt.y > 0) ghosts?.place(0, pt.x, pt.y);
          },
        }, 3.72 * speed)
        .call(() => {
          const b = getScaledWordLocal(1);
          const cr = claim.getBoundingClientRect();
          const sr = section.getBoundingClientRect();
          const dist = Math.max(0, cr.top - (sr.top + b.bottom));
          guide.style.transform = `translate3d(${cr.left - sr.left + 36}px, ${b.bottom}px, 0)`;
          guide.style.height = `${dist}px`;
          const sp = guide.querySelector('span');
          if (sp) sp.textContent = `${Math.round(dist)}`;
          guide.classList.add('is-on');
        }, [], 4.62 * speed)
        .call(() => {
          guide.classList.remove('is-on');
          frame.classList.remove('is-on');
          ghosts?.idle(1);
          ghosts?.say(
            0,
            isTouch
              ? langRef.current === 'zh'
                ? '完成 ✓'
                : 'Ready ✓'
              : langRef.current === 'zh'
                ? '完成，试着拖动边框 👆'
                : 'Ready. Drag the frame 👆',
            2600
          );
        }, [], 5.25 * speed)
        .call(() => ghosts?.idle(0), [], 7.45 * speed);
    }

    return () => {
      disposed = true;
      introTl?.kill();
      sweepTween?.kill();
      window.clearTimeout(resizeTimer);
      ro.disconnect();
      io.disconnect();
      window.clearInterval(sweepInterval);
      window.removeEventListener('scroll', onScrollLeave);
      gsap.ticker.remove(renderTick);
      section.removeEventListener('pointermove', onSectionPointerMove);
      section.removeEventListener('pointerleave', hideLiveBox);
      box.removeEventListener('pointerdown', onBoxPointerDown);
      window.removeEventListener('pointerup', onWindowPointerUp);
      markWrap?.removeEventListener('pointerenter', onMarkEnter);
      rtA?.dispose();
      rtB?.dispose();
      textTex?.dispose();
      fluidMat?.dispose();
      displayMat?.dispose();
      quadGeo?.dispose();
      renderer?.dispose();
    };
  }, []);

  const letters = [...'Mia Wang'];

  return (
    <section
      ref={sectionRef}
      className="relative flex h-[100svh] min-h-[580px] w-full flex-col justify-between overflow-hidden bg-[#F7F6F2] text-[#141413]"
    >
      {/* Three.js WebGL HeroLiquid Fluid Typography Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      />

      {/* Figma choreography & post-intro draggable resize chrome */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
        <div
          ref={frameRef}
          className="absolute left-0 top-0 border border-[#3A1FFF] opacity-0 transition-opacity duration-300 [&.is-on]:opacity-100"
        >
          <span className="absolute -top-6 left-0 flex items-center gap-1.5 font-mono text-[11px] whitespace-nowrap text-[#3A1FFF]">
            <svg viewBox="0 0 12 12" className="h-3 w-3 fill-none stroke-current stroke-[1.2]">
              <path d="M3.5 1v10M8.5 1v10M1 3.5h10M1 8.5h10" />
            </svg>
            Hero · <em ref={frameDeviceRef} className="not-italic">Desktop</em>
          </span>
        </div>

        <div
          ref={boxRef}
          className="absolute left-0 top-0 border-[1.5px] border-[#3A1FFF] opacity-0 transition-opacity duration-200 [&.is-live_i]:pointer-events-auto [&.is-on]:opacity-100"
        >
          <i data-handle="nw" className="absolute -top-1.5 -left-1.5 h-3 w-3 cursor-nwse-resize border-[1.5px] border-[#3A1FFF] bg-white" />
          <i data-handle="ne" className="absolute -top-1.5 -right-1.5 h-3 w-3 cursor-nesw-resize border-[1.5px] border-[#3A1FFF] bg-white" />
          <i data-handle="sw" className="absolute -bottom-1.5 -left-1.5 h-3 w-3 cursor-nesw-resize border-[1.5px] border-[#3A1FFF] bg-white" />
          <i data-handle="se" className="absolute -right-1.5 -bottom-1.5 h-3 w-3 cursor-nwse-resize border-[1.5px] border-[#3A1FFF] bg-white" />
          <span
            ref={sizeRef}
            className="absolute top-[calc(100%+10px)] left-1/2 -translate-x-1/2 rounded bg-[#3A1FFF] px-2 py-0.5 font-mono text-[11px] font-semibold whitespace-nowrap text-white shadow-sm"
          >
            Bricolage · 157 px
          </span>
        </div>

        <div
          ref={paletteRef}
          className="absolute left-0 top-0 flex gap-2 rounded-xl bg-white p-2 opacity-0 shadow-xl transition-opacity duration-300 [&.is-on]:opacity-100 [&.is-picked_b:last-child]:ring-2 [&.is-picked_b:last-child]:ring-[#3A1FFF] [&.is-picked_b:last-child]:ring-offset-2"
        >
          <b className="h-6 w-6 rounded-full bg-[#141413]" />
          <b className="h-6 w-6 rounded-full bg-[#FF5B2E]" />
          <b className="h-6 w-6 rounded-full bg-[#3A1FFF]" />
        </div>

        <div
          ref={guideRef}
          className="absolute left-0 top-0 w-px bg-[#FF5B2E] opacity-0 transition-opacity duration-300 before:absolute before:top-0 before:-left-1 before:h-px before:w-2.5 before:bg-[#FF5B2E] before:content-[''] after:absolute after:bottom-0 after:-left-1 after:h-px after:w-2.5 after:bg-[#FF5B2E] after:content-[''] [&.is-on]:opacity-100"
        >
          <span className="absolute top-1/2 left-2 -translate-y-1/2 rounded bg-[#FF5B2E] px-1.5 py-0.5 font-mono text-[10px] font-bold text-white" />
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="relative z-10 flex h-full w-full flex-col justify-between px-5 pt-24 pb-8 sm:px-10 sm:pt-28 sm:pb-10">
        <p className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#52504A] sm:text-xs">
          <span data-hero-meta>
            {lang === 'zh' ? '交互设计 · 产品系统 · 实体造物' : 'INTERACTION DESIGN & PROTOTYPING'}
          </span>
          <span data-hero-meta>{lang === 'zh' ? '悉尼 · 澳大利亚' : 'SYDNEY, AUSTRALIA'}</span>
        </p>

        <div className="my-auto flex items-center justify-center select-none">
          <h1
            ref={wordRef}
            aria-label="Mia Wang"
            className="font-bricolage m-0 flex origin-center items-center justify-center font-extrabold leading-[0.86] tracking-[-0.055em] whitespace-nowrap text-[#3A1FFF]"
            style={{ fontVariationSettings: '"opsz" 96' }}
          >
            {letters.map((ch, idx) => (
              <span key={idx} data-hero-ch className="inline-block">
                {ch === ' ' ? '\u00A0' : ch}
              </span>
            ))}
          </h1>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-6">
          <p
            ref={claimRef}
            data-hero-meta
            className="max-w-xl font-display text-2xl leading-[1.12] font-bold tracking-tight text-[#141413] sm:text-4xl"
          >
            {lang === 'zh' ? (
              <>
                把界面与实体原型，做成让人
                <span ref={markWrapRef} className="pointer-events-auto relative inline-block text-[#3A1FFF]">
                  安心且难忘的体验。
                  <svg viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true" className="absolute -bottom-2 left-0 h-3 w-full overflow-visible">
                    <path
                      ref={markPathRef}
                      d="M4 14 C 70 6, 128 21, 188 18 S 266 8, 296 12"
                      fill="none"
                      stroke="#FF5B2E"
                      strokeWidth="6.5"
                      strokeLinecap="round"
                      style={{ vectorEffect: 'non-scaling-stroke' }}
                    />
                  </svg>
                </span>
              </>
            ) : (
              <>
                Interfaces &amp; tactile prototypes you{' '}
                <span ref={markWrapRef} className="pointer-events-auto relative inline-block text-[#3A1FFF]">
                  don&apos;t forget.
                  <svg viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true" className="absolute -bottom-2 left-0 h-3 w-full overflow-visible">
                    <path
                      ref={markPathRef}
                      d="M4 14 C 70 6, 128 21, 188 18 S 266 8, 296 12"
                      fill="none"
                      stroke="#FF5B2E"
                      strokeWidth="6.5"
                      strokeLinecap="round"
                      style={{ vectorEffect: 'non-scaling-stroke' }}
                    />
                  </svg>
                </span>
              </>
            )}
          </p>

          <p data-hero-meta className="font-mono text-xs text-[#6E6C65]">
            {lang === 'zh' ? '向下滚动 ' : 'Scroll '}
            <span aria-hidden="true" className="inline-block animate-bounce">
              ↓
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
