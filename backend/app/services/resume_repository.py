from typing import List, Optional, Dict, Any
from datetime import datetime
from bson import ObjectId
from app.db.mongodb import mongodb
from app.models.resume import StoredResume, ExtractedResumeData

class ResumeRepository:
    """Handle all resume database operations"""
    
    @staticmethod
    async def save_resume(
        file_name: str,
        file_type: str,
        extracted_data: Dict[str, Any],
        user_id: Optional[str] = None
    ) -> str:
        """
        Save extracted resume to MongoDB
        
        Args:
            file_name: Original filename
            file_type: File extension (pdf, docx, doc)
            extracted_data: Parsed resume data
            user_id: Optional user ID for tracking
        
        Returns:
            Resume ID (MongoDB ObjectId as string)
        """
        try:
            db = mongodb.get_database()
            resumes_collection = db["resumes"]
            
            # Prepare document
            document = {
                "userId": user_id,
                "fileName": file_name,
                "fileType": file_type,
                "uploadedAt": datetime.utcnow(),
                "extractedData": extracted_data,
                "metadata": {
                    "fileSize": 0,
                    "processingTime": 0,
                    "extractionAccuracy": extracted_data.get('extractionConfidence', 0),
                },
                "isProcessed": True,
                "processingErrors": []
            }
            
            # Insert and return ID
            result = await resumes_collection.insert_one(document)
            return str(result.inserted_id)
        
        except Exception as e:
            raise Exception(f"Error saving resume to database: {str(e)}")
    
    @staticmethod
    async def get_resume(resume_id: str) -> Optional[Dict[str, Any]]:
        """Retrieve resume by ID"""
        try:
            db = mongodb.get_database()
            resumes_collection = db["resumes"]
            
            # Convert string ID to ObjectId
            obj_id = ObjectId(resume_id)
            resume = await resumes_collection.find_one({"_id": obj_id})
            
            if resume:
                resume['id'] = str(resume['_id'])
                del resume['_id']
            
            return resume
        
        except Exception as e:
            raise Exception(f"Error retrieving resume: {str(e)}")
    
    @staticmethod
    async def get_user_resumes(user_id: str, limit: int = 10) -> List[Dict[str, Any]]:
        """Get all resumes for a user"""
        try:
            db = mongodb.get_database()
            resumes_collection = db["resumes"]
            
            # Find resumes for user, sorted by upload date (newest first)
            cursor = resumes_collection.find(
                {"userId": user_id}
            ).sort("uploadedAt", -1).limit(limit)
            
            resumes = []
            async for resume in cursor:
                resume['id'] = str(resume['_id'])
                del resume['_id']
                resumes.append(resume)
            
            return resumes
        
        except Exception as e:
            raise Exception(f"Error retrieving user resumes: {str(e)}")
    
    @staticmethod
    async def update_resume(
        resume_id: str,
        extracted_data: Dict[str, Any]
    ) -> bool:
        """Update resume with new extracted data"""
        try:
            db = mongodb.get_database()
            resumes_collection = db["resumes"]
            
            obj_id = ObjectId(resume_id)
            
            result = await resumes_collection.update_one(
                {"_id": obj_id},
                {
                    "$set": {
                        "extractedData": extracted_data,
                        "updatedAt": datetime.utcnow(),
                        "metadata.extractionAccuracy": extracted_data.get('extractionConfidence', 0)
                    }
                }
            )
            
            return result.modified_count > 0
        
        except Exception as e:
            raise Exception(f"Error updating resume: {str(e)}")
    
    @staticmethod
    async def delete_resume(resume_id: str) -> bool:
        """Delete resume from database"""
        try:
            db = mongodb.get_database()
            resumes_collection = db["resumes"]
            
            obj_id = ObjectId(resume_id)
            result = await resumes_collection.delete_one({"_id": obj_id})
            
            return result.deleted_count > 0
        
        except Exception as e:
            raise Exception(f"Error deleting resume: {str(e)}")
    
    @staticmethod
    async def search_resumes(
        user_id: str,
        search_query: str
    ) -> List[Dict[str, Any]]:
        """Search resumes by file name or extracted content"""
        try:
            db = mongodb.get_database()
            resumes_collection = db["resumes"]
            
            # Search in fileName and extractedData fields
            cursor = resumes_collection.find(
                {
                    "userId": user_id,
                    "$or": [
                        {"fileName": {"$regex": search_query, "$options": "i"}},
                        {"extractedData.personalInfo.fullName": {"$regex": search_query, "$options": "i"}},
                        {"extractedData.personalInfo.email": {"$regex": search_query, "$options": "i"}},
                    ]
                }
            ).sort("uploadedAt", -1)
            
            resumes = []
            async for resume in cursor:
                resume['id'] = str(resume['_id'])
                del resume['_id']
                resumes.append(resume)
            
            return resumes
        
        except Exception as e:
            raise Exception(f"Error searching resumes: {str(e)}")
    
    @staticmethod
    async def get_extraction_stats(resume_id: str) -> Dict[str, Any]:
        """Get extraction statistics for a resume"""
        try:
            db = mongodb.get_database()
            resumes_collection = db["resumes"]
            
            obj_id = ObjectId(resume_id)
            resume = await resumes_collection.find_one(
                {"_id": obj_id},
                {
                    "extractedData": 1,
                    "metadata": 1,
                    "fileName": 1
                }
            )
            
            if not resume:
                return {}
            
            extracted = resume.get("extractedData", {})
            
            stats = {
                "resumeId": str(resume["_id"]),
                "fileName": resume.get("fileName"),
                "overallConfidence": extracted.get("extractionConfidence", 0),
                "personalInfoFound": bool(extracted.get("personalInfo")),
                "experienceCount": len(extracted.get("experience", [])),
                "educationCount": len(extracted.get("education", [])),
                "skillsCount": sum(
                    len(v) for v in extracted.get("technicalSkills", {}).values()
                ),
                "projectsCount": len(extracted.get("projects", [])),
                "certificationsCount": len(extracted.get("certifications", [])),
            }
            
            return stats
        
        except Exception as e:
            raise Exception(f"Error getting extraction stats: {str(e)}")
    
    @staticmethod
    async def bulk_insert_resumes(
        resumes_data: List[Dict[str, Any]]
    ) -> List[str]:
        """Insert multiple resumes at once"""
        try:
            db = mongodb.get_database()
            resumes_collection = db["resumes"]
            
            # Add upload timestamp to all
            for resume in resumes_data:
                if "uploadedAt" not in resume:
                    resume["uploadedAt"] = datetime.utcnow()
            
            result = await resumes_collection.insert_many(resumes_data)
            
            return [str(id) for id in result.inserted_ids]
        
        except Exception as e:
            raise Exception(f"Error bulk inserting resumes: {str(e)}")
