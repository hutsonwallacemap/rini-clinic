import React, { useEffect } from 'react';
import content from '../data/content';
import { CtaBand, PageHead } from '../components/ui';

const { clinic, faqs } = content;

export default function Faq() {
  useEffect(() => { document.title = `Questions and answers | ${clinic.name}`; }, []);

  return (
    <>
      <PageHead title="Questions and answers" crumb="FAQ" intro="Appointments, fees, payment and what to expect." />
      <section className="section">
        <div className="container" style={{ maxWidth: '860px' }}>
          <div className="faq">
            {faqs.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="Still have a question?" text="Send it on WhatsApp and we will reply during clinic hours." />
    </>
  );
}
