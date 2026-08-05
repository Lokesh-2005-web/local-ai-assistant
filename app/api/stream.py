from fastapi import APIRouter
from fastapi.responses import StreamingResponse
from ollama import chat

from app.schemas.chat import ChatRequest
from app.services.rag import vector_db

router = APIRouter()


@router.post("/chat/stream")
def stream_chat(request: ChatRequest):

    docs = vector_db.similarity_search(
        request.prompt,
        k=10,
        filter={"source": request.document},
    )

    if not docs:
        return StreamingResponse(
            iter(["No relevant information found in the selected document."]),
            media_type="text/plain",
        )

    context = "\n\n".join(doc.page_content for doc in docs)

    messages = [
        {
            "role": "system",
            "content": (
                "You are a helpful AI assistant.\n"
                "Answer ONLY using the provided context.\n"
                "Use the previous conversation when it helps answer follow-up questions.\n"
                "If the answer is not present in the context, reply:\n"
                "'I couldn't find that information in the selected PDF.'"
            ),
        }
    ]

    # Add previous conversation
    for msg in request.history:
        messages.append(
            {
                "role": msg.role,
                "content": msg.content,
            }
        )

    # Current question with retrieved context
    messages.append(
        {
            "role": "user",
            "content": f"""
Context:
{context}

Question:
{request.prompt}

Answer using ONLY the context above.
""",
        }
    )

    def generate():
        stream = chat(
            model=request.model,
            messages=messages,
            stream=True,
        )

        for chunk in stream:
            if "message" in chunk:
                yield chunk["message"]["content"]

    return StreamingResponse(
        generate(),
        media_type="text/plain",
    )