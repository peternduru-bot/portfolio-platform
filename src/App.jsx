import React, { useState } from 'react';
import ProjectCard from './ProjectCard';
import ProjectForm from './ProjectForm';
import './App.css';

function App() {
  // State for the list of projects
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: "Agency Branding",
      description: "A complete visual identity for a creative firm.",
      image: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=300"
    },
    {
      id: 2,
      title: "Responsive Web Platform",
      description: "Developing seamless user experiences across all devices.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300"
    }
  ]);

  // State for the search filter
  const [searchTerm, setSearchTerm] = useState("");

  // Function to add new project (Inverse Data Flow)
  const addProject = (newProject) => {
    const projectWithId = { ...newProject, id: Date.now() };
    setProjects([...projects, projectWithId]);
  };

  // Logic for search filtering
  const filteredProjects = projects.filter(project =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="portfolio-container">
      <header>
        <div className="header-content">
          <h1>Creative Agency Showcase</h1>
          <p className="developer-tag">Developed by: **Peter Jones**</p>
          <input 
            type="text" 
            placeholder="Search for projects..." 
            className="search-bar"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </header>

      <main>
        <ProjectForm onAddProject={addProject} />
        
       <section className="project-display">
  <h2>Project List</h2>
          <div className="project-grid">
            {filteredProjects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          {filteredProjects.length === 0 && <p>No projects found.</p>}
        </section>
      </main>

      <footer>
        <p>&copy; 2024 Peter Jones Portfolio Platform</p>
      </footer>
    </div>
  );
}

export default App;