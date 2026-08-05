import React, { useState, useEffect } from 'react';
import content from '../data/content';

const clinicImg = '/assets/luxury_clinic_reception.png';

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', service: '' });
  const c = content.contact;

  useEffect(() => {
    document.title = "Contact Us | Rini Dental Care | Book Appointment";
  }, []);

  const handleWhatsApp = (e) => {
    e.preventDefault();
    const msg = `Hello Rini Dental Care, I would like to book an appointment.\n\n*Name:* ${form.name}\n*Phone:* ${form.phone}\n*Service:* ${form.service}\n\nPlease confirm availability.`;
    window.open(`https://wa.me/918900939496?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div>
      {/* ═══ PAGE HEADER ═══ */}
      <div className="page-header">
        <div className="container fade-in-up">
          <div className="label mx-auto" style={{ justifyContent: 'center' }}>
            Get in Touch
          </div>
          <h1 className="h1">Contact Us</h1>
          <p className="subtitle mx-auto" style={{ marginTop: '1rem' }}>
            We're here to help you achieve the perfect smile. Reach out to book your appointment.
          </p>
        </div>
      </div>

      {/* ═══ CONTACT GRID ═══ */}
      <section className="section" style={{ background: 'var(--clr-bg)' }}>
        <div className="container reveal">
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
                    <p style={{ color: 'var(--clr-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>{c.address}</p>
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

              {/* Google Maps Embed */}
              <div style={{ borderRadius: '24px', overflow: 'hidden', height: '280px', boxShadow: 'var(--shadow-md)' }}>
                <iframe
                  title="Rini Dental Care Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3907.0!2d92.7364!3d11.6683!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x308f6b3ed3a5e9c3%3A0x5da12b3dbe62c8e7!2sRini%20Dental%20Care!5e0!3m2!1sen!2sin!4v1690000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>

            {/* Right — WhatsApp Form */}
            <div className="glass-panel" style={{ padding: '2.5rem', background: '#FFFFFF', position: 'sticky', top: '90px' }}>
              <div style={{ marginBottom: '1.75rem' }}>
                <h3 className="h3" style={{ marginBottom: '0.5rem', color: 'var(--clr-heading)' }}>Book a Consultation</h3>
                <p style={{ color: 'var(--clr-muted)', fontSize: '0.95rem' }}>Fill out the form below to connect instantly via WhatsApp.</p>
              </div>

              <form onSubmit={handleWhatsApp} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: 600, fontSize: '0.88rem', color: 'var(--clr-heading)' }}>Full Name</label>
                  <input type="text" placeholder="Enter your full name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required 
                    className="form-input" />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: 600, fontSize: '0.88rem', color: 'var(--clr-heading)' }}>Phone Number</label>
                  <input type="tel" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} required 
                    className="form-input" />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: 600, fontSize: '0.88rem', color: 'var(--clr-heading)' }}>Select Treatment</label>
                  <select value={form.service} onChange={e => setForm({...form, service: e.target.value})} required 
                    className="form-input">
                    <option value="">Choose a treatment…</option>
                    {content.services.map((s, i) => <option key={i} value={s.title}>{s.title}</option>)}
                  </select>
                </div>
                <button type="submit" className="btn btn-whatsapp" style={{ width: '100%', marginTop: '0.5rem', padding: '1rem' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: '0.5rem' }}><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.102.824zM20.056 3.931C17.913 1.787 15.064.604 12.036.604 5.76.604.656 5.706.654 11.982c0 2.005.522 3.962 1.516 5.69L.085 24l6.49-1.703c1.668.903 3.535 1.381 5.456 1.383h.005c6.273 0 11.378-5.105 11.38-11.382 0-3.04-1.184-5.897-3.36-8.051z"/></svg>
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
