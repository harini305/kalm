'use client';
import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP, prefersReduced } from '@/lib/gsap';
import { hotspots, places, passes, wa, mail } from '@/data/site';
import { srcSet } from '@/lib/img';
import { emit, on, goTo } from '@/lib/events';
import { useIndicator } from './Stays';

const PERIODS = ['Daily', 'Weekly', 'Monthly'];

function Action({ a, setTab }) {
  if (a.wa) return <a className="btn btn-navy btn-sm" href={wa(a.wa)} target="_blank" rel="noopener noreferrer">{a.label}</a>;
  if (a.pdf) return <a className="link" href={a.pdf} target="_blank" rel="noopener">{a.label}</a>;
  if (a.mail) return <a className="btn btn-navy btn-sm" href={mail(...a.mail)}>{a.label}</a>;
  if (a.tab) return <button type="button" className="link" onClick={() => setTab(a.tab)}>{a.label}</button>;
  return null;
}

function Access({ place, setTab }) {
  const [period, setPeriod] = useState('Daily');
  const ref = useRef(null);
  const ind = useIndicator(ref, period);
  const amounts = useRef(null);

  const { contextSafe } = useGSAP({ scope: amounts });
  const change = contextSafe((p) => {
    if (p === period) return;
    const dir = PERIODS.indexOf(p) > PERIODS.indexOf(period) ? 1 : -1;
    setPeriod(p);
    if (prefersReduced()) return;
    // State indication: the figures roll in the direction of the change (transform + opacity only).
    gsap.fromTo('.amount span', { yPercent: 60 * dir, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.28, ease: 'power3.out', stagger: 0.04, overwrite: 'auto' });
  });

  return (
    <div className="access">
      <div className="sheet-head">
        <h3>{place.name}</h3>
        <span className="sheet-sub">{place.sub}</span>
      </div>
      <p className="sheet-text">{place.text}</p>
      <div className="period" ref={ref} role="group" aria-label="Pass length">
        <span className="tab-ind" style={ind} aria-hidden="true" />
        {PERIODS.map((p) => (
          <button key={p} type="button" aria-pressed={p === period} data-active={p === period} onClick={() => change(p)}>{p}</button>
        ))}
      </div>
      <div className="passes" ref={amounts}>
        {passes.map((ps) => (
          <div className="pass-stub-card" key={ps.name}>
            <img src={`/img/${ps.icon}.webp`} alt="" width="240" height="190" loading="lazy" />
            <h4>{ps.name}</h4>
            <p>{ps.includes}</p>
            <div className="amount" aria-live="polite"><span>{ps.price[period]}<span className="sr-only"> rupiah, {period.toLowerCase()}</span></span></div>
          </div>
        ))}
      </div>
      <p className="sheet-note">{place.note}</p>
      <div className="sheet-actions" style={{ paddingBottom: 'clamp(14px, 2.4svh, 26px)' }}>
        {place.actions.map((a) => <Action key={a.label} a={a} setTab={setTab} />)}
      </div>
    </div>
  );
}

