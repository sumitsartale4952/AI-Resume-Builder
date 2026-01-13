import React, { useState } from 'react';
import useResumeStore from '../../store/resumeStore';
import { FaPlus, FaTrash, FaEdit } from 'react-icons/fa';

const ProjectsForm = () => {
  const resume = useResumeStore((state) => state.resume);
  const addProject = useResumeStore((state) => state.addProject);
  const updateProject = useResumeStore((state) => state.updateProject);
  const removeProject = useResumeStore((state) => state.removeProject);

  const [editingIndex, setEditingIndex] = useState(null);
  const [formData, setFormData] = useState({
    projectTitle: '',
    technologiesUsed: '',
    keyResponsibilities: '',
    projectLink: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleAddOrUpdate = (e) => {
    e.preventDefault();
    if (editingIndex !== null) {
      updateProject(editingIndex, formData);
      setEditingIndex(null);
    } else {
      addProject(formData);
    }
    setFormData({
      projectTitle: '',
      technologiesUsed: '',
      keyResponsibilities: '',
      projectLink: '',
    });
  };

  const handleEdit = (index) => {
    setFormData(resume.projects[index]);
    setEditingIndex(index);
  };

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-900">💡 Tip: Highlight your most impressive projects with detailed descriptions of your role and impact.</p>
      </div>

      {/* Form */}
      <form onSubmit={handleAddOrUpdate} className="bg-gray-50 p-6 rounded-lg space-y-4">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Project Title *</label>
          <input
            type="text"
            name="projectTitle"
            value={formData.projectTitle}
            onChange={handleInputChange}
            placeholder="e.g., AI Resume Builder, E-commerce Platform"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Technologies Used</label>
          <input
            type="text"
            name="technologiesUsed"
            value={formData.technologiesUsed}
            onChange={handleInputChange}
            placeholder="e.g., React, Node.js, MongoDB, Docker"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Key Responsibilities & Features</label>
          <textarea
            name="keyResponsibilities"
            value={formData.keyResponsibilities}
            onChange={handleInputChange}
            placeholder="Describe your role, key features, and impact of the project..."
            rows="4"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Project Link (GitHub, Live Demo, etc.)</label>
          <input
            type="url"
            name="projectLink"
            value={formData.projectLink}
            onChange={handleInputChange}
            placeholder="https://github.com/yourname/project"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition flex items-center justify-center gap-2"
        >
          <FaPlus /> {editingIndex !== null ? 'Update Project' : 'Add Project'}
        </button>
      </form>

      {/* Projects List */}
      <div className="space-y-3">
        {resume.projects?.map((project, index) => (
          <div key={index} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h4 className="font-bold text-gray-900">{project.projectTitle}</h4>
                {project.technologiesUsed && (
                  <p className="text-sm text-gray-600 mt-1"><strong>Tech:</strong> {project.technologiesUsed}</p>
                )}
                {project.keyResponsibilities && (
                  <p className="text-sm text-gray-600 mt-2">{project.keyResponsibilities}</p>
                )}
                {project.projectLink && (
                  <a
                    href={project.projectLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue-600 hover:text-blue-800 mt-2 inline-block"
                  >
                    View Project →
                  </a>
                )}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(index)}
                  className="text-blue-600 hover:text-blue-800 p-2"
                >
                  <FaEdit />
                </button>
                <button
                  onClick={() => removeProject(index)}
                  className="text-red-600 hover:text-red-800 p-2"
                >
                  <FaTrash />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectsForm;
