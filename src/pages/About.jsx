import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import content from '../data/content';

const IconShield = () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>;
const IconHeart = () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>;
const IconAward = () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>;
const IconUsers = () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;

const featureIcons = [<IconShield/>, <IconHeart/>, <IconAward/>, <IconUsers/>];

const clinicImg = 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80';
const teamImg = 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80';

export default function About() {
  useEffect(() => {
    document.title = "About Us | Rini Dental Care | Premium Dentistry Sri Vijaya Puram";
  }, []);

  return (
    <div>
      {/* ═══ PAGE HEADER ═══ */}
      <div className="page-hero">
        <img src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" alt="About Us" className="hero-bg" />
        <div className="hero-gradient" />
        <div style={{ position: 'relative', zIndex: 2, color: '#fff' }} className="fade-in-up">
          <div className="label" style={{ color: '#fff', justifyContent: 'center' }}>
            <span style={{ background: '#fff' }}></span>
            Our Story
          </div>
          <h1 className="h1" style={{ color: '#fff' }}>About Rini Dental Care</h1>
        </div>
      </div>

      {/* ═══ STORY ═══ */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container fade-in-up">
          <div className="grid grid-2" style={{ alignItems: 'center', gap: '4rem' }}>
            <div>
              <div className="label">Our Mission</div>
              <h2 className="h2" style={{ marginBottom: 'var(--sp-md)' }}>
                A Tradition of <span style={{ color: 'var(--clr-accent)' }}>Excellence</span>
              </h2>
              {content.introduction.paragraphs.map((p, i) => (
                <p key={i} style={{ color: 'var(--clr-muted)', lineHeight: 1.8, marginBottom: '1.25rem', fontSize: '.95rem' }}>{p}</p>
              ))}
            </div>
            <div style={{ position: 'relative' }}>
              <img src={clinicImg} alt="Our Clinic Interior" style={{ borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)' }} />
              <div style={{
                position: 'absolute', bottom: '-20px', right: '-20px',
                background: 'var(--clr-accent)', color: '#fff',
                padding: '1.25rem 1.5rem', borderRadius: 'var(--radius)',
                boxShadow: 'var(--shadow-lg)', textAlign: 'center',
              }}>
                <div style={{ fontFamily: 'var(--ff-heading)', fontSize: '1.5rem', fontWeight: 700, lineHeight: 1 }}>16+</div>
                <div style={{ fontSize: '.7rem', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase' }}>5-Star Reviews</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ VALUES ═══ */}
      <section className="section" style={{ background: 'var(--clr-bg)' }}>
        <div className="container fade-in-up">
          <div className="text-center" style={{ marginBottom: 'var(--sp-xl)' }}>
            <div className="label mx-auto" style={{ justifyContent: 'center' }}>Our Values</div>
            <h2 className="h2">Why Patients <span style={{ color: 'var(--clr-accent)' }}>Choose Us</span></h2>
          </div>
          <div className="grid grid-2" style={{ gap: '2rem' }}>
            {content.introduction.features.map((f, i) => (
              <div key={i} style={{
                background: '#fff', borderRadius: 'var(--radius)', padding: '2rem',
                border: '1px solid var(--clr-border)', transition: 'var(--transition)',
                display: 'flex', gap: '1.25rem', alignItems: 'flex-start',
              }}>
                <div className="feature-icon">{featureIcons[i]}</div>
                <div>
                  <h3 style={{ fontFamily: 'var(--ff-heading)', fontSize: '1.15rem', fontWeight: 600, color: 'var(--clr-heading)', marginBottom: '.5rem' }}>{f.title}</h3>
                  <p style={{ color: 'var(--clr-muted)', fontSize: '.9rem', lineHeight: 1.7 }}>{f.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TEAM IMAGE ═══ */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container fade-in-up">
          <div className="grid grid-2" style={{ alignItems: 'center', gap: '4rem' }}>
            <div style={{ position: 'relative' }}>
              <img src={teamImg} alt="Our Team" style={{ borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)' }} />
            </div>
            <div>
              <div className="label">Our Team</div>
              <h2 className="h2" style={{ marginBottom: 'var(--sp-md)' }}>
                Skilled & <span style={{ color: 'var(--clr-accent)' }}>Experienced</span>
              </h2>
              <p style={{ color: 'var(--clr-muted)', lineHeight: 1.8, marginBottom: 'var(--sp-lg)', fontSize: '.95rem' }}>
                Our team of dental specialists brings years of expertise across general, cosmetic, and surgical dentistry. Each member is committed to staying at the forefront of modern dental science to deliver you the most advanced and comfortable treatments available.
              </p>
              <Link to="/contact" className="btn btn-primary">Schedule a Consultation</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
