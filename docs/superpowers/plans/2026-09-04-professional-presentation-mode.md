# Professional Presentation Mode Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Upgrade the existing Presentation Mode into a safe, full-screen, PowerPoint-like organization-chart presenter with ordered department slides, pan-from-anywhere, pointer-anchored zoom, automatic Fit to Screen, and an auto-hiding bottom-edge HUD.

**Architecture:** Keep the existing chart renderer and add a small pure `PresentationController` helper for slide order and command resolution. `app.js` owns ephemeral session state and delegates view changes to existing chart rendering functions, while a new interaction shield prevents events from reaching chart cards or editing controls. The presentation HUD sits above the shield and exposes the same navigation and zoom commands as the keyboard.

**Tech Stack:** Static HTML, CSS, browser JavaScript, Lucide icons, Node.js built-in test runner.

**Spec:** `docs/superpowers/specs/2026-09-04-professional-presentation-mode-design.md`

## Global Constraints

- Reuse the live chart renderer; do not create a second renderer or snapshots.
- Slide order is Overall, OPERATION, then departments in the same sorted order as the sidebar.
- Keep the chart mode active at entry fixed throughout the presentation.
- Short click and double-click must perform no action in Presentation Mode.
- Pan and zoom changes are session-only and must never save chart coordinates.
- Every slide change performs Fit to Screen automatically.
- Navigation clamps at the first and last slide and never wraps.
- Fullscreen rejection must leave CSS Presentation Mode usable.
- Exit restores department, chart mode, scale, and pan from before entry.
- Honor `prefers-reduced-motion: reduce`.
- Add no runtime dependency.

## File Structure

- Create `presentation-controller.js`: pure slide construction, index clamping, and keyboard-command normalization; exposed as immutable `globalThis.PresentationController` like existing utility modules.
- Create `tests/presentation-controller.test.mjs`: behavioral tests for the pure controller.
- Modify `index.html`: load the helper and add the interaction shield, edge sensor, slide indicator, and accessible HUD.
- Modify `style.css`: replace the old top presentation bar with full-screen shield, indicator, auto-hide edge HUD, cursor, transition, responsive, and reduced-motion styles.
- Modify `app.js`: own presentation session state, entry/exit restoration, slide changes, pan/zoom isolation, HUD visibility, button wiring, and keyboard routing.
- Modify `tests/presentation-mode.test.mjs`: verify the DOM/CSS/application integration contract.

---

### Task 1: Pure Presentation Sequence and Command Controller

**Files:**
- Create: `presentation-controller.js`
- Create: `tests/presentation-controller.test.mjs`

**Interfaces:**
- Consumes: ordered department strings and `ChartViewScope.OPERATION_VIEW_ID` supplied by `app.js`.
- Produces: `PresentationController.buildSlides(departments, operationId)`, `findSlideIndex(slides, scopeId)`, `getTargetIndex(slides, currentIndex, command)`, and `getCommandForKey(key)`.

- [ ] **Step 1: Write failing controller tests**

