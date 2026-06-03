import React from 'react';

import profilePic from '../assets/hero.png'; // Please replace hero.png with the image you uploaded!

const Hero = () => {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-container" style={{ display: 'flex', alignItems: 'center', gap: '3rem', flexWrap: 'wrap' }}>
        <div className="hero-image-container animate-fade-in" style={{ flex: '1', display: 'flex', justifyContent: 'flex-start', minWidth: '300px', marginLeft: '-2rem' }}>
          <div 
            className="floating-img"
            style={{ 
              width: '100%', 
              maxWidth: '320px', 
              aspectRatio: '1 / 1', 
              borderRadius: '50%', 
              boxShadow: '0 20px 40px rgba(0,0,0,0.3)', 
              border: '4px solid var(--accent)',
              overflow: 'hidden',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: 'var(--bg-color-alt)'
            }}
          >
            <img 
              src={profilePic} 
              alt="Bereket Teferi" 
              style={{ 
                width: '100%', 
                height: '100%', 
                objectFit: 'cover',
                transform: 'scale(1.1)' 
              }} 
            />
          </div>
        </div>
        <div className="hero-content" style={{ flex: '1', minWidth: '300px' }}>
          <h1 className="hero-name animate-slide-up" style={{ fontSize: 'clamp(40px, 8vw, 60px)' }}>Hello, I'm Bereket Teferi</h1>
          <h2 className="hero-title animate-slide-up-delay-1" style={{ fontSize: 'clamp(20px, 4vw, 30px)' }}>Computer Science Student at Bahir Dar University | Full Stack Web Developer</h2>

          <div className="hero-cta animate-slide-up-delay-2">
            <a href="#projects" className="btn btn-primary btn-circle btn-animated"><span className="icon">🚀</span>View Projects</a>
            <a href={`${import.meta.env.BASE_URL}CV.jpg`} download="Bereket_Teferi_CV.jpg" className="btn btn-secondary btn-circle btn-animated"><span className="icon">📄</span>Download CV</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
