import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import content from '../data/content';
import ToothExplorer from '../components/ToothExplorer';

/* ── SVG Icons ── */
const IconShield = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>;
const IconHeart = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>;
const IconAward = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>;
const IconUsers = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 1 0 7.75"/></svg>;

const featureIcons = [<IconShield/>, <IconHeart/>, <IconAward/>, <IconUsers/>];

/* ── Local Assets ── */
const heroImg = '/assets/hero_3d_molar.png';
const implantImg = '/assets/exploded_implant.png';
const smileScanImg = '/assets/ai_smile_scan.png';
const clinicImg = '/assets/luxury_clinic_reception.png';

export default function Home() {
  useEffect(() => {
    document.title = "Rini Dental Care | Premium Dentistry";
  }, []);

  return (
    <div>
      {/* ═══ HERO ═══ */}
      <section className="hero">
        <img src={heroImg} alt="Abstract 3D Molar Background" className="hero-bg-layer floating" style={{ objectFit: 'cover', opacity: 0.12 }} />
        
        <div className="container grid grid-2" style={{ gap: '3rem', alignItems: 'center', position: 'relative', zIndex: 10 }}>
          <div className="hero-content fade-in-up">
            <div className="label">
              The Future of Dentistry
            </div>
            <h1 className="h1" style={{ marginBottom: '1.5rem' }}>
              Precision meets <br/>
              <span style={{ color: 'var(--clr-accent)' }}>Perfection.</span>
            </h1>
            <p className="subtitle" style={{ marginBottom: '2.5rem' }}>
              Experience state-of-the-art dental care in an environment designed for absolute comfort and clinical excellence.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/services" className="btn btn-primary">
                Explore Treatments
              </Link>
              <a href="https://wa.me/918900939496" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                Book Consultation
              </a>
            </div>
          </div>
          
          <div className="fade-in-up delay-2">
            <ToothExplorer />
          </div>
        </div>
      </section>

      {/* ═══ INNOVATION / SERVICES HIGHLIGHT ═══ */}
      <section className="section" style={{ background: 'var(--clr-bg)' }}>
        <div className="container">
          <div className="grid grid-2" style={{ alignItems: 'center', gap: '4rem' }}>
            <div className="fade-in-up">
              <div className="label">Advanced Implantology</div>
              <h2 className="h2" style={{ marginBottom: '1.5rem' }}>Titanium Precision.</h2>
              <p className="subtitle" style={{ marginBottom: '2rem' }}>
                Our 3D-guided implant placement ensures perfect integration and lifelong durability, mimicking the natural structure of a tooth.
              </p>
              <Link to="/services" className="btn btn-outline">Learn About Implants</Link>
            </div>
            <div className="fade-in-up delay-1" style={{ position: 'relative' }}>
              <div className="glass-panel" style={{ padding: '1rem', borderRadius: '32px' }}>
                <img src={implantImg} alt="Exploded Implant View" style={{ borderRadius: '24px', width: '100%' }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ SMILE ANALYSIS ═══ */}
      <section className="section" style={{ background: 'var(--clr-primary)', color: '#fff' }}>
        <div className="container">
          <div className="grid grid-2" style={{ alignItems: 'center', gap: '4rem' }}>
            <div className="fade-in-up delay-1">
              <div className="label" style={{ color: 'var(--clr-accent)' }}>AI-Powered Aesthetics</div>
              <h2 className="h2" style={{ color: '#fff', marginBottom: '1.5rem' }}>Design your perfect smile.</h2>
              <p className="subtitle" style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '2rem' }}>
                Using advanced 3D scanning and holographic analysis, we map out the ideal proportions for your facial structure before treatment even begins.
              </p>
              <Link to="/contact" className="btn btn-primary">Start Your Journey</Link>
            </div>
            <div className="fade-in-up" style={{ position: 'relative' }}>
              <img src={smileScanImg} alt="AI Smile Scan" style={{ borderRadius: '24px', boxShadow: '0 0 40px rgba(0, 122, 255, 0.25)', width: '100%' }} />
            </div>
          </div>
        </div>
      </section>

      {/* ═══ THE CLINIC EXPERIENCE ═══ */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container fade-in-up">
          <div className="text-center" style={{ marginBottom: '3rem' }}>
            <div className="label mx-auto" style={{ justifyContent: 'center' }}>The Environment</div>
            <h2 className="h2">Designed for comfort.</h2>
          </div>
          
          <div className="glass-panel" style={{ borderRadius: '32px', overflow: 'hidden', padding: '0.75rem', background: '#FAFAFC' }}>
            <img src={clinicImg} alt="Luxury Clinic Reception" style={{ borderRadius: '24px', width: '100%', maxHeight: '550px', objectFit: 'cover' }} />
          </div>

          <div className="grid grid-4" style={{ marginTop: '3.5rem' }}>
             {content.introduction.features.map((f, i) => (
              <div key={i} style={{ textAlign: 'center', padding: '1rem' }}>
                <div className="feature-icon mx-auto" style={{ marginBottom: '1.25rem', width: '56px', height: '56px', background: 'var(--clr-bg)' }}>
                  {featureIcons[i]}
                </div>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--clr-heading)', marginBottom: '0.5rem' }}>{f.title}</h4>
                <p style={{ color: 'var(--clr-muted)', fontSize: '0.9rem', lineHeight: '1.6' }}>{f.text.substring(0, 80)}...</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
