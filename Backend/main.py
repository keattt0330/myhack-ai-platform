import os
import json
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import google.generativeai as genai

# FASTAPI SETUP

app = FastAPI(title="MyHack 2026 - AI Matching Engine")

# CORS FIX

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# GEMINI API SETUP

GEMINI_API_KEY = "AIzaSyB3KBhsav_UPilAVM0aPC-SMqM92TXZIww"

genai.configure(api_key=GEMINI_API_KEY)

# Auto select available model
valid_models = [
    m.name
    for m in genai.list_models()
    if "generateContent" in m.supported_generation_methods
]

best_model = next(
    (m for m in valid_models if "flash" in m),
    valid_models[0]
)

print(f"--- SERVER STARTING: Auto-selected model: {best_model} ---")

model = genai.GenerativeModel(best_model)

# REQUEST MODEL

class MatchRequest(BaseModel):
    startup_id: str
    mentor_id: str

# LOAD JSON DATA

def load_data():

    base_dir = os.path.dirname(os.path.abspath(__file__))

    startups_path = os.path.join(base_dir, "startups.json")
    mentors_path = os.path.join(base_dir, "mentors.json")

    try:
        with open(startups_path, "r", encoding="utf-8") as f:
            startups = json.load(f)

        with open(mentors_path, "r", encoding="utf-8") as f:
            mentors = json.load(f)

        return startups, mentors

    except FileNotFoundError as e:
        print(f"CRITICAL ERROR: Could not find files at {base_dir}")
        print(e)
        return [], []

# ==============================
# ROOT ROUTE
# ==============================

@app.get("/")
def home():
    return {
        "message": "MyHack 2026 AI Matching API Running"
    }

# AI MATCHING ROUTE

@app.post("/generate-linkage")
def create_linkage_object(request: MatchRequest):

    startups, mentors = load_data()

    # Find startup
    startup_data = next(
        (s for s in startups if s["startup_id"] == request.startup_id),
        None
    )

    # Find mentor
    mentor_data = next(
        (m for m in mentors if m["mentor_id"] == request.mentor_id),
        None
    )

    # Validation
    if not startup_data or not mentor_data:
        raise HTTPException(
            status_code=404,
            detail="Startup or Mentor ID not found"
        )

    # PROMPT ENGINEERING

    prompt = f"""
    You are an AI ecosystem platform manager.

    Analyze the startup and mentor relationship.

    STARTUP:
    {json.dumps(startup_data)}

    MENTOR:
    {json.dumps(mentor_data)}

    Generate a highly structured JSON linkage object.

    The response MUST be valid JSON.

    Include ONLY these keys:

    - linkage_type
    - match_score
    - justification
    - suggested_milestones
    - reusability_tags

    Rules:
    - linkage_type must be "mentor-to-company"
    - match_score must be integer 0-100
    - justification must be 2 sentences
    - suggested_milestones must contain exactly 3 items
    - reusability_tags must contain exactly 3 tags
    """

    generation_config = genai.GenerationConfig(
        response_mime_type="application/json"
    )

    # GENERATE AI RESPONSE

    try:

        response = model.generate_content(
            prompt,
            generation_config=generation_config
        )

        linkage_object = json.loads(response.text)

        # Add IDs for frontend usage
        linkage_object["startup_id"] = request.startup_id
        linkage_object["mentor_id"] = request.mentor_id

        return linkage_object

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )