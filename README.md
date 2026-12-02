# EduAI: Intelligent Examination & Assessment Platform

> Turn study material into exams in minutes. Teachers upload a document or type a topic, AI writes
> source-cited questions, students sit a webcam-monitored exam, and teachers watch results and
> proctoring alerts arrive live.

**Live demo:** https://130-210-110-80.sslip.io

![Stack](https://img.shields.io/badge/React-Vite%20%2B%20Tailwind-009B4D)
![Stack](https://img.shields.io/badge/Spring%20Boot-3.3%20%2F%20Java%2021-009B4D)
![Stack](https://img.shields.io/badge/FastAPI-LangChain%20%2B%20RAG-009B4D)
![Stack](https://img.shields.io/badge/Kafka-event%20streaming-FFCC00)
![Stack](https://img.shields.io/badge/PostgreSQL-pgvector-FFCC00)

---

## What it does

EduAI is a multi-service platform that covers the whole exam lifecycle:

1. **Ingest:** a teacher uploads study material (PDF, DOCX, PPTX, TXT) **or** types a topic such as
   "Aerospace". For topics, a web-search agent fetches fresh sources and the article text is cleaned and extracted.
2. **Understand:** the text is chunked, embedded and stored in PostgreSQL with pgvector (a RAG pipeline).
3. **Generate:** an LLM writes MCQ, true/false and subjective questions at Easy, Medium or Hard difficulty,
   **grounded in the retrieved chunks**. Every question carries a source citation (document, or URL plus
   retrieval date), and there is no ungrounded LLM-only mode, so every question is traceable.
4. **Review and publish:** the teacher edits, approves and assembles questions into an exam paper.
5. **Examine:** students take the exam in a secure web interface. Objective answers are scored automatically.
6. **Proctor:** the browser watches for a missing face (MediaPipe) and tab switching. Only small derived
   events leave the browser, never video. They flow through Kafka to the backend and out to the teacher live.
7. **Analyse:** results, score distribution, weak topics and personalised study recommendations.

## Features

| Area | Highlights |
|---|---|
| **Accounts** | Admin, Teacher and Student roles; stateless JWT auth with Spring Security |
| **Ingestion** | File upload (PDF/DOCX/PPTX/TXT, up to 20 MB) and topic search (Tavily/Serper + trafilatura) with a monthly search cap |
| **RAG question generation** | pgvector retrieval, MCQ / true-false / subjective, three difficulty levels, per-question citations, job tracking |
| **Exam builder** | Review, edit and approve generated questions; build and publish papers |
| **Exam interface** | Timed attempts, answer saving, automatic scoring of objective questions |
| **AI proctoring** | Face-presence detection (MediaPipe) and tab-switch detection, with events streamed asynchronously |
| **Live dashboard** | Proctoring flags and submissions pushed to the teacher over WebSocket in real time |
| **Analytics** | Per-exam statistics, weak and strong topics, and rule-based student recommendations that cite the source material |
| **Design** | Modern landing page, popup sign-in, dark and light themes |
| **DevOps** | Docker Compose, GitHub Actions CI/CD, automatic HTTPS, push-to-deploy |

## Architecture

```mermaid
flowchart LR
  B[Browser<br/>React + MediaPipe] -->|HTTPS| C[Caddy<br/>TLS + routing]
  C -->|/api/auth, teacher, student, admin<br/>/ws| BE[Spring Boot<br/>auth, exams, scoring, WebSocket]
  C -->|/api/ingest, generate, rag| AI[FastAPI AI service<br/>ingest, RAG, LLM]
  B -. proctor events .-> BE
  BE -->|publish / consume| K[(Kafka<br/>proctoring events)]
  K --> BE
  BE --> DB[(PostgreSQL<br/>+ pgvector)]
  AI --> DB
  AI --> LLM[Gemini / Groq]
  AI --> WEB[Tavily / Serper]
  BE -->|live alerts| B
```

Key decisions:

- **JWT shared by two services.** The backend issues tokens; the AI service validates them itself with the
  same secret, so the browser can call it directly without an extra hop.
- **Event-driven proctoring.** Suspicious events are published to Kafka and stored by a consumer, instead of being
  written straight to the database. This decouples the exam from the database, absorbs bursts, and allows replay.
  The consumer then pushes each stored event to teachers over WebSocket.
- **Privacy-friendly proctoring.** Inference runs in the browser; only derived events leave the client.
- **One database.** Relational data and vector embeddings live together in PostgreSQL with pgvector.
- **Grounded generation.** Questions come only from retrieved source text, each with its citation.

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, Tailwind CSS, framer-motion |
| Backend | Java 21, Spring Boot 3.3, Spring Security, JWT, Flyway, WebSocket |
| AI service | Python 3.11, FastAPI, LangChain, sentence-transformers, Gemini and Groq LLMs |
| Retrieval | PostgreSQL 16 with pgvector |
| Streaming | Apache Kafka 3.8 (KRaft mode, no ZooKeeper) |
| Computer vision | MediaPipe (browser) |
| Infrastructure | Docker and Docker Compose, Caddy (automatic HTTPS), GitHub Actions, Oracle Cloud (ARM VM) |

## Run it locally

Requirements: Docker Desktop.

```bash
cp .env.example .env        # then fill in your own keys (see below)
docker compose up --build
```

| What | Where |
|---|---|
| App | http://localhost:5173 |
| Backend | http://localhost:8080 |
| AI service docs | http://localhost:8000/docs |
| Kafka UI | http://localhost:8085 |

### Environment variables (`.env`, never commit it)

| Variable | Purpose |
|---|---|
| `POSTGRES_DB` / `POSTGRES_USER` / `POSTGRES_PASSWORD` | Database credentials |
| `JWT_SECRET` | Shared signing secret (backend and AI service); use a long random value |
| `GEMINI_API_KEY`, `GEMINI_MODEL` | Google Gemini (model ID, for example `gemini-3.1-flash-lite`) |
| `EDUAI_GROQ_KEY`, `GROQ_MODEL` | Groq key (starts with `gsk_`) and model, for example `openai/gpt-oss-120b` |
| `TAVILY_API_KEY` / `SERPER_API_KEY` | Topic search providers |
| `HUGGINGFACE_API_KEY` | Optional |

The `scripts/` folder holds PowerShell test scripts that exercise each module against a running stack
(for example `test-generate.ps1`, `test-live.ps1`, `test-analytics.ps1`).

## Deployment and CI/CD

Production runs on a free Oracle Cloud ARM VM using `docker-compose.prod.yml`. Only Caddy is public
(ports 80 and 443); Postgres, Kafka, the backend and the AI service stay on the internal Docker network.

Every push to `main` triggers `.github/workflows/ci-cd.yml`:

1. **CI:** build and test the backend, check the AI service, build the frontend, validate the compose file and build images.
2. **CD:** if everything passes, sync the code to the VM over SSH, rebuild the containers and run a smoke test.

Full setup steps are in [`DEPLOY.md`](DEPLOY.md). A nightly database backup runs on the VM.

## Roles at a glance

- **Student:** see published exams, take them, view results and a personal progress page with weak topics.
- **Teacher:** ingest material, generate and review questions, build and publish exams, watch the live proctoring
  dashboard, and read exam analytics.
- **Admin:** platform-level access (role-protected admin endpoints).

## Project structure

```
backend/      Spring Boot API: auth, exams, attempts, proctoring consumer, analytics, WebSocket
ai-service/   FastAPI: ingestion, embeddings, RAG, question generation
frontend/     React app: landing page, dashboards, exam player, analytics
infra/        Database init scripts
scripts/      PowerShell test scripts and deployment scripts
.github/      CI/CD workflow
```

## Known limits and roadmap

Deliberately **not** in v1:

- AI evaluation of subjective answers (semantic similarity); subjective answers are currently graded by the teacher
- Adaptive difficulty exams
- YOLO-based multi-person and phone detection
- Voice-based viva
- Coding assessment module
- AI tutor chatbot
- Multilingual support
- Plagiarism detection

Other honest notes: scanned (image-only) PDFs are not supported yet, free LLM tiers are rate limited so
generation falls back between providers, and the free-tier hosting can sleep or be reclaimed when idle.

## Author

Built by Ayush ([@ayush89-code](https://github.com/ayush89-code)).
