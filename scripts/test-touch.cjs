// Standalone smoke test using an existing Playwright + Chromium installation.
// All requests are intercepted, including /api. No server or real accounts required.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const path = require("node:path");

async function testWorkspace(browser, touch) {
    const page = await browser.newPage({
        viewport: touch ? { width: 820, height: 1180 } : { width: 1440, height: 900 },
        isMobile: touch, hasTouch: touch
    });
    page.setDefaultTimeout(6000);
    const errors = [], writes = [];
    page.on("pageerror", error => { errors.push(error.message); console.error(error); });
    const data = {
        session: { identity: { canEdit: true }, csrfToken: "fixture" },
        config: {}, preferences: {}, annotations: [],
        employees: [{ id: 1, personId: "e1", name: "Test User", role: "Lead", department: "QA" }],
        positions: [{ id: 1, employeeId: 1, title: "Lead", department: "QA", managerId: null, x: 100, y: 100,
            notes: JSON.stringify({ isManual: true, manualLayouts: { QA: { x: 30, y: 50 } }, text: "Original" }) }]
    };
    let rejectNext;
    let viewerAdmin = false;
    let editorSignIns = 0;
    await page.route("**/*", route => {
        const req = route.request();
        const url = new URL(req.url());
        // The chart and form should also work when Safari blocks external assets.
        if (!touch && url.hostname === "unpkg.com") return route.fulfill({
            contentType: "application/javascript", body: "window.lucide={createIcons(){}}"
        });
        if (url.hostname !== "chart.invalid") return route.abort();
        if (url.pathname.startsWith("/api/")) {
            const key = url.pathname.slice(5);
            if (key === "pfig-sso" && url.searchParams.get("action") === "start") {
                editorSignIns++;
                return route.fulfill({
                    contentType: "text/html",
                    body: '<script>location.replace("/index.html")</script>'
                });
            }
            if (req.headers()["x-pfig-org-chart-view"] === "hr") {
                if (req.method() !== "GET") errors.push("Unexpected viewer write");
                if (key === "session") return route.fulfill({ json: {
                    identity: { readOnly: true, canEdit: false, canStartEditorSignIn: viewerAdmin },
                    csrfToken: "viewer"
                } });
            }
            if (!Object.hasOwn(data, key)) return route.fulfill({ status: 404 });
            if (req.method() === "PUT") {
                writes.push(key);
                if (req.headers()["x-csrf-token"] !== "fixture") errors.push("Missing CSRF token");
                if (rejectNext === key) {
                    rejectNext = null;
                    return route.fulfill({ status: 500, json: {} });
                }
                data[key] = req.postDataJSON();
                if (key === "positions") {
                    data.positions = data.positions.map(({ id, title, department, managerId, employeeId, x, y, notes }) =>
                        ({ id, title, department, managerId, employeeId, x, y, notes }));
                }
                return route.fulfill({ json: { success: true } });
            }
            return route.fulfill({ json: data[key] });
        }
        if (!/^\/[a-z-]+\.(html|js|css)$/.test(url.pathname)) return route.abort();
        return route.fulfill({ path: path.join(__dirname, "..", url.pathname) });
    });
    const press = selector => touch ? page.tap(selector) : page.click(selector);
    const card = '.node-card[data-id="1"]';
    const client = await page.context().newCDPSession(page);
    const dispatch = (type, ...touchPoints) => client.send("Input.dispatchTouchEvent", { type, touchPoints });
    const center = async selector => {
        const box = await page.locator(selector).boundingBox();
        return { x: Math.round(box.x + box.width / 2), y: Math.round(box.y + box.height / 2), id: 1 };
    };
    async function edit() {
        await page.waitForSelector(card);
        await press("#workspace-edit");
        await page.waitForSelector('#workspace-edit[aria-pressed="true"]');
        writes.length = 0;
    }
    async function drag(point, dx, dy, cancel = false) {
        if (touch) {
            await dispatch("touchStart", point);
            await dispatch("touchMove", { ...point, x: point.x + dx / 2, y: point.y + dy / 2 });
            await dispatch("touchMove", { ...point, x: point.x + dx, y: point.y + dy });
            // Pause before lifting so Chromium does not classify the release as a fling.
            if (!cancel) await page.waitForTimeout(150);
            await dispatch(cancel ? "touchCancel" : "touchEnd");
        } else {
            await page.mouse.move(point.x, point.y);
            await page.mouse.down();
            await page.mouse.move(point.x + dx, point.y + dy, { steps: 4 });
            await page.mouse.up();
        }
    }
    async function save(key, action) {
        const [response] = await Promise.all([
            page.waitForResponse(r => r.url().endsWith("/api/" + key) && r.request().method() === "PUT"),
            action()
        ]);
        await response.finished();
    }
    if (touch) {
        await page.goto("https://chart.invalid/index.html?view=hr");
        await page.waitForSelector(card);
        assert.equal(await page.isVisible("#hr-editor-signin"), false);
        assert.equal(await page.isVisible("#workspace-edit"), false);
        viewerAdmin = true;
        await page.reload();
        await page.waitForSelector(card);
        assert.equal(await page.isVisible("#workspace-edit"), false);
        assert.equal(await page.textContent("#sync-status"), "อ่านอย่างเดียว");
        assert.deepEqual(writes, []);
        await press("#hr-editor-signin");
        await page.waitForURL("https://chart.invalid/index.html");
        assert.equal(editorSignIns, 1);
    } else {
        await page.goto("https://chart.invalid/index.html");
    }
    await edit();
    assert.equal(await page.isVisible("#hr-editor-signin"), false);
    const p = await center(card);
    if (touch) {
        await drag(p, 72, 0, true);
        assert.deepEqual(await center(card), p);
        const moved = { ...p, x: p.x + 30 };
        const other = { x: moved.x + 120, y: p.y, id: 2 };
        const scale = await page.textContent("#zoom-percent");
        await dispatch("touchStart", p);
        await dispatch("touchMove", moved);
        await dispatch("touchStart", moved, other);
        await dispatch("touchMove", moved, { ...other, x: other.x + 60 });
        await page.waitForTimeout(150);
        await dispatch("touchEnd");
        assert.notEqual(await page.textContent("#zoom-percent"), scale);
        assert.equal(await page.locator(card).evaluate(el => el.style.left), "100px");
        assert.deepEqual(writes, []);
    }
    const expectedX = touch ? 140 : 160;
    await save("positions", () => drag(p, 72, 0));
    assert.deepEqual(writes, ["positions"]);
    assert.equal(data.positions[0].x, expectedX);
    const notes = JSON.parse(data.positions[0].notes);
    assert.deepEqual(notes.manualLayouts.QA, { x: 30, y: 50 });
    assert.equal(notes.text, "Original");
    assert.equal(await page.locator("#detail-drawer.active").count(), 0);
    if (touch) {
        rejectNext = "positions";
        await save("positions", async () => drag(await center(card), 90, 0));
        await page.waitForFunction(x => document.querySelector(".node-card").style.left === x + "px", expectedX);
        assert.equal(data.positions[0].x, expectedX);
    }
    await press(card);
    await press("#btn-edit-employee");
    if (touch) {
        await page.setViewportSize({ width: 820, height: 440 });
        await page.waitForFunction(() => {
            const button = document.querySelector("#btn-submit-form").getBoundingClientRect();
            return button.top > 0 && button.bottom <= visualViewport.height;
        });
        assert.ok(await page.locator("#form-name").evaluate(input => parseFloat(getComputedStyle(input).fontSize) >= 16));
    }
    await page.fill("#form-name", "New Name");
    rejectNext = "employees";
    await save("employees", () => press("#btn-submit-form"));
    await page.waitForSelector("#placement-error:not(:empty)");
    assert.equal(data.employees[0].name, "Test User");
    await save("employees", () => press("#btn-submit-form"));
    await page.waitForSelector("#form-modal.active", { state: "hidden" });
    assert.equal(data.employees[0].name, "New Name");
    if (touch) await page.setViewportSize({ width: 820, height: 1180 });
    await page.reload();
    await edit();
    assert.match(await page.textContent(card), /New Name/);
    assert.equal(await page.locator(card).evaluate(el => el.style.left), expectedX + "px");

    if (touch) {
        await page.setViewportSize({ width: 1180, height: 820 });
        await press("#zoom-fit");
        await press("#workspace-add");
        await press("#quick-vacant");
        await page.selectOption("#placement-manager", "1");
        await page.fill("#form-role", "QA Position");
        await page.fill("#form-department", "QA");
        await save("positions", () => press("#btn-submit-form"));
        await page.waitForSelector("#form-modal.active", { state: "hidden" });
        await press(".position-card-vacant");
        await page.fill("#position-lifecycle-reason", "Plan");
        await save("positions", () => press("#btn-save-position-lifecycle"));
        assert.equal(JSON.parse(data.positions[1].notes).statusReason, "Plan");
        await page.waitForSelector("#position-lifecycle-drawer.active", { state: "hidden" });

        assert.equal(data.positions[1].managerId, 1);
        await press("#zoom-fit");
        const line = await page.locator(".connection-hit-path").evaluate(path => {
            const mid = path.getPointAtLength(path.getTotalLength() / 2).matrixTransform(path.getScreenCTM());
            return { x: mid.x, y: mid.y };
        });
        await page.touchscreen.tap(line.x, line.y);
        await page.waitForSelector(".connection-route-handle.is-lane");
        const lane = await center(".connection-route-handle.is-lane");
        const count = writes.length;
        await drag(lane, 0, 42, true);
        assert.equal(writes.length, count);
        await save("positions", () => drag(lane, 0, 42));
        assert.ok(Object.values(JSON.parse(data.positions[1].notes).connectionRoutes).some(r => r.laneOffsetY !== 0));
        await drag({ x: 150, y: 650, id: 1 }, 0, -150);
        await save("annotations", () => press("#tool-add-text"));
        await press(".annotation-text");
        assert.equal(await page.evaluate(() => document.activeElement.className), "annotation-text");
        await page.locator(".annotation-text").fill("Edited text");
        await save("annotations", () => page.keyboard.press("Enter"));
        const before = data.annotations[0].x;
        const handle = await center(".annotation-move-handle");
        await drag(handle, 60, 0, true);
        assert.deepEqual(await center(".annotation-move-handle"), handle);
        await save("annotations", () => drag(handle, 60, 0));
        assert.ok(data.annotations[0].x > before);
        await save("annotations", () => press("#tool-undo"));
        assert.equal(data.annotations[0].x, before);
        await drag({ x: 150, y: 655, id: 1 }, 0, -175);
        await save("annotations", () => press("#tool-add-frame"));
        const resize = await center(".annotation-resize-handle");
        await drag(resize, 60, 35, true);
        assert.deepEqual(await center(".annotation-resize-handle"), resize);
        await save("annotations", () => drag(resize, 60, 35));
        assert.ok(data.annotations[1].width > 240);
        assert.equal(writes.filter(key => key === "annotations").length, 6);
        await page.locator("#annotation-width").fill("480");
        await save("annotations", () => page.keyboard.press("Tab"));
        await page.waitForFunction(() => document.querySelector(".annotation-card")?.offsetWidth === 480);
        assert.equal(data.annotations[1].width, 480);

        // Exercise the fallback menu on an engine with no Popover API.
        await page.addInitScript(() => { delete HTMLElement.prototype.hidePopover; });
        await page.reload();
        await edit();
        assert.equal(await page.textContent(".annotation-text"), "Edited text");
        assert.equal(await page.locator(".annotation-card").evaluate(el => el.offsetWidth), data.annotations[1].width);

        await press("#workspace-add");
        await page.waitForSelector("#add-menu.is-open");
        await page.keyboard.press("Escape");
        assert.equal(await page.isVisible("#add-menu"), false);
        await press('[popovertarget="tools-menu"]');
        await page.waitForSelector("#tools-menu.is-open");
        await save("preferences", () => press("#btn-layout-lock"));
        await page.waitForSelector("body.layout-locked");
        writes.length = 0;
        await drag(await center(card), 55, 0);
        assert.deepEqual(writes, []);
        data.session.identity.canEdit = false;
        await page.reload();
        await page.waitForSelector(card);
        assert.equal(await page.isVisible("#workspace-edit"), false);
        await press(card);
        await page.waitForSelector("#detail-drawer.active");
        assert.equal(await page.isVisible("#btn-edit-employee"), false);
        assert.deepEqual(writes, []);
    }
    assert.deepEqual(errors, []);
    console.log(touch ? "Touch passed" : "Desktop passed");
    await page.close();
}

(async () => {
    const browser = await chromium.launch({ args: ["--disable-logging"] });
    try {
        await testWorkspace(browser, true);
        await testWorkspace(browser, false);
    } finally {
        await browser.close();
    }
})().catch(error => { console.error(error); process.exitCode = 1; });
