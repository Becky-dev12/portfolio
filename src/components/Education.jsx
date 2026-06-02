import React from 'react';
import { GraduationCap, MapPin } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="education-section">
      <div className="section-container">
        <h2 className="section-title">Education</h2>
        <div className="education-content" style={{ backgroundColor: 'var(--bg-color-alt)', padding: '2rem', borderRadius: '8px', boxShadow: '0 10px 30px -15px rgba(2, 12, 27, 0.7)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <GraduationCap size={32} color="var(--accent)" />
            <h3 style={{ fontSize: '1.5rem', color: 'var(--text-primary)' }}>Bachelor’s Degree in Computer Science</h3>
          </div>
          <h4 style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Bahir Dar University</h4>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
            <MapPin size={18} />
            <span>Ethiopia</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
