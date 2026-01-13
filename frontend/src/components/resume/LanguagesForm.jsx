import React, { useState } from 'react';
import useResumeStore from '../../store/resumeStore';
import { FaPlus, FaTrash } from 'react-icons/fa';

const LanguagesForm = () => {
  const resume = useResumeStore((state) => state.resume);
  const addLanguage = useResumeStore((state) => state.addLanguage);
  const removeLanguage = useResumeStore((state) => state.removeLanguage);
  
  const [newLanguage, setNewLanguage] = useState({ name: '', level: 'Fluent' });

  const proficiencyLevels = ['Beginner', 'Intermediate', 'Advanced', 'Fluent', 'Native'];

  const handleAddLanguage = () => {
    if (newLanguage.name.trim()) {
      addLanguage(newLanguage);
      setNewLanguage({ name: '', level: 'Fluent' });
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-900">💡 Tip: List all languages you know with your proficiency level. This is valuable for international positions.</p>
      </div>

      {/* Display added languages */}
      {resume.languages?.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-semibold text-gray-800">Your Languages</h3>
          <div className="space-y-2">
            {resume.languages.map((language, index) => (
              <div
                key={index}
                className="flex items-center justify-between bg-gray-50 p-4 rounded-lg border border-gray-200"
              >
                <div>
                  <p className="font-medium text-gray-800">{language.name}</p>
                  <p className="text-sm text-gray-600">{language.level}</p>
                </div>
                <button
                  onClick={() => removeLanguage(index)}
                  className="text-red-600 hover:text-red-800"
                >
                  <FaTrash size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Input fields for adding language */}
      <div className="space-y-4">
        <h3 className="font-semibold text-gray-800">Add Language</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Language Name</label>
            <input
              type="text"
              value={newLanguage.name}
              onChange={(e) => setNewLanguage({ ...newLanguage, name: e.target.value })}
              placeholder="e.g., English, Spanish, Mandarin"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Proficiency Level</label>
            <select
              value={newLanguage.level}
              onChange={(e) => setNewLanguage({ ...newLanguage, level: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {proficiencyLevels.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          </div>
        </div>
        <button
          onClick={handleAddLanguage}
          className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2 font-medium"
        >
          <FaPlus /> Add Language
        </button>
      </div>
    </div>
  );
};

export default LanguagesForm;
