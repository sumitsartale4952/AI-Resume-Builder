import React, { useState } from 'react';
import useResumeStore from '../../store/resumeStore';
import { FaPlus, FaTrash, FaEdit } from 'react-icons/fa';

const CertificationsForm = () => {
  const resume = useResumeStore((state) => state.resume);
  const addCertification = useResumeStore((state) => state.addCertification);
  const updateCertification = useResumeStore((state) => state.updateCertification);
  const removeCertification = useResumeStore((state) => state.removeCertification);

  const [editingIndex, setEditingIndex] = useState(null);
  const [formData, setFormData] = useState({
    certificationName: '',
    issuingOrganization: '',
    yearOfCompletion: '',
    certificateLink: '',
    credentialId: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleAddOrUpdate = (e) => {
    e.preventDefault();
    if (editingIndex !== null) {
      updateCertification(editingIndex, formData);
      setEditingIndex(null);
    } else {
      addCertification(formData);
    }
    setFormData({
      certificationName: '',
      issuingOrganization: '',
      yearOfCompletion: '',
      certificateLink: '',
      credentialId: '',
    });
  };

  const handleEdit = (index) => {
    setFormData(resume.certifications[index]);
    setEditingIndex(index);
  };

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-900">💡 Tip: Certifications validate your professional skills and are highly valued by ATS systems.</p>
      </div>

      {/* Form */}
      <form onSubmit={handleAddOrUpdate} className="bg-gray-50 p-6 rounded-lg space-y-4">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Certification Name *</label>
          <input
            type="text"
            name="certificationName"
            value={formData.certificationName}
            onChange={handleInputChange}
            placeholder="e.g., AWS Certified Solutions Architect"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Issuing Organization *</label>
          <input
            type="text"
            name="issuingOrganization"
            value={formData.issuingOrganization}
            onChange={handleInputChange}
            placeholder="e.g., Amazon, Google, Microsoft, Coursera"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Year of Completion</label>
            <input
              type="month"
              name="yearOfCompletion"
              value={formData.yearOfCompletion}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Credential ID (Optional)</label>
            <input
              type="text"
              name="credentialId"
              value={formData.credentialId}
              onChange={handleInputChange}
              placeholder="e.g., ABC-123456"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Certificate Link (Optional)</label>
          <input
            type="url"
            name="certificateLink"
            value={formData.certificateLink}
            onChange={handleInputChange}
            placeholder="https://example.com/certificate"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition flex items-center justify-center gap-2"
        >
          <FaPlus /> {editingIndex !== null ? 'Update Certification' : 'Add Certification'}
        </button>
      </form>

      {/* Certifications List */}
      <div className="space-y-3">
        {resume.certifications?.map((cert, index) => (
          <div key={index} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h4 className="font-bold text-gray-900">{cert.certificationName}</h4>
                <p className="text-sm text-gray-600">{cert.issuingOrganization}</p>
                {cert.yearOfCompletion && <p className="text-xs text-gray-500">Completed: {cert.yearOfCompletion}</p>}
                {cert.credentialId && <p className="text-xs text-gray-600">Credential: {cert.credentialId}</p>}
                {cert.certificateLink && (
                  <a
                    href={cert.certificateLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue-600 hover:text-blue-800 mt-2 inline-block"
                  >
                    View Certificate →
                  </a>
                )}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(index)}
                  className="text-blue-600 hover:text-blue-800 p-2"
                >
                  <FaEdit />
                </button>
                <button
                  onClick={() => removeCertification(index)}
                  className="text-red-600 hover:text-red-800 p-2"
                >
                  <FaTrash />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CertificationsForm;
