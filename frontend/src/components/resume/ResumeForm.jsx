import React, { useState } from 'react';
import useResumeStore from '../../store/resumeStore';
import ResumeUploadStep from './ResumeUploadStep';
import PersonalInfoForm from './PersonalInfoForm';
import TechnicalSkillsForm from './TechnicalSkillsForm';
import ExperienceForm from './ExperienceForm';
import EducationForm from './EducationForm';
import ProjectsForm from './ProjectsForm';
import CertificationsForm from './CertificationsForm';
import SoftSkillsForm from './SoftSkillsForm';
import LanguagesForm from './LanguagesForm';
import HackathonsForm from './HackathonsForm';
import AwardsForm from './AwardsForm';
import PublicationsForm from './PublicationsForm';
import AdditionalInfoForm from './AdditionalInfoForm';
import JDUploader from './JDUploader';
import { FaCheckCircle, FaDownload, FaRocket } from 'react-icons/fa';

const ResumeForm = () => {
  const currentStep = useResumeStore((state) => state.currentStep);
  const setCurrentStep = useResumeStore((state) => state.setCurrentStep);
  const [resumeGenerated, setResumeGenerated] = useState(false);
  const [generatingResume, setGeneratingResume] = useState(false);
  const [generateError, setGenerateError] = useState('');

  const steps = [
    { id: 0, title: 'Upload Resume', component: ResumeUploadStep },
    { id: 1, title: 'Personal Info', component: PersonalInfoForm },
    { id: 2, title: 'Technical Skills', component: TechnicalSkillsForm },
    { id: 3, title: 'Experience', component: ExperienceForm },
    { id: 4, title: 'Education', component: EducationForm },
    { id: 5, title: 'Projects', component: ProjectsForm },
    { id: 6, title: 'Certifications', component: CertificationsForm },
    { id: 7, title: 'Soft Skills', component: SoftSkillsForm },
    { id: 8, title: 'Languages', component: LanguagesForm },
    { id: 9, title: 'Hackathons', component: HackathonsForm },
    { id: 10, title: 'Awards', component: AwardsForm },
    { id: 11, title: 'Publications', component: PublicationsForm },
    { id: 12, title: 'Additional Info', component: AdditionalInfoForm },
    { id: 13, title: 'Match with JD', component: JDUploader },
  ];

  const CurrentStepComponent = steps.find((step) => step.id === currentStep)?.component;

  const handleUploadComplete = () => {
    setCurrentStep(1); // Move to Personal Info after upload
  };

  const handleSkipUpload = () => {
    setCurrentStep(1); // Move to Personal Info if skipping upload
  };

  const handleGenerateResume = async () => {
    setGeneratingResume(true);
    setGenerateError('');
    
    try {
      const state = useResumeStore.getState();
      const resumeData = state.resume;
      
      console.log('💾 Saving resume with data:', resumeData);
      console.log('📊 Technical Skills:', resumeData.technicalSkills);
      console.log('📊 Experience entries:', resumeData.experience.length);
      console.log('📊 Education entries:', resumeData.education.length);
      
      const payload = {
        personalInfo: resumeData.personalInfo,
        experience: resumeData.experience,
        education: resumeData.education,
        technicalSkills: resumeData.technicalSkills,
        projects: resumeData.projects,
        certifications: resumeData.certifications,
        softSkills: resumeData.softSkills,
        languages: resumeData.languages,
        hackathons: resumeData.hackathons,
        awards: resumeData.awards,
        publications: resumeData.publications,
        additionalInfo: resumeData.additionalInfo,
        user_id: localStorage.getItem('userId'),
      };
      
      console.log('📤 SENDING PAYLOAD:', payload);
      
      // Save to database
      const response = await fetch('http://localhost:8000/api/resume/save', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.detail || 'Failed to generate resume');
      }

      const data = await response.json();
      
      // Store resume ID
      localStorage.setItem('generatedResumeId', data.resumeId);
      setResumeGenerated(true);
      
      // Auto move to JD upload after 2 seconds
      setTimeout(() => {
        setCurrentStep(13);
      }, 2000);
    } catch (err) {
      console.error('Error generating resume:', err);
      setGenerateError(err.message || 'Error saving resume');
      setGeneratingResume(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-800">
              {steps.find((s) => s.id === currentStep)?.title}
            </h2>
            <span className="text-sm text-gray-600">
              Step {currentStep} of {steps.length - 1}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentStep || 1) / (steps.length - 1)) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Step Indicators */}
        {currentStep !== 0 && (
          <div className="mb-8 overflow-x-auto">
            <div className="flex gap-2 min-w-max pb-2">
              {steps.slice(1).map((step) => (
                <button
                  key={step.id}
                  onClick={() => setCurrentStep(step.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    currentStep === step.id
                      ? 'bg-blue-600 text-white'
                      : currentStep > step.id
                      ? 'bg-green-100 text-green-800'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {step.id}. {step.title}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Form Content */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          {CurrentStepComponent ? (
            <CurrentStepComponent
              onComplete={handleUploadComplete}
              onSkip={handleSkipUpload}
            />
          ) : (
            <div>Loading...</div>
          )}
        </div>

        {/* Navigation Buttons */}
        {currentStep !== 0 && currentStep < 13 && (
          <div className="flex justify-between gap-4">
            <button
              onClick={() => currentStep > 1 && setCurrentStep(currentStep - 1)}
              disabled={currentStep === 1}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                currentStep === 1
                  ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                  : 'bg-gray-600 text-white hover:bg-gray-700'
              }`}
            >
              ← Previous
            </button>

            <div className="flex gap-4">
              {currentStep > 1 && (
                <button
                  onClick={() => setCurrentStep(1)}
                  className="px-6 py-3 bg-gray-400 text-white rounded-lg font-medium hover:bg-gray-500 transition-all"
                >
                  Start Over
                </button>
              )}
            </div>

            {currentStep === 12 ? (
              <button
                onClick={handleGenerateResume}
                disabled={generatingResume}
                className={`px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-all ${
                  generatingResume
                    ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                    : 'bg-green-600 text-white hover:bg-green-700'
                }`}
              >
                <FaRocket /> {generatingResume ? 'Generating...' : 'Generate Resume'}
              </button>
            ) : (
              <button
                onClick={() => currentStep < steps.length - 2 && setCurrentStep(currentStep + 1)}
                disabled={currentStep === steps.length - 2}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  currentStep === steps.length - 2
                    ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                Next →
              </button>
            )}
          </div>
        )}

        {/* Success Message */}
        {resumeGenerated && (
          <div className="mt-8 bg-green-50 border border-green-200 rounded-lg p-6 text-center">
            <div className="flex items-center justify-center gap-3 mb-3">
              <FaCheckCircle className="text-green-600 text-2xl" />
              <h3 className="text-2xl font-bold text-green-800">Resume Generated Successfully! ✅</h3>
            </div>
            <p className="text-green-700 mb-6">Your resume has been saved to the database. Now upload a Job Description to get ATS matching recommendations.</p>
            <button
              onClick={() => setCurrentStep(13)}
              className="px-6 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-all"
            >
              Continue to Job Description Upload →
            </button>
          </div>
        )}

        {/* Error Message */}
        {generateError && (
          <div className="mt-8 bg-red-50 border border-red-200 rounded-lg p-6">
            <p className="text-red-800 font-medium">❌ Error: {generateError}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResumeForm;
