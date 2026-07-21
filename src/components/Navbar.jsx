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
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menu on route change
  useEffect(() => { setMenuOpen(false); }, [pathname]);

  const navBg = scrolled
    ? 'rgba(255, 255, 255, 0.7)'
    : 'transparent';

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: navBg,
      backdropFilter: scrolled ? 'blur(24px)' : 'none',
      WebkitBackdropFilter: scrolled ? 'blur(24px)' : 'none',
      transition: 'all .5s cubic-bezier(0.16, 1, 0.3, 1)',
      borderBottom: scrolled ? '1px solid rgba(0,0,0,0.05)' : 'none',
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 1.5rem' }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{
            fontFamily: 'var(--ff-heading)', fontSize: '1.25rem', fontWeight: 600,
            color: scrolled ? 'var(--clr-heading)' : 'rgba(255,255,255,0.9)', letterSpacing: '-0.02em', lineHeight: 1.1,
            transition: 'color 0.3s ease'
          }}>RINI DENTAL</span>
          <span style={{
            fontSize: '.65rem', letterSpacing: '4px', textTransform: 'uppercase',
            color: 'var(--clr-accent)', fontWeight: 600,
          }}>Premium Care</span>
        </Link>

        {/* Desktop Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '2.5rem' }}>
          {links.map(l => (
            <Link key={l.path} to={l.path} style={{
              color: pathname === l.path ? 'var(--clr-accent)' : (scrolled ? 'var(--clr-text)' : 'rgba(255,255,255,.9)'),
              fontWeight: pathname === l.path ? 600 : 500,
              fontSize: '.9rem', letterSpacing: '0.5px',
              transition: 'color .25s ease',
            }}>
              {l.label}
            </Link>
          ))}
          <a
            href="https://wa.me/918900939496?text=Hello%20Rini%20Dental%20Care%2C%20I%20would%20like%20to%20book%20an%20appointment."
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            style={{ padding: '.65rem 1.5rem', fontSize: '.8rem' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: '4px' }}><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.102.824zM20.056 3.931C17.913 1.787 15.064.604 12.036.604 5.76.604.656 5.706.654 11.982c0 2.005.522 3.962 1.516 5.69L.085 24l6.49-1.703c1.668.903 3.535 1.381 5.456 1.383h.005c6.273 0 11.378-5.105 11.38-11.382 0-3.04-1.184-5.897-3.36-8.051z"/></svg>
            Book Now
          </a>
        </div>
      </div>
    </nav>
  );
}
