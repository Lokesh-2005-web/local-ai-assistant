import { useState } from "react";
import Upload from "./components/upload";
import Documents from "./components/Documents";
import Chat from "./components/Chat";
import ChatHistory from "./components/ChatHistory";
import PDFViewer from "./components/PDFViewer";

function App() {
  const [selected, setSelected] = useState("");
  const [currentChat, setCurrentChat] = useState(null);

  return (
    <div className="flex h-screen bg-slate-900 text-white">

      {/* Left Sidebar */}
      <div className="w-72 bg-slate-950 border-r border-slate-800 p-6 overflow-y-auto">

        <h1 className="text-3xl font-bold mb-6">
          📄 Documents
        </h1>

        <Upload refresh={() => window.location.reload()} />

        <div className="mt-6">
          <Documents
            selected={selected}
            setSelected={setSelected}
          />
        </div>

        <button
          onClick={() => setCurrentChat(null)}
          className="mt-8 w-full bg-green-600 hover:bg-green-700 rounded-xl py-3 font-semibold"
        >
          ➕ New Chat
        </button>

        <ChatHistory
          currentChat={currentChat}
          setCurrentChat={setCurrentChat}
        />

      </div>

      {/* Chat */}
      <div className="flex-1 flex flex-col">

        <div className="text-3xl font-bold p-6 border-b border-slate-800">
          🤖 Local AI Assistant
        </div>

        <Chat
          document={selected}
          currentChat={currentChat}
          setCurrentChat={setCurrentChat}
        />

      </div>

      {/* PDF Viewer */}
      <div className="w-[40%]">

        <PDFViewer
          document={selected}
        />

      </div>

    </div>
  );
}

export default App;