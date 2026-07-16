import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import content from '../data/content';

/* ── SVG Icons ── */
const IconShield = () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>;
const IconHeart = () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>;
const IconAward = () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>;
const IconUsers = () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
const IconStar = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="#FBBF24" stroke="#FBBF24" strokeWidth="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>;

const featureIcons = [<IconShield/>, <IconHeart/>, <IconAward/>, <IconUsers/>];

/* 3D-style dental images */
const heroImg = 'https://images.unsplash.com/photo-1629909615184-74f495363b67?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80';
const aboutImg = 'https://images.unsplash.com/photo-1598256989800-fea5f6c8c9a8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80';
const techImg = 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80';

/* ── Live Rolling Counter Component ── */
function AnimatedCounter({ value, suffix = '', duration = 1500 }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const end = parseFloat(value);
    if (isNaN(end)) {
      setCount(value);
      return;
    }
    const isDecimal = value.toString().includes('.');
    const totalSteps = 40;
    const stepTime = duration / totalSteps;
    const stepIncrement = end / totalSteps;
    
    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      if (currentStep >= totalSteps) {
        setCount(end);
        clearInterval(timer);
      } else {
        const nextValue = stepIncrement * currentStep;
        setCount(isDecimal ? parseFloat(nextValue.toFixed(1)) : Math.round(nextValue));
      }
    }, stepTime);
    return () => clearInterval(timer);
  }, [value, duration]);
  return <span>{count}{suffix}</span>;
}

