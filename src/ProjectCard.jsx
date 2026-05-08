import React from 'react';

function ProjectCard({ project }) {
  return (
    <div className="project-card">
      <img src={project.image || "https://via.placeholder.com/300x200"} alt={project.title} />
      <div className="project-info">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>
    </div>
  );
}

export default ProjectCard;