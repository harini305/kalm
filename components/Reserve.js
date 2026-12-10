'use client';
import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP, prefersReduced } from '@/lib/gsap';
import { rooms, offerTerms, goodToKnow, wa, mail, EMAIL } from '@/data/site';
import { srcSet } from '@/lib/img';
import { on } from '@/lib/events';

const iso = (d) => d.toISOString().slice(0, 10);

export default function Reserve({ onFaq }) {
  const [form, setForm] = useState({ name: '', arrive: '', depart: '', room: rooms[0].id, guests: '2', code: 'KALM20' });
  const [error, setError] = useState('');
  const [today, setToday] = useState('');
  const [copied, setCopied] = useState(false);
  const shown = useRef(new Set());
  const [terms, setTerms] = useState(false);
  const coupon = useRef(null);
  const { contextSafe } = useGSAP({ scope: coupon });

  useEffect(() => setToday(iso(new Date())), []);
  useEffect(() => on('bookroom', (id) => setForm((f) => ({ ...f, room: id }))), []);
  useEffect(() => {
    if (!terms) return;
    const close = (e) => { if (e.type === 'keydown' ? e.key === 'Escape' : !e.target.closest('.popover-anchor')) setTerms(false); };
    document.addEventListener('keydown', close);
    document.addEventListener('pointerdown', close);
    return () => { document.removeEventListener('keydown', close); document.removeEventListener('pointerdown', close); };
  }, [terms]);

  const set = (k) => (e) => { setForm((f) => ({ ...f, [k]: e.target.value })); setError(''); };
  const roomName = rooms.find((r) => r.id === form.room)?.name;
  const message = () =>
    [
      "Hi Kalm Lembongan, I'd like to request a booking.",
      form.name && `Name: ${form.name}`,
      `Stay: ${roomName}`,
      `Arrival: ${form.arrive}`,
      `Departure: ${form.depart}`,
      `Guests: ${form.guests}`,
      form.code && `Promo code: ${form.code}`,
    ].filter(Boolean).join('\n');

  const validate = () => {
    if (!form.arrive || !form.depart) return 'Please choose your arrival and departure dates.';
    if (form.depart <= form.arrive) return 'Your departure date needs to be after your arrival date.';
    return '';
  };

  const nudge = contextSafe(() => {
    if (prefersReduced()) return;
    // Feedback: the coupon stub shifts along the perforation, as if being torn off.
    gsap.fromTo('.coupon-stub', { x: 0 }, { x: -6, duration: 0.12, ease: 'power2.out', yoyo: true, repeat: 1 });
  });

  const submit = (e) => {
    e.preventDefault();
    const err = validate();
    setError(err);
    if (err) return;
    nudge();
    window.open(wa(message()), '_blank', 'noopener,noreferrer');
  };

  const copy = async () => {
    try { await navigator.clipboard.writeText('KALM20'); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { setCopied(false); }
  };

  const invalidDates = error && (error.includes('dates') || error.includes('departure'));

  return (
    <section id="reserve" className="screen reserve" aria-labelledby="reserve-h">
      <div className="reserve-grid fill">
        <div className="coupon on-dark" ref={coupon} data-reveal>
          <div className="coupon-stub">
            <h2 id="reserve-h">Ready to find your Kalm?</h2>
            <p className="offer-big"><span>20%</span>off your stay</p>
            <p>Book direct and enjoy 20% off accommodation at Kalm Lembongan with promo code KALM20.</p>
            <ul className="offer-rows">
              <li>Book by <b>31 March 2027</b></li>
              <li>Stay by <b>31 March 2027</b></li>
              <li>Minimum stay <b>None</b></li>
            </ul>
            <div className="code-row">
              <span className="code">KALM20</span>
              <button type="button" className="copy-btn" onClick={copy}>{copied ? 'Copied' : 'Copy code'}</button>
              <span className="sr-only" aria-live="polite">{copied ? 'Promo code copied' : ''}</span>
              <div className="popover-anchor">
                <button type="button" className="copy-btn" aria-expanded={terms} aria-controls="terms-pop" onClick={() => setTerms((v) => !v)}>Offer terms</button>
                <div id="terms-pop" className={`popover offer-terms-pop${terms ? ' is-open' : ''}`} role="dialog" aria-label="Offer terms" inert={!terms ? true : undefined}>
                  <h4>Offer terms</h4>
                  <ul>{offerTerms.map((t) => <li key={t}>{t}</li>)}</ul>
                </div>
              </div>
            </div>
          </div>
          <form className="coupon-form" onSubmit={submit} noValidate>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="f-arrive">Arrival</label>
                <input id="f-arrive" type="date" min={today || undefined} value={form.arrive} onChange={set('arrive')} required aria-invalid={invalidDates || undefined} aria-describedby="f-err" />
              </div>
              <div className="field">
                <label htmlFor="f-depart">Departure</label>
                <input id="f-depart" type="date" min={form.arrive || today || undefined} value={form.depart} onChange={set('depart')} required aria-invalid={invalidDates || undefined} aria-describedby="f-err" />
              </div>
              <div className="field">
                <label htmlFor="f-room">Stay</label>
                <select id="f-room" value={form.room} onChange={set('room')}>
                  {rooms.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
                </select>
              </div>
              <div className="field">
                <label htmlFor="f-guests">Guests</label>
                <select id="f-guests" value={form.guests} onChange={set('guests')}>
                  <option value="1">1 guest</option>
                  <option value="2">2 guests</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="f-name">Your name</label>
                <input id="f-name" type="text" autoComplete="name" value={form.name} onChange={set('name')} />
              </div>
              <div className="field">
                <label htmlFor="f-code">Promo code</label>
                <input id="f-code" type="text" autoCapitalize="characters" spellCheck="false" value={form.code} onChange={set('code')} />
              </div>
            </div>
            <div className="room-preview" aria-hidden="true">
              {rooms.map((r) => {
                if (r.id === form.room) shown.current.add(r.id);
                return shown.current.has(r.id) && (
                <img key={r.id} src={`/img/${r.images[0][0]}-900.webp`} alt="" loading="lazy" className={r.id === form.room ? 'is-on' : ''} />
                );
              })}
              <span>{roomName}<small>{rooms.find((r) => r.id === form.room)?.type}</small></span>
            </div>
            <p className="form-error" id="f-err" role="alert">{error}</p>
            <div className="form-actions">
              <button type="submit" className="btn btn-cream">Send booking request</button>
              <a className="copy-btn" href={mail(EMAIL, 'Booking request', message())} onClick={(e) => { const err = validate(); if (err) { e.preventDefault(); setError(err); } }}>Or send by email</a>
            </div>
            <p className="form-note">Our team confirms availability and your rate on WhatsApp.</p>
          </form>
        </div>

        <aside className="know" data-reveal aria-labelledby="know-h">
          <div className="know-photo">
            <img sizes="(min-width: 900px) 35vw, 100vw" loading="lazy" {...srcSet('reserve-strip', 'strip')} alt="Bed with green cushions and linen in The Sanctuary" />
          </div>
          <div className="know-body">
            <h3 id="know-h">Good to know</h3>
            <ul className="know-list">
              {goodToKnow.map(([k, v]) => <li key={k}><b>{k}</b><span>{v}</span></li>)}
            </ul>
            <div><button type="button" className="link" onClick={onFaq}>All questions answered</button></div>
          </div>
        </aside>
      </div>
    </section>
  );
}
