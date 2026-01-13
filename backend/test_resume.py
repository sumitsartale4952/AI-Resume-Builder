#!/usr/bin/env python
"""
Test script for resume upload and parsing functionality
Tests the backend API endpoint
"""

import requests
import json
from pathlib import Path

BASE_URL = "http://localhost:8000"
API_ENDPOINT = f"{BASE_URL}/api/resume/parse"

def test_health_check():
    """Test if backend is running"""
    try:
        response = requests.get(f"{BASE_URL}/health")
        if response.status_code == 200:
            print("✓ Backend health check passed")
            return True
        else:
            print("✗ Backend health check failed")
            return False
    except Exception as e:
        print(f"✗ Cannot connect to backend: {e}")
        return False

def test_resume_upload(file_path: str):
    """Test resume parsing"""
    if not Path(file_path).exists():
        print(f"✗ File not found: {file_path}")
        return False
    
    try:
        with open(file_path, 'rb') as f:
            files = {'file': f}
            response = requests.post(API_ENDPOINT, files=files)
        
        if response.status_code == 200:
            data = response.json()
            print("✓ Resume parsing successful")
            print("\nExtracted Data:")
            print(json.dumps(data, indent=2))
            return True
        else:
            print(f"✗ Resume parsing failed: {response.text}")
            return False
    except Exception as e:
        print(f"✗ Error uploading resume: {e}")
        return False

def main():
    """Run tests"""
    print("=" * 60)
    print("Resume Upload & Parsing - Feature Test")
    print("=" * 60)
    
    # Test 1: Health check
    print("\n1. Testing backend connection...")
    if not test_health_check():
        print("\n⚠ Backend is not running. Start it with:")
        print("   cd backend && python -m uvicorn app.main:app --reload")
        return
    
    # Test 2: Resume upload
    print("\n2. Testing resume upload...")
    print("   Please provide a resume file (PDF or DOCX) to test")
    print("   Example: python test_resume.py /path/to/resume.pdf")
    
    # You can add a sample file path here for testing
    # test_resume_upload("/path/to/sample_resume.pdf")

if __name__ == "__main__":
    main()