```js
import test from "node:test";
import assert from "node:assert/strict";

await import("../presentation-controller.js");
const controller = globalThis.PresentationController;

test("builds Overview, Operation, then unique departments in supplied order", () => {
  assert.deepEqual(controller.buildSlides(
    ["Marketing", "Finance", "Marketing", ""],
    "__operation__"
  ), [
    { scopeId: "All", label: "OVERALL" },
    { scopeId: "__operation__", label: "OPERATION" },
    { scopeId: "Marketing", label: "MARKETING" },
    { scopeId: "Finance", label: "FINANCE" }
  ]);
});

test("finds the selected scope and falls back to Overview", () => {
  const slides = controller.buildSlides(["HR"], "__operation__");
  assert.equal(controller.findSlideIndex(slides, "HR"), 2);
  assert.equal(controller.findSlideIndex(slides, "Missing"), 0);
});

test("navigation commands clamp and never wrap", () => {
  const slides = controller.buildSlides(["HR"], "__operation__");
  assert.equal(controller.getTargetIndex(slides, 0, "previous"), 0);
  assert.equal(controller.getTargetIndex(slides, 0, "next"), 1);
  assert.equal(controller.getTargetIndex(slides, 1, "home"), 0);
  assert.equal(controller.getTargetIndex(slides, 1, "end"), 2);
  assert.equal(controller.getTargetIndex(slides, 2, "next"), 2);
});

test("maps PowerPoint-style keys to presentation commands", () => {
  assert.equal(controller.getCommandForKey("ArrowRight"), "next");
  assert.equal(controller.getCommandForKey(" "), "next");
  assert.equal(controller.getCommandForKey("PageDown"), "next");
  assert.equal(controller.getCommandForKey("ArrowLeft"), "previous");
  assert.equal(controller.getCommandForKey("PageUp"), "previous");
  assert.equal(controller.getCommandForKey("Backspace"), "previous");
  assert.equal(controller.getCommandForKey("Home"), "home");
  assert.equal(controller.getCommandForKey("End"), "end");
  assert.equal(controller.getCommandForKey("f"), "fit");
  assert.equal(controller.getCommandForKey("+"), "zoomIn");
  assert.equal(controller.getCommandForKey("="), "zoomIn");
  assert.equal(controller.getCommandForKey("-"), "zoomOut");
  assert.equal(controller.getCommandForKey("Enter"), null);
});
```

- [ ] **Step 2: Run the tests to verify they fail**

Run: `node --test tests/presentation-controller.test.mjs`

Expected: FAIL because `presentation-controller.js` does not exist.

- [ ] **Step 3: Implement the immutable pure controller**

```js
(function attachPresentationController(root) {
  function buildSlides(departments, operationId) {
    const slides = [
      { scopeId: "All", label: "OVERALL" },
      { scopeId: operationId, label: "OPERATION" }
    ];
    const used = new Set(["All", operationId]);

    (departments || []).forEach(value => {
      const scopeId = String(value || "").trim();
      if (!scopeId || used.has(scopeId)) return;
      used.add(scopeId);
      slides.push({ scopeId, label: scopeId.toLocaleUpperCase() });
    });
    return slides;
  }

  function findSlideIndex(slides, scopeId) {
    const index = (slides || []).findIndex(slide => slide.scopeId === scopeId);
    return index >= 0 ? index : 0;
  }

  function getTargetIndex(slides, currentIndex, command) {
    const lastIndex = Math.max(0, (slides || []).length - 1);
    const safeIndex = Math.max(0, Math.min(lastIndex, Number(currentIndex) || 0));
    if (command === "home") return 0;
    if (command === "end") return lastIndex;
    if (command === "next") return Math.min(lastIndex, safeIndex + 1);
    if (command === "previous") return Math.max(0, safeIndex - 1);
    return safeIndex;
  }

  function getCommandForKey(key) {
    if (["ArrowRight", " ", "PageDown"].includes(key)) return "next";
    if (["ArrowLeft", "PageUp", "Backspace"].includes(key)) return "previous";
    if (key === "Home") return "home";
    if (key === "End") return "end";
    if (String(key).toLowerCase() === "f") return "fit";
    if (["+", "="].includes(key)) return "zoomIn";
    if (key === "-") return "zoomOut";
    return null;
  }

  root.PresentationController = Object.freeze({
    buildSlides,
    findSlideIndex,
    getTargetIndex,
    getCommandForKey
  });
})(globalThis);
```

- [ ] **Step 4: Run the controller tests**

Run: `node --test tests/presentation-controller.test.mjs`

Expected: all four tests PASS.

- [ ] **Step 5: Commit the pure controller**

```bash
git add presentation-controller.js tests/presentation-controller.test.mjs
git commit -m "feat: add presentation sequence controller"
```

---

### Task 2: Presentation Shield and Auto-hide Edge HUD Surface

**Files:**
- Modify: `index.html:180-275, 721-732`
- Modify: `style.css:638-825, 3880-3945`
- Modify: `tests/presentation-mode.test.mjs`

**Interfaces:**
- Consumes: existing `#chart-viewport`, `#chart-canvas`, Lucide runtime, and `body.presentation-mode` state.
- Produces: `#presentation-interaction-shield`, `#presentation-edge-sensor`, `#presentation-slide-label`, `#presentation-slide-count`, `#presentation-hud`, and HUD button IDs used by Tasks 3–5.

