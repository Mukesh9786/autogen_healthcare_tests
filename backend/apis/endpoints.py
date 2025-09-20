from fastapi import FastAPI, File, UploadFile, Form
from fastapi.middleware.cors import CORSMiddleware
from typing import List
from ..core.config import settings
from ..utils.file_parsers import parse_file
from ..agents.orchestrator_agent import OrchestratorAgent

app = FastAPI(
    title=settings.APP_NAME,
    description=settings.DESCRIPTION,
    version=settings.VERSION
)

# CORS middleware to allow frontend to connect
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, restrict this to your frontend's domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

orchestrator = OrchestratorAgent()

import os
import json
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

# Configure the generative AI model
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
model = genai.GenerativeModel('gemini-pro')

from fastapi import FastAPI, File, UploadFile, Form
from typing import List

# (Keep existing imports and app setup)

@app.post("/api/generate-test-cases")
async def generate_test_cases(
    file: UploadFile = File(...),
    regulations: List[str] = Form(...)
):
    """
    Uploads a requirements file, processes it with the multi-agent system,
    and generates test cases.
    """
    try:
        contents = await file.read()
        text = parse_file(contents, file.filename)
        
        print(f"Successfully parsed file: {file.filename}")
        
        # Pass the extracted text to the orchestrator
        test_cases = orchestrator.generate_test_cases_from_text(text, regulations)
        
        return {"filename": file.filename, "test_cases": test_cases}

    except Exception as e:
        print(f"Error processing file: {e}")
        return {"error": f"Failed to process file. Error: {str(e)}"}


@app.get("/")
def read_root():
    return {"message": "Welcome to the AI Test Case Generator API"}
