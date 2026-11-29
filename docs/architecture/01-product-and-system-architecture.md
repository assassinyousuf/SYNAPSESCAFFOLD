# Product & Conceptual System Overview

> **Aethermind 2026 Competition Boundary (§§ 3.2 & 5.3):** Prior to **December 11, 2026 at 12:00 PM**, this repository contains ONLY the Round 1 static frontend prototype and high-level documentation. Backend services, database schemas, API integrations, and AI pipelines will be authored exclusively during the December 11–20 build phase.

---

## 1. Conceptual Product Loop

SynapseScaffold acts as an **external cognitive scaffold** rather than a passive document summarizer or chatbot:

```text
Student Materials -> Structured Concept Map -> Prerequisite Roadmap -> Actionable Micro-Sprint
       ^                                                                        |
       |                                                                        v
Adaptive Adjustment <- Grounded Evaluation <- Active Retrieval <- Focus Workspace
```

---

## 2. Core Functional Modules

| Module | Purpose in Learning Flow | Round 1 Prototype Status |
|---|---|---|
| **Learner Setup** | Translates self-reported pacing habits into editable study settings (sprint length, step granularity, recall format) without diagnostic labels | Simulated client-side wizard (`/onboarding`, `/settings`) |
| **Material Intelligence** | Organizes student-provided materials into page-cited concepts and prerequisite dependencies rather than passive summaries | Local `.txt`/`.md` heading preview + sample chapter simulation (`/upload`) |
| **Task Scaffolding** | Converts concepts into short micro-sprints with an objective, rationale, 2–5 checklist steps, and a clear completion check | Interactive sprint previews & roadmap track (`/roadmap`) |
| **Focus Workspace** | Minimizes distraction during execution with an externalized visual countdown timer, interactive step checklist, and opt-in audio | Working browser timer, checklist & Web Audio white/pink noise (`/sprint`) |
| **Active Retrieval & Evaluation** | Transitions from closed notes to quizzes, free-recall blurting, or flashcards, followed by source-cited feedback and visible plan adaptation | Client-side interactive adaptive demo loop (`/retrieval`, `/evaluation`) |

---

## 3. High-Level Conceptual Architecture (Planned Dec 11+)

```mermaid
flowchart LR
    UI["Static / Web Client\nNext.js + React + TypeScript"] -->|Round 1: Local State Only| UI
    UI -.->|"Round 3 (Dec 11+): Auth & API"| App["Server Orchestration Layer\nDocument Processing & Adaptation"]
    App -.-> Store["Managed Data & Private File Storage"]
    App -.-> AI["Provider-Agnostic AI Services\nStructured Educational Grounding"]
```

*Detailed backend, storage, and database specifications are withheld from the public repository prior to December 11, 2026 at 12:00 PM in compliance with Aethermind Rulebook §§ 3.2 and 5.3.*
