'use client';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { rooms, everyRoom, inclusions } from '@/data/site';
import { srcSet } from '@/lib/img';
import { emit, on, goTo } from '@/lib/events';
import { useAutoplay } from '@/lib/useAutoplay';

const useIso = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export function useIndicator(listRef, activeKey) {
  const [style, setStyle] = useState({ width: 0, transform: 'translateX(0)' });
  useIso(() => {
    const measure = () => {
      const el = listRef.current?.querySelector('[data-active="true"]');
      if (el) setStyle({ width: el.offsetWidth, transform: `translateX(${el.offsetLeft}px)` });
    };
    measure();
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener('resize', measure);
  }, [activeKey]);
  return style;
}

export default function Stays() {
  const [roomIdx, setRoomIdx] = useState(0);
  const [photo, setPhoto] = useState(0);
  const [incOpen, setIncOpen] = useState(false);
  const [seen, setSeen] = useState(() => new Set([0])); // only rooms that have been shown get their photos mounted
  const tabsRef = useRef(null);
  const ind = useIndicator(tabsRef, roomIdx);
  const swipe = useRef(null);
  const room = rooms[roomIdx];
  const sectionRef = useRef(null);
  const frameRef = useRef(null);
  useAutoplay({ section: sectionRef, hold: frameRef, index: photo, count: room.images.length, next: setPhoto, seconds: 4.5, bar: '.thumb .thumb-bar', resetKey: roomIdx });

  useEffect(() => on('pickroom', (id) => {
    const i = rooms.findIndex((r) => r.id === id);
    if (i >= 0) { setRoomIdx(i); setPhoto(0); setSeen((v) => new Set(v).add(i)); }
  }), []);

  useEffect(() => {
    if (!incOpen) return;
    const close = (e) => { if (e.type === 'keydown' ? e.key === 'Escape' : !e.target.closest('.popover-anchor')) setIncOpen(false); };
    document.addEventListener('keydown', close);
    document.addEventListener('pointerdown', close);
    return () => { document.removeEventListener('keydown', close); document.removeEventListener('pointerdown', close); };
  }, [incOpen]);

  const pickRoom = (i) => { setRoomIdx(i); setPhoto(0); setSeen((v) => new Set(v).add(i)); };
  const onTabKey = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const n = (roomIdx + (e.key === 'ArrowRight' ? 1 : rooms.length - 1)) % rooms.length;
    pickRoom(n);
    tabsRef.current.querySelectorAll('[role="tab"]')[n]?.focus();
  };
  const step = (d) => setPhoto((p) => (p + d + room.images.length) % room.images.length);

  const book = () => { emit('bookroom', room.id); goTo('reserve'); };

  return (
    <section id="stay" className="screen stays on-dark" aria-labelledby="stay-h" ref={sectionRef}>
      <div className="split-head" data-reveal>
        <div>
          <h2 id="stay-h">Settle into island life.</h2>
          <p className="lead" style={{ marginTop: 8 }}>Explore our collection of just 18 stays, each offering a different way to experience Kalm.</p>
        </div>
        <div className="tabs" role="tablist" aria-label="Choose a stay" ref={tabsRef} onKeyDown={onTabKey}>
          <span className="tab-ind" style={ind} aria-hidden="true" />
          {rooms.map((r, i) => (
            <button
              key={r.id} type="button" role="tab" className="tab" id={`room-tab-${r.id}`}
              aria-selected={i === roomIdx} aria-controls="room-panel" tabIndex={i === roomIdx ? 0 : -1}
              data-active={i === roomIdx} onClick={() => pickRoom(i)}
            >
              {r.name}
            </button>
          ))}
        </div>
      </div>

      <div className="stays-body fill" id="room-panel" role="tabpanel" aria-labelledby={`room-tab-${room.id}`} data-reveal>
        <div
          className="frame" ref={frameRef}
          onPointerDown={(e) => { swipe.current = e.clientX; }}
          onPointerUp={(e) => { if (swipe.current == null) return; const dx = e.clientX - swipe.current; swipe.current = null; if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1); }}
        >
          {rooms.map((r, ri) => !seen.has(ri) ? null :
            r.images.map(([k, alt], pi) => {
              const img = srcSet(k, 'room');
              const on = ri === roomIdx && pi === photo;
              return (
                <img key={k} sizes="(min-width: 900px) 55vw, 100vw" loading="lazy" {...img} alt={on ? alt : ''} aria-hidden={!on}
                  className={`frame-img${on ? ' is-on' : ''}`} draggable="false" />
              );
            })
          )}
          <div className="thumbs" role="group" aria-label={`${room.name} photos`}>
            {room.images.map(([k, alt], pi) => (
              <button key={k} type="button" className="thumb" aria-pressed={pi === photo} aria-label={`Photo ${pi + 1}: ${alt}`} onClick={() => setPhoto(pi)}>
                <img src={`/img/${k}-900.webp`} alt="" loading="lazy" />
                <span className="thumb-bar" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>

        <div className="stays-pass-wrap">
          <article className="pass" key={room.id}>
            <h3>{room.name}</h3>
            <p className="pass-type">{room.type}</p>
            <p className="pass-text">{room.text}</p>
            <div className="pass-facts">
              {room.facts.map((f) => (
                <div key={f.big}><b>{f.big}</b><span>{f.small}</span></div>
              ))}
            </div>
            <ul className="pass-feats">
              {room.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <p className="pass-every">{everyRoom}</p>
            <div className="pass-stub">
              <button type="button" className="btn btn-navy" onClick={book}>Check availability</button>
              <div className="popover-anchor">
                <button type="button" className="link" aria-expanded={incOpen} aria-controls="inc-pop" onClick={() => setIncOpen((v) => !v)}>
                  What&apos;s included
                </button>
                <div id="inc-pop" className={`popover${incOpen ? ' is-open' : ''}`} role="dialog" aria-label="Included with every stay" inert={!incOpen ? true : undefined}>
                  <h4>Included with every stay</h4>
                  <ul>{inclusions.map((it) => <li key={it.text}>{it.text}</li>)}</ul>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
