import { useState, useRef, useEffect } from "react";
import {
  streamChat,
  saveChat,
  getChat,
} from "../api";
import Message from "./Message";

export default function Chat({
  document,
  currentChat,
  setCurrentChat,
}) {
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  useEffect(() => {
    if (!currentChat) {
      setMessages([]);
      return;
    }

    async function loadChat() {
      try {
        const data = await getChat(currentChat);

        const formatted = data.messages.map((m) => ({
          user: m.role === "user",
          text: m.content,
          sources: [],
        }));

        setMessages(formatted);
      } catch (err) {
        console.error(err);
      }
    }

    loadChat();
  }, [currentChat]);

  const ask = async () => {
    if (!prompt.trim()) return;

    if (!document) {
      alert("Please select a document.");
      return;
    }

    const history = messages.map((m) => ({
      role: m.user ? "user" : "assistant",
      content: m.text,
    }));

    const question = prompt;

    setMessages((prev) => [
      ...prev,
      {
        user: true,
        text: question,
      },
      {
        user: false,
        text: "",
        sources: [],
      },
    ]);

    setPrompt("");
    setLoading(true);

    let answer = "";

    try {
      await streamChat(
        {
          model: "llama3.2:3b",
          prompt: question,
          document,
          history,
        },
        (chunk) => {
          answer += chunk;

          setMessages((prev) => {
            const arr = [...prev];

            arr[arr.length - 1] = {
              ...arr[arr.length - 1],
              text: answer,
            };

            return [...arr];
          });
        }
      );

      const saved = await saveChat({
        id: currentChat,
        title: question,
        document,
        messages: [
          ...history,
          {
            role: "user",
            content: question,
          },
          {
            role: "assistant",
            content: answer,
          },
        ],
      });

      if (!currentChat) {
        setCurrentChat(saved.id);
      }
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  return (
    <div className="flex flex-col h-full">

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((msg, index) => (
          <Message
            key={index}
            text={msg.text}
            user={msg.user}
            sources={msg.sources}
          />
        ))}

        <div ref={bottomRef}></div>
      </div>

      <div className="border-t border-slate-700 p-4 flex gap-3">

        <textarea
          rows={2}
          value={prompt}
          disabled={loading}
          placeholder="Ask anything..."
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              ask();
            }
          }}
          className="flex-1 resize-none bg-slate-800 text-white rounded-xl p-4 outline-none"
        />

        <button
          onClick={ask}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 px-6 rounded-xl disabled:opacity-50"
        >
          {loading ? "Thinking..." : "Send"}
        </button>

      </div>

    </div>
  );
}