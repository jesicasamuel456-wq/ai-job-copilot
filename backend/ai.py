from openai import OpenAI
import os
from dotenv import load_dotenv

# Load .env file
load_dotenv()

api_key = os.getenv("OPENAI_API_KEY")

# Debug check (REMOVE later)
print("API KEY:", api_key)

client = OpenAI(api_key=api_key)

def analyze_all(resume, job):
    prompt = f"""
You are a professional recruiter AI.

Analyze the resume and job description.

Return in this format:

Match Score: XX%

Missing Skills:
- skill 1
- skill 2

Suggestions:
- suggestion 1
- suggestion 2

Improved Resume:
[rewrite clearly]

Cover Letter:
[professional and short]

Resume:
{resume}

Job:
{job}
"""