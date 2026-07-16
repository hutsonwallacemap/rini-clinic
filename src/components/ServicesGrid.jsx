import React from 'react';
import { Sparkles, Shield, Stethoscope, HeartPulse, Activity, Syringe } from 'lucide-react';
import content from '../data/content';

const iconMap = {
  "general-dentistry": <Stethoscope size={32} />,
  "teeth-whitening": <Sparkles size={32} />,
  "dental-implants": <Shield size={32} />,
  "dental-hygiene": <HeartPulse size={32} />,
  "oral-surgery": <Syringe size={32} />,
  "denture-care": <Activity size={32} />
};

export default function ServicesGrid({ limit }) {
  const displayServices = limit ? content.services.slice(0, limit) : content.services;

  return (
    <div className="grid grid-cols-3">
      {displayServices.map((service, index) => (
        <div key={index} className="glass-card">
          <div className="service-icon">
            {iconMap[service.id] || <Sparkles size={32} />}
          </div>
          <h3 style={{ fontSize: '1.25rem', marginBottom: 'var(--spacing-sm)' }}>
            {service.title}
          </h3>
          <p style={{ margin: 0, fontSize: '0.95rem' }}>
            {service.description}
          </p>
        </div>
      ))}
    </div>
  );
}
