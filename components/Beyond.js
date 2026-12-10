'use client';
import { useRef, useState } from 'react';
import { retreatTypes, charterTypes, surfBreaks, wa, mail, EMAIL_MARKETING } from '@/data/site';
import { srcSet } from '@/lib/img';
import { emit, goTo } from '@/lib/events';

const PANELS = ['charters', 'retreats', 'community', 'island'];

export default function Beyond({ onRetreat }) {
  const [open, setOpen] = useState(0);
  const [surf, setSurf] = useState(null);
  const hoverTimer = useRef(null);

  const cols = PANELS.map((_, i) => (i === open ? '2.6fr' : '1fr')).join(' ');
  const hoverOpen = (i) => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setOpen(i), 140); // short intent delay so passing the cursor across does not flicker
  };
  const toAccess = () => { emit('daystab', 'access'); goTo('kalm-days'); };

  const body = {
    charters: (
      <>
        <h3>Kalm Charters</h3>
        <p>Our 17m private charter vessel combines spacious seating, modern amenities and an experienced local crew for effortless journeys across Bali, Nusa Lembongan and beyond.</p>
        <div className="panel-chips">
          {charterTypes.map(([t, d]) => <span className="panel-chip" key={t} title={d}>{t}</span>)}
        </div>
        <p className="quote-line">“Highly recommend if you want an effortless journey with a crew that genuinely cares about your safety and experience.”<span>Emma, Google Review</span></p>
        <div className="panel-actions">
          <a className="btn btn-cream btn-sm" href={wa("Hi Kalm Lembongan, I'd like to plan a private charter with Kalm Charters.")} target="_blank" rel="noopener noreferrer">Plan a charter</a>
        </div>
      </>
    ),
    retreats: (
      <>
        <h3>Kalm Retreats</h3>
        <p>More than a venue. Kalm brings together accommodation, wellness, dining and island experiences in one thoughtfully designed destination. Whether you&apos;re hosting ten guests or taking over the entire resort, our team works alongside you to help bring your retreat to life.</p>
        <div className="panel-chips">
          {retreatTypes.map((t) => <span className="panel-chip" key={t}>{t}</span>)}
        </div>
        <div className="panel-actions">
          <button type="button" className="btn btn-cream btn-sm" onClick={onRetreat}>Start the conversation</button>
          <a className="link" href="/docs/Kalm-Lembongan-Retreat-Venue-Guide.pdf" target="_blank" rel="noopener">Retreat venue guide</a>
        </div>
      </>
    ),
    community: (
      <>
        <h3>Kalm Community</h3>
        <p>Kalm Community is about being part of the island we call home. Supporting local talent, collaborating with the people around us and creating opportunities to connect through surf, art, events and shared experiences.</p>
        <p>In 2026, Kalm collaborated with the Lembongan Surf Team on custom boardshorts and is a presenting sponsor of the 2026 LST Surf &amp; Music Festival. The Kalm Art Series brings works by local artists into the spaces at Kalm.</p>
        <div className="panel-actions">
          <button type="button" className="btn btn-cream btn-sm" onClick={toAccess}>Explore Kalm Access</button>
          <a className="link" href={mail(EMAIL_MARKETING, 'Kalm Community Idea')}>Have an idea?</a>
        </div>
      </>
    ),
    island: (
      <>
        <h3>Your island guide</h3>
        <p>From world-class surf breaks and crystal-clear waters to local cafés, coastal walks and hidden beaches, there&apos;s plenty to discover. Just across the Yellow Bridge, Nusa Ceningan is small enough to explore in a day.</p>
        <div className="panel-chips" role="group" aria-label="Surf breaks">
          {surfBreaks.map((s, i) => (
            <button key={s.name} type="button" className="panel-chip" aria-expanded={surf === i} aria-controls="surf-pop" onClick={() => setSurf(surf === i ? null : i)}>{s.name}</button>
          ))}
        </div>
        {surf !== null && (
          <div className="surf-pop" id="surf-pop" role="region" aria-live="polite">
            <b>{surfBreaks[surf].name}</b>
            <p>Wave size {surfBreaks[surf].size}. {surfBreaks[surf].level}. {surfBreaks[surf].type}.</p>
          </div>
        )}
        <div className="panel-actions">
          <a className="btn btn-cream btn-sm" href={wa("Hi Kalm Lembongan, could you help with transfers and island activities during my stay?")} target="_blank" rel="noopener noreferrer">Ask about transfers</a>
        </div>
      </>
    ),
  };

  const meta = {
    charters: ['Kalm Charters', 'charters', 'Kalm Charters private boat on the water off Nusa Lembongan'],
    retreats: ['Kalm Retreats', 'retreats', 'Open-air shala pavilion at Kalm set for a group session'],
    community: ['Kalm Community', 'community', 'Seaweed farmers in the shallows of Nusa Lembongan'],
    island: ['The Island', 'island', 'Guests on a boat in the clear water off Nusa Lembongan'],
  };

  return (
    <section id="beyond" className="screen beyond on-dark" aria-labelledby="beyond-h">
      <div className="split-head" data-reveal>
        <h2 id="beyond-h">Explore beyond the island.</h2>
        <p className="lead">Beyond your stay, discover experiences that connect you with the island, the community and each other.</p>
      </div>
      <div className="panels fill" style={{ '--cols': cols }} onMouseLeave={() => clearTimeout(hoverTimer.current)} data-reveal>
        {PANELS.map((id, i) => {
          const [title, img, alt] = meta[id];
          const isOpen = i === open;
          return (
            <div key={id} className={`panel${isOpen ? ' is-open' : ''}`} onMouseEnter={() => hoverOpen(i)}>
              <img className="panel-img" sizes="(min-width: 900px) 50vw, 100vw" loading="lazy" {...srcSet(img, 'panel')} alt={alt} />
              <button type="button" className="panel-toggle" aria-expanded={isOpen} aria-controls={`panel-${id}`} onClick={() => setOpen(i)} onFocus={() => setOpen(i)}>
                <span className="panel-title">{title}</span>
              </button>
              <div className="panel-body" id={`panel-${id}`} inert={!isOpen ? true : undefined}>{body[id]}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
