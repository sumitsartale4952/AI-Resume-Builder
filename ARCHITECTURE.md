# System Architecture & Data Flow

## 🏗️ High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER BROWSER                            │
│                    http://localhost:3000                        │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              REACT FRONTEND (Vite)                       │  │
│  │                                                          │  │
│  │  ┌─────────────────────────────────────────────────┐   │  │
│  │  │          ResumeBuilder Page                     │   │  │
│  │  │  ┌────────────────────────────────────────────┐│   │  │
│  │  │  │  ResumeForm (13 Steps)                     ││   │  │
│  │  │  │                                            ││   │  │
│  │  │  │  Step 0: ResumeUploadStep                  ││   │  │
│  │  │  │    - Upload file UI                        ││   │  │
│  │  │  │    - POST /api/resume/parse                ││   │  │
│  │  │  │    - Skip option                           ││   │  │
│  │  │  │                                            ││   │  │
│  │  │  │  Steps 1-12: Form Components               ││   │  │
│  │  │  │    - PersonalInfoForm                      ││   │  │
│  │  │  │    - TechnicalSkillsForm                   ││   │  │
│  │  │  │    - ExperienceForm                        ││   │  │
│  │  │  │    - EducationForm                         ││   │  │
│  │  │  │    - ... (8 more steps)                    ││   │  │
│  │  │  └────────────────────────────────────────────┘│   │  │
│  │  │                                                  │   │  │
│  │  │  Zustand Store (resumeStore.js)                 │   │  │
│  │  │    - currentStep state                         │   │  │
│  │  │    - resume data (all 12 sections)             │   │  │
│  │  │    - 30+ action methods                        │   │  │
│  │  └─────────────────────────────────────────────────┘   │  │
│  └──────────────────────────────────────────────────────────┘  │
│                            ↑                                     │
│                            │                                     │
│                    HTTP Request/Response                         │
│                    CORS Enabled                                  │
│                            │                                     │
└────────────────────────────┼─────────────────────────────────────┘
                             │
                             ↓
┌─────────────────────────────────────────────────────────────────┐
│                    BACKEND API SERVER                           │
│                 http://localhost:8000                          │
│              FastAPI + Uvicorn + Python                        │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              FastAPI Application                        │  │
│  │                                                          │  │
│  │  ┌────────────────────────────────────────────────────┐ │  │
│  │  │  Endpoints                                         │ │  │
│  │  │  • GET /health                                    │ │  │
│  │  │  • POST /api/resume/parse                         │ │  │
│  │  └────────────────────────────────────────────────────┘ │  │
│  │                         ↓                                 │  │
│  │  ┌────────────────────────────────────────────────────┐ │  │
│  │  │  ResumeService                                    │ │  │
│  │  │  • File validation                                │ │  │
│  │  │  • Save/delete temp files                         │ │  │
│  │  │  • Coordinate extraction & parsing                │ │  │
│  │  └────────────────────────────────────────────────────┘ │  │
│  │                         ↓                                 │  │
│  │  ┌────────────────────────────────────────────────────┐ │  │
│  │  │  TextExtractor                                    │ │  │
│  │  │  ┌──────────────────┐  ┌──────────────────┐      │ │  │
│  │  │  │ PDF Extractor    │  │ DOCX Extractor   │      │ │  │
│  │  │  │ (PyPDF2)         │  │ (python-docx)    │      │ │  │
│  │  │  └──────────────────┘  └──────────────────┘      │ │  │
│  │  │       ↓                       ↓                    │ │  │
│  │  │    Raw Text Output ←──────────┘                   │ │  │
│  │  └────────────────────────────────────────────────────┘ │  │
│  │                         ↓                                 │  │
│  │  ┌────────────────────────────────────────────────────┐ │  │
│  │  │  ResumeParser                                     │ │  │
│  │  │  • Regex pattern matching                         │ │  │
│  │  │  • Section identification                         │ │  │
│  │  │  • Data extraction & structuring                  │ │  │
│  │  │  • Returns JSON response                          │ │  │
│  │  └────────────────────────────────────────────────────┘ │  │
│  │                         ↓                                 │  │
│  │              Structured JSON Response                     │  │
│  │  {                                                        │  │
│  │    "personalInfo": {...},                                │  │
│  │    "experience": [...],                                  │  │
│  │    "education": [...],                                   │  │
│  │    "technicalSkills": {...}                              │  │
│  │  }                                                        │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📊 Data Flow Diagram

