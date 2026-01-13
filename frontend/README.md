# ResumeMaster Frontend

A modern, professional resume builder frontend built with React, Vite, and Tailwind CSS.

## Features

- ✨ **AI-Powered Resume Building** - Create professional resumes with AI suggestions
- 🎨 **Modern UI** - Clean and intuitive user interface
- 📱 **Responsive Design** - Works seamlessly on all devices
- 👀 **Live Preview** - See your resume update in real-time
- 📊 **ATS Optimization** - Ensure your resume passes Applicant Tracking Systems
- 📥 **Multiple Export Formats** - Download as PDF, DOCX, and more
- 🎯 **Job Matching** - Optimize your resume for specific job postings

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Zustand** - State management
- **Axios** - HTTP client
- **React Icons** - Icon library

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── common/         # Common components (Button, Card, etc.)
│   ├── layout/         # Layout components
│   └── resume/         # Resume-specific components
├── pages/              # Page components
├── services/           # API services
├── store/              # State management (Zustand)
├── styles/             # CSS files
├── utils/              # Utility functions
├── App.jsx             # Main app component
└── main.jsx            # Entry point
```

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# or with yarn
yarn install
```

### Development

```bash
# Start development server
npm run dev

# The app will be available at http://localhost:3000
```

### Building

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## Components

### Resume Builder Components

- **PersonalInfoForm** - Collect personal information
- **ExperienceForm** - Add work experience
- **EducationForm** - Add educational background
- **SkillsForm** - Add skills with categories
- **ResumePreview** - Live preview of the resume

### Common Components

- **Button** - Reusable button component
- **Card** - Card container
- **Spinner** - Loading spinner
- **Toast** - Notification toast
- **Modal** - Modal dialog

## API Integration

The frontend integrates with the backend API at `http://localhost:8000/api`. 

Key endpoints:
- `POST /api/resumes` - Create resume
- `GET /api/resumes` - Get all resumes
- `PUT /api/resumes/:id` - Update resume
- `DELETE /api/resumes/:id` - Delete resume
- `GET /api/resumes/:id/download` - Download resume
- `GET /api/resumes/:id/ats-score` - Get ATS score
- `POST /api/resumes/:id/analyze-job` - Analyze for job

## State Management

Using Zustand for state management. Main store: `resumeStore.js`

```javascript
import useResumeStore from '@/store/resumeStore';

const resume = useResumeStore((state) => state.resume);
const updatePersonalInfo = useResumeStore((state) => state.updatePersonalInfo);
```

## Environment Variables

Create a `.env` file in the root:

```
VITE_API_URL=http://localhost:8000/api
```

## Styling

- **Tailwind CSS** for utility-first styling
- **Custom CSS** in `src/styles/index.css`
- **Responsive** design with mobile-first approach

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Code splitting with Vite
- Lazy loading of components
- Optimized bundle size
- Fast hot module replacement (HMR)

## Future Enhancements

- [ ] Multiple resume templates
- [ ] PDF export with custom layouts
- [ ] Job description matching AI
- [ ] Cover letter generator
- [ ] User authentication
- [ ] Resume analytics dashboard
- [ ] Collaboration features

## Contributing

Pull requests are welcome! Please follow the existing code style.

## License

MIT License

## Support

For issues and questions, please contact the development team.
