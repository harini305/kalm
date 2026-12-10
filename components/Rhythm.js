'use client';
import { useRef, useState } from 'react';
import { gsap, useGSAP, prefersReduced } from '@/lib/gsap';
import Icon from './Icon';
import { inclusions, rhythm } from '@/data/site';
import { srcSet } from '@/lib/img';
import { useAutoplay } from '@/lib/useAutoplay';

// Slots of the fanned deck: front, right, left
const SLOTS = [
  { xPercent: -50, yPercent: -50, rotation: 0, scale: 1, zIndex: 3 },
  { xPercent: -22, yPercent: -50, rotation: 5, scale: 0.86, zIndex: 2 },
  { xPercent: -78, yPercent: -50, rotation: -5, scale: 0.86, zIndex: 1 },
];
const slotOf = (i, active) => (i - active + 3) % 3;

export default function Rhythm() {
  const root = useRef(null);
  const [active, setActive] = useState(0);
  const deck = useRef(null);
  const stage = useRef(null);
  const swipe = useRef(null);

  const { contextSafe } = useGSAP(() => {
    gsap.utils.toArray('.deck-card', root.current).forEach((el, i) => gsap.set(el, SLOTS[slotOf(i, 0)]));
    // Pointer tilt on the whole deck (fine pointers only): the stage turns a few degrees towards the cursor.
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)', () => {
      const el = stage.current;
      gsap.set(el, { transformPerspective: 1100 });
      const rx = gsap.quickTo(el, 'rotationX', { duration: 0.6, ease: 'power3.out' });
      const ry = gsap.quickTo(el, 'rotationY', { duration: 0.6, ease: 'power3.out' });
      const move = (e) => {
        const r = el.getBoundingClientRect();
        ry(((e.clientX - r.left) / r.width - 0.5) * 9);
        rx(-((e.clientY - r.top) / r.height - 0.5) * 6);
      };
      const leave = () => { rx(0); ry(0); };
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerleave', leave);
      return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); };
    });
    return () => mm.revert();
  }, { scope: root });

  const select = contextSafe((next) => {
    if (next === active) return;
    setActive(next);
    const reduce = prefersReduced();
    gsap.utils.toArray('.deck-card', root.current).forEach((el, i) => {
      const { zIndex, ...pos } = SLOTS[slotOf(i, next)];
      gsap.set(el, { zIndex });
      // Moving on screen: ease-in-out, short enough to stay responsive, interruptible (overwrite).
      gsap.to(el, { ...pos, duration: reduce ? 0 : 0.5, ease: 'power3.inOut', overwrite: 'auto' });
    });
  });

  useAutoplay({ section: root, hold: deck, index: active, count: rhythm.length, next: (n) => select(n), seconds: 5, bar: '.deck-tab .tab-bar' });

  const onKey = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const n = (active + (e.key === 'ArrowRight' ? 1 : 2)) % 3;
      select(n);
      root.current.querySelector(`#rhythm-tab-${n}`)?.focus();
    }
  };

  return (
    <section id="rhythm" className="screen rhythm" ref={root} aria-labelledby="rhythm-h">
      <div className="rhythm-grid fill">
        <div className="rhythm-copy" data-reveal>
          <h2 id="rhythm-h">Find your own rhythm.</h2>
          <p className="lead">
            Kalm is a place to settle in and experience island life your way. Spend your mornings by the pool, your afternoons exploring the island,
            and your evenings gathered around the table. Whether you&apos;re here to unwind, reconnect or discover something new, every stay is designed to feel effortless.
          </p>
          <div className="included">
            <div className="included-photo"><img src="/img/g1-4-1600.webp" alt="Breakfast plates and fresh drinks at Kalm Kitchen" loading="lazy" /></div>
            <h3>Included with every stay</h3>
            <ul>
              {inclusions.map((it) => (
                <li key={it.text}><Icon name={it.icon} />{it.text}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="deck" data-reveal ref={deck}>
          <div
            className="deck-stage" id="rhythm-stage" ref={stage}
            onPointerDown={(e) => { swipe.current = e.clientX; }}
            onPointerUp={(e) => {
              if (swipe.current == null) return;
              const dx = e.clientX - swipe.current; swipe.current = null;
              if (Math.abs(dx) > 40) select((active + (dx < 0 ? 1 : 2)) % 3);
            }}
          >
            {rhythm.map((r, i) => {
              const img = srcSet(r.img, 'rhythm');
              return (
                <button
                  key={r.id}
                  type="button"
                  className="deck-card ticket-mask"
                  data-front={active === i || undefined}
                  onClick={() => select(i)}
                  aria-label={`Show ${r.label}`}
                  tabIndex={-1}
                >
                  <span className="photo"><img sizes="(min-width: 900px) 30vw, 70vw" loading="lazy" {...img} alt={r.alt} /></span>
                  <span className="stub">{r.label}</span>
                </button>
              );
            })}
          </div>
          <div className="deck-tabs" role="tablist" aria-label="A day at Kalm" onKeyDown={onKey}>
            {rhythm.map((r, i) => (
              <button
                key={r.id}
                id={`rhythm-tab-${i}`}
                type="button"
                role="tab"
                aria-controls="rhythm-stage"
                className="deck-tab"
                aria-selected={active === i}
                tabIndex={active === i ? 0 : -1}
                onClick={() => select(i)}
                onMouseEnter={() => window.matchMedia('(hover: hover)').matches && select(i)}
              >
                {r.tab}
                <span className="tab-bar" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
