import React from 'react';
import { FaFileAlt, FaHome, FaDownload, FaGithub } from 'react-icons/fa';

const Navigation = ({ currentPage, setCurrentPage }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentPage('dashboard')}>
            <FaFileAlt className="text-blue-600 text-2xl" />
            <h1 className="text-2xl font-bold text-gray-800">ResumeMaster</h1>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => setCurrentPage('dashboard')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                currentPage === 'dashboard'
                  ? 'bg-blue-100 text-blue-600'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <FaHome /> Dashboard
            </button>
            
            <button
              onClick={() => setCurrentPage('builder')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                currentPage === 'builder'
                  ? 'bg-blue-100 text-blue-600'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <FaFileAlt /> Build Resume
            </button>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition">
              <FaDownload /> Export
            </button>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-gray-800">
              <FaGithub size={24} />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
