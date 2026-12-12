import React from 'react';
import { Link } from 'react-router-dom';
import content, { mapLink } from '../data/content';
import { BrandMark, whatsappLink } from './ui';
import { navLinks } from './Navbar';

const { clinic, treatments } = content;

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div style={{ display: 'grid', gap: '1rem', alignContent: 'start' }}>
            <Link to="/" className="brand">
              <BrandMark />
              <span className="brand-name">{clinic.name}</span>
            </Link>
            <p>Check-ups, fillings, root canals, implants and children’s dentistry for families across Sri Vijaya Puram.</p>
          </div>

          <div>
            <h4>Pages</h4>
            <ul>
              {navLinks.map((l) => <li key={l.path}><Link to={l.path}>{l.label}</Link></li>)}
            </ul>
          </div>

          <div>
            <h4>Treatments</h4>
            <ul>
              {treatments.slice(0, 6).map((t) => <li key={t.id}><Link to={`/treatments#${t.id}`}>{t.title}</Link></li>)}
            </ul>
          </div>

          <div>
            <h4>Visit us</h4>
            <ul>
              <li>{clinic.addressLines.map((l) => <span key={l} style={{ display: 'block' }}>{l}</span>)}</li>
              <li><a href={mapLink} target="_blank" rel="noopener noreferrer">Open in Google Maps</a></li>
              <li><a href={`tel:${clinic.phoneLink}`}>{clinic.phoneDisplay}</a></li>
              <li><a href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp us</a></li>
              <li>{clinic.email}</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {clinic.name}</span>
          <span className="demo-note">Demo website. Clinic name, doctors, prices and reviews are sample content.</span>
        </div>
      </div>
    </footer>
  );
}
