# 🤖 Local AI Assistant

A local AI assistant built with **FastAPI**, **React**, **Ollama**, and **ChromaDB** that enables document-based question answering using Retrieval-Augmented Generation (RAG). The application supports PDF uploads, semantic search, chat history, document management, and benchmarking while running completely on your local machine.

---

# ✨ Features

- 💬 AI Chat Interface
- 📄 PDF Upload & Processing
- 🔍 Retrieval-Augmented Generation (RAG)
- 🧠 ChromaDB Vector Database
- 🤖 Ollama LLM Integration
- 📝 Chat History
- 📚 Document Management
- 📊 Benchmark Module
- ⚡ FastAPI Backend
- 🎨 React + Vite Frontend

---

# 🛠 Tech Stack

## Backend

- FastAPI
- Python
- Ollama
- ChromaDB
- SQLite
- Uvicorn

## Frontend

- React
- Vite
- JavaScript
- CSS

---

# 📂 Project Structure

```
local-ai-assistant
│
├── app
│   ├── api
│   ├── database
│   ├── schemas
│   ├── services
│   ├── utils
│   └── main.py
│
├── frontend
│   ├── src
│   ├── public
│   └── package.json
│
├── benchmarks
├── prompts
├── tests
├── README.md
└── requirements.txt
```

---

# 🚀 Installation

## Clone Repository

```bash
git clone git@github.com:Lokesh-2005-web/local-ai-assistant.git
cd local-ai-assistant
```

---

## Backend Setup

Create a virtual environment.

```bash
python -m venv .venv
```

Activate it.

### macOS / Linux

```bash
source .venv/bin/activate
```

### Windows

```bash
.venv\Scripts\activate
```

Install dependencies.

```bash
pip install -r requirements.txt
```

Run the backend.

```bash
uvicorn app.main:app --reload
```

---

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

# 🤖 Ollama Setup

Install Ollama from:

https://ollama.com

Download your preferred model.

Example:

```bash
ollama pull llama3
```

Start Ollama.

```bash
ollama serve
```

---

# 📄 Usage

1. Start the FastAPI backend.
2. Start the React frontend.
3. Launch Ollama.
4. Upload PDF documents.
5. Ask questions about uploaded documents.
6. View previous conversations.
7. Benchmark responses.

---

# 📚 Core Modules

- Chat
- Document Upload
- Retrieval-Augmented Generation
- Embeddings
- Vector Search
- Benchmarking
- Chat Storage

---

# 📸 Screenshots

You can add screenshots here later.

Example:

```
screenshots/chat.png
screenshots/upload.png
screenshots/history.png
```

---

# 🔮 Future Enhancements

- Voice Assistant
- Image Understanding
- Multi-document Search
- Streaming Responses
- Authentication
- Docker Deployment
- Multi-user Support

---

# 👨‍💻 Author

**Bhukya Lokesh**

B.Tech Chemical Engineering

Indian Institute of Technology Madras

---

# 📄 License

Developed for educational and research purposes.