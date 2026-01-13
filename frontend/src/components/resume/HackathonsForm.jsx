import React, { useState } from 'react';
import useResumeStore from '../../store/resumeStore';
import { FaPlus, FaTrash } from 'react-icons/fa';

const HackathonsForm = () => {
  const resume = useResumeStore((state) => state.resume);
  const addHackathon = useResumeStore((state) => state.addHackathon);
  const removeHackathon = useResumeStore((state) => state.removeHackathon);
  
  const [newHackathon, setNewHackathon] = useState({
    eventName: '',
    achievement: '',
    date: '',
    description: '',
  });

  const handleAddHackathon = () => {
    if (newHackathon.eventName.trim()) {
      addHackathon(newHackathon);
      setNewHackathon({ eventName: '', achievement: '', date: '', description: '' });
    }
  };

  const handleChange = (e, field) => {
    setNewHackathon({ ...newHackathon, [field]: e.target.value });
  };

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-900">💡 Tip: Hackathon participations showcase your initiative and technical skills.</p>
      </div>

      {/* Display added hackathons */}
      {resume.hackathons?.length > 0 && (
        <div className="space-y-4">
          <h3 className="font-semibold text-gray-800">Your Hackathons</h3>
          {resume.hackathons.map((hackathon, index) => (
            <div
              key={index}
              className="bg-gray-50 p-4 rounded-lg border border-gray-200 space-y-2"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <p className="font-medium text-gray-800">{hackathon.eventName}</p>
                  {hackathon.achievement && <p className="text-sm text-gray-600 font-medium">{hackathon.achievement}</p>}
                  {hackathon.date && <p className="text-sm text-gray-500">{hackathon.date}</p>}
                  {hackathon.description && <p className="text-sm text-gray-600 mt-2">{hackathon.description}</p>}
                </div>
                <button
                  onClick={() => removeHackathon(index)}
                  className="text-red-600 hover:text-red-800 ml-4"
                >
                  <FaTrash />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Input fields */}
      <div className="space-y-4">
        <h3 className="font-semibold text-gray-800">Add Hackathon / Competition</h3>
        
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Event Name</label>
          <input
            type="text"
            value={newHackathon.eventName}
            onChange={(e) => handleChange(e, 'eventName')}
            placeholder="e.g., HackMIT 2023"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Achievement / Award</label>
          <input
            type="text"
            value={newHackathon.achievement}
            onChange={(e) => handleChange(e, 'achievement')}
            placeholder="e.g., Winner, Runner-up, Best Innovation"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Date</label>
          <input
            type="month"
            value={newHackathon.date}
            onChange={(e) => handleChange(e, 'date')}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Description</label>
          <textarea
            value={newHackathon.description}
            onChange={(e) => handleChange(e, 'description')}
            placeholder="Describe your role and contribution..."
            rows="3"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          onClick={handleAddHackathon}
          className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2 font-medium"
        >
          <FaPlus /> Add Hackathon
        </button>
      </div>
    </div>
  );
};

export default HackathonsForm;
