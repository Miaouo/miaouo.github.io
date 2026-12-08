import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useLang } from '../../lib/useLang';

type Expression = 'neutral' | 'happy' | 'love' | 'laughing' | 'surprised' | 'wink' | 'cool' | '3d' | 'research';

const CLICK_CYCLE: Expression[] = ['happy', 'love', 'laughing', 'surprised', 'wink', 'cool', 'neutral'];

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

interface RouteGreeting {
  expr: Expression;
  en: string;
  zh: string;
}

function getGreetingForPath(pathname: string): RouteGreeting {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean.endsWith('/process')) {
    return { expr: 'research', en: 'Peek into the process!', zh: '欢迎围观迭代幕后！' };
  }
  switch (clean) {
    case '/':
      return { expr: 'happy', en: 'Hey! Drag the frame 👆', zh: '嗨！试试拖边框 👆' };
    case '/projects':
      return { expr: 'cool', en: '8 cases, pick one!', zh: '8 个作品，随便逛' };
    case '/about':
      return { expr: 'love', en: 'Meet Mia behind scenes', zh: '认识幕后的 Mia ✨' };
    case '/cv':
      return { expr: 'cool', en: 'Print-ready CV here!', zh: '简历就绪，支持打印' };
    case '/projects/mumate':
      return { expr: 'happy', en: 'Calm money, zero red.', zh: '温和预算，告别焦虑' };
    case '/projects/cleanzone-insight':
      return { expr: 'research', en: 'Live sensors at work!', zh: '实时传感，智能排班' };
    case '/projects/moonphase':
      return { expr: 'love', en: 'Soft care, no streaks.', zh: '温柔陪伴，拒绝打卡' };
    case '/projects/fitrealm':
      return { expr: 'wink', en: 'AR fit, privacy first.', zh: 'AR 试衣，隐私前置' };
    case '/projects/bus-station':
      return { expr: 'laughing', en: 'Waiting made playful!', zh: '候车也能超解压！' };
    case '/projects/parkio':
      return { expr: 'cool', en: 'Hands-free smart park.', zh: '三端协同，安全泊车' };
    case '/projects/campus-fire-vr':
      return { expr: 'surprised', en: 'Stay calm, escape safe.', zh: '冷静判断，安全逃生' };
    case '/projects/balenciaga-cacao':
      return { expr: '3d', en: 'Mortise wood × cacao.', zh: '榫卯木盒 × 雕塑黑巧' };
    default:
      return { expr: 'happy', en: 'Exploring Mia’s work!', zh: '正在浏览 Mia 的作品' };
  }
}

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

// Fast 32x22 glowing white pixel-eye LED matrix (zero software shadowBlur cost!)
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

  ctx.fillStyle = '#090A0F';
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = 'rgba(255,255,255,0.045)';
  for (let r = 1; r < rows - 1; r++) {
    for (let c = 1; c < cols - 1; c++) {
      ctx.fillRect(c * cell + 2, r * cell + 2, 4, 4);
    }
  }

  const ox = Math.round(lookX * 2.2);
  const oy = Math.round(lookY * 1.4);
  const litCells: [number, number][] = [];

  const lit = (c: number, r: number) => {
    const x = (c + ox) * cell;
    const y = (r + oy) * cell;
    if (x < 4 || x >= W - 4 || y < 4 || y >= H - 4) return;
    litCells.push([x, y]);
  };

  const rect = (c0: number, r0: number, cw: number, rh: number) => {
    for (let r = r0; r < r0 + rh; r++) {
      for (let c = c0; c < c0 + cw; c++) lit(c, r);
    }
  };

  if (blink && expr === 'neutral') {
    rect(7, 11, 6, 1);
    rect(19, 11, 6, 1);
  } else if (expr === 'neutral') {
    rect(8, 7, 4, 8);
    rect(20, 7, 4, 8);
  } else if (expr === 'happy') {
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
    rect(7, 7, 5, 7);
    rect(20, 9, 5, 5);
    rect(11, 14, 2, 2);
  }

  // Pass 1: crisp luminous ice-blue halo (no slow software Gaussian blur)
  ctx.fillStyle = 'rgba(125, 211, 252, 0.34)';
  for (const [x, y] of litCells) {
    ctx.fillRect(x - 1, y - 1, cell + 2, cell + 2);
  }
  // Pass 2: vivid pure-white LED pixel core
  ctx.fillStyle = '#FFFFFF';
  for (const [x, y] of litCells) {
    ctx.fillRect(x + 1, y + 1, cell - 2, cell - 2);
  }
}

