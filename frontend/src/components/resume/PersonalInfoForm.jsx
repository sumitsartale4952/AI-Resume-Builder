import React from 'react';
import useResumeStore from '../../store/resumeStore';
import { FaCamera } from 'react-icons/fa';

const PersonalInfoForm = () => {
  const resume = useResumeStore((state) => state.resume);
  const updatePersonalInfo = useResumeStore((state) => state.updatePersonalInfo);

  const handleChange = (e) => {
    const { name, value } = e.target;
    updatePersonalInfo({ [name]: value });
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updatePersonalInfo({ photo: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6">
      {/* Photo Upload */}
      <div className="flex justify-center">
        <div className="relative">
          <div className="w-32 h-32 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
            {resume.personalInfo.photo ? (
              <img
                src={resume.personalInfo.photo}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            ) : (
              <FaCamera className="text-4xl text-gray-400" />
            )}
          </div>
          <label className="absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full cursor-pointer hover:bg-blue-700">
            <FaCamera />
            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {/* Profile Name */}
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-2">Profile Name</label>
        <input
          type="text"
          name="profileName"
          value={resume.personalInfo.profileName}
          onChange={handleChange}
          placeholder="e.g., Full Stack Developer"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Full Name */}
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-2">Full Name *</label>
        <input
          type="text"
          name="fullName"
          value={resume.personalInfo.fullName}
          onChange={handleChange}
          placeholder="John Doe"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Professional Email */}
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-2">Professional Email ID *</label>
        <input
          type="email"
          name="email"
          value={resume.personalInfo.email}
          onChange={handleChange}
          placeholder="john@example.com"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Phone Number */}
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number *</label>
        <input
          type="tel"
          name="phone"
          value={resume.personalInfo.phone}
          onChange={handleChange}
          placeholder="+1 (555) 000-0000"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Location */}
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-2">City, State, Country *</label>
        <input
          type="text"
          name="location"
          value={resume.personalInfo.location}
          onChange={handleChange}
          placeholder="San Francisco, CA, USA"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* LinkedIn Profile URL */}
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-2">LinkedIn Profile URL</label>
        <input
          type="url"
          name="linkedinUrl"
          value={resume.personalInfo.linkedinUrl}
          onChange={handleChange}
          placeholder="https://linkedin.com/in/johndoe"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* GitHub / Portfolio URL */}
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-2">GitHub / Portfolio URL</label>
        <input
          type="url"
          name="githubUrl"
          value={resume.personalInfo.githubUrl}
          onChange={handleChange}
          placeholder="https://github.com/johndoe"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Target Job Role */}
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-2">Target Job Role</label>
        <input
          type="text"
          name="targetJobRole"
          value={resume.personalInfo.targetJobRole}
          onChange={handleChange}
          placeholder="e.g., Senior Full Stack Developer"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Career Objective / Summary */}
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-2">Career Objective / Summary</label>
        <textarea
          name="careerObjective"
          value={resume.personalInfo.careerObjective}
          onChange={handleChange}
          placeholder="Brief overview of your professional background, key achievements, and career objectives..."
          rows="5"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-900">💡 Tip: Add a career objective to highlight your key achievements and career goals. This helps with ATS optimization.</p>
      </div>
    </div>
  );
};

export default PersonalInfoForm;
