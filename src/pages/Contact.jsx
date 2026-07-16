import React, { useState, useEffect } from 'react';
import content from '../data/content';

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', service: '' });
  const c = content.contact;

  useEffect(() => {
    document.title = "Contact Us | Rini Dental Care | Premium Dentistry Sri Vijaya Puram";
  }, []);

  const handleWhatsApp = (e) => {
    e.preventDefault();
    const msg = `Hello Rini Dental Care, I would like to book an appointment.\n\n*Name:* ${form.name}\n*Phone:* ${form.phone}\n*Service:* ${form.service}\n\nPlease confirm availability.`;
    window.open(`https://wa.me/918900939496?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div>
      {/* ═══ PAGE HEADER ═══ */}
      <div className="page-hero">
        <img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" alt="Contact Us" className="hero-bg" />
        <div className="hero-gradient" />
        <div style={{ position: 'relative', zIndex: 2, color: '#fff' }} className="fade-in-up">
          <div className="label" style={{ color: '#fff', justifyContent: 'center' }}>
            <span style={{ background: '#fff' }}></span>
            Get in Touch
          </div>
          <h1 className="h1" style={{ color: '#fff' }}>Contact Us</h1>
        </div>
      </div>

      {/* ═══ CONTACT GRID ═══ */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container fade-in-up">
          <div className="grid grid-2" style={{ gap: '4rem' }}>
            {/* Left — Info */}
            <div>
              <div className="label">Visit Us</div>
              <h2 className="h2" style={{ marginBottom: 'var(--sp-lg)' }}>
                Clinic <span style={{ color: 'var(--clr-accent)' }}>Information</span>
              </h2>

              <div className="contact-item">
                <div className="contact-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '.9rem', color: 'var(--clr-heading)', marginBottom: '.15rem' }}>Address</div>
                  <a href="https://share.google/BxINCCD7fcv84uvTU" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--clr-muted)', fontSize: '.9rem', lineHeight: 1.6, textDecoration: 'underline' }}>
                    {c.address}
                  </a>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '.9rem', color: 'var(--clr-heading)', marginBottom: '.15rem' }}>Phone</div>
                  <a href="tel:+918900939496" style={{ color: 'var(--clr-muted)', fontSize: '.9rem' }}>{c.phone}</a>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '.9rem', color: 'var(--clr-heading)', marginBottom: '.15rem' }}>Email</div>
                  <span style={{ color: 'var(--clr-muted)', fontSize: '.9rem' }}>{c.email}</span>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '.9rem', color: 'var(--clr-heading)', marginBottom: '.15rem' }}>Working Hours</div>
                  {c.hours.map((h, i) => (
                    <p key={i} style={{ color: 'var(--clr-muted)', fontSize: '.9rem', margin: 0 }}>
                      <strong>{h.days}:</strong> {h.time}
                    </p>
                  ))}
                </div>
              </div>

              {/* Quick action buttons */}
              <div style={{ display: 'flex', gap: '1rem', marginTop: 'var(--sp-lg)', flexWrap: 'wrap' }}>
                <a href="tel:+918900939496" className="btn btn-call" style={{ flex: 1, justifyContent: 'center' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  Call Now
                </a>
                <a href="https://share.google/BxINCCD7fcv84uvTU" target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ flex: 1, justifyContent: 'center' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  Get Directions
                </a>
              </div>
            </div>

            {/* Right — WhatsApp Form */}
            <div style={{
              background: 'var(--clr-bg)', borderRadius: 'var(--radius-lg)',
              padding: '2.5rem', border: '1px solid var(--clr-border)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '.75rem', marginBottom: '2rem' }}>
                <div style={{ width: 44, height: 44, borderRadius: '50%', background: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="#fff"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.102.824zM20.056 3.931C17.913 1.787 15.064.604 12.036.604 5.76.604.656 5.706.654 11.982c0 2.005.522 3.962 1.516 5.69L.085 24l6.49-1.703c1.668.903 3.535 1.381 5.456 1.383h.005c6.273 0 11.378-5.105 11.38-11.382 0-3.04-1.184-5.897-3.36-8.051z"/></svg>
                </div>
                <div>
                  <h3 className="h3" style={{ marginBottom: 0 }}>Book via WhatsApp</h3>
                  <p style={{ color: 'var(--clr-muted)', fontSize: '.85rem' }}>Instant confirmation</p>
                </div>
              </div>

              <form onSubmit={handleWhatsApp}>
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input className="form-input" type="text" placeholder="Your full name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone Number</label>
                  <input className="form-input" type="tel" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Select Treatment</label>
                  <select className="form-input" value={form.service} onChange={e => setForm({...form, service: e.target.value})} required>
                    <option value="">Choose a treatment…</option>
                    {content.services.map((s, i) => <option key={i} value={s.title}>{s.title}</option>)}
                  </select>
                </div>
                <button type="submit" className="btn btn-whatsapp" style={{ width: '100%', marginTop: '.5rem', padding: '1rem' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.102.824zM20.056 3.931C17.913 1.787 15.064.604 12.036.604 5.76.604.656 5.706.654 11.982c0 2.005.522 3.962 1.516 5.69L.085 24l6.49-1.703c1.668.903 3.535 1.381 5.456 1.383h.005c6.273 0 11.378-5.105 11.38-11.382 0-3.04-1.184-5.897-3.36-8.051z"/></svg>
                  Send Booking Request
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
