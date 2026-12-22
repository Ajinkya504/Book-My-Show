import os

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
from openai import OpenAI

app = FastAPI()


class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=1000)


@app.post("/api/ai/chat")
def chat(request: ChatRequest):
    try:
        client = OpenAI(api_key=os.environ["OPENAI_API_KEY"])

        response = client.responses.create(
            model="gpt-4.1-mini",
            instructions=(
                "You are a helpful movie recommendation assistant "
                "for a BookMyShow clone. Recommend movies and "
                "answer movie-related questions. Do not invent "
                "live showtimes, ticket prices, or availability."
            ),
            input=request.message,
        )

        return {"reply": response.output_text}

    except Exception as error:
        print(f"AI request failed: {error!r}")
        raise HTTPException(
            status_code=503,
            detail="AI service temporarily unavailable",
        )
