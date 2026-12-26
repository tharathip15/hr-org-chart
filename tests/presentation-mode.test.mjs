import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const htmlSource = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const appSource = readFileSync(new URL("../app.js", import.meta.url), "utf8");
const styleSource = readFileSync(new URL("../style.css", import.meta.url), "utf8");

test("presentation zoom remains continuous below the ordinary zoom floor", () => {
    for (const name of ["zoom", "zoomAtViewportPoint"]) {
        const context = vm.createContext({isPresentationMode:true,currentScale:0.1,panX:0,panY:0,
            viewport:{getBoundingClientRect:()=>({left:0,top:0,width:1000,height:800})},
            setCanvasZoom(scale,x,y){context.currentScale=scale;context.panX=x;context.panY=y;}});
        vm.runInContext(extractAppFunction(name), context);
        vm.runInContext(name === "zoom" ? "zoom(0.8)" : "zoomAtViewportPoint(500,400,100)", context);
        assert.ok(context.currentScale < 0.1);
        assert.ok(context.currentScale > 0);
    }
});

test("rapid re-entry captures restored values and ignores the previous restore frame", () => {
    const frames=[];const applied=[];
    const context=vm.createContext({isPresentationMode:false,currentScale:1,panX:90,panY:80,chartMode:"current",
        setSelectedDepartment(){},renderAll(){},requestAnimationFrame:fn=>frames.push(fn),
        setCanvasZoom:(...args)=>applied.push(args)});
    vm.runInContext(extractAppFunction("restorePresentationSnapshot"),context);
    context.restorePresentationSnapshot({selectedDept:"All",chartMode:"current",currentScale:0.7,panX:12,panY:18});
    assert.equal(context.currentScale,0.7);assert.equal(context.panX,12);assert.equal(context.panY,18);
    context.isPresentationMode=true;frames.forEach(fn=>fn());assert.deepEqual(applied,[]);
});

await import("../presentation-controller.js");

function extractAppFunction(name) {
    const marker = `function ${name}(`;
    const functionStart = appSource.indexOf(marker);
    assert.notEqual(functionStart, -1, `${name} must exist`);
    const parametersStart = appSource.indexOf("(", functionStart);
    let parametersDepth = 0;
    let bodyStart = -1;
    for (let index = parametersStart; index < appSource.length; index += 1) {
        if (appSource[index] === "(") parametersDepth += 1;
        if (appSource[index] === ")") parametersDepth -= 1;
        if (parametersDepth === 0) {
            bodyStart = appSource.indexOf("{", index + 1);
            break;
        }
    }
    assert.notEqual(bodyStart, -1, `${name} body must exist`);
    let depth = 0;
    for (let index = bodyStart; index < appSource.length; index += 1) {
        if (appSource[index] === "{") depth += 1;
        if (appSource[index] === "}") depth -= 1;
        if (depth === 0) return appSource.slice(functionStart, index + 1);
    }
    throw new Error(`${name} must close`);
}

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
    assert.match(appSource, /presentation-previous/);
    assert.match(appSource, /presentation-next/);
});

test("PowerPoint-style keyboard commands drive the presentation controller", () => {
    assert.match(appSource, /PresentationController\.getCommandForKey\(event\.key\)/);
    assert.match(appSource, /function executePresentationCommand\(command\)/);
    assert.match(appSource, /PresentationController\.getTargetIndex/);
    assert.match(appSource, /case "fit":[\s\S]*fitToScreen\(\)/);
    assert.match(appSource, /case "zoomIn":[\s\S]*zoom\(1\.2\)/);
    assert.match(appSource, /case "zoomOut":[\s\S]*zoom\(0\.8\)/);
});

