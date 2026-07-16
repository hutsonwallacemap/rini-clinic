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
      <div className="page-hero">
        <img src="https://images.unsplash.com/photo-1629909615184-74f495363b67?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" alt="Dental Treatments" className="hero-bg" />
        <div className="hero-gradient" />
        <div style={{ position: 'relative', zIndex: 2, color: '#fff' }} className="fade-in-up">
          <div className="label" style={{ color: '#fff', justifyContent: 'center' }}>
            <span style={{ background: '#fff' }}></span>
            Our Expertise
          </div>
          <h1 className="h1" style={{ color: '#fff' }}>Our Treatments</h1>
        </div>
      </div>

      {/* ═══ ALL SERVICES ═══ */}
      <section className="section" style={{ background: 'var(--clr-bg)' }}>
        <div className="container fade-in-up">
          <div className="text-center" style={{ marginBottom: 'var(--sp-xl)' }}>
            <h2 className="h2">Comprehensive Dental <span style={{ color: 'var(--clr-accent)' }}>Services</span></h2>
            <p className="subtitle mx-auto" style={{ marginTop: '.75rem' }}>
              We offer a full spectrum of dental treatments using the latest technology to ensure your comfort and achieve the best possible results.
            </p>
          </div>

          <div className="grid grid-3">
            {content.services.map((svc, i) => (
              <div key={i} className="card">
                <div className="card-img">
                  <img src={svc.image} alt={svc.title} />
                </div>
                <div className="card-body">
                  <h3 className="h3" style={{ marginBottom: '.5rem' }}>{svc.title}</h3>
                  <p style={{ color: 'var(--clr-muted)', marginBottom: '1.5rem', fontSize: '.95rem', lineHeight: 1.7 }}>{svc.description}</p>
                  <a
                    href={`https://wa.me/918900939496?text=${encodeURIComponent(`Hello, I am interested in your ${svc.title} treatment. Please share more details.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp"
                    style={{ width: '100%', fontSize: '.85rem', padding: '.75rem' }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.102.824zM20.056 3.931C17.913 1.787 15.064.604 12.036.604 5.76.604.656 5.706.654 11.982c0 2.005.522 3.962 1.516 5.69L.085 24l6.49-1.703c1.668.903 3.535 1.381 5.456 1.383h.005c6.273 0 11.378-5.105 11.38-11.382 0-3.04-1.184-5.897-3.36-8.051z"/></svg>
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
        background: 'linear-gradient(135deg, var(--clr-primary) 0%, var(--clr-primary-light) 100%)',
        padding: 'var(--sp-xl) 0',
        textAlign: 'center',
      }}>
        <div className="container fade-in-up">
          <h2 className="h2" style={{ color: '#fff', marginBottom: 'var(--sp-sm)' }}>Not Sure Which Treatment You Need?</h2>
          <p style={{ color: 'rgba(255,255,255,.7)', fontSize: '1.05rem', maxWidth: 500, margin: '0 auto var(--sp-lg)' }}>
            Talk to our experts — we'll guide you to the perfect solution for your smile.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="https://wa.me/918900939496?text=Hello%2C%20I%20need%20guidance%20on%20which%20treatment%20is%20right%20for%20me." target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
              Chat with Us
            </a>
            <a href="tel:+918900939496" className="btn btn-white">
              Call for Consultation
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
