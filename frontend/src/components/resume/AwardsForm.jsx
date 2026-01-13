import React, { useState } from 'react';
import useResumeStore from '../../store/resumeStore';
import { FaPlus, FaTrash } from 'react-icons/fa';

const AwardsForm = () => {
  const resume = useResumeStore((state) => state.resume);
  const addAward = useResumeStore((state) => state.addAward);
  const removeAward = useResumeStore((state) => state.removeAward);
  
  const [newAward, setNewAward] = useState({
    awardName: '',
    issuedBy: '',
    date: '',
    description: '',
  });

  const handleAddAward = () => {
    if (newAward.awardName.trim()) {
      addAward(newAward);
      setNewAward({ awardName: '', issuedBy: '', date: '', description: '' });
    }
  };

  const handleChange = (e, field) => {
    setNewAward({ ...newAward, [field]: e.target.value });
  };

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-900">💡 Tip: Awards and recognitions highlight your achievements and industry recognition.</p>
      </div>

      {/* Display added awards */}
      {resume.awards?.length > 0 && (
        <div className="space-y-4">
          <h3 className="font-semibold text-gray-800">Your Awards</h3>
          {resume.awards.map((award, index) => (
            <div
              key={index}
              className="bg-gray-50 p-4 rounded-lg border border-gray-200 space-y-2"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <p className="font-medium text-gray-800">{award.awardName}</p>
                  {award.issuedBy && <p className="text-sm text-gray-600">Issued by: {award.issuedBy}</p>}
                  {award.date && <p className="text-sm text-gray-500">{award.date}</p>}
                  {award.description && <p className="text-sm text-gray-600 mt-2">{award.description}</p>}
                </div>
                <button
                  onClick={() => removeAward(index)}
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
        <h3 className="font-semibold text-gray-800">Add Award / Achievement</h3>
        
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Award Name</label>
          <input
            type="text"
            value={newAward.awardName}
            onChange={(e) => handleChange(e, 'awardName')}
            placeholder="e.g., Employee of the Month, Best Performer"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Issued By / Organization</label>
          <input
            type="text"
            value={newAward.issuedBy}
            onChange={(e) => handleChange(e, 'issuedBy')}
            placeholder="e.g., Company Name, Industry Association"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Date</label>
          <input
            type="month"
            value={newAward.date}
            onChange={(e) => handleChange(e, 'date')}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Description (Optional)</label>
          <textarea
            value={newAward.description}
            onChange={(e) => handleChange(e, 'description')}
            placeholder="Briefly describe the award or achievement..."
            rows="3"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          onClick={handleAddAward}
          className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2 font-medium"
        >
          <FaPlus /> Add Award
        </button>
      </div>
    </div>
  );
};

export default AwardsForm;
