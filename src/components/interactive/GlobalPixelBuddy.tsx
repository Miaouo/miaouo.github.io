import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useLang } from '../../lib/useLang';

type Expression = 'neutral' | 'happy' | 'love' | 'laughing' | 'surprised' | 'wink' | 'cool' | '3d' | 'research';

const CLICK_CYCLE: Expression[] = ['happy', 'love', 'laughing', 'surprised', 'wink', 'cool', 'neutral'];

// Top-left 3 RGB LED colors per expression (exact lilpix.dhrv.pw signature)
const LED_PALETTES: Record<Expression, [string, string, string]> = {
  neutral: ['#FF3B30', '#34C759', '#0A84FF'],
  happy: ['#FFCC00', '#34C759', '#FFCC00'],
  love: ['#FF2D55', '#FF77CD', '#FF2D55'],
  laughing: ['#FFD60A', '#FF9F0A', '#FFD60A'],
  surprised: ['#64D2FF', '#FFFFFF', '#64D2FF'],
  wink: ['#5E5CE6', '#FFD60A', '#5E5CE6'],
  cool: ['#0038FF', '#38BDF8', '#0038FF'],
  '3d': ['#0038FF', '#FF5A00', '#38BDF8'],
  research: ['#FFB400', '#FFFFFF', '#34C759'],
};

function createRoundedBoxGeo(w: number, h: number, d: number, r: number, segs = 4): THREE.ExtrudeGeometry {
  const hw = w / 2 - r;
  const hh = h / 2 - r;
  const shape = new THREE.Shape();
  shape.moveTo(-hw, -h / 2);
  shape.lineTo(hw, -h / 2);
  shape.quadraticCurveTo(w / 2, -h / 2, w / 2, -hh);
  shape.lineTo(w / 2, hh);
  shape.quadraticCurveTo(w / 2, h / 2, hw, h / 2);
  shape.lineTo(-hw, h / 2);
  shape.quadraticCurveTo(-w / 2, h / 2, -w / 2, hh);
  shape.lineTo(-w / 2, -hh);
  shape.quadraticCurveTo(-w / 2, -h / 2, -hw, -h / 2);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.05, d - r * 2),
    bevelEnabled: true,
    bevelSegments: segs,
    steps: 1,
    bevelSize: r,
    bevelThickness: r,
  });
  geo.center();
  return geo;
}

