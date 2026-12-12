import React from 'react';
import { Link } from 'react-router-dom';
import content, { whatsappLink } from '../data/content';

const { clinic } = content;

/* ── Icons ── */
const base = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };

export const IconPhone = (p) => (
  <svg {...base} {...p}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
);
export const IconPin = (p) => (
  <svg {...base} {...p}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
);
export const IconClock = (p) => (
  <svg {...base} {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
);
export const IconShield = (p) => (
  <svg {...base} {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>
);
export const IconWhatsApp = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.03 6.17a5.77 5.77 0 0 0-4.75 9.05l-.58 2.13 2.18-.57a5.77 5.77 0 1 0 3.15-10.61zm3.39 8.25c-.14.4-.84.77-1.17.82-.3.05-.68.06-1.09-.07-.25-.08-.58-.19-.99-.37-1.74-.75-2.87-2.5-2.96-2.62-.09-.11-.71-.94-.71-1.79s.45-1.27.61-1.45c.16-.17.35-.22.46-.22h.33c.11 0 .25-.04.39.3.14.35.49 1.2.53 1.29.04.09.07.19.01.3-.06.12-.09.19-.17.29l-.26.3c-.09.09-.18.18-.08.35.1.17.45.74.96 1.2.66.59 1.22.77 1.39.86.17.09.27.07.38-.04.1-.12.43-.51.55-.68.12-.17.23-.15.39-.09s1.01.48 1.18.56c.17.09.29.13.33.2.05.07.05.42-.1.82zM20.06 3.93A11.33 11.33 0 0 0 .65 11.98c0 2.01.52 3.96 1.52 5.69L.09 24l6.49-1.7a11.36 11.36 0 0 0 5.45 1.38h.01c6.27 0 11.38-5.1 11.38-11.38 0-3.04-1.18-5.9-3.36-8.37z" /></svg>
);

/* Logo: a tooth outline sitting on a harbour wave */
export const BrandMark = () => (
  <svg className="brand-mark" viewBox="0 0 40 40" aria-hidden="true">
    <rect width="40" height="40" rx="8" fill="#1d5c63" />
    <path d="M13 10.5c2.2-1.4 4.4-.6 7 .6 2.6-1.2 4.8-2 7-.6 2.3 1.5 2.4 4.9 1.4 8.2-.8 2.6-1.4 5.3-2.1 7.6-.4 1.3-1.9 1.4-2.3.1l-1.6-5.2c-.4-1.3-2.4-1.3-2.8 0l-1.6 5.2c-.4 1.3-1.9 1.2-2.3-.1-.7-2.3-1.3-5-2.1-7.6-1-3.3-.9-6.7 1.4-8.2z" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M7 32c3-2 6-2 9 0s6 2 9 0 6-2 8 0" fill="none" stroke="#c8902e" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

/* ── Opening hours, worked out in India time ── */
const toMin = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
const fmt = (t) => {
  const [h, m] = t.split(':').map(Number);
  const hh = ((h + 11) % 12) + 1;
  return `${hh}${m ? ':' + String(m).padStart(2, '0') : ''} ${h < 12 ? 'am' : 'pm'}`;
};

export function istNow() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false,
  }).formatToParts(new Date());
  const get = (t) => parts.find((p) => p.type === t)?.value;
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  return { day, minutes: (Number(get('hour')) % 24) * 60 + Number(get('minute')) };
}

export function openStatus() {
  const { day, minutes } = istNow();
  const today = clinic.schedule[day] || [];
  for (const [a, b] of today) {
    if (minutes >= toMin(a) && minutes < toMin(b)) return { open: true, text: `Open now · closes at ${fmt(b)}` };
    if (minutes < toMin(a)) return { open: false, text: `Closed now · opens at ${fmt(a)} today` };
  }
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7;
    const slots = clinic.schedule[d];
    if (slots && slots.length) {
      const label = i === 1 ? 'tomorrow' : ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][d];
      return { open: false, text: `Closed now · opens ${label} at ${fmt(slots[0][0])}` };
    }
  }
  return { open: false, text: 'Closed' };
}

/* ── Shared blocks ── */
export function PageHead({ title, intro, crumb }) {
  return (
    <header className="page-head">
      <div className="container">
        <p className="crumbs"><Link to="/">Home</Link> / {crumb || title}</p>
        <h1>{title}</h1>
        {intro && <p className="lede">{intro}</p>}
      </div>
    </header>
  );
}

export function CtaBand({ title = 'Toothache or due for a check-up?', text = 'Book a time that suits you. Dental pain is always seen the same day.' }) {
  return (
    <section className="section section--harbour cta-band">
      <div className="container">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="btn-row">
          <Link to="/contact" className="btn btn-light">Book an appointment</Link>
          <a href={`tel:${clinic.phoneLink}`} className="btn btn-ghost-light"><IconPhone /> {clinic.phoneDisplay}</a>
        </div>
      </div>
    </section>
  );
}

export const rupees = (n) => '₹' + n.toLocaleString('en-IN');
export { whatsappLink };
