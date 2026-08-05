import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import content from '../data/content';

/* ── SVG Icons ── */
const IconShield = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>;
const IconHeart = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>;
const IconAward = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>;
const IconUsers = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 1 0 7.75"/></svg>;
const IconArrowRight = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="link-arrow">
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

const featureIcons = [<IconShield/>, <IconHeart/>, <IconAward/>, <IconUsers/>];

/* ── Local Assets ── */
const implantImg = '/assets/exploded_implant.png';
const smileScanImg = '/assets/ai_smile_scan.png';
const clinicImg = '/assets/luxury_clinic_reception.png';

/* ── Animated Counter Hook ── */
function useCountUp(target, suffix, duration = 2000) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [started, target, duration]);

  return { ref, display: count + suffix };
}

function StatItem({ value, suffix, label }) {
  const { ref, display } = useCountUp(value, suffix);
  return (
    <div className="stat-item" ref={ref}>
      <div className="stat-value">{display}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

export default function Home() {
  useEffect(() => {
    document.title = "Rini Dental Care | Premium Dentistry in Andaman";
  }, []);

  return (
    <div>
      {/* ═══ HERO ═══ */}
      <section className="hero">
        <div className="container grid grid-2" style={{ gap: '4rem', alignItems: 'center', position: 'relative', zIndex: 10 }}>
          <div className="hero-content fade-in-up">
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
              <span className="glass-panel" style={{ padding: '4px 12px', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--clr-accent)', letterSpacing: '0.05em', borderRadius: '20px' }}>
                ✦ Autoclave Sterilized
              </span>
              <span className="glass-panel" style={{ padding: '4px 12px', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--clr-orange)', letterSpacing: '0.05em', borderRadius: '20px' }}>
                ★ 5.0 Google Rated
              </span>
            </div>
            <h1 className="h1" style={{ marginBottom: '1.5rem', fontWeight: '700', letterSpacing: '-0.03em' }}>
              Your Smile Deserves <br/>
              <span style={{ color: 'var(--clr-accent)' }}>World-Class Care.</span>
            </h1>
            <p className="subtitle" style={{ marginBottom: '2.5rem', lineHeight: '1.7' }}>
              Experience state-of-the-art dental care led by Dr. Rini in Sri Vijaya Puram. Designed for absolute comfort, clinical precision, and patient safety.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn btn-primary">
                Book Appointment
              </Link>
              <Link to="/services" className="btn btn-outline">
                Explore Treatments
              </Link>
            </div>
          </div>
          
          <div className="fade-in-up delay-2" style={{ position: 'relative' }}>
            <div className="glass-panel" style={{ padding: '0.75rem', borderRadius: '32px', boxShadow: 'var(--shadow-lg)' }}>
              <img src={clinicImg} alt="Luxury Clinic Interior" style={{ borderRadius: '24px', width: '100%', height: 'auto', maxHeight: '420px', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', bottom: '24px', left: '24px', right: '24px', padding: '1.25rem', borderRadius: '20px', background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(10px)' }}>
                <h4 style={{ margin: '0 0 4px 0', fontSize: '1.05rem', color: 'var(--clr-heading)', fontWeight: '700' }}>Rini Dental Care</h4>
                <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--clr-muted)' }}>School Road, beside Mitali Book Store, Sri Vijaya Puram</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ ANIMATED STATS BAR ═══ */}
      <section style={{ background: '#fff', borderTop: '1px solid var(--clr-border)', borderBottom: '1px solid var(--clr-border)' }}>
        <div className="container">
          <div className="stats-bar">
            {content.stats.map((s, i) => (
              <StatItem key={i} value={s.value} suffix={s.suffix} label={s.label} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══ SERVICES SECTION ═══ */}
      <section className="section" style={{ background: 'var(--clr-bg)' }}>
        <div className="container reveal">
          <div className="text-center" style={{ marginBottom: '4rem' }}>
            <div className="label mx-auto" style={{ justifyContent: 'center' }}>Our Treatments</div>
            <h2 className="h2">Exquisite Dental <span style={{ color: 'var(--clr-accent)' }}>Specialties</span></h2>
            <p className="subtitle mx-auto" style={{ marginTop: '0.75rem' }}>
              From routine care to signature full-mouth rehabilitations. Click any treatment to learn more.
            </p>
          </div>

          <div className="grid grid-3">
            {content.services.map((svc, i) => (
              <div key={i} className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div className="card-img-wrap" style={{ height: '220px' }}>
                  <img src={svc.image} alt={svc.title} />
                </div>
                <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                  <h3 className="h3" style={{ marginBottom: '0.5rem', fontSize: '1.25rem', color: 'var(--clr-heading)' }}>{svc.title}</h3>
                  <p style={{ color: 'var(--clr-muted)', marginBottom: '1.5rem', fontSize: '0.95rem', lineHeight: '1.6', flexGrow: 1 }}>{svc.description}</p>
                  
                  <Link 
                    to="/services" 
                    style={{
                      color: 'var(--clr-accent)',
                      fontWeight: '700',
                      fontSize: '0.9rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      textDecoration: 'none'
                    }}
                  >
                    Learn Details <IconArrowRight />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CLINIC STANDARDS ═══ */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container reveal">
          <div className="grid grid-2" style={{ alignItems: 'center', gap: '5rem' }}>
            <div>
              <div className="label">Sterilization & Safety</div>
              <h2 className="h2" style={{ marginBottom: '1.5rem' }}>Hygiene is our First Priority.</h2>
              <p className="subtitle" style={{ marginBottom: '1.25rem', fontSize: '1rem', lineHeight: '1.7' }}>
                At Rini Dental Care, standard sterilization workflows are integrated into all procedures to match international metrics.
              </p>
              <p style={{ color: 'var(--clr-muted)', fontSize: '0.95rem', lineHeight: '1.7', marginBottom: '2.5rem' }}>
                All reusable instruments are strictly disinfected and sterilized inside high-pressure autoclaves. Contact surfaces and dental chairs are disinfected thoroughly between appointments.
              </p>
              <Link to="/about" className="btn btn-outline">Read About Sterilization</Link>
            </div>
            <div style={{ position: 'relative' }}>
              <div className="glass-panel" style={{ padding: '1rem', borderRadius: '32px' }}>
                <img src={implantImg} alt="Exploded Implant View" style={{ borderRadius: '24px', width: '100%' }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ SMILE DESIGN ═══ */}
      <section className="section" style={{ background: 'var(--clr-primary)', color: '#fff' }}>
        <div className="container reveal">
          <div className="grid grid-2" style={{ alignItems: 'center', gap: '5rem' }}>
            <div>
              <div className="label" style={{ color: 'var(--clr-accent)' }}>Signature Dentistry</div>
              <h2 className="h2" style={{ color: '#fff', marginBottom: '1.5rem' }}>Smile Makeovers & Rehabilitation.</h2>
              <p className="subtitle" style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '2rem' }}>
                Combining facial dimensions with modern aesthetic dentistry (veneers, composite designs, and alignments) to create structural perfection.
              </p>
              <Link to="/contact" className="btn btn-primary">Book Consultation</Link>
            </div>
            <div>
              <img src={smileScanImg} alt="AI Smile Analysis" style={{ borderRadius: '24px', width: '100%', boxShadow: '0 10px 40px rgba(0,0,0,0.3)' }} />
            </div>
          </div>
        </div>
      </section>

      {/* ═══ TESTIMONIALS ═══ */}
      <section className="section" style={{ background: 'var(--clr-bg)' }}>
        <div className="container reveal">
          <div className="text-center" style={{ marginBottom: '3.5rem' }}>
            <div className="label mx-auto" style={{ justifyContent: 'center' }}>Testimonials</div>
            <h2 className="h2">Praise from Our <span style={{ color: 'var(--clr-accent)' }}>Patients</span></h2>
          </div>

          <div className="grid grid-2" style={{ gap: '2rem' }}>
            {content.testimonials.map((t) => (
              <div key={t.id} className="card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                {/* Star Rating */}
                <div style={{ marginBottom: '1rem', display: 'flex', gap: '2px' }}>
                  {[...Array(t.rating)].map((_, i) => (
                    <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#FF9500" stroke="none">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  ))}
                </div>
                <p style={{ color: 'var(--clr-text)', fontSize: '1rem', lineHeight: '1.7', fontStyle: 'italic', marginBottom: '1.5rem' }}>
                  "{t.review}"
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--clr-accent)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '1rem' }}>
                    {t.name[0]}
                  </div>
                  <div>
                    <h5 style={{ margin: 0, fontWeight: '700', color: 'var(--clr-heading)' }}>{t.name}</h5>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--clr-muted)' }}>{t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA BANNER ═══ */}
      <section style={{ background: '#fff', padding: 'var(--sp-xl) 0', textAlign: 'center', borderTop: '1px solid var(--clr-border)' }}>
        <div className="container reveal">
          <h2 className="h2" style={{ marginBottom: 'var(--sp-sm)' }}>Ready for Your Best Smile?</h2>
          <p className="subtitle mx-auto" style={{ marginBottom: 'var(--sp-lg)' }}>
            Schedule a consultation today and let our team guide you to the perfect dental solution.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn btn-primary">
              Book Appointment
            </Link>
            <a href="tel:+918900939496" className="btn btn-outline">
              Call Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
