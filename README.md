# SynapseScaffold

**An evidence-informed adaptive learning scaffold that transforms student-provided study materials into structured micro-sprints, distraction-minimized focus sessions, active retrieval checks, and visible performance-driven adaptation.**

---

## Competition Development Status (Aethermind 2026)

* **Current Stage:** **Round 1 — Static Frontend Prototype & Research Documentation**
* **Compliance Notice (Rulebook §§ 3.2 & 5.3):** Prior to **December 11, 2026 at 12:00 PM**, this repository contains **only** the static frontend UI prototype (`output: "export"`), research documentation, and high-level conceptual architecture.
* **Important Transparency Note:** **No backend server, database, authentication system, external API integration, or live AI/ML model implementation currently exists in this repository.** All adaptive workflows in the Round 1 UI run entirely in browser state using synthetic sample academic data. Backend, database, and AI integration will be built exclusively during the December 11–20 Round 3 window.

---

## 1. Problem Statement

Many university students—especially learners navigating attention fatigue, executive overload, or weak self-regulation habits—do not struggle because they lack conceptual intelligence. They struggle because conventional study tools assume students can independently plan chapters, initiate tasks without friction, sustain focus without temporal cues, and evaluate their own recall objectively.

Generic AI chatbots and 1-click PDF summarizers worsen the problem by encouraging passive skimming ("illusion of competence") rather than active retrieval.

---

## 2. Proposed Solution & UN SDG Alignment

**SynapseScaffold** provides an external learning scaffold grounded in educational psychology and ADHD study-strategy research ([docs/research/](docs/research/01-research-synthesis.md)). It helps students move from an overwhelming textbook chapter to **one clear next action**.

* **SDG Target 4.4:** Supports university students and youth in mastering technical skills needed for employment through structured active learning.
* **SDG Target 4.7:** Promotes equitable, inclusive study support adaptable to diverse cognitive pacing needs without requiring costly private coaching or clinical diagnosis.

*(SynapseScaffold is strictly an EdTech learning tool—not a medical device, clinical diagnostic screener, or therapy product.)*

---

## 3. Core Features (Demonstrated in Round 1 UI Prototype)

1. **Non-Diagnostic Learner Setup (`/onboarding`, `/settings`):** Translates pacing preferences (sprint length, step breakdown granularity, explanation style, recall format) into editable session defaults without medical labels.
2. **Material Intelligence (`/upload`):** Demonstrates extracting sections, page numbers, and prerequisite relationships from study documents (locally parses `.txt`/`.md` headings in the browser and simulates full extraction for `.pdf`/`.docx`/`.pptx`).
3. **Prerequisite Learning Roadmap (`/roadmap`):** Orders concepts by dependency so learners unlock downstream topics cleanly instead of guessing where to start.
4. **Distraction-Minimized Focus Workspace (`/sprint`):** Externalizes time via a visual countdown ring, displays one active sprint objective and concrete step checklist, includes collapsible page-cited excerpts, and keeps browser-synthesized white/pink noise strictly **off by default**.
5. **Active Retrieval (`/retrieval`):** Closes source excerpts to test genuine memory across three modes: **Guided Concept Quiz**, **Free-Recall Blurting**, and **Active Flashcards**.
6. **Grounded Feedback & Visible Adaptation (`/evaluation`):** Breaks down what was understood, missing, and incorrect against source citations—and visibly inserts a smaller **8-minute Corrective Micro-Sprint** when a conceptual gap is detected.

---

## 4. Product Workflow

1. Configure study pacing in **Learner Setup** (or jump straight into **Study Hub**).
2. Load sample computer networking material (or upload `.txt`/`.md`/`.pdf` in the **Materials** preview).
3. Inspect the prerequisite-ordered **Learning Roadmap** and launch the active micro-sprint.
4. Work through steps inside the **Focus Workspace** using the visual countdown clock.
5. Complete **Active Retrieval**—try clicking **"Test misconception"** to see the **Adaptive Engine** insert a corrective micro-sprint, then complete it and submit a full answer to unlock the next topic.

---

## 5. Technology Overview

### Implemented in Round 1 (Static Frontend Only)
* **Framework:** Next.js 15 (App Router, configured with `output: "export"` and `trailingSlash: true` for 100% static deployment)
* **UI & Styling:** React 19, TypeScript, Tailwind CSS v4, Lucide Icons (`lucide-react`)
* **Client-Side Prototype State:** React Context + `localStorage` persistence over synthetic course data + Web Audio API client-side noise synthesis

### Planned for Round 3 Build Phase (Starting Dec 11, 2026)
* Backend orchestration, relational persistence with per-user access isolation, private document storage, and source-grounded AI extraction/evaluation services (not implemented in Round 1).

---

## 6. Setup Instructions (Static Frontend Prototype)

Requires **Node.js 20+** and **npm**.

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

To generate the 100% static deployable bundle (`out/`):

```bash
npm run build
```

---

## 7. Prototype Screens & Documentation

* **Live Prototype Routes:** `/`, `/onboarding`, `/dashboard`, `/upload`, `/roadmap`, `/sprint`, `/retrieval`, `/evaluation`, `/settings`
* **Screenshots:** Not yet captured in the repository (static deployment preview can be verified directly by running locally or via the deployed Round 1 Vercel link).
* **Documentation:**
  * [Conceptual Architecture Overview](docs/architecture/01-product-and-system-architecture.md)
  * [Research Synthesis & Evidence Matrix](docs/research/01-research-synthesis.md)
  * [Visual Direction & 3D Asset Package](docs/design/01-visual-direction-and-modes.md)
  * [Verified Project Timeline](docs/timeline.md)

---

## 8. AI Tools & Open-Source Disclosure (Rulebook § 7.2)

* **Research Workspace:** Google NotebookLM was used offline to organize and cross-check the 14 peer-reviewed studies and pedagogical sources documented in `docs/research/` (NotebookLM is not a runtime dependency of the app).
* **Development Assistance:** AI coding and documentation assistants (Claude / Gemini in Antigravity IDE) were used to assist with literature synthesis formatting, documentation, and static TypeScript/React UI scaffolding.
* **Open-Source Libraries:** `next`, `react`, `react-dom`, `tailwindcss`, `lucide-react`, `typescript`.
* **Runtime AI Status:** Zero live AI APIs or models are connected in this Round 1 static frontend repository.

---

## 9. License

Released under the [MIT License](LICENSE).
