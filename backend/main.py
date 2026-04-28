from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pypdf import PdfReader
from dotenv import load_dotenv
import os

# Load environment variables
load_dotenv()

# Initialize app
app = FastAPI()

# Enable CORS (so frontend can talk to backend)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Root route (test if backend is working)
@app.get("/")
def read_root():
    return {"message": "Backend working"}

# Upload Resume API
@app.post("/upload-resume")
async def upload_resume(file: UploadFile = File(...)):
    reader = PdfReader(file.file)
    text = ""

    for page in reader.pages:
        extracted = page.extract_text()
        if extracted:
            text += extracted

    return {"resume_text": text}

# Import AI function
from ai import analyze_all

# Analyze API
@app.post("/analyze")
async def analyze(data: dict):
    resume = data.get("resume", "")
    job = data.get("job", "")

    result = analyze_all(resume, job)

    return {"result": result}