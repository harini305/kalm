'use client';
import { useEffect, useState } from 'react';
import Icon from './Icon';
import { nav } from '@/data/site';

export default function Header({ home = true }) {
  const [solid, setSolid] = useState(!home);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState('');

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    if (!location.hash) window.scrollTo(0, 0);

    const hero = document.getElementById('top');
    const footer = document.querySelector('.footer');
    const obs = [];
    if (hero) {
      const o = new IntersectionObserver(([e]) => { setSolid(!e.isIntersecting); if (e.isIntersecting) setCurrent(''); }, { rootMargin: '-84px 0px 0px 0px' });
      o.observe(hero);
      obs.push(o);
    }
    if (footer) {
      const o = new IntersectionObserver(([e]) => setHidden(e.isIntersecting), { threshold: 0.01 });
      o.observe(footer);
      obs.push(o);
    }
    const ids = nav.map((n) => n.href.slice(1));
    const secs = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (secs.length) {
      const o = new IntersectionObserver(
        (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
        { rootMargin: '-45% 0px -50% 0px' }
      );
      secs.forEach((s) => o.observe(s));
      obs.push(o);
    }
    return () => obs.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open]);

  const pre = home ? '' : '/';
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className={`header${solid ? ' is-solid' : ''}${hidden && !open ? ' is-hidden' : ''}`}>
        <a className="header-logo" href={home ? '#top' : '/'} aria-label="Kalm Lembongan home">
          <img src="/img/logo-600.png" alt="Kalm Lembongan" width="600" height="258" />
        </a>
        <nav className="header-nav" aria-label="Main">
          {nav.map((n) => (
            <a key={n.href} href={pre + n.href} aria-current={current === n.href.slice(1) ? 'true' : undefined}>{n.label}</a>
          ))}
        </nav>
        <a className="btn btn-cream header-cta" href={pre + '#reserve'}>Reserve</a>
        <button className="menu-btn" type="button" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(true)}>
          <span aria-hidden="true" />Menu
        </button>
      </header>
      <div id="mobile-menu" className={`mobile-menu${open ? ' is-open' : ''}`} aria-hidden={!open} inert={!open ? true : undefined}>
        <div className="mobile-menu-top">
          <img src="/img/logo-600.png" alt="" width="600" height="258" style={{ height: 36, width: 'auto' }} />
          <button className="close-btn" type="button" aria-label="Close menu" onClick={() => setOpen(false)}><Icon name="close" /></button>
        </div>
        <nav aria-label="Mobile">
          {nav.map((n) => <a key={n.href} href={pre + n.href} onClick={() => setOpen(false)}>{n.label}</a>)}
        </nav>
        <a className="btn btn-cream" href={pre + '#reserve'} onClick={() => setOpen(false)}>Reserve your stay</a>
      </div>
    </>
  );
}
