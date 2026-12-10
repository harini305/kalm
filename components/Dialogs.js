'use client';
import { useState } from 'react';
import Icon from './Icon';
import { faqs, retreatForm, mail, EMAIL_MARKETING } from '@/data/site';

function Shell({ dialogRef, title, children }) {
  return (
    <dialog ref={dialogRef} aria-labelledby={`${title}-t`} onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
      <div className="dlg">
        <div className="dlg-head">
          <h2 id={`${title}-t`}>{title}</h2>
          <button type="button" className="close-btn" aria-label="Close" onClick={() => dialogRef.current.close()}><Icon name="close" /></button>
        </div>
        <div className="dlg-body">{children}</div>
      </div>
    </dialog>
  );
}

export function FaqDialog({ dialogRef }) {
  return (
    <Shell dialogRef={dialogRef} title="FAQs">
      {faqs.map(([q, a]) => (
        <details className="faq-item" key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </Shell>
  );
}

const empty = { name: '', email: '', phone: '', business: '', web: '', when: '', type: '', size: '', length: '', services: [], involve: '' };

export function RetreatDialog({ dialogRef }) {
  const [step, setStep] = useState(1);
  const [f, setF] = useState(empty);
  const [error, setError] = useState('');
  const set = (k) => (e) => { setF((v) => ({ ...v, [k]: e.target.value })); setError(''); };
  const toggle = (s) => setF((v) => ({ ...v, services: v.services.includes(s) ? v.services.filter((x) => x !== s) : [...v.services, s] }));

  const next = (e) => {
    e.preventDefault();
    if (!f.name.trim() || !/^\S+@\S+\.\S+$/.test(f.email)) { setError('Please add your name and a valid email address.'); return; }
    setStep(2);
  };
  const body = () =>
    [
      `Name: ${f.name}`, `Email: ${f.email}`, f.phone && `Phone/WhatsApp: ${f.phone}`, f.business && `Retreat or Business Name: ${f.business}`,
      f.web && `Website or Instagram: ${f.web}`, f.when && `When are you hoping to host your retreat? ${f.when}`, f.type && `Type of retreat: ${f.type}`,
      f.size && `Expected group size: ${f.size}`, f.length && `Preferred retreat length: ${f.length}`,
      f.services.length && `Interested in: ${f.services.join(', ')}`, f.involve && `Kalm team involvement: ${f.involve}`,
    ].filter(Boolean).join('\n');

  return (
    <Shell dialogRef={dialogRef} title="Start the conversation">
      <p className="lead" style={{ marginBottom: 16 }}>
        Tell us a little about your retreat and we&apos;ll be in touch to discuss how Kalm can help bring it to life.
      </p>
      <p className="steps" aria-live="polite"><b>Step {step} of 2</b><span>{step === 1 ? 'About you' : 'Your retreat'}</span></p>
      {step === 1 ? (
        <form className="rf" onSubmit={next} noValidate style={{ marginTop: 14 }}>
          <div className="form-grid">
            <div className="field"><label htmlFor="r-name">Name *</label><input id="r-name" value={f.name} onChange={set('name')} autoComplete="name" required /></div>
            <div className="field"><label htmlFor="r-email">Email *</label><input id="r-email" type="email" value={f.email} onChange={set('email')} autoComplete="email" required /></div>
            <div className="field"><label htmlFor="r-phone">Phone/WhatsApp</label><input id="r-phone" type="tel" value={f.phone} onChange={set('phone')} autoComplete="tel" /></div>
            <div className="field"><label htmlFor="r-biz">Retreat or Business Name</label><input id="r-biz" value={f.business} onChange={set('business')} /></div>
            <div className="field"><label htmlFor="r-web">Website or Instagram</label><input id="r-web" value={f.web} onChange={set('web')} /></div>
            <div className="field"><label htmlFor="r-when">When are you hoping to host your retreat?</label><input id="r-when" value={f.when} onChange={set('when')} /></div>
          </div>
          <p className="form-error" role="alert">{error}</p>
          <div><button type="submit" className="btn btn-navy">Continue</button></div>
        </form>
      ) : (
        <form className="rf" action={mail(EMAIL_MARKETING, 'Kalm Retreat Enquiry')} onSubmit={(e) => { e.preventDefault(); window.location.href = mail(EMAIL_MARKETING, 'Kalm Retreat Enquiry', body()); }} style={{ marginTop: 14 }}>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="r-type">What type of retreat are you planning?</label>
              <select id="r-type" value={f.type} onChange={set('type')}><option value="">Select</option>{retreatForm.types.map((t) => <option key={t}>{t}</option>)}</select>
            </div>
            <div className="field"><label htmlFor="r-size">Expected group size</label><input id="r-size" inputMode="numeric" value={f.size} onChange={set('size')} /></div>
            <div className="field">
              <label htmlFor="r-len">Preferred retreat length</label>
              <select id="r-len" value={f.length} onChange={set('length')}><option value="">Select</option>{retreatForm.lengths.map((t) => <option key={t}>{t}</option>)}</select>
            </div>
          </div>
          <fieldset>
            <legend>Which experiences or services are you interested in?</legend>
            <div className="checks">
              {retreatForm.services.map((s) => (
                <label key={s}><input type="checkbox" checked={f.services.includes(s)} onChange={() => toggle(s)} />{s}</label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>How involved would you like the Kalm team to be?</legend>
            <div className="checks" style={{ gridTemplateColumns: '1fr' }}>
              {retreatForm.involvement.map((s) => (
                <label key={s}><input type="radio" name="involve" value={s} checked={f.involve === s} onChange={set('involve')} />{s}</label>
              ))}
            </div>
          </fieldset>
          <div className="form-actions">
            <button type="button" className="btn btn-line" onClick={() => setStep(1)}>Back</button>
            <button type="submit" className="btn btn-navy">Email our retreat team</button>
          </div>
          <p className="sheet-note">This opens your email app with your answers, addressed to {EMAIL_MARKETING}.</p>
        </form>
      )}
    </Shell>
  );
}
