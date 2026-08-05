from fastapi import APIRouter
from ollama import chat

from app.schemas.chat import ChatRequest, ChatResponse
from app.services.rag import vector_db

router = APIRouter()


@router.post("/chat", response_model=ChatResponse)
def chat_with_ai(request: ChatRequest):

    docs = vector_db.similarity_search(
        request.prompt,
        k=10,
        filter={"source": request.document},
    )

    if not docs:
        return ChatResponse(
            response="No relevant information found.",
            sources=[],
        )

    context = "\n\n".join(doc.page_content for doc in docs)

    sources = sorted(
        list(
            {
                doc.metadata.get("source", "Unknown")
                for doc in docs
            }
        )
    )

    messages = [
        {
            "role": "system",
            "content": (
                "Answer ONLY using the provided context.\n"
                "If the answer is not present, say so."
            ),
        },
        {
            "role": "user",
            "content": f"""
Context:
{context}

Question:
{request.prompt}
""",
        },
    ]

    response = chat(
        model=request.model,
        messages=messages,
    )

    return ChatResponse(
        response=response["message"]["content"],
        sources=sources,
    )