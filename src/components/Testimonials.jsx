import React from 'react';
import content from '../data/content';
import { Star } from 'lucide-react';

export default function Testimonials() {
  return (
    <div className="grid grid-cols-3">
      {content.testimonials.map((t, index) => (
        <div key={index} className="glass-card testimonial-card">
          <div className="flex mb-3" style={{ color: '#fbbf24' }}>
            {[...Array(t.rating)].map((_, i) => (
              <Star key={i} size={18} fill="currentColor" />
            ))}
          </div>
          <p style={{ fontStyle: 'italic', color: 'var(--color-text)' }}>"{t.review}"</p>
          <div className="testimonial-author">
            <img 
              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(t.name)}&background=0ea5e9&color=fff`} 
              alt={t.name} 
              className="testimonial-avatar" 
            />
            <div className="testimonial-author-info">
              <h4>{t.name}</h4>
              <p>Verified Patient</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