- [ ] **Step 1: Replace old presentation-surface assertions with failing HUD assertions**

Add to `tests/presentation-mode.test.mjs`:

```js
test("presentation surface exposes a shield and accessible auto-hide HUD", () => {
  for (const id of [
    "presentation-interaction-shield",
    "presentation-edge-sensor",
    "presentation-slide-label",
    "presentation-slide-count",
    "presentation-hud",
    "presentation-previous",
    "presentation-next",
    "presentation-zoom-out",
    "presentation-zoom-percent",
    "presentation-zoom-in",
    "presentation-fit",
    "presentation-exit"
  ]) assert.match(htmlSource, new RegExp(`id="${id}"`));

  assert.match(htmlSource, /class="presentation-hud"[^>]*aria-label="Presentation navigation"/);
  assert.match(htmlSource, /id="presentation-slide-count"[^>]*aria-live="polite"/);
  assert.match(htmlSource, /script src="presentation-controller\.js\?v=1"/);
});

test("presentation CSS isolates the chart and honors reduced motion", () => {
  assert.match(styleSource, /body\.presentation-mode \.presentation-interaction-shield\s*\{[^}]*pointer-events:\s*auto/s);
  assert.match(styleSource, /body\.presentation-mode \.presentation-hud\.is-visible/);
  assert.match(styleSource, /body\.presentation-mode \.presentation-edge-sensor/);
  assert.match(styleSource, /@media \(prefers-reduced-motion:\s*reduce\)/);
  assert.match(styleSource, /body\.presentation-mode \.chart-controls\s*\{[^}]*display:\s*none/s);
});
```

Remove assertions that require the old top `chart-controls` bar to remain visible or the old manual collapse toggle to exist during Presentation Mode. Remove the old `#btn-toggle-presentation-controls` markup and its collapse-only CSS; the new HUD is the sole presentation control surface.

- [ ] **Step 2: Run the presentation tests to verify they fail**

Run: `node --test tests/presentation-mode.test.mjs`

Expected: FAIL because the shield and HUD IDs are absent.

- [ ] **Step 3: Add the presentation surface inside `#chart-viewport` after `#chart-canvas`**

```html
<div class="presentation-interaction-shield" id="presentation-interaction-shield" aria-hidden="true"></div>

<div class="presentation-slide-indicator">
  <strong id="presentation-slide-label">OVERALL</strong>
  <span id="presentation-slide-count" role="status" aria-live="polite" aria-atomic="true">1 / 1</span>
</div>

<div class="presentation-edge-sensor" id="presentation-edge-sensor" aria-hidden="true">
  <span></span>
</div>

<nav class="presentation-hud" id="presentation-hud" aria-label="Presentation navigation">
  <button type="button" id="presentation-previous" aria-label="Previous slide"><i data-lucide="chevron-left"></i></button>
  <button type="button" id="presentation-next" aria-label="Next slide"><i data-lucide="chevron-right"></i></button>
  <span class="presentation-hud-divider" aria-hidden="true"></span>
  <button type="button" id="presentation-zoom-out" aria-label="Zoom out"><i data-lucide="minus"></i></button>
  <output id="presentation-zoom-percent" aria-label="Current zoom">100%</output>
  <button type="button" id="presentation-zoom-in" aria-label="Zoom in"><i data-lucide="plus"></i></button>
  <button type="button" id="presentation-fit" aria-label="Fit chart to screen"><i data-lucide="scan"></i></button>
  <span class="presentation-hud-divider" aria-hidden="true"></span>
  <button type="button" id="presentation-exit" aria-label="Exit presentation"><i data-lucide="x"></i></button>
</nav>
```

Load `<script src="presentation-controller.js?v=1"></script>` after `chart-view-scope.js` and before `app.js`.

- [ ] **Step 4: Implement the visual contract**

Add CSS that keeps the surface inert outside Presentation Mode and assigns deterministic layers:

```css
.presentation-interaction-shield,
.presentation-slide-indicator,
.presentation-edge-sensor,
.presentation-hud { display: none; }

body.presentation-mode .chart-controls { display: none !important; }
body.presentation-mode .chart-viewport { height: 100vh; cursor: grab; }
body.presentation-mode .chart-canvas {
  transition: opacity 200ms ease, translate 200ms ease;
}

body.presentation-mode .chart-canvas.presentation-slide-changing {
  opacity: .18;
  translate: 0 6px;
}

body.presentation-mode .presentation-interaction-shield {
  display: block;
  position: absolute;
  inset: 0;
  z-index: 280;
  pointer-events: auto;
  cursor: grab;
  touch-action: none;
}

body.presentation-mode.presentation-panning .presentation-interaction-shield { cursor: grabbing; }

body.presentation-mode .presentation-slide-indicator {
  display: flex;
  position: absolute;
  top: 18px;
  left: 20px;
  z-index: 300;
  gap: 10px;
  align-items: center;
  padding: 8px 11px;
  border: 1px solid rgba(148, 163, 184, .24);
  border-radius: 12px;
  background: rgba(255, 255, 255, .72);
  color: #334155;
  backdrop-filter: blur(12px);
  pointer-events: none;
}

body.presentation-mode .presentation-edge-sensor {
  display: flex;
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 72px;
  z-index: 305;
  align-items: flex-end;
  justify-content: center;
  pointer-events: auto;
}

body.presentation-mode .presentation-edge-sensor > span {
  width: 72px;
  height: 4px;
  margin-bottom: 7px;
  border-radius: 999px;
  background: rgba(100, 116, 139, .5);
}

body.presentation-mode .presentation-hud {
  display: flex;
  position: absolute;
  left: 50%;
  bottom: 16px;
  z-index: 320;
  align-items: center;
  gap: 7px;
  padding: 8px 10px;
  border: 1px solid rgba(255, 255, 255, .18);
  border-radius: 15px;
  background: rgba(15, 23, 42, .9);
  box-shadow: 0 18px 48px rgba(15, 23, 42, .28);
  backdrop-filter: blur(16px);
  transform: translate(-50%, calc(100% + 32px));
  opacity: 0;
  pointer-events: none;
  transition: transform 190ms ease, opacity 190ms ease;
}

body.presentation-mode .presentation-hud.is-visible {
  transform: translate(-50%, 0);
  opacity: 1;
  pointer-events: auto;
}

@media (prefers-reduced-motion: reduce) {
  body.presentation-mode .presentation-hud,
  body.presentation-mode .chart-canvas { transition: none !important; }
}
```

Style HUD buttons as 32px dark-surface icon buttons with visible `:focus-visible`, a fixed-width zoom output, disabled opacity, and a mobile rule that keeps the HUD within `calc(100vw - 24px)`.

- [ ] **Step 5: Run presentation tests**

Run: `node --test tests/presentation-mode.test.mjs`

Expected: PASS.

- [ ] **Step 6: Commit the presentation surface**

```bash
git add index.html style.css tests/presentation-mode.test.mjs
git commit -m "feat: add presentation shield and edge HUD"
```

---

### Task 3: Presentation Session Lifecycle and Slide Navigation

**Files:**
- Modify: `app.js:520-700, 3426-3500`
- Modify: `tests/presentation-mode.test.mjs`

**Interfaces:**
- Consumes: `PresentationController`, `ChartViewScope.OPERATION_VIEW_ID`, `getChartModePositions()`, `EmployeeDirectory.getDepartmentCounts()`, `renderAll()`, `fitToScreen()`, and `setCanvasZoom()`.
- Produces: `getPresentationSlides()`, `capturePresentationSnapshot()`, `restorePresentationSnapshot(snapshot)`, `updatePresentationHud()`, `goToPresentationSlide(index)`, and upgraded `setPresentationMode(enabled, options)`.

- [ ] **Step 1: Add failing lifecycle and navigation assertions**