### Upload & Auto-Fill Flow

```
┌─────────────────┐
│  User Uploads   │
│   Resume File   │
│  (PDF or DOCX)  │
└────────┬────────┘
         │
         ↓
┌─────────────────────────────────────┐
│  ResumeUploadStep.jsx               │
│  • File validation                  │
│  • Show upload progress             │
│  • Handle file input                │
└────────┬────────────────────────────┘
         │
         ↓
    POST Request
  /api/resume/parse
  multipart/form-data
         │
         ↓
┌─────────────────────────────────────┐
│  Backend - ResumeService            │
│  • Validate file type & size        │
│  • Save to temp location            │
│  • Get file extension               │
└────────┬────────────────────────────┘
         │
         ↓
┌─────────────────────────────────────┐
│  Backend - TextExtractor            │
│  • Detect file type (PDF/DOCX)      │
│  • Extract text                     │
│  • Return raw text string           │
└────────┬────────────────────────────┘
         │
         ↓
┌─────────────────────────────────────┐
│  Backend - ResumeParser             │
│  • Analyze text                     │
│  • Identify sections:               │
│    - Personal info (name, email)    │
│    - Experience (jobs, duties)      │
│    - Education (degrees, unis)      │
│    - Skills (languages, tools)      │
│  • Extract & structure data         │
│  • Return JSON response             │
└────────┬────────────────────────────┘
         │
         ↓
    JSON Response
 {personalInfo, experience,
   education, technicalSkills}
         │
         ↓
┌─────────────────────────────────────┐
│  Frontend - ResumeUploadStep        │
│  • Receive response                 │
│  • Handle errors if any             │
│  • Trigger onComplete callback      │
└────────┬────────────────────────────┘
         │
         ↓
┌─────────────────────────────────────┐
│  Zustand Store Update               │
│  updatePersonalInfo(data)           │
│  addExperience(item) for each exp   │
│  addEducation(item) for each edu    │
│  updateTechnicalSkills(skills)      │
└────────┬────────────────────────────┘
         │
         ↓
┌─────────────────────────────────────┐
│  Navigate to Step 1                 │
│  (PersonalInfoForm)                 │
│  Form displays auto-filled data     │
│  User can review and edit           │
└────────┬────────────────────────────┘
         │
         ↓
  Continue through steps 2-12
  Complete resume building
         │
         ↓
┌─────────────────────────────────────┐
│  Export Resume                      │
│  (Future: PDF, DOCX)                │
└─────────────────────────────────────┘
```

---

## 🔄 Component Interaction

