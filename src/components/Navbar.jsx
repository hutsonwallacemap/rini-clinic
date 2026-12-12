import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import content from '../data/content';
import { BrandMark, IconPhone, IconPin, IconWhatsApp, openStatus, whatsappLink } from './ui';

const { clinic } = content;

export const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About us' },
  { path: '/treatments', label: 'Treatments' },
  { path: '/gallery', label: 'Gallery' },
  { path: '/faq', label: 'FAQ' },
  { path: '/contact', label: 'Contact' },
];

function useOpenStatus() {
  const [status, setStatus] = useState(openStatus);
  useEffect(() => {
    const id = setInterval(() => setStatus(openStatus()), 60_000);
    return () => clearInterval(id);
  }, []);
  return status;
}

export default function Navbar() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const status = useOpenStatus();

  useEffect(() => { setOpen(false); }, [pathname]);

  const linkClass = ({ isActive }) => 'nav-link' + (isActive ? ' is-active' : '');

  return (
    <>
      <div className="topbar">
        <div className="container">
          <span className="status" aria-live="polite">
            <span className={'status-dot' + (status.open ? ' is-open' : '')} />
            {status.text}
          </span>
          <span className="topbar-right">
            <span className="topbar-hide-sm"><IconPin width={14} height={14} style={{ verticalAlign: '-2px' }} /> Middle Point, Sri Vijaya Puram</span>
            <a href={`tel:${clinic.phoneLink}`}>{clinic.phoneDisplay}</a>
          </span>
        </div>
      </div>

      <header className="header">
        <div className="container">
          <Link to="/" className="brand" aria-label={`${clinic.name}, home`}>
            <BrandMark />
            <span>
              <span className="brand-name">{clinic.shortName}</span>
              <span className="brand-sub">Dental Clinic</span>
            </span>
          </Link>

          <nav className="nav" aria-label="Main">
            {navLinks.map((l) => (
              <NavLink key={l.path} to={l.path} end={l.path === '/'} className={linkClass}>{l.label}</NavLink>
            ))}
            <Link to="/contact" className="btn btn-primary btn-sm">Book appointment</Link>
          </nav>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? 'Close' : 'Menu'}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>

        <nav id="mobile-nav" className={'mobile-nav' + (open ? ' is-open' : '')} aria-label="Mobile">
          {navLinks.map((l) => (
            <NavLink key={l.path} to={l.path} end={l.path === '/'} className={linkClass}>{l.label}</NavLink>
          ))}
          <div className="btn-row">
            <a href={`tel:${clinic.phoneLink}`} className="btn btn-secondary"><IconPhone /> Call</a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-wa"><IconWhatsApp /> WhatsApp</a>
          </div>
        </nav>
      </header>
    </>
  );
}
