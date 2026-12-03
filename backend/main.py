import os
import json
import uuid

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from google import genai

load_dotenv()

API_KEY = os.getenv("GEMINI_API_KEY")
MODEL = os.getenv("GEMINI_MODEL", "gemini-3.8-flash")

if not API_KEY or API_KEY == "PASTE_YOUR_GEMINI_API_KEY":
    raise RuntimeError("Add your Gemini API key in backend/.env")

client = genai.Client(api_key=API_KEY)

app = FastAPI(title="Gemini GameMaster API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

sessions = {}


class StartRequest(BaseModel):
    genre: str = "Fantasy"
    player_name: str = "Explorer"


class ActionRequest(BaseModel):
    session_id: str
    choice: str


def generate_story(prompt):
    try:
        response = client.models.generate_content(
            model=MODEL,
            contents=prompt,
            config={"response_mime_type": "application/json"}
        )

        return json.loads(response.text)

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Gemini API error: {str(e)}"
        )


def build_prompt(genre, player, history, instruction):
    return f"""
You are Gemini GameMaster, an interactive adventure engine.

Genre: {genre}
Player: {player}

Previous story:
{json.dumps(history, ensure_ascii=False)}

New instruction:
{instruction}

Continue the same story. Choices must have meaningful consequences.
Write an immersive scene of around 100-150 words.

Return valid JSON only:
{{
  "chapter_title": "Chapter title",
  "scene": "Story text",
  "choices": [
    "Choice 1",
    "Choice 2",
    "Choice 3"
  ],
  "status": "ongoing",
  "ending_title": null,
  "stats": {{
    "trust": 50,
    "danger": 20,
    "clues": 0
  }}
}}

Rules:
- Exactly 3 choices if ongoing.
- Empty choices if ended.
- Status must be ongoing or ended.
- Give an ending_title when ended.
- Stats must be numbers between 0 and 100.
- Remember previous events and player decisions.
"""


@app.get("/")
def home():
    return {"message": "Gemini GameMaster API is running!"}


@app.get("/health")
def health():
    return {"status": "healthy"}


@app.post("/start")
def start_game(request: StartRequest):

    session_id = str(uuid.uuid4())

    prompt = build_prompt(
        request.genre,
        request.player_name,
        [],
        "Start a new adventure with an exciting opening scene."
    )

    result = generate_story(prompt)

    if not isinstance(result.get("choices"), list):
        raise HTTPException(500, "Invalid story response from Gemini")

    sessions[session_id] = {
        "genre": request.genre,
        "player_name": request.player_name,
        "history": [{
            "scene": result.get("scene", ""),
            "choice": None
        }]
    }

    return {
        "session_id": session_id,
        "chapter": 1,
        **result
    }


@app.post("/action")
def make_choice(request: ActionRequest):

    session = sessions.get(request.session_id)

    if not session:
        raise HTTPException(404, "Game session not found")

    history = session["history"][-10:]

    prompt = build_prompt(
        session["genre"],
        session["player_name"],
        history,
        f"""
The player selected: {request.choice}

Continue the adventure based on this decision.
Create the next chapter or a natural ending.
"""
    )

    result = generate_story(prompt)

    if not isinstance(result.get("choices"), list):
        raise HTTPException(500, "Invalid story response from Gemini")

    session["history"].append({
        "choice": request.choice,
        "scene": result.get("scene", "")
    })

    return {
        "session_id": request.session_id,
        "chapter": len(session["history"]),
        **result
    }