```
┌─────────────────────────────────────────────────────────────┐
│                     ResumeBuilder.jsx                       │
│              (Page wrapper component)                       │
└────────┬────────────────────────────────────────────────────┘
         │
         │ renders
         ↓
┌─────────────────────────────────────────────────────────────┐
│                    ResumeForm.jsx                           │
│           (Main form controller component)                 │
│                                                             │
│  currentStep state from Zustand                            │
│         │                                                   │
│         ├─→ Step 0: ResumeUploadStep.jsx                   │
│         │         ├─→ handleUpload()                       │
│         │         │   └─→ fetch(/api/resume/parse)        │
│         │         └─→ handleSkip()                         │
│         │             └─→ setCurrentStep(1)               │
│         │                                                   │
│         ├─→ Step 1: PersonalInfoForm.jsx                   │
│         │         └─→ updatePersonalInfo()                │
│         │                                                   │
│         ├─→ Step 2: TechnicalSkillsForm.jsx                │
│         │         └─→ updateTechnicalSkills()             │
│         │                                                   │
│         ├─→ Step 3: ExperienceForm.jsx                     │
│         │         ├─→ addExperience()                     │
│         │         ├─→ updateExperience()                  │
│         │         └─→ removeExperience()                  │
│         │                                                   │
│         ├─→ Step 4: EducationForm.jsx                      │
│         │         ├─→ addEducation()                      │
│         │         ├─→ updateEducation()                   │
│         │         └─→ removeEducation()                   │
│         │                                                   │
│         └─→ Steps 5-12: Other Forms...                     │
│             ProjectsForm, CertificationsForm, etc.        │
│                                                             │
│  Navigation                                                │
│  ├─→ Previous button                                       │
│  │   └─→ setCurrentStep(currentStep - 1)                  │
│  │                                                          │
│  ├─→ Next button                                           │
│  │   └─→ setCurrentStep(currentStep + 1)                  │
│  │                                                          │
│  └─→ Start Over button                                     │
│      └─→ setCurrentStep(1)                                │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 📦 State Management (Zustand Store)

```
resumeStore.js
│
├─ State
│  ├─ resume object
│  │  ├─ personalInfo {}
│  │  ├─ technicalSkills {}
│  │  ├─ experience []
│  │  ├─ education []
│  │  ├─ projects []
│  │  ├─ certifications []
│  │  ├─ hackathons []
│  │  ├─ awards []
│  │  ├─ publications []
│  │  ├─ softSkills []
│  │  ├─ languages []
│  │  └─ additionalInfo ""
│  │
│  └─ currentStep (0-12)
│
├─ Actions
│  ├─ updatePersonalInfo(info)
│  ├─ updateTechnicalSkills(skills)
│  ├─ addExperience(exp)
│  ├─ updateExperience(index, exp)
│  ├─ removeExperience(index)
│  ├─ addEducation(edu)
│  ├─ updateEducation(index, edu)
│  ├─ removeEducation(index)
│  ├─ addProject(project)
│  ├─ updateProject(index, project)
│  ├─ removeProject(index)
│  ├─ ... (25+ more actions)
│  ├─ setCurrentStep(step)
│  └─ resetResume()
│
└─ Usage in Components
   import useResumeStore from '../../store/resumeStore'
   const { resume, currentStep, setCurrentStep, updatePersonalInfo } = useResumeStore()
```

---

## 🔐 Security & Data Flow

```
User Computer                    Network                    Server
┌──────────────────┐            ┌────┐            ┌──────────────────┐
│  File Upload     │            │    │            │  Backend Server  │
│  (Client-side    │            │    │            │  (8000)          │
│   validation)    │            │    │            │                  │
│                  │──POST ────→│    │            │  ┌────────────┐  │
│  Allowed:        │ form-data  │    │────SSL/TLS→│  │ Validation │  │
│  • PDF           │            │    │            │  └─────┬──────┘  │
│  • DOCX          │            │    │            │        │         │
│  • Max 10MB      │            │    │            │  ┌─────↓──────┐  │
│                  │            │    │            │  │ Extraction │  │
│  Validate:       │            │    │            │  │ (In Memory)│  │
│  • File size     │            │    │            │  └─────┬──────┘  │
│  • File type     │            │    │            │        │         │
│  • Headers       │            │    │            │  ┌─────↓──────┐  │
│                  │            │    │            │  │ Parsing    │  │
│                  │            │    │            │  └─────┬──────┘  │
│                  │            │    │            │        │         │
│                  │            │    │← JSON ────│  Return Data    │
│                  │            │    │ response  │  (No Storage)   │
│  ┌────────────┐  │            │    │            │  Delete temp    │
│  │Auto-fill   │  │            │    │            │  file           │
│  │Form with   │  │            │    │            └──────────────────┘
│  │Data        │  │            │    │
│  └────────────┘  │            │    │
│                  │            │    │
└──────────────────┘            └────┘
```

---

## 📡 API Communication

```
Frontend Request:
POST /api/resume/parse
Content-Type: multipart/form-data

Body:
  file: <binary file content>

↓ ↓ ↓

Backend Processing:
1. Validate MIME type
2. Check file size
3. Save temporarily
4. Detect format (PDF/DOCX)
5. Extract text
6. Parse sections
7. Structure data
8. Delete temp file
9. Return JSON

↓ ↓ ↓

