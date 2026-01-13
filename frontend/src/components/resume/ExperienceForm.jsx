import React, { useState } from 'react';
import useResumeStore from '../../store/resumeStore';
import { FaPlus, FaTrash, FaEdit } from 'react-icons/fa';

const ExperienceForm = () => {
  const resume = useResumeStore((state) => state.resume);
  const addExperience = useResumeStore((state) => state.addExperience);
  const updateExperience = useResumeStore((state) => state.updateExperience);
  const removeExperience = useResumeStore((state) => state.removeExperience);

  const [editingIndex, setEditingIndex] = useState(null);
  const [formData, setFormData] = useState({
    roleTitle: '',
    company: '',
    location: '',
    startDate: '',
    endDate: '',
    currentlyWorking: false,
    keyResponsibilities: '',
    technologiesUsed: '',
  });

  const handleInputChange = (e) => {
    const { name, value, checked } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'currentlyWorking' ? checked : value,
    });
  };

  const handleAddOrUpdate = (e) => {
    e.preventDefault();
    if (editingIndex !== null) {
      updateExperience(editingIndex, formData);
      setEditingIndex(null);
    } else {
      addExperience(formData);
    }
    setFormData({
      roleTitle: '',
      company: '',
      location: '',
      startDate: '',
      endDate: '',
      currentlyWorking: false,
      keyResponsibilities: '',
      technologiesUsed: '',
    });
  };

  const handleEdit = (index) => {
    setFormData(resume.experience[index]);
    setEditingIndex(index);
  };

  return (
    <div className="space-y-6">
      {/* Form */}
      <form onSubmit={handleAddOrUpdate} className="bg-gray-50 p-6 rounded-lg space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Role Title *</label>
            <input
              type="text"
              name="roleTitle"
              value={formData.roleTitle}
              onChange={handleInputChange}
              placeholder="Software Engineer"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Company / Organization Name *</label>
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleInputChange}
              placeholder="Tech Company Inc."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Location</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleInputChange}
            placeholder="San Francisco, CA"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Start Date *</label>
            <input
              type="month"
              name="startDate"
              value={formData.startDate}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">End Date</label>
            <input
              type="month"
              name="endDate"
              value={formData.endDate}
              onChange={handleInputChange}
              disabled={formData.currentlyWorking}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-200"
            />
          </div>
        </div>

        <div className="flex items-center">
          <input
            type="checkbox"
            name="currentlyWorking"
            id="currentlyWorking"
            checked={formData.currentlyWorking}
            onChange={handleInputChange}
            className="w-5 h-5 text-blue-600 rounded focus:ring-2"
          />
          <label htmlFor="currentlyWorking" className="ml-2 text-sm font-medium text-gray-700">
            I currently work here
          </label>
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Key Responsibilities</label>
          <textarea
            name="keyResponsibilities"
            value={formData.keyResponsibilities}
            onChange={handleInputChange}
            placeholder="Describe your key responsibilities and achievements..."
            rows="4"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Technologies Used</label>
          <input
            type="text"
            name="technologiesUsed"
            value={formData.technologiesUsed}
            onChange={handleInputChange}
            placeholder="e.g., Python, Django, PostgreSQL, Docker"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition flex items-center justify-center gap-2"
        >
          <FaPlus /> {editingIndex !== null ? 'Update Experience' : 'Add Experience'}
        </button>
      </form>

      {/* Experience List */}
      <div className="space-y-3">
        {resume.experience.map((exp, index) => (
          <div key={index} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h4 className="font-bold text-gray-900">{exp.roleTitle}</h4>
                <p className="text-sm text-gray-600">{exp.company} • {exp.location}</p>
                <p className="text-xs text-gray-500">
                  {exp.startDate} {exp.endDate ? `- ${exp.endDate}` : '- Present'}
                </p>
                {exp.technologiesUsed && (
                  <p className="text-xs text-gray-600 mt-2"><strong>Tech:</strong> {exp.technologiesUsed}</p>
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
                  onClick={() => removeExperience(index)}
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

export default ExperienceForm;
