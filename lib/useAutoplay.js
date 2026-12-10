'use client';
import { useEffect, useRef } from 'react';
import { gsap, prefersReduced } from './gsap';

// Auto-advances a set of tabs while its section is on screen. The active tab's bar shows the time left.
// It pauses while the pointer or keyboard focus is inside `hold` (WCAG 2.2.2), and it never runs with reduced motion.
export function useAutoplay({ section, hold, index, count, next, seconds, bar, resetKey }) {
  const tween = useRef(null);
  const state = useRef({ view: false, hold: false });
  const nextRef = useRef(next);
  nextRef.current = next;

  const sync = () => {
    const t = tween.current;
    if (!t) return;
    if (state.current.view && !state.current.hold) t.resume();
    else t.pause();
  };

  useEffect(() => {
    const sec = section.current;
    const h = hold.current;
    if (!sec || !h || prefersReduced()) return undefined;
    const io = new IntersectionObserver(([e]) => { state.current.view = e.isIntersecting; sync(); }, { rootMargin: '-35% 0px -35% 0px' });
    io.observe(sec);
    // Paused while the pointer is over it, or while keyboard focus is inside it.
    const hover = { in: false };
    const focus = { in: false };
    const upd = () => { state.current.hold = hover.in || focus.in; sync(); };
    const on = (e) => { if (e.type === 'pointerenter') { if (e.pointerType === 'mouse') hover.in = true; } else if (h.matches(':focus-within:has(:focus-visible)')) focus.in = true; upd(); };
    const off = (e) => { if (e.type === 'pointerleave') hover.in = false; else if (!h.contains(e.relatedTarget)) focus.in = false; upd(); };
    h.addEventListener('pointerenter', on);
    h.addEventListener('pointerleave', off);
    h.addEventListener('focusin', on);
    h.addEventListener('focusout', off);
    return () => {
      io.disconnect();
      h.removeEventListener('pointerenter', on);
      h.removeEventListener('pointerleave', off);
      h.removeEventListener('focusin', on);
      h.removeEventListener('focusout', off);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (prefersReduced() || count < 2) return undefined;
    const bars = section.current?.querySelectorAll(bar);
    if (!bars || !bars[index]) return undefined;
    gsap.set(bars, { scaleX: 0 });
    // Linear: the bar is a clock, not a movement.
    const t = gsap.to(bars[index], { scaleX: 1, duration: seconds, ease: 'none', paused: true, onComplete: () => nextRef.current((index + 1) % count) });
    tween.current = t;
    sync();
    return () => { t.kill(); if (tween.current === t) tween.current = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, resetKey, count]);
}
