from pydantic import BaseModel
from typing import List


class Message(BaseModel):
    role: str
    content: str


class ChatRequest(BaseModel):
    model: str
    prompt: str
    document: str
    history: List[Message] = []


class ChatResponse(BaseModel):
    response: str
    sources: List[str]