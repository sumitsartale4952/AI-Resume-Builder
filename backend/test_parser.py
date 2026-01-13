"""Quick test of resume parser"""
import sys
import logging
from app.services.parsers.text_extractor import ResumeParser

# Setup logging
logging.basicConfig(
    level=logging.DEBUG,
    format='%(name)s - %(levelname)s - %(message)s'
)

# Test with a simple resume
test_resume = """
John Doe
john@example.com
(555) 123-4567
San Francisco, CA
linkedin.com/in/johndoe
github.com/johndoe

PROFESSIONAL EXPERIENCE
Senior Software Engineer | Tech Corp | January 2021 - Present
• Led team of 5 engineers in React migration
• Improved API performance by 40%
• Technologies: React, Node.js, AWS, PostgreSQL

EDUCATION
B.S. Computer Science | UC Berkeley | May 2021
GPA: 3.8 / 4.0

TECHNICAL SKILLS
Languages: Python, JavaScript, TypeScript
Frameworks: React, Django, Express
Databases: PostgreSQL, MongoDB
Cloud: AWS, Docker
"""

print("=" * 60)
print("Testing Resume Parser")
print("=" * 60)

parser = ResumeParser(test_resume)
result = parser.parse()

print("\n" + "=" * 60)
print("RESULTS")
print("=" * 60)

print(f"\nPersonal Info: {result['personalInfo']}")
print(f"Experience entries: {len(result['experience'])}")
if result['experience']:
    for i, exp in enumerate(result['experience']):
        print(f"  [{i}] {exp.get('roleTitle', 'N/A')} at {exp.get('company', 'N/A')}")

print(f"Education entries: {len(result['education'])}")
if result['education']:
    for i, edu in enumerate(result['education']):
        print(f"  [{i}] {edu.get('degree', 'N/A')} in {edu.get('specialization', 'N/A')}")

print(f"Tech Skills: {sum(len(v) for v in result['technicalSkills'].values())} total")
print(f"Confidence Score: {result['extractionConfidence']}")

print("\n" + "=" * 60)
