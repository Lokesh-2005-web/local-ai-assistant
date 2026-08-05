from fastapi import APIRouter
from app.services.rag import vector_db

router = APIRouter()

@router.get("/documents")
def get_documents():
    data = vector_db.get()

    print("\n========== CHROMA DATA ==========")
    print("Documents:", len(data["documents"]))
    print("Metadatas:", data["metadatas"])
    print("=================================\n")

    files = sorted(
        list(
            {
                meta["source"]
                for meta in data["metadatas"]
                if meta is not None and "source" in meta
            }
        )
    )

    return {"documents": files}