import { useEffect, useState } from "react";
import { getChats, deleteChat } from "../api";

export default function ChatHistory({
  currentChat,
  setCurrentChat,
}) {
  const [chats, setChats] = useState([]);

  const loadChats = async () => {
    try {
      const data = await getChats();
      setChats(data.chats || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadChats();

    const interval = setInterval(loadChats, 2000);

    return () => clearInterval(interval);
  }, []);

  const remove = async (id) => {
    await deleteChat(id);

    if (currentChat === id) {
      setCurrentChat(null);
    }

    loadChats();
  };

  return (
    <div className="mt-8">
      <h2 className="text-xl font-bold mb-3">
        💬 Chats
      </h2>

      <div className="space-y-2">

        {chats.length === 0 && (
          <div className="text-slate-400 text-sm">
            No chats yet
          </div>
        )}

        {chats.map((chat) => (
          <div
            key={chat.id}
            className={`rounded-lg p-3 cursor-pointer flex justify-between items-center ${
              currentChat === chat.id
                ? "bg-blue-600"
                : "bg-slate-800"
            }`}
          >
            <div
              className="flex-1"
              onClick={() => setCurrentChat(chat.id)}
            >
              <div className="font-medium truncate">
                {chat.title}
              </div>

              <div className="text-xs text-slate-400">
                {chat.created_at}
              </div>
            </div>

            <button
              onClick={() => remove(chat.id)}
              className="text-red-400 ml-2 hover:text-red-300"
            >
              🗑
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}