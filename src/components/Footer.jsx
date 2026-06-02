import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>&copy; {new Date().getFullYear()} Bereket Teferi. All rights reserved.</p>
        <p className="footer-subtext">Built with React & Vanilla CSS.</p>
      </div>
    </footer>
  );
};

export default Footer;
