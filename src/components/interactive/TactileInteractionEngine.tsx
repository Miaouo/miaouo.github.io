import React, { useEffect } from 'react';
import gsap from 'gsap';
import { soundEngine } from '../../lib/soundEngine';

declare global {
  interface Window {
    __miaToast?: (message: string) => void;
    __miaCopy?: (text: string, label?: string) => void;
  }
}

export function TactileInteractionEngine() {
  useEffect(() => {
    let toastTimer = 0;

    const showToast = (message: string) => {
      const el = document.getElementById('mia-toast');
      if (!el) return;
      el.textContent = message;
      el.classList.add('is-on');
      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => {
        el.classList.remove('is-on');
      }, 1700);
    };

    const copyText = (text: string, label?: string) => {
      const done = () => {
        soundEngine.playTick(1.06);
        const isZh = document.documentElement.dataset.lang === 'zh';
        showToast(label || (isZh ? `已复制 ${text}` : `Copied ${text}`));
      };
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(() => {
          done();
        });
      } else {
        done();
      }
    };

    window.__miaToast = showToast;
    window.__miaCopy = copyText;

    const syncSoundButtons = (on: boolean) => {
      document.querySelectorAll<HTMLButtonElement>('[data-sound-toggle]').forEach((btn) => {
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        btn.classList.toggle('is-sound-on', on);
        const label = btn.querySelector<HTMLElement>('[data-sound-label]');
        if (label) {
          label.textContent = on ? 'SFX ON' : 'SFX OFF';
        }
      });
    };

    syncSoundButtons(soundEngine.isEnabled());
    const unsubSound = soundEngine.subscribe(syncSoundButtons);

    const isTransitionActive = () => document.documentElement.dataset.customTransition === 'active';

    // Delegate directional button sweep (--fo), copy pills, sound toggle, and tactile audio
    const onPointerEnterOrLeave = (e: PointerEvent) => {
      if (isTransitionActive()) return;
      const target = e.target as HTMLElement | null;
      const sweepEl = target?.closest<HTMLElement>('[data-sweep]');
      if (sweepEl) {
        const rect = sweepEl.getBoundingClientRect();
        const fromLeft = e.clientX < rect.left + rect.width / 2;
        sweepEl.style.setProperty('--fo', fromLeft ? '0%' : '100%');
      }
      if (e.type === 'pointerover' && !window.location.pathname.startsWith('/projects')) {
        const interactive = target?.closest<HTMLElement>('a, button, [role="tab"]');
        if (interactive && !interactive.contains(e.relatedTarget as Node | null)) {
          soundEngine.playHover(e.clientX / Math.max(1, window.innerWidth));
        }
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (isTransitionActive()) return;
      const target = e.target as HTMLElement | null;
      const toggleBtn = target?.closest<HTMLButtonElement>('[data-sound-toggle]');
      if (toggleBtn) {
        soundEngine.toggle();
        return;
      }

      const copyEl = target?.closest<HTMLElement>('[data-copy-text]');
      if (copyEl) {
        const val = copyEl.getAttribute('data-copy-text');
        if (val) {
          e.preventDefault();
          copyText(val);
        }
        return;
      }

      const interactive = target?.closest<HTMLElement>('a, button');
      if (interactive && !interactive.hasAttribute('data-swatch') && !interactive.hasAttribute('data-project-link')) {
        soundEngine.playClick(e.clientX / Math.max(1, window.innerWidth));
      }
    };

    // Lightweight magnetic pull on [data-magnetic] elements (fine pointer only)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const magCleanups: (() => void)[] = [];
    let deferredMagTimer = 0;

    const bindMagnetics = () => {
      magCleanups.splice(0).forEach((fn) => fn());
      if (reduced || !isFine) return;
      document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
        const strength = Number(el.getAttribute('data-magnetic')) || 0.24;
        const xTo = gsap.quickTo(el, 'x', { duration: 0.48, ease: 'power3.out' });
        const yTo = gsap.quickTo(el, 'y', { duration: 0.48, ease: 'power3.out' });
        const onMove = (ev: PointerEvent) => {
          if (isTransitionActive()) return;
          const r = el.getBoundingClientRect();
          xTo((ev.clientX - (r.left + r.width / 2)) * strength);
          yTo((ev.clientY - (r.top + r.height / 2)) * strength);
        };
        const onLeave = () => {
          gsap.to(el, { x: 0, y: 0, duration: 0.85, ease: 'elastic.out(1, 0.42)', overwrite: true });
        };
        el.addEventListener('pointermove', onMove);
        el.addEventListener('pointerleave', onLeave);
        magCleanups.push(() => {
          el.removeEventListener('pointermove', onMove);
          el.removeEventListener('pointerleave', onLeave);
        });
      });
    };

    const scheduleBindMagnetics = () => {
      window.clearTimeout(deferredMagTimer);
      if (isTransitionActive()) {
        deferredMagTimer = window.setTimeout(scheduleBindMagnetics, 240);
        return;
      }
      bindMagnetics();
    };

    bindMagnetics();

    const onPageLoad = () => {
      syncSoundButtons(soundEngine.isEnabled());
      scheduleBindMagnetics();
    };

    document.addEventListener('pointerover', onPointerEnterOrLeave, { passive: true });
    document.addEventListener('pointerout', onPointerEnterOrLeave, { passive: true });
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('astro:page-load', onPageLoad);

    return () => {
      unsubSound();
      window.clearTimeout(toastTimer);
      window.clearTimeout(deferredMagTimer);
      magCleanups.forEach((fn) => fn());
      document.removeEventListener('pointerover', onPointerEnterOrLeave);
      document.removeEventListener('pointerout', onPointerEnterOrLeave);
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('astro:page-load', onPageLoad);
    };
  }, []);

  return null;
}

/** 3D perspective character-flip text span (diegogomes.nl .swap/.ls mechanics) */
export function SwapText({ text, className = '' }: { text: string; className?: string }) {
  // Keep CJK / non-ASCII strings clean without splitting ligatures awkwardly
  const hasCjk = /[\u4e00-\u9fff]/.test(text);
  if (hasCjk) {
    return (
      <span className={`mia-swap-block ${className}`}>
        <span className="mia-swap-f">{text}</span>
        <span className="mia-swap-b" aria-hidden="true">
          {text}
        </span>
      </span>
    );
  }
  return (
    <span className={`mia-swap ${className}`} aria-label={text}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-flex">
        {[...text].map((ch, idx) => (
          <span key={idx} className="mia-ls" style={{ ['--i' as string]: idx }}>
            <span className="mia-ls-f">{ch === ' ' ? '\u00A0' : ch}</span>
            <span className="mia-ls-b">{ch === ' ' ? '\u00A0' : ch}</span>
          </span>
        ))}
      </span>
    </span>
  );
}
