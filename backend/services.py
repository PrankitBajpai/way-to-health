import os
import json
import re
import random
from dotenv import load_dotenv
from langchain_groq import ChatGroq
from langchain_core.prompts import PromptTemplate

# Load env
load_dotenv()

# Model (high creativity for variation)
llm = ChatGroq(
    model_name="llama-3.1-8b-instant",
    groq_api_key=os.getenv("GROQ_API_KEY"),
    temperature=0.9
)

# ---------------- CLEAN JSON ----------------
def clean_json_response(raw_content):
    try:
        raw_content = raw_content.replace("```json", "").replace("```", "")
        match = re.search(r'\{.*\}', raw_content, re.DOTALL)
        if match:
            return match.group(0)
        return raw_content.strip()
    except:
        return raw_content.strip()


def safe_json_loads(content, fallback):
    try:
        data = json.loads(content)
        data["_source"] = "ai"   # ✅ mark AI response
        return data
    except Exception as e:
        print("⚠️ JSON Error:", e)
        print("Raw Output:", content)

        fallback["_source"] = "fallback"   # ❗ mark fallback
        return fallback


# ---------------- DIET PLAN ----------------
def generate_diet_plan(data):
    age = getattr(data, "age", "N/A")
    weight = getattr(data, "weight", "N/A")
    goal = getattr(data, "healthGoals", "fitness")
    prefs = ", ".join(getattr(data, "dietaryPreferences", []))

    template = """
    You are a professional nutritionist.

    Generate a UNIQUE and PERSONALIZED diet plan.

    RULES:
    - Return ONLY valid JSON
    - No explanation
    - Meals MUST be different every time
    - Use realistic Indian foods when possible

    User:
    Age: {age}
    Weight: {weight} kg
    Goal: {goal}
    Preferences: {prefs}

    Instructions:
    - weight_loss → 1500-1800 kcal
    - muscle_gain → 2200-2800 kcal
    - generate 3-5 meals

    Return:
    {{
      "goal": "{goal}",
      "calories": <number>,
      "meals": [
        {{
          "time": "Breakfast",
          "description": "<real food>",
          "calories": <number>,
          "nutrients": "<protein/carbs/fat>"
        }}
      ],
      "recommendations": ["..."]
    }}
    """

    prompt = PromptTemplate.from_template(template).format(
        age=age, weight=weight, goal=goal, prefs=prefs
    )

    # 🔥 Dynamic fallback (never same)
    fallback = {
        "goal": goal,
        "calories": random.randint(1800, 2600),
        "meals": [
            {
                "time": "Breakfast",
                "description": random.choice([
                    "Oats with fruits",
                    "Paneer paratha",
                    "Egg omelette with toast",
                    "Smoothie bowl"
                ]),
                "calories": random.randint(300, 500),
                "nutrients": "Carbs, Protein"
            },
            {
                "time": "Lunch",
                "description": random.choice([
                    "Dal + roti + sabzi",
                    "Chicken rice bowl",
                    "Paneer curry with chapati"
                ]),
                "calories": random.randint(500, 800),
                "nutrients": "Protein, Fiber"
            }
        ],
        "recommendations": [
            "Drink 3L water",
            "Exercise regularly",
            "Sleep 7-8 hours"
        ]
    }

    try:
        response = llm.invoke(prompt)
        clean_content = clean_json_response(response.content)
        return safe_json_loads(clean_content, fallback)

    except Exception as e:
        print("❌ Diet Error:", e)
        return fallback


# ---------------- WORKOUT PLAN ----------------
def generate_workout_plan(data):
    goal = getattr(data, "goals", "fitness")
    level = getattr(data, "fitnessLevel", "beginner")
    eq = ", ".join(getattr(data, "equipment", []))

    template = """
    You are a fitness coach.

    Generate a UNIQUE workout plan.

    Return ONLY JSON.

    Goal: {goal}
    Level: {level}
    Equipment: {eq}

    Return:
    {{
      "workoutType": "...",
      "intensity": "...",
      "focusAreas": ["..."],
      "duration": "45 min",
      "days": [
        {{
          "day": "Day 1",
          "focus": "...",
          "exercises": [
            {{
              "name": "...",
              "sets": 3,
              "reps": "12",
              "rest": "60s"
            }}
          ]
        }}
      ],
      "recommendations": ["..."]
    }}
    """

    fallback = {
        "workoutType": "General Fitness",
        "intensity": "Moderate",
        "focusAreas": ["Full Body"],
        "duration": "30 min",
        "days": [],
        "recommendations": ["Stay active"]
    }

    try:
        prompt = PromptTemplate.from_template(template).format(
            goal=goal, level=level, eq=eq
        )

        response = llm.invoke(prompt)
        clean_content = clean_json_response(response.content)

        return safe_json_loads(clean_content, fallback)

    except Exception as e:
        print("❌ Workout Error:", e)
        return fallback


# ---------------- CHAT ----------------
def get_chat_response(message, history=None):
    try:
        response = llm.invoke(message)
        return response.content.strip()
    except Exception as e:
        print("❌ Chat Error:", e)
        return "I'm having trouble right now. Please try again."