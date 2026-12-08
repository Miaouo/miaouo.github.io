import React, { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface MiaGhostsAPI {
  place: (who: 0 | 1, x: number, y: number, instant?: boolean) => void;
  follow: (who: 0 | 1, el: Element | null, rx?: number, ry?: number) => void;
  say: (who: 0 | 1, text: string, ms?: number) => void;
  idle: (who: 0 | 1) => void;
}

declare global {
  interface Window {
    __lenis?: Lenis;
    __miaGhosts?: MiaGhostsAPI;
  }
}

interface GhostState {
  mode: 'idle' | 'placed' | 'follow';
  x: number;
  y: number;
  tx: number;
  ty: number;
  followEl: Element | null;
  rx: number;
  ry: number;
  phase: number;
  sayTimer: number;
}

export function GlobalMotionRig() {
  const ghostsWrapRef = useRef<HTMLDivElement | null>(null);
  const g0Ref = useRef<HTMLDivElement | null>(null);
  const g1Ref = useRef<HTMLDivElement | null>(null);
  const say0Ref = useRef<HTMLSpanElement | null>(null);
  const say1Ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;

    // 1. Lenis smooth scroll synced with GSAP ScrollTrigger
    let lenis: Lenis | null = null;
    let rafTicker: ((time: number) => void) | null = null;

    if (!reduced && !isCoarse) {
      lenis = new Lenis({
        duration: 1.15,
        wheelMultiplier: 0.9,
        smoothWheel: true,
        anchors: true,
      });
      window.__lenis = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      ScrollTrigger.addEventListener('refresh', () => lenis?.resize());
      rafTicker = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(rafTicker);
      gsap.ticker.lagSmoothing(500, 33);
    }

    // Keep ScrollTriggers synced on major height changes, ignoring startup micro-shifts
    let mainRo: ResizeObserver | null = null;
    let mainRefreshTimer = 0;
    let lastMainH = 0;
    let isRefreshingSelf = false;
    const bootTime = performance.now();
    const mainEl = document.querySelector('main');
    if (mainEl) {
      lastMainH = mainEl.offsetHeight;
      mainRo = new ResizeObserver(() => {
        if (isRefreshingSelf) return;
        if (document.documentElement.dataset.customTransition === 'active') return;
        const h = mainEl.offsetHeight;
        if (Math.abs(h - lastMainH) > 24) {
          lastMainH = h;
          window.clearTimeout(mainRefreshTimer);
          const delay = performance.now() - bootTime < 1500 ? 420 : 220;
          mainRefreshTimer = window.setTimeout(() => {
            if (document.documentElement.dataset.customTransition === 'active') return;
            isRefreshingSelf = true;
            requestAnimationFrame(() => {
              ScrollTrigger.refresh();
              lenis?.resize();
              lastMainH = mainEl.offsetHeight;
              window.setTimeout(() => {
                isRefreshingSelf = false;
              }, 120);
            });
          }, delay);
        }
      });
      mainRo.observe(mainEl);
    }

    // 2. Floating header sliding blob + hide-on-scroll-down
    let headerCleanup: (() => void) | null = null;
    let lastScrollY = window.scrollY;

    const bindHeader = () => {
      headerCleanup?.();
      const header = document.querySelector<HTMLElement>('[data-sb-header]');
      const nav = document.querySelector<HTMLElement>('[data-sb-nav]');
      const blob = nav?.querySelector<HTMLElement>('[data-sb-blob]');
      const links = nav ? Array.from(nav.querySelectorAll<HTMLAnchorElement>('a')) : [];

      const moveBlobTo = (el: HTMLAnchorElement | null, snap = false) => {
        if (!blob || !nav) return;
        if (!el) {
          blob.classList.remove('is-on');
          return;
        }
        const nr = nav.getBoundingClientRect();
        const lr = el.getBoundingClientRect();
        blob.classList.toggle('is-snap', snap);
        blob.style.setProperty('--x', `${lr.left - nr.left}px`);
        blob.style.setProperty('--w', `${lr.width}px`);
        blob.classList.add('is-on');
        links.forEach((a) => a.classList.toggle('is-lit', a === el));
        if (snap) {
          requestAnimationFrame(() => blob.classList.remove('is-snap'));
        }
      };

      const activeLink = () => links.find((a) => a.getAttribute('aria-current') === 'page') || null;
      moveBlobTo(activeLink(), true);

      const enterHandlers = links.map((a) => {
        const fn = () => moveBlobTo(a);
        a.addEventListener('pointerenter', fn);
        a.addEventListener('focus', fn);
        return { a, fn };
      });
      const onLeave = () => moveBlobTo(activeLink());
      nav?.addEventListener('pointerleave', onLeave);

      const onResize = () => moveBlobTo(activeLink(), true);
      window.addEventListener('resize', onResize, { passive: true });

      const langObs = new MutationObserver(() => {
        requestAnimationFrame(() => moveBlobTo(activeLink(), true));
      });
      langObs.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-lang'],
      });

      const onScroll = () => {
        if (!header) return;
        const y = window.scrollY;
        if (y < 90 || y < lastScrollY - 4) {
          header.classList.remove('is-away');
        } else if (y > lastScrollY + 10 && y > 140) {
          header.classList.add('is-away');
        }
        lastScrollY = y;
      };
      window.addEventListener('scroll', onScroll, { passive: true });

      headerCleanup = () => {
        enterHandlers.forEach(({ a, fn }) => {
          a.removeEventListener('pointerenter', fn);
          a.removeEventListener('focus', fn);
        });
        nav?.removeEventListener('pointerleave', onLeave);
        window.removeEventListener('resize', onResize);
        window.removeEventListener('scroll', onScroll);
        langObs.disconnect();
      };
    };

    bindHeader();

    // 3. Full-strength Dual Ghost Cursors: Mia · UX (#0038FF) & Mia · UI (#FF5A00)
    const ghostEls = [g0Ref.current, g1Ref.current];
    const sayEls = [say0Ref.current, say1Ref.current];
    const states: [GhostState, GhostState] = [
      {
        mode: 'idle',
        x: 92,
        y: Math.min(window.innerHeight - 120, 620),
        tx: 92,
        ty: Math.min(window.innerHeight - 120, 620),
        followEl: null,
        rx: 0.5,
        ry: 0.5,
        phase: 0.4,
        sayTimer: 0,
      },
      {
        mode: 'idle',
        x: Math.max(240, window.innerWidth - 150),
        y: 190,
        tx: Math.max(240, window.innerWidth - 150),
        ty: 190,
        followEl: null,
        rx: 0.5,
        ry: 0.5,
        phase: 2.3,
        sayTimer: 0,
      },
    ];

    const api: MiaGhostsAPI = {
      place(who, x, y, instant = false) {
        const st = states[who];
        st.mode = 'placed';
        st.followEl = null;
        st.tx = x;
        st.ty = y;
        if (instant) {
          st.x = x;
          st.y = y;
        }
      },
      follow(who, el, rx = 0.55, ry = 0.5) {
        const st = states[who];
        if (!el) {
          st.mode = 'idle';
          st.followEl = null;
          return;
        }
        st.mode = 'follow';
        st.followEl = el;
        st.rx = rx;
        st.ry = ry;
      },
      say(who, text, ms = 2400) {
        const el = ghostEls[who];
        const bubble = sayEls[who];
        const st = states[who];
        if (!el || !bubble) return;
        window.clearTimeout(st.sayTimer);
        bubble.textContent = text;
        el.classList.add('is-saying');
        st.sayTimer = window.setTimeout(() => {
          el.classList.remove('is-saying');
        }, ms);
      },
      idle(who) {
        const st = states[who];
        st.mode = 'idle';
        st.followEl = null;
      },
    };
    window.__miaGhosts = api;

    const syncGhostVisibility = () => {
      const wrap = ghostsWrapRef.current;
      if (!wrap) return;
      const hideOnProjects = window.location.pathname.startsWith('/projects');
      wrap.style.display = hideOnProjects ? 'none' : '';
    };
    syncGhostVisibility();

    const ghostTick = (time: number) => {
      if (reduced || document.hidden || window.innerWidth < 860) return;
      if (document.documentElement.dataset.customTransition === 'active') return;
      if (window.location.pathname.startsWith('/projects')) return;
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      states.forEach((st, idx) => {
        const el = ghostEls[idx];
        if (!el) return;

        if (st.mode === 'idle') {
          if (idx === 0) {
            st.tx = 52 + Math.sin(time * 0.42 + st.phase) * 32;
            st.ty = vh * 0.72 + Math.cos(time * 0.34 + st.phase) * 54;
          } else {
            st.tx = vw - 132 + Math.cos(time * 0.38 + st.phase) * 36;
            st.ty = vh * 0.24 + Math.sin(time * 0.46 + st.phase) * 48;
          }
        } else if (st.mode === 'follow') {
          if (st.followEl && st.followEl.isConnected) {
            const r = st.followEl.getBoundingClientRect();
            st.tx = Math.max(24, Math.min(vw - 44, r.left + r.width * st.rx));
            st.ty = Math.max(72, Math.min(vh - 44, r.top + r.height * st.ry));
          } else {
            st.mode = 'idle';
            st.followEl = null;
          }
        }

        const ease = st.mode === 'placed' ? 0.18 : 0.085;
        st.x += (st.tx - st.x) * ease;
        st.y += (st.ty - st.y) * ease;
        el.style.transform = `translate3d(${st.x.toFixed(1)}px, ${st.y.toFixed(1)}px, 0)`;
        el.classList.toggle('is-left', st.x > vw * 0.66);
      });
    };

    gsap.ticker.add(ghostTick);

    let deferredRefreshTimer = 0;
    const scheduleRefreshAfterTransition = () => {
      window.clearTimeout(deferredRefreshTimer);
      if (document.documentElement.dataset.customTransition === 'active') {
        deferredRefreshTimer = window.setTimeout(scheduleRefreshAfterTransition, 180);
        return;
      }
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        lenis?.resize();
      });
    };

    const onPageLoad = () => {
      lastScrollY = window.scrollY;
      syncGhostVisibility();
      bindHeader();
      api.idle(0);
      api.idle(1);
      scheduleRefreshAfterTransition();
    };
    const onAfterSwap = () => {
      lastScrollY = 0;
      syncGhostVisibility();
      document.querySelector<HTMLElement>('[data-sb-header]')?.classList.remove('is-away');
      api.idle(0);
      api.idle(1);
    };

    document.addEventListener('astro:page-load', onPageLoad);
    document.addEventListener('astro:after-swap', onAfterSwap);

    return () => {
      mainRo?.disconnect();
      window.clearTimeout(mainRefreshTimer);
      window.clearTimeout(deferredRefreshTimer);
      headerCleanup?.();
      document.removeEventListener('astro:page-load', onPageLoad);
      document.removeEventListener('astro:after-swap', onAfterSwap);
      gsap.ticker.remove(ghostTick);
      if (rafTicker) gsap.ticker.remove(rafTicker);
      lenis?.destroy();
      if (window.__lenis === lenis) delete window.__lenis;
      states.forEach((s) => window.clearTimeout(s.sayTimer));
    };
  }, []);

  return (
    <div ref={ghostsWrapRef} className="ghosts hidden md:block" aria-hidden="true">
      <div
        ref={g0Ref}
        className="ghost"
        style={{
          ['--tone' as string]: '#0038FF',
          ['--tag' as string]: '#0038FF',
          color: '#0038FF',
          transform: 'translate3d(72px, 600px, 0)',
        }}
      >
        <svg viewBox="0 0 22 22">
          <path
            d="M3 2l15 8.2-6.6 1.6L8 18.4z"
            fill="currentColor"
            stroke="#fff"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
        <span className="ghost__tag">Mia · UX</span>
        <span ref={say0Ref} className="ghost__say" />
      </div>

      <div
        ref={g1Ref}
        className="ghost is-left"
        style={{
          ['--tone' as string]: '#FF5A00',
          ['--tag' as string]: '#E04E00',
          color: '#FF5A00',
          transform: 'translate3d(1180px, 190px, 0)',
        }}
      >
        <svg viewBox="0 0 22 22">
          <path
            d="M3 2l15 8.2-6.6 1.6L8 18.4z"
            fill="currentColor"
            stroke="#fff"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
        <span className="ghost__tag">Mia · UI</span>
        <span ref={say1Ref} className="ghost__say" />
      </div>
    </div>
  );
}
