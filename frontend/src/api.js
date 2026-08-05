import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8001",
});

export default API;

export async function streamChat(data, onChunk) {
  const response = await fetch(
    "http://127.0.0.1:8001/chat/stream",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }
  );

  if (!response.ok) {
    throw new Error("Backend error");
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();

  while (true) {
    const { value, done } = await reader.read();

    if (done) break;

    onChunk(decoder.decode(value));
  }
}

export async function saveChat(chat) {
  const res = await API.post("/chat/save", chat);
  return res.data;
}

export async function getChats() {
  const res = await API.get("/chats");
  return res.data;
}

export async function getChat(id) {
  const res = await API.get(`/chat/${id}`);
  return res.data;
}

export async function deleteChat(id) {
  await API.delete(`/chat/${id}`);
}