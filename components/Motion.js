'use client';
import { useEffect, useState } from 'react';
import { gsap, ScrollTrigger, SplitText, useGSAP } from '@/lib/gsap';
import { Social } from './Icon';
import { wa } from '@/data/site';

// Global reveal system. Content is visible in CSS; GSAP only adds the entrance, so nothing can get stuck hidden.
export function Reveals() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.9) return; // already on screen at load: show as is
        gsap.from(el, {
          opacity: 0, y: 18, duration: 0.7, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      });
      // Failsafe: if anything is still mid-entrance after 2.5s of being in view, finish it.
      const t = setTimeout(() => {
        ScrollTrigger.refresh();
        gsap.utils.toArray('[data-reveal]').forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.top < window.innerHeight && r.bottom > 0) gsap.set(el, { opacity: 1, y: 0 });
        });
      }, 2500);
      return () => clearTimeout(t);
    });
    return () => mm.revert();
  });
  return null;
}

// Section scenes. Everything is visible in CSS; these only add entrances for content still below the fold,
// each plays once, and a failsafe finishes any entrance 2.5s after it starts.
export function Scenes() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add({ motion: '(prefers-reduced-motion: no-preference)', fine: '(hover: hover) and (pointer: fine)' }, (ctx) => {
      const { motion, fine } = ctx.conditions;
      const cleanups = [];

      if (motion) {
        const below = (el) => el && el.getBoundingClientRect().top > window.innerHeight * 0.85;
        const enter = (trigger, build, start = 'top 82%') => {
          if (!below(trigger)) return;
          const tl = gsap.timeline({ paused: true });
          build(tl);
          ScrollTrigger.create({
            trigger, start, once: true,
            onEnter: () => { tl.play(); const t = setTimeout(() => tl.progress(1), 2500); cleanups.push(() => clearTimeout(t)); },
          });
        };
        const $ = (sel) => gsap.utils.toArray(sel);

        // Headings rise line by line out of a mask.
        $('main h2').forEach((h) => {
          if (!below(h)) return;
          let played = false;
          SplitText.create(h, {
            type: 'lines', mask: 'lines', autoSplit: true,
            onSplit: (self) => {
              if (played) return undefined;
              return gsap.from(self.lines, {
                yPercent: 110, duration: 0.95, ease: 'power4.out', stagger: 0.09,
                scrollTrigger: { trigger: h, start: 'top 86%', once: true, onEnter: () => { played = true; } },
              });
            },
          });
        });

        // Photographs open with a wipe from the top edge.
        $('.included-photo, .frame, .letter-photo, .know-photo, .room-preview').forEach((el) =>
          enter(el, (tl) => tl.from(el, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.1, ease: 'power3.inOut', clearProps: 'clipPath' })));

        // Deck: the fanned stage rises in (the cards' own transforms belong to Rhythm).
        const stage = document.querySelector('.deck-stage');
        enter(stage, (tl) => tl.from(stage, { y: 80, opacity: 0, duration: 1, ease: 'power3.out' }));

        // Map: unfolds, then the pins pop in one by one.
        const map = document.querySelector('.map');
        enter(map, (tl) => tl
          .from(map, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1, ease: 'power3.inOut', clearProps: 'clipPath' })
          .from('.map .hot', { scale: 0, duration: 0.45, ease: 'back.out(2.2)', stagger: 0.045, clearProps: 'transform' }, '-=0.35'));

        // Small groups build in sequence.
        const stagger = (container, items, vars = {}) => {
          const c = document.querySelector(container);
          enter(c, (tl) => tl.from(c.querySelectorAll(items), { y: 22, opacity: 0, duration: 0.7, ease: 'power3.out', stagger: 0.06, clearProps: 'transform,opacity', ...vars }));
        };
        stagger('.included ul', 'li', { y: 14, stagger: 0.05 });
        stagger('.chips', '.chip', { y: 12, stagger: 0.035 });
        stagger('.panels', '.panel', { y: 70, duration: 0.9, stagger: 0.09 });
        stagger('.names', '.name-btn', { y: 12, stagger: 0.05 });
        stagger('.offer-rows', 'li', { y: 10, stagger: 0.06 });
        stagger('.know-list', 'li', { y: 10, stagger: 0.05 });

        // Photo wall: tiles open upward in a wave.
        const wall = document.querySelector('.wall');
        enter(wall, (tl) => tl.from('.wall .tile', { clipPath: 'inset(100% 0% 0% 0%)', duration: 0.9, ease: 'power3.inOut', stagger: 0.07, clearProps: 'clipPath' }));

        // 20% counts up when the coupon arrives.
        const big = document.querySelector('.offer-big span');
        enter(big, (tl) => {
          const o = { v: 0 };
          big.textContent = '0%';
          tl.to(o, { v: 20, duration: 1.3, ease: 'power2.out', onUpdate: () => { big.textContent = `${Math.round(o.v)}%`; } });
        }, 'top 88%');

        // Quiet parallax inside framed photos (scrubbed, transform only).
        $('.included-photo img, .know-photo img, .letter-photo img, .sheet-photo img').forEach((img) => {
          gsap.fromTo(img, { yPercent: -5, scale: 1.12 }, {
            yPercent: 5, scale: 1.12, ease: 'none',
            scrollTrigger: { trigger: img.closest('.sheet') || img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
          });
        });

        // Reading progress along the top edge.
        gsap.to('.scroll-progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
      }

      // Magnetic buttons: pulled a few pixels towards the cursor, settle back on leave.
      if (motion && fine) {
        $btns().forEach((b) => {
          const xTo = gsap.quickTo(b, 'x', { duration: 0.45, ease: 'power3.out' });
          const yTo = gsap.quickTo(b, 'y', { duration: 0.45, ease: 'power3.out' });
          const move = (e) => {
            const r = b.getBoundingClientRect();
            xTo(gsap.utils.clamp(-8, 8, (e.clientX - r.left - r.width / 2) * 0.2));
            yTo(gsap.utils.clamp(-5, 5, (e.clientY - r.top - r.height / 2) * 0.3));
          };
          const leave = () => { xTo(0); yTo(0); };
          const down = () => gsap.to(b, { scale: 0.97, duration: 0.12, ease: 'power2.out' });
          const up = () => gsap.to(b, { scale: 1, duration: 0.25, ease: 'power3.out' });
          b.addEventListener('pointermove', move);
          b.addEventListener('pointerleave', leave);
          b.addEventListener('pointerdown', down);
          b.addEventListener('pointerup', up);
          b.addEventListener('pointerleave', up);
          cleanups.push(() => {
            b.removeEventListener('pointermove', move); b.removeEventListener('pointerleave', leave);
            b.removeEventListener('pointerdown', down); b.removeEventListener('pointerup', up); b.removeEventListener('pointerleave', up);
          });
        });
      }
      return () => cleanups.forEach((f) => f());
    });
    return () => mm.revert();
  });
  return <div className="scroll-progress" aria-hidden="true" />;
}
const $btns = () => gsap.utils.toArray('main .btn, .footer .btn');

export function WhatsAppFloat() {
  const [hidden, setHidden] = useState(true);
  useEffect(() => {
    const hero = document.getElementById('top');
    const footer = document.querySelector('.footer');
    const state = { hero: true, footer: false };
    const update = () => setHidden(state.hero || state.footer);
    const o1 = new IntersectionObserver(([e]) => { state.hero = e.isIntersecting; update(); });
    const o2 = new IntersectionObserver(([e]) => { state.footer = e.isIntersecting; update(); });
    if (hero) o1.observe(hero); else state.hero = false;
    if (footer) o2.observe(footer);
    update();
    return () => { o1.disconnect(); o2.disconnect(); };
  }, []);
  return (
    <a className={`wa-float${hidden ? ' is-hidden' : ''}`} href={wa('Hi Kalm Lembongan')} target="_blank" rel="noopener noreferrer" aria-label="Chat with Kalm Lembongan on WhatsApp" tabIndex={hidden ? -1 : 0}>
      <Social name="whatsapp" />
    </a>
  );
}
