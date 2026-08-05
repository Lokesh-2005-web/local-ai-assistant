from fastapi import APIRouter, HTTPException

from app.services.chat_storage import (
    save_chat,
    list_chats,
    get_chat,
    delete_chat,
)

router = APIRouter()


@router.get("/chats")
def get_all_chats():
    return {
        "chats": list_chats()
    }


@router.get("/chat/{chat_id}")
def get_single_chat(chat_id: str):
    chat = get_chat(chat_id)

    if chat is None:
        raise HTTPException(
            status_code=404,
            detail="Chat not found",
        )

    return chat


@router.post("/chat/save")
def save_new_chat(data: dict):
    chat_id = save_chat(
        title=data["title"],
        document=data["document"],
        messages=data["messages"],
    )

    return {
        "id": chat_id
    }


@router.delete("/chat/{chat_id}")
def remove_chat(chat_id: str):
    delete_chat(chat_id)

    return {
        "message": "Deleted"
    }