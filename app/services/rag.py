from langchain_chroma import Chroma
from app.services.embeddings import embedding_model

vector_db = Chroma(
    collection_name="documents",
    embedding_function=embedding_model,
    persist_directory="app/database/chroma",
)