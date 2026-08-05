import json
import uuid
from pathlib import Path

CHAT_DIR = Path("storage/chats")
CHAT_DIR.mkdir(parents=True, exist_ok=True)


def save_chat(title, document, messages):
    chat_id = str(uuid.uuid4())

    data = {
        "id": chat_id,
        "title": title,
        "document": document,
        "messages": messages,
    }

    with open(CHAT_DIR / f"{chat_id}.json", "w") as f:
        json.dump(data, f, indent=2)

    return chat_id


def get_chat(chat_id):
    path = CHAT_DIR / f"{chat_id}.json"

    if not path.exists():
        return None

    with open(path) as f:
        return json.load(f)


def list_chats():
    chats = []

    for file in CHAT_DIR.glob("*.json"):
        with open(file) as f:
            data = json.load(f)

            chats.append({
                "id": data["id"],
                "title": data["title"],
                "document": data["document"],
            })

    chats.sort(key=lambda x: x["title"])

    return chats


def delete_chat(chat_id):
    path = CHAT_DIR / f"{chat_id}.json"

    if path.exists():
        path.unlink()