// Draw 32x22 pure glowing white pixel-eye LED matrix (faithful to lilpix.dhrv.pw: eyes only, no mouth)
function drawPixelFace(
  ctx: CanvasRenderingContext2D,
  expr: Expression,
  lookX: number,
  lookY: number,
  blink: boolean
) {
  const W = 256;
  const H = 176;
  const cols = 32;
  const rows = 22;
  const cell = 8;

  ctx.fillStyle = '#09090B';
  ctx.fillRect(0, 0, W, H);

  // Subtle unlit LED grid dots
  ctx.fillStyle = 'rgba(255,255,255,0.035)';
  for (let r = 1; r < rows - 1; r++) {
    for (let c = 1; c < cols - 1; c++) {
      ctx.fillRect(c * cell + 2, r * cell + 2, 4, 4);
    }
  }

  const ox = Math.round(lookX * 2.2);
  const oy = Math.round(lookY * 1.4);

  const lit = (c: number, r: number) => {
    const x = (c + ox) * cell;
    const y = (r + oy) * cell;
    if (x < 4 || x >= W - 4 || y < 4 || y >= H - 4) return;
    ctx.shadowColor = '#E0F2FE';
    ctx.shadowBlur = 14;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(x + 1, y + 1, cell - 2, cell - 2);
  };

  const rect = (c0: number, r0: number, cw: number, rh: number) => {
    for (let r = r0; r < r0 + rh; r++) {
      for (let c = c0; c < c0 + cw; c++) lit(c, r);
    }
  };

  if (blink && expr === 'neutral') {
    rect(7, 11, 6, 1);
    rect(19, 11, 6, 1);
    ctx.shadowBlur = 0;
    return;
  }

  if (expr === 'neutral') {
    rect(8, 7, 4, 8);
    rect(20, 7, 4, 8);
  } else if (expr === 'happy') {
    // ^ ^ pixel arches
    const arch = (cx: number) => {
      rect(cx + 1, 8, 4, 2);
      rect(cx, 10, 2, 2);
      rect(cx + 4, 10, 2, 2);
      rect(cx - 1, 12, 2, 1);
      rect(cx + 5, 12, 2, 1);
    };
    arch(7);
    arch(19);
  } else if (expr === 'love') {
    const heart = (cx: number) => {
      const pts = [
        [1, 0], [2, 0], [4, 0], [5, 0],
        [0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1],
        [0, 2], [1, 2], [2, 2], [3, 2], [4, 2], [5, 2], [6, 2],
        [1, 3], [2, 3], [3, 3], [4, 3], [5, 3],
        [2, 4], [3, 4], [4, 4],
        [3, 5],
      ];
      pts.forEach(([dx, dy]) => lit(cx + dx, 8 + dy));
    };
    heart(6);
    heart(19);
  } else if (expr === 'laughing') {
    // > <
    const leftPts = [[0, 0], [1, 0], [2, 1], [3, 1], [4, 2], [3, 3], [2, 3], [1, 4], [0, 4]];
    leftPts.forEach(([dx, dy]) => lit(8 + dx, 9 + dy));
    const rightPts = [[4, 0], [3, 0], [2, 1], [1, 1], [0, 2], [1, 3], [2, 3], [3, 4], [4, 4]];
    rightPts.forEach(([dx, dy]) => lit(19 + dx, 9 + dy));
  } else if (expr === 'surprised') {
    const ring = (cx: number) => {
      rect(cx, 7, 6, 2);
      rect(cx, 13, 6, 2);
      rect(cx, 9, 2, 4);
      rect(cx + 4, 9, 2, 4);
    };
    ring(7);
    ring(19);
  } else if (expr === 'wink') {
    rect(8, 7, 4, 8);
    rect(19, 10, 6, 2);
    rect(20, 9, 4, 1);
  } else if (expr === 'cool') {
    rect(6, 9, 8, 4);
    rect(18, 9, 8, 4);
    rect(14, 10, 4, 2);
  } else if (expr === '3d') {
    // Wireframe hollow square goggles
    const sq = (cx: number) => {
      rect(cx, 8, 7, 1);
      rect(cx, 14, 7, 1);
      rect(cx, 8, 1, 7);
      rect(cx + 6, 8, 1, 7);
      rect(cx + 2, 10, 3, 3);
    };
    sq(6);
    sq(19);
    rect(13, 11, 6, 1);
  } else if (expr === 'research') {
    // Big curious scanning eyes
    rect(7, 7, 5, 7);
    rect(20, 9, 5, 5);
    rect(11, 14, 2, 2);
  }

  ctx.shadowBlur = 0;
}

