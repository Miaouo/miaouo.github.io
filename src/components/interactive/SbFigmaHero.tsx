import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { useLang } from '../../lib/useLang';

// Faithful sbwebdesign.ch HeroLiquid: Three.js WebGL ping-pong velocity FBO displacing crisp typography
// with cobalt (#3A1FFF) body + vivid orange (#FF5B2E) viscous fluid smear trail on pointer drag.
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
    // Semi-Lagrangian self-advection for organic liquid drag
    vec2 curVel = texture2D(uPrev, vUv).xy;
    vec2 advUv = vUv - curVel * 0.0085;
    vec2 vel = texture2D(uPrev, clamp(advUv, 0.0, 1.0)).xy * uDecay;

    // Gentle radial diffusion for smooth liquid tendrils
    vec2 px = vec2(1.0 / 256.0, 1.0 / 144.0);
    vec2 blur = (
      texture2D(uPrev, clamp(advUv + vec2(px.x, 0.0), 0.0, 1.0)).xy +
      texture2D(uPrev, clamp(advUv - vec2(px.x, 0.0), 0.0, 1.0)).xy +
      texture2D(uPrev, clamp(advUv + vec2(0.0, px.y), 0.0, 1.0)).xy +
      texture2D(uPrev, clamp(advUv - vec2(0.0, px.y), 0.0, 1.0)).xy
    ) * 0.25 * uDecay;
    vel = mix(vel, blur, 0.28);

    // Inject pointer velocity impulse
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

  void main() {
    vec2 v = texture2D(uVel, vUv).xy;
    float mag = length(v);

    // Scroll-leave upward drift
    vec2 scrollOff = vec2(0.0, -uLeave * 0.14);

    // Viscous orange smear trail pulled furthest by the fluid field
    vec2 uvTrail1 = clamp(vUv - v * 0.105 + scrollOff, 0.0, 1.0);
    vec2 uvTrail2 = clamp(vUv - v * 0.165 + scrollOff, 0.0, 1.0);
    float trailA = max(
      texture2D(uText, uvTrail1).a,
      texture2D(uText, uvTrail2).a * 0.85
    );

    // Main letter body slightly pulled & elastic
    vec2 uvMain = clamp(vUv - v * 0.042 + scrollOff, 0.0, 1.0);
    float mainA = texture2D(uText, uvMain).a;

    // Color palette matching sbwebdesign.ch: charcoal (#141413) -> electric cobalt (#3A1FFF) + orange smear (#FF5B2E)
    vec3 inkDark = vec3(0.078, 0.078, 0.075);
    vec3 inkBrand = vec3(0.227, 0.122, 1.0);
    vec3 inkHot = vec3(1.0, 0.357, 0.180);

    vec3 mainCol = mix(inkDark, inkBrand, uTint);
    float orangeShow = smoothstep(0.035, 0.24, mag) * trailA;

    // Composite orange fluid smear underneath, crisp cobalt letterforms on top
    float outA = max(mainA, orangeShow * 0.96);
    vec3 col = mix(inkHot, mainCol, clamp(mainA * 1.15, 0.0, 1.0));
    outA *= (1.0 - smoothstep(0.55, 1.0, uLeave));

    if (outA < 0.004) discard;
    gl_FragColor = vec4(col, outA);
  }
