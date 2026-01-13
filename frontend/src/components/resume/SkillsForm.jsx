import React, { useState } from 'react';
import useResumeStore from '../../store/resumeStore';
import { FaPlus, FaTrash, FaTimes } from 'react-icons/fa';

const SkillsForm = () => {
  const resume = useResumeStore((state) => state.resume);
  const addSkill = useResumeStore((state) => state.addSkill);
  const removeSkill = useResumeStore((state) => state.removeSkill);

  const [skillInput, setSkillInput] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('technical');

  const categories = ['technical', 'soft', 'languages', 'tools'];
  const suggestedSkills = {
    technical: ['Python', 'JavaScript', 'React', 'Node.js', 'SQL', 'MongoDB', 'AWS', 'Docker'],
    soft: ['Leadership', 'Communication', 'Problem Solving', 'Teamwork', 'Time Management'],
    languages: ['English', 'Spanish', 'Mandarin', 'French', 'German'],
    tools: ['Figma', 'Jira', 'Git', 'VS Code', 'Postman', 'Excel'],
  };

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (skillInput.trim()) {
      addSkill({
        name: skillInput.trim(),
        category: selectedCategory,
        level: 'intermediate',
      });
      setSkillInput('');
    }
  };

  const handleAddSuggestedSkill = (skill) => {
    addSkill({
      name: skill,
      category: selectedCategory,
      level: 'intermediate',
    });
  };

  const groupedSkills = resume.skills.reduce((acc, skill, index) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push({ ...skill, index });
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      {/* Add Skill Form */}
      <div className="bg-gray-50 p-6 rounded-lg">
        <form onSubmit={handleAddSkill} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Skill Category</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Add Skill</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                placeholder="e.g., React, Leadership, Spanish"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 rounded-lg transition flex items-center gap-2"
              >
                <FaPlus /> Add
              </button>
            </div>
          </div>
        </form>

        {/* Suggested Skills */}
        <div className="mt-4">
          <p className="text-sm font-bold text-gray-700 mb-2">Suggested Skills:</p>
          <div className="flex flex-wrap gap-2">
            {suggestedSkills[selectedCategory].map((skill) => (
              !resume.skills.some((s) => s.name === skill) && (
                <button
                  key={skill}
                  onClick={() => handleAddSuggestedSkill(skill)}
                  className="bg-blue-100 hover:bg-blue-200 text-blue-700 px-3 py-1 rounded-full text-sm font-medium transition"
                >
                  + {skill}
                </button>
              )
            ))}
          </div>
        </div>
      </div>

      {/* Skills by Category */}
      {Object.entries(groupedSkills).length > 0 ? (
        <div className="space-y-4">
          {Object.entries(groupedSkills).map(([category, skills]) => (
            <div key={category}>
              <h4 className="text-sm font-bold text-gray-900 mb-2 uppercase">
                {category}
              </h4>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <div
                    key={skill.index}
                    className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-full flex items-center gap-2 hover:shadow-lg transition"
                  >
                    <span>{skill.name}</span>
                    <button
                      onClick={() => removeSkill(skill.index)}
                      className="hover:bg-blue-700 p-1 rounded-full transition"
                    >
                      <FaTimes />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
          <p className="text-blue-900">💡 Add skills to highlight your expertise. Start with a category above!</p>
        </div>
      )}
    </div>
  );
};

export default SkillsForm;
