import React from 'react';
import useResumeStore from '../../store/resumeStore';
import { FaPhone, FaEnvelope, FaMapMarker, FaDownload } from 'react-icons/fa';

const ResumePreview = () => {
  const resume = useResumeStore((state) => state.resume);

  const handleDownload = () => {
    // TODO: Implement PDF download functionality
    alert('Download feature coming soon!');
  };

  return (
    <div className="bg-white text-gray-900 font-serif text-xs">
      {/* Header Section */}
      <div className="border-b-2 border-blue-600 pb-3 mb-3">
        <h1 className="text-xl font-bold text-center mb-1">
          {resume.personalInfo.fullName || 'Your Name'}
        </h1>
        
        <div className="flex justify-center gap-3 text-xs flex-wrap">
          {resume.personalInfo.email && (
            <div className="flex items-center gap-1">
              <FaEnvelope className="w-2.5 h-2.5" />
              <span>{resume.personalInfo.email}</span>
            </div>
          )}
          {resume.personalInfo.phone && (
            <div className="flex items-center gap-1">
              <FaPhone className="w-2.5 h-2.5" />
              <span>{resume.personalInfo.phone}</span>
            </div>
          )}
          {resume.personalInfo.location && (
            <div className="flex items-center gap-1">
              <FaMapMarker className="w-2.5 h-2.5" />
              <span>{resume.personalInfo.location}</span>
            </div>
          )}
        </div>
      </div>

      {/* Professional Summary */}
      {resume.personalInfo.professionalSummary && (
        <div className="mb-3">
          <h2 className="text-xs font-bold text-blue-600 mb-1 uppercase">Professional Summary</h2>
          <p className="text-xs text-gray-700 leading-tight">
            {resume.personalInfo.professionalSummary}
          </p>
        </div>
      )}

      {/* Experience Section */}
      {resume.experience.length > 0 && (
        <div className="mb-3">
          <h2 className="text-xs font-bold text-blue-600 mb-1 uppercase">Experience</h2>
          <div className="space-y-2">
            {resume.experience.map((exp, index) => (
              <div key={index} className="border-l-2 border-blue-300 pl-2">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-bold text-xs">{exp.jobTitle}</p>
                    <p className="text-xs text-gray-600">{exp.company}</p>
                  </div>
                  <p className="text-xs text-gray-500">
                    {exp.startDate} - {exp.endDate || 'Present'}
                  </p>
                </div>
                {exp.description && (
                  <p className="text-xs text-gray-700 mt-1 leading-tight">
                    {exp.description.substring(0, 100)}...
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education Section */}
      {resume.education.length > 0 && (
        <div className="mb-3">
          <h2 className="text-xs font-bold text-blue-600 mb-1 uppercase">Education</h2>
          <div className="space-y-2">
            {resume.education.map((edu, index) => (
              <div key={index} className="border-l-2 border-blue-300 pl-2">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-bold text-xs">
                      {edu.degree} in {edu.field}
                    </p>
                    <p className="text-xs text-gray-600">{edu.school}</p>
                  </div>
                  <p className="text-xs text-gray-500">
                    {edu.startDate} - {edu.endDate}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills Section */}
      {resume.skills.length > 0 && (
        <div className="mb-3">
          <h2 className="text-xs font-bold text-blue-600 mb-1 uppercase">Skills</h2>
          <div className="space-y-1">
            {Object.entries(
              resume.skills.reduce((acc, skill) => {
                if (!acc[skill.category]) acc[skill.category] = [];
                acc[skill.category].push(skill.name);
                return acc;
              }, {})
            ).map(([category, skills]) => (
              <div key={category}>
                <p className="text-xs font-bold text-gray-900 capitalize">
                  {category}:
                  <span className="font-normal ml-1">
                    {skills.join(', ')}
                  </span>
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Download Button */}
      <button
        onClick={handleDownload}
        className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded flex items-center justify-center gap-2 transition text-xs"
      >
        <FaDownload /> Download PDF
      </button>
    </div>
  );
};

export default ResumePreview;
