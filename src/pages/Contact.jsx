import React, { useEffect, useState } from 'react';
import content, { mapEmbedSrc, mapLink } from '../data/content';
import { IconWhatsApp, PageHead, istNow, whatsappLink } from '../components/ui';

const { clinic, treatments } = content;

const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const fmt = (t) => {
  const [h, m] = t.split(':').map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`;
};

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', treatment: '', time: 'Morning', note: '' });
  const today = istNow().day;

  useEffect(() => { document.title = `Book an appointment | ${clinic.name}`; }, []);

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const send = (e) => {
    e.preventDefault();
    const msg = [
      `Hello ${clinic.name}, I would like to book an appointment.`,
      '',
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Treatment: ${form.treatment || 'Not sure, need a consultation'}`,
      `Preferred time: ${form.time}`,
      form.note && `Note: ${form.note}`,
    ].filter((l) => l !== false && l !== '').join('\n');
    window.open(whatsappLink(msg), '_blank', 'noopener');
  };

  // Monday first
  const order = [1, 2, 3, 4, 5, 6, 0];

  return (
    <>
      <PageHead
        title="Book an appointment"
        crumb="Contact"
        intro="Fill in the form and it opens WhatsApp with your details ready to send. We confirm your time during clinic hours."
      />

      <section className="section">
        <div className="container visit">
          <div style={{ display: 'grid', gap: '2rem' }}>
            <dl className="info-list">
              <div>
                <dt>Address</dt>
                <dd>
                  {clinic.addressLines.map((l) => <span key={l} style={{ display: 'block' }}>{l}</span>)}
                  <span style={{ display: 'block', marginTop: '0.25rem' }}>{clinic.landmark}</span>
                  <a href={mapLink} target="_blank" rel="noopener noreferrer">Get directions</a>
                </dd>
              </div>
              <div>
                <dt>Phone and WhatsApp</dt>
                <dd><a href={`tel:${clinic.phoneLink}`}>{clinic.phoneDisplay}</a></dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>{clinic.email}</dd>
              </div>
            </dl>

            <div>
              <h2 style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>Opening hours</h2>
              <table className="hours">
                <tbody>
                  {order.map((d) => (
                    <tr key={d} className={d === today ? 'is-today' : undefined}>
                      <td>{dayNames[d]}{d === today ? ' (today)' : ''}</td>
                      <td>{clinic.schedule[d].map(([a, b]) => `${fmt(a)} – ${fmt(b)}`).join(', ')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="tiny muted" style={{ marginTop: '0.5rem' }}>Sunday is by appointment only.</p>
            </div>
          </div>

          <div style={{ display: 'grid', gap: '1.5rem' }}>
            <form className="form-panel" onSubmit={send}>
              <h2 style={{ fontSize: '1.5rem' }}>Request a time</h2>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="f-name">Your name</label>
                  <input id="f-name" type="text" autoComplete="name" required value={form.name} onChange={update('name')} />
                </div>
                <div className="field">
                  <label htmlFor="f-phone">Mobile number</label>
                  <input id="f-phone" type="tel" autoComplete="tel" inputMode="tel" required value={form.phone} onChange={update('phone')} />
                </div>
                <div className="field">
                  <label htmlFor="f-treatment">Treatment</label>
                  <select id="f-treatment" value={form.treatment} onChange={update('treatment')}>
                    <option value="">Not sure, need a consultation</option>
                    {treatments.map((t) => <option key={t.id} value={t.title}>{t.title}</option>)}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="f-time">Preferred time</label>
                  <select id="f-time" value={form.time} onChange={update('time')}>
                    <option>Morning</option>
                    <option>Evening</option>
                    <option>Sunday morning</option>
                  </select>
                </div>
                <div className="field full">
                  <label htmlFor="f-note">Anything we should know? (optional)</label>
                  <textarea id="f-note" value={form.note} onChange={update('note')} placeholder="For example: pain in a lower back tooth since Monday" />
                </div>
              </div>
              <button type="submit" className="btn btn-wa btn-block"><IconWhatsApp /> Send on WhatsApp</button>
              <p className="form-note">Your details go only to the clinic’s WhatsApp. In a dental emergency, please call.</p>
            </form>

            <div className="map">
              <iframe title={`Map showing ${clinic.mapQuery}`} src={mapEmbedSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
