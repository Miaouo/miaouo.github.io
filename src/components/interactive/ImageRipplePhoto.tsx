import { useEffect, useMemo, useRef, useState, type PointerEvent } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const fragmentShader = `
uniform sampler2D uTexture;
uniform sampler2D uDisplacement;
uniform vec2 uScale;
varying vec2 vUv;

const float PI = 3.141592653589793238;

void main() {
  vec4 displacement = texture2D(uDisplacement, vUv);
  float theta = displacement.r * 2.0 * PI;
  vec2 dir = vec2(sin(theta), cos(theta));
  vec2 centeredUv = (vUv - 0.5) * uScale + 0.5;
  vec2 displacedUv = clamp(centeredUv + dir * displacement.r * 0.045, 0.002, 0.998);
  vec4 color = texture2D(uTexture, displacedUv);
  gl_FragColor = color;
}
`;

interface RippleSceneProps {
  src: string;
  pointerRef: React.MutableRefObject<{ x: number; y: number; tick: number }>;
  onReady: () => void;
}

function createBrushTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const g = c.getContext('2d');
  if (g) {
    const grad = g.createRadialGradient(32, 32, 1, 32, 32, 30);
    grad.addColorStop(0, 'rgba(255,255,255,0.92)');
    grad.addColorStop(0.45, 'rgba(255,255,255,0.45)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 64, 64);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  return tex;
}

function RippleModel({ src, pointerRef, onReady }: RippleSceneProps) {
  const { gl, size } = useThree();
  const [photoTex, setPhotoTex] = useState<THREE.Texture | null>(null);
  const wavePoolCount = 48;
  const brushTex = useMemo(() => createBrushTexture(), []);
  const fbo = useMemo(
    () =>
      new THREE.WebGLRenderTarget(256, 340, {
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        depthBuffer: false,
      }),
    []
  );

  const brushScene = useMemo(() => new THREE.Scene(), []);
  const brushCam = useMemo(() => new THREE.OrthographicCamera(-150, 150, 200, -200, -100, 100), []);
  const waveMeshesRef = useRef<THREE.Mesh[]>([]);
  const lastTickRef = useRef(0);
  const currentWaveRef = useRef(0);

  const uniforms = useMemo(
    () => ({
      uTexture: { value: null as THREE.Texture | null },
      uDisplacement: { value: fbo.texture },
      uScale: { value: new THREE.Vector2(1, 1) },
    }),
    [fbo]
  );

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    let mounted = true;
    let loadedTex: THREE.Texture | null = null;
    loader.load(src, (tex) => {
      if (!mounted) {
        tex.dispose();
        return;
      }
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.colorSpace = THREE.NoColorSpace;
      loadedTex = tex;
      setPhotoTex(tex);
      onReady();
    });
    return () => {
      mounted = false;
      loadedTex?.dispose();
    };
  }, [src, onReady]);

  useEffect(() => {
    const geo = new THREE.PlaneGeometry(54, 54, 1, 1);
    const created: THREE.Mesh[] = [];
    for (let i = 0; i < wavePoolCount; i++) {
      const mat = new THREE.MeshBasicMaterial({
        map: brushTex,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const m = new THREE.Mesh(geo, mat);
      m.visible = false;
      m.rotation.z = Math.random() * Math.PI * 2;
      brushScene.add(m);
      created.push(m);
    }
    waveMeshesRef.current = created;

    return () => {
      created.forEach((m) => {
        brushScene.remove(m);
        (m.material as THREE.Material).dispose();
      });
      geo.dispose();
      brushTex.dispose();
      fbo.dispose();
    };
  }, [brushScene, brushTex, fbo]);

  useEffect(() => {
    if (!size.width || !size.height) return;
    brushCam.left = -size.width / 2;
    brushCam.right = size.width / 2;
    brushCam.top = size.height / 2;
    brushCam.bottom = -size.height / 2;
    brushCam.updateProjectionMatrix();

    if (photoTex && photoTex.image) {
      const img = photoTex.image as { width?: number; height?: number };
      const imgAspect = (img.width || 3) / Math.max(1, img.height || 4);
      const boxAspect = size.width / Math.max(1, size.height);
      if (boxAspect > imgAspect) {
        uniforms.uScale.value.set(1, imgAspect / boxAspect);
      } else {
        uniforms.uScale.value.set(boxAspect / imgAspect, 1);
      }
    }
  }, [size.width, size.height, photoTex, brushCam, uniforms]);

  useFrame(({ scene, camera }) => {
    if (!photoTex) return;
    uniforms.uTexture.value = photoTex;

    const p = pointerRef.current;
    if (p.tick !== lastTickRef.current) {
      lastTickRef.current = p.tick;
      const wave = waveMeshesRef.current[currentWaveRef.current];
      if (wave) {
        wave.position.set(p.x - size.width / 2, -p.y + size.height / 2, 0);
        wave.visible = true;
        wave.scale.setScalar(1.25);
        (wave.material as THREE.MeshBasicMaterial).opacity = 0.85;
      }
      currentWaveRef.current = (currentWaveRef.current + 1) % wavePoolCount;
    }

    for (const m of waveMeshesRef.current) {
      if (!m.visible) continue;
      const mat = m.material as THREE.MeshBasicMaterial;
      m.rotation.z += 0.025;
      mat.opacity *= 0.94;
      m.scale.x = 0.98 * m.scale.x + 0.095;
      m.scale.y = 0.98 * m.scale.y + 0.095;
      if (mat.opacity < 0.01) m.visible = false;
    }

    const prevTarget = gl.getRenderTarget();
    gl.setRenderTarget(fbo);
    gl.clearColor(0, 0, 0, 0);
    gl.clear();
    gl.render(brushScene, brushCam);
    gl.setRenderTarget(prevTarget);
    gl.render(scene, camera);
  }, 1);

  if (!photoTex || !size.width || !size.height) return null;

  return (
    <mesh>
      <planeGeometry args={[size.width, size.height, 1, 1]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent={false}
      />
    </mesh>
  );
}

interface ImageRipplePhotoProps {
  src: string;
  alt: string;
  captionEn: string;
  captionZh: string;
  hintEn: string;
  hintZh: string;
}

export function ImageRipplePhoto({
  src,
  alt,
  captionEn,
  captionZh,
  hintEn,
  hintZh,
}: ImageRipplePhotoProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0, tick: 0 });
  const lastPosRef = useRef({ x: -999, y: -999 });
  const [webglReady, setWebglReady] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    try {
      const test = document.createElement('canvas');
      if (test.getContext('webgl2') || test.getContext('webgl')) {
        setWebglReady(true);
      }
    } catch {
      setWebglReady(false);
    }
  }, []);

  const triggerAt = (e: PointerEvent<HTMLDivElement>, force = false) => {
    const rect = boxRef.current?.getBoundingClientRect();
    if (!rect) return;
    const lx = e.clientX - rect.left;
    const ly = e.clientY - rect.top;
    const dist = Math.hypot(lx - lastPosRef.current.x, ly - lastPosRef.current.y);
    if (!force && dist < 4) return;
    lastPosRef.current = { x: lx, y: ly };
    pointerRef.current = {
      x: lx,
      y: ly,
      tick: pointerRef.current.tick + 1,
    };
  };

  return (
    <div className="mx-auto w-full max-w-[360px] select-none rounded-3xl border border-dashed border-[#BFD4F2]/95 bg-white/80 p-3.5 shadow-sm backdrop-blur-xs sm:p-4">
      <div className="mb-2.5 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#64748B]">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#1D4ED8]" />
          <span data-en>{captionEn}</span>
          <span data-zh>{captionZh}</span>
        </span>
        <span className="rounded-full bg-[#EDF3F9] px-2 py-0.5 font-mono text-[9px] font-semibold text-[#1D4ED8]">
          RIPPLE FX
        </span>
      </div>

      <div
        ref={boxRef}
        onPointerMove={(e) => triggerAt(e, false)}
        onPointerDown={(e) => triggerAt(e, true)}
        className="relative aspect-[3/4] w-full cursor-pointer overflow-hidden rounded-2xl border border-[#DCE5F0] bg-[#EDF3F9]"
      >
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover object-center"
        />

        {webglReady && (
          <div
            className={`absolute inset-0 transition-opacity duration-300 ${
              canvasReady ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Canvas
              orthographic
              camera={{ position: [0, 0, 2], zoom: 1 }}
              dpr={[1, 2]}
              gl={{ alpha: true, antialias: true }}
            >
              <RippleModel
                src={src}
                pointerRef={pointerRef}
                onReady={() => setCanvasReady(true)}
              />
            </Canvas>
          </div>
        )}
      </div>

      <p className="mt-2.5 text-center font-mono text-[11px] text-[#64748B]">
        <span data-en>{hintEn}</span>
        <span data-zh>{hintZh}</span>
      </p>
    </div>
  );
}
