import React, { useState, useEffect } from 'react';
import content from '../data/content';

const clinicImg = '/assets/luxury_clinic_reception.png';

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', service: '' });
  const c = content.contact;

  useEffect(() => {
    document.title = "Contact Us | Rini Dental Care";
  }, []);

  const handleWhatsApp = (e) => {
    e.preventDefault();
    const msg = `Hello Rini Dental Care, I would like to book an appointment.\n\n*Name:* ${form.name}\n*Phone:* ${form.phone}\n*Service:* ${form.service}\n\nPlease confirm availability.`;
    window.open(`https://wa.me/918900939496?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div>
      {/* ═══ PAGE HEADER ═══ */}
      <div className="section" style={{ background: 'var(--clr-primary)', color: '#fff', paddingTop: '6rem' }}>
        <div className="container fade-in-up text-center" style={{ padding: 'var(--sp-md) 0' }}>
          <div className="label mx-auto" style={{ color: 'var(--clr-accent)', justifyContent: 'center' }}>
            Get in Touch
          </div>
          <h1 className="h1" style={{ color: '#fff' }}>Contact Us</h1>
        </div>
      </div>

      {/* ═══ CONTACT GRID ═══ */}
      <section className="section" style={{ background: 'var(--clr-bg)' }}>
        <div className="container fade-in-up">
          <div className="grid grid-2" style={{ gap: '4rem', alignItems: 'flex-start' }}>
            {/* Left — Info */}
            <div>
              <div className="label">Visit Us</div>
              <h2 className="h2" style={{ marginBottom: 'var(--sp-md)' }}>
                Clinic <span style={{ color: 'var(--clr-accent)' }}>Information</span>
              </h2>

              <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', gap: '1.25rem', marginBottom: '1.5rem', alignItems: 'flex-start' }}>
                  <div className="feature-icon" style={{ background: 'rgba(0, 122, 255, 0.1)', margin: 0 }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--clr-accent)" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  </div>
                  <div>
                    <h4 style={{ fontWeight: 600, color: 'var(--clr-heading)', marginBottom: '0.25rem' }}>Address</h4>
                    <p style={{ color: 'var(--clr-muted)', fontSize: '0.95rem' }}>{c.address}</p>
                  </div>
                </div>
                
                <div style={{ display: 'flex', gap: '1.25rem', marginBottom: '1.5rem', alignItems: 'flex-start' }}>
                  <div className="feature-icon" style={{ background: 'rgba(0, 122, 255, 0.1)', margin: 0 }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--clr-accent)" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  </div>
                  <div>
                    <h4 style={{ fontWeight: 600, color: 'var(--clr-heading)', marginBottom: '0.25rem' }}>Phone</h4>
                    <a href="tel:+918900939496" style={{ color: 'var(--clr-accent)', fontWeight: 600, fontSize: '0.95rem' }}>{c.phone}</a>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
                  <div className="feature-icon" style={{ background: 'rgba(0, 122, 255, 0.1)', margin: 0 }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--clr-accent)" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  </div>
                  <div>
                    <h4 style={{ fontWeight: 600, color: 'var(--clr-heading)', marginBottom: '0.25rem' }}>Working Hours</h4>
                    {c.hours.map((h, i) => (
                      <p key={i} style={{ color: 'var(--clr-muted)', fontSize: '0.95rem', margin: 0 }}>
                        <strong>{h.days}:</strong> {h.time}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              {/* Clinic Image */}
              <div style={{ borderRadius: '24px', overflow: 'hidden', height: '260px' }}>
                <img src={clinicImg} alt="Clinic Interior" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            </div>

            {/* Right — WhatsApp Form */}
            <div className="glass-panel" style={{ padding: '2.5rem', background: '#FFFFFF' }}>
              <div style={{ marginBottom: '1.75rem' }}>
                <h3 className="h3" style={{ marginBottom: '0.5rem', color: 'var(--clr-heading)' }}>Book a Consultation</h3>
                <p style={{ color: 'var(--clr-muted)', fontSize: '0.95rem' }}>Fill out the form below to connect instantly via WhatsApp.</p>
              </div>

              <form onSubmit={handleWhatsApp} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: 600, fontSize: '0.88rem', color: 'var(--clr-heading)' }}>Full Name</label>
                  <input type="text" placeholder="Enter your full name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required 
                    style={{ width: '100%', padding: '0.85rem 1rem', borderRadius: '12px', border: '1px solid var(--clr-border)', background: '#FAFAFC', color: 'var(--clr-heading)', fontSize: '0.95rem', outline: 'none' }} />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: 600, fontSize: '0.88rem', color: 'var(--clr-heading)' }}>Phone Number</label>
                  <input type="tel" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} required 
                    style={{ width: '100%', padding: '0.85rem 1rem', borderRadius: '12px', border: '1px solid var(--clr-border)', background: '#FAFAFC', color: 'var(--clr-heading)', fontSize: '0.95rem', outline: 'none' }} />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: 600, fontSize: '0.88rem', color: 'var(--clr-heading)' }}>Select Treatment</label>
                  <select value={form.service} onChange={e => setForm({...form, service: e.target.value})} required 
                    style={{ width: '100%', padding: '0.85rem 1rem', borderRadius: '12px', border: '1px solid var(--clr-border)', background: '#FAFAFC', color: 'var(--clr-heading)', fontSize: '0.95rem', outline: 'none' }}>
                    <option value="">Choose a treatment…</option>
                    {content.services.map((s, i) => <option key={i} value={s.title}>{s.title}</option>)}
                  </select>
                </div>
                <button type="submit" className="btn btn-whatsapp" style={{ width: '100%', marginTop: '0.5rem', padding: '1rem' }}>
                  Confirm on WhatsApp
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
