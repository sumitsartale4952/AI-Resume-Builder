from typing import List, Optional, Dict, Any
from datetime import datetime
from pydantic import BaseModel, Field, EmailStr
from bson import ObjectId

# ========================
# Request/Response Schemas
# ========================

class PersonalInfoSchema(BaseModel):
    """Personal information section"""
    fullName: Optional[str] = None
    email: Optional[EmailStr] = None
    phone: Optional[str] = None
    location: Optional[str] = None
    linkedinUrl: Optional[str] = None
    githubUrl: Optional[str] = None
    summary: Optional[str] = None

    class Config:
        json_schema_extra = {
            "example": {
                "fullName": "John Doe",
                "email": "john@example.com",
                "phone": "+1-234-567-8900",
                "location": "San Francisco, CA",
                "linkedinUrl": "https://linkedin.com/in/johndoe",
                "githubUrl": "https://github.com/johndoe",
                "summary": "Experienced software engineer..."
            }
        }


class ExperienceSchema(BaseModel):
    """Single experience/job entry"""
    id: Optional[str] = None
    roleTitle: Optional[str] = None
    company: Optional[str] = None
    location: Optional[str] = None
    startDate: Optional[str] = None  # YYYY-MM format
    endDate: Optional[str] = None  # YYYY-MM format or "Present"
    keyResponsibilities: Optional[str] = None
    technologiesUsed: Optional[str] = None

    class Config:
        json_schema_extra = {
            "example": {
                "id": "exp_1",
                "roleTitle": "Senior Software Engineer",
                "company": "Tech Corp",
                "location": "San Francisco, CA",
                "startDate": "2021-01",
                "endDate": "Present",
                "keyResponsibilities": "Led team of engineers...",
                "technologiesUsed": "React, Python, AWS"
            }
        }


class EducationSchema(BaseModel):
    """Single education entry"""
    id: Optional[str] = None
    degree: Optional[str] = None  # B.S., M.S., Ph.D., etc.
    specialization: Optional[str] = None  # Major/Field of study
    university: Optional[str] = None
    location: Optional[str] = None
    graduationDate: Optional[str] = None  # YYYY-MM format
    cgpaPercentage: Optional[str] = None

    class Config:
        json_schema_extra = {
            "example": {
                "id": "edu_1",
                "degree": "B.S.",
                "specialization": "Computer Science",
                "university": "UC Berkeley",
                "location": "Berkeley, CA",
                "graduationDate": "2021-05",
                "cgpaPercentage": "3.8"
            }
        }


class TechnicalSkillsSchema(BaseModel):
    """Technical skills organized by category"""
    programmingLanguages: Optional[List[str]] = []
    frameworksLibraries: Optional[List[str]] = []
    databases: Optional[List[str]] = []
    toolsPlatforms: Optional[List[str]] = []
    cloudDevOps: Optional[List[str]] = []
    coreConcepts: Optional[List[str]] = []

    class Config:
        json_schema_extra = {
            "example": {
                "programmingLanguages": ["Python", "JavaScript", "Java"],
                "frameworksLibraries": ["React", "Django", "FastAPI"],
                "databases": ["MongoDB", "PostgreSQL"],
                "toolsPlatforms": ["Docker", "Git", "Linux"],
                "cloudDevOps": ["AWS", "Docker", "Kubernetes"],
                "coreConcepts": ["OOP", "Design Patterns", "REST APIs"]
            }
        }


class ProjectSchema(BaseModel):
    """Single project entry"""
    id: Optional[str] = None
    projectName: Optional[str] = None
    description: Optional[str] = None
    technologies: Optional[str] = None
    link: Optional[str] = None
    startDate: Optional[str] = None
    endDate: Optional[str] = None

    class Config:
        json_schema_extra = {
            "example": {
                "id": "proj_1",
                "projectName": "E-Commerce Platform",
                "description": "Full-stack e-commerce application...",
                "technologies": "React, Node.js, MongoDB",
                "link": "https://github.com/user/project",
                "startDate": "2023-01",
                "endDate": "2023-06"
            }
        }


class CertificationSchema(BaseModel):
    """Single certification entry"""
    id: Optional[str] = None
    certificationName: Optional[str] = None
    issuingOrganization: Optional[str] = None
    issueDate: Optional[str] = None
    expiryDate: Optional[str] = None
    credentialId: Optional[str] = None
    credentialUrl: Optional[str] = None

    class Config:
        json_schema_extra = {
            "example": {
                "id": "cert_1",
                "certificationName": "AWS Solutions Architect Associate",
                "issuingOrganization": "Amazon Web Services",
                "issueDate": "2023-01",
                "expiryDate": "2026-01",
                "credentialId": "ABC123",
                "credentialUrl": "https://aws.amazon.com/verification"
            }
        }


