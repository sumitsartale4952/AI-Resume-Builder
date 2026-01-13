import React, { useState } from 'react';
import { FaUpload, FaFile, FaSpinner, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';

export default function JDUploader({ onComplete }) {
  const [jdFile, setJdFile] = useState(null);
  const [jdText, setJdText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [matchingScore, setMatchingScore] = useState(null);

  const handleFileSelect = (e) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      const validTypes = ['application/pdf', 'text/plain', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      const maxSize = 5 * 1024 * 1024; // 5MB

      if (!validTypes.includes(selectedFile.type)) {
        setError('Please upload a PDF, TXT, DOC, or DOCX file');
        setJdFile(null);
        return;
      }

      if (selectedFile.size > maxSize) {
        setError('File size exceeds 5MB limit');
        setJdFile(null);
        return;
      }

      setJdFile(selectedFile);
      setError('');
      setSuccess(false);
    }
  };

  const handleTextInput = (e) => {
    setJdText(e.target.value);
    setError('');
  };

  const handleUploadAndMatch = async () => {
    if (!jdFile && !jdText.trim()) {
      setError('Please upload a file or paste job description text');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      const resumeId = localStorage.getItem('generatedResumeId');
      if (!resumeId) {
        throw new Error('Resume ID not found. Please generate resume first.');
      }

      let jdContent = jdText;

      // If file is uploaded, extract text from it
      if (jdFile) {
        const formData = new FormData();
        formData.append('file', jdFile);

        const extractResponse = await fetch('http://localhost:8000/api/jd/extract', {
          method: 'POST',
          body: formData,
        });

        if (!extractResponse.ok) {
          throw new Error('Failed to extract job description text');
        }

        const extractData = await extractResponse.json();
        jdContent = extractData.text;
      }

      // Match resume against JD
      const matchResponse = await fetch('http://localhost:8000/api/resume/match', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          resumeId: resumeId,
          jobDescription: jdContent,
        }),
      });

      if (!matchResponse.ok) {
        const errorData = await matchResponse.json();
        throw new Error(errorData.detail || 'Failed to match resume');
      }

      const matchData = await matchResponse.json();
      setMatchingScore(matchData);
      setSuccess(true);

      // Store matching score
      localStorage.setItem('matchingScore', JSON.stringify(matchData));

    } catch (err) {
      console.error('Error:', err);
      setError(err.message || 'Error processing job description');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Info Banner */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-lg font-bold text-blue-900 mb-2">Match Resume with Job Description</h3>
        <p className="text-blue-800">
          Upload a job description or paste the text to see how well your resume matches the job requirements. Get ATS-friendly recommendations.
        </p>
      </div>

      {/* File Upload Section */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-4">
        <h4 className="font-semibold text-gray-800">Option 1: Upload Job Description File</h4>
        <div
          className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-500 transition cursor-pointer bg-gray-50"
          onClick={() => document.getElementById('jd-file-input').click()}
        >
          <FaUpload className="text-3xl text-gray-400 mx-auto mb-3" />
          <p className="text-base font-semibold text-gray-700 mb-1">
            {jdFile ? jdFile.name : 'Click to upload or drag and drop'}
          </p>
          <p className="text-sm text-gray-500">PDF, TXT, DOC, or DOCX (Max 5MB)</p>
          <input
            id="jd-file-input"
            type="file"
            accept=".pdf,.txt,.doc,.docx"
            onChange={handleFileSelect}
            className="hidden"
          />
        </div>

        {jdFile && (
          <div className="flex items-center gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <FaFile className="text-blue-600" />
            <div className="flex-1">
              <p className="font-semibold text-blue-900">{jdFile.name}</p>
              <p className="text-sm text-blue-700">{(jdFile.size / 1024).toFixed(1)} KB</p>
            </div>
          </div>
        )}
      </div>

      {/* OR Divider */}
      <div className="flex items-center gap-4">
        <div className="flex-1 h-px bg-gray-300"></div>
        <span className="text-gray-500 font-medium">OR</span>
        <div className="flex-1 h-px bg-gray-300"></div>
      </div>

      {/* Text Input Section */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-4">
        <h4 className="font-semibold text-gray-800">Option 2: Paste Job Description</h4>
        <textarea
          value={jdText}
          onChange={handleTextInput}
          placeholder="Paste the job description here... Copy the entire JD from the job posting"
          className="w-full h-48 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
        />
        <p className="text-xs text-gray-500">
          💡 Tip: Include all sections like responsibilities, required skills, qualifications, etc. for better matching.
        </p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex gap-3">
          <FaExclamationCircle className="text-red-600 flex-shrink-0 mt-0.5" />
          <p className="text-red-800">{error}</p>
        </div>
      )}

      {/* Success Message with Score */}
      {success && matchingScore && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-6 space-y-4">
          <div className="flex items-center gap-2">
            <FaCheckCircle className="text-green-600 text-lg" />
            <p className="font-bold text-green-900">✅ Resume Matched Successfully!</p>
          </div>

          {/* Score Display */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-green-800 font-semibold">Overall Match Score:</span>
              <span className="text-3xl font-bold text-green-600">{matchingScore.overallScore}%</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white rounded p-3 border border-green-200">
                <p className="text-xs text-gray-600">Skills Match</p>
                <p className="text-xl font-bold text-blue-600">{matchingScore.skillsMatch}%</p>
              </div>
              <div className="bg-white rounded p-3 border border-green-200">
                <p className="text-xs text-gray-600">Experience Match</p>
                <p className="text-xl font-bold text-blue-600">{matchingScore.experienceMatch}%</p>
              </div>
              <div className="bg-white rounded p-3 border border-green-200">
                <p className="text-xs text-gray-600">Education Match</p>
                <p className="text-xl font-bold text-blue-600">{matchingScore.educationMatch}%</p>
              </div>
              <div className="bg-white rounded p-3 border border-green-200">
                <p className="text-xs text-gray-600">Keywords Found</p>
                <p className="text-xl font-bold text-blue-600">{matchingScore.keywordsFound}/{matchingScore.totalKeywords}</p>
              </div>
            </div>

            {/* Recommendations */}
            {matchingScore.recommendations && matchingScore.recommendations.length > 0 && (
              <div className="bg-yellow-50 rounded p-4 border border-yellow-200">
                <p className="font-semibold text-yellow-900 mb-2">📋 Recommendations:</p>
                <ul className="space-y-1 text-sm text-yellow-800">
                  {matchingScore.recommendations.map((rec, idx) => (
                    <li key={idx}>• {rec}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Action Button */}
      <button
        onClick={handleUploadAndMatch}
        disabled={loading || (!jdFile && !jdText.trim())}
        className={`w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-bold transition ${
          loading || (!jdFile && !jdText.trim())
            ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
            : 'bg-purple-600 text-white hover:bg-purple-700'
        }`}
      >
        {loading ? (
          <>
            <FaSpinner className="animate-spin" /> Analyzing...
          </>
        ) : (
          <>
            <FaCheckCircle /> Analyze & Match Resume
          </>
        )}
      </button>

      {/* Info Footer */}
      <p className="text-xs text-gray-500 text-center">
        Your resume and job description are analyzed in real-time. No data is stored beyond this session.
      </p>
    </div>
  );
}