```js
test("presentation lifecycle captures and restores the complete workspace view", () => {
  assert.match(appSource, /function capturePresentationSnapshot\(\)/);
  assert.match(appSource, /selectedDept,\s*chartMode,\s*currentScale,\s*panX,\s*panY/s);
  assert.match(appSource, /function restorePresentationSnapshot\(snapshot\)/);
  assert.match(appSource, /setCanvasZoom\(snapshot\.currentScale, snapshot\.panX, snapshot\.panY\)/);
});

test("slide navigation uses the shared controller and fits every target", () => {
  assert.match(appSource, /PresentationController\.buildSlides/);
  assert.match(appSource, /function goToPresentationSlide\(index\)/);
  assert.match(appSource, /setSelectedDepartment\(slide\.scopeId\)/);
  assert.match(appSource, /requestAnimationFrame\(\(\) => requestAnimationFrame\(fitToScreen\)\)/);
  assert.match(appSource, /presentation-previous/);
  assert.match(appSource, /presentation-next/);
});
```

- [ ] **Step 2: Run the presentation tests to verify they fail**

Run: `node --test tests/presentation-mode.test.mjs`

Expected: FAIL because the lifecycle functions are absent.

- [ ] **Step 3: Replace the old collapse-only presentation state**

Near the existing state declarations, use:

```js
let isPresentationMode = false;
let presentationSession = null;
let presentationHideTimer = null;
let presentationPan = null;

function getPresentationSlides() {
  const counts = EmployeeDirectory.getDepartmentCounts(getChartModePositions());
  const departments = Object.keys(counts).sort((a, b) => a.localeCompare(b));
  return PresentationController.buildSlides(departments, ChartViewScope.OPERATION_VIEW_ID);
}

function capturePresentationSnapshot() {
  return { selectedDept, chartMode, currentScale, panX, panY };
}
```

Remove `arePresentationControlsCollapsed` and the old `presentation-controls-collapsed` toggle flow; the Auto-hide HUD replaces it.

- [ ] **Step 4: Implement HUD state and slide selection**

```js
function updatePresentationHud() {
  if (!presentationSession) return;
  const { slides, index } = presentationSession;
  const slide = slides[index];
  const label = document.getElementById("presentation-slide-label");
  const count = document.getElementById("presentation-slide-count");
  const previous = document.getElementById("presentation-previous");
  const next = document.getElementById("presentation-next");
  const zoomPercent = document.getElementById("presentation-zoom-percent");
  if (label) label.innerText = slide?.label || "OVERALL";
  if (count) count.innerText = `${index + 1} / ${slides.length}`;
  if (previous) previous.disabled = index <= 0;
  if (next) next.disabled = index >= slides.length - 1;
  if (zoomPercent) zoomPercent.innerText = `${Math.round(currentScale * 100)}%`;
}

function goToPresentationSlide(index) {
  if (!presentationSession) return false;
  const slides = getPresentationSlides();
  const currentScope = presentationSession.slides[presentationSession.index]?.scopeId;
  presentationSession.slides = slides;
  const fallbackIndex = PresentationController.findSlideIndex(slides, currentScope);
  const targetIndex = Math.max(0, Math.min(slides.length - 1, Number.isInteger(index) ? index : fallbackIndex));
  presentationSession.index = targetIndex;
  const slide = slides[targetIndex];
  setSelectedDepartment(slide.scopeId);
  renderAll();
  updatePresentationHud();
  const canvas = document.getElementById("chart-canvas");
  canvas?.classList.add("presentation-slide-changing");
  requestAnimationFrame(() => requestAnimationFrame(fitToScreen));
  window.setTimeout(() => canvas?.classList.remove("presentation-slide-changing"), 220);
  return true;
}
```

Update `updateCanvasTransform()` so it also refreshes `#presentation-zoom-percent` when present.

- [ ] **Step 5: Upgrade entry and restoration**

On entry, build slides, capture the snapshot, set the current index from `selectedDept`, clear connection editing, update presentation classes/HUD, show the HUD briefly, request fullscreen, and schedule Fit.

On exit, capture the session snapshot before clearing the session, restore state without saving:

```js
function restorePresentationSnapshot(snapshot) {
  if (!snapshot) return;
  chartMode = snapshot.chartMode;
  setSelectedDepartment(snapshot.selectedDept);
  renderAll();
  requestAnimationFrame(() => {
    setCanvasZoom(snapshot.currentScale, snapshot.panX, snapshot.panY);
  });
}
```

Keep the existing `syncFullscreen` option so a browser `fullscreenchange` can exit without calling `document.exitFullscreen()` again. If `requestFullscreen()` rejects, do not change `isPresentationMode`.

