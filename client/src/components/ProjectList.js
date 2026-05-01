import React from 'react';
import './ProjectList.css';

const ProjectList = ({ projects, onEdit, onDelete, isAdmin }) => {
  return (
    <div className="projects-grid">
      {projects.map((project) => (
        <div key={project._id} className="project-card">
          <div className="project-header">
            <h3>{project.name}</h3>
          </div>
          
          <p className="project-description">{project.description}</p>
          
          <div className="project-footer">
            <small className="project-id">ID: {project._id.substring(0, 8)}...</small>
            {isAdmin && (
              <div className="project-actions">
                <button
                  onClick={() => onEdit(project)}
                  className="btn btn-edit"
                  title="Edit project"
                >
                  ✏️ Edit
                </button>
                <button
                  onClick={() => onDelete(project._id)}
                  className="btn btn-delete"
                  title="Delete project"
                >
                  🗑️ Delete
                </button>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProjectList;
