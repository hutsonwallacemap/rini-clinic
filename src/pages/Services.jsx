import React, { useEffect } from 'react';
import content from '../data/content';
import { CtaBand, IconWhatsApp, PageHead, rupees, whatsappLink } from '../components/ui';

const { clinic, treatments } = content;

export default function Services() {
  useEffect(() => { document.title = `Treatments and prices | ${clinic.name}`; }, []);

  return (
    <>
      <PageHead
        title="Treatments and prices"
        intro="Starting prices for our most common treatments. After your examination you get an exact quote in writing."
      />

      <section className="section">
        <div className="container">
          {treatments.map((t) => (
            <article className="t-entry" id={t.id} key={t.id} style={{ scrollMarginTop: '90px' }}>
              <div className="t-entry-body">
                <h2 style={{ fontSize: '1.6rem' }}>{t.title}</h2>
                <p className="muted" style={{ maxWidth: '62ch' }}>{t.summary}</p>
                <dl className="t-specs">
                  <div><dt>Starting from</dt><dd>{rupees(t.priceFrom)}</dd></div>
                  <div><dt>Time in chair</dt><dd>{t.duration}</dd></div>
                  <div><dt>Visits</dt><dd>{t.visits}</dd></div>
                </dl>
                <div>
                  <a
                    href={whatsappLink(`Hello ${clinic.name}, I would like to know more about ${t.title.toLowerCase()}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    <IconWhatsApp size={18} /> Ask about this
                  </a>
                </div>
              </div>
              {t.image && <img src={t.image} alt="" loading="lazy" width="1024" height="1024" />}
            </article>
          ))}
          <p className="tiny muted" style={{ marginTop: '1.5rem' }}>Prices on this demo website are sample figures.</p>
        </div>
      </section>

      <CtaBand title="Not sure which treatment you need?" text="Book a ₹300 consultation. The dentist will examine you and explain your options." />
    </>
  );
}