- [ ] **Step 6: Run focused and full tests**

Run: `node --test tests/presentation-controller.test.mjs tests/presentation-mode.test.mjs`

Expected: PASS.

Run: `npm test`

Expected: all existing tests PASS.

- [ ] **Step 7: Commit session navigation**

```bash
git add app.js tests/presentation-mode.test.mjs
git commit -m "feat: navigate presentation chart slides"
```

---

### Task 4: Pan-from-anywhere and Pointer-anchored Zoom Isolation

**Files:**
- Modify: `app.js:2490-2565, 2986-3015`
- Modify: `tests/presentation-mode.test.mjs`

**Interfaces:**
- Consumes: `#presentation-interaction-shield`, `currentScale`, `panX`, `panY`, `setCanvasZoom()`, and `viewport.getBoundingClientRect()`.
- Produces: `zoomAtViewportPoint(clientX, clientY, deltaY)`, `startPresentationPan(event)`, `movePresentationPan(event)`, `finishPresentationPan(event)`, and `cancelPresentationPan(event)`.

- [ ] **Step 1: Add failing isolation assertions**

```js
test("the presentation shield owns pan and zoom without chart mutations", () => {
  assert.match(appSource, /function zoomAtViewportPoint\(clientX, clientY, deltaY\)/);
  assert.match(appSource, /presentationInteractionShield\.addEventListener\("pointerdown", startPresentationPan\)/);
  assert.match(appSource, /presentationInteractionShield\.addEventListener\("click", suppressPresentationClick\)/);
  assert.match(appSource, /presentationInteractionShield\.addEventListener\("dblclick", suppressPresentationClick\)/);
  assert.match(appSource, /presentationInteractionShield\.addEventListener\("wheel"/);
  assert.match(appSource, /presentationPan\s*=\s*\{[\s\S]*startPanX:\s*panX[\s\S]*startPanY:\s*panY/);
  assert.doesNotMatch(appSource, /function movePresentationPan[\s\S]*savePositions\(/);
});
```

- [ ] **Step 2: Run the focused test to verify it fails**

Run: `node --test tests/presentation-mode.test.mjs`

Expected: FAIL because the shield handlers are absent.

- [ ] **Step 3: Extract pointer-anchored zoom from the existing wheel handler**

```js
function zoomAtViewportPoint(clientX, clientY, deltaY) {
  const zoomFactor = 1.1;
  const unclampedScale = deltaY < 0 ? currentScale * zoomFactor : currentScale / zoomFactor;
  const nextScale = Math.max(0.15, Math.min(3, unclampedScale));
  const rect = viewport.getBoundingClientRect();
  const pointX = clientX - rect.left;
  const pointY = clientY - rect.top;
  const canvasPointX = (pointX - panX) / currentScale;
  const canvasPointY = (pointY - panY) / currentScale;
  setCanvasZoom(
    nextScale,
    pointX - canvasPointX * nextScale,
    pointY - canvasPointY * nextScale
  );
}
```

The normal viewport wheel listener and presentation shield wheel listener both call this function. The shield listener calls `preventDefault()` and `stopPropagation()` to prevent duplicate zoom.

- [ ] **Step 4: Implement pointer capture pan handlers**

```js
function startPresentationPan(event) {
  if (!isPresentationMode || !event.isPrimary || event.button !== 0 || presentationPan) return;
  event.preventDefault();
  presentationPan = {
    pointerId: event.pointerId,
    startClientX: event.clientX,
    startClientY: event.clientY,
    startPanX: panX,
    startPanY: panY
  };
  event.currentTarget.setPointerCapture(event.pointerId);
  document.body.classList.add("presentation-panning");
}

function movePresentationPan(event) {
  if (!presentationPan || event.pointerId !== presentationPan.pointerId) return;
  event.preventDefault();
  setCanvasZoom(
    currentScale,
    presentationPan.startPanX + event.clientX - presentationPan.startClientX,
    presentationPan.startPanY + event.clientY - presentationPan.startClientY
  );
}

function finishPresentationPan(event) {
  if (!presentationPan || event.pointerId !== presentationPan.pointerId) return;
  const shield = event.currentTarget;
  if (shield.hasPointerCapture?.(event.pointerId)) shield.releasePointerCapture(event.pointerId);
  presentationPan = null;
  document.body.classList.remove("presentation-panning");
}

function suppressPresentationClick(event) {
  event.preventDefault();
  event.stopPropagation();
}
```

