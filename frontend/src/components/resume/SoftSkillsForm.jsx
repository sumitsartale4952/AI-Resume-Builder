import React, { useState } from 'react';
import useResumeStore from '../../store/resumeStore';
import { FaPlus, FaTrash } from 'react-icons/fa';

const SoftSkillsForm = () => {
  const resume = useResumeStore((state) => state.resume);
  const addSoftSkill = useResumeStore((state) => state.addSoftSkill);
  const removeSoftSkill = useResumeStore((state) => state.removeSoftSkill);
  
  const [newSkill, setNewSkill] = useState('');

  const commonSoftSkills = [
    'Communication',
    'Leadership',
    'Problem Solving',
    'Teamwork',
    'Time Management',
    'Critical Thinking',
    'Adaptability',
    'Creativity',
    'Attention to Detail',
    'Negotiation',
    'Public Speaking',
    'Emotional Intelligence',
    'Project Management',
    'Client Relationship',
    'Decision Making',
  ];

  const handleAddSkill = () => {
    if (newSkill.trim() && !resume.softSkills.includes(newSkill)) {
      addSoftSkill(newSkill);
      setNewSkill('');
    }
  };

  const handleAddPreset = (skill) => {
    if (!resume.softSkills.includes(skill)) {
      addSoftSkill(skill);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-900">💡 Tip: Soft skills are important for ATS and hiring managers. Include relevant interpersonal and professional skills.</p>
      </div>

      {/* Display added skills */}
      {resume.softSkills?.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-semibold text-gray-800">Your Soft Skills</h3>
          <div className="flex flex-wrap gap-2">
            {resume.softSkills.map((skill, index) => (
              <div
                key={index}
                className="bg-green-100 text-green-800 px-4 py-2 rounded-full flex items-center gap-2"
              >
                <span>{skill}</span>
                <button
                  onClick={() => removeSoftSkill(index)}
                  className="text-green-600 hover:text-green-800"
                >
                  <FaTrash size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Input field for adding custom skills */}
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-2">Add Custom Soft Skill</label>
        <div className="flex gap-2">
          <input
            type="text"
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                handleAddSkill();
              }
            }}
            placeholder="e.g., Mentoring, Conflict Resolution"
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleAddSkill}
            className="bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 flex items-center gap-2"
          >
            <FaPlus /> Add
          </button>
        </div>
      </div>

      {/* Preset skills */}
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-3">Or Select from Common Soft Skills</label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {commonSoftSkills.map((skill) => (
            <button
              key={skill}
              onClick={() => handleAddPreset(skill)}
              disabled={resume.softSkills.includes(skill)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                resume.softSkills.includes(skill)
                  ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                  : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
              }`}
            >
              {skill}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SoftSkillsForm;
