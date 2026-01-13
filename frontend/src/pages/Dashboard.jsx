import React, { useState } from 'react';
import { FaPlus, FaEdit, FaTrash, FaDownload, FaFile, FaSpinner } from 'react-icons/fa';

const Dashboard = ({ setCurrentPage }) => {
  const [resumes, setResumes] = useState([
    {
      id: 1,
      title: 'Software Engineer Resume',
      updatedAt: '2024-01-10',
      status: 'completed',
    },
    {
      id: 2,
      title: 'Product Manager Resume',
      updatedAt: '2024-01-08',
      status: 'draft',
    },
  ]);

  const handleNewResume = () => {
    setCurrentPage('builder');
  };

  const handleDelete = (id) => {
    setResumes(resumes.filter(r => r.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Welcome to ResumeMaster</h1>
          <p className="text-xl text-gray-600">Create professional resumes powered by AI in minutes</p>
        </div>

        {/* Hero Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-bold mb-2 text-gray-900">Fast & Easy</h3>
            <p className="text-gray-600">Build a professional resume in just a few minutes with our intuitive builder</p>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition">
            <div className="text-4xl mb-4">🤖</div>
            <h3 className="text-xl font-bold mb-2 text-gray-900">AI Powered</h3>
            <p className="text-gray-600">Get intelligent suggestions and optimizations powered by advanced AI</p>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition">
            <div className="text-4xl mb-4">📄</div>
            <h3 className="text-xl font-bold mb-2 text-gray-900">Multiple Formats</h3>
            <p className="text-gray-600">Export your resume as PDF, DOCX, or any format you need</p>
          </div>
        </div>

        {/* Create New Button */}
        <div className="mb-12">
          <button
            onClick={handleNewResume}
            className="flex items-center gap-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-xl font-bold text-lg transition shadow-lg"
          >
            <FaPlus /> Create New Resume
          </button>
        </div>

        {/* My Resumes Section */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">My Resumes</h2>
          
          {resumes.length === 0 ? (
            <div className="bg-white rounded-xl shadow p-12 text-center">
              <FaFile className="text-5xl text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 text-lg mb-4">No resumes yet. Create your first one!</p>
              <button
                onClick={handleNewResume}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-bold transition"
              >
                Start Building
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {resumes.map((resume) => (
                <div key={resume.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition">
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{resume.title}</h3>
                    <p className="text-sm text-gray-500 mb-4">Updated {resume.updatedAt}</p>
                    
                    <div className="flex items-center gap-2 mb-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                        resume.status === 'completed'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {resume.status}
                      </span>
                    </div>

                    <div className="flex gap-2">
                      <button className="flex-1 flex items-center justify-center gap-2 bg-blue-100 hover:bg-blue-200 text-blue-600 py-2 rounded-lg font-bold transition">
                        <FaEdit /> Edit
                      </button>
                      <button className="flex-1 flex items-center justify-center gap-2 bg-green-100 hover:bg-green-200 text-green-600 py-2 rounded-lg font-bold transition">
                        <FaDownload /> Download
                      </button>
                      <button
                        onClick={() => handleDelete(resume.id)}
                        className="flex-1 flex items-center justify-center gap-2 bg-red-100 hover:bg-red-200 text-red-600 py-2 rounded-lg font-bold transition"
                      >
                        <FaTrash /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Features Section */}
        <div className="mt-16 bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-500 text-white">
                  ✓
                </div>
              </div>
              <div>
                <h3 className="font-bold text-gray-900">ATS Optimized</h3>
                <p className="text-gray-600">Ensure your resume passes Applicant Tracking Systems</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-500 text-white">
                  ✓
                </div>
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Live Preview</h3>
                <p className="text-gray-600">See your resume update in real-time as you type</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-500 text-white">
                  ✓
                </div>
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Job Description Matching</h3>
                <p className="text-gray-600">Optimize your resume for specific job postings</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-500 text-white">
                  ✓
                </div>
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Multiple Templates</h3>
                <p className="text-gray-600">Choose from professionally designed templates</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
