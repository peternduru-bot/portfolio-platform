import React, { useState } from 'react';

function ProjectForm({ onAddProject }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Sending data to Parent (App.jsx)
    onAddProject({ title, description, image });
    // Reset form fields
    setTitle('');
    setDescription('');
    setImage('');
  };

  return (
    <div className="form-section">
      <h2>Add New Project</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          placeholder="Project Title" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          required 
        />
        <textarea 
          placeholder="Project Description" 
          value={description} 
          onChange={(e) => setDescription(e.target.value)} 
          required 
        />
        <input 
          type="text" 
          placeholder="Image URL (optional)" 
          value={image} 
          onChange={(e) => setImage(e.target.value)} 
        />
        <button type="submit">Submit Project</button>
      </form>
    </div>
  );
}

export default ProjectForm;