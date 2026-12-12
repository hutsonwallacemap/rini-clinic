import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import content from '../data/content';
import { CtaBand, IconClock, IconPin, IconShield, IconWhatsApp, rupees, whatsappLink } from '../components/ui';

const { clinic, treatments, firstVisit, reviews, doctors, facts, faqs } = content;

export default function Home() {
  useEffect(() => {
    document.title = `${clinic.name} | Dentist in Sri Vijaya Puram (Port Blair)`;
  }, []);

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <div className="hero-copy">
            <h1>Unhurried dental care for the whole family, in Middle Point.</h1>
            <p className="lede">
              Check-ups, fillings, root canals, implants and children’s dentistry, explained clearly and priced before we begin.
            </p>
            <div className="btn-row">
              <Link to="/contact" className="btn btn-primary">Book an appointment</Link>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                <IconWhatsApp /> Ask on WhatsApp
              </a>
            </div>
            <div className="hero-meta">
              <span><IconClock /> Open 7 days</span>
              <span><IconShield /> Autoclave-sterilised instruments</span>
              <span><IconPin /> {clinic.landmark}</span>
            </div>
          </div>

          <div className="hero-photo">
            <img src="/clinic_interior.png" alt="A dentist talking a patient through her treatment plan in the consultation room" width="1024" height="1024" />
            <div className="hero-card">
              <strong>Dental pain?</strong>
              <span className="muted">Emergency patients are seen the same day, between booked appointments.</span>
            </div>
          </div>
        </div>
      </section>

      {/* Facts */}
      <div className="facts">
        {facts.map((f) => (
          <div className="fact" key={f.label}>
            <span className="fact-value">{f.value}</span>
            <span className="fact-label">{f.label}</span>
          </div>
        ))}
      </div>

      {/* Treatments as a price list */}
      <section className="section">
        <div className="container">
          <div className="section-head section-head--row">
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              <h2>Treatments and starting prices</h2>
              <p className="muted">Your final cost depends on the tooth and the material. You get it in writing before treatment starts.</p>
            </div>
            <Link to="/treatments" className="text-link">See all treatments</Link>
          </div>
          <div className="t-list">
            {treatments.slice(0, 6).map((t) => (
              <div className="t-row" key={t.id}>
                <h3><Link to={`/treatments#${t.id}`} style={{ textDecoration: 'none' }}>{t.title}</Link></h3>
                <p className="muted small">{t.summary}</p>
                <span className="t-price">from {rupees(t.priceFrom)}<small>{t.visits}</small></span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Doctors */}
      <section className="section section--white">
        <div className="container split">
          <img src="/hero_home.png" alt="Reception and waiting area of the clinic" loading="lazy" width="1024" height="1024" />
          <div style={{ display: 'grid', gap: '1.25rem' }}>
            <h2>Two dentists who will remember your name</h2>
            <p className="muted">
              {doctors[0].name} and {doctors[1].name} see every patient themselves. No rotating juniors, and the same dentist follows your treatment from the first visit to the last.
            </p>
            <ul style={{ margin: 0, paddingLeft: '1.1rem', display: 'grid', gap: '0.5rem' }}>
              {doctors.map((d) => (
                <li key={d.name}><strong>{d.name}</strong>, {d.qualification}</li>
              ))}
            </ul>
            <div><Link to="/about" className="text-link">Meet the doctors</Link></div>
          </div>
        </div>
      </section>

      {/* First visit */}
      <section className="section section--harbour">
        <div className="container">
          <div className="section-head">
            <h2>What happens on your first visit</h2>
            <p style={{ color: '#c6d7d5' }}>Most first visits take about 30 minutes.</p>
          </div>
          <ol className="steps">
            {firstVisit.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Reviews */}
      <section className="section section--sand">
        <div className="container">
          <div className="section-head">
            <h2>What patients tell us</h2>
            <p className="muted small">Sample reviews for this demo website.</p>
          </div>
          <div className="reviews">
            {reviews.map((r) => (
              <figure className="review" key={r.name} style={{ margin: 0 }}>
                <span className="stars" aria-label="5 out of 5">★★★★★</span>
                <blockquote>“{r.text}”</blockquote>
                <figcaption className="small"><strong>{r.name}</strong> <span className="muted">· {r.area}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ teaser */}
      <section className="section section--white">
        <div className="container split" style={{ alignItems: 'start' }}>
          <div style={{ display: 'grid', gap: '1rem' }}>
            <h2>Common questions</h2>
            <p className="muted">Fees, payment, insurance and what to expect. If your question is not here, ask us on WhatsApp.</p>
            <div><Link to="/faq" className="text-link">All questions</Link></div>
          </div>
          <div className="faq">
            {faqs.slice(0, 4).map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
