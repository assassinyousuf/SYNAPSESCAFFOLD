# SynapseScaffold — Visual Direction & Dual-Mode Design System

> **Phase Scope (Aethermind 2026 Rulebook §§ 3.2 & 5.3):** Frontend-only static prototype and visual architecture. Zero backend, SQL, API, or AI pipeline implementations.

---

## 1. Reference Inspection: `https://aethermind.bracucc.org`

### Observed Facts vs. Inspection Gap
* **Observed via web search:** `aethermind.bracucc.org` runs on **Next.js** (`/_next/image`), features a dark futuristic AI-challenge theme with hero visual `aethermind-hero.webp`, banner copy *"The National Innovation Challenge 2026 — চিন্তা • সৃষ্টি • পরিবর্তন (Think • Create • Transform)"*, and dedicated sections for Hero, 6 UN SDG-aligned Tracks, Prize Pool (`৳200,000`), Timeline, and Eligibility.
* **Direct visual inspection gap:** Live Chrome DevTools rendering could not connect because remote debugging (`DevToolsActivePort`) was unavailable on the local Chrome instance. Exact live CSS font names, color hexes, Three.js scene meshes, and scroll choreography of `aethermind.bracucc.org` were **not directly observed** and are **not fabricated**.

### Design Translation Goals for SynapseScaffold
Rather than cloning an event landing page, SynapseScaffold translates **high-contrast futuristic precision, spatial depth, and narrative scroll polish** into a dedicated cognitive EdTech tool:
- **Avoid generic AI slop:** No purple-to-blue gradients, no busy dashboard clutter, no random floating neon rings.
- **Purposeful depth:** 3D visual structures depict *cognitive decomposition* (scattered textbook concepts crystallizing into an ordered prerequisite map) and *adaptive detouring*.

---

## 2. Audit of Current SynapseScaffold Frontend (`src/`)

| Strength (Keep) | Current Visual / UX Gap (Upgrade Target) |
|---|---|
| Strong static export hygiene (`output: "export"`, `tsc` 0 errors, `sloplint` 0 FAIL) | Every screen uses the same flat light-stone 2D card aesthetic; `/` lacks memorable showcase depth |
| Single next action on `/dashboard` and distraction-minimized `/sprint` timer | No deliberate visual shift between **Exploring** a course universe and **Focusing** on a single task |
| Solid interactive 10-step adaptive demo loop in client state | `/roadmap` is a linear button list; lacks a true spatial Knowledge Map (`/knowledge-map`) or dedicated `/materials` library and `/progress` view |
| `prefers-reduced-motion` CSS media query support | Lacks an explicit user-facing **Motion Intensity** control (`Off / Reduced`, `Subtle`, `Expressive`) for ADHD sensory comfort |

---

## 3. Core Visual Identity: "Neural Observatory"

### Color System (Mixed in OKLCH — Dual-Mode Tokens)

#### Mode A: **Explore** (Cinematic Dark Observatory)
| Token | Value | Role |
|---|---|---|
| `--explore-void` | `#070B10` (`oklch(14% 0.015 235)`) | Deep midnight obsidian canvas (avoids harsh pure `#000` halation) |
| `--explore-panel` | `#0E151E` (`oklch(19% 0.018 235)`) | Elevated obsidian glass panel with crisp `1px` specular edge (`rgba(168, 226, 214, 0.14)`) |
| `--explore-surface-2` | `#141E29` (`oklch(24% 0.02 235)`) | Secondary tinted well inside panels |
| `--explore-ink` | `#EDF4F2` (`oklch(95.5% 0.008 185)`) | Primary readable ink (`>13:1` contrast) |
| `--explore-ink-muted` | `#95A9A6` (`oklch(71% 0.016 190)`) | Secondary labels & page metadata (`>6.5:1` contrast) |
| `--signal-synapse` | `#2EE5A8` (`oklch(80% 0.14 166)`) | Primary interactive CTAs, active sprint paths, mastered nodes |
| `--signal-cobalt` | `#52A8FF` (`oklch(71% 0.135 245)`) | Structural depth rims, prerequisite edges, secondary highlights |
| `--signal-amber` | `#F5A524` (`oklch(78% 0.15 74)`) | Adaptive corrective sprints, detected gaps (always paired with icon + text) |

#### Mode B: **Focus** (Distraction-Minimized Sanctuary — User Chooses Light Paper OR Dusk Slate)
| Variant | Canvas | Surface | Ink | Focus Accent |
|---|---|---|---|---|
| **Focus Mineral Paper (Default)** | `#F5F7F5` | `#FCFDFC` | `#161F1C` | `#1A5E52` (Calm Pine) |
| **Focus Low-Glare Dusk** | `#10151A` | `#161D24` | `#E8EFEE` | `#2EE5A8` (Muted Teal) |

### Typography System
- **Display (`Explore` Hero & Stage Headings):** `Space Grotesk` (`600`, `700`, `-0.03em` tracking, `1.05` line-height)
- **UI & Extended Reading (`Focus` + Body):** `Plus Jakarta Sans` (`400`, `500`, `600`, `1.6` line-height, `max-width: 65ch`)
- **Numeric Clocks, Page Citations & Technical Data:** `JetBrains Mono` (`tabular-nums`)

---

## 4. Two-Mode Experience & Transition Contract

| Dimension | Mode A: **Explore** | Mode B: **Focus** |
|---|---|---|
| **Screens** | `/` Landing, `/dashboard` (hub), `/materials`, `/upload`, `/roadmap`, `/knowledge-map`, `/progress` | `/sprint` Focus Workspace, `/retrieval`, `/evaluation` (calm review), `/onboarding` |
| **3D / WebGL** | Purposeful interactive R3F scenes (knowledge lattice, crystallization, constellation) | **Zero 3D backgrounds**; WebGL canvas unmounts cleanly to free GPU and clear visual noise |
| **Navigation** | Clear persistent top bar (`5` primary destinations + Mode pill) | Collapses to single minimal header bar (*Return to Roadmap* + *Active Sprint Clock* + *Quiet Mode*) |
| **Motion Budget** | Controlled by user Motion setting (`Expressive` / `Subtle` / `Off`) | Micro-state transitions only (`120ms`–`180ms` opacity/color); zero background drift |
| **Transition** | Clicking **"Enter Focus Workspace"** performs a deliberate `240ms` surface dissolve from dark observatory into calm Focus Sanctuary (instant when `Reduced Motion` is enabled). | — |

---

## 5. Non-Negotiable ADHD-First Design Rules

1. **One Primary Action Per Screen:** Every view highlights one unambiguous next button (`Start this sprint`, `Submit for feedback`, `Start 8-min corrective sprint`).
2. **One Active Task at a Time:** During Focus Mode, downstream roadmap nodes and unrelated progress numbers are hidden.
3. **Adjustable Motion Intensity Control:** Stored in preferences and accessible directly from top navigation (`Off`, `Subtle` default, `Expressive`). Never defaults to aggressive camera sweeps.
4. **Zero Cognitive Noise:** No notification red dots, no streak guilt timers, no flashing animations (`>3 Hz`), no overlapping telemetry cards.
5. **Instant Recovery:** Leaving or pausing mid-sprint preserves elapsed time and step checks cleanly with a gentle *"Resume where you left off"* affordance.
6. **Inclusive Contrast & Typography:** Body text `>= 16px`, focus rings instant and `>= 3:1` contrast, every color state paired with clear label + icon.
