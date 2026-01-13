import React, { useState } from 'react';
import useResumeStore from './store/resumeStore';
import Navigation from './components/layout/Navigation';
import ResumeBuilder from './pages/ResumeBuilder';
import Dashboard from './pages/Dashboard';
import './styles/index.css';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
      <main className="pt-16">
        {currentPage === 'dashboard' && <Dashboard setCurrentPage={setCurrentPage} />}
        {currentPage === 'builder' && <ResumeBuilder />}
      </main>
    </div>
  );
}

export default App;
