# Project Context

## Problem Statement

Developers struggle to understand new repositories quickly:
- No clear entry point
- Complex structure
- Missing or outdated documentation

This leads to:
- Slow onboarding
- Wasted time
- Frustration

---

## Solution

An AI-powered assistant that:
- Understands any GitHub repository
- Explains architecture
- Guides onboarding
- Answers repo-specific questions

---

## Core Idea

> “Paste a GitHub repo → get instant understanding + interactive Q&A”

---

## Target Users

- Developers onboarding into new projects
- Contributors exploring open-source repos
- Students learning real-world codebases

---

## Key Features

### 1. Repository Understanding
- Summary of project
- Tech stack identification
- File structure insights

---

### 2. Guided Onboarding (WOW)
- Where to start
- Key files explanation
- Learning path

---

### 3. Interactive Q&A
- Ask anything about the repo
- Context-aware answers
- Code-level reasoning

---

## Technical Approach

- Fetch repo → preprocess → chunk
- Generate embeddings (local LLM)
- Store in vector store (in-memory initially)
- Retrieve relevant context per query
- Generate answer using LLM

---

## Constraints

- Must be **free (local LLM via Ollama)**
- Must be **fast to build (1–3 days)**
- Must be **simple but impactful**

---

## Success Criteria

- Works on any public repo
- Gives useful onboarding guidance
- Handles follow-up questions
- Demo is clear within 10 seconds

---

## Why This Stands Out

- Solves real developer pain
- Not generic RAG
- Strong positioning (onboarding AI)
- Immediate visible value