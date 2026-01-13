import PyPDF2
from docx import Document
import re
from typing import Dict, List, Any, Optional
import logging

logger = logging.getLogger(__name__)

class TextExtractor:
    """Extract text from PDF and DOCX files"""
    
    @staticmethod
    def extract_from_pdf(file_path: str) -> str:
        """Extract text from PDF file"""
        text = ""
        try:
            with open(file_path, 'rb') as file:
                pdf_reader = PyPDF2.PdfReader(file)
                for page in pdf_reader.pages:
                    text += page.extract_text() + "\n"
        except Exception as e:
            raise Exception(f"Error extracting from PDF: {str(e)}")
        return text

    @staticmethod
    def extract_from_docx(file_path: str) -> str:
        """Extract text from DOCX file"""
        text = ""
        try:
            doc = Document(file_path)
            for paragraph in doc.paragraphs:
                text += paragraph.text + "\n"
            for table in doc.tables:
                for row in table.rows:
                    for cell in row.cells:
                        text += cell.text + " "
                    text += "\n"
        except Exception as e:
            raise Exception(f"Error extracting from DOCX: {str(e)}")
        return text

    @staticmethod
    def extract_text(file_path: str, file_type: str) -> str:
        """Extract text based on file type"""
        if file_type == 'pdf':
            return TextExtractor.extract_from_pdf(file_path)
        elif file_type in ['docx', 'doc']:
            return TextExtractor.extract_from_docx(file_path)
        else:
            raise ValueError(f"Unsupported file type: {file_type}")


