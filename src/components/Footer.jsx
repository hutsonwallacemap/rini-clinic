import React from 'react';
import { Link } from 'react-router-dom';
import content from '../data/content';

export default function Footer() {
  const c = content.contact;
  return (
    <footer style={{ background: 'var(--clr-primary)', color: '#fff', padding: 'var(--sp-2xl) 0 var(--sp-lg)' }}>
      <div className="container">
        <div className="grid grid-4" style={{ marginBottom: 'var(--sp-xl)', gap: '2rem' }}>
          {/* Brand */}
          <div>
            <div style={{ fontFamily: 'var(--ff-heading)', fontSize: '1.35rem', fontWeight: 700, marginBottom: '.25rem' }}>RINI DENTAL CARE</div>
            <div style={{ fontSize: '.7rem', letterSpacing: '4px', textTransform: 'uppercase', color: 'var(--clr-accent)', fontWeight: 600, marginBottom: '1.25rem' }}>Premium Dentistry</div>
            <p style={{ color: 'rgba(255,255,255,.6)', fontSize: '.9rem', lineHeight: 1.7 }}>
              Your trusted partner for world-class dental care in the Andaman & Nicobar Islands.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontSize: '.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--clr-accent)', marginBottom: '1.25rem' }}>Quick Links</h4>
            {['/', '/about', '/services', '/contact'].map((p, i) => (
              <Link key={p} to={p} style={{ display: 'block', color: 'rgba(255,255,255,.65)', fontSize: '.9rem', marginBottom: '.6rem', transition: 'color .2s' }}>
                {['Home', 'About Us', 'Treatments', 'Contact'][i]}
              </Link>
            ))}
          </div>

          {/* Services */}
          <div>
            <h4 style={{ fontSize: '.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--clr-accent)', marginBottom: '1.25rem' }}>Services</h4>
            {content.services.map(s => (
              <Link key={s.id} to="/services" style={{ display: 'block', color: 'rgba(255,255,255,.65)', fontSize: '.9rem', marginBottom: '.6rem' }}>
                {s.title}
              </Link>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontSize: '.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--clr-accent)', marginBottom: '1.25rem' }}>Contact</h4>
            <div className="contact-item" style={{ marginBottom: '1rem' }}>
              <div className="contact-icon" style={{ background: 'rgba(255,255,255,.08)' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              </div>
              <a href="https://share.google/BxINCCD7fcv84uvTU" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,.65)', fontSize: '.88rem', lineHeight: 1.6 }}>
                {c.address}
              </a>
            </div>
            <div className="contact-item" style={{ marginBottom: '1rem' }}>
              <div className="contact-icon" style={{ background: 'rgba(255,255,255,.08)' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              </div>
              <a href="tel:+918900939496" style={{ color: 'rgba(255,255,255,.65)', fontSize: '.88rem' }}>{c.phone}</a>
            </div>
            <div className="contact-item">
              <div className="contact-icon" style={{ background: 'rgba(255,255,255,.08)' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              </div>
              <span style={{ color: 'rgba(255,255,255,.65)', fontSize: '.88rem' }}>{c.email}</span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,.08)', paddingTop: 'var(--sp-md)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <p style={{ color: 'rgba(255,255,255,.4)', fontSize: '.8rem' }}>&copy; {new Date().getFullYear()} {c.clinicName}. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="tel:+918900939496" className="btn btn-call" style={{ padding: '.55rem 1.25rem', fontSize: '.78rem', borderRadius: '50px' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '6px' }}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              Call Now
            </a>
            <a href="https://wa.me/918900939496?text=Hello%20Rini%20Dental%20Care" target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp" style={{ padding: '.55rem 1.25rem', fontSize: '.78rem', borderRadius: '50px' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: '6px' }}><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.102.824zM20.056 3.931C17.913 1.787 15.064.604 12.036.604 5.76.604.656 5.706.654 11.982c0 2.005.522 3.962 1.516 5.69L.085 24l6.49-1.703c1.668.903 3.535 1.381 5.456 1.383h.005c6.273 0 11.378-5.105 11.38-11.382 0-3.04-1.184-5.897-3.36-8.051z"/></svg>
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