test("presentation command executor applies navigation and view commands", () => {
    const navigatedTo = [];
    const zoomFactors = [];
    let fitCount = 0;
    let hudUpdates = 0;
    let hudShows = 0;
    const context = vm.createContext({
        presentationSession: {
            slides: [
                { scopeId: "All", label: "OVERALL" },
                { scopeId: "HR", label: "HR" },
                { scopeId: "Finance", label: "FINANCE" }
            ],
            index: 1
        },
        PresentationController: globalThis.PresentationController,
        goToPresentationSlide: index => navigatedTo.push(index),
        fitToScreen: () => { fitCount += 1; },
        zoom: factor => zoomFactors.push(factor),
        updatePresentationHud: () => { hudUpdates += 1; },
        showPresentationHud: () => { hudShows += 1; }
    });

    vm.runInContext(`${extractAppFunction("executePresentationCommand")}
        globalThis.results = [
            executePresentationCommand("next"),
            executePresentationCommand("home"),
            executePresentationCommand("fit"),
            executePresentationCommand("zoomIn"),
            executePresentationCommand("zoomOut"),
            executePresentationCommand("unsupported")
        ];`, context);

    assert.deepEqual(navigatedTo, [2, 0]);
    assert.deepEqual(zoomFactors, [1.2, 0.8]);
    assert.equal(fitCount, 1);
    assert.equal(hudUpdates, 5);
    assert.equal(hudShows, 5);
    assert.deepEqual(Array.from(context.results), [true, true, true, true, true, false]);
});

test("Space activates a focused HUD button instead of advancing the slide", () => {
    let prevented = 0;
    let executed = 0;
    let exited = 0;
    const context = vm.createContext({
        isPresentationMode: true,
        HTMLElement: class HTMLElement {},
        PresentationController: { getCommandForKey: () => "next" },
        executePresentationCommand: () => {
            executed += 1;
            return true;
        },
        setPresentationMode: () => { exited += 1; }
    });
    context.hudButton = new context.HTMLElement();
    context.hudButton.isContentEditable = false;
    context.hudButton.tagName = "BUTTON";
    context.hudButton.closest = selector => selector === "#presentation-hud button" ? context.hudButton : null;
    context.canvas = new context.HTMLElement();
    context.canvas.isContentEditable = false;
    context.canvas.tagName = "DIV";
    context.canvas.closest = () => null;
    context.spaceOnButton = {
        key: " ", target: context.hudButton, preventDefault: () => { prevented += 1; }
    };
    context.spaceOnCanvas = {
        key: " ", target: context.canvas, preventDefault: () => { prevented += 1; }
    };
    context.escapeOnButton = {
        key: "Escape", target: context.hudButton, preventDefault: () => { prevented += 1; }
    };

    vm.runInContext(`${extractAppFunction("handlePresentationKeydown")}
        handlePresentationKeydown(spaceOnButton);
        handlePresentationKeydown(spaceOnCanvas);
        handlePresentationKeydown(escapeOnButton);`, context);

    assert.equal(executed, 1);
    assert.equal(exited, 1);
    assert.equal(prevented, 2);
});

test("auto-hide HUD remains visible near the edge or during keyboard use", () => {
    assert.match(appSource, /const PRESENTATION_HUD_HIDE_DELAY_MS\s*=\s*1500/);
    assert.match(appSource, /function showPresentationHud/);
    assert.match(appSource, /function schedulePresentationHudHide/);
    assert.match(appSource, /revealPresentationHudFromShieldPointer/);
    assert.match(appSource, /presentation-hud/);
    assert.match(appSource, /\.matches\(":focus-within"\)/);
});

