from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from gemini_client import call_gemini
import shutil
import os
import tempfile

app = FastAPI()

# Allow local dev React origin
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/generate-materials")
async def generate_materials(
    file: UploadFile = File(...),
    material_type: str = Form(...),
    preferences: str = Form("")
):
    # Save uploaded file to a temporary file
    with tempfile.NamedTemporaryFile(delete=False, suffix=".pdf") as temp_file:
        shutil.copyfileobj(file.file, temp_file)
        temp_file_path = temp_file.name

    try:
        # Call Gemini with the file path
        output = call_gemini(material_type, preferences, temp_file_path)
        
        return {
            "material_type": material_type,
            "content": output,
            "content_format": "auto"
        }
    finally:
        # Clean up the temporary file
        if os.path.exists(temp_file_path):
            os.remove(temp_file_path)
