// Read-only navigation. The existing canvas remains the source of layout coordinates.
const overviewUI = (() => {
    const home = document.getElementById("company-home");
    const chart = document.getElementById("chart-level");
    const detail = document.getElementById("detail-level");
    const full = document.getElementById("overview-full");
    const map = document.getElementById("overview-map");
    const surface = map.querySelector("canvas");
    let expanded = false;
    let geometry;
    let frame;

    function render() {
        geometry = null;
        refresh();
    }

    function goHome() {
        if (isOverallView()) fitToScreen();
        else selectDepartment("All");
    }

    function zoomFrame(box) {
        const r = getCanvasLocalRect(box);
        const w = viewport.clientWidth, h = viewport.clientHeight - 68;
        const scale = Math.min(3, (w - 40) / r.width, (h - 32) / r.height);
        if (scale > 0) setCanvasZoom(scale, w/2 - (r.x + r.width/2)*scale,
            h/2 - (r.y + r.height/2)*scale);
    }

    function nearestFrame() {
        const x = (viewport.clientWidth/2 - panX) / currentScale;
        const y = ((viewport.clientHeight-68)/2 - panY) / currentScale;
        let best, distance = Infinity;
        for (const box of canvas.querySelectorAll(".annotation-card, .overview-frame")) {
            const r = getCanvasLocalRect(box);
            const d = Math.hypot(x - r.x - r.width/2, y - r.y - r.height/2);
            if (d < distance) { distance = d; best = box; }
        }
        if (best) zoomFrame(best);
    }

    function centerCard(card) {
        if (!card) return;
        const r = getCanvasLocalRect(card);
        const scale = Math.min(1.4, (viewport.clientWidth - 24) / r.width);
        setCanvasZoom(scale, viewport.clientWidth / 2 - (r.x + r.width / 2) * scale,
            viewport.clientHeight / 2 - (r.y + r.height / 2) * scale);
    }
    function zoomToNearest() {
        const x = (viewport.clientWidth / 2 - panX) / currentScale;
        const y = (viewport.clientHeight / 2 - panY) / currentScale;
        let nearest, distance = Infinity;
        for (const card of canvas.querySelectorAll(".node-card")) {
            const r = getCanvasLocalRect(card);
            const d = Math.hypot(r.x + r.width / 2 - x, r.y + r.height / 2 - y);
            if (d < distance) { distance = d; nearest = card; }
        }
        centerCard(nearest);
    }

    function measureMap() {
        const boxes = [...canvas.querySelectorAll(".node-card")].map(getCanvasLocalRect);
        const bounds = getTreeContentBounds({ includeAnnotations: true });
        if (!boxes.length || !bounds.width || !bounds.height) return { boxes: [] };
        const k = Math.min(340 / bounds.width, 196 / bounds.height);
        return { boxes, k, left: 180 - (bounds.minX + bounds.width / 2) * k,
            top: 108 - (bounds.minY + bounds.height / 2) * k };
    }
    function paint() {
        frame = null;
        const viewing = !workspaceEditing && !isPresentationMode;
        const close = currentScale >= 0.85;
        chart.hidden = !canvas.querySelector(".annotation-card, .overview-frame");
        home.hidden = isOverallView();
        detail.setAttribute("aria-pressed", String(viewing && close));
        canvas.classList.toggle("compact-nodes", viewing && !close);
        canvas.classList.toggle("distant-nodes", viewing && currentScale < 0.48);
        map.hidden = true;
        if (!viewing) return;
        geometry ||= measureMap();
        const { boxes, k, left, top } = geometry;
        if (!boxes.length) return;
        const x = left - panX * k / currentScale, y = top - panY * k / currentScale;
        const w = viewport.clientWidth * k / currentScale, h = viewport.clientHeight * k / currentScale;
        if (boxes.every(b => left + b.x*k >= x && top + b.y*k >= y &&
            left + (b.x+b.width)*k <= x+w && top + (b.y+b.height)*k <= y+h)) return;
        map.hidden = false;
        const ctx = surface.getContext("2d");
        ctx.clearRect(0, 0, 360, 216);
        ctx.fillStyle = "#94a3b8";
        for (const b of boxes) ctx.fillRect(left + b.x*k, top + b.y*k, Math.max(3,b.width*k), Math.max(2,b.height*k));
        ctx.fillStyle = "rgba(79,70,229,.12)";
        ctx.fillRect(x, y, w, h);
        ctx.lineWidth = 4;
        ctx.strokeStyle = "#4f46e5";
        ctx.strokeRect(x, y, w, h);
    }
    function refresh() {
        if (!frame) frame = requestAnimationFrame(paint);
    }
    map.onclick = e => {
        if (!e.detail || !geometry?.k) return fitToScreen();
        const r = surface.getBoundingClientRect();
        const { k, left, top } = geometry;
        setCanvasZoom(currentScale,
            viewport.clientWidth / 2 - ((e.clientX-r.left)*360/r.width-left)*currentScale/k,
            viewport.clientHeight / 2 - ((e.clientY-r.top)*216/r.height-top)*currentScale/k);
    };
    home.onclick = goHome;
    chart.onclick = nearestFrame;
    detail.onclick = zoomToNearest;
    document.getElementById("overview-fit").onclick = fitToScreen;
    canvas.addEventListener("dblclick", e => {
        if (workspaceEditing || isPresentationMode || e.target.closest(".node-card,button")) return;
        const box = e.target.closest(".annotation-card, .overview-frame");
        if (box) zoomFrame(box);
    });
    function expand(enabled) {
        expanded = enabled;
        document.body.classList.toggle("overview-full", expanded);
        full.setAttribute("aria-pressed", String(expanded));
        full.title = expanded ? "ออกจากเต็มจอ" : "เต็มจอ";
        full.setAttribute("aria-label", full.title);
        requestAnimationFrame(fitToScreen);
    }
    full.onclick = () => {
        expand(!expanded);
        if (expanded) document.documentElement.requestFullscreen?.().catch(() => {});
        else if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    };
    document.addEventListener("fullscreenchange", () => {
        if (!document.fullscreenElement && expanded) expand(false);
        else if (expanded) requestAnimationFrame(fitToScreen);
    });
    window.addEventListener("resize", refresh);
    return { render, refresh, goHome, centerCard,
        exitFull() { if (expanded) expand(false); } };
})();
