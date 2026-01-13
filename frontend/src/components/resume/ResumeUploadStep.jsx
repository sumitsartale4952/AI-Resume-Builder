import React, { useState } from 'react';
import { FaUpload, FaFile, FaSpinner, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';
import useResumeStore from '../../store/resumeStore';

export default function ResumeUploadStep({ onSkip, onComplete }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [extractionInfo, setExtractionInfo] = useState(null);
  
  const updatePersonalInfo = useResumeStore((state) => state.updatePersonalInfo);
  const addExperience = useResumeStore((state) => state.addExperience);
  const addEducation = useResumeStore((state) => state.addEducation);
  const updateTechnicalSkills = useResumeStore((state) => state.updateTechnicalSkills);
  const addProject = useResumeStore((state) => state.addProject);
  const addCertification = useResumeStore((state) => state.addCertification);
  const addSoftSkill = useResumeStore((state) => state.addSoftSkill);
  const addLanguage = useResumeStore((state) => state.addLanguage);
  const updateAdditionalInfo = useResumeStore((state) => state.updateAdditionalInfo);

  const handleFileSelect = (e) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      const maxSize = 10 * 1024 * 1024; // 10MB
      
      if (!validTypes.includes(selectedFile.type)) {
        setError('Please upload a PDF or Word document (.pdf, .doc, .docx)');
        setFile(null);
        return;
      }
      
      if (selectedFile.size > maxSize) {
        setError('File size exceeds 10MB limit');
        setFile(null);
        return;
      }
      
      setFile(selectedFile);
      setError('');
      setSuccess(false);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setError('Please select a file to upload');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      const formData = new FormData();
      formData.append('file', file);
      
      // Get user ID if available from localStorage
      const userId = localStorage.getItem('userId') || undefined;
      if (userId) {
        formData.append('user_id', userId);
      }

      const response = await fetch('http://localhost:8000/api/resume/parse', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Failed to parse resume');
      }

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.message || 'Resume parsing failed');
      }

      // Store resume ID
      if (data.resumeId) {
        localStorage.setItem('currentResumeId', data.resumeId);
      }

      // Show extraction information
      setExtractionInfo({
        confidence: data.extractionConfidence,
        processingTime: data.processingTime,
        resumeId: data.resumeId,
        fileName: file.name,
        personalInfo: data.personalInfo,
        experience: data.experience,
        education: data.education,
        technicalSkills: data.technicalSkills,
        projects: data.projects,
        certifications: data.certifications,
        softSkills: data.softSkills,
        languages: data.languages
      });

      // Log response for debugging
      console.log('✅ Resume parsed successfully:', data);

      // Auto-fill the form with extracted data
      if (data.personalInfo && Object.keys(data.personalInfo).length > 0) {
        console.log('📝 Updating personal info:', data.personalInfo);
        updatePersonalInfo(data.personalInfo);
      }

      if (data.experience && Array.isArray(data.experience) && data.experience.length > 0) {
        console.log(`📌 Found ${data.experience.length} experience entries`);
        data.experience.forEach((exp) => {
          console.log('  - Adding experience:', exp.roleTitle || 'Untitled', 'at', exp.company || 'Unknown');
          addExperience(exp);
        });
      }

      if (data.education && Array.isArray(data.education) && data.education.length > 0) {
        console.log(`🎓 Found ${data.education.length} education entries`);
        data.education.forEach((edu) => {
          console.log('  - Adding education:', edu.degree, 'in', edu.specialization || 'General');
          addEducation(edu);
        });
      }

      if (data.technicalSkills && Object.keys(data.technicalSkills).length > 0) {
        const totalSkills = Object.values(data.technicalSkills).flat().length;
        console.log(`💻 Found ${totalSkills} technical skills`);
        updateTechnicalSkills(data.technicalSkills);
      }

      if (data.projects && Array.isArray(data.projects)) {
        console.log(`🚀 Found ${data.projects.length} projects`);
        data.projects.forEach((proj) => {
          addProject(proj);
        });
      }

      if (data.certifications && Array.isArray(data.certifications)) {
        console.log(`📜 Found ${data.certifications.length} certifications`);
        data.certifications.forEach((cert) => {
          addCertification(cert);
        });
      }

      if (data.softSkills && Array.isArray(data.softSkills)) {
        console.log(`⭐ Found ${data.softSkills.length} soft skills`);
        data.softSkills.forEach((skill) => {
          addSoftSkill(skill);
        });
      }

      if (data.languages && Array.isArray(data.languages)) {
        console.log(`🗣️ Found ${data.languages.length} languages`);
        data.languages.forEach((lang) => {
          addLanguage(lang);
        });
      }

      if (data.additionalInfo) {
        console.log('📋 Adding additional info');
        updateAdditionalInfo(data.additionalInfo);
      }

      setSuccess(true);
      
      // Auto-complete after 2 seconds to let user see success
      setTimeout(() => {
        onComplete?.();
      }, 2000);

    } catch (err) {
      console.error('Upload error:', err);
      setError(err.message || 'Error uploading resume. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Info Banner */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-lg font-bold text-blue-900 mb-2">Upload Your Existing Resume (Optional)</h3>
        <p className="text-blue-800">
          Upload your current resume to auto-fill the form. We'll extract your personal info, experience, education, and skills.
        </p>
      </div>

      {/* Upload Area */}
      <div 
        className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-blue-500 transition cursor-pointer bg-gray-50"
        onClick={() => document.getElementById('file-input').click()}
      >
        <FaUpload className="text-4xl text-gray-400 mx-auto mb-4" />
        <p className="text-lg font-semibold text-gray-700 mb-2">
          {file ? file.name : 'Click to upload or drag and drop'}
        </p>
        <p className="text-sm text-gray-500">PDF, DOC, or DOCX (Max 10MB)</p>
        <input
          id="file-input"
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex gap-3">
          <FaExclamationCircle className="text-red-600 flex-shrink-0 mt-0.5" />
          <p className="text-red-800">{error}</p>
        </div>
      )}

      {/* File Selected */}
      {file && (
        <div className="flex items-center gap-3 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <FaFile className="text-blue-600" />
          <div className="flex-1">
            <p className="font-semibold text-blue-900">{file.name}</p>
            <p className="text-sm text-blue-700">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
          </div>
        </div>
      )}

      {/* Success Message */}
      {success && extractionInfo && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-6 space-y-4">
          <div className="flex items-center gap-2">
            <FaCheckCircle className="text-green-600 text-lg" />
            <p className="font-bold text-green-900">✅ Resume Successfully Parsed!</p>
          </div>
          
          {/* Metrics */}
          <div className="text-sm text-green-800 space-y-1 ml-6 pb-4 border-b border-green-200">
            <p>📄 <strong>File:</strong> {extractionInfo.fileName}</p>
            <p>⏱️ <strong>Processing Time:</strong> {extractionInfo.processingTime}s</p>
            <p>🎯 <strong>Confidence Score:</strong> {Math.round(extractionInfo.confidence * 100)}%</p>
            <p>💾 <strong>Resume ID:</strong> <code className="bg-green-100 px-2 py-1 rounded text-xs">{extractionInfo.resumeId}</code></p>
          </div>

          {/* What was extracted */}
          <div className="text-sm text-green-800 ml-6">
            <p className="font-semibold mb-2">📊 Extracted Data:</p>
            <ul className="space-y-1 text-xs">
              {extractionInfo.personalInfo && <li>✓ Personal Information</li>}
              {extractionInfo.experience && extractionInfo.experience.length > 0 && <li>✓ Experience ({extractionInfo.experience.length} entries)</li>}
              {extractionInfo.education && extractionInfo.education.length > 0 && <li>✓ Education ({extractionInfo.education.length} entries)</li>}
              {extractionInfo.technicalSkills && <li>✓ Technical Skills</li>}
              {extractionInfo.projects && extractionInfo.projects.length > 0 && <li>✓ Projects ({extractionInfo.projects.length})</li>}
              {extractionInfo.certifications && extractionInfo.certifications.length > 0 && <li>✓ Certifications ({extractionInfo.certifications.length})</li>}
              {extractionInfo.softSkills && extractionInfo.softSkills.length > 0 && <li>✓ Soft Skills ({extractionInfo.softSkills.length})</li>}
              {extractionInfo.languages && extractionInfo.languages.length > 0 && <li>✓ Languages ({extractionInfo.languages.length})</li>}
            </ul>
          </div>
          
          <p className="text-xs text-green-700 italic ml-6">The form will auto-fill with your extracted information on the next step.</p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-4">
        <button
          onClick={handleUpload}
          disabled={!file || loading || success}
          className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-bold transition ${
            file && !loading && !success
              ? 'bg-blue-600 text-white hover:bg-blue-700'
              : 'bg-gray-300 text-gray-600 cursor-not-allowed'
          }`}
        >
          {loading ? (
            <>
              <FaSpinner className="animate-spin" /> Parsing Resume...
            </>
          ) : success ? (
            <>
              <FaCheckCircle /> Parsed Successfully
            </>
          ) : (
            <>
              <FaUpload /> Upload & Parse
            </>
          )}
        </button>

        <button
          onClick={onSkip}
          disabled={loading}
          className="flex-1 px-6 py-3 rounded-lg font-bold bg-gray-200 text-gray-700 hover:bg-gray-300 transition disabled:opacity-50"
        >
          Skip & Build from Scratch
        </button>
      </div>

      {/* Privacy Notice */}
      <p className="text-xs text-gray-500 text-center">
        Your resume is processed securely. Extracted data is stored in our database for your records and future retrieval.
      </p>
    </div>
  );
}