export default function Home() {
  useEffect(() => {
    document.title = "Rini Dental Care | Premium Dentistry in Sri Vijaya Puram";
  }, []);

  return (
    <div>
      {/* ═══ HERO ═══ */}
      <section className="hero">
        <img src={heroImg} alt="Modern Dental Clinic" className="hero-bg" />
        <div className="hero-gradient" />
        <div className="container" style={{ position: 'relative', zIndex: 2, padding: 'var(--sp-2xl) var(--sp-md)' }}>
          <div className="hero-content fade-in-up">
            <div className="label" style={{ color: '#fff' }}>
              <span style={{ background: '#fff' }}></span>
              Welcome to Rini Dental Care
            </div>
            <h1 className="h1" style={{ color: '#fff', marginBottom: 'var(--sp-md)' }}>
              Your Smile Deserves<br/>
              <span style={{ color: 'var(--clr-accent)' }}>World-Class</span> Care
            </h1>
            <p style={{ color: 'rgba(255,255,255,.75)', fontSize: '1.1rem', lineHeight: 1.8, maxWidth: 520, marginBottom: 'var(--sp-lg)' }}>
              Premium dental treatments using state-of-the-art technology in the heart of Sri Vijaya Puram, Andaman & Nicobar Islands. Led by our expert young lady dentist.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a href="https://wa.me/918900939496?text=Hello%20Rini%20Dental%20Care%2C%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.102.824zM20.056 3.931C17.913 1.787 15.064.604 12.036.604 5.76.604.656 5.706.654 11.982c0 2.005.522 3.962 1.516 5.69L.085 24l6.49-1.703c1.668.903 3.535 1.381 5.456 1.383h.005c6.273 0 11.378-5.105 11.38-11.382 0-3.04-1.184-5.897-3.36-8.051z"/></svg>
                WhatsApp Us
              </a>
              <a href="tel:+918900939496" className="btn btn-white">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ STATS BAR ═══ */}
      <div className="container fade-in-up delay-1">
        <div className="stats-bar">
          {[
            { num: '5.0', label: 'Google Rating' },
            { num: '16', suffix: '+', label: 'Happy Reviews' },
            { num: '6', suffix: '+', label: 'Treatments' },
            { num: '6', suffix: ' Days', label: 'A Week Open' },
          ].map((s, i) => (
            <div key={i} className="stat-item">
              <div className="stat-number">
                <AnimatedCounter value={s.num} suffix={s.suffix} />
              </div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ═══ ABOUT SECTION ═══ */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container fade-in-up">
          <div className="grid grid-2" style={{ alignItems: 'center', gap: '4rem' }}>
            <div>
              <div className="label">About Our Practice</div>
              <h2 className="h2" style={{ marginBottom: 'var(--sp-md)' }}>
                Where Art Meets <span style={{ color: 'var(--clr-accent)' }}>Dental Science</span>
              </h2>
              <p className="subtitle" style={{ marginBottom: 'var(--sp-md)', maxWidth: '100%' }}>
                {content.introduction.paragraphs[1]}
              </p>
              <p style={{ color: 'var(--clr-muted)', lineHeight: 1.8, marginBottom: 'var(--sp-lg)' }}>
                {content.introduction.paragraphs[2]}
              </p>
              <Link to="/about" className="btn btn-outline">Discover Our Story</Link>
            </div>
            <div style={{ position: 'relative' }}>
              <img src={aboutImg} alt="Our Modern Clinic" style={{ borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)' }} />
              {/* Floating badge */}
              <div style={{
                position: 'absolute', bottom: '-20px', left: '-20px',
                background: 'var(--clr-accent)', color: '#fff',
                padding: '1.25rem 1.5rem', borderRadius: 'var(--radius)',
                boxShadow: 'var(--shadow-lg)', textAlign: 'center',
              }}>
                <div style={{ fontFamily: 'var(--ff-heading)', fontSize: '2rem', fontWeight: 700, lineHeight: 1 }}>5.0</div>
                <div style={{ fontSize: '.75rem', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase' }}>★ Google Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ SERVICES ═══ */}
      <section className="section" style={{ background: 'var(--clr-bg)' }}>
        <div className="container fade-in-up">
          <div className="text-center" style={{ marginBottom: 'var(--sp-xl)' }}>
            <div className="label mx-auto" style={{ justifyContent: 'center' }}>Our Expertise</div>
            <h2 className="h2">Premium Dental <span style={{ color: 'var(--clr-accent)' }}>Treatments</span></h2>
            <p className="subtitle mx-auto" style={{ marginTop: '.75rem' }}>
              From routine checkups to advanced cosmetic and surgical procedures — we deliver exceptional results.
            </p>
          </div>
          <div className="grid grid-3">
            {content.services.map((svc, i) => (
              <div key={i} className="card">
                <div className="card-img">
                  <img src={svc.image} alt={svc.title} />
                </div>
                <div className="card-body">
                  <h3 className="h3" style={{ marginBottom: '.5rem' }}>{svc.title}</h3>
                  <p style={{ color: 'var(--clr-muted)', marginBottom: '1.25rem', fontSize: '.95rem' }}>{svc.description}</p>
                  <Link to="/services" style={{
                    color: 'var(--clr-accent)', fontWeight: 600, fontSize: '.85rem',
                    textTransform: 'uppercase', letterSpacing: '1px',
                    display: 'inline-flex', alignItems: 'center', gap: '.35rem',
                    transition: 'gap .3s ease',
                  }}>
                    Learn More
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ WHY CHOOSE US ═══ */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container fade-in-up">
          <div className="grid grid-2" style={{ alignItems: 'center', gap: '4rem' }}>
            <div style={{ position: 'relative' }}>
              <img src={techImg} alt="Advanced Dental Technology" style={{ borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)' }} />
            </div>
            <div>
              <div className="label">Why Choose Us</div>
              <h2 className="h2" style={{ marginBottom: 'var(--sp-lg)' }}>
                Our Core <span style={{ color: 'var(--clr-accent)' }}>Values</span>
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
                {content.introduction.features.map((f, i) => (
                  <div key={i} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                    <div className="feature-icon">
                      {featureIcons[i]}
                    </div>
                    <div>
                      <h4 style={{ fontFamily: 'var(--ff-heading)', fontSize: '1.1rem', fontWeight: 600, color: 'var(--clr-heading)', marginBottom: '.25rem' }}>{f.title}</h4>
                      <p style={{ color: 'var(--clr-muted)', fontSize: '.9rem', lineHeight: 1.7 }}>{f.text.substring(0, 120)}…</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ TESTIMONIALS ═══ */}
      <section className="section" style={{ background: 'var(--clr-bg)' }}>
        <div className="container fade-in-up">
          <div className="text-center" style={{ marginBottom: 'var(--sp-xl)' }}>
            <div className="label mx-auto" style={{ justifyContent: 'center' }}>Patient Reviews</div>
            <h2 className="h2">What Our <span style={{ color: 'var(--clr-accent)' }}>Patients Say</span></h2>
          </div>
          <div className="grid grid-2" style={{ gap: '2rem' }}>
            {content.testimonials.map((t, i) => (
              <div key={i} className="testimonial-card">
                <div className="testimonial-stars" style={{ marginTop: '1rem' }}>
                  {Array(5).fill(0).map((_, j) => <IconStar key={j} />)}
                </div>
                <p style={{ color: 'var(--clr-text)', fontSize: '1rem', lineHeight: 1.8, marginBottom: '1.5rem', fontStyle: 'italic' }}>
                  "{t.review}"
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '.75rem' }}>
                  <img
                    src={`https://i.pravatar.cc/80?img=${i + 32}`}
                    alt={t.name}
                    style={{ width: 44, height: 44, borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--clr-accent)' }}
                  />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '.95rem', color: 'var(--clr-heading)' }}>{t.name}</div>
                    <div style={{ fontSize: '.8rem', color: 'var(--clr-muted)' }}>{t.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA SECTION ═══ */}
      <section style={{
        background: 'linear-gradient(135deg, var(--clr-primary) 0%, var(--clr-primary-light) 100%)',
        padding: 'var(--sp-2xl) 0',
        textAlign: 'center',
      }}>
        <div className="container fade-in-up">
          <h2 className="h2" style={{ color: '#fff', marginBottom: 'var(--sp-sm)' }}>
            Ready for Your Best Smile?
          </h2>
          <p style={{ color: 'rgba(255,255,255,.7)', fontSize: '1.1rem', maxWidth: 500, margin: '0 auto var(--sp-lg)' }}>
            Book your appointment today and experience premium dental care.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="https://wa.me/918900939496?text=Hello%20Rini%20Dental%20Care%2C%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.102.824zM20.056 3.931C17.913 1.787 15.064.604 12.036.604 5.76.604.656 5.706.654 11.982c0 2.005.522 3.962 1.516 5.69L.085 24l6.49-1.703c1.668.903 3.535 1.381 5.456 1.383h.005c6.273 0 11.378-5.105 11.38-11.382 0-3.04-1.184-5.897-3.36-8.051z"/></svg>
              Book via WhatsApp
            </a>
            <a href="tel:+918900939496" className="btn btn-white">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              Call +91 89009 39496
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
