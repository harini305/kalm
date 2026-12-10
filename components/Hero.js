'use client';
import { useRef } from 'react';
import { gsap, useGSAP, SplitText } from '@/lib/gsap';
import { heroFacts } from '@/data/site';

export default function Hero() {
  const root = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Slow drift on the media wrapper only (never on the video itself), sine ease so the turnaround is soft.
      gsap.fromTo('.hero-media', { scale: 1 }, { scale: 1.04, duration: 10, ease: 'sine.inOut', yoyo: true, repeat: -1, force3D: true });
      // First-visit entrance: the headline rises word by word out of a mask, then the rest follows.
      const split = SplitText.create('.hero h1', { type: 'words', mask: 'words' });
      const tl = gsap.timeline({ delay: 0.15 });
      tl.from(split.words, { yPercent: 110, duration: 1, ease: 'power4.out', stagger: 0.09 })
        .from('.hero-content > :not(h1)', { y: 22, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1 }, 0.35)
        .from('.hero-facts', { yPercent: 100, duration: 0.8, ease: 'power3.out' }, 0.45)
        .from('.hero-fact', { opacity: 0, y: 10, duration: 0.5, ease: 'power3.out', stagger: 0.07 }, 0.75);
      // "18 stays" counts up with the facts bar.
      const first = root.current.querySelector('.hero-fact b');
      const m = first?.textContent.match(/^(\d+)(.*)$/);
      if (m) {
        const o = { v: 0 };
        tl.to(o, { v: +m[1], duration: 1.2, ease: 'power2.out', onUpdate: () => { first.textContent = `${Math.round(o.v)}${m[2]}`; } }, 0.6);
      }
      // Leaving the hero: copy lifts away faster than the video, which sinks slightly (depth, scrubbed to scroll).
      const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true };
      gsap.to('.hero-content', { y: () => -window.innerHeight * 0.18, ease: 'none', scrollTrigger: st });
      gsap.to('.hero video', { yPercent: 12, ease: 'none', scrollTrigger: { ...st } });
      return () => split.revert();
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <section id="top" className="hero" ref={root} aria-label="Kalm Lembongan">
      <div className="hero-media">
        <video autoPlay muted loop playsInline preload="auto" poster="/video/hero-poster.webp" aria-hidden="true">
          <source src="/video/hero-720.mp4" type="video/mp4" media="(max-width: 899px)" />
          <source src="/video/hero.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="hero-content">
        <h1>Find your Kalm</h1>
        <p className="hero-text">A boutique resort where island living, thoughtful design and meaningful experiences come together.</p>
        <div className="hero-actions">
          <a className="btn btn-cream" href="#reserve">Reserve your stay</a>
          <a className="btn btn-line-light" href="#kalm-days">Explore the resort</a>
        </div>
      </div>
      <div className="hero-facts">
        {heroFacts.map((f) =>
          f.href ? (
            <a key={f.big} className="hero-fact" href={f.href}><b>{f.big}</b><span>{f.small}</span></a>
          ) : (
            <div key={f.big} className="hero-fact"><b>{f.big}</b><span>{f.small}</span></div>
          )
        )}
      </div>
    </section>
  );
}