export default function KalmDays() {
  const [tab, setTabState] = useState('kitchen');
  const [peek, setPeek] = useState(null); // place hovered on the map or in the chips: its partner lights up
  const sheetRef = useRef(null);

  const { contextSafe } = useGSAP({ scope: sheetRef });
  const setTab = contextSafe((id) => {
    setTabState(id);
    if (prefersReduced()) return;
    requestAnimationFrame(() => {
      // Preventing a jarring change: the new sheet settles in quickly.
      gsap.fromTo(`#place-${id}`, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.3, ease: 'power3.out', overwrite: 'auto' });
    });
  });

  useEffect(() => on('daystab', (id) => setTab(id)), [setTab]);

  const onChipKey = (e) => {
    const ids = places.map((p) => p.id);
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const i = ids.indexOf(tab);
    const n = ids[(i + (e.key === 'ArrowRight' ? 1 : ids.length - 1)) % ids.length];
    setTab(n);
    document.getElementById(`chip-${n}`)?.focus();
  };

  const openRoom = (id) => { emit('pickroom', id); goTo('stay'); };

  return (
    <section id="kalm-days" className="screen days" aria-labelledby="days-h">
      <div className="days-grid fill">
        <div className="days-left" data-reveal>
          <h2 id="days-h">Explore Kalm</h2>
          <p className="lead">From thoughtfully designed accommodation to spaces for dining, movement and recovery, everything at Kalm is just a short stroll away.</p>
          <div className="map-box">
            <div className="map">
              <img src="/img/map-1300.webp" alt="Illustrated resort map of Kalm Lembongan with numbered buildings" width="1300" height="1293" loading="lazy" />
              {hotspots.map((h) => {
                const place = h.place ? places.find((p) => p.id === h.place) : null;
                const label = place ? place.name : `${h.label}: view this stay`;
                return (
                  <button
                    key={h.n} type="button" className={`hot${h.room ? ' is-room' : ''}${h.x > 70 ? ' lab-end' : h.x < 30 ? ' lab-start' : ''}${h.place && h.place === peek ? ' is-peek' : ''}`}
                    onPointerEnter={() => h.place && setPeek(h.place)} onPointerLeave={() => setPeek(null)}
                    style={{ left: `${h.x}%`, top: `${h.y}%` }}
                    aria-label={label} aria-pressed={place ? tab === h.place : undefined}
                    aria-controls={place ? 'place-sheet' : undefined}
                    onClick={() => (h.room ? openRoom(h.room) : setTab(h.place))}
                  >
                    {h.n}
                    <span className="hot-label" aria-hidden="true">{place ? place.name : h.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="days-right" data-reveal>
          <div className="chips" role="tablist" aria-label="Places at Kalm" onKeyDown={onChipKey}>
            {places.map((p) => (
              <button
                key={p.id} id={`chip-${p.id}`} type="button" role="tab" className={`chip${p.id === 'access' ? ' is-accent' : ''}${peek === p.id ? ' is-peek' : ''}`}
                onPointerEnter={() => setPeek(p.id)} onPointerLeave={() => setPeek(null)}
                aria-selected={tab === p.id} aria-controls="place-sheet" tabIndex={tab === p.id ? 0 : -1}
                onClick={() => setTab(p.id)}
              >
                {p.name}
              </button>
            ))}
          </div>
          <div className="sheet" id="place-sheet" ref={sheetRef} role="tabpanel" aria-labelledby={`chip-${tab}`}>
            {places.map((p) => (
              <div key={p.id} id={`place-${p.id}`} className="sheet-panel" hidden={tab !== p.id}>
                {p.id === 'access' ? (
                  <Access place={p} setTab={setTab} />
                ) : (
                  <>
                    <div className="sheet-photo">
                      <img sizes="(min-width: 900px) 45vw, 100vw" loading="lazy" {...srcSet(p.img, 'place')} alt={p.alt} />
                    </div>
                    <div className="sheet-body">
                      <div className="sheet-head">
                        <h3>{p.name}</h3>
                        <span className="sheet-sub">{p.sub}</span>
                      </div>
                      <p className="sheet-text">{p.text}</p>
                      {p.stats && (
                        <div className="stats">
                          {p.stats.map(([b, s]) => <div key={s}><b>{b}</b><span>{s}</span></div>)}
                        </div>
                      )}
                      {p.menu && (
                        <ul className="menu-list">
                          {p.menu.map(([name, desc, price]) => (
                            <li key={name} title={desc}>
                              <b>{name}</b>
                              <span className="price">
                                {Array.isArray(price)
                                  ? price.map(([d, v]) => <span key={d}><em>{d}</em>{v}</span>)
                                  : <span>{price}</span>}
                              </span>
                              <small>{desc}</small>
                            </li>
                          ))}
                        </ul>
                      )}
                      {p.hours && <p className="sheet-meta">{p.hours}</p>}
                      {(p.note || p.menuNote) && <p className="sheet-note">{p.menuNote || p.note}</p>}
                      <div className="sheet-actions">
                        {p.actions.map((a) => <Action key={a.label} a={a} setTab={setTab} />)}
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
