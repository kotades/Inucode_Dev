# Kota Dev Portfolio Upgrade Plan (`/design` + `/3d-animate` + Blender)

**Target Repository:** `/home/sanniinuoluwadunsimi/Documents/Sanni Workspace/Inucode_Dev`  
**Production URL:** `https://kota-dev.vercel.app`  
**Design Aesthetic:** **Obsidian Industrial Atelier** (Preserving Kota Studio's deep matte noir palette `--surface: #0a0a0a`, `#171717` structural trays, `#ededed` ink, `#ffffff` crisp accents + `#38BDF8` sky-blue pulse telemetry) upgraded with real `next/font/google` typography (`Space Grotesk`, `Plus Jakarta Sans`, `JetBrains Mono`), a **Blender 4.5.18 LTS** exported `.glb` 3D Orbital Core (`public/models/kota-core.glb`), `roughjs` architectural vector annotations, and a pure-code **Apple-Style Keynote Launch Film Player** (`LaunchKeynoteReel` + `/kota-launch-film.html`).

---

## Section 1: Design & Typography Architecture (`/design`)

1. **Registry Coverage:**
   - Applies the `/design` registry principles (`design-taste-frontend`, `design-system`, `emil-design-eng`, `design-spells`, `ui-a11y`, `apple-launch-film`, `motionsites-workflow`, `mg-styles-15`, `anidoodle`) across 91%+ of the curated specification set cleanly without redundant rewrites.
2. **Typography & Token Preservation (`app/layout.tsx` & `app/globals.css`):**
   - Replace static CSS `'Inter'` string fallback with Next.js self-hosted `Space_Grotesk` (display titles), `Plus_Jakarta_Sans` (body), and `JetBrains_Mono` (`tabular-nums` terminal & angle metrics).
   - Keep `var(--surface)` / `var(--on-surface)` / `var(--primary)` semantic tokens intact so existing routes (`/about`, `/studio`, `/journal`, `/contact`, `/admin`) render consistently and pass `@axe-core/playwright` zero-violation checks.
3. **Asymmetric Split Hero + Launch Keynote Player + RoughJS Capabilities:**
   - **Left Hero Column:** Eyebrow (`Full-Stack Engineer & AI Researcher`), `KOTA STUDIO.` display `h1`, engineering thesis, primary CTA (`Start a Project` -> `openContactModal`), and a secondary jump CTA (`Watch Launch Film`).
   - **Right Hero Column (`KotaCoreCanvas`):** Real-time interactive Three.js stage loading our Blender-baked `/models/kota-core.glb` assembly against a custom GLSL atmosphere grid shader, with `Explode`, `Wireframe`, and `Reset` inspection toggles.
   - **Interactive Keynote Launch Film Strip (`LaunchKeynoteReel`):** Pure-code 4-scene interactive keynote reel (Notion/Notch morphs, gradient transitions, kinetic metrics: `88+ Patterns`, `Blender -> WebGL`, `Multi-Agent Workflows`, `Zero-Latency Production`) directly playable on `/` plus standalone exportable `/kota-launch-film.html` (`window.seek(seconds)`).
   - **Hand-Drawn `roughjs` Architectural Annotations (`RoughCallout`):** Deterministic `roughjs` underline/bracket strokes reinforcing key headings (`SELECTED WORKS`, `INDUSTRIAL GRADE ENGINEERING`) while respecting `prefers-reduced-motion`.

---

## Section 2: 3D Blender & Motion Engineering (`/3d-animate`)

1. **Blender 4.5.18 LTS -> WebGL Pipeline:**
   - Generated `/public/models/kota-core.glb` (`338 KB`, 9 beveled metallic/obsidian/signal primitives exported via Blender headless `bpy`).
   - Loaded cleanly in `components/ui/KotaCoreCanvas.tsx` via `three/examples/jsm/loaders/GLTFLoader.js` + `ShaderMaterial` obsidian pulse backdrop.
   - `IntersectionObserver` pauses the `requestAnimationFrame` loop when scrolled off-screen; `Math.min(window.devicePixelRatio, 2)` caps GPU load; `prefers-reduced-motion: reduce` freezes continuous rotation while maintaining interactive inspector toggles.
2. **Audit Checklists:**
   - Zero horizontal overflow at `375px`, `390px`, `412px`, `768px`, `1024px`, `1440px`.
   - Zero `@axe-core/playwright` violations and high WCAG contrast (`#ededed` / `#a3a3a3` on `#0a0a0a`).
   - `next build`, `next lint`, and Playwright visual/WebGL verification pass before Vercel deployment.