`;

export function SbFigmaHero() {
  const lang = useLang();
  const langRef = useRef(lang);
  langRef.current = lang;

  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wordRef = useRef<HTMLHeadingElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const boxRef = useRef<HTMLDivElement | null>(null);
  const sizeRef = useRef<HTMLSpanElement | null>(null);
  const paletteRef = useRef<HTMLDivElement | null>(null);
  const guideRef = useRef<HTMLDivElement | null>(null);
  const claimRef = useRef<HTMLParagraphElement | null>(null);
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

    const placeRect = (el: HTMLElement, r: { left: number; top: number; width: number; height: number }) => {
      const sr = section.getBoundingClientRect();
      el.style.transform = `translate(${(r.left - sr.left).toFixed(1)}px, ${(r.top - sr.top).toFixed(1)}px)`;
      el.style.width = `${Math.max(0, r.width).toFixed(1)}px`;
      el.style.height = `${Math.max(0, r.height).toFixed(1)}px`;
    };

    const getLettersBounds = () => {
      const rects = letterSpans.map((el) => el.getBoundingClientRect());
      const left = Math.min(...rects.map((r) => r.left));
      const top = Math.min(...rects.map((r) => r.top));
      const right = Math.max(...rects.map((r) => r.right));
      const bottom = Math.max(...rects.map((r) => r.bottom));
      return { left, top, width: right - left, height: bottom - top, right, bottom };
    };

    const fitWord = () => {
      const w = section.clientWidth;
      const pad = Math.max(24, Math.min(48, w * 0.04));
      word.style.fontSize = '100px';
      const first = letterSpans[0];
      const last = letterSpans[letterSpans.length - 1];
      if (!first || !last) return;
      const spanW = Math.max(1, last.offsetLeft + last.offsetWidth - first.offsetLeft);
      const targetW = Math.max(240, w - pad * 2);
      const nextSize = Math.min(260, (100 * targetW) / spanW);
      word.style.fontSize = `${nextSize.toFixed(1)}px`;
    };

    fitWord();

    // --- Three.js HeroLiquid WebGL Pipeline ---
    let renderer: THREE.WebGLRenderer | null = null;
    let textCanvas: HTMLCanvasElement | null = null;
    let textTex: THREE.CanvasTexture | null = null;
    let rtA: THREE.WebGLRenderTarget | null = null;
    let rtB: THREE.WebGLRenderTarget | null = null;
    let fluidMat: THREE.ShaderMaterial | null = null;
    let displayMat: THREE.ShaderMaterial | null = null;
    let fluidScene: THREE.Scene | null = null;
    let displayScene: THREE.Scene | null = null;
    let orthoCam: THREE.OrthographicCamera | null = null;
    let quadGeo: THREE.PlaneGeometry | null = null;

    const inkState = { tint: reduced ? 1 : 0, leave: 0 };
    const ptrUv = new THREE.Vector2(-10, -10);
    const ptrDelta = new THREE.Vector2(0, 0);
    let lastClient = { x: 0, y: 0, active: false };
    let pointerTime = -Infinity;
    let autoSweepTime = -Infinity;
    let inView = true;
    let introRunning = false;
    let webglReady = false;

    const redrawTextTexture = () => {
      if (!textCanvas || !textTex) return;
      const sr = section.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = Math.max(1, Math.round(sr.width * dpr));
      const ch = Math.max(1, Math.round(sr.height * dpr));
      if (textCanvas.width !== cw || textCanvas.height !== ch) {
        textCanvas.width = cw;
        textCanvas.height = ch;
      }
      const ctx = textCanvas.getContext('2d');
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, sr.width, sr.height);

      // Draw each letter span at its exact live DOM position so scaling/intro matches pixel-for-pixel
      const cs = getComputedStyle(word);
      const baseFs = parseFloat(cs.fontSize) || 120;
      const trMat = cs.transform && cs.transform !== 'none' ? new DOMMatrix(cs.transform) : null;
      const scale = trMat ? trMat.a : 1;
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `800 ${(baseFs * scale).toFixed(2)}px "Bricolage Grotesque", "Plus Jakarta Sans", sans-serif`;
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
      textTex.needsUpdate = true;
    };

    if (!reduced) {
      try {
        renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(section.clientWidth, section.clientHeight, false);

        const hasHalfFloat = renderer.capabilities.isWebGL2 || renderer.extensions.has('OES_texture_half_float');
        const rtOpts: THREE.RenderTargetOptions = {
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

        fluidMat = new THREE.ShaderMaterial({
          vertexShader: VERT,
          fragmentShader: FLUID_FRAG,
          uniforms: {
            uPrev: { value: rtA.texture },
            uPointer: { value: ptrUv },
            uDelta: { value: ptrDelta },
            uAspect: { value: section.clientWidth / Math.max(1, section.clientHeight) },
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
            uLeave: { value: 0 },
          },
          depthTest: false,
          depthWrite: false,
        });

        fluidScene = new THREE.Scene();
        fluidScene.add(new THREE.Mesh(quadGeo, fluidMat));

        displayScene = new THREE.Scene();
        displayScene.add(new THREE.Mesh(quadGeo, displayMat));

        webglReady = true;
        word.style.color = 'transparent';
        redrawTextTexture();
      } catch {
        webglReady = false;
        word.style.color = '#3A1FFF';
      }
    }

    const handleResize = () => {
      fitWord();
      if (renderer && fluidMat) {
        renderer.setSize(section.clientWidth, section.clientHeight, false);
        fluidMat.uniforms.uAspect.value = section.clientWidth / Math.max(1, section.clientHeight);
      }
      redrawTextTexture();
    };

    const ro = new ResizeObserver(handleResize);
    ro.observe(section);
    document.fonts?.ready.then(handleResize);

    const io = new IntersectionObserver(([entry]) => {
      inView = entry?.isIntersecting ?? true;
    });
    io.observe(section);

    const injectFluidAt = (clientX: number, clientY: number, dx: number, dy: number) => {
      const sr = section.getBoundingClientRect();
      const nx = (clientX - sr.left) / Math.max(1, sr.width);
      const ny = 1 - (clientY - sr.top) / Math.max(1, sr.height);
      ptrUv.set(nx, ny);
      ptrDelta.set(
        gsap.utils.clamp(-1.4, 1.4, (dx / Math.max(1, sr.width)) * 26),
        gsap.utils.clamp(-1.4, 1.4, (-dy / Math.max(1, sr.height)) * 26)
      );
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      pointerTime = performance.now();
      const dx = lastClient.active ? e.clientX - lastClient.x : 0;
      const dy = lastClient.active ? e.clientY - lastClient.y : 0;
      lastClient = { x: e.clientX, y: e.clientY, active: true };
      injectFluidAt(e.clientX, e.clientY, dx, dy);
    };
    section.addEventListener('pointermove', onPointerMove);

    // Ambient gentle fluid wave across the letters when idle (just like sbwebdesign.ch)
    let sweepDir = true;
    const sweepInterval = window.setInterval(() => {
      if (!inView || !webglReady || introRunning) return;
      const now = performance.now();
      if (now - pointerTime < 5500 || now - autoSweepTime < 6500) return;
      autoSweepTime = now;
      const dir = sweepDir;
      sweepDir = !sweepDir;
      const b = getLettersBounds();
      const sweep = { t: 0 };
      let prevX = b.left + b.width * (dir ? 0.04 : 0.96);
      let prevY = b.top + b.height * 0.5;
      gsap.to(sweep, {
        t: 1,
        duration: 2.1,
        ease: 'power1.inOut',
        onUpdate: () => {
          const prog = dir ? sweep.t : 1 - sweep.t;
          const sx = b.left + b.width * (0.04 + 0.92 * prog);
          const sy = b.top + b.height * (0.5 + 0.25 * Math.sin(sweep.t * Math.PI * 3));
          injectFluidAt(sx, sy, (sx - prevX) * 1.4, (sy - prevY) * 1.4);
          prevX = sx;
          prevY = sy;
        },
      });
    }, 1200);

    const onScrollLeave = () => {
      const sr = section.getBoundingClientRect();
      inkState.leave = gsap.utils.clamp(0, 1, -sr.top / Math.max(1, sr.height * 0.72));
    };
    window.addEventListener('scroll', onScrollLeave, { passive: true });

    const renderTick = () => {
      if (!inView || !webglReady || !renderer || !rtA || !rtB || !fluidMat || !displayMat || !fluidScene || !displayScene || !orthoCam) {
        return;
      }
      fluidMat.uniforms.uPrev.value = rtA.texture;
      renderer.setRenderTarget(rtB);
      renderer.render(fluidScene, orthoCam);

      displayMat.uniforms.uVel.value = rtB.texture;
      displayMat.uniforms.uTint.value = inkState.tint;
      displayMat.uniforms.uLeave.value = inkState.leave;
      renderer.setRenderTarget(null);
      renderer.render(displayScene, orthoCam);

      // Swap ping-pong FBO targets & decay pointer impulse
      const tmp = rtA;
      rtA = rtB;
      rtB = tmp;
      ptrDelta.multiplyScalar(0.55);
    };
    gsap.ticker.add(renderTick);

    const applyIntroScale = (scaleVal: number) => {
      word.style.transform = scaleVal === 1 ? '' : `scale(${scaleVal.toFixed(4)})`;
      redrawTextTexture();
      const b = getLettersBounds();
      placeRect(box, { left: b.left - 10, top: b.top - 10, width: b.width + 20, height: b.height + 20 });
      const fs = parseFloat(getComputedStyle(word).fontSize) || 120;
      sizeLabel.textContent = `Bricolage · ${Math.round(fs * scaleVal)} px`;
    };

    const markLen = markPath.getTotalLength();
    markPath.style.strokeDasharray = `${markLen} ${markLen}`;
    markPath.style.strokeDashoffset = reduced ? '0' : `${markLen}`;

    let introTl: gsap.core.Timeline | null = null;
    if (!reduced) {
      const seen = sessionStorage.getItem('mia_figma_hero_seen') === '1';
      sessionStorage.setItem('mia_figma_hero_seen', '1');
      const speed = seen ? 0.5 : 1;
      const ghosts = window.__miaGhosts;

      introRunning = true;
      const anim = { frame: 0, scale: 0.45, line: 0 };
      const getFrameTarget = () => {
        const sr = section.getBoundingClientRect();
        const pad = Math.max(16, Math.min(36, sr.width * 0.025));
        return { left: sr.left + pad, top: sr.top + 92, width: sr.width - pad * 2, height: sr.height - 112 };
      };

      gsap.set(section.querySelectorAll('[data-hero-meta]'), { opacity: 0, y: 18 });
      inkState.tint = 0;
      if (!webglReady) word.style.color = '#141413';
      applyIntroScale(anim.scale);

      introTl = gsap.timeline({
        onComplete: () => {
          introRunning = false;
          word.style.transform = '';
          redrawTextTexture();
          box.classList.remove('is-on');
          frame.classList.remove('is-on');
          guide.classList.remove('is-on');
          palette.classList.remove('is-on', 'is-picked');
        },
      });

      introTl
        .call(() => {
          const ft = getFrameTarget();
          ghosts?.place(0, ft.left, ft.top, true);
          frame.classList.add('is-on');
          placeRect(frame, { ...ft, width: 0, height: 0 });
        }, [], 0.05)
        .to(anim, {
          frame: 1,
          duration: 0.7 * speed,
          ease: 'power2.inOut',
          onUpdate: () => {
            const ft = getFrameTarget();
            const w = ft.width * anim.frame;
            const h = ft.height * anim.frame;
            placeRect(frame, { left: ft.left, top: ft.top, width: w, height: h });
            ghosts?.place(0, ft.left + w, ft.top + h);
          },
        }, 0.15 * speed)
        .call(() => {
          const b = getLettersBounds();
          ghosts?.place(1, b.left + b.width * 0.56, b.top + b.height * 0.45);
          ghosts?.say(1, langRef.current === 'zh' ? 'Bricolage，特粗' : 'Bricolage, bold', 1400);
          box.classList.add('is-on');
          applyIntroScale(anim.scale);
          const br = box.getBoundingClientRect();
          ghosts?.place(0, br.right, br.bottom);
        }, [], 0.9 * speed)
        .to(anim, {
          scale: 1,
          duration: 0.95 * speed,
          ease: 'power2.inOut',
          onUpdate: () => {
            applyIntroScale(anim.scale);
            const br = box.getBoundingClientRect();
            ghosts?.place(0, br.right, br.bottom);
          },
        }, 1.2 * speed)
        .call(() => {
          const br = box.getBoundingClientRect();
          const sr = section.getBoundingClientRect();
          palette.style.transform = `translate(${Math.min(br.right - sr.left - 118, sr.width - 180)}px, ${Math.max(88, br.top - sr.top - 52)}px)`;
          palette.classList.add('is-on');
          const lastSwatch = palette.lastElementChild?.getBoundingClientRect();
          if (lastSwatch) ghosts?.place(1, lastSwatch.left + lastSwatch.width / 2, lastSwatch.top + lastSwatch.height / 2);
        }, [], 2.2 * speed)
        .call(() => {
          palette.classList.add('is-picked');
          ghosts?.say(1, '#3A1FFF 💙', 1300);
          if (!webglReady) word.style.color = '#3A1FFF';
          const b = getLettersBounds();
          injectFluidAt(b.left + b.width * 0.42, b.top + b.height * 0.5, 45, -24);
        }, [], 2.6 * speed)
        .to(inkState, { tint: 1, duration: 0.5, ease: 'power1.inOut' }, 2.6 * speed)
        .call(() => {
          palette.classList.remove('is-on');
          box.classList.remove('is-on');
          gsap.to(section.querySelectorAll('[data-hero-meta]'), {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'power3.out',
            stagger: 0.08,
          });
        }, [], 3.05 * speed)
        .to(anim, {
          line: 1,
          duration: 0.75 * speed,
          ease: 'power2.inOut',
          onUpdate: () => {
            markPath.style.strokeDashoffset = `${markLen * (1 - anim.line)}`;
          },
        }, 3.25 * speed)
        .call(() => {
          const b = getLettersBounds();
          const cr = claim.getBoundingClientRect();
          const sr = section.getBoundingClientRect();
          guide.style.transform = `translate(${cr.left - sr.left + 32}px, ${b.bottom - sr.top}px)`;
          guide.style.height = `${Math.max(0, cr.top - b.bottom)}px`;
          const sp = guide.querySelector('span');
          if (sp) sp.textContent = `${Math.max(0, Math.round(cr.top - b.bottom))}`;
          guide.classList.add('is-on');
        }, [], 3.85 * speed)
        .call(() => {
          guide.classList.remove('is-on');
          frame.classList.remove('is-on');
          ghosts?.idle(1);
          ghosts?.say(0, langRef.current === 'zh' ? '完成 ✓' : 'Ready ✓', 1800);
        }, [], 4.3 * speed)
        .call(() => ghosts?.idle(0), [], 5.6 * speed);
    }

    return () => {
      introTl?.kill();
      ro.disconnect();
      io.disconnect();
      window.clearInterval(sweepInterval);
      window.removeEventListener('scroll', onScrollLeave);
      gsap.ticker.remove(renderTick);
      section.removeEventListener('pointermove', onPointerMove);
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

      {/* Intro-only Figma choreography chrome */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
        <div
          ref={frameRef}
          className="absolute left-0 top-0 border border-[#3A1FFF] opacity-0 transition-opacity duration-300 [&.is-on]:opacity-100"
        >
          <span className="absolute -top-6 left-0 flex items-center gap-1.5 font-mono text-[11px] whitespace-nowrap text-[#3A1FFF]">
            <svg viewBox="0 0 12 12" className="h-3 w-3 fill-none stroke-current stroke-[1.2]">
              <path d="M3.5 1v10M8.5 1v10M1 3.5h10M1 8.5h10" />
            </svg>
            Hero · Desktop
          </span>
        </div>

        <div
          ref={boxRef}
          className="absolute left-0 top-0 border-[1.5px] border-[#3A1FFF] opacity-0 transition-opacity duration-300 [&.is-on]:opacity-100"
        >
          <i className="absolute -top-1.5 -left-1.5 h-3 w-3 border-[1.5px] border-[#3A1FFF] bg-white" />
          <i className="absolute -top-1.5 -right-1.5 h-3 w-3 border-[1.5px] border-[#3A1FFF] bg-white" />
          <i className="absolute -bottom-1.5 -left-1.5 h-3 w-3 border-[1.5px] border-[#3A1FFF] bg-white" />
          <i className="absolute -right-1.5 -bottom-1.5 h-3 w-3 border-[1.5px] border-[#3A1FFF] bg-white" />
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
          className="absolute left-0 top-0 w-px bg-[#FF5B2E] opacity-0 transition-opacity duration-300 [&.is-on]:opacity-100"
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
                把调研做成让人
                <span className="relative inline-block text-[#3A1FFF]">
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
                <span className="relative inline-block text-[#3A1FFF]">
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
            {lang === 'zh' ? '向下滚动 ↓' : 'Scroll ↓'}
          </p>
        </div>
      </div>
    </section>
  );
}