Wire `pointerdown`, `pointermove`, `pointerup`, `pointercancel`, and `lostpointercapture`. `lostpointercapture` must clear state without calling `releasePointerCapture` again. Clear `presentationPan` and the body class on exit.

- [ ] **Step 5: Run tests and syntax checks**

Run: `node --test tests/presentation-mode.test.mjs tests/connection-zoom.test.mjs tests/card-drag-lock.test.mjs`

Expected: PASS.

Run: `node --check app.js`

Expected: no output and exit code 0.

- [ ] **Step 6: Commit interaction isolation**

```bash
git add app.js tests/presentation-mode.test.mjs
git commit -m "feat: isolate presentation pan and zoom"
```

---

### Task 5: Keyboard Commands and Auto-hide HUD Behavior

**Files:**
- Modify: `app.js:2440-2510`
- Modify: `tests/presentation-mode.test.mjs`

**Interfaces:**
- Consumes: `PresentationController.getCommandForKey()`, `getTargetIndex()`, `goToPresentationSlide()`, `zoom()`, `fitToScreen()`, and HUD element IDs from Task 2.
- Produces: `showPresentationHud(autoHide)`, `schedulePresentationHudHide()`, `hidePresentationHud()`, and `executePresentationCommand(command)`.

- [ ] **Step 1: Add failing keyboard and HUD assertions**

```js
test("PowerPoint-style keyboard commands drive the presentation controller", () => {
  assert.match(appSource, /PresentationController\.getCommandForKey\(event\.key\)/);
  assert.match(appSource, /function executePresentationCommand\(command\)/);
  assert.match(appSource, /PresentationController\.getTargetIndex/);
  assert.match(appSource, /case "fit":[\s\S]*fitToScreen\(\)/);
  assert.match(appSource, /case "zoomIn":[\s\S]*zoom\(1\.2\)/);
  assert.match(appSource, /case "zoomOut":[\s\S]*zoom\(0\.8\)/);
});

test("auto-hide HUD remains visible near the edge or during keyboard use", () => {
  assert.match(appSource, /const PRESENTATION_HUD_HIDE_DELAY_MS\s*=\s*1500/);
  assert.match(appSource, /function showPresentationHud/);
  assert.match(appSource, /function schedulePresentationHudHide/);
  assert.match(appSource, /presentation-edge-sensor/);
  assert.match(appSource, /presentation-hud/);
  assert.match(appSource, /\.matches\(":focus-within"\)/);
});
```

- [ ] **Step 2: Run focused tests to verify they fail**

Run: `node --test tests/presentation-mode.test.mjs`

Expected: FAIL because the command executor and HUD timer functions are absent.

- [ ] **Step 3: Implement deterministic HUD visibility**

```js
const PRESENTATION_HUD_HIDE_DELAY_MS = 1500;

function showPresentationHud({ autoHide = true } = {}) {
  if (!isPresentationMode) return;
  window.clearTimeout(presentationHideTimer);
  document.getElementById("presentation-hud")?.classList.add("is-visible");
  if (autoHide) schedulePresentationHudHide();
}

function hidePresentationHud() {
  const hud = document.getElementById("presentation-hud");
  if (!hud || hud.matches(":focus-within")) return;
  hud.classList.remove("is-visible");
}

function schedulePresentationHudHide() {
  window.clearTimeout(presentationHideTimer);
  presentationHideTimer = window.setTimeout(hidePresentationHud, PRESENTATION_HUD_HIDE_DELAY_MS);
}
```

The edge sensor `pointerenter` calls `showPresentationHud({ autoHide: false })`; its `pointerleave` schedules hiding. HUD `pointerenter` and `focusin` keep it visible; HUD `pointerleave` and `focusout` schedule hiding.

- [ ] **Step 4: Implement shared command execution and button wiring**

