## Project Structure

```text
local-ai-assistant/
│
├── app/
│   ├── api/                 # API routes
│   ├── database/            # ChromaDB & database models
│   ├── schemas/             # Pydantic schemas
│   ├── services/            # RAG, LLM, embeddings, PDF processing
│   ├── utils/               # Logger & utility functions
│   └── main.py              # FastAPI entry point
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── assets/
│   │   └── App.jsx
│   └── package.json
│
├── screenshots/
├── uploads/
├── storage/
├── requirements.txt
└── README.md
```

---

## Installation

### 1. Clone the Repository

```bash
git clone git@github.com:Lokesh-2005-web/local-ai-assistant.git
cd local-ai-assistant
```

---

### 2. Create a Virtual Environment

```bash
python3 -m venv .venv
```

Activate it:

**macOS / Linux**

```bash
source .venv/bin/activate
```

**Windows**

```bash
.venv\Scripts\activate
```

---

### 3. Install Backend Dependencies

```bash
pip install -r requirements.txt
```

---

### 4. Install Frontend Dependencies

```bash
cd frontend
npm install
cd ..
```

---

### 5. Start Ollama

```bash
ollama serve
```

In another terminal, pull the model (only once):

```bash
ollama pull llama3.2
```

---

### 6. Start Backend

```bash
uvicorn app.main:app --reload --port 8001
```

---

### 7. Start Frontend

```bash
cd frontend
npm run dev
```

Open:

```
http://localhost:5173
```

---

## Workflow

1. Upload one or more PDF documents.
2. Documents are split into chunks.
3. Embeddings are generated and stored in ChromaDB.
4. User asks questions.
5. Relevant document chunks are retrieved.
6. Ollama generates context-aware responses.
7. Chat history is stored locally for future reference.

---

## Future Improvements

- User Authentication
- Multiple LLM Support
- Voice-based Chat
- Image & OCR Support
- Cloud Deployment
- Streaming Responses
- Conversation Export
- Benchmark Dashboard
- Document Management (Rename/Delete)

---

## Author

**Bhukya Lokesh**

B.Tech Chemical Engineering  
Indian Institute of Technology Madras (IIT Madras)

GitHub: https://github.com/Lokesh-2005-web

---

## License

This project is intended for educational and learning purposes.