import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";

const appSource = readFileSync(new URL("../app.js", import.meta.url), "utf8");
const htmlSource = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const styleSource = readFileSync(new URL("../style.css", import.meta.url), "utf8");

test("frame fill respects persisted opacity, zero, limits and legacy defaults", () => {
    const context = vm.createContext({ ANNOTATION_DEFAULT_COLOR: "#4f46e5" });
    for (const name of ["normalizeAnnotationColor", "getAnnotationFillColor"]) {
        const start = appSource.indexOf(`function ${name}(`);
        const end = appSource.indexOf("\nfunction ", start + 1);
        vm.runInContext(appSource.slice(start, end), context);
    }
    assert.equal(context.getAnnotationFillColor("#ff0000"), "rgba(255, 0, 0, 0.08)");
    assert.equal(context.getAnnotationFillColor("#ff0000", 50), "rgba(255, 0, 0, 0.5)");
    assert.equal(context.getAnnotationFillColor("#ff0000", 0), "rgba(255, 0, 0, 0)");
    assert.equal(context.getAnnotationFillColor("#ff0000", 150), "rgba(255, 0, 0, 1)");
    assert.equal(context.getAnnotationFillColor("#ff0000", -10), "rgba(255, 0, 0, 0)");
    assert.equal(context.getAnnotationFillColor("#ff0000", "bad"), "rgba(255, 0, 0, 0.08)");
});

test("border opacity persists independently with undo history and clamps values", () => {
    const annotation = { type: "frame", fillOpacity: 35 };
    let saves = 0;
    const history = [];
    const context = vm.createContext({
        requireEditorAction: () => true, isLayoutEditingBlocked: () => false,
        getSelectedAnnotation: () => annotation, renderAnnotations() {},
        pushAnnotationHistory: () => history.push({ ...annotation }),
        saveAnnotations: () => saves++
    });
    const start = appSource.indexOf("function applySelectedAnnotationStyle(");
    const end = appSource.indexOf("async function loadAnnotations", start);
    vm.runInContext(appSource.slice(start, end), context);
    context.applySelectedAnnotationStyle({ borderOpacity: 25 });
    assert.equal(annotation.borderOpacity, 25);
    assert.equal(annotation.fillOpacity, 35);
    assert.equal(history.length, 1);
    assert.equal(saves, 1);
    context.applySelectedAnnotationStyle({ borderOpacity: 0 });
    assert.equal(annotation.borderOpacity, 0);
    context.applySelectedAnnotationStyle({ borderOpacity: 150 });
    assert.equal(annotation.borderOpacity, 100);
    context.applySelectedAnnotationStyle({ borderOpacity: "invalid" });
    assert.equal(saves, 3);
});

test("annotation toolbar exposes color and size controls", () => {
    assert.match(htmlSource, /id="annotation-color-picker"/);
    assert.match(htmlSource, /id="annotation-font-size"/);
    assert.match(htmlSource, /id="annotation-width"/);
    assert.match(htmlSource, /id="annotation-height"/);
});

test("annotations keep backward-compatible style defaults", () => {
    assert.match(appSource, /const ANNOTATION_DEFAULT_COLOR = "#4f46e5"/);
    assert.match(appSource, /const ANNOTATION_DEFAULT_FONT_SIZE = 15/);
    assert.match(appSource, /color: ANNOTATION_DEFAULT_COLOR/);
    assert.match(appSource, /fontSize: ANNOTATION_DEFAULT_FONT_SIZE/);
});

