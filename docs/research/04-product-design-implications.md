# Product Design Implications: From Research to SynapseScaffold Requirements

This document traces every major product module and UI constraint in SynapseScaffold back to its underlying evidence base, including explicit constraints on what **not** to build.

---

## 1. Traceability Table

| Product Feature / Constraint | Research Basis | Concrete Engineering & UI Requirement |
|---|---|---|
| **Operational Settings (No Diagnostic Labels)** | UKAAN Consensus (2022); College Review (2024) | Onboarding collects pacing, granularity, and format preferences—never outputs "ADHD severity" or clinical categories. Users can edit every setting at any time. |
| **Single Primary Next Action** | Henning et al. (2022) (inattention drives GPA/dropout); Barkley (2012) (working memory overload) | Dashboard surfaces one clear recommended next sprint instead of an overwhelming multi-widget grid. |
| **Micro-Sprints with Concrete Action Steps & Completion Conditions** | Langberg et al. (2014) (HOPS task planning $d=1.05$, homework completion $d=0.85$); University OTMP studies | Roadmaps convert broad topics into 10–25 min micro-sprints containing: (1) specific learning objective, (2) why it matters, (3) 2–5 concrete physical/mental action steps, (4) source page refs, and (5) an explicit completion condition. |
| **Distraction-Minimized Focus Workspace & Visual Timer** | Barkley (2012) ("point of performance" externalization & temporal myopia) | During a sprint, only the timer, current objective, step checklist, and collapsible source excerpts appear. Time is shown visually (radial ring + countdown). User retains pause/resume/stop control—no forced rigid break lockouts. |
| **No Passive Document Summaries; Mandatory Active Retrieval** | Simon-Dack et al. (2016) (surface strategy preference); BCU Active Recall Guide (citing Rawson & Dunlosky 2011) | SynapseScaffold refuses to act as a passive "summarize my PDF" wrapper. Every sprint transitions directly into active retrieval (concept quiz, blank-slate "blurting", or flashcards) with source materials hidden during recall. |
| **Source-Grounded Evaluation & Corrective Adaptation** | Cognitive retrieval cross-checking; INCUP challenge/feedback loops (Stanford CTL, 2025) | Evaluator breaks down: what was right, what was missing, what was wrong, exact source page citation, and next action. Repeated misses trigger a smaller corrective sprint on missing prerequisites rather than advancing blindly. |
| **Focus Audio Off-by-Default & Opt-In Warning** | Nigg et al. (2024) meta-analysis (white/pink noise $g=0.249$ ADHD vs. $g=-0.212$ non-ADHD; 0 brown noise trials) | Focus sound toggle defaults to **OFF**. Only white/pink noise options are offered with clear opt-in guidance explaining that background noise can reduce focus for some learners. Zero clinical claims for brown noise. |
| **Optional Virtual Study Presence Framed Honestly** | ADDA (Anderson, 1996/2025); Stanford CTL INCUP ("People") | If offered, quiet co-working presence is clearly framed as an optional behavioral focus habit—never described as clinically validated treatment. |

---

## 2. Anti-Requirements (What Research Tells Us to Refuse)

1. **No "1-Click Summarize Whole Textbook" Mode:** Encourages passive surface reading and creates an illusion of competence (Simon-Dack et al., 2016; BCU Active Recall).
2. **No Forced Rigid 25/5 Pomodoro Lockouts:** Users must be able to adjust sprint duration (10–45 min) and pause/complete early without forced lockouts that disrupt deep focus or penalize shorter attention windows.
3. **No Auto-Playing Background Audio:** Based on Nigg et al. (2024), auto-enabling white/pink noise could actively harm performance for a substantial share of users ($g = -0.212$).
4. **No Fake Reward Economies or Punitive Streaks:** Behavioral contingency rewards in HOPS relied on human school-home plans; harsh streak penalties induce avoidance and shame rather than self-monitoring. Progress views emphasize mastery and consistency without punitive resets.
5. **No Unexplainable Black-Box Difficulty Jumps:** Every adaptation (e.g., shrinking sprint steps or adding a prerequisite) must log and display a human-readable explanation so the learner builds metacognitive self-monitoring skills (Sanchez, 2025).
