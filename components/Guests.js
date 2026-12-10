'use client';
import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP, prefersReduced } from '@/lib/gsap';
import { reviews, wallTiles } from '@/data/site';
import gallery from '@/data/gallery.json';
import Icon from './Icon';
import { useAutoplay } from '@/lib/useAutoplay';

const GROUPS = ['All', ...Array.from(new Set(gallery.map((g) => g.group)))];

function Lightbox({ dialogRef, start, setStart }) {
  const [group, setGroup] = useState('All');
  const list = group === 'All' ? gallery : gallery.filter((g) => g.group === group);
  const [i, setI] = useState(0);
  const touch = useRef(null);

  useEffect(() => {
    if (start == null) return;
    setGroup('All');
    setI(Math.max(0, gallery.findIndex((g) => g.key === start)));
  }, [start]);

  const go = (d) => setI((v) => (v + d + list.length) % list.length);
  const item = list[i] || list[0];

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label="Photo gallery"
      onClose={() => setStart(null)}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }}
    >
      <div className="lb-top">
        <div className="lb-filters" role="group" aria-label="Filter photos">
          {GROUPS.map((g) => (
            <button key={g} type="button" aria-pressed={g === group} onClick={() => { setGroup(g); setI(0); }}>{g}</button>
          ))}
        </div>
        <button type="button" className="close-btn" aria-label="Close gallery" onClick={() => dialogRef.current.close()}><Icon name="close" /></button>
      </div>
      <div
        className="lb-stage"
        onPointerDown={(e) => { touch.current = e.clientX; }}
        onPointerUp={(e) => { if (touch.current == null) return; const dx = e.clientX - touch.current; touch.current = null; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); }}
      >
        {start != null && item && <img key={item.key} src={`/img/${item.key}-1600.webp`} alt={item.alt} draggable="false" />}
      </div>
      <div className="lb-bottom">
        <button type="button" onClick={() => go(-1)}>Previous</button>
        <span aria-live="polite">{i + 1} / {list.length}</span>
        <button type="button" onClick={() => go(1)}>Next</button>
      </div>
    </dialog>
  );
}

export default function Guests() {
  const [r, setR] = useState(0);
  const [start, setStart] = useState(null);
  const dlg = useRef(null);
  const letter = useRef(null);
  const sectionRef = useRef(null);
  const shownRev = useRef(new Set());
  const col = useRef(null);
  const review = reviews[r];

  const { contextSafe } = useGSAP({ scope: letter });
  const pick = contextSafe((n) => {
    if (n === r) return;
    setR(n);
    if (prefersReduced()) return;
    requestAnimationFrame(() => gsap.fromTo('.letter-inner', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.32, ease: 'power3.out', overwrite: 'auto' }));
  });

  useAutoplay({ section: sectionRef, hold: col, index: r, count: reviews.length, next: (n) => pick(n), seconds: 7, bar: '.name-btn .tab-bar' });

  const open = (key) => { setStart(key); dlg.current?.showModal(); };
  const onKey = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const n = (r + (e.key === 'ArrowRight' ? 1 : reviews.length - 1)) % reviews.length;
    pick(n);
    document.getElementById(`rev-${n}`)?.focus();
  };

  return (
    <section id="guests" className="screen guests" aria-labelledby="guests-h" ref={sectionRef}>
      <div className="guests-grid fill">
        <div className="letter-col" data-reveal ref={col}>
          <h2 id="guests-h">From Our Guests</h2>
          <div className="names" role="tablist" aria-label="Guest reviews" onKeyDown={onKey}>
            {reviews.map((rv, n) => (
              <button key={rv.name} id={`rev-${n}`} type="button" role="tab" className="name-btn" aria-selected={n === r} aria-controls="letter" tabIndex={n === r ? 0 : -1} onClick={() => pick(n)}>
                {rv.name}
                <span className="tab-bar" aria-hidden="true" />
              </button>
            ))}
          </div>
          <article className="letter" id="letter" role="tabpanel" aria-labelledby={`rev-${r}`} ref={letter}>
            <div className="letter-inner">
              <div className="letter-text">
              <p className="letter-lead">{review.lead}</p>
              {review.rest.length > 0 && (
                <div className="letter-rest">{review.rest.map((p) => <p key={p}>{p}</p>)}</div>
              )}
              <p className="letter-sign"><b>{review.name}</b><span>{review.source}</span></p>
              </div>
              <div className="letter-photo">
                {reviews.map((rv, n) => { if (n === r) shownRev.current.add(n); return shownRev.current.has(n) && <img key={rv.name} src={rv.img[0]} alt={n === r ? rv.img[1] : ''} className={n === r ? 'is-on' : ''} loading="lazy" />; })}
              </div>
            </div>
          </article>
        </div>
        <div className="wall" data-reveal>
          {wallTiles.map((k, n) => {
            const g = gallery.find((x) => x.key === k);
            const last = n === wallTiles.length - 1;
            return (
              <button key={k} type="button" className="tile" onClick={() => open(k)} aria-label={last ? `View all ${gallery.length} photos` : `Open photo: ${g?.alt}`}>
                <img src={`/img/${k}-600.webp`} alt="" loading="lazy" />
                {last && <span className="tile-more">View all {gallery.length} photos</span>}
              </button>
            );
          })}
        </div>
      </div>
      <Lightbox dialogRef={dlg} start={start} setStart={setStart} />
    </section>
  );
}
