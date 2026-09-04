# Professional Presentation Mode Design

## Summary

Enhance the existing organization-chart Presentation Mode into a professional, PowerPoint-like presenter experience. The presenter can move through Overall, OPERATION, and each department as ordered slides; pan from any point on the screen; zoom around the mouse pointer; and use an unobtrusive auto-hiding control surface. Presentation Mode must completely isolate the live chart from editing and card interactions while preserving the existing renderer and current data.

## Goals

- Make the organization chart safe and effortless to present in meetings.
- Treat each chart scope as a slide: Overall, OPERATION, then departments in sidebar order.
- Allow panning from any point, including over cards, annotations, and connections.
- Make mouse-wheel zoom anchor to the pointer position.
- Prevent clicks, double-clicks, and chart elements from reaching the main application.
- Provide predictable PowerPoint-style keyboard navigation.
- Keep the screen visually minimal through an auto-hiding bottom-edge HUD.
- Restore the pre-presentation application state on exit.

## Non-goals

- Creating exported image or PDF slide decks.
- Adding speaker notes, timers, remote-control pairing, or multi-monitor presenter view.
- Saving presentation-only pan or zoom changes as chart layout changes.
- Maintaining a second chart renderer or snapshot representation.
- Opening employee details or editing any chart content during a presentation.

## Existing System

The application already provides:

- A Presentation Mode that hides editing chrome and requests browser fullscreen.
- A shared chart renderer driven by `selectedDept` and chart mode.
- Overall, OPERATION, and department views in the sidebar.
- Mouse-wheel zoom anchored to the pointer.
- Canvas panning from empty space.
- `fitToScreen()` and shared zoom state.
- Fullscreen-change handling and Escape-to-exit behavior.

The enhancement will extend these systems rather than introduce a separate presentation renderer.

## Presentation Architecture

### Presentation Controller

The Presentation Controller owns the temporary session state:

- Whether Presentation Mode is active.
- The ordered slide descriptors.
- The current slide index.
- The pre-presentation department, chart mode, scale, and pan coordinates.
- Auto-hide HUD visibility and hide timer.
- Whether a presentation pan gesture is active.

The slide sequence is derived from the same visible sidebar scopes used by the application:

1. Overall
2. OPERATION
3. Departments in sidebar order

Each slide descriptor contains a stable scope identifier and a presentation label. The controller uses the existing department-selection and rendering flow so the chart shown in Presentation Mode always matches the live application data.

The chart mode active at entry (for example Current or Future) remains fixed across the presentation sequence. Current and Future are not duplicated as separate slides in this feature.

### Interaction Shield

While Presentation Mode is active, a transparent interaction layer covers the chart viewport above cards, annotations, connections, and application editing surfaces but below the Presentation HUD. It receives all pointer, mouse-wheel, and touch gestures intended for presentation navigation.

The shield guarantees:

- Pointer-down can begin panning from any screen location inside the viewport.
- Chart cards, detail drawers, annotations, connection controls, and editing actions receive no pointer events.
- A short click performs no action.
- A double-click performs no action.
- Presentation panning does not mutate or persist chart layout coordinates.
- The shield is removed or deactivated immediately when Presentation Mode ends.

Presentation controls remain interactive because the HUD is layered above the shield.

### Presentation HUD

The chosen control treatment is **Auto-hide Edge**.

The HUD includes:

- Current slide label.
- Slide position, such as `MARKETING · 3 / 12`.
- Previous and next controls.
- Zoom out and zoom in controls.
- Current zoom percentage.
- Fit to Screen control.
- Exit Presentation control.

A subtle bottom-edge affordance remains visible to indicate that controls are available. The full HUD appears when the pointer approaches the bottom edge, when a HUD control receives keyboard focus, or briefly after a keyboard presentation command. It hides about 1.5 seconds after the pointer leaves and no HUD control has focus.

## Interaction Model

### Entering and Exiting

- The existing Presentation button or `P` starts Presentation Mode.
- Entry captures the current department, chart mode, scale, and pan.
- Presentation starts on the view currently selected if it maps to a valid slide; otherwise it starts on Overall.
- The application requests browser fullscreen.
- If fullscreen is denied, CSS Presentation Mode remains functional in the available application viewport.
- `Escape` exits Presentation Mode.
- Leaving browser fullscreen also exits Presentation Mode.
- Exiting restores the captured department, chart mode, scale, and pan after the normal chart render completes.

### Mouse and Touch

- Drag from any point in the chart viewport to pan.
- Mouse-wheel zooms immediately and remains anchored to the pointer.
- A short click has no effect.
- A double-click has no effect.
- The cursor shows an open-hand/grab state when panning is available and a closed-hand/grabbing state during a drag.
- Pointer cancellation or loss ends the pan safely without changing application data.

### Keyboard

- `ArrowRight`, `Space`, or `PageDown`: next slide.
- `ArrowLeft`, `PageUp`, or `Backspace`: previous slide.
- `Home`: Overall.
- `End`: final department slide.
- `F`: Fit to Screen.
- `+` or `=`: zoom in.
- `-`: zoom out.
- `Escape`: exit Presentation Mode.

Keyboard shortcuts are ignored when an editable control has focus. Navigation stops at the first and last slides; it does not wrap.

### Slide Changes

Changing slides will:

