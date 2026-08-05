from fastapi import APIRouter, UploadFile, File
import os
import shutil

from app.services.pdf_loader import load_pdf
from app.services.text_splitter import split_text
from app.services.rag import vector_db

router = APIRouter()

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)


@router.post("/upload")
async def upload_pdf(file: UploadFile = File(...)):
    file_path = os.path.join(UPLOAD_DIR, file.filename)

    # Save PDF
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # Read PDF
    text = load_pdf(file_path)

    # Split into chunks
    chunks = split_text(text)

    # Store chunks WITH filename metadata
    vector_db.add_texts(
        texts=chunks,
        metadatas=[
            {"source": file.filename}
            for _ in chunks
        ],
    )

    return {
        "message": "PDF uploaded successfully",
        "filename": file.filename,
        "chunks_added": len(chunks),
    }