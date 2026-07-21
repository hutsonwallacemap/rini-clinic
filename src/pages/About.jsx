import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import content from '../data/content';

const IconShield = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>;
const IconHeart = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>;
const IconAward = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>;
const IconUsers = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;

const featureIcons = [<IconShield/>, <IconHeart/>, <IconAward/>, <IconUsers/>];

const clinicImg = '/assets/luxury_clinic_reception.png';
const teamImg = 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80';

export default function About() {
  useEffect(() => {
    document.title = "About Us | Rini Dental Care | Premium Dentistry Sri Vijaya Puram";
  }, []);

  return (
    <div>
      {/* ═══ PAGE HEADER ═══ */}
      <div className="section" style={{ background: '#111', color: '#fff', paddingTop: 'var(--sp-2xl)' }}>
        <div className="container fade-in-up text-center" style={{ padding: 'var(--sp-lg) 0' }}>
          <div className="label mx-auto" style={{ color: 'rgba(255,255,255,0.7)', justifyContent: 'center' }}>
            Our Story
          </div>
          <h1 className="h1" style={{ color: '#fff' }}>About Rini Dental Care</h1>
        </div>
      </div>

      {/* ═══ STORY ═══ */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container fade-in-up">
          <div className="grid grid-2" style={{ alignItems: 'center', gap: '6rem' }}>
            <div>
              <div className="label">Our Mission</div>
              <h2 className="h2" style={{ marginBottom: '1.5rem' }}>
                A Tradition of <span style={{ color: 'var(--clr-accent)' }}>Excellence</span>
              </h2>
              {content.introduction.paragraphs.map((p, i) => (
                <p key={i} className="subtitle" style={{ marginBottom: '1.25rem', fontSize: '1rem', lineHeight: '1.8' }}>{p}</p>
              ))}
            </div>
            <div style={{ position: 'relative' }}>
              <div className="glass-panel" style={{ padding: '1rem', borderRadius: '40px' }}>
                <img src={clinicImg} alt="Our Clinic Interior" style={{ borderRadius: '32px' }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ VALUES ═══ */}
      <section className="section" style={{ background: 'var(--clr-bg)' }}>
        <div className="container fade-in-up">
          <div className="text-center" style={{ marginBottom: '4rem' }}>
            <div className="label mx-auto" style={{ justifyContent: 'center' }}>Our Values</div>
            <h2 className="h2">Why Patients <span style={{ color: 'var(--clr-accent)' }}>Choose Us</span></h2>
          </div>
          <div className="grid grid-2" style={{ gap: '2rem' }}>
            {content.introduction.features.map((f, i) => (
              <div key={i} className="card" style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', padding: '2rem' }}>
                <div className="feature-icon" style={{ flexShrink: 0, width: '48px', height: '48px', marginBottom: 0 }}>
                  {featureIcons[i]}
                </div>
                <div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 600, color: 'var(--clr-heading)', marginBottom: '.5rem' }}>{f.title}</h3>
                  <p style={{ color: 'var(--clr-muted)', fontSize: '.95rem', lineHeight: 1.7 }}>{f.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
