import React from 'react';
import useResumeStore from '../../store/resumeStore';

const AdditionalInfoForm = () => {
  const resume = useResumeStore((state) => state.resume);
  const updateAdditionalInfo = useResumeStore((state) => state.updateAdditionalInfo);

  const handleChange = (e) => {
    updateAdditionalInfo(e.target.value);
  };

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-900">💡 Tip: Use this section for any additional information that doesn't fit in other categories. This could include volunteering, interests, or any other relevant details.</p>
      </div>

      <div>
        <label className="block text-sm font-bold text-gray-700 mb-2">Additional Information (Optional)</label>
        <textarea
          value={resume.additionalInfo}
          onChange={handleChange}
          placeholder="Add any other relevant information such as:
- Volunteer work
- Professional memberships
- Interests & hobbies
- Open source contributions
- Patents
- Any other achievements

This information will be included in your resume to give a complete picture of your profile."
          rows="8"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
        />
      </div>

      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
        <h3 className="font-semibold text-gray-800 mb-3">Examples of Additional Information:</h3>
        <ul className="text-sm text-gray-700 space-y-2 list-disc list-inside">
          <li><strong>Volunteering:</strong> "Volunteer at Local Tech Community - Teaching coding to underprivileged students (2022-2023)"</li>
          <li><strong>Professional Memberships:</strong> "Member of IEEE, ACM, and Python Software Foundation"</li>
          <li><strong>Open Source:</strong> "Active contributor to Flask and NumPy projects on GitHub"</li>
          <li><strong>Patents:</strong> "Patent holder for innovative machine learning algorithm (US Patent #12345678)"</li>
          <li><strong>Publications:</strong> "Author of technical blog with 50K+ monthly readers"</li>
        </ul>
      </div>
    </div>
  );
};

export default AdditionalInfoForm;
