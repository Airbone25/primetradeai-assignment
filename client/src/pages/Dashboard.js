import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { useAuth } from '../contexts/AuthContext';
import { projectApi } from '../api/projectApi';
import ProjectList from '../components/ProjectList';
import ProjectForm from '../components/ProjectForm';
import './Dashboard.css';

const Dashboard = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingProject, setEditingProject] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const { logout, user, isAdmin } = useAuth();

  // Fetch projects
  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const response = await projectApi.getAllProjects();
      if (Array.isArray(response.data)) {
        setProjects(response.data);
      } else {
        setProjects([]);
      }
    } catch (error) {
      const errorMsg = error.response?.data?.message || error.message || 'Failed to load projects';
      toast.error(errorMsg);
      console.error('Fetch projects error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProject = async (formData) => {
    try {
      const response = await projectApi.createProject(formData.name, formData.description);
      
      if (response.data.message === 'Project created') {
        toast.success('Project created successfully!');
        await fetchProjects();
        setShowForm(false);
      } else {
        toast.error(response.data.message || 'Failed to create project');
      }
    } catch (error) {
      const errorMsg = error.response?.data?.message || error.message || 'Failed to create project';
      toast.error(errorMsg);
      console.error('Create project error:', error);
    }
  };

  const handleUpdateProject = async (formData) => {
    try {
      const response = await projectApi.updateProject(
        editingProject._id,
        formData.name,
        formData.description
      );
      
      if (response.data.message === 'Project updated') {
        toast.success('Project updated successfully!');
        await fetchProjects();
        setEditingProject(null);
        setShowForm(false);
      } else {
        toast.error(response.data.message || 'Failed to update project');
      }
    } catch (error) {
      const errorMsg = error.response?.data?.message || error.message || 'Failed to update project';
      toast.error(errorMsg);
      console.error('Update project error:', error);
    }
  };

  const handleDeleteProject = async (id) => {
    if (!window.confirm('Are you sure you want to delete this project?')) {
      return;
    }

    try {
      const response = await projectApi.deleteProject(id);
      
      if (response.data.message === 'Project deleted') {
        toast.success('Project deleted successfully!');
        await fetchProjects();
      } else {
        toast.error(response.data.message || 'Failed to delete project');
      }
    } catch (error) {
      const errorMsg = error.response?.data?.message || error.message || 'Failed to delete project';
      toast.error(errorMsg);
      console.error('Delete project error:', error);
    }
  };

  const handleEdit = (project) => {
    setEditingProject(project);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingProject(null);
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Project Management</h1>
          <div className="user-info">
            <span>{user?.email}</span>
            {isAdmin && <span className="admin-badge">Admin</span>}
            <button onClick={logout} className="btn btn-logout">
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="dashboard-container">
          <div className="controls">
            <h2>Projects</h2>
            {isAdmin && (
              <button
                onClick={() => setShowForm(true)}
                className="btn btn-primary"
                disabled={showForm}
              >
                + New Project
              </button>
            )}
          </div>

          {showForm && (
            <ProjectForm
              project={editingProject}
              onSubmit={editingProject ? handleUpdateProject : handleCreateProject}
              onCancel={handleCloseForm}
            />
          )}

          {loading ? (
            <div className="loading-container">
              <p>Loading projects...</p>
            </div>
          ) : projects.length === 0 ? (
            <div className="empty-state">
              <p>No projects yet.</p>
              {isAdmin && <p>Click "New Project" to create one.</p>}
            </div>
          ) : (
            <ProjectList
              projects={projects}
              onEdit={handleEdit}
              onDelete={handleDeleteProject}
              isAdmin={isAdmin}
            />
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
