import React, { useState, useEffect } from 'react';
import content from '../data/content';

const clinicImg = '/assets/luxury_clinic_reception.png';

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
      <div className="section" style={{ background: '#111', color: '#fff', paddingTop: 'var(--sp-2xl)' }}>
        <div className="container fade-in-up text-center" style={{ padding: 'var(--sp-lg) 0' }}>
          <div className="label mx-auto" style={{ color: 'rgba(255,255,255,0.7)', justifyContent: 'center' }}>
            Get in Touch
          </div>
          <h1 className="h1" style={{ color: '#fff' }}>Contact Us</h1>
        </div>
      </div>

      {/* ═══ CONTACT GRID ═══ */}
      <section className="section" style={{ background: 'var(--clr-bg)' }}>
        <div className="container fade-in-up">
          <div className="grid grid-2" style={{ gap: '6rem', alignItems: 'flex-start' }}>
            {/* Left — Info */}
            <div>
              <div className="label">Visit Us</div>
              <h2 className="h2" style={{ marginBottom: 'var(--sp-lg)' }}>
                Clinic <span style={{ color: 'var(--clr-accent)' }}>Information</span>
              </h2>

              <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem' }}>
                  <div className="feature-icon" style={{ background: 'rgba(0, 122, 255, 0.1)' }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--clr-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  </div>
                  <div>
                    <h4 style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Address</h4>
                    <p style={{ color: 'var(--clr-muted)' }}>{c.address}</p>
                  </div>
                </div>
                
                <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem' }}>
                  <div className="feature-icon" style={{ background: 'rgba(0, 122, 255, 0.1)' }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--clr-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  </div>
                  <div>
                    <h4 style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Phone</h4>
                    <p style={{ color: 'var(--clr-muted)' }}>{c.phone}</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1.5rem' }}>
                  <div className="feature-icon" style={{ background: 'rgba(0, 122, 255, 0.1)' }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--clr-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  </div>
                  <div>
                    <h4 style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Working Hours</h4>
                    {c.hours.map((h, i) => (
                      <p key={i} style={{ color: 'var(--clr-muted)', margin: 0 }}>
                        {h.days}: {h.time}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              {/* Clinic Image */}
              <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', height: '300px' }}>
                <img src={clinicImg} alt="Clinic Interior" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            </div>

            {/* Right — WhatsApp Form */}
            <div className="glass-panel" style={{ padding: '3rem' }}>
              <div style={{ marginBottom: '2rem' }}>
                <h3 className="h3" style={{ marginBottom: '0.5rem' }}>Book a Consultation</h3>
                <p style={{ color: 'var(--clr-muted)' }}>Fill out the form below to connect instantly via WhatsApp.</p>
              </div>

              <form onSubmit={handleWhatsApp} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.9rem' }}>Full Name</label>
                  <input type="text" placeholder="Your name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required 
                    style={{ width: '100%', padding: '1rem', borderRadius: '12px', border: '1px solid var(--clr-border)', background: 'transparent', outline: 'none' }} />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.9rem' }}>Phone Number</label>
                  <input type="tel" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} required 
                    style={{ width: '100%', padding: '1rem', borderRadius: '12px', border: '1px solid var(--clr-border)', background: 'transparent', outline: 'none' }} />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.9rem' }}>Select Treatment</label>
                  <select value={form.service} onChange={e => setForm({...form, service: e.target.value})} required 
                    style={{ width: '100%', padding: '1rem', borderRadius: '12px', border: '1px solid var(--clr-border)', background: 'transparent', outline: 'none', appearance: 'none' }}>
                    <option value="">Choose a treatment…</option>
                    {content.services.map((s, i) => <option key={i} value={s.title}>{s.title}</option>)}
                  </select>
                </div>
                <button type="submit" className="btn btn-whatsapp" style={{ width: '100%', marginTop: '1rem' }}>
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
