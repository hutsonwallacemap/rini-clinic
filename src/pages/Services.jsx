import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import content from '../data/content';

export default function Services() {
  useEffect(() => {
    document.title = "Treatments | Rini Dental Care | Premium Dentistry Sri Vijaya Puram";
  }, []);

  return (
    <div>
      {/* ═══ PAGE HEADER ═══ */}
      <div className="page-header">
        <div className="container fade-in-up">
          <div className="label mx-auto" style={{ justifyContent: 'center' }}>
            Our Expertise
          </div>
          <h1 className="h1">Our Treatments</h1>
          <p className="subtitle mx-auto" style={{ marginTop: '1rem' }}>
            Comprehensive dental services using the latest technology for your comfort and health.
          </p>
        </div>
      </div>

      {/* ═══ ALL SERVICES ═══ */}
      <section className="section" style={{ background: 'var(--clr-bg)' }}>
        <div className="container reveal">
          <div className="text-center" style={{ marginBottom: 'var(--sp-xl)' }}>
            <h2 className="h2">Comprehensive Dental <span style={{ color: 'var(--clr-accent)' }}>Services</span></h2>
            <p className="subtitle mx-auto" style={{ marginTop: '.75rem' }}>
              We offer a full spectrum of dental treatments using the latest technology to ensure your comfort and achieve the best possible results.
            </p>
          </div>

          <div className="grid grid-3">
            {content.services.map((svc, i) => (
              <div key={i} className="card">
                <div className="card-img-wrap" style={{ height: '200px' }}>
                  <img src={svc.image} alt={svc.title} />
                </div>
                <div>
                  <h3 className="h3" style={{ marginBottom: '.5rem', fontSize: '1.25rem' }}>{svc.title}</h3>
                  <p style={{ color: 'var(--clr-muted)', marginBottom: '1.5rem', fontSize: '.95rem', lineHeight: 1.7 }}>{svc.description}</p>
                  <a
                    href={`https://wa.me/918900939496?text=${encodeURIComponent(`Hello, I am interested in your ${svc.title} treatment. Please share more details.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp"
                    style={{ width: '100%', fontSize: '.85rem', padding: '.75rem' }}
                  >
                    Enquire on WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section style={{
        background: '#fff',
        padding: 'var(--sp-xl) 0',
        textAlign: 'center',
        borderTop: '1px solid var(--clr-border)'
      }}>
        <div className="container reveal">
          <h2 className="h2" style={{ marginBottom: 'var(--sp-sm)' }}>Not Sure Which Treatment You Need?</h2>
          <p className="subtitle mx-auto" style={{ marginBottom: 'var(--sp-lg)' }}>
            Talk to our experts — we'll guide you to the perfect solution for your smile.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="https://wa.me/918900939496?text=Hello%2C%20I%20need%20guidance%20on%20which%20treatment%20is%20right%20for%20me." target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Chat with Us
            </a>
            <a href="tel:+918900939496" className="btn btn-outline">
              Call for Consultation
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