export function GlobalPixelBuddy() {
  const lang = useLang();
  const [minimized, setMinimized] = useState(false);
  const [bubble, setBubble] = useState('');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const exprRef = useRef<Expression>('neutral');
  const bounceRef = useRef(0);
  const clickIdxRef = useRef(0);
  const bubbleTimerRef = useRef(0);
  const ledMatsRef = useRef<THREE.MeshStandardMaterial[]>([]);
  const faceCtxRef = useRef<CanvasRenderingContext2D | null>(null);
  const faceTexRef = useRef<THREE.CanvasTexture | null>(null);
  const lookTargetRef = useRef({ x: 0, y: 0 });
  const lookCurRef = useRef({ x: 0, y: 0 });

  const setExpression = (next: Expression, text?: string, ms = 2400) => {
    exprRef.current = next;
    bounceRef.current = 1;
    const cols = LED_PALETTES[next];
    ledMatsRef.current.forEach((m, i) => {
      const c = new THREE.Color(cols[i]);
      m.color.copy(c);
      m.emissive.copy(c);
    });
    if (faceCtxRef.current && faceTexRef.current) {
      drawPixelFace(faceCtxRef.current, next, lookCurRef.current.x, lookCurRef.current.y, false);
      faceTexRef.current.needsUpdate = true;
    }
    if (text) {
      window.clearTimeout(bubbleTimerRef.current);
      setBubble(text);
      bubbleTimerRef.current = window.setTimeout(() => setBubble(''), ms);
    }
  };

  useEffect(() => {
    if (minimized) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const SIZE = 132;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(SIZE, SIZE, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 30);
    camera.position.set(0, 0.08, 4.35);

    // Studio rim + top soft lighting (faithful to lilpix.dhrv.pw)
    const amb = new THREE.AmbientLight('#FFFFFF', 0.95);
    const keyLight = new THREE.DirectionalLight('#FFFFFF', 1.85);
    keyLight.position.set(2.4, 3.6, 3.8);
    const rimLight = new THREE.DirectionalLight('#93C5FD', 1.1);
    rimLight.position.set(-3.2, 2.0, -2.2);
    const fillLight = new THREE.DirectionalLight('#FFF1E6', 0.65);
    fillLight.position.set(0, -2.5, 2.5);
    scene.add(amb, keyLight, rimLight, fillLight);

    const bot = new THREE.Group();
    scene.add(bot);

    // 1. Matte dark graphite rounded cube chassis
    const bodyMat = new THREE.MeshStandardMaterial({
      color: '#25262A',
      roughness: 0.46,
      metalness: 0.12,
    });
    const bodyGeo = createRoundedBoxGeo(1.78, 1.46, 1.24, 0.16, 4);
    const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
    bot.add(bodyMesh);

    // 2. Stepped side "ears" with dark ventilation slots
    const earGeo = createRoundedBoxGeo(0.22, 0.86, 0.72, 0.06, 3);
    const earMat = new THREE.MeshStandardMaterial({ color: '#1D1E22', roughness: 0.52, metalness: 0.14 });
    const leftEar = new THREE.Mesh(earGeo, earMat);
    leftEar.position.set(-0.94, -0.02, 0.02);
    const rightEar = new THREE.Mesh(earGeo, earMat);
    rightEar.position.set(0.94, -0.02, 0.02);
    bot.add(leftEar, rightEar);

    const ventGeo = new THREE.BoxGeometry(0.04, 0.055, 0.42);
    const ventMat = new THREE.MeshStandardMaterial({ color: '#0A0A0C', roughness: 0.8 });
    for (let i = -2; i <= 2; i++) {
      const vl = new THREE.Mesh(ventGeo, ventMat);
      vl.position.set(-1.045, i * 0.12 - 0.02, 0.02);
      const vr = new THREE.Mesh(ventGeo, ventMat);
      vr.position.set(1.045, i * 0.12 - 0.02, 0.02);
      bot.add(vl, vr);
    }

    // 3. Top-left 3 recessed RGB LED squares
    const bezelGeo = new THREE.BoxGeometry(0.14, 0.14, 0.05);
    const bezelMat = new THREE.MeshStandardMaterial({ color: '#0F1013', roughness: 0.4 });
    const ledGeo = new THREE.BoxGeometry(0.095, 0.095, 0.06);
    const initCols = LED_PALETTES[exprRef.current];
    const ledMats: THREE.MeshStandardMaterial[] = [];

    for (let i = 0; i < 3; i++) {
      const bx = -0.58 + i * 0.18;
      const bz = new THREE.Mesh(bezelGeo, bezelMat);
      bz.position.set(bx, 0.51, 0.61);
      bot.add(bz);

      const lm = new THREE.MeshStandardMaterial({
        color: initCols[i],
        emissive: initCols[i],
        emissiveIntensity: 1.65,
        roughness: 0.2,
      });
      ledMats.push(lm);
      const led = new THREE.Mesh(ledGeo, lm);
      led.position.set(bx, 0.51, 0.625);
      bot.add(led);
    }
    ledMatsRef.current = ledMats;

    // 4. Glossy recessed visor bezel + 32x22 glowing white pixel-eye screen
    // NOTE: ExtrudeGeometry depth=0.05 + 2*bevelThickness(0.025) = 0.10 total Z -> front face at 0.61 + 0.05 = 0.660
    const screenBezelGeo = createRoundedBoxGeo(1.48, 0.96, 0.06, 0.025, 3);
    const screenBezelMat = new THREE.MeshStandardMaterial({ color: '#111215', roughness: 0.22, metalness: 0.28 });
    const screenBezel = new THREE.Mesh(screenBezelGeo, screenBezelMat);
    screenBezel.position.set(0, -0.1, 0.61);
    bot.add(screenBezel);

    const faceCanvas = document.createElement('canvas');
    faceCanvas.width = 256;
    faceCanvas.height = 176;
    const faceCtx = faceCanvas.getContext('2d');
    faceCtxRef.current = faceCtx;
    if (faceCtx) drawPixelFace(faceCtx, exprRef.current, 0, 0, false);

    const faceTex = new THREE.CanvasTexture(faceCanvas);
    faceTex.colorSpace = THREE.SRGBColorSpace;
    faceTex.minFilter = THREE.LinearFilter;
    faceTex.magFilter = THREE.NearestFilter;
    faceTex.needsUpdate = true;
    faceTexRef.current = faceTex;

    const screenGeo = new THREE.PlaneGeometry(1.36, 0.86);
    const screenMat = new THREE.MeshBasicMaterial({ map: faceTex, toneMapped: false });
    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.set(0, -0.1, 0.668);
    bot.add(screenMesh);

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const r = canvas.getBoundingClientRect();
      const cx = r.left + r.width * 0.5;
      const cy = r.top + r.height * 0.5;
      const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth * 0.45)));
      const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / (window.innerHeight * 0.45)));
      lookTargetRef.current = { x: nx, y: ny };
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let raf = 0;
    let lastBlink = performance.now();
    let blinking = false;
    let lastDrawKey = '';

    const animate = (now: number) => {
      const t = now * 0.001;
      const lt = lookTargetRef.current;
      const lc = lookCurRef.current;
      lc.x += (lt.x - lc.x) * 0.1;
      lc.y += (lt.y - lc.y) * 0.1;

      // Gentle float + cursor head tracking + click hop
      if (bounceRef.current > 0.005) bounceRef.current *= 0.86;
      else bounceRef.current = 0;

      bot.position.y = Math.sin(t * 2.2) * 0.055 + Math.sin(bounceRef.current * Math.PI) * 0.22;
      bot.rotation.y = lc.x * 0.42 + Math.sin(t * 0.9) * 0.05;
      bot.rotation.x = lc.y * 0.28 + Math.cos(t * 1.1) * 0.03;
      bot.rotation.z = -lc.x * 0.06;

      // Natural periodic blink in neutral state
      if (exprRef.current === 'neutral') {
        if (!blinking && now - lastBlink > 3600) {
          blinking = true;
          lastBlink = now;
        } else if (blinking && now - lastBlink > 130) {
          blinking = false;
          lastBlink = now;
        }
      } else {
        blinking = false;
      }

      const drawKey = `${exprRef.current}:${Math.round(lc.x * 2)}:${Math.round(lc.y * 2)}:${blinking ? 1 : 0}`;
      if (drawKey !== lastDrawKey && faceCtx) {
        lastDrawKey = drawKey;
        drawPixelFace(faceCtx, exprRef.current, lc.x, lc.y, blinking);
        faceTex.needsUpdate = true;
      }

      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onPointerMove);
      bodyGeo.dispose();
      bodyMat.dispose();
      earGeo.dispose();
      earMat.dispose();
      ventGeo.dispose();
      ventMat.dispose();
      bezelGeo.dispose();
      bezelMat.dispose();
      ledGeo.dispose();
      ledMats.forEach((m) => m.dispose());
      screenBezelGeo.dispose();
      screenBezelMat.dispose();
      screenGeo.dispose();
      screenMat.dispose();
      faceTex.dispose();
      renderer.dispose();
    };
  }, [minimized]);

  // Global cross-site reactions on clicking different elements (not only the bot!)
  useEffect(() => {
    const onGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target || target.closest('[data-pixel-buddy]')) return;

      const text = (target.closest('a, button')?.textContent || '').toLowerCase();
      if (target.closest('[data-set-lang]')) {
        setExpression('wink', 'EN ↔ 中文', 1800);
      } else if (/blender|rhino|fusion|3d|cacao|unity|vr|dmaf/.test(text)) {
        setExpression('3d', '3D & Craft', 2200);
      } else if (/research|sus|think-aloud|co-design|he|usability|调研|评估/.test(text)) {
        setExpression('research', 'UX Insight', 2200);
      } else if (target.closest('[data-project-link]')) {
        setExpression('surprised', 'Opening case…', 2000);
      } else if (target.closest('a[href="/cv"]')) {
        setExpression('cool', 'CV ready', 2000);
      }
    };

    const onCustomReact = (e: Event) => {
      const kind = (e as CustomEvent<{ kind?: string }>).detail?.kind;
      if (kind === 'copied') setExpression('love', 'Copied ♥', 2200);
    };

    document.addEventListener('click', onGlobalClick, true);
    window.addEventListener('mia:buddy-react', onCustomReact);
    return () => {
      window.clearTimeout(bubbleTimerRef.current);
      document.removeEventListener('click', onGlobalClick, true);
      window.removeEventListener('mia:buddy-react', onCustomReact);
    };
  }, []);

  const handleBotClick = () => {
    const next = CLICK_CYCLE[clickIdxRef.current % CLICK_CYCLE.length];
    clickIdxRef.current += 1;
    const labelsEn: Record<Expression, string> = {
      neutral: 'idle',
      happy: 'happy ^ ^',
      love: 'love ♥',
      laughing: 'haha > <',
      surprised: 'whoa!',
      wink: 'wink ;)',
      cool: 'cool mode',
      '3d': '3D mode',
      research: 'researching',
    };
    const labelsZh: Record<Expression, string> = {
      neutral: '待机中',
      happy: '开心 ^ ^',
      love: '喜欢 ♥',
      laughing: '哈哈 > <',
      surprised: '哇哦！',
      wink: '眨眼 ;)',
      cool: '酷炫模式',
      '3d': '3D 造物',
      research: '调研模式',
    };
    setExpression(next, lang === 'zh' ? labelsZh[next] : labelsEn[next], 2200);
  };

  if (minimized) {
    return (
      <button
        type="button"
        data-pixel-buddy
        onClick={() => setMinimized(false)}
        aria-label="Open 3D Pixel Buddy"
        className="no-print fixed right-4 bottom-4 z-40 flex h-11 w-11 cursor-pointer items-center justify-center rounded-2xl border border-[#141413]/20 bg-[#25262A] text-white shadow-lg transition-transform hover:scale-110"
      >
        <span className="flex gap-1.5">
          <i className="block h-2.5 w-1 rounded-[1px] bg-white" />
          <i className="block h-2.5 w-1 rounded-[1px] bg-white" />
        </span>
      </button>
    );
  }

  return (
    <div
      data-pixel-buddy
      className="no-print fixed right-3 bottom-3 z-40 flex flex-col items-end select-none sm:right-5 sm:bottom-5"
    >
      {bubble && (
        <div className="mb-1 rounded-full border border-[#141413]/12 bg-white/95 px-3 py-1 font-mono text-[11px] font-semibold text-[#141413] shadow-md backdrop-blur-xs">
          {bubble}
        </div>
      )}

      <div className="group relative h-[132px] w-[132px]">
        <button
          type="button"
          onClick={() => setMinimized(true)}
          aria-label="Minimize 3D buddy"
          className="absolute top-1 right-1 z-20 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full border border-[#141413]/15 bg-white/90 font-mono text-[10px] text-[#6E6C65] opacity-0 shadow-xs transition-opacity group-hover:opacity-100 hover:bg-[#141413] hover:text-white"
        >
          ×
        </button>

        <button
          type="button"
          onClick={handleBotClick}
          aria-label="Interactive 3D Lilpix buddy"
          className="h-full w-full cursor-pointer bg-transparent p-0 focus:outline-none"
        >
          <canvas ref={canvasRef} width={132} height={132} className="h-full w-full" />
        </button>
      </div>
    </div>
  );
}