1. Validate or rebuild the current slide sequence if data or available scopes changed.
2. Select the target scope using the established chart-selection flow.
3. Render the target chart.
4. Apply `fitToScreen()` after layout is measurable.
5. Update the slide label, counter, and disabled previous/next states.
6. Run a restrained 180–220ms fade and slight movement transition.

When `prefers-reduced-motion: reduce` is active, the transition is removed.

## Visual Design

- The chart occupies the full viewport.
- Sidebar, top header, annotation tools, persistence status, editing controls, and nonessential help copy are hidden.
- The slide label and counter use low-contrast, compact typography near the top edge.
- The bottom HUD uses a dark translucent, blurred surface with restrained borders and shadow.
- Icons remain from the existing Lucide family for visual consistency.
- The bottom-edge affordance is visible but subtle.
- No chart colors, employee-card treatments, or connection colors are altered for presentation.
- Focus-visible styles remain clear for keyboard users without adding persistent mouse-focus decoration.

## State and Data Flow

Presentation state is session-only and is not saved to local storage or the backend.

The Controller derives its sequence from current chart data and view-scope helpers. If a department disappears or becomes invalid during an active session, the sequence is rebuilt and the nearest valid slide is selected. Empty but valid department scopes may still render their normal empty state.

The presentation uses the existing chart renderer, current/future chart mode rules, collapse state, overview grouping, operation scope, annotations, and connection routes. Presentation Mode does not create alternate copies of these data structures.

## Error Handling

- Fullscreen rejection does not cancel Presentation Mode.
- Missing DOM controls cause optional presentation enhancements to no-op rather than break chart rendering.
- Invalid slide indexes clamp to the nearest valid boundary.
- Empty slide sequences fall back to Overall when possible.
- Interrupted pointer gestures always clear the active pan state and cursor.
- Exit restores the captured application state even if the active slide became invalid.

## Accessibility

- The HUD is a labelled navigation region.
- Slide changes are announced through a restrained `aria-live` status element.
- Previous and next controls expose disabled states at sequence boundaries.
- Every HUD button has an accessible name and visible focus state.
- Keyboard shortcuts do not run while an input, textarea, select, or contenteditable element is active.
- Reduced-motion preferences disable slide animation.
- The interaction shield has no misleading interactive semantics and does not become a keyboard tab stop.

## Implementation Scope

Expected files:

- `index.html`: add the interaction shield and Auto-hide Edge HUD structure.
- `style.css`: add full-screen presentation layout, shield, HUD, transition, cursor, responsive, and reduced-motion styles.
- `app.js`: add presentation sequence/state helpers, navigation commands, pan isolation, HUD visibility, state capture/restore, and keyboard routing.
- `tests/presentation-mode.test.mjs`: extend presentation source-level and behavioral coverage.
- Additional focused unit test files only if controller logic is extracted into a standalone helper.

The implementation should extract pure sequence and navigation logic into a small helper if doing so materially improves test isolation; otherwise it should remain a tightly scoped presentation module in the existing application.

## Testing Strategy

### Automated

- Slide order is Overall, OPERATION, then sidebar-ordered departments.
- Next/previous navigation clamps at boundaries.
- Home and End select the correct slides.
- Enter captures and exit restores department, chart mode, zoom, and pan.
- Every slide transition schedules Fit to Screen.
- Presentation keyboard shortcuts are ignored in editable fields.
- Interaction Shield prevents underlying chart interactions.
- Short click and double-click are inert.
- Pan can start above cards and annotations without mutating layout data.
- Wheel zoom stays anchored to the pointer.
- Fullscreen rejection preserves CSS Presentation Mode.
- Fullscreen exit ends the presentation.
- HUD show/hide and focus behavior are deterministic.
- Reduced-motion styling is present.
- Existing presentation, chart, layout, routing, annotation, and management tests remain green.

### Browser QA

The flow under test is: authenticated organization chart → enter Presentation Mode → pan from a card → zoom at the pointer → navigate Overall/OPERATION/departments → use Fit → exit → observe the original application state restored.

Verify desktop and a narrower laptop viewport for:

- No clipping or chart interaction leakage.
- Correct fullscreen fallback.
- Smooth but restrained transitions.
- Auto-hide HUD discoverability and timing.
- Keyboard and mouse parity.
- Clean console output.

## Acceptance Criteria

1. Presentation Mode blocks all chart editing, card opening, annotation interaction, and connection interaction.
2. The presenter can begin panning from any point in the chart viewport.
3. Mouse-wheel zoom is anchored to the pointer and does not require a modifier key.
4. Short clicks and double-clicks perform no action.
5. Slides follow Overall, OPERATION, then sidebar-ordered departments.
6. Keyboard and HUD controls navigate without wrapping beyond the first or last slide.
7. Every slide change performs Fit to Screen automatically.
8. The Auto-hide Edge HUD exposes navigation, zoom, Fit, current slide, slide count, and exit controls.
9. The HUD hides after pointer exit and reappears at the bottom edge, on focus, or after a keyboard command.
10. Exiting restores the pre-presentation view, chart mode, zoom, and pan.
11. Fullscreen failure leaves a functional CSS Presentation Mode.
12. Reduced-motion and keyboard accessibility requirements are satisfied.
13. Existing chart behavior and automated tests remain green.
