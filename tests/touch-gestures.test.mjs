import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import vm from "node:vm";

const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
function section(start, end) {
    const i = app.indexOf(start), j = app.indexOf(end, i + 1);
    assert.ok(i >= 0 && j > i);
    return app.slice(i, j);
}

function element() {
    const listeners = new Map();
    return {
        isConnected: true, style: {}, classList: { remove() {} },
        addEventListener(type, fn) { listeners.set(type, fn); },
        removeEventListener(type, fn) { if (listeners.get(type) === fn) listeners.delete(type); },
        emit(type, props = {}) { listeners.get(type)?.({ type, target: this, ...props }); },
        setPointerCapture() { throw new Error("capture unavailable"); },
        releasePointerCapture() {}
    };
}

function gestures() {
    const viewport = element(), window = element(), document = element();
    viewport.getBoundingClientRect = () => ({ left: 30, top: 40 });
    const ctx = vm.createContext({
        window, viewport, document, isPresentationMode: false,
        panX: 10, panY: 20, currentScale: 1, selectedConnection: null,
        isLayoutEditingBlocked: () => false, updateCanvasTransform() {},
        setCanvasZoom(scale, x, y) { Object.assign(ctx, { currentScale: scale, panX: x, panY: y }); },
        activeAnnotationGesture: null, activeConnectionRouteDrag: null, activeDragCard: null,
        clearCombineDropZones() {}, clearAlignmentGuides() {}, requestConnectionDraw() {},
        handleCardDragMove() {}, savePositions() { assert.fail("unexpected save"); },
        openCombinePositionsModal() { assert.fail("unexpected combine"); }
    });
    vm.runInContext([
        section("let suppressChartClick", "function setupWorkspaceMenus"),
        section("function handleCardDragEnd", "async function restoreSavedLayout"),
        "setupChartGestures();"
    ].join("\n"), ctx);
    return ctx;
}

function startDrag(ctx) {
    const card = element();
    const child = element();
    ctx.document.querySelector = selector => selector.includes('"2"') ? child : card;
    Object.assign(ctx, {
        draggedId: 1, activeDragCard: card, dragPointerId: 7, dragPointerCaptured: true,
        cardDragMoved: true, draggedPositionIds: [1, 2], dragDropCombineTargetId: 42,
        dragStartCoordinates: new Map([[1, { x: 4, y: 8 }], [2, { x: 4, y: 90 }]]),
        positions: [{ id: 1, renderX: 99, renderY: 80 }, { id: 2, renderX: 99, renderY: 162 }]
    });
    return { card, child };
}

for (const type of ["pointercancel", "lostpointercapture", "blur", "pagehide", "visibilitychange"]) {
    test(type + " rolls back the entire dragged subtree without saving or combining", () => {
        const ctx = gestures();
        const { card, child } = startDrag(ctx);
        ctx.handleCardDragEnd({ type: "pointerup", pointerId: 9 });
        ctx.handleCardDragEnd({ type: "lostpointercapture", target: child, pointerId: 7 });
        assert.equal(ctx.activeDragCard, card);
        if (type === "visibilitychange") {
            ctx.document.hidden = true;
            ctx.document.emit(type);
        } else if (type === "blur" || type === "pagehide") ctx.window.emit(type);
        else ctx.handleCardDragEnd({ type, target: card, pointerId: 7 });
        assert.equal(ctx.activeDragCard, null);
        assert.equal(ctx.dragDropCombineTargetId, null);
        assert.deepEqual(ctx.positions.map(p => [p.renderX, p.renderY]), [[4, 8], [4, 90]]);
        assert.equal(card.style.left, "4px");
        assert.equal(child.style.top, "90px");
    });
}

test("pinch anchors the canvas, cancels a drag and leaves the next tap available", () => {
    const ctx = gestures();
    const { viewport, window } = ctx;
    const down = (pointerId, x) => viewport.emit("pointerdown", {
        pointerType: "touch", isPrimary: pointerId === 7, button: 0, pointerId,
        clientX: x, clientY: 100, stopPropagation() {},
        target: { closest: selector => selector.includes(".node-card") }
    });
    down(7, 100);
    startDrag(ctx);
    down(8, 200);
    assert.equal(ctx.activeDragCard, null);
    window.emit("pointermove", { pointerId: 8, clientX: 300, clientY: 100 });
    assert.deepEqual([ctx.currentScale, ctx.panX, ctx.panY], [2, -50, -20]);
    window.emit("pointerup", { pointerId: 8 });
    window.emit("pointermove", { pointerId: 7, clientX: 400, clientY: 150 });
    window.emit("pointerup", { pointerId: 7 });
    assert.equal(ctx.panX, -50);
    let prevented = 0;
    const click = () => viewport.emit("click", { detail: 1, stopPropagation() {}, preventDefault() { prevented++; } });
    click();
    assert.equal(prevented, 1);
    down(7, 100);
    window.emit("pointerup", { pointerId: 7 });
    click();
    assert.equal(prevented, 1);
});

test("touch on the toolbar does not pan the canvas and a lost capture ends panning", () => {
    const ctx = gestures();
    const press = control => ctx.viewport.emit("pointerdown", {
        pointerType: "touch", pointerId: 3, isPrimary: true, button: 0,
        clientX: 20, clientY: 10, stopPropagation() {}, target: { closest: () => control }
    });
    const move = x => ctx.window.emit("pointermove", { pointerId: 3, clientX: x, clientY: 10 });
    press(true);
    move(80);
    assert.equal(ctx.panX, 10);
    press(false);
    move(80);
    assert.equal(ctx.panX, 70);
    ctx.viewport.emit("lostpointercapture", { pointerId: 3 });
    move(150);
    assert.equal(ctx.panX, 70);
});
