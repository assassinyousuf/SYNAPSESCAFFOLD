# SynapseScaffold — 3D Asset Inventory & Generation Package

---

## 1. Unified Art Direction Bible (Coherence Rules)

To ensure procedural Three.js meshes and generated static/transparent image assets look like one cohesive product:

- **Material Grammar:** Smoked obsidian matte stone (`#0E151E`, `roughness: 0.72`, `metalness: 0.15`), frosted refractive optical glass (`roughness: 0.16`, `transmission: 0.78`, `ior: 1.45`), and hair-thin brushed titanium splines.
- **Lighting Signature:** Studio dark-field rim lighting—never harsh neon bloom. Primary cool ice-cobalt fill (`#52A8FF` at low intensity) from upper left; crisp synaptic cyan-teal rim light (`#2EE5A8`) from lower right; warm solar amber (`#F5A524`) strictly reserved for corrective/adapted focal paths.
- **Form Language:** Faceted low-poly/icosahedral prisms, concentric orbital guide arcs, clean connecting filaments, and translucent layered sheets (symbolizing textbook pages structuring into knowledge nodes).
- **Strict Bans:** Zero floating text labels inside generated images, zero cyberpunk cityscapes, zero glowing human brain clichés, zero rainbow/purple-blue gradients.

---

## 2. Visual Asset Inventory

| ID | Asset Name | Purpose | Placement | Visual Description | Dimensions / Aspect | Animation Requirements | Implementation Medium |
|---|---|---|---|---|---|---|---|
| **AST-01** | Hero Cognitive Observatory | Shows scattered syllabus fragments organizing into a structured learning lattice | `/` Landing Hero (right/full stage) | 12–16 translucent obsidian-glass nodes linked by glowing teal prerequisite filaments inside two thin tilted orbital guide rings | Responsive viewport (`16:9` / `1200x760` stage) | Gentle hover parallax (`<= 4 deg`), subtle node breath (`0.05 rad/s`), scroll-scrubbed cluster convergence; pauses when `Motion = Off` | **Procedural Three.js / R3F Scene** (with `AST-04` static fallback) |
| **AST-02** | Spatial Knowledge Constellation | Interactive 3D concept graph showing prerequisites, mastery, and adapted detours | `/knowledge-map` & `/roadmap` 3D toggle | Force-layered 3D prerequisite nodes (Mastered = Teal core, Active = Pulsing ring, Adapted = Amber detour loop, Locked = Ghost wireframe) | Full canvas (`min-h-[540px]`, `16:10`) | Smooth damped camera focus on selected node (`450ms` cubic ease); keyboard + 2D table switch supported | **Procedural Three.js / R3F Scene** |
| **AST-03** | Material Crystallization Field | Visualizes turning raw uploaded pages into structured concept shards | `/upload` & `/materials` | Layered translucent document glass plates dissolving into ascending faceted prisms organized into 4 structural rails | `16:9` panel (`640x380`) | Triggered only during interactive pipeline preview (4-step progress); idle rests still | **Procedural Three.js / Custom Instanced Shader** |
| **AST-04** | Observatory Fallback Backdrop | High-craft dark-field atmospheric depth plate for WebGL-off / low-power devices | `/` Hero fallback & subtle Explore backdrop | Deep `#070B10` atmospheric gradient dome with faint geometric constellation lines and soft cyan-cobalt horizon light | `1920x1080` (`16:9`) WebP/PNG | Subtle CSS `opacity` crossfade (`0.4s`), zero continuous movement | **Generated Image (`image-generator`)** |
| **AST-05** | Focus Sanctuary Horizon Plate | Optional ultra-calm ambient backdrop in Focus Mode (disabled by default) | `/sprint` (only when learner opts in) | Soft misty mineral stone / dusk gradient texture with imperceptible matte paper grain | `1920x1080` (`16:9`) WebP/PNG | Completely static (zero animation to protect concentration) | **Generated Image (`image-generator`)** |
| **AST-06** | Synaptic Core Prism | Represents a mastered concept unit ("chunk → mastery") | `/` Section 2 & `/progress` Mastery Core | Faceted obsidian crystal prism enclosing an internal luminous cyan-teal octahedral seed on a brushed titanium ring | `1024x1024` (`1:1`) | Slow rotation on hover or gentle procedural R3F spin (`<= 0.1 rad/s`) | **Transparent PNG (`image-generator`) + Optional R3F Mesh** |
| **AST-07** | Adaptive Detour Emblem | Visualizes corrective feedback: branching safely to reinforce a prerequisite before resuming | `/` Adaptation Story & `/evaluation` header | Architectural split torus ring: primary silver-slate arc with a glowing warm amber (`#F5A524`) corrective bridge rejoining the cyan forward path | `1024x1024` (`1:1`) | Static crisp render with subtle CSS highlight on adaptation event | **Transparent PNG (`image-generator`)** |
| **AST-08** | Document Intake Stack | Visualizes academic materials (PDF/DOCX/slides) ready for decomposition | `/materials` & `/upload` empty state | Three angled frosted glass document slabs with crisp white-teal index markers along the right page edges | `1024x1024` (`1:1`) | Gentle `4px` hover lift on dropzone focus | **Transparent PNG (`image-generator`)** |

