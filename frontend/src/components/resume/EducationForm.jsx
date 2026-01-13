import React, { useState } from 'react';
import { FaPlus, FaTrash, FaEdit } from 'react-icons/fa';
import useResumeStore from '../../store/resumeStore';

export default function EducationForm() {
  const { resume, addEducation, updateEducation, removeEducation } = useResumeStore();
  const [formData, setFormData] = useState({
    degree: '',
    specialization: '',
    university: '',
    location: '',
    graduationDate: '',
    cgpaPercentage: '',
  });
  const [editingIndex, setEditingIndex] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.degree || !formData.university || !formData.location) {
      alert('Please fill in all required fields');
      return;
    }

    if (editingIndex !== null) {
      updateEducation(editingIndex, formData);
      setEditingIndex(null);
    } else {
      addEducation(formData);
    }

    setFormData({
      degree: '',
      specialization: '',
      university: '',
      location: '',
      graduationDate: '',
      cgpaPercentage: '',
    });
  };

  const handleEdit = (index) => {
    setFormData(resume.education[index]);
    setEditingIndex(index);
  };

  const handleCancel = () => {
    setFormData({
      degree: '',
      specialization: '',
      university: '',
      location: '',
      graduationDate: '',
      cgpaPercentage: '',
    });
    setEditingIndex(null);
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-bold mb-4">
          {editingIndex !== null ? 'Edit Education' : 'Add Education'}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            name="degree"
            placeholder="Degree *"
            value={formData.degree}
            onChange={handleInputChange}
            className="border rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <input
            type="text"
            name="specialization"
            placeholder="Specialization"
            value={formData.specialization}
            onChange={handleInputChange}
            className="border rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="text"
            name="university"
            placeholder="University *"
            value={formData.university}
            onChange={handleInputChange}
            className="border rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <input
            type="text"
            name="location"
            placeholder="Location *"
            value={formData.location}
            onChange={handleInputChange}
            className="border rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <input
            type="month"
            name="graduationDate"
            value={formData.graduationDate}
            onChange={handleInputChange}
            className="border rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="text"
            name="cgpaPercentage"
            placeholder="CGPA / Percentage"
            value={formData.cgpaPercentage}
            onChange={handleInputChange}
            className="border rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex gap-2 mt-4">
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition flex items-center justify-center gap-2"
          >
            <FaPlus /> {editingIndex !== null ? 'Update Education' : 'Add Education'}
          </button>
          {editingIndex !== null && (
            <button
              type="button"
              onClick={handleCancel}
              className="w-full bg-gray-400 hover:bg-gray-500 text-white font-bold py-3 rounded-lg transition"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="space-y-2">
        {resume.education.map((edu, index) => (
          <div
            key={index}
            className="bg-white p-4 rounded-lg shadow-md flex items-start justify-between"
          >
            <div>
              <h4 className="font-bold text-lg">
                {edu.degree}
                {edu.specialization && ` in ${edu.specialization}`}
              </h4>
              <p className="text-gray-600">{edu.university}</p>
              <p className="text-sm text-gray-500">{edu.location}</p>
              {edu.graduationDate && (
                <p className="text-sm text-gray-500">Graduation: {edu.graduationDate}</p>
              )}
              {edu.cgpaPercentage && (
                <p className="text-sm text-gray-500">CGPA: {edu.cgpaPercentage}</p>
              )}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(index)}
                className="text-blue-600 hover:text-blue-800 transition"
              >
                <FaEdit size={18} />
              </button>
              <button
                onClick={() => removeEducation(index)}
                className="text-red-600 hover:text-red-800 transition"
              >
                <FaTrash size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