class SoftSkillSchema(BaseModel):
    """Single soft skill entry"""
    id: Optional[str] = None
    skillName: Optional[str] = None
    proficiency: Optional[str] = None  # Beginner, Intermediate, Advanced, Expert

    class Config:
        json_schema_extra = {
            "example": {
                "id": "soft_1",
                "skillName": "Leadership",
                "proficiency": "Advanced"
            }
        }


class LanguageSchema(BaseModel):
    """Single language entry"""
    id: Optional[str] = None
    languageName: Optional[str] = None
    proficiency: Optional[str] = None  # Beginner, Intermediate, Advanced, Fluent, Native

    class Config:
        json_schema_extra = {
            "example": {
                "id": "lang_1",
                "languageName": "English",
                "proficiency": "Native"
            }
        }


class HackathonSchema(BaseModel):
    """Single hackathon entry"""
    id: Optional[str] = None
    hackathonName: Optional[str] = None
    eventDate: Optional[str] = None
    achievement: Optional[str] = None
    technologiesUsed: Optional[str] = None

    class Config:
        json_schema_extra = {
            "example": {
                "id": "hack_1",
                "hackathonName": "TechCrunch Disrupt 2023",
                "eventDate": "2023-09",
                "achievement": "Won 1st Place in AI Category",
                "technologiesUsed": "Python, TensorFlow, React"
            }
        }


class AwardSchema(BaseModel):
    """Single award entry"""
    id: Optional[str] = None
    awardName: Optional[str] = None
    awardedBy: Optional[str] = None
    awardDate: Optional[str] = None
    description: Optional[str] = None

    class Config:
        json_schema_extra = {
            "example": {
                "id": "award_1",
                "awardName": "Employee of the Year",
                "awardedBy": "Tech Corp",
                "awardDate": "2023-12",
                "description": "Recognized for outstanding contributions..."
            }
        }


class PublicationSchema(BaseModel):
    """Single publication entry"""
    id: Optional[str] = None
    publicationTitle: Optional[str] = None
    publisher: Optional[str] = None
    publicationDate: Optional[str] = None
    link: Optional[str] = None
    description: Optional[str] = None

    class Config:
        json_schema_extra = {
            "example": {
                "id": "pub_1",
                "publicationTitle": "Machine Learning Best Practices",
                "publisher": "TechBlog",
                "publicationDate": "2023-06",
                "link": "https://techblog.com/ml-practices",
                "description": "A comprehensive guide to ML best practices..."
            }
        }


# ========================
# Extracted Resume Data
# ========================

class ExtractedResumeData(BaseModel):
    """Complete extracted resume data"""
    personalInfo: Optional[PersonalInfoSchema] = None
    experience: Optional[List[ExperienceSchema]] = []
    education: Optional[List[EducationSchema]] = []
    technicalSkills: Optional[TechnicalSkillsSchema] = None
    projects: Optional[List[ProjectSchema]] = []
    certifications: Optional[List[CertificationSchema]] = []
    softSkills: Optional[List[SoftSkillSchema]] = []
    languages: Optional[List[LanguageSchema]] = []
    hackathons: Optional[List[HackathonSchema]] = []
    awards: Optional[List[AwardSchema]] = []
    publications: Optional[List[PublicationSchema]] = []
    additionalInfo: Optional[str] = None
    extractionConfidence: Optional[float] = 0.0  # 0.0 to 1.0
    rawText: Optional[str] = None  # Original extracted text for reference

    class Config:
        json_schema_extra = {
            "example": {
                "personalInfo": {
                    "fullName": "John Doe",
                    "email": "john@example.com"
                },
                "experience": [],
                "education": [],
                "technicalSkills": {},
                "extractionConfidence": 0.85
            }
        }


# ========================
# MongoDB Document Models
# ========================

class StoredResume(BaseModel):
    """Resume document stored in MongoDB"""
    id: Optional[str] = Field(default=None, alias="_id")
    userId: Optional[str] = None  # Link to user
    fileName: str  # Original file name
    fileType: str  # pdf, docx, doc
    uploadedAt: datetime = Field(default_factory=datetime.utcnow)
    extractedData: ExtractedResumeData
    metadata: Dict[str, Any] = Field(default_factory=dict)
    isProcessed: bool = True
    processingErrors: List[str] = Field(default_factory=list)

    class Config:
        populate_by_name = True
        json_schema_extra = {
            "example": {
                "userId": "user123",
                "fileName": "john_doe_resume.pdf",
                "fileType": "pdf",
                "extractedData": {},
                "isProcessed": True
            }
        }


class ResumeResponse(BaseModel):
    """Response model for resume API calls"""
    success: bool
    message: str
    resumeId: Optional[str] = None
    data: Optional[ExtractedResumeData] = None
    processingTime: Optional[float] = None  # seconds


class ResumeListResponse(BaseModel):
    """Response for listing resumes"""
    success: bool
    count: int
    resumes: List[StoredResume]
