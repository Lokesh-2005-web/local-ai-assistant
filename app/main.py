from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.api.chat import router as chat_router
from app.api.upload import router as upload_router
from app.api.documents import router as document_router
from app.api.stream import router as stream_router
from app.api.chats import router as chats_router

app = FastAPI(
    title="Local AI Assistant",
    description="Runs local LLMs using Ollama",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(chat_router)
app.include_router(upload_router)
app.include_router(document_router)
app.include_router(stream_router)
app.include_router(chats_router)

# Serve uploaded PDFs
app.mount(
    "/uploads",
    StaticFiles(directory="uploads"),
    name="uploads",
)


@app.get("/")
def home():
    return {"message": "Welcome to Local AI Assistant 🚀"}


@app.get("/health")
def health():
    return {"status": "healthy"}