---

## 3. Ready-to-Use Image Generation Prompts (`AST-04` to `AST-08`)

> **Rulebook § 7.2 Note:** Any generated visual asset used in the final pitch or UI must be disclosed in `README.md` (and watermarked/labeled if featured as AI-generated media in the pitch deck/video).

### `AST-04` — Observatory Fallback Backdrop (`16:9`)
```text
Minimalist dark architectural studio backdrop on a deep midnight obsidian background (#070B10). Ultra-clean volumetric soft light dome in muted cyan-teal (#2EE5A8) and cool cobalt (#52A8FF) emerging softly from the lower right horizon, overlaid with razor-thin geometric orbital arcs and sparse pinpoint nodes. Precision scientific instrument aesthetic, deep negative space on the left for typography, matte subtle atmosphere, no text, no letters, no brain illustrations, no purple or magenta tones, 8k clean render.
```

### `AST-05` — Focus Sanctuary Ambient Plate (`16:9`)
```text
Ultra-calm minimalist soft mineral stone and slate mist texture (#10151A to #161D24), whisper-quiet matte paper grain, faint soft diffused sage-teal ambient light along the bottom edge, zero sharp shapes, zero contrast spikes, zero text, zero stars, designed as a soothing distraction-free study workspace background.
```

### `AST-06` — Synaptic Core Prism (`1:1` Isolated Transparent / Dark Key)
```text
Single isolated 3D object centered on a clean solid dark background (#070B10): a precision-cut frosted obsidian and optical glass icosahedron prism containing a suspended luminous cyan-teal (#2EE5A8) geometric octahedral core, encircled by a thin matte dark-titanium gimbal ring. Soft architectural studio rim lighting with cool cobalt (#52A8FF) edge highlights, high-craft product render style like Apple or Teenage Engineering hardware, no text, no HUD rings, no neon clutter.
```

### `AST-07` — Adaptive Detour Emblem (`1:1` Isolated Render)
```text
Single isolated 3D minimalist sculptural object centered on a solid dark background (#070B10): a clean brushed dark-slate architectural loop where a secondary warm solar-amber (#F5A524) frosted-glass bridge smoothly branches out and reconnects back into a glowing cyan-teal (#2EE5A8) forward arc. Represents adaptive learning reinforcement, studio rim light, subtle glass refraction, sharp geometry, no arrows, no text, no UI labels.
```

### `AST-08` — Document Intake Stack (`1:1` Isolated Render)
```text
Three precision-aligned floating frosted glass textbook plates stacked slightly staggered at an isometric 3/4 angle on a solid dark background (#070B10). Each translucent glass sheet has crisp etched cyan-teal (#2EE5A8) page-index edge tabs and subtle cool cobalt (#52A8FF) rim reflections. Clean architectural product photography look, ultra-minimal, no text, no readable words, no background clutter.
```

---

## 4. 3D Geometry & Shader Prompts (For Procedural R3F / Optional `.glb` Authoring)

### `AST-01` & `AST-02` — Procedural R3F Node-Edge Graph Prompt
```text
Build a reusable React Three Fiber component <KnowledgeConstellation /> taking props: nodes[] (id, position[x,y,z], status: 'mastered'|'active'|'adapted'|'locked'), edges[] (from, to), motionLevel ('off'|'subtle'|'expressive'), selectedId, onSelectNode.
- Geometry: Each node uses an IcosahedronGeometry(0.32, 1) inner core + thin TorusGeometry(0.48, 0.015, 12, 48) status ring. Edges use QuadraticBezierCurve3 tubes/lines colored by prerequisite readiness.
- Materials: MeshPhysicalMaterial (obsidian #0E151E, roughness 0.25, metalness 0.2, transmission 0.45) for unlocked shells; Wireframe matte #3A4B5C for locked nodes; emissive #2EE5A8 for mastered; emissive #F5A524 for adapted.
- Constraints: Zero postprocessing heavy bloom (use subtle custom fresnel RimShader or soft sprite halo instead to save GPU), capped dpr={[1, 1.5]}, full geometry/material disposal on unmount.
```

### `AST-03` — Material Crystallization Shader / Instanced Mesh Prompt
```text
Build a Three.js / React Three Fiber <MaterialCrystallizer progress={0..1} motionLevel={...} /> component:
- 96 instanced OctahedronGeometry shards (InstancedMesh, 1 draw call).
- At progress=0, shards rest flat in 3 stacked rectangular document sheet layers; as progress moves 0 -> 1, a deterministic ease-out vertex interpolation lifts shards into 4 cleanly aligned vertical milestone rails colored #52A8FF -> #2EE5A8.
- Respects motionLevel='off' by snapping cleanly between discrete stage positions with zero continuous oscillation.
```