class ResumeParser:
    """Advanced resume text parser with improved extraction accuracy"""
    
    # Regex patterns for extraction
    EMAIL_PATTERN = r'[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}'
    PHONE_PATTERN = r'(\+?1?)[-.\s]?(\(?\d{3}\)?)?[-.\s]?\d{3}[-.\s]?\d{4}'
    LINKEDIN_PATTERN = r'linkedin\.com/in/[\w-]+'
    GITHUB_PATTERN = r'github\.com/[\w-]+'
    
    # Section headers
    SECTION_HEADERS = {
        'experience': r'(?:professional\s+)?experience|employment|work\s+history|career|positions?',
        'education': r'education|academic|university|college|school|qualifications',
        'skills': r'technical\s+skills|skills?|competencies|expertise|proficiencies',
        'projects': r'projects?|portfolio|implementations?|developments?',
        'certifications': r'certifications?|certificates?|licenses?',
    }
    
    # Job title keywords
    JOB_KEYWORDS = {
        'engineer': r'\b(software|senior|junior|lead|principal|staff|cloud|data|qa|devops|backend|frontend|full.?stack)\s*engineer',
        'developer': r'\b(software|senior|junior|web|mobile|full.?stack|backend|frontend)\s*developer',
        'analyst': r'\b(data|business|systems?|it)\s*analyst',
        'manager': r'\b(project|product|program|engineering|team)\s*manager',
    }
    
    # Education keywords
    DEGREE_KEYWORDS = {
        'phd': r'\bph\.?d|doctorate',
        'masters': r'\bm\.?s|masters?|m\.?a',
        'bachelors': r'\bb\.?s|bachelor|b\.?a',
        'associate': r'\bassociate',
        'diploma': r'\bdiploma',
    }
    
    # Technical skills database
    TECH_SKILLS = {
        'programmingLanguages': [
            'Python', 'Java', 'JavaScript', 'TypeScript', 'C++', 'C#', 'Go', 'Rust',
            'PHP', 'Ruby', 'Swift', 'Kotlin', 'Scala', 'R', 'MATLAB', 'VB.NET',
        ],
        'frameworksLibraries': [
            'React', 'Vue.js', 'Angular', 'Django', 'Flask', 'FastAPI', 'Spring',
            'Express.js', 'Next.js', 'Gatsby', 'NestJS', 'ASP.NET', 'Laravel',
        ],
        'databases': [
            'MySQL', 'PostgreSQL', 'MongoDB', 'Oracle', 'SQL Server', 'SQLite',
            'Redis', 'Elasticsearch', 'Cassandra', 'DynamoDB', 'Firebase',
        ],
        'toolsPlatforms': [
            'Docker', 'Kubernetes', 'Jenkins', 'Git', 'GitHub', 'GitLab',
            'Jira', 'Linux', 'Windows', 'Maven', 'Gradle', 'NPM',
        ],
        'cloudDevOps': [
            'AWS', 'Azure', 'Google Cloud', 'GCP', 'Heroku', 'CI/CD',
            'Terraform', 'Ansible', 'EC2', 'S3', 'Lambda',
        ],
        'coreConcepts': [
            'OOP', 'Design Patterns', 'SOLID', 'REST APIs', 'GraphQL',
            'Microservices', 'Agile', 'Scrum', 'Testing', 'Security',
        ]
    }
    
    def __init__(self, text: str):
        self.text = text
        self.text_lower = text.lower()
        self.lines = text.split('\n')
        self.confidence_score = 0.0
        
        # Log input
        logger.info(f"📄 ResumeParser initialized")
        logger.info(f"   Text length: {len(text)} characters")
        logger.info(f"   Lines: {len(self.lines)} lines")
        logger.debug(f"   First 500 chars: {text[:500]}")

    def parse(self) -> Dict[str, Any]:
        """Parse resume text and extract all sections"""
        try:
            logger.info(f"🔍 Starting resume parsing. Text length: {len(self.text)} chars")
            
            result = {
                'personalInfo': self._extract_personal_info(),
                'experience': self._extract_experience(),
                'education': self._extract_education(),
                'technicalSkills': self._extract_technical_skills(),
                'projects': self._extract_projects(),
                'certifications': self._extract_certifications(),
                'softSkills': self._extract_soft_skills(),
                'languages': self._extract_languages(),
                'additionalInfo': self._extract_additional_info(),
                'extractionConfidence': self.confidence_score,
            }
            
            logger.info(f"✅ Parsing complete. Confidence: {self.confidence_score}")
            logger.info(f"   - Personal: {len(result.get('personalInfo', {}))} fields")
            logger.info(f"   - Experience: {len(result.get('experience', []))} entries")
            logger.info(f"   - Education: {len(result.get('education', []))} entries")
            logger.info(f"   - Tech Skills: {sum(len(v) for v in result.get('technicalSkills', {}).values())} items")
            logger.info(f"   - Projects: {len(result.get('projects', []))} entries")
            
            return result
        except Exception as e:
            logger.error(f"❌ Parse error: {str(e)}", exc_info=True)
            return {
                'error': str(e),
                'personalInfo': {},
                'experience': [],
                'education': [],
                'technicalSkills': {},
                'extractionConfidence': 0.0
            }

    def _extract_personal_info(self) -> Dict[str, Any]:
        """Extract personal information"""
        info = {}
        
        # Email
        email_match = re.search(self.EMAIL_PATTERN, self.text)
        if email_match:
            info['email'] = email_match.group()
            logger.debug(f"  Found email: {info['email']}")
        
        # Phone
        phone_match = re.search(self.PHONE_PATTERN, self.text)
        if phone_match:
            info['phone'] = phone_match.group()
            logger.debug(f"  Found phone: {info['phone']}")
        
        # Full name (usually first meaningful line)
        name = self._extract_name()
        if name:
            info['fullName'] = name
            logger.debug(f"  Found name: {name}")
            self.confidence_score += 0.15
        
        # Location
        location = self._extract_location()
        if location:
            info['location'] = location
            logger.debug(f"  Found location: {location}")
        
        # LinkedIn
        linkedin_match = re.search(self.LINKEDIN_PATTERN, self.text, re.IGNORECASE)
        if linkedin_match:
            info['linkedinUrl'] = 'https://' + linkedin_match.group()
            logger.debug(f"  Found LinkedIn")
        
        # GitHub
        github_match = re.search(self.GITHUB_PATTERN, self.text, re.IGNORECASE)
        if github_match:
            info['githubUrl'] = 'https://' + github_match.group()
            logger.debug(f"  Found GitHub")
        
        logger.info(f"✓ Personal Info extracted: {list(info.keys())}")
        return info
    
    def _extract_name(self) -> Optional[str]:
        """Extract full name from first non-empty line"""
        for i, line in enumerate(self.lines):
            line = line.strip()
            if line and len(line) > 2 and len(line) < 100:
                if '@' not in line and not re.match(self.PHONE_PATTERN, line):
                    logger.debug(f"  Extracting name from line {i}: '{line}'")
                    return line
        logger.debug(f"  No name found in {len(self.lines)} lines")
        return None
    
    def _extract_location(self) -> Optional[str]:
        """Extract location using common patterns"""
        location_patterns = [
            r'(?:based\s+in|located\s+in|location|city)[\s:]*([^,\n]+(?:,\s*[A-Z]{2})?)',
            r'([A-Za-z\s]+,\s*[A-Z]{2}(?:\s*\d{5})?)',
        ]
        
        for pattern in location_patterns:
            match = re.search(pattern, self.text, re.IGNORECASE)
            if match:
                return match.group(1).strip()
        return None
    
    def _extract_experience(self) -> List[Dict[str, Any]]:
        """Extract work experience"""
        experiences = []
        
        # Find experience section
        exp_section = self._find_section('experience')
        if not exp_section:
            logger.info("✗ Experience section not found")
            return experiences
        
        logger.info(f"✓ Experience section found ({len(exp_section)} chars)")
        
        # Split into entries
        entries = self._split_section_entries(exp_section)
        logger.info(f"  Found {len(entries)} experience entries")
        
        for idx, entry in enumerate(entries):
            exp = {}
            
            # Extract role title
            role = self._extract_role_title(entry)
            if role:
                exp['roleTitle'] = role
                logger.debug(f"    [{idx}] Role: {role}")
            
            # Extract company
            company = self._extract_company(entry)
            if company:
                exp['company'] = company
                logger.debug(f"    [{idx}] Company: {company}")
            
            # Extract dates
            dates = self._extract_dates(entry)
            if dates:
                exp['startDate'] = dates.get('start')
                exp['endDate'] = dates.get('end')
                logger.debug(f"    [{idx}] Dates: {dates.get('start')} to {dates.get('end')}")
            
            # Extract responsibilities
            resp = self._extract_responsibilities(entry)
            if resp:
                exp['keyResponsibilities'] = resp
            
            # Extract technologies
            tech = self._extract_technologies(entry)
            if tech:
                exp['technologiesUsed'] = ', '.join(tech)
            
            if exp:
                experiences.append(exp)
        
        if len(experiences) > 0:
            self.confidence_score += 0.25
        
        return experiences

    def _extract_education(self) -> List[Dict[str, Any]]:
        """Extract education information"""
        education = []
        
        edu_section = self._find_section('education')
        if not edu_section:
            return education
        
        entries = self._split_section_entries(edu_section)
        
        for entry in entries:
            edu = {}
            
            # Extract degree
            degree = self._extract_degree(entry)
            if degree:
                edu['degree'] = degree['degree']
                edu['specialization'] = degree.get('specialization')
            
            # Extract university
            uni = self._extract_university(entry)
            if uni:
                edu['university'] = uni
            
            # Extract graduation date
            dates = self._extract_dates(entry)
            if dates:
                edu['graduationDate'] = dates.get('end') or dates.get('start')
            
            # Extract CGPA if present
            cgpa = re.search(r'(?:cgpa|gpa|grade)[\s:]*([0-9.]+)', entry, re.IGNORECASE)
            if cgpa:
                edu['cgpaPercentage'] = cgpa.group(1)
            
            if edu:
                education.append(edu)
        
        if len(education) > 0:
            self.confidence_score += 0.2
        
        return education

    def _extract_technical_skills(self) -> Dict[str, List[str]]:
        """Extract technical skills"""
        skills = {
            'programmingLanguages': [],
            'frameworksLibraries': [],
            'databases': [],
            'toolsPlatforms': [],
            'cloudDevOps': [],
            'coreConcepts': []
        }
        
        # Search entire resume for skill mentions
        for category, skill_list in self.TECH_SKILLS.items():
            for skill in skill_list:
                if re.search(r'\b' + re.escape(skill) + r'\b', self.text, re.IGNORECASE):
                    skills[category].append(skill)
        
        # Add confidence for each found skill
        total_found = sum(len(v) for v in skills.values())
        if total_found > 0:
            self.confidence_score += min(0.25, total_found * 0.02)
            logger.info(f"✓ Technical skills extracted: {total_found} total skills found")
        else:
            logger.info(f"✗ Technical skills: none found")
        
        return skills
    
    def _extract_projects(self) -> List[Dict[str, Any]]:
        """Extract projects section"""
        projects = []
        proj_section = self._find_section('projects')
        
        if proj_section:
            entries = self._split_section_entries(proj_section)
            for entry in entries:
                proj = {}
                
                lines = entry.strip().split('\n')
                if lines:
                    proj['projectName'] = lines[0].strip().lstrip('•').strip()
                    proj['description'] = '\n'.join(lines[1:]).strip() if len(lines) > 1 else ''
                
                # Extract technologies
                tech = self._extract_technologies(entry)
                if tech:
                    proj['technologies'] = ', '.join(tech)
                
                if proj:
                    projects.append(proj)
        
        return projects
    
    def _extract_certifications(self) -> List[Dict[str, Any]]:
        """Extract certifications"""
        certs = []
        cert_section = self._find_section('certifications')
        
        if cert_section:
            entries = self._split_section_entries(cert_section)
            for entry in entries:
                cert = {}
                lines = entry.strip().split('\n')
                if lines:
                    cert['certificationName'] = lines[0].strip().lstrip('•').strip()
                    
                    if len(lines) > 1:
                        rest = ' '.join(lines[1:])
                        org_match = re.search(r'(?:from|by|issued by)?\s*([^,\n]+)', rest)
                        if org_match:
                            cert['issuingOrganization'] = org_match.group(1).strip()
                
                if cert:
                    certs.append(cert)
        
        return certs
    
    def _extract_soft_skills(self) -> List[Dict[str, Any]]:
        """Extract soft skills"""
        soft_skills = []
        soft_skill_keywords = [
            'leadership', 'communication', 'teamwork', 'problem solving',
            'time management', 'critical thinking', 'creativity', 'adaptability',
        ]
        
        for skill in soft_skill_keywords:
            if re.search(r'\b' + skill + r'\b', self.text_lower):
                soft_skills.append({'skillName': skill.title()})
        
        return soft_skills
    
    def _extract_languages(self) -> List[Dict[str, Any]]:
        """Extract languages"""
        languages = []
        lang_patterns = {
            'English': r'\benglish\b',
            'Spanish': r'\bspanish\b',
            'French': r'\bfrench\b',
            'German': r'\bgerman\b',
            'Mandarin': r'\bmandarin\b',
        }
        
        for lang, pattern in lang_patterns.items():
            if re.search(pattern, self.text_lower):
                languages.append({'languageName': lang})
        
        return languages
    
    def _extract_additional_info(self) -> str:
        """Extract any additional information"""
        summary_patterns = [
            r'(?:professional\s+summary|career\s+objective|about\s+me|summary)\s*:?\s*(.*?)(?=\n\n|experience|education|skills|$)',
        ]
        
        for pattern in summary_patterns:
            match = re.search(pattern, self.text, re.IGNORECASE | re.DOTALL)
            if match:
                content = match.group(1) if match.group(1) else match.group(0)
                if content:
                    return content.strip()[:500]
        
        return ""
    
    # ========================
    # Helper Methods
    # ========================
    
    def _find_section(self, section_name: str) -> Optional[str]:
        """Find a resume section by name"""
        pattern = self.SECTION_HEADERS.get(section_name, section_name)
        
        for i, line in enumerate(self.lines):
            if re.search(pattern, line, re.IGNORECASE):
                logger.debug(f"  Found '{section_name}' section at line {i}: {line.strip()}")
                section_content = []
                for j in range(i + 1, len(self.lines)):
                    line = self.lines[j]
                    if re.search(r'(?:' + '|'.join(self.SECTION_HEADERS.values()) + r')', line, re.IGNORECASE):
                        break
                    section_content.append(line)
                
                return '\n'.join(section_content)
        
        logger.debug(f"  Section '{section_name}' not found")
        return None
    
    def _split_section_entries(self, section_text: str) -> List[str]:
        """Split a section into individual entries"""
        entries = re.split(r'^\s*[•\-*]\s*|\n\n+', section_text, flags=re.MULTILINE)
        return [e.strip() for e in entries if e.strip()]
    
    def _extract_role_title(self, text: str) -> Optional[str]:
        """Extract job title from employment text"""
        for keyword, pattern in self.JOB_KEYWORDS.items():
            match = re.search(pattern, text, re.IGNORECASE)
            if match:
                return match.group().strip()
        
        first_line = text.strip().split('\n')[0]
        if first_line and len(first_line) < 100:
            return first_line
        
        return None
    
    def _extract_company(self, text: str) -> Optional[str]:
        """Extract company name"""
        patterns = [
            r'(?:at|company|employer|worked at)\s+([^,\n]+)',
            r'([A-Z][a-zA-Z\s&]+(?:Inc|Corp|Ltd|LLC|Ltd\.|Inc\.|Corp\.))',
        ]
        
        for pattern in patterns:
            match = re.search(pattern, text, re.IGNORECASE)
            if match:
                return match.group(1).strip()
        
        return None
    
    def _extract_dates(self, text: str) -> Optional[Dict[str, str]]:
        """Extract start and end dates"""
        dates = {}
        
        date_pattern = r'(\d{4}|\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec))\s*-\s*(\d{4}|Present|Current|\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec))'
        
        matches = re.findall(date_pattern, text, re.IGNORECASE)
        if matches:
            dates['start'] = matches[0][0].strip()
            dates['end'] = matches[0][1].strip()
        
        return dates if dates else None
    
    def _extract_responsibilities(self, text: str) -> Optional[str]:
        """Extract job responsibilities"""
        responsibility_lines = []
        for line in text.split('\n'):
            line = line.strip()
            if line.startswith('•') or line.startswith('-') or line.startswith('*'):
                responsibility_lines.append(line.lstrip('•-* '))
        
        if responsibility_lines:
            return ' '.join(responsibility_lines)
        
        return None
    
    def _extract_technologies(self, text: str) -> List[str]:
        """Extract technology mentions from text"""
        techs = []
        all_skills = []
        
        for skill_list in self.TECH_SKILLS.values():
            all_skills.extend(skill_list)
        
        for skill in set(all_skills):
            if re.search(r'\b' + re.escape(skill) + r'\b', text, re.IGNORECASE):
                techs.append(skill)
        
        return techs
    
    def _extract_degree(self, text: str) -> Optional[Dict[str, str]]:
        """Extract degree information"""
        for degree_type, pattern in self.DEGREE_KEYWORDS.items():
            match = re.search(pattern, text, re.IGNORECASE)
            if match:
                spec_pattern = r'(?:in|of)\s+([^,\n]+)'
                spec_match = re.search(spec_pattern, text, re.IGNORECASE)
                
                return {
                    'degree': degree_type.title(),
                    'specialization': spec_match.group(1).strip() if spec_match else None
                }
        
        return None
    
    def _extract_university(self, text: str) -> Optional[str]:
        """Extract university/school name"""
        uni_patterns = [
            r'(?:from|at|university|college)\s+([^,\n]+(?:University|College|Institute|School)?)',
            r'([A-Z][a-zA-Z\s]+(?:University|College|Institute|School))',
        ]
        
        for pattern in uni_patterns:
            match = re.search(pattern, text, re.IGNORECASE)
            if match:
                return match.group(1).strip()
        
        return None
