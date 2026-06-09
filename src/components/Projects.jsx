import React from 'react';

const Projects = () => {
  const projectData = [
    {
      id: 1,
      title: "Inventory Management System",
      description: "A full-featured inventory management system that helps businesses track stock levels, manage products, monitor supply and demand, and streamline warehouse operations — all from a clean, intuitive dashboard.",
      url: "https://inventory-management-iota-indol.vercel.app/",
      tags: ["Full Stack", "React", "Node.js", "MongoDB"]
    },
    {
      id: 2,
      title: "E-commerce App",
      description: "A comprehensive e-commerce application allowing users to browse products, manage their cart, and securely checkout online.",
      url: "https://e-commerce-app-ten-tan.vercel.app/",
      tags: ["React", "Express", "MongoDB"]
    },
    {
      id: 3,
      title: "Smart University Course Planner",
      description: "An intelligent platform designed to help university students effectively plan and manage their courses, prerequisites, and academic schedules.",
      url: "https://e-learning-azure-two.vercel.app/",
      tags: ["React", "Node.js", "Algorithms"]
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="section-container">
        <h2 className="section-title">My Projects</h2>
        <div className="projects-grid">
          {projectData.map((project) => (
            project.url ? (
              <button
                key={project.id}
                className="project-card project-card--button"
                type="button"
                onClick={() => window.open(project.url, '_blank', 'noopener')}
                aria-label={`Open ${project.title}`}
              >
                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag, index) => (
                      <span key={index} className="project-tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </button>
            ) : (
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
            )
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
