import create from 'zustand';

const useResumeStore = create((set) => ({
  resume: {
    personalInfo: {
      profileName: '',
      fullName: '',
      phone: '',
      email: '',
      location: '',
      linkedinUrl: '',
      githubUrl: '',
      careerObjective: '',
      targetJobRole: '',
      photo: null,
    },
    technicalSkills: {
      programmingLanguages: [],
      frameworksLibraries: [],
      databases: [],
      toolsPlatforms: [],
      coreConcepts: [],
      cloudDevOps: [],
    },
    experience: [],
    education: [],
    projects: [],
    certifications: [],
    hackathons: [],
    competitions: [],
    awards: [],
    publications: [],
    softSkills: [],
    languages: [],
    additionalInfo: '',
  },
  currentStep: 0,
  
  // Personal Info Actions
  updatePersonalInfo: (info) => set((state) => ({
    resume: { ...state.resume, personalInfo: { ...state.resume.personalInfo, ...info } }
  })),
  
  // Technical Skills Actions
  updateTechnicalSkills: (skills) => set((state) => ({
    resume: { ...state.resume, technicalSkills: { ...state.resume.technicalSkills, ...skills } }
  })),
  
  // Experience Actions
  addExperience: (exp) => set((state) => ({
    resume: { ...state.resume, experience: [...state.resume.experience, exp] }
  })),
  
  updateExperience: (index, exp) => set((state) => ({
    resume: {
      ...state.resume,
      experience: state.resume.experience.map((e, i) => i === index ? exp : e)
    }
  })),
  
  removeExperience: (index) => set((state) => ({
    resume: {
      ...state.resume,
      experience: state.resume.experience.filter((_, i) => i !== index)
    }
  })),
  
  // Education Actions
  addEducation: (edu) => set((state) => ({
    resume: { ...state.resume, education: [...state.resume.education, edu] }
  })),
  
  updateEducation: (index, edu) => set((state) => ({
    resume: {
      ...state.resume,
      education: state.resume.education.map((e, i) => i === index ? edu : e)
    }
  })),
  
  removeEducation: (index) => set((state) => ({
    resume: {
      ...state.resume,
      education: state.resume.education.filter((_, i) => i !== index)
    }
  })),
  
  // Projects Actions
  addProject: (project) => set((state) => ({
    resume: { ...state.resume, projects: [...state.resume.projects, project] }
  })),
  
  updateProject: (index, project) => set((state) => ({
    resume: {
      ...state.resume,
      projects: state.resume.projects.map((p, i) => i === index ? project : p)
    }
  })),
  
  removeProject: (index) => set((state) => ({
    resume: {
      ...state.resume,
      projects: state.resume.projects.filter((_, i) => i !== index)
    }
  })),
  
  // Certifications Actions
  addCertification: (cert) => set((state) => ({
    resume: { ...state.resume, certifications: [...state.resume.certifications, cert] }
  })),
  
  updateCertification: (index, cert) => set((state) => ({
    resume: {
      ...state.resume,
      certifications: state.resume.certifications.map((c, i) => i === index ? cert : c)
    }
  })),
  
  removeCertification: (index) => set((state) => ({
    resume: {
      ...state.resume,
      certifications: state.resume.certifications.filter((_, i) => i !== index)
    }
  })),
  
  // Hackathons Actions
  addHackathon: (hackathon) => set((state) => ({
    resume: { ...state.resume, hackathons: [...state.resume.hackathons, hackathon] }
  })),
  
  updateHackathon: (index, hackathon) => set((state) => ({
    resume: {
      ...state.resume,
      hackathons: state.resume.hackathons.map((h, i) => i === index ? hackathon : h)
    }
  })),
  
  removeHackathon: (index) => set((state) => ({
    resume: {
      ...state.resume,
      hackathons: state.resume.hackathons.filter((_, i) => i !== index)
    }
  })),
  
  // Awards Actions
  addAward: (award) => set((state) => ({
    resume: { ...state.resume, awards: [...state.resume.awards, award] }
  })),
  
  removeAward: (index) => set((state) => ({
    resume: {
      ...state.resume,
      awards: state.resume.awards.filter((_, i) => i !== index)
    }
  })),
  
  // Publications Actions
  addPublication: (publication) => set((state) => ({
    resume: { ...state.resume, publications: [...state.resume.publications, publication] }
  })),
  
  removePublication: (index) => set((state) => ({
    resume: {
      ...state.resume,
      publications: state.resume.publications.filter((_, i) => i !== index)
    }
  })),
  
  // Soft Skills Actions
  addSoftSkill: (skill) => set((state) => ({
    resume: { ...state.resume, softSkills: [...state.resume.softSkills, skill] }
  })),
  
  removeSoftSkill: (index) => set((state) => ({
    resume: {
      ...state.resume,
      softSkills: state.resume.softSkills.filter((_, i) => i !== index)
    }
  })),
  
  // Languages Actions
  addLanguage: (language) => set((state) => ({
    resume: { ...state.resume, languages: [...state.resume.languages, language] }
  })),
  
  updateLanguage: (index, language) => set((state) => ({
    resume: {
      ...state.resume,
      languages: state.resume.languages.map((l, i) => i === index ? language : l)
    }
  })),
  
  removeLanguage: (index) => set((state) => ({
    resume: {
      ...state.resume,
      languages: state.resume.languages.filter((_, i) => i !== index)
    }
  })),
  
  // Additional Info
  updateAdditionalInfo: (info) => set((state) => ({
    resume: { ...state.resume, additionalInfo: info }
  })),
  
  setCurrentStep: (step) => set({ currentStep: step }),
  
  resetResume: () => set({
    resume: {
      personalInfo: {
        profileName: '',
        fullName: '',
        phone: '',
        email: '',
        location: '',
        linkedinUrl: '',
        githubUrl: '',
        careerObjective: '',
        targetJobRole: '',
        photo: null,
      },
      technicalSkills: {
        programmingLanguages: [],
        frameworksLibraries: [],
        databases: [],
        toolsPlatforms: [],
        coreConcepts: [],
        cloudDevOps: [],
      },
      experience: [],
      education: [],
      projects: [],
      certifications: [],
      hackathons: [],
      competitions: [],
      awards: [],
      publications: [],
      softSkills: [],
      languages: [],
      additionalInfo: '',
    },
    currentStep: 0,
  }),
}));

export default useResumeStore;
