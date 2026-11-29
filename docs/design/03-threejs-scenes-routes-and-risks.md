# Three.js Scene Specifications, Screen Mapping & Risk Audit

---

## 1. Major 3D Scene Specifications

### Scene 1: `AST-01` — Landing Hero Cognitive Observatory (`/`)
* **Camera & Movement:** `PerspectiveCamera`, `fov: 40`, initial position `[0, 0.8, 8.5]`, looking at `[0.6, 0, 0]` (right-weighted so the left headline column stays crisp and unobstructed). Mouse pointer adds damped `±0.25` parallax when `motionLevel !== 'off'`.
* **Lighting Rig:**
  - `AmbientLight('#9ec5d6', 0.45)`
  - Key `DirectionalLight('#2EE5A8', 1.4)` at `[5, 6, 4]`
  - Cool rim `DirectionalLight('#52A8FF', 1.1)` at `[-6, -3, -4]`
  - Subtle warm point accent `PointLight('#F5A524', 0.5, 8)` near the adaptive detour node only.
* **Materials & Geometry:**
  - 14 instanced or grouped `IcosahedronGeometry(0.28, 1)` concept nodes + 2 thin `TorusGeometry(3.4, 0.012, 16, 96)` orbital reference rings + `Line2` / quadratic bezier prerequisite connections.
  - Background ambient particles: `Points` buffer capped at **140 vertices**, size `0.025`, opacity `0.35`, zero twinkling/flashing.
* **Animation & Scroll Interaction:**
  - Driven via normalized `scrollProgress` (`0.0 -> 1.0` across hero + story band): at `0.0`, nodes float softly in two loose clusters ("unstructured textbook"); by `0.6`, camera orbits `18 deg` and nodes align smoothly into a 4-tier prerequisite lattice with a single illuminated next-sprint path.
* **Performance Constraints:** `dpr={[1, 1.5]}`, `antialias: true`, `powerPreference: "high-performance"`, no `EffectComposer` bloom pass (use crisp additive halo sprites instead), `< 35` draw calls, automatic static `AST-04` image fallback if WebGL2 fails or `motionLevel === 'off'`.

### Scene 2: `AST-02` — Spatial Knowledge Constellation (`/knowledge-map` & `/roadmap`)
* **Camera & Movement:** Initial `[0, 2.2, 10.5]`, `OrbitControls` constrained (`enableZoom: false` on page scroll to prevent scroll-trapping, `maxPolarAngle: Math.PI * 0.62`, `minPolarAngle: Math.PI * 0.28`, `enableDamping: true`). Clicking or pressing `Enter` on a concept smoothly eases camera target onto that node (`400ms`).
* **State Encoding (Color + Shape, Never Color Alone):**
  - `mastered`: Solid faceted obsidian shell + bright `#2EE5A8` inner core + outer ring.
  - `ready` / `in_progress`: Double orbital gimbal ring + crisp highlight.
  - `needs_review` (Adapted): `#F5A524` detour arc branching off to a smaller satellite node (`Corrective Sprint`).
  - `locked`: Translucent wireframe (`opacity: 0.28`) with dotted prerequisite paths.
* **Accessibility Twin:** Instant top-bar toggle switches seamlessly between **3D Spatial View** and **Accessible 2D Prerequisite Track / Table** so screen-reader, keyboard-only, and motion-sensitive users never hit a WebGL barrier.

### Scene 3: `AST-03` — Material Crystallization Visualizer (`/upload`)
* **Camera & Geometry:** Static orthographic-leaning perspective (`fov: 32`, `[0, 1.2, 6.2]`), single `InstancedMesh` of 96 faceted shards (`1` draw call).
* **Behavior:** Driven strictly by upload/parsing stage (`0.0` Idle Sheet Stack → `0.33` Chunking → `0.66` Concept Extraction → `1.0` Ordered Roadmap Rails). Zero idle CPU burn when static.

---

## 2. Nine-Screen Redesign Mapping

