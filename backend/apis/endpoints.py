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

@app.post("/api/generate-test-cases")
async def generate_test_cases(
    file: UploadFile = File(...),
    regulations: List[str] = Form(...)
):
    """
    Uploads a requirements file, processes it, and generates test cases.
    """
    try:
        contents = await file.read()
        text = parse_file(contents, file.filename)
        test_cases = orchestrator.generate_test_cases_from_text(text, regulations)
        return {"filename": file.filename, "test_cases": test_cases}
    except Exception as e:
        return {"error": str(e)}

@app.get("/")
def read_root():
    return {"message": "Welcome to the AI Test Case Generator API"}
