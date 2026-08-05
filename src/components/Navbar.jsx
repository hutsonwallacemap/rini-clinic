import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const links = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/services', label: 'Services' },
  { path: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled ? 'rgba(255, 255, 255, 0.92)' : 'rgba(255, 255, 255, 0.7)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      transition: 'all 0.3s ease',
      borderBottom: scrolled ? '1px solid rgba(15, 23, 42, 0.08)' : '1px solid transparent',
      boxShadow: scrolled ? '0 4px 20px rgba(0, 0, 0, 0.05)' : 'none'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '70px', padding: '0 var(--sp-md)' }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{
            fontFamily: 'var(--ff-heading)', fontSize: '1.25rem', fontWeight: 700,
            color: 'var(--clr-heading)', letterSpacing: '-0.02em', lineHeight: 1.1,
          }}>RINI DENTAL</span>
          <span style={{
            fontSize: '.65rem', letterSpacing: '3px', textTransform: 'uppercase',
            color: 'var(--clr-accent)', fontWeight: 700,
          }}>Premium Care</span>
        </Link>

        {/* Desktop Links */}
        <div className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '2.5rem' }}>
          {links.map(l => (
            <Link key={l.path} to={l.path} style={{
              color: pathname === l.path ? 'var(--clr-accent)' : 'var(--clr-heading)',
              fontWeight: pathname === l.path ? 700 : 500,
              fontSize: '.9rem', letterSpacing: '0.3px',
              transition: 'color .2s ease',
              borderBottom: pathname === l.path ? '2px solid var(--clr-accent)' : '2px solid transparent',
              padding: '4px 0'
            }}>
              {l.label}
            </Link>
          ))}
          <a
            href="https://wa.me/918900939496?text=Hello%20Rini%20Dental%20Care%2C%20I%20would%20like%20to%20book%20an%20appointment."
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            style={{ padding: '.55rem 1.4rem', fontSize: '.85rem' }}
          >
            Book Now
          </a>
        </div>

        {/* Mobile Toggle Button */}
        <button 
          onClick={() => setMenuOpen(!menuOpen)}
          className="mobile-toggle"
          aria-label="Toggle menu"
          style={{
            display: 'none',
            background: 'transparent',
            border: 'none',
            padding: '8px',
            color: 'var(--clr-heading)',
            cursor: 'pointer'
          }}
        >
          {menuOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div style={{
          background: 'rgba(255, 255, 255, 0.98)',
          borderBottom: '1px solid var(--clr-border)',
          padding: '1.5rem var(--sp-md)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem'
        }}>
          {links.map(l => (
            <Link key={l.path} to={l.path} style={{
              color: pathname === l.path ? 'var(--clr-accent)' : 'var(--clr-heading)',
              fontWeight: 600,
              fontSize: '1.1rem'
            }}>
              {l.label}
            </Link>
          ))}
          <a
            href="https://wa.me/918900939496?text=Hello%20Rini%20Dental%20Care%2C%20I%20would%20like%20to%20book%20an%20appointment."
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp"
            style={{ textAlign: 'center', justifyContent: 'center', marginTop: '0.5rem' }}
          >
            Book via WhatsApp
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