export function GlobalPixelBuddy() {
  const lang = useLang();
  const langRef = useRef(lang);
  langRef.current = lang;

  const [minimized, setMinimized] = useState(false);
  const [bubble, setBubble] = useState('');
  const [isDarkPage, setIsDarkPage] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const exprRef = useRef<Expression>('neutral');
  const bounceRef = useRef(0);
  const clickIdxRef = useRef(0);
  const bubbleTimerRef = useRef(0);
  const routeTimerRef = useRef(0);
  const ledMatsRef = useRef<THREE.MeshStandardMaterial[]>([]);
  const faceCtxRef = useRef<CanvasRenderingContext2D | null>(null);
  const faceTexRef = useRef<THREE.CanvasTexture | null>(null);
  const lookTargetRef = useRef({ x: 0, y: 0 });
  const lookCurRef = useRef({ x: 0, y: 0 });

  const setExpression = (next: Expression, text?: string, ms = 3600) => {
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

    const SIZE = 116;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(SIZE, SIZE, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.24;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 30);
    camera.position.set(0, 0.08, 4.18);

    // Brighter studio key + crisp cobalt rim so chassis edges pop on BOTH light & dark pages
    const amb = new THREE.AmbientLight('#FFFFFF', 1.15);
    const keyLight = new THREE.DirectionalLight('#FFFFFF', 2.05);
    keyLight.position.set(2.4, 3.6, 3.8);
    const rimLight = new THREE.DirectionalLight('#60A5FA', 1.65);
    rimLight.position.set(-3.2, 2.2, -1.8);
    const fillLight = new THREE.DirectionalLight('#FFE8D6', 0.85);
    fillLight.position.set(0.6, -2.5, 2.8);
    scene.add(amb, keyLight, rimLight, fillLight);

    const bot = new THREE.Group();
    scene.add(bot);

    const bodyMat = new THREE.MeshStandardMaterial({
      color: '#2E3038',
      roughness: 0.4,
      metalness: 0.18,
    });
    const bodyGeo = createRoundedBoxGeo(1.78, 1.46, 1.24, 0.16, 4);
    const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
    bot.add(bodyMesh);

    const earGeo = createRoundedBoxGeo(0.22, 0.86, 0.72, 0.06, 3);
    const earMat = new THREE.MeshStandardMaterial({ color: '#23252C', roughness: 0.46, metalness: 0.18 });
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
        emissiveIntensity: 1.85,
        roughness: 0.2,
      });
      ledMats.push(lm);
      const led = new THREE.Mesh(ledGeo, lm);
      led.position.set(bx, 0.51, 0.625);
      bot.add(led);
    }
    ledMatsRef.current = ledMats;

    const screenBezelGeo = createRoundedBoxGeo(1.48, 0.96, 0.06, 0.025, 3);
    const screenBezelMat = new THREE.MeshStandardMaterial({ color: '#111217', roughness: 0.2, metalness: 0.3 });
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
      raf = requestAnimationFrame(animate);
      if (document.hidden) return;

      const t = now * 0.001;
      const lt = lookTargetRef.current;
      const lc = lookCurRef.current;
      lc.x += (lt.x - lc.x) * 0.1;
      lc.y += (lt.y - lc.y) * 0.1;

      if (bounceRef.current > 0.005) bounceRef.current *= 0.86;
      else bounceRef.current = 0;

      bot.position.y = Math.sin(t * 2.2) * 0.06 + Math.sin(bounceRef.current * Math.PI) * 0.24;
      bot.rotation.y = lc.x * 0.44 + Math.sin(t * 0.9) * 0.05;
      bot.rotation.x = lc.y * 0.28 + Math.cos(t * 1.1) * 0.03;
      bot.rotation.z = -lc.x * 0.06;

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

  // Automatic short contextual greeting whenever navigating to any page + global reactions
  useEffect(() => {
    const syncDarkAndGreet = (delayMs = 500) => {
      const darkEl = document.querySelector('[data-project-theme="parkio"], [data-project-theme="campus-fire-vr"]');
      setIsDarkPage(Boolean(darkEl));

      window.clearTimeout(routeTimerRef.current);
      routeTimerRef.current = window.setTimeout(() => {
        const g = getGreetingForPath(window.location.pathname);
        const curLang = document.documentElement.dataset.lang === 'zh' ? 'zh' : 'en';
        setExpression(g.expr, curLang === 'zh' ? g.zh : g.en, 4200);
      }, delayMs);
    };

    // Initial greeting shortly after mount
    syncDarkAndGreet(window.location.pathname === '/' ? 1400 : 520);

    const onPageLoad = () => syncDarkAndGreet(480);

    const onGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target || target.closest('[data-pixel-buddy]')) return;

      const text = (target.closest('a, button')?.textContent || '').toLowerCase();
      if (target.closest('[data-set-lang]')) {
        const nextLang = target.closest('[data-set-lang]')?.getAttribute('data-set-lang') === 'zh' ? 'zh' : 'en';
        const g = getGreetingForPath(window.location.pathname);
        setExpression('wink', nextLang === 'zh' ? g.zh : g.en, 2800);
      } else if (/blender|rhino|fusion|3d|cacao|unity|vr|dmaf/.test(text)) {
        setExpression('3d', langRef.current === 'zh' ? '3D 与实体造物' : '3D & Craft', 2200);
      } else if (/research|sus|think-aloud|co-design|he|usability|调研|评估/.test(text)) {
        setExpression('research', langRef.current === 'zh' ? '交互洞察' : 'UX Insight', 2200);
      } else if (target.closest('[data-project-link]')) {
        setExpression('surprised', langRef.current === 'zh' ? '正在打开案例…' : 'Opening case…', 1800);
      } else if (target.closest('a[href="/cv"]')) {
        setExpression('cool', langRef.current === 'zh' ? '简历已备好' : 'CV ready', 2000);
      }
    };

    const onCustomReact = (e: Event) => {
      const detail = (e as CustomEvent<{ kind?: string; expr?: Expression; mood?: Expression; msg?: string }>).detail;
      if (!detail) return;
      if (detail.kind === 'copied') {
        setExpression('love', langRef.current === 'zh' ? '已复制 ♥' : 'Copied ♥', 2200);
        return;
      }
      const nextExpr = detail.expr || detail.mood;
      if (nextExpr) {
        setExpression(nextExpr, detail.msg, 2400);
      }
    };

    document.addEventListener('astro:page-load', onPageLoad);
    document.addEventListener('click', onGlobalClick, true);
    window.addEventListener('mia:buddy-react', onCustomReact);
    return () => {
      window.clearTimeout(bubbleTimerRef.current);
      window.clearTimeout(routeTimerRef.current);
      document.removeEventListener('astro:page-load', onPageLoad);
      document.removeEventListener('click', onGlobalClick, true);
      window.removeEventListener('mia:buddy-react', onCustomReact);
    };
  }, []);

  const handleBotClick = () => {
    const next = CLICK_CYCLE[clickIdxRef.current % CLICK_CYCLE.length];
    clickIdxRef.current += 1;
    const labelsEn: Record<Expression, string> = {
      neutral: 'idle mode',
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
    setExpression(next, lang === 'zh' ? labelsZh[next] : labelsEn[next], 2400);
  };

  if (minimized) {
    return (
      <button
        type="button"
        data-pixel-buddy
        onClick={() => setMinimized(false)}
        aria-label="Open 3D Pixel Buddy"
        className="no-print fixed right-4 bottom-4 z-40 flex h-12 w-12 cursor-pointer items-center justify-center rounded-2xl border-2 border-[#3A1FFF]/60 bg-[#25262A] text-white shadow-[0_10px_28px_rgba(58,31,255,0.35)] transition-transform hover:scale-110"
      >
        <span className="flex gap-1.5">
          <i className="block h-3 w-1 rounded-[1px] bg-white" />
          <i className="block h-3 w-1 rounded-[1px] bg-white" />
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
        <div
          className={`relative mb-1.5 flex items-center gap-2 rounded-2xl border px-3.5 py-1.5 font-mono text-[11px] font-semibold shadow-xl transition-all ${
            isDarkPage
              ? 'border-white/25 bg-white text-[#141413]'
              : 'border-[#141413]/15 bg-[#141413] text-white'
          }`}
        >
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#3A1FFF] animate-pulse" />
          <span className="whitespace-nowrap">{bubble}</span>
          <span
            aria-hidden="true"
            className={`absolute -bottom-1.5 right-6 h-3 w-3 rotate-45 border-r border-b ${
              isDarkPage ? 'border-white/25 bg-white' : 'border-[#141413]/15 bg-[#141413]'
            }`}
          />
        </div>
      )}

      <div className="group relative h-[96px] w-[96px] sm:h-[116px] sm:w-[116px]">
        <button
          type="button"
          onClick={() => setMinimized(true)}
          aria-label="Minimize 3D buddy"
          className="absolute top-0.5 right-0.5 z-20 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full border border-[#141413]/15 bg-white/95 font-mono text-[10px] text-[#6E6C65] opacity-0 shadow-sm transition-opacity group-hover:opacity-100 hover:bg-[#141413] hover:text-white"
        >
          ×
        </button>

        <button
          type="button"
          onClick={handleBotClick}
          aria-label="Interactive 3D Pixel Buddy"
          className={`relative z-10 h-full w-full cursor-pointer bg-transparent p-0 transition-transform duration-300 hover:scale-[1.06] focus:outline-none ${
            isDarkPage
              ? 'drop-shadow-[0_10px_22px_rgba(96,165,250,0.32)]'
              : 'drop-shadow-[0_10px_18px_rgba(20,20,19,0.22)]'
          }`}
        >
          <canvas ref={canvasRef} width={116} height={116} className="h-full w-full" />
        </button>
      </div>
    </div>
  );
}