test("HUD auto-hide waits 1500ms and does not hide while it contains focus", () => {
    const classes = new Set();
    const clearedTimers = [];
    const scheduledTimers = [];
    let containsFocus = false;
    const hud = {
        classList: {
            add: value => classes.add(value),
            remove: value => classes.delete(value)
        },
        matches: selector => selector === ":focus-within" && containsFocus
    };
    const context = vm.createContext({
        isPresentationMode: true,
        presentationHideTimer: null,
        PRESENTATION_HUD_HIDE_DELAY_MS: 1500,
        window: {
            clearTimeout: timer => clearedTimers.push(timer),
            setTimeout: (callback, delay) => {
                const timer = { callback, delay };
                scheduledTimers.push(timer);
                return timer;
            }
        },
        document: { getElementById: id => id === "presentation-hud" ? hud : null }
    });

    vm.runInContext(`${extractAppFunction("showPresentationHud")}
        ${extractAppFunction("hidePresentationHud")}
        ${extractAppFunction("schedulePresentationHudHide")}
        showPresentationHud({ autoHide: false });
        showPresentationHud();`, context);

    assert.equal(classes.has("is-visible"), true);
    assert.deepEqual(scheduledTimers.map(timer => timer.delay), [1500]);
    containsFocus = true;
    scheduledTimers[0].callback();
    assert.equal(classes.has("is-visible"), true);
    containsFocus = false;
    context.hidePresentationHud();
    assert.equal(classes.has("is-visible"), false);
    context.schedulePresentationHudHide();
    assert.equal(clearedTimers.length, 4);
    assert.deepEqual(scheduledTimers.map(timer => timer.delay), [1500, 1500]);
});

test("the interaction shield reveals the HUD only in its bottom edge band", () => {
    const hudCalls = [];
    let hideSchedules = 0;
    const context = vm.createContext({
        isPresentationMode: true,
        showPresentationHud: options => hudCalls.push(options),
        schedulePresentationHudHide: () => { hideSchedules += 1; }
    });
    context.nearBottom = {
        clientY: 930,
        currentTarget: { getBoundingClientRect: () => ({ bottom: 1000 }) }
    };
    context.awayFromBottom = {
        clientY: 900,
        currentTarget: { getBoundingClientRect: () => ({ bottom: 1000 }) }
    };

    vm.runInContext(`${extractAppFunction("revealPresentationHudFromShieldPointer")}
        revealPresentationHudFromShieldPointer(nearBottom);
        revealPresentationHudFromShieldPointer(awayFromBottom);`, context);

    assert.equal(hudCalls.length, 1);
    assert.equal(hudCalls[0].autoHide, false);
    assert.equal(hideSchedules, 1);
});

test("presentation exit restores its snapshot after pending presentation Fit frames", () => {
    const frames = [];
    const zoomCalls = [];
    const context = vm.createContext({
        isPresentationMode: false,
        overviewUI: { render() {}, exitFull() {} },
        presentationSession: null,
        presentationHideTimer: null,
        presentationPan: null,
        presentationFitToken: 0,
        selectedDept: "C",
        chartMode: "current",
        currentScale: 0.75,
        panX: 12,
        panY: -8,
        PresentationController: globalThis.PresentationController,
        getPresentationSlides: () => [
            { scopeId: "All", label: "OVERALL" },
            { scopeId: "C", label: "C" }
        ],
        capturePresentationSnapshot: () => ({
            selectedDept: "C", chartMode: "current", currentScale: 0.75, panX: 12, panY: -8
        }),
        clearConnectionRouteEditing: () => {},
        updatePresentationControl: () => {},
        updatePresentationHud: () => {},
        drawConnections: () => {},
        setSelectedDepartment: dept => { context.selectedDept = dept; },
        renderAll: () => {},
        setCanvasZoom: (scale, panX, panY) => zoomCalls.push([scale, panX, panY]),
        fitToScreen: () => zoomCalls.push([0.5, 99, 99]),
        requestAnimationFrame: callback => frames.push(callback),
        setTimeout: () => 1,
        clearTimeout: () => {},
        window: { clearTimeout: () => {} },
        document: {
            fullscreenElement: null,
            documentElement: { requestFullscreen: () => Promise.resolve() },
            getElementById: () => null
        }
    });

    vm.runInContext(`${extractAppFunction("schedulePresentationFit")}\n${extractAppFunction("restorePresentationSnapshot")}\n${extractAppFunction("setPresentationMode")}
        setPresentationMode(true, { syncFullscreen: false });
        setPresentationMode(false, { syncFullscreen: false });`, context);

    frames.shift()();
    frames.shift()();
    frames.shift()();

    assert.deepEqual(zoomCalls, [[0.75, 12, -8]]);
});

