from fastapi import UploadFile, HTTPException
import os
from typing import Dict, Any, Optional
import time
from app.services.parsers.text_extractor import TextExtractor, ResumeParser
from app.services.resume_repository import ResumeRepository

class ResumeService:
    """Service for handling resume uploads, parsing, and database storage"""

    UPLOAD_DIR = "uploads"
    ALLOWED_EXTENSIONS = {'pdf', 'doc', 'docx'}
    MAX_FILE_SIZE = 10 * 1024 * 1024  # 10 MB

    @classmethod
    async def parse_resume(
        cls,
        file: UploadFile,
        user_id: Optional[str] = None
    ) -> Dict[str, Any]:
        """
        Upload, parse, and store resume in database
        
        Args:
            file: Uploaded file
            user_id: Optional user ID for tracking
            
        Returns:
            Dictionary with extracted resume data and resume ID
        """
        start_time = time.time()
        
        # Validate file
        cls._validate_file(file)

        # Create upload directory if it doesn't exist
        os.makedirs(cls.UPLOAD_DIR, exist_ok=True)

        # Save uploaded file temporarily
        file_path = os.path.join(cls.UPLOAD_DIR, file.filename)
        try:
            with open(file_path, 'wb') as f:
                content = await file.read()
                f.write(content)
        except Exception as e:
            raise HTTPException(status_code=400, detail=f"Error saving file: {str(e)}")

        # Extract text from file
        extracted_text = ""
        try:
            file_ext = cls._get_file_extension(file.filename)
            extracted_text = TextExtractor.extract_text(file_path, file_ext)
        except Exception as e:
            raise HTTPException(status_code=400, detail=f"Error extracting text: {str(e)}")
        finally:
            # Clean up uploaded file
            if os.path.exists(file_path):
                os.remove(file_path)

        # Parse resume
        try:
            parser = ResumeParser(extracted_text)
            parsed_data = parser.parse()
            
            # Add raw text for reference (limited)
            parsed_data['rawText'] = extracted_text[:1000] if extracted_text else ""
            
        except Exception as e:
            raise HTTPException(status_code=400, detail=f"Error parsing resume: {str(e)}")

        # Save to database
        try:
            file_ext = cls._get_file_extension(file.filename)
            resume_id = await ResumeRepository.save_resume(
                file_name=file.filename,
                file_type=file_ext,
                extracted_data=parsed_data,
                user_id=user_id
            )
            
            processing_time = time.time() - start_time
            
            return {
                'success': True,
                'message': 'Resume successfully parsed and saved',
                'resumeId': resume_id,
                'personalInfo': parsed_data.get('personalInfo'),
                'experience': parsed_data.get('experience'),
                'education': parsed_data.get('education'),
                'technicalSkills': parsed_data.get('technicalSkills'),
                'projects': parsed_data.get('projects'),
                'certifications': parsed_data.get('certifications'),
                'softSkills': parsed_data.get('softSkills'),
                'languages': parsed_data.get('languages'),
                'additionalInfo': parsed_data.get('additionalInfo'),
                'extractionConfidence': parsed_data.get('extractionConfidence', 0),
                'processingTime': round(processing_time, 2)
            }
        
        except Exception as e:
            raise HTTPException(
                status_code=500,
                detail=f"Error saving resume to database: {str(e)}"
            )

    @staticmethod
    def _validate_file(file: UploadFile) -> None:
        """Validate uploaded file"""
        if not file or not file.filename:
            raise HTTPException(status_code=400, detail="No file provided")

        # Check file extension
        file_ext = ResumeService._get_file_extension(file.filename)
        if file_ext not in ResumeService.ALLOWED_EXTENSIONS:
            raise HTTPException(
                status_code=400,
                detail=f"File type not allowed. Allowed types: {', '.join(ResumeService.ALLOWED_EXTENSIONS)}"
            )

    @staticmethod
    def _get_file_extension(filename: str) -> str:
        """Get file extension"""
        return filename.rsplit('.', 1)[-1].lower()
