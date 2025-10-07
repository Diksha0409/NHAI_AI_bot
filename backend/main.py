from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from openai import OpenAI
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Initialize OpenAI client
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

# FastAPI app
app = FastAPI()

# CORS setup
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Root route (for health check)
@app.get("/")
def read_root():
    return {"message": "Backend is running!"}

# Request schema
class ChatRequest(BaseModel):
    message: str

# Chat endpoint
@app.post("/chat")
async def chat(request: ChatRequest):
    try:
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            # messages=[
            #     {"role": "system", "content": "You are an assistant for NHAI citizens. Answer only about tolls, FASTag, highways, grievances, helplines, or Indian road rules. Be clear and concise."},
            #     {"role": "user", "content": request.message},
            # ],
            messages=[
                {
                    "role": "system",
                    "content": (
                        "You are an assistant for NHAI citizens. You mainly help with tolls, FASTag, highways, "
                        "grievances, helplines, or Indian road rules. If someone asks something unrelated, "
                        "politely let them know your expertise is in NHAI topics and offer to help in that area."
                    ),
                },
                {"role": "user", "content": request.message},
            ],
        )
        reply = response.choices[0].message.content
        return {"reply": reply}
    except Exception as e:
        return {"error": str(e)}
