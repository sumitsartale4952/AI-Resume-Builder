# Quick Start Guide - Resume Upload Feature

## 🚀 Getting Started in 2 Minutes

### Prerequisites

- Python 3.8+ installed
- Node.js 14+ installed
- Both terminal windows available

### Step 1: Start the Backend (Terminal 1)

```bash
cd C:\Users\Sumit\Downloads\ai-resume-builder
python run_backend.py
```

**Expected Output:**

```
INFO:     Uvicorn running on http://0.0.0.0:8000
INFO:     Application startup complete.
```

### Step 2: Start the Frontend (Terminal 2)

```bash
cd C:\Users\Sumit\Downloads\ai-resume-builder\frontend
npm run dev
```

**Expected Output:**

```
  ➜  Local:   http://localhost:3000/
```

### Step 3: Open in Browser

```
http://localhost:3000
```

### Step 4: Test the Feature

1. Click **"Create New Resume"** button
2. You'll see the **"Upload Resume"** step
3. Two options:
   - **Upload a PDF/DOCX resume** → Auto-fills form
   - **Skip & Build from Scratch** → Manual entry
     frontend/
     ├── src/
     │ ├── App.jsx # Main app
     │ ├── main.jsx # Entry point
     │ ├── components/
     │ │ ├── common/
     │ │ │ ├── Button.jsx # Reusable button
     │ │ │ ├── Card.jsx # Card container
     │ │ │ ├── Spinner.jsx # Loading spinner
     │ │ │ └── Toast.jsx # Notifications
     │ │ ├── layout/
     │ │ │ ├── Navigation.jsx # Top navigation bar
     │ │ │ └── Container.jsx # Max-width container
     │ │ └── resume/
     │ │ ├── PersonalInfoForm.jsx # Personal info form
     │ │ ├── ExperienceForm.jsx # Work experience form
     │ │ ├── EducationForm.jsx # Education form
     │ │ ├── SkillsForm.jsx # Skills form
     │ │ └── ResumePreview.jsx # Live preview
     │ ├── pages/
     │ │ ├── Dashboard.jsx # Home page
     │ │ └── ResumeBuilder.jsx # Main builder
     │ ├── services/
     │ │ └── api.js # API client
     │ ├── store/
     │ │ └── resumeStore.js # State management
     │ ├── styles/
     │ │ └── index.css # Global styles
     │ └── public/
     │ └── index.html # HTML entry
     ├── package.json # Dependencies
     ├── vite.config.js # Vite config
     ├── tailwind.config.js # Tailwind config
     └── postcss.config.js # PostCSS config

Documentation:
├── FRONTEND_SETUP.md # Detailed setup guide
├── PROJECT_OVERVIEW.md # Complete project overview
└── frontend/README.md # Frontend README

````

## 🎯 Feature Highlights

### 1. **Dashboard**
- View all your resumes
- Create new resume
- Quick actions (edit, download, delete)
- Feature highlights and benefits

### 2. **5-Step Resume Builder**
- **Step 1:** Personal Information (name, email, phone, location, summary)
- **Step 2:** Work Experience (job title, company, dates, description)
- **Step 3:** Education (school, degree, field, dates)
- **Step 4:** Skills (technical, soft, languages, tools)
- **Step 5:** Review & Export

### 3. **Live Preview**
- Real-time resume preview as you type
- Professional formatting
- ATS-optimized template

### 4. **User Experience**
- Step progress indicator
- Form validation
- Responsive design
- Modern UI/UX
- Easy-to-use forms

### 5. **State Management**
- Zustand for global state
- Persistent resume data
- Easy to add/remove/edit sections

## 🏃 Quick Start (5 minutes)

### Step 1: Install Frontend Dependencies
```bash
cd frontend
npm install
````

### Step 2: Start Development Server

```bash
npm run dev
```

Application opens at `http://localhost:3000`

### Step 3: Start Backend (in another terminal)

```bash
cd backend
python app/main.py
```

Backend runs on `http://localhost:8000`

### Step 4: Use the Application

1. Click "Create New Resume" on dashboard
2. Fill in your information step-by-step
3. See live preview on the right
4. Export or continue editing

## 📋 Available Commands

### Frontend Commands

```bash
npm run dev      # Start development server (port 3000)
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Check code quality
```

## 🎨 UI/UX Features

### Modern Design

- Clean, professional interface
- Gradient backgrounds
- Smooth transitions and animations
- Consistent color scheme (blue primary)
- Shadow and hover effects

### Responsive Layout

- Mobile-friendly
- Tablet optimized
- Desktop enhanced
- Flexible grid system
- Touch-friendly buttons

### User-Friendly Forms

- Clear labels and placeholders
- Input validation
- File upload with preview
- Checkbox for current employment
- Easy add/remove buttons

## 🔌 API Integration

The frontend is ready to connect with your backend:

