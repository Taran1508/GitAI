# Agents Definition

## Overview
This project is an AI-powered GitHub Repository Assistant that helps developers understand, navigate, and work with unfamiliar codebases using RAG (Retrieval-Augmented Generation).

The system is designed to behave like a **senior developer guiding onboarding**.

---

## Core Agents

### 1. Repo Ingestion Agent
**Responsibility:**
- Accept GitHub repo URL
- Fetch repository files
- Filter relevant files (code + docs)
- Ignore noise (node_modules, build, binaries)

**Output:**
- Clean text corpus of the repository

---

### 2. Chunking & Embedding Agent
**Responsibility:**
- Split files into meaningful chunks
- Maintain semantic continuity (overlap)
- Generate embeddings using local LLM

**Output:**
- Vectorized representation of repository

---

### 3. Retrieval Agent
**Responsibility:**
- Accept user query
- Convert query → embedding
- Retrieve top-k relevant chunks
- Ensure context quality

**Output:**
- Relevant code/context for answering

---

### 4. Reasoning / Answering Agent
**Responsibility:**
- Use retrieved context
- Generate accurate, grounded responses
- Avoid hallucination
- Explain like a senior developer

**Output:**
- Human-readable explanation or answer

---

### 5. Interaction Agent (Chat Layer)
**Responsibility:**
- Handle user queries continuously
- Provide “More questions? Ask here” experience
- Maintain minimal conversational continuity

---

## Special Behaviors (WOW Features)

### 🔥 Onboarding Assistant
- “Where should I start?”
- “Explain like I just joined the team”
- “Give onboarding checklist”

### 🔥 Code Understanding
- File-level explanation
- Architecture breakdown
- Feature tracing

---

## Design Philosophy

- Keep system **stateless per query** (RAG-driven)
- Avoid heavy chat memory
- Prefer **accurate retrieval over long context**
- Optimize for **developer productivity**

---

## Non-Goals

- Not a generic chatbot
- Not a full IDE replacement
- Not multi-agent orchestration heavy system

---

## Future Extensions

- Bug detection agent
- Code generation agent
- PR summarizer
- Test generator