test("slide navigation rebases a previous request after a preceding slide is removed", () => {
    const selectedScopes = [];
    const canvas = { classList: { add: () => {}, remove: () => {} } };
    const context = vm.createContext({
        presentationSession: {
            slides: [
                { scopeId: "All", label: "OVERALL" },
                { scopeId: "__operation__", label: "OPERATION" },
                { scopeId: "A", label: "A" },
                { scopeId: "B", label: "B" },
                { scopeId: "C", label: "C" }
            ],
            index: 4
        },
        presentationFitToken: 0,
        presentationNavigationCommand: null,
        isPresentationMode: true,
        PresentationController: globalThis.PresentationController,
        getPresentationSlides: () => [
            { scopeId: "All", label: "OVERALL" },
            { scopeId: "__operation__", label: "OPERATION" },
            { scopeId: "B", label: "B" },
            { scopeId: "C", label: "C" }
        ],
        setSelectedDepartment: scopeId => selectedScopes.push(scopeId),
        renderAll: () => {},
        updatePresentationHud: () => {},
        fitToScreen: () => {},
        requestAnimationFrame: callback => callback(),
        window: { setTimeout: callback => callback() },
        document: { getElementById: () => canvas }
    });

    vm.runInContext(`${extractAppFunction("schedulePresentationFit")}\n${extractAppFunction("goToPresentationSlide")}\ngoToPresentationSlide(3);`, context);

    assert.deepEqual(selectedScopes, ["B"]);
});

test("slide navigation uses the nearest rebuilt index when its active scope disappeared", () => {
    const selectedScopes = [];
    const canvas = { classList: { add: () => {}, remove: () => {} } };
    const context = vm.createContext({
        presentationSession: {
            slides: [
                { scopeId: "All", label: "OVERALL" },
                { scopeId: "__operation__", label: "OPERATION" },
                { scopeId: "A", label: "A" },
                { scopeId: "B", label: "B" },
                { scopeId: "C", label: "C" }
            ],
            index: 4
        },
        presentationFitToken: 0,
        presentationNavigationCommand: null,
        isPresentationMode: true,
        PresentationController: globalThis.PresentationController,
        getPresentationSlides: () => [
            { scopeId: "All", label: "OVERALL" },
            { scopeId: "__operation__", label: "OPERATION" },
            { scopeId: "A", label: "A" },
            { scopeId: "B", label: "B" }
        ],
        setSelectedDepartment: scopeId => selectedScopes.push(scopeId),
        renderAll: () => {},
        updatePresentationHud: () => {},
        fitToScreen: () => {},
        requestAnimationFrame: callback => callback(),
        window: { setTimeout: callback => callback() },
        document: { getElementById: () => canvas }
    });

    vm.runInContext(`${extractAppFunction("schedulePresentationFit")}\n${extractAppFunction("goToPresentationSlide")}\ngoToPresentationSlide(3);`, context);

    assert.deepEqual(selectedScopes, ["A"]);
});

