#!/usr/bin/env python3
"""
Script to save MongoDB installation information to the database
"""

from pymongo import MongoClient
from datetime import datetime
import subprocess
import json
import sys

def get_mongodb_version():
    """Get MongoDB version from mongod executable"""
    try:
        result = subprocess.run(
            ["C:\\Program Files\\MongoDB\\Server\\8.2\\bin\\mongod.exe", "--version"],
            capture_output=True,
            text=True
        )
        return result.stdout
    except Exception as e:
        return f"Error getting version: {str(e)}"

def save_mongodb_info():
    """Connect to MongoDB and save installation info"""
    try:
        # Connect to MongoDB
        client = MongoClient('mongodb://localhost:27017/')
        db = client['resume_builder']
        
        # Get version info
        version_output = get_mongodb_version()
        
        # Create document with MongoDB installation info
        mongodb_info = {
            "installation_date": datetime.utcnow(),
            "installation_path": "C:\\Program Files\\MongoDB\\Server\\8.2\\bin",
            "server_version": "8.2.3",
            "status": "installed",
            "version_details": version_output,
            "data_path": "c:\\Users\\Sumit\\Downloads\\ai-resume-builder\\backend\\db_data",
            "log_path": "c:\\Users\\Sumit\\Downloads\\ai-resume-builder\\backend\\logs\\mongod.log"
        }
        
        # Save to collection
        collection = db['system_info']
        result = collection.insert_one(mongodb_info)
        
        print(f"✅ MongoDB info saved successfully!")
        print(f"Document ID: {result.inserted_id}")
        print(f"\nSaved Information:")
        print(json.dumps({
            "installation_path": mongodb_info["installation_path"],
            "server_version": mongodb_info["server_version"],
            "status": mongodb_info["status"],
            "data_path": mongodb_info["data_path"],
            "log_path": mongodb_info["log_path"],
            "installation_date": mongodb_info["installation_date"].isoformat()
        }, indent=2))
        
        # Verify by retrieving
        print("\n📦 Retrieving from database:")
        saved_doc = collection.find_one({"_id": result.inserted_id})
        print(f"Retrieved document: {saved_doc}")
        
        client.close()
        return True
        
    except Exception as e:
        print(f"❌ Error: {str(e)}")
        return False

if __name__ == "__main__":
    success = save_mongodb_info()
    sys.exit(0 if success else 1)
