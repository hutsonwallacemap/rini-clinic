import React, { useEffect } from 'react';
import content from '../data/content';
import { CtaBand, PageHead } from '../components/ui';

const { clinic, doctors } = content;

const initials = (name) => name.replace('Dr. ', '').split(' ').map((w) => w[0]).join('');

const standards = [
  { title: 'Sterilisation', text: 'Instruments are cleaned, pouched and sterilised in a Class B autoclave. Each pouch is opened in front of you.' },
  { title: 'Written treatment plans', text: 'Before any treatment beyond a check-up, you receive the options, the number of visits and the cost on paper.' },
  { title: 'Known materials', text: 'Implants, crowns and filling materials come from established manufacturers, and the brand is noted on your bill.' },
  { title: 'Follow-up included', text: 'Review visits after root canals, extractions and new dentures are part of the treatment, not an extra charge.' },
];

export default function About() {
  useEffect(() => { document.title = `About us | ${clinic.name}`; }, []);

  return (
    <>
      <PageHead
        title="About the clinic"
        intro={`${clinic.name} opened in 2019 on MG Road, Middle Point. It is a two-chair practice run by two dentists, with a focus on clear explanations and fair, upfront pricing.`}
      />

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Our dentists</h2>
          </div>
          <div className="doctors">
            {doctors.map((d) => (
              <article className="doctor" key={d.name}>
                <div className="doctor-head">
                  <span className="monogram" aria-hidden="true">{initials(d.name)}</span>
                  <div>
                    <h3>{d.name}</h3>
                    <p className="muted small">{d.role}</p>
                  </div>
                </div>
                <p>{d.bio}</p>
                <dl>
                  <dt>Qualification</dt><dd>{d.qualification}</dd>
                  <dt>Experience</dt><dd>{d.experience}</dd>
                  <dt>Languages</dt><dd>{d.languages}</dd>
                  <dt>Registration</dt><dd>{d.registration}</dd>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container split">
          <div style={{ display: 'grid', gap: '1.5rem' }}>
            <h2>How we work</h2>
            <dl className="info-list">
              {standards.map((s) => (
                <div key={s.title}>
                  <dt>{s.title}</dt>
                  <dd>{s.text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <img src="/service_surgery.png" alt="Treatment room with dental chair and sterilised instruments" loading="lazy" width="1024" height="1024" />
        </div>
      </section>

      <CtaBand title="Come and see the clinic" text="You are welcome to visit the clinic before booking any treatment." />
    </>
  );
}
