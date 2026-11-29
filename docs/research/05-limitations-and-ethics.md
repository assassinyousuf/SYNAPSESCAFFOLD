# Research Limitations and Ethical Considerations

Building an evidence-informed EdTech tool for learners experiencing attention or organizational challenges carries strict scientific and ethical responsibilities. This document records the boundaries SynapseScaffold enforces across UX, copy, AI prompting, and data governance.

---

## 1. Scientific & Methodological Limitations of the Evidence Base

1. **Population Generalization Gaps**
   - **HOPS Trial (Langberg et al., 2014):** Studied $N = 47$ middle school students (ages 11–14) receiving 1:1 in-school coaching from mental health providers. Findings do **not** automatically generalize to self-directed software used by university students or adult learners.
   - **No Teacher-Rated Significance in HOPS:** While parent ratings and early GPA improved, teacher-rated organizational skills showed no significant group difference ($ps > .10$), highlighting context-specific measurement limits and unblinded parent expectancy effects.
   - **University Intervention Scarcity:** The 2023 *IJERPH* systematic review and UKAAN consensus (2022) both emphasize that non-pharmacological trials in university settings remain relatively sparse and are mostly researcher-administered rather than scalable digital systems.

2. **Self-Report vs. Clinical Verification**
   - Henning et al. (2022) and roughly half of the studies in the 2024 college systematic review relied on self-reported symptoms or self-reported grades. Self-report questionnaires (e.g., ASRS v1.1, CAARS) capture dimensional symptom frequency, not clinical diagnoses.

3. **Laboratory vs. Real-World Study Transfer (Auditory Noise)**
   - Nigg et al. (2024) note that white/pink noise trials tested brief laboratory cognitive tasks (CPT, spanboard) under unblinded conditions, with GRADE evidence certainty rated **moderate**. Long-term listening at excessive volumes carries hearing-safety risks, and **brown noise has zero RCT evidence**.

4. **Software Checklists Are Not Clinical Therapy**
   - In HOPS and CBT trials (e.g., ACCESS), outcomes depended on multi-session human rapport, treatment fidelity monitoring, and behavioral contingency structures. An automated task-breakdown app must never claim to deliver "HOPS" or "CBT."

---

## 2. Ethical & Product Guardrails

### 2.1 Non-Diagnostic Commitment (Medical Boundary)
- SynapseScaffold is strictly an **educational technology product**, not a medical device or diagnostic screener.
- The platform **never** generates diagnostic labels (e.g., "probable ADHD," "moderate executive dysfunction," "working memory impairment").
- Any optional intake reflection questions are strictly translated into **study workflow preferences** (e.g., preferred sprint length, fine vs. coarse step breakdown) and accompanied by clear consent language noting that formal clinical evaluation requires a qualified healthcare specialist (UKAAN, 2022).

### 2.2 AI Grounding & Epistemic Honesty
- **Uploaded Materials First:** All quiz items, flashcards, and answer evaluations must ground in the student's uploaded source text with preserved page/section citations.
- **Explicit Source Separation:** When AI provides explanatory analogies or prerequisite definitions beyond the uploaded file, the UI must visibly tag them as *"Explanatory context (outside uploaded file)"* so students never confuse AI commentary with syllabus facts for exams.
- **No Fabricated Citations or Arbitrary Scores:** Evaluation feedback explains what was right, missing, and wrong rather than awarding opaque numeric grades without justification.

### 2.3 Privacy, Consent, and Synthetic Demo Policy
- **Data Minimization:** Academic materials and learning logs belong strictly to the learner; users can inspect, edit preferences, export, or delete any uploaded material and its derived chunks/roadmaps.
- **Hackathon & Demo Privacy Rule:** All Round 1 and Demo Day demonstrations use **synthetic learner profiles and sample academic material**. No real clinical or sensitive user screening data is collected from hackathon participants or judges.
- **Control & Autonomy:** Learners retain full override over sprint timers, break timing, audio toggles, and adaptation suggestions—the scaffold advises and supports rather than locking or policing the student.
