# Skills & Concepts Used

## Core AI Concepts

### 1. Retrieval-Augmented Generation (RAG)
- Combine retrieval + LLM
- Use external data (repo) instead of relying on model memory

---

### 2. Embeddings
- Convert text/code into vectors
- Capture semantic meaning

---

### 3. Vector Search
- Find similar chunks using embeddings
- Top-K retrieval

---

### 4. Prompt Engineering
- Guide LLM behavior
- Reduce hallucination
- Improve clarity

---

## System Design Concepts

### 1. Data Pipeline
- Input → processing → storage → retrieval → output

---

### 2. Stateless Architecture
- Each query independent
- No heavy memory dependency

---

### 3. Chunking Strategy
- Split large data into manageable pieces
- Maintain overlap for context continuity

---

### 4. Separation of Concerns
- Ingestion
- Processing
- Retrieval
- Reasoning

---

## Tools & Technologies

### Runtime
- Node.js

### AI
- Ollama (local LLM)
- LangChain (LCEL pipelines)

### Data Processing
- PDF / file parsing
- GitHub API / repo fetching

### Storage
- In-memory vector store (initial)
- Optional upgrade to FAISS / persistent storage

---

## Engineering Skills Demonstrated

- Backend development
- AI integration
- System design thinking
- Performance awareness
- Problem-solving mindset

---

## Key Takeaways

- AI systems are pipelines, not magic
- Retrieval quality > model size
- Simplicity beats over-engineering
- UX matters as much as AI