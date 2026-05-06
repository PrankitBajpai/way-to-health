import uvicorn
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict

# --- Import Services ---
try:
    from services import generate_diet_plan, generate_workout_plan, get_chat_response
    from nutrition import analyze_calories
except ImportError as e:
    print("❌ Import Error:", e)


app = FastAPI(title="Way To Health API 🚀")

# --- CORS CONFIG ---
origins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:3000",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:5174",
    "https://way-to-health-prankit.netlify.app"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ================= MODELS =================

class DietRequest(BaseModel):
    age: int
    gender: Optional[str] = "male"
    weight: float
    height: float
    activityLevel: Optional[str] = "moderate"
    dietaryPreferences: List[str] = []
    healthGoals: str

    # Optional fields (no 422 error)
    allergies: Optional[str] = None
    existingConditions: Optional[str] = None


class WorkoutRequest(BaseModel):
    age: int
    fitnessLevel: Optional[str] = "beginner"
    workoutDays: int
    goals: str
    equipment: List[str] = []
    injuries: Optional[str] = None
    workoutDuration: Optional[int] = 45


class FoodQuery(BaseModel):
    food_query: str


class ChatQuery(BaseModel):
    message: str
    history: List[Dict[str, str]] = []


# ================= ROUTES =================

@app.get("/")
async def root():
    return {
        "status": "online",
        "message": "Way To Health Backend Running 🚀"
    }


# -------- DIET --------
@app.post("/api/generate-diet")
async def diet_endpoint(data: DietRequest):
    try:
        print("📥 Diet Input:", data.dict())

        result = generate_diet_plan(data)

        # tag AI source
        result["_source"] = "ai"

        return result

    except Exception as e:
        print("❌ Diet Error:", str(e))

        # fallback response
        return {
            "goal": data.healthGoals,
            "calories": 2000,
            "meals": [
                {"time": "Breakfast", "description": "Oats + Milk", "calories": 400, "nutrients": "Carbs"},
                {"time": "Lunch", "description": "Rice + Dal + Veggies", "calories": 700, "nutrients": "Protein + Fiber"},
                {"time": "Dinner", "description": "Chapati + Paneer", "calories": 600, "nutrients": "Protein"},
            ],
            "recommendations": ["Stay hydrated", "Exercise daily"],
            "_source": "fallback"
        }


# -------- WORKOUT --------
@app.post("/api/generate-workout")
async def workout_endpoint(data: WorkoutRequest):
    try:
        print("📥 Workout Input:", data.dict())

        result = generate_workout_plan(data)
        result["_source"] = "ai"

        return result

    except Exception as e:
        print("❌ Workout Error:", str(e))

        return {
            "workoutType": data.goals,
            "intensity": "Moderate",
            "focusAreas": ["Full Body"],
            "duration": "45 min",
            "days": [
                {
                    "day": "Day 1",
                    "focus": "Full Body",
                    "exercises": [
                        {"name": "Push Ups", "sets": 3, "reps": "12", "rest": "60s"},
                        {"name": "Squats", "sets": 3, "reps": "15", "rest": "60s"},
                    ],
                }
            ],
            "recommendations": ["Warm up properly", "Stay consistent"],
            "_source": "fallback"
        }


# -------- CALORIE --------
@app.post("/api/analyze-food")
async def food_endpoint(data: FoodQuery):
    try:
        print("📥 Food Query:", data.food_query)

        result = analyze_calories(data.food_query)
        result["_source"] = "ai"

        return result

    except Exception as e:
        print("❌ Nutrition Error:", str(e))

        return {
            "name": data.food_query,
            "calories": 200,
            "serving": "estimated",
            "_source": "fallback"
        }


# -------- CHAT --------
@app.post("/api/chat")
async def chat_endpoint(data: ChatQuery):
    try:
        print("📥 Chat:", data.message)

        reply = get_chat_response(data.message, data.history)

        return {
            "reply": reply,
            "_source": "ai"
        }

    except Exception as e:
        print("❌ Chat Error:", str(e))

        return {
            "reply": "⚠️ AI is not available right now. Please try again later.",
            "_source": "fallback"
        }


# ================= RUN =================
if __name__ == "__main__":
    print("🚀 Server running at http://localhost:8000")
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)