| # | Screen & Route | Mode | Visual Layout & Signature Element | Interactive Prototype Scope (Round 1) |
|---|---|---|---|---|
| 1 | **Landing** (`/`) | **Explore** | Full-bleed Obsidian Observatory (`AST-01`) with crisp left headline, mode philosophy, interactive sprint preview, and 3-beat scroll crystallization | Static + live R3F scene; links to `/dashboard` and `/onboarding` |
| 2 | **Dashboard** (`/dashboard`) | **Explore-Lite** | Calm dark observatory hub: single giant **"Your Next Action"** hero card + compact mini constellation preview (`AST-02` preview) + clean adaptation log | Reads `localStorage` state; 1-click entry into Focus Mode |
| 3 | **Material Library** (`/materials`) | **Explore** | Clean library grid showing uploaded/sample courses, page counts, chunk counts, and `AST-08` visual stack | Switch active material, launch upload, view extracted topics |
| 4 | **Document Upload** (`/upload`) | **Explore** | Drag-and-drop frosted glass dropzone paired directly beside live `AST-03` crystallization visualizer | Parses `.txt`/`.md` headings locally; simulates 4-stage pipeline for `.pdf`/`.docx`/`.pptx` |
| 5 | **Learning Roadmap** (`/roadmap`) | **Explore** | Structured prerequisite rail + sticky micro-sprint inspector showing objective, *why it matters*, steps, and completion condition | Switch between Rail View and 3D Constellation link; launch any unlocked sprint |
| 6 | **Knowledge Map** (`/knowledge-map`) | **Explore** | Full-canvas interactive 3D prerequisite constellation (`AST-02`) + side detail drawer + 2D accessible fallback toggle | Inspect nodes, view multi-source citations, see live adapted detour node after misconception |
| 7 | **Focus Workspace** (`/sprint`) | **Focus** | **Zero 3D.** Smooth transition to Calm Sanctuary (Paper or Low-Glare Dusk). Visual radial timer, single objective, step checklist, collapsible source text, off-by-default Web Audio | Real timer, step state, quiet chrome toggle, transitions directly to `/retrieval` |
| 8 | **Active Recall & Evaluation** (`/retrieval`, `/evaluation`) | **Focus** | Closed-notes Quiz / Blurting / Flashcards → clean 5-part grounded feedback card + `AST-07` Adaptive Detour visual when corrective sprint inserts | Genuine local rubric check + 1-click demo triggers (`Test misconception` / `Test complete answer`) |
| 9 | **Progress & Mastery** (`/progress`) | **Explore** | `AST-06` Synaptic Mastery Core + concept mastery breakdown + chronological adaptation timeline + spaced revision queue preview | Reflects live state updates from completed sprints & adaptations |

*(Existing `/onboarding` and `/settings` routes stay intact and gain the **Motion Intensity** and **Focus Theme (`Paper` / `Dusk`)** toggles.)*

---

## 3. Performance & ADHD Accessibility Risk Register

| Risk | Category | Impact | Concrete Mitigation |
|---|---|---|---|
| **WebGL motion overstimulates ADHD learners** | Cognitive Accessibility | High | Strict **Mode B (`Focus`) unmounts WebGL completely**; global **Motion Intensity (`Off` / `Subtle` / `Expressive`)** control in header; auto-honors `prefers-reduced-motion: reduce`. |
| **Dark-mode halation hurts readability during long study** | Visual Ergonomics | High | Reserve `#070B10` dark observatory for **Explore** only; default **Focus Mode** to soft low-glare **Mineral Paper** (`#F5F7F5`) with optional Dusk mode (`#10151A`) and `>= 65ch` prose limits. |
| **3D canvas blocks page scrolling or keyboard focus** | Usability / A11y | High | Disable wheel zoom on inline R3F scenes (`enableZoom={false}`); provide **2D Accessible Prerequisite List** toggle on `/knowledge-map`; keep `canvas` `aria-hidden="true"` with real semantic HTML controls beside/over it. |
| **Heavy Three.js bundle / GPU thermal drain on student laptops** | Performance | High | Lazy-load R3F scenes via `next/dynamic(..., { ssr: false })` only on Explore routes; avoid `EffectComposer` bloom; cap `dpr={[1, 1.5]}` and particle count (`<= 140`); provide instant `AST-04` static fallback on `webglcontextlost`. |
| **Static export (`output: "export"`) asset loading failures** | Deployment | Medium | Keep any generated PNG/WebP assets inside `public/assets/` with `images: { unoptimized: true }` and relative/root `/assets/...` paths; no runtime external CDN dependencies. |
| **Rulebook § 5.3 over-reach during UI upgrade** | Competition Compliance | Critical | Zero backend/SQL/API/AI implementations; all simulated crystallization, roadmap adaptation, and evaluation remain transparent Round 1 static mockups. |