test("Home and End resolve against rebuilt slides without refitting unchanged boundaries", () => {
    const runNavigation = (command, requestedIndex) => {
        const selectedScopes = [];
        let renders = 0;
        let fits = 0;
        const context = vm.createContext({
            presentationSession: {
                slides: [
                    { scopeId: "All", label: "OVERALL" },
                    { scopeId: "__operation__", label: "OPERATION" },
                    { scopeId: "C", label: "C" }
                ],
                index: 2
            },
            presentationNavigationCommand: command,
            presentationFitToken: 0,
            isPresentationMode: true,
            PresentationController: globalThis.PresentationController,
            getPresentationSlides: () => [
                { scopeId: "All", label: "OVERALL" },
                { scopeId: "__operation__", label: "OPERATION" },
                { scopeId: "A", label: "A" },
                { scopeId: "B", label: "B" },
                { scopeId: "C", label: "C" }
            ],
            setSelectedDepartment: scopeId => selectedScopes.push(scopeId),
            renderAll: () => { renders += 1; },
            updatePresentationHud: () => {},
            fitToScreen: () => { fits += 1; },
            requestAnimationFrame: callback => callback(),
            window: { setTimeout: callback => callback() },
            document: { getElementById: () => ({ classList: { add: () => {}, remove: () => {} } }) }
        });

        vm.runInContext(`${extractAppFunction("schedulePresentationFit")}\n${extractAppFunction("goToPresentationSlide")}\ngoToPresentationSlide(${requestedIndex});`, context);
        return { selectedScopes, renders, fits, index: context.presentationSession.index };
    };

    assert.deepEqual(runNavigation("home", 0).selectedScopes, ["All"]);
    const end = runNavigation("end", 2);
    assert.deepEqual(end.selectedScopes, []);
    assert.equal(end.index, 4);

    const boundary = runNavigation(null, 2);
    assert.deepEqual(boundary.selectedScopes, []);
    assert.equal(boundary.renders, 0);
    assert.equal(boundary.fits, 0);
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

test("the presentation shield owns pan and zoom without chart mutations", () => {
    assert.match(appSource, /function zoomAtViewportPoint\(clientX, clientY, deltaY\)/);
    assert.match(appSource, /presentationInteractionShield\.addEventListener\("pointerdown", startPresentationPan\)/);
    assert.match(appSource, /presentationInteractionShield\.addEventListener\("click", suppressPresentationClick\)/);
    assert.match(appSource, /presentationInteractionShield\.addEventListener\("dblclick", suppressPresentationClick\)/);
    assert.match(appSource, /presentationInteractionShield\.addEventListener\("wheel"/);
    assert.match(appSource, /presentationPan\s*=\s*\{[\s\S]*lastClientX:\s*event\.clientX[\s\S]*lastClientY:\s*event\.clientY/);
    assert.doesNotMatch(extractAppFunction("movePresentationPan"), /savePositions\(/);
});

test("pointer-anchored presentation zoom keeps the canvas point beneath the cursor", () => {
    const zoomCalls = [];
    const context = vm.createContext({
        currentScale: 2,
        panX: 10,
        panY: 20,
        viewport: { getBoundingClientRect: () => ({ left: 100, top: 200 }) },
        setCanvasZoom: (...args) => zoomCalls.push(args)
    });

    vm.runInContext(`${extractAppFunction("zoomAtViewportPoint")}
        zoomAtViewportPoint(150, 260, -1);`, context);

    assert.deepEqual(zoomCalls, [[2.2, 6, 16]]);
});

test("presentation pan captures the primary pointer and only changes the view transform", () => {
    const classes = new Set();
    const zoomCalls = [];
    const capturedPointers = new Set();
    const shield = {
        setPointerCapture: pointerId => capturedPointers.add(pointerId),
        hasPointerCapture: pointerId => capturedPointers.has(pointerId),
        releasePointerCapture: pointerId => capturedPointers.delete(pointerId)
    };
    const context = vm.createContext({
        isPresentationMode: true,
        presentationPan: null,
        currentScale: 1.5,
        panX: 40,
        panY: -20,
        setCanvasZoom: (...args) => zoomCalls.push(args),
        document: { body: { classList: { add: value => classes.add(value), remove: value => classes.delete(value) } } }
    });
    const pointerEvent = (type, clientX, clientY) => ({
        type,
        isPrimary: true,
        button: 0,
        pointerId: 7,
        clientX,
        clientY,
        currentTarget: shield,
        preventDefault: () => {}
    });

    context.pointerDown = pointerEvent("pointerdown", 100, 120);
    context.pointerMove = pointerEvent("pointermove", 135, 155);
    context.pointerUp = pointerEvent("pointerup", 135, 155);
    vm.runInContext(`${extractAppFunction("startPresentationPan")}
        ${extractAppFunction("movePresentationPan")}
        ${extractAppFunction("finishPresentationPan")}
        startPresentationPan(pointerDown);
        movePresentationPan(pointerMove);
        finishPresentationPan(pointerUp);`, context);

    assert.deepEqual(zoomCalls, [[1.5, 75, 15]]);
    assert.equal(capturedPointers.size, 0);
    assert.equal(classes.has("presentation-panning"), false);
    assert.equal(context.presentationPan, null);
});

test("presentation pan continues from the zoom-adjusted transform", () => {
    const zoomCalls = [];
    const context = vm.createContext({
        isPresentationMode: true,
        presentationPan: null,
        currentScale: 1.5,
        panX: 40,
        panY: -20,
        document: { body: { classList: { add: () => {}, remove: () => {} } } },
        setCanvasZoom: (scale, nextPanX, nextPanY) => {
            context.currentScale = scale;
            context.panX = nextPanX;
            context.panY = nextPanY;
            zoomCalls.push([scale, nextPanX, nextPanY]);
        }
    });
    const shield = { setPointerCapture: () => {} };
    const pointerEvent = (clientX, clientY) => ({
        isPrimary: true,
        button: 0,
        pointerId: 7,
        clientX,
        clientY,
        currentTarget: shield,
        preventDefault: () => {}
    });

    context.pointerDown = pointerEvent(100, 120);
    context.firstMove = pointerEvent(110, 130);
    context.afterZoomMove = pointerEvent(115, 135);
    vm.runInContext(`${extractAppFunction("startPresentationPan")}
        ${extractAppFunction("movePresentationPan")}
        startPresentationPan(pointerDown);
        movePresentationPan(firstMove);
        currentScale = 1.65;
        panX = 44;
        panY = -11;
        movePresentationPan(afterZoomMove);`, context);

    assert.deepEqual(zoomCalls, [[1.5, 50, -10], [1.65, 49, -6]]);
});

test("presentation pointercancel and lostpointercapture clear pan state without releasing capture", () => {
    const runCancellation = type => {
        const classes = new Set();
        const capturedPointers = new Set();
        const shield = {
            setPointerCapture: pointerId => capturedPointers.add(pointerId),
            releasePointerCapture: pointerId => capturedPointers.delete(pointerId)
        };
        const context = vm.createContext({
            isPresentationMode: true,
            presentationPan: null,
            panX: 0,
            panY: 0,
            document: { body: { classList: { add: value => classes.add(value), remove: value => classes.delete(value) } } }
        });
        const pointerEvent = {
            isPrimary: true,
            button: 0,
            pointerId: 7,
            clientX: 100,
            clientY: 120,
            currentTarget: shield,
            preventDefault: () => {}
        };
        context.pointerDown = pointerEvent;
        context.cancellation = { ...pointerEvent, type };
        vm.runInContext(`${extractAppFunction("startPresentationPan")}
            ${extractAppFunction("cancelPresentationPan")}
            startPresentationPan(pointerDown);
            cancelPresentationPan(cancellation);`, context);

        return { capturedPointers, classes, presentationPan: context.presentationPan };
    };

    for (const type of ["pointercancel", "lostpointercapture"]) {
        const result = runCancellation(type);
        assert.deepEqual([...result.capturedPointers], [7], `${type} must not release pointer capture`);
        assert.equal(result.classes.has("presentation-panning"), false, `${type} must clear the panning class`);
        assert.equal(result.presentationPan, null, `${type} must clear the pan state`);
    }
});

test("presentation exit releases an active shield capture and clears pan state", () => {
    const classes = new Set(["presentation-panning"]);
    const releasedPointers = [];
    const shield = {
        hasPointerCapture: pointerId => pointerId === 7,
        releasePointerCapture: pointerId => releasedPointers.push(pointerId)
    };
    const context = vm.createContext({
        isPresentationMode: true,
        presentationSession: {
            snapshot: { selectedDept: "C", chartMode: "current", currentScale: 0.75, panX: 12, panY: -8 }
        },
        presentationHideTimer: null,
        presentationPan: { pointerId: 7 },
        presentationFitToken: 0,
        chartMode: "current",
        currentScale: 1,
        panX: 0,
        panY: 0,
        setSelectedDepartment: () => {},
        renderAll: () => {},
        setCanvasZoom: () => {},
        updatePresentationControl: () => {},
        window: { clearTimeout: () => {} },
        requestAnimationFrame: callback => callback(),
        document: {
            body: { classList: { remove: value => classes.delete(value) } },
            fullscreenElement: null,
            getElementById: id => id === "presentation-interaction-shield" ? shield : null
        }
    });

    vm.runInContext(`${extractAppFunction("restorePresentationSnapshot")}
        ${extractAppFunction("setPresentationMode")}
        setPresentationMode(false, { syncFullscreen: false });`, context);

    assert.deepEqual(releasedPointers, [7]);
    assert.equal(classes.has("presentation-panning"), false);
    assert.equal(context.presentationPan, null);
});

test("presentation CSS isolates the chart and honors reduced motion", () => {
    assert.match(styleSource, /body\.presentation-mode \.presentation-interaction-shield\s*\{[^}]*pointer-events:\s*auto/s);
    assert.match(styleSource, /body\.presentation-mode \.presentation-edge-sensor\s*\{[^}]*pointer-events:\s*none/s);
    assert.match(styleSource, /body\.presentation-mode \.presentation-hud\.is-visible/);
    assert.match(styleSource, /body\.presentation-mode \.presentation-edge-sensor/);
    assert.match(styleSource, /@media \(prefers-reduced-motion:\s*reduce\)/);
    assert.match(styleSource, /body\.presentation-mode \.chart-controls\s*\{[^}]*display:\s*none/s);
});

test("both Fit modes contain and center wide charts", () => {
    const runFit = isPresentationMode => {
        const calls = [];
        const context = vm.createContext({
            isPresentationMode,
            updateCanvasBounds: () => {},
            getTreeContentBounds: () => ({ minX: 0, minY: 0, width: 4740, height: 1000 }),
            viewport: { getBoundingClientRect: () => ({ width: 1024, height: 768 }) },
            setCanvasZoom: (...args) => calls.push(args)
        });
        vm.runInContext(`${extractAppFunction("fitToScreen")}\nfitToScreen();`, context);
        return calls[0];
    };

    assert.deepEqual(runFit(true), [864 / 4740, 80, (768 - 864 / 4740 * 1000) / 2]);
    assert.deepEqual(runFit(false), [976 / 4740, 24, (768 - 976 / 4740 * 1000) / 2]);
});

test("canvas zoom applies presentation Fit without introducing a lower clamp", () => {
    const transforms = [];
    const context = vm.createContext({
        isPresentationMode: true,
        currentScale: 1,
        panX: 0,
        panY: 0,
        updateCanvasTransform: () => transforms.push(context.currentScale),
        requestConnectionDraw: () => {}
    });

    vm.runInContext(`${extractAppFunction("setCanvasZoom")}
        setCanvasZoom(0.08, 10, 20);
        globalThis.presentationScale = currentScale;
        isPresentationMode = false;
        setCanvasZoom(0.08, 10, 20);
        globalThis.ordinaryScale = currentScale;`, context);

    assert.equal(context.presentationScale, 0.08);
    assert.equal(context.ordinaryScale, 0.08);
    assert.deepEqual(transforms, [0.08, 0.08]);
});

test("presentation Fit includes enclosing frames and text beyond the employee cards", () => {
    const elements = [
        { selector: ".node-card", x: 200, y: 100, width: 240, height: 500 },
        { selector: ".annotation-card", x: -100, y: -100, width: 800, height: 900 },
        { selector: ".annotation-text-wrapper", x: 200, y: 850, width: 300, height: 150 },
        { selector: ".annotation-card", x: 5000, y: 5000, width: 0, height: 0 }
    ];
    const context = vm.createContext({
        isPresentationMode: true,
        document: {
            querySelectorAll: selectors => elements.filter(element => selectors.split(", ").includes(element.selector))
        },
        getCanvasLocalRect: element => element,
        updateCanvasBounds: () => {},
        viewport: { getBoundingClientRect: () => ({ width: 1440, height: 900 }) },
        updateCanvasTransform: () => {},
        requestConnectionDraw: () => {},
        currentScale: 1, panX: 0, panY: 0
    });
    vm.runInContext(`${extractAppFunction("getTreeContentBounds")}
        ${extractAppFunction("fitToScreen")}
        ${extractAppFunction("setCanvasZoom")}
        fitToScreen();`, context);
    assert.equal(context.currentScale, 740 / 1100);
    assert.ok(Math.abs(-100 * context.currentScale + context.panY - 80) < 1e-9);
    assert.ok(Math.abs(1000 * context.currentScale + context.panY - 820) < 1e-9);

    vm.runInContext("isPresentationMode = false; fitToScreen();", context);
    assert.equal(context.currentScale, 852 / 1100, "ordinary Fit includes annotations");
    assert.ok(Math.abs(context.panY - 100 * context.currentScale - 24) < 1e-9);
});

test("presentation slides retain the sidebar's default department ordering", () => {
    const context = vm.createContext({
        EmployeeDirectory: { getDepartmentCounts: () => ({ a: 1, B: 1 }) },
        getChartModePositions: () => [],
        ChartViewScope: { OPERATION_VIEW_ID: "__operation__" },
        PresentationController: globalThis.PresentationController
    });

    vm.runInContext(`${extractAppFunction("getPresentationSlides")}
        globalThis.slides = getPresentationSlides();`, context);

    assert.deepEqual(
        context.slides.map(slide => slide.scopeId),
        ["All", "__operation__", "B", "a"]
    );
});

test("presentation entry makes the chart inert and restores the opener on exit", () => {
    let openerFocusCalls = 0;
    const chart = { inert: false };
    const opener = { isConnected: true, focus: () => { openerFocusCalls += 1; } };
    const context = vm.createContext({
        chart,
        isPresentationMode: false,
        overviewUI: { render() {}, exitFull() {} },
        presentationSession: null,
        presentationHideTimer: null,
        presentationPan: null,
        presentationFitToken: 0,
        selectedDept: "All",
        PresentationController: globalThis.PresentationController,
        getPresentationSlides: () => [{ scopeId: "All", label: "OVERALL" }],
        capturePresentationSnapshot: () => ({}),
        clearConnectionRouteEditing: () => {},
        updatePresentationControl: () => {},
        updatePresentationHud: () => {},
        showPresentationHud: () => {},
        drawConnections: () => {},
        schedulePresentationFit: () => {},
        restorePresentationSnapshot: () => {},
        window: { clearTimeout: () => {} },
        document: {
            activeElement: opener,
            body: { classList: { remove: () => {} } },
            fullscreenElement: null,
            getElementById: id => id === "chart-canvas" ? chart : null
        }
    });

    vm.runInContext(`${extractAppFunction("setPresentationMode")}
        setPresentationMode(true, { syncFullscreen: false });
        globalThis.chartWasInert = chart.inert;
        setPresentationMode(false, { syncFullscreen: false });`, context);

    assert.equal(context.chartWasInert, true);
    assert.equal(chart.inert, false);
    assert.equal(openerFocusCalls, 1);

    chart.inert = true;
    vm.runInContext(`setPresentationMode(true, { syncFullscreen: false });
        setPresentationMode(true, { syncFullscreen: false });
        setPresentationMode(false, { syncFullscreen: false });`, context);
    assert.equal(chart.inert, true, "exit preserves an already-inert chart");
    assert.equal(openerFocusCalls, 2);
});

test("presentation CSS hides the locked-layout banner without mobile selector duplication", () => {
    assert.ok(/body\.presentation-mode \.canvas-lock-banner\s*\{[^}]*display:\s*none\s*!important/s.test(styleSource), "hide the layout lock banner at every viewport width");
    assert.equal((styleSource.match(/body\.presentation-mode \.canvas-lock-banner/g) || []).length, 1);
});
