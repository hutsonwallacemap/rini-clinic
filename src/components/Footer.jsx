import React from 'react';
import { Link } from 'react-router-dom';
import content from '../data/content';

export default function Footer() {
  const c = content.contact;
  return (
    <footer style={{ background: 'var(--clr-primary)', color: '#F8FAFC', padding: 'var(--sp-xl) 0 var(--sp-md)' }}>
      <div className="container">
        <div className="grid grid-4" style={{ marginBottom: 'var(--sp-lg)', gap: '2.5rem' }}>
          {/* Brand */}
          <div>
            <div style={{ fontFamily: 'var(--ff-heading)', fontSize: '1.25rem', fontWeight: 700, color: '#FFFFFF', marginBottom: '.25rem' }}>RINI DENTAL CARE</div>
            <div style={{ fontSize: '.65rem', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--clr-accent)', fontWeight: 700, marginBottom: '1rem' }}>Premium Care</div>
            <p style={{ color: '#94A3B8', fontSize: '.9rem', lineHeight: 1.6 }}>
              Your trusted partner for world-class dental care in the Andaman & Nicobar Islands.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontSize: '.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--clr-accent)', marginBottom: '1rem' }}>Quick Links</h4>
            {['/', '/about', '/services', '/contact'].map((p, i) => (
              <Link key={p} to={p} style={{ display: 'block', color: '#94A3B8', fontSize: '.9rem', marginBottom: '.5rem', transition: 'color .2s' }}>
                {['Home', 'About Us', 'Treatments', 'Contact'][i]}
              </Link>
            ))}
          </div>

          {/* Services */}
          <div>
            <h4 style={{ fontSize: '.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--clr-accent)', marginBottom: '1rem' }}>Services</h4>
            {content.services.map(s => (
              <Link key={s.id} to="/services" style={{ display: 'block', color: '#94A3B8', fontSize: '.9rem', marginBottom: '.5rem' }}>
                {s.title}
              </Link>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontSize: '.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--clr-accent)', marginBottom: '1rem' }}>Contact</h4>
            <p style={{ color: '#94A3B8', fontSize: '.88rem', lineHeight: 1.6, marginBottom: '0.5rem' }}>
              {c.address}
            </p>
            <p style={{ marginBottom: '0.5rem' }}>
              <a href="tel:+918900939496" style={{ color: 'var(--clr-accent)', fontWeight: 600, fontSize: '.9rem' }}>{c.phone}</a>
            </p>
            <p style={{ color: '#94A3B8', fontSize: '.88rem' }}>{c.email}</p>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,.1)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <p style={{ color: '#64748B', fontSize: '.8rem' }}>&copy; {new Date().getFullYear()} {c.clinicName}. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <a href="tel:+918900939496" className="btn btn-call" style={{ padding: '.45rem 1.1rem', fontSize: '.8rem' }}>
              Call Now
            </a>
            <a href="https://wa.me/918900939496?text=Hello%20Rini%20Dental%20Care" target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp" style={{ padding: '.45rem 1.1rem', fontSize: '.8rem' }}>
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