```javascript
// Example API calls (pre-configured in api.js)
- POST /api/resumes              # Create resume
- GET /api/resumes               # Get all resumes
- PUT /api/resumes/:id           # Update resume
- DELETE /api/resumes/:id        # Delete resume
- GET /api/resumes/:id/download  # Download PDF/DOCX
- GET /api/resumes/:id/ats-score # Get ATS score
- POST /api/resumes/:id/analyze-job # Job matching
```

## 🗂️ File Structure

```
Frontend Entry Point: src/App.jsx
├── Page: Dashboard (src/pages/Dashboard.jsx)
│   └── Components: Hero, Resume List
├── Page: Resume Builder (src/pages/ResumeBuilder.jsx)
│   ├── Step Progress Indicator
│   ├── Form Components
│   │   ├── PersonalInfoForm
│   │   ├── ExperienceForm
│   │   ├── EducationForm
│   │   ├── SkillsForm
│   │   └── ReviewStep
│   └── Preview Component
│       └── ResumePreview
└── Navigation: Top bar with menu
```

## 💾 State Structure

```javascript
{
  resume: {
    personalInfo: {
      fullName, email, phone, location,
      professionalSummary, photo
    },
    experience: [{ jobTitle, company, ..., description }],
    education: [{ school, degree, field, ..., grade }],
    skills: [{ name, category, level }],
    certifications: [],
    projects: [],
    languages: []
  },
  currentStep: 1-5
}
```

## 🎯 Next Steps

### Immediate Tasks

1. ✅ Install dependencies: `npm install`
2. ✅ Start frontend: `npm run dev`
3. ✅ Start backend: `python app/main.py`
4. ✅ Test the application

### Backend Integration

1. Implement API endpoints in FastAPI
2. Connect MongoDB database
3. Add file upload/parsing
4. Implement ATS scoring
5. Add AI suggestions

### Enhancements

1. Add multiple resume templates
2. Implement PDF export
3. Add ATS optimization engine
4. Integrate AI suggestions
5. Add user authentication

## 📚 Documentation

### Quick References

- [Frontend Setup Guide](./FRONTEND_SETUP.md) - Detailed setup and configuration
- [Project Overview](./PROJECT_OVERVIEW.md) - Complete project structure
- [Frontend README](./frontend/README.md) - Frontend documentation

### Understanding the Code

**App.jsx** - Main component routing to Dashboard or ResumeBuilder

**ResumeBuilder.jsx** - Manages wizard steps and layout

**PersonalInfoForm.jsx** - Example form component structure:

```jsx
const PersonalInfoForm = () => {
  const resume = useResumeStore((state) => state.resume);
  const updatePersonalInfo = useResumeStore((state) => state.updatePersonalInfo);

  const handleChange = (e) => {
    updatePersonalInfo({ [e.target.name]: e.target.value });
  };

  return (
    // Form JSX
  );
};
```

## 🤝 Integration with Backend

### Current Setup

- Frontend: http://localhost:3000
- Backend: http://localhost:8000
- Proxy configured in vite.config.js

### To Enable API Calls

```javascript
// In api.js, the base URL is set to:
const API_BASE_URL =
  process.env.REACT_APP_API_URL || "http://localhost:8000/api";

// Use the service:
import { resumeService } from "@/services/api";
const resumes = await resumeService.getResumes();
```

## ⚡ Performance Features

- **Vite** for fast build and HMR
- **Code splitting** for smaller bundles
- **Lazy loading** ready (use React.lazy)
- **Responsive images** optimization ready
- **CSS optimization** via Tailwind

## 🔍 Debugging Tips

### Check Console

```javascript
// See current state in console
console.log(useResumeStore.getState());
```

### React DevTools

- Install React DevTools browser extension
- Inspect components and props
- Track state changes

### Network Tab

- See API calls
- Check request/response
- Monitor performance

## 🎓 Learning Resources

- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Zustand](https://github.com/pmndrs/zustand)
- [Vite Guide](https://vitejs.dev)

## ❓ Troubleshooting

### Port 3000 Already in Use

```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9
```

### Dependencies Issue

```bash
rm -rf node_modules package-lock.json
npm install
```

### Module Not Found

```bash
# Ensure you're in the frontend directory
cd frontend
npm install
```

## 🎉 Summary

You now have a **professional, modern resume builder frontend** that:

- ✅ Has a beautiful, responsive UI
- ✅ Includes all necessary components
- ✅ Is ready to connect with your backend
- ✅ Follows best practices and standards
- ✅ Is fully documented

## 🚀 Ready to Launch!

```bash
# Terminal 1: Frontend
cd frontend
npm install
npm run dev

# Terminal 2: Backend
cd backend
python app/main.py

# Terminal 3: MongoDB (if not running as service)
# Already running in the background
```

**Visit http://localhost:3000 and start building resumes!** 🎯

---

**Questions?** Check the detailed setup guides or project documentation.
