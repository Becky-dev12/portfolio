import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="section-container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="contact-desc">
          I'm currently open for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
        </p>
        <div className="contact-links">
          <a href="#" className="contact-card">
            <span className="contact-icon">📧</span>
            <span>Email Placeholder</span>
          </a>
          <a href="https://t.me/beki_996" target="_blank" rel="noopener noreferrer" className="contact-card">
            <span className="contact-icon">📱</span>
            <span>Telegram</span>
          </a>
          <a href="#" className="contact-card">
            <span className="contact-icon">💻</span>
            <span>GitHub Placeholder</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
