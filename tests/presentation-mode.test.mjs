import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const htmlSource = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const appSource = readFileSync(new URL("../app.js", import.meta.url), "utf8");
const styleSource = readFileSync(new URL("../style.css", import.meta.url), "utf8");

test("workspace exposes clear sidebar and presentation controls", () => {
    assert.match(htmlSource, /id="btn-toggle-sidebar"[^>]*aria-controls="app-sidebar"[^>]*aria-expanded="true"/);
    assert.match(htmlSource, /id="btn-presentation"[^>]*aria-pressed="false"/);
    assert.match(htmlSource, /<span>Presentation<\/span>\s*<kbd>P<\/kbd>/);
    assert.match(htmlSource, /id="presentation-status"[^>]*aria-live="polite"/);
});

test("sidebar can collapse, persist locally, and refit the chart", () => {
    assert.match(appSource, /SIDEBAR_COLLAPSED_STORAGE_KEY\s*=\s*"hr_org_sidebar_collapsed"/);
    assert.match(appSource, /appContainer\.classList\.toggle\("sidebar-collapsed", isSidebarCollapsed\)/);
    assert.match(appSource, /localStorage\.setItem\(SIDEBAR_COLLAPSED_STORAGE_KEY, String\(isSidebarCollapsed\)\)/);
    assert.match(appSource, /setSidebarCollapsed\(!isSidebarCollapsed\)/);
    assert.match(styleSource, /\.app-container\.sidebar-collapsed\s*\{[^}]*grid-template-columns:\s*0 minmax\(0, 1fr\)/s);
});

test("presentation mode activates the presentation state", () => {
    assert.match(appSource, /document\.body\.classList\.toggle\("presentation-mode", isPresentationMode\)/);
    assert.match(appSource, /requestFullscreen\(\)/);
    assert.match(appSource, /event\.key\.toLowerCase\(\) === "p"/);
    assert.match(appSource, /event\.key === "Escape" && isPresentationMode/);
    assert.match(styleSource, /body\.presentation-mode \.sidebar,[\s\S]*body\.presentation-mode \.annotation-toolbar/);
});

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
