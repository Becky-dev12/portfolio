import React from 'react';

const About = () => {
  const skills = [
    "Python", "C++", "Java", "HTML", "CSS", "SQL", "Flutter"
  ];

  return (
    <section id="about" className="about-section">
      <div className="section-container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text" style={{ gridColumn: '1 / -1' }}>
            <p>
              “I’m Bereket Teferi, a Computer Science student at Bahir Dar University in Ethiopia and a Full Stack Web Developer. I enjoy building responsive websites and full stack web applications that solve real-world problems.”
            </p>
            <p style={{ marginTop: '1rem' }}>
              My project portfolio showcases a diverse range of applications, including an <strong>Agricultural Logistics Platform</strong> designed to optimize supply chains in Ethiopia, a comprehensive <strong>E-commerce App</strong>, and a <strong>Smart University Course Planner</strong> that helps students efficiently manage their academic schedules. Through these projects, I have developed strong skills in both front-end and back-end technologies.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
