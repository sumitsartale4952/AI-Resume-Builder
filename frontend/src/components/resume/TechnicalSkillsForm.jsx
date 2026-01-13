import React, { useState } from 'react';
import useResumeStore from '../../store/resumeStore';
import { FaPlus, FaTrash } from 'react-icons/fa';

const TechnicalSkillsForm = () => {
  const resume = useResumeStore((state) => state.resume);
  const updateTechnicalSkills = useResumeStore((state) => state.updateTechnicalSkills);
  
  const [newSkills, setNewSkills] = useState({
    programmingLanguages: '',
    frameworksLibraries: '',
    databases: '',
    toolsPlatforms: '',
    coreConcepts: '',
    cloudDevOps: '',
  });

  const skillCategories = [
    { key: 'programmingLanguages', label: 'Programming Languages', placeholder: 'e.g., Python, JavaScript, Java' },
    { key: 'frameworksLibraries', label: 'Frameworks & Libraries', placeholder: 'e.g., React, Django, Spring Boot' },
    { key: 'databases', label: 'Databases', placeholder: 'e.g., MongoDB, PostgreSQL, MySQL' },
    { key: 'toolsPlatforms', label: 'Tools & Platforms', placeholder: 'e.g., Docker, Kubernetes, Git' },
    { key: 'coreConcepts', label: 'Core CS Concepts', placeholder: 'e.g., Data Structures, Algorithms, OOP' },
    { key: 'cloudDevOps', label: 'Cloud / DevOps', placeholder: 'e.g., AWS, GCP, Azure' },
  ];

  const handleAddSkill = (category) => {
    if (newSkills[category].trim()) {
      const updatedSkills = {
        ...resume.technicalSkills,
        [category]: [...resume.technicalSkills[category], newSkills[category]],
      };
      updateTechnicalSkills(updatedSkills);
      setNewSkills({ ...newSkills, [category]: '' });
    }
  };

  const handleRemoveSkill = (category, index) => {
    const updatedSkills = {
      ...resume.technicalSkills,
      [category]: resume.technicalSkills[category].filter((_, i) => i !== index),
    };
    updateTechnicalSkills(updatedSkills);
  };

  const handleInputChange = (e, category) => {
    setNewSkills({ ...newSkills, [category]: e.target.value });
  };

  return (
    <div className="space-y-8">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-900">💡 Tip: Add technical skills organized by category for better ATS compatibility.</p>
      </div>

      {skillCategories.map((category) => (
        <div key={category.key} className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-800">{category.label}</h3>
          
          {/* Display added skills */}
          {resume.technicalSkills[category.key]?.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {resume.technicalSkills[category.key].map((skill, index) => (
                <div
                  key={index}
                  className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full flex items-center gap-2"
                >
                  <span>{skill}</span>
                  <button
                    onClick={() => handleRemoveSkill(category.key, index)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    <FaTrash size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Input field for adding skills */}
          <div className="flex gap-2">
            <input
              type="text"
              value={newSkills[category.key]}
              onChange={(e) => handleInputChange(e, category.key)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  handleAddSkill(category.key);
                }
              }}
              placeholder={category.placeholder}
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={() => handleAddSkill(category.key)}
              className="bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 flex items-center gap-2"
            >
              <FaPlus /> Add
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TechnicalSkillsForm;