Frontend Response:
{
  "personalInfo": {
    "fullName": "John Doe",
    "email": "john@example.com",
    "phone": "+1-234-567-8900",
    "location": "San Francisco, CA",
    "linkedinUrl": "https://linkedin.com/in/johndoe",
    "githubUrl": "https://github.com/johndoe"
  },
  "experience": [
    {
      "roleTitle": "Senior Engineer",
      "company": "Tech Corp",
      "location": "SF, CA",
      "startDate": "2021-01",
      "endDate": "2024-01",
      "keyResponsibilities": "Led team of 5...",
      "technologiesUsed": "React, Node.js, AWS"
    }
  ],
  "education": [
    {
      "degree": "B.S.",
      "specialization": "Computer Science",
      "university": "UC Berkeley",
      "location": "Berkeley, CA",
      "graduationDate": "2021-05",
      "cgpaPercentage": "3.8"
    }
  ],
  "technicalSkills": {
    "programmingLanguages": ["Python", "JavaScript"],
    "frameworksLibraries": ["React", "Node.js"],
    "databases": ["MongoDB", "PostgreSQL"],
    "toolsPlatforms": ["Docker", "AWS"],
    "coreConcepts": ["OOP", "Design Patterns"],
    "cloudDevOps": ["AWS", "Docker"]
  }
}
```

---

## 🎯 Process Flow Summary

```
UPLOAD PATH                          BUILD FROM SCRATCH PATH
───────────                          ──────────────────────

User Uploads Resume                  User Clicks Skip
        ↓                                    ↓
File Validation                      Go to Step 1
        ↓                                    ↓
Backend Extraction                   Empty Form
        ↓                                    ↓
Backend Parsing                      Manual Data Entry
        ↓                                    ↓
JSON Response                        Continue Steps 2-12
        ↓                                    ↓
Store Update                         Manual Completion
        ↓                                    ↓
Auto-Fill Form      ──────┬──────    User Submission
        ↓                  ↓                 ↓
Step 1 Review      User Continues    Export Resume
        ↓           Steps 2-12             ↓
        └────────────→ ↓ ←──────────────────┘
                    Export Resume
```

---

## 📋 File Organization

```
Project Root
├── backend/
│   └── app/
│       ├── main.py ⭐
│       │   ├── FastAPI app
│       │   ├── /health endpoint
│       │   └── /api/resume/parse endpoint
│       │
│       ├── services/
│       │   ├── resume_service.py ⭐
│       │   │   └── ResumeService class
│       │   │
│       │   └── parsers/
│       │       ├── text_extractor.py ⭐
│       │       │   ├── TextExtractor class
│       │       │   └── ResumeParser class
│       │       └── __init__.py
│       │
│       ├── __init__.py
│       └── (other modules)
│
├── frontend/
│   └── src/
│       ├── components/resume/
│       │   ├── ResumeUploadStep.jsx ⭐
│       │   ├── ResumeForm.jsx (updated)
│       │   ├── PersonalInfoForm.jsx
│       │   ├── TechnicalSkillsForm.jsx
│       │   └── (10 more form components)
│       │
│       ├── pages/
│       │   └── ResumeBuilder.jsx (updated)
│       │
│       ├── store/
│       │   └── resumeStore.js (updated)
│       │
│       └── (other app files)
│
├── run_backend.py ⭐ (Start script)
├── requirements.txt ⭐ (Dependencies)
├── SYSTEM_STATUS.md ⭐ (This file)
├── RESUME_UPLOAD_FEATURE.md ⭐
├── IMPLEMENTATION_SUMMARY.md ⭐
└── QUICK_START.md (updated)
```

---

## 🔑 Key Technologies

| Layer        | Technology   | Version | Purpose         |
| ------------ | ------------ | ------- | --------------- |
| **Frontend** | React        | 18.2.0  | UI Framework    |
|              | Vite         | 5.4.21  | Build Tool      |
|              | Zustand      | 4.4.0   | State Mgmt      |
|              | Tailwind CSS | 3.3.6   | Styling         |
|              | React Icons  | 4.12.0  | Icons           |
| **Backend**  | FastAPI      | 0.104.1 | Web Framework   |
|              | Uvicorn      | 0.24.0  | ASGI Server     |
|              | PyPDF2       | 3.0.1   | PDF Parsing     |
|              | python-docx  | 0.8.11  | DOCX Parsing    |
|              | Pydantic     | 2.5.0   | Data Validation |

---

This architecture enables seamless resume upload and auto-fill functionality while maintaining security, performance, and user experience! 🚀
