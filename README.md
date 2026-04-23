# GitAI — AI that Understands Any GitHub Repository   ![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)

> Ask questions about any GitHub repo and get **code-grounded answers with file references** — no hallucinations.

---

## 🔥 Why GitAI?

Most “AI repo tools”:

* ❌ give generic summaries
* ❌ hallucinate features
* ❌ don’t reference actual code

**GitAI fixes that.**

- ✅ Every answer is grounded in real files
- ✅ Strict no-hallucination system
- ✅ File-referenced explanations (`[filePath]`)
- ✅ Works on any public GitHub repository

---

## ⚙️ How It Works

```text
GitHub Repo → Fetch Files → Chunk → Embed → Retrieve → LLM → Answer
```

* 📂 Recursive repo ingestion (GitHub API)
* ✂️ Smart chunking with metadata (`filePath`)
* 🧠 Embeddings via Ollama (`nomic-embed-text`)
* 🔎 Context retrieval with diversity control
* 🤖 LLM answers using strict prompts (no guessing)

---

## ✨ Features

* 🔍 Ask anything about a repo
* 🧾 Answers include **actual file references**
* 🚫 Zero hallucination fallback
* 🧠 Smart retrieval (max 2 chunks per file)
* ⚡ CLI-based, fast and lightweight

---

## 🖥️ Demo

```bash
? Enter the GitHub repository URL:
https://github.com/expressjs/express

? Ask a question:
where is app entry

📝 Answer:
[src/index.tsx]
This file contains the application entry point.
```

---

## 🚀 Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/YOUR_USERNAME/git-ai.git
cd git-ai
```

---

### 2. Install dependencies

```bash
npm install
```

---

### 3. Setup environment

Create a `.env` file:

```env
GITHUB_TOKEN=your_github_token
```

---

### 4. Start Ollama

```bash
ollama serve
ollama pull llama3
ollama pull nomic-embed-text
```

---

### 5. Run the app

```bash
npm start
```

---

## 🧠 Example Questions

* `where should I start`
* `where is app entry`
* `how is data handled`
* `does it use redux`

---

## 🏗️ Project Structure

```
src/
  services/
    repo.service.js   → GitHub ingestion
    rag.service.js    → embeddings + retrieval
    qa.service.js     → LLM + prompt routing
  config/
    prompt.js
    prompts.special.js
  index.js            → CLI entry point
```

---

## 🧩 Tech Stack

* Node.js
* LangChain
* Ollama (LLM + Embeddings)
* GitHub API

---

## 🎯 What Makes This Different?

This is NOT a basic RAG demo.

👉 It enforces:

* strict grounding
* file-based reasoning
* deterministic fallback

👉 Result:

> Answers you can actually trust.

---

## 📌 Future Improvements

* Web UI (instead of CLI)
* Repo visualization (dependency graph)
* Multi-repo comparison
* Persistent vector storage

---

## 🤝 Contributing

PRs are welcome. Feel free to improve retrieval, UX, or add features.

---

## 📝 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

Taran Mesala  
GitHub: https://github.com/Taran1508

---

## ⭐ If you like this project

Give it a star — it helps a lot!
