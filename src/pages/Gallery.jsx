import React, { useEffect } from 'react';
import content from '../data/content';
import { CtaBand, PageHead } from '../components/ui';

const { clinic, gallery } = content;

export default function Gallery() {
  useEffect(() => { document.title = `Gallery | ${clinic.name}`; }, []);

  return (
    <>
      <PageHead title="Inside the clinic" crumb="Gallery" intro="The rooms and equipment you will see on your visit." />
      <section className="section">
        <div className="container">
          <div className="gallery">
            {gallery.map((g, i) => (
              <figure key={g.src}>
                <img src={g.src} alt={g.caption} loading={i < 3 ? 'eager' : 'lazy'} width="1024" height="1024" />
                <figcaption>{g.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
