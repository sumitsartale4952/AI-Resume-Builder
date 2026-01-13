from motor.motor_asyncio import AsyncIOMotorClient
from pymongo import ASCENDING
import os
from typing import Optional

class MongoDB:
    """MongoDB connection manager using Motor (async driver)"""
    
    client: Optional[AsyncIOMotorClient] = None
    db: Optional[object] = None
    
    @classmethod
    async def connect_db(cls):
        """
        Establish connection to MongoDB
        Uses local MongoDB if MONGODB_URL not set
        """
        try:
            mongodb_url = os.getenv("MONGODB_URL", "mongodb://localhost:27017")
            cls.client = AsyncIOMotorClient(mongodb_url)
            cls.db = cls.client["ai_resume_builder"]
            
            # Verify connection
            await cls.db.command("ping")
            print("✅ Connected to MongoDB")
            
            # Create indexes
            await cls._create_indexes()
            
        except Exception as e:
            print(f"❌ Failed to connect to MongoDB: {str(e)}")
            raise
    
    @classmethod
    async def disconnect_db(cls):
        """Disconnect from MongoDB"""
        if cls.client:
            cls.client.close()
            print("✅ Disconnected from MongoDB")
    
    @classmethod
    async def _create_indexes(cls):
        """Create database indexes for better query performance"""
        try:
            resumes_collection = cls.db["resumes"]
            
            # Create indexes
            await resumes_collection.create_index("userId")
            await resumes_collection.create_index("uploadedAt")
            await resumes_collection.create_index("fileName")
            await resumes_collection.create_index([("userId", ASCENDING), ("uploadedAt", -1)])
            
            print("✅ Database indexes created")
        except Exception as e:
            print(f"⚠️ Error creating indexes: {str(e)}")
    
    @classmethod
    def get_database(cls) -> object:
        """Get database instance"""
        if cls.db is None:
            raise RuntimeError("Database not initialized. Call connect_db() first.")
        return cls.db
    
    @classmethod
    def get_collection(cls, collection_name: str) -> object:
        """Get a specific collection"""
        if cls.db is None:
            raise RuntimeError("Database not initialized. Call connect_db() first.")
        return cls.db[collection_name]


# Initialize MongoDB singleton
mongodb = MongoDB()