```js
function executePresentationCommand(command) {
  if (!presentationSession || !command) return false;
  if (["next", "previous", "home", "end"].includes(command)) {
    const index = PresentationController.getTargetIndex(
      presentationSession.slides,
      presentationSession.index,
      command
    );
    goToPresentationSlide(index);
  } else if (command === "fit") {
    fitToScreen();
  } else if (command === "zoomIn") {
    zoom(1.2);
  } else if (command === "zoomOut") {
    zoom(0.8);
  } else {
    return false;
  }
  updatePresentationHud();
  showPresentationHud();
  return true;
}
```

Wire HUD buttons to the corresponding commands; the Exit button calls `setPresentationMode(false)`.

In the existing document `keydown` listener, keep editable-target detection first. When `isPresentationMode` is true, handle Escape, then resolve and execute presentation commands, call `preventDefault()` for handled commands, and return before non-presentation shortcuts. Outside Presentation Mode, preserve `P` entry behavior.

- [ ] **Step 5: Run presentation and full regression tests**

Run: `node --test tests/presentation-controller.test.mjs tests/presentation-mode.test.mjs`

Expected: PASS.

Run: `npm run verify`

Expected: all tests PASS and `app.js` syntax check succeeds.

- [ ] **Step 6: Commit controls and shortcuts**

```bash
git add app.js tests/presentation-mode.test.mjs
git commit -m "feat: add presentation HUD controls"
```

---

### Task 6: Browser Verification and Production-readiness Review

**Files:**
- Modify if defects are found: `app.js`, `index.html`, `style.css`, `tests/presentation-mode.test.mjs`
- Do not add screenshots, traces, or temporary browser scripts to the repository.

**Interfaces:**
- Consumes: completed Presentation Mode from Tasks 1–5 and an authenticated local or deployed app session.
- Produces: verified desktop and laptop presentation behavior with no relevant console errors.

- [ ] **Step 1: Run the full automated suite from a clean command**

Run: `npm run verify`

Expected: all tests PASS; syntax check exits 0.

- [ ] **Step 2: Start the app with the existing development command**

Run: `npm run dev`

Expected: Vercel dev reports a local URL and the chart login surface loads.

- [ ] **Step 3: Verify the primary desktop flow in Browser/IAB**

The flow under test is: authenticated organization chart → enter Presentation Mode → pan from the center of an employee card → wheel-zoom at the pointer → navigate Overall/OPERATION/departments → use Fit → exit → observe original department, chart mode, zoom, and pan restored.

Check:

- URL and title identify the HR Org Chart.
- The page is nonblank and has no framework overlay.
- No relevant console error or warning occurs.
- Clicking and double-clicking the shield do not open cards or drawers.
- Dragging over a card pans the canvas.
- Wheel zoom preserves the content under the pointer.
- Arrow keys, Space, Page Up/Down, Home, End, F, +, and - behave as specified.
- Navigation stops at the first and last slides.
- Each slide is fitted automatically.
- The edge HUD appears at the bottom and hides after pointer exit.
- Escape restores the exact pre-presentation view.

- [ ] **Step 4: Verify a narrower laptop viewport**

Use a viewport near `1024 × 768` and repeat entry, slide navigation, HUD reveal, Fit, and exit. Confirm the HUD remains within the viewport, the slide indicator does not cover primary chart content, and no horizontal overflow appears.

- [ ] **Step 5: Verify fullscreen fallback and reduced motion**

Temporarily deny or bypass fullscreen in the test environment and confirm CSS Presentation Mode remains usable. Emulate or inspect `prefers-reduced-motion: reduce` and confirm the HUD/chart transition is disabled without changing functionality.

- [ ] **Step 6: Fix any observed defect with a focused regression test**

For each defect, add one failing assertion or behavioral test to `tests/presentation-mode.test.mjs`, run it to observe failure, apply the smallest fix, and rerun `npm run verify`. Do not broaden the feature beyond the approved spec.

- [ ] **Step 7: Commit browser-QA fixes if any**

```bash
git add app.js index.html style.css tests/presentation-mode.test.mjs
git commit -m "fix: polish presentation mode interactions"
```

If no fix was needed, do not create an empty commit.
