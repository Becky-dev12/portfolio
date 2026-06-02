import React from 'react';

const Projects = () => {
  const projectData = [
    {
      id: 1,
      title: "Agricultural Logistics Platform for Ethiopia",
      description: "Connecting farmers and transport owners across Ethiopia. A platform designed to solve agricultural logistics problems using technology and ensure efficient supply chains.",
      tags: ["Full Stack", "Logistics", "React", "Node.js"]
    },
    {
      id: 2,
      title: "E-commerce App",
      description: "A comprehensive e-commerce application allowing users to browse products, manage their cart, and securely checkout online.",
      tags: ["React", "Express", "MongoDB"]
    },
    {
      id: 3,
      title: "Smart University Course Planner",
      description: "An intelligent platform designed to help university students effectively plan and manage their courses, prerequisites, and academic schedules.",
      tags: ["React", "Node.js", "Algorithms"]
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="section-container">
        <h2 className="section-title">My Projects</h2>
        <div className="projects-grid">
          {projectData.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag, index) => (
                    <span key={index} className="project-tag">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