test("selected annotations render their persisted color and size", () => {
    assert.match(appSource, /let selectedAnnotationId = null/);
    assert.match(appSource, /el\.style\.borderColor = getAnnotationColor\(annot\)/);
    assert.match(appSource, /txt\.style\.color = getAnnotationColor\(annot\)/);
    assert.match(appSource, /txt\.style\.fontSize = `\$\{getAnnotationFontSize\(annot\)/);
});

test("annotation style changes are undoable and persisted", () => {
    assert.match(appSource, /function applySelectedAnnotationStyle\(/);
    assert.match(appSource, /pushAnnotationHistory\(\);[\s\S]*?saveAnnotations\(\);/);
    assert.match(appSource, /updateAnnotationToolbarButtons\(\);/);
});

test("annotation size controls apply while typing or committing", () => {
    assert.match(appSource, /widthInput\?\.addEventListener\("input"/);
    assert.match(appSource, /heightInput\?\.addEventListener\("input"/);
    assert.match(appSource, /fontSizeInput\?\.addEventListener\("input"/);
});

test("frames support canvas-sized dimensions", () => {
    assert.match(appSource, /const ANNOTATION_MAX_WIDTH = 20000/);
    assert.match(appSource, /const ANNOTATION_MAX_HEIGHT = 10000/);
    assert.match(htmlSource, /id="annotation-width"[^>]+max="20000"/);
    assert.match(htmlSource, /id="annotation-height"[^>]+max="10000"/);
});

test("text annotations support font sizes beyond the previous 48px cap", () => {
    assert.match(appSource, /const ANNOTATION_MAX_FONT_SIZE = 2000/);
    assert.match(htmlSource, /id="annotation-font-size"[^>]+max="2000"/);
});

test("annotation toolbar exposes selected delete and lock actions", () => {
    assert.match(htmlSource, /id="tool-delete-selected"/);
    assert.match(htmlSource, /id="tool-toggle-lock"/);
});

test("annotation locks persist and block movement or resizing", () => {
    assert.match(appSource, /function getAnnotationLocked\(annotation\)/);
    assert.match(appSource, /annotation\.locked = !getAnnotationLocked\(annotation\)/);
    assert.match(appSource, /if \(getAnnotationLocked\(annot\)\) return;/);
    assert.match(appSource, /locked: false/);
});

test("Viewer annotations render read-only without mutation listeners", () => {
    const renderSource = appSource.slice(
        appSource.indexOf("function renderAnnotations()"),
        appSource.indexOf("function startDragAnnotation"),
    );
    assert.match(renderSource, /const canEditAnnotations = workspaceEditing && canEditHr\(\)/);
    assert.match(
        renderSource,
        /titleEl\.contentEditable = String\(canEditAnnotations && !getAnnotationLocked\(annot\)\)/,
    );
    assert.match(
        renderSource,
        /txt\.contentEditable = String\(canEditAnnotations && !getAnnotationLocked\(annot\)\)/,
    );
    assert.doesNotMatch(renderSource, /contenteditable="true"/);
    const frameReadOnlyGuard = renderSource.indexOf("if (!canEditAnnotations) {");
    const firstFrameListener = renderSource.indexOf('titleEl.addEventListener("blur"');
    assert.ok(frameReadOnlyGuard >= 0 && frameReadOnlyGuard < firstFrameListener);
    assert.match(
        renderSource,
        /if \(!canEditAnnotations\) \{[\s\S]*?container\.appendChild\(wrapper\);\s*return;\s*\}[\s\S]*?txt\.addEventListener/,
    );
});

test("annotation mutation entry points use the centralized editor guard", () => {
    for (const functionName of [
        "applySelectedAnnotationStyle",
        "undoAnnotation",
        "redoAnnotation",
        "startDragAnnotation",
        "startResizeAnnotation",
        "deleteAnnotation",
        "toggleSelectedAnnotationLock",
    ]) {
        const start = appSource.indexOf(`function ${functionName}(`);
        const body = appSource.slice(start, start + 260);
        assert.ok(start >= 0, `${functionName} source was found`);
        assert.match(body, /if \(!requireEditorAction\(/, functionName);
    }
    const setupSource = appSource.slice(
        appSource.indexOf("function setupAnnotationListeners()"),
    );
    assert.match(setupSource, /if \(!canEditHr\(\)\) return;/);
    for (const controlId of ["tool-add-frame", "tool-add-text", "tool-clear"]) {
        assert.match(
            setupSource,
            new RegExp(`${controlId}"\\)\\??\\.addEventListener\\("click", \\(\\) => \\{\\s*if \\(!requireEditorAction\\(`),
            controlId,
        );
    }
});

test("annotation controls have compact responsive styling", () => {
    assert.match(styleSource, /\.annotation-style-controls/);
    assert.match(styleSource, /\.annotation-style-field input/);
    assert.match(styleSource, /@media[\s\S]*?\.annotation-style-controls/);
});
