import React, { useState } from 'react';
import useResumeStore from '../../store/resumeStore';
import { FaPlus, FaTrash } from 'react-icons/fa';

const PublicationsForm = () => {
  const resume = useResumeStore((state) => state.resume);
  const addPublication = useResumeStore((state) => state.addPublication);
  const removePublication = useResumeStore((state) => state.removePublication);
  
  const [newPublication, setNewPublication] = useState({
    title: '',
    publication: '',
    date: '',
    link: '',
    description: '',
  });

  const handleAddPublication = () => {
    if (newPublication.title.trim()) {
      addPublication(newPublication);
      setNewPublication({ title: '', publication: '', date: '', link: '', description: '' });
    }
  };

  const handleChange = (e, field) => {
    setNewPublication({ ...newPublication, [field]: e.target.value });
  };

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-900">💡 Tip: Publications showcase your expertise and thought leadership in your field.</p>
      </div>

      {/* Display added publications */}
      {resume.publications?.length > 0 && (
        <div className="space-y-4">
          <h3 className="font-semibold text-gray-800">Your Publications</h3>
          {resume.publications.map((pub, index) => (
            <div
              key={index}
              className="bg-gray-50 p-4 rounded-lg border border-gray-200 space-y-2"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <p className="font-medium text-gray-800">{pub.title}</p>
                  {pub.publication && <p className="text-sm text-gray-600">Published in: {pub.publication}</p>}
                  {pub.date && <p className="text-sm text-gray-500">{pub.date}</p>}
                  {pub.description && <p className="text-sm text-gray-600 mt-2">{pub.description}</p>}
                  {pub.link && (
                    <a
                      href={pub.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-blue-600 hover:text-blue-800 mt-2 inline-block"
                    >
                      View Publication →
                    </a>
                  )}
                </div>
                <button
                  onClick={() => removePublication(index)}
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
        <h3 className="font-semibold text-gray-800">Add Publication / Article</h3>
        
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Title</label>
          <input
            type="text"
            value={newPublication.title}
            onChange={(e) => handleChange(e, 'title')}
            placeholder="e.g., Advanced Machine Learning Techniques"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Publication / Medium</label>
          <input
            type="text"
            value={newPublication.publication}
            onChange={(e) => handleChange(e, 'publication')}
            placeholder="e.g., Journal of AI, Medium, Conference Proceedings"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Date</label>
          <input
            type="month"
            value={newPublication.date}
            onChange={(e) => handleChange(e, 'date')}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Link (Optional)</label>
          <input
            type="url"
            value={newPublication.link}
            onChange={(e) => handleChange(e, 'link')}
            placeholder="https://example.com/article"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Description (Optional)</label>
          <textarea
            value={newPublication.description}
            onChange={(e) => handleChange(e, 'description')}
            placeholder="Brief description of the publication..."
            rows="3"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          onClick={handleAddPublication}
          className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2 font-medium"
        >
          <FaPlus /> Add Publication
        </button>
      </div>
    </div>
  );
};

export default PublicationsForm;
