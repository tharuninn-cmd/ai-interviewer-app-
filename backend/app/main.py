from fastapi import FastAPI
from pydantic import BaseModel
import openai
import os

app = FastAPI()

openai.api_key = os.getenv("OPENAI_API_KEY")

class Question(BaseModel):
    question: str

@app.post("/ask")
async def ask_question(q: Question):
    try:
        response = openai.Completion.create(
            model="text-davinci-003",
            prompt=f"Student is answering this interview question: {q.question}. Suggest improvements.",
            max_tokens=150
        )
        return {"suggestion": response.choices[0].text.strip()}
    except Exception as e:
        return {"error": str(e)}
