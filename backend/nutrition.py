import os
import json
import re
from dotenv import load_dotenv
from langchain_groq import ChatGroq

# Load environment variables
load_dotenv()

# Initialize Groq model
llm = ChatGroq(
    model_name="llama-3.1-8b-instant",
    groq_api_key=os.getenv("GROQ_API_KEY"),
    temperature=0.3
)


def clean_json_response(raw_content):
    try:
        match = re.search(r'\{.*\}', raw_content, re.DOTALL)
        if match:
            return match.group(0)
        return raw_content.strip()
    except Exception:
        return raw_content.strip()


def analyze_calories(query: str):
    try:
        prompt = f"""
        You are a nutrition expert.

        Analyze this food: "{query}"

        Return ONLY valid JSON in this format:
        {{
          "name": "...",
          "calories": 0,
          "serving": "..."
        }}
        """

        response = llm.invoke(prompt)
        clean_content = clean_json_response(response.content)

        return json.loads(clean_content)

    except Exception as e:
        print("Nutrition Error:", e)
        return {
            "name": query,
            "calories": "N/A",
            "serving": "N/A"
        }