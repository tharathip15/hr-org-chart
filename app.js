/* HR Org Chart Application Logic */

// Default Demo Data
const DEFAULT_EMPLOYEES = [
    {
        "id": 1,
        "name": "PAIBOON R.",
        "role": "CEO",
        "department": "Executive",
        "managerId": null,
        "email": "paiboon.r.@company.com",
        "phone": "+66 81-234-5678",
        "bio": "Chief Executive Officer leading the overall organization strategy."
    },
    {
        "id": 2,
        "name": "NUNTAPORN S.",
        "role": "EA",
        "department": "Executive",
        "managerId": 1,
        "email": "nuntaporns@company.com",
        "phone": "+66 820-234-5678",
        "bio": "Executive Secretary in the Executive department."
    },
    {
        "id": 3,
        "name": "PAITOON R.",
        "role": "CMO",
        "department": "Executive",
        "managerId": 1,
        "email": "paitoonr@company.com",
        "phone": "+66 822-234-5678",
        "bio": "Chief Operating Officer (COO) in the Executive department."
    },
    {
        "id": 4,
        "name": "PAIBOON R.",
        "role": "COO (Acting)",
        "department": "Executive",
        "managerId": 1,
        "email": "paiboon.r.@company.com",
        "phone": "+66 81-234-5678",
        "bio": "Chief Executive Officer leading the overall organization strategy."
    },
    {
        "id": 5,
        "name": "WATCHARACHAI S.",
        "role": "MD MKT",
        "department": "Marketing",
        "managerId": 3,
        "email": "watcharachais@company.com",
        "phone": "+66 839-234-5678",
        "bio": "Director of Marketing in the Marketing department."
    },
    {
        "id": 6,
        "name": "NATTAWAN P.",
        "role": "CST.MKT (Acting)",
        "department": "Marketing",
        "managerId": 5,
        "email": "nattawanp@company.com",
        "phone": "+66 816-234-5678",
        "bio": "VP of Human Resources in the HR department."
    },
    {
        "id": 7,
        "name": "TAWIDA P.",
        "role": "Manager of MKT (Acting)",
        "department": "Marketing",
        "managerId": 6,
        "email": "tawidap@company.com",
        "phone": "+66 834-234-5678",
        "bio": "VP of Corporate Affairs in the Corporate department."
    },
    {
        "id": 8,
        "name": "PAITOON R.",
        "role": "DOS (Acting)",
        "department": "Solvent",
        "managerId": 3,
        "email": "paitoonr@company.com",
        "phone": "+66 822-234-5678",
        "bio": "Chief Operating Officer (COO) in the Executive department."
    },
    {
        "id": 9,
        "name": "CHOLANAN S.",
        "role": "Manager of EN",
        "department": "Energy",
        "managerId": 8,
        "email": "cholanans@company.com",
        "phone": "+66 805-234-5678",
        "bio": "Director of Waste & WS/RDF in the WS/RDF department."
    },
    {
        "id": 10,
        "name": "THONGPITAK A.",
        "role": "Manager of BC (Acting)",
        "department": "Sugar",
        "managerId": 8,
        "email": "thongpitaka@company.com",
        "phone": "+66 836-234-5678",
        "bio": "Director of Sugar & Chemical in the Sugar department."
    },
    {
        "id": 11,
        "name": "THONGPITAK A.",
        "role": "Manager of SG (Acting)",
        "department": "Sugar",
        "managerId": 8,
        "email": "thongpitaka@company.com",
        "phone": "+66 836-234-5678",
        "bio": "Director of Sugar & Chemical in the Sugar department."
    },
    {
        "id": 12,
        "name": "SARASA W.",
        "role": "Manager of SV / CT",
        "department": "Solvent",
        "managerId": 8,
        "email": "sarasaw@company.com",
        "phone": "+66 829-234-5678",
        "bio": "Director of Solvent in the Solvent department."
    },
    {
        "id": 13,
        "name": "CHOLANAN S.",
        "role": "Manager of WT (Acting)",
        "department": "Waste Treatment",
        "managerId": 8,
        "email": "cholanans@company.com",
        "phone": "+66 805-234-5678",
        "bio": "Director of Waste & WS/RDF in the WS/RDF department."
    },
    {
        "id": 14,
        "name": "CHOLANAN S.",
        "role": "Manager of WS/RDF (Acting)",
        "department": "WS/RDF",
        "managerId": 8,
        "email": "cholanans@company.com",
        "phone": "+66 805-234-5678",
        "bio": "Director of Waste & WS/RDF in the WS/RDF department."
    },
    {
        "id": 15,
        "name": "NATTAWAN P.",
        "role": "DOO",
        "department": "Executive",
        "managerId": 4,
        "email": "nattawanp@company.com",
        "phone": "+66 816-234-5678",
        "bio": "VP of Human Resources in the HR department."
    },
    {
        "id": 16,
        "name": "TAWIDA P.",
        "role": "Manager of COR",
        "department": "Corporate",
        "managerId": 15,
        "email": "tawidap@company.com",
        "phone": "+66 834-234-5678",
        "bio": "VP of Corporate Affairs in the Corporate department."
    },
    {
        "id": 17,
        "name": "PANITPORN Y.",
        "role": "Manager of Pro& Log",
        "department": "Procurement & Logistics",
        "managerId": 15,
        "email": "panitporny@company.com",
        "phone": "+66 823-234-5678",
        "bio": "VP of Procurement & Logistics in the Procurement & Logistics department."
    },
    {
        "id": 18,
        "name": "PHONGSATORN K.",
        "role": "Manager of Fin& Acc (Acting)",
        "department": "Finance & Accounting",
        "managerId": 15,
        "email": "phongsatornk@company.com",
        "phone": "+66 824-234-5678",
        "bio": "Director of Finance & Accounting in the Finance & Accounting department."
    },
    {
        "id": 19,
        "name": "NATTAWAN P.",
        "role": "Manager of HRM&HRD (Acting)",
        "department": "HR",
        "managerId": 15,
        "email": "nattawanp@company.com",
        "phone": "+66 816-234-5678",
        "bio": "VP of Human Resources in the HR department."
    },
    {
        "id": 20,
        "name": "BENJAPORN C.",
        "role": "Officer",
        "department": "Waste Treatment",
        "managerId": 13,
        "email": "benjapornc@company.com",
        "phone": "+66 802-234-5678",
        "bio": "Officer in the Waste Treatment department."
    },
    {
        "id": 21,
        "name": "CHINDAPHORN S.",
        "role": "Officer",
        "department": "WS/RDF",
        "managerId": 14,
        "email": "chindaphorns@company.com",
        "phone": "+66 804-234-5678",
        "bio": "Officer in the WS/RDF department."
    },
    {
        "id": 22,
        "name": "EAKKACHON K.",
        "role": "Officer",
        "department": "Energy",
        "managerId": 9,
        "email": "eakkachonk@company.com",
        "phone": "+66 807-234-5678",
        "bio": "Officer in the Energy department."
    },
    {
        "id": 23,
        "name": "คุณ อ้วน",
        "role": "Officer",
        "department": "Energy",
        "managerId": 9,
        "email": "คุณอ้วน@company.com",
        "phone": "+66 840-234-5678",
        "bio": "Officer in the Energy department."
    },
    {
        "id": 24,
        "name": "คุณตั้น",
        "role": "Officer",
        "department": "Energy",
        "managerId": 9,
        "email": "คุณตั้น@company.com",
        "phone": "+66 841-234-5678",
        "bio": "Officer in the Energy department."
    },
    {
        "id": 25,
        "name": "คุณเซียง 69",
        "role": "Officer",
        "department": "Energy",
        "managerId": 9,
        "email": "คุณเซียง69@company.com",
        "phone": "+66 842-234-5678",
        "bio": "Officer in the Energy department."
    },
    {
        "id": 26,
        "name": "RINLITA W.",
        "role": "Officer",
        "department": "Energy",
        "managerId": 24,
        "email": "rinlitaw@company.com",
        "phone": "+66 828-234-5678",
        "bio": "Officer in the Energy department."
    },
    {
        "id": 27,
        "name": "CHANINATH A.",
        "role": "Officer",
        "department": "Solvent",
        "managerId": 12,
        "email": "chaninatha@company.com",
        "phone": "+66 803-234-5678",
        "bio": "Officer in the Solvent department."
    },
    {
        "id": 28,
        "name": "DIREC T.",
        "role": "Officer",
        "department": "Solvent",
        "managerId": 30,
        "email": "direct@company.com",
        "phone": "+66 806-234-5678",
        "bio": "Officer in the Solvent department."
    },
    {
        "id": 29,
        "name": "PORNCHANOK . P",
        "role": "Officer",
        "department": "Solvent",
        "managerId": 12,
        "email": "pornchanokp@company.com",
        "phone": "+66 826-234-5678",
        "bio": "Officer in the Solvent department."
    },
    {
        "id": 30,
        "name": "JIRANAN K.",
        "role": "Officer",
        "department": "Solvent",
        "managerId": 12,
        "email": "jiranank@company.com",
        "phone": "+66 809-234-5678",
        "bio": "Officer in the Solvent department."
    },
    {
        "id": 31,
        "name": "KHEMIKA A.",
        "role": "Officer",
        "department": "Corporate",
        "managerId": 16,
        "email": "khemikaa@company.com",
        "phone": "+66 812-234-5678",
        "bio": "Officer in the Corporate department."
    },
    {
        "id": 32,
        "name": "KOTCHAMON J.",
        "role": "Officer",
        "department": "Corporate",
        "managerId": 16,
        "email": "kotchamonj@company.com",
        "phone": "+66 813-234-5678",
        "bio": "Officer in the Corporate department."
    },
    {
        "id": 33,
        "name": "THARATHIP I.",
        "role": "Officer",
        "department": "Corporate",
        "managerId": 16,
        "email": "tharathipi@company.com",
        "phone": "+66 835-234-5678",
        "bio": "Officer in the Corporate department."
    },
    {
        "id": 34,
        "name": "VACAN T.",
        "role": "Officer",
        "department": "Corporate",
        "managerId": 16,
        "email": "vacant@company.com",
        "phone": "+66 837-234-5678",
        "bio": "Officer in the Corporate department."
    },
    {
        "id": 35,
        "name": "WARANPORN R.",
        "role": "Officer",
        "department": "Corporate",
        "managerId": 16,
        "email": "waranpornr@company.com",
        "phone": "+66 838-234-5678",
        "bio": "Officer in the Corporate department."
    },
    {
        "id": 36,
        "name": "FUANGLADA M.",
        "role": "Officer",
        "department": "Procurement & Logistics",
        "managerId": 17,
        "email": "fuangladam@company.com",
        "phone": "+66 808-234-5678",
        "bio": "Officer in the Procurement & Logistics department."
    },
    {
        "id": 37,
        "name": "MIRUNTEE M.",
        "role": "Officer",
        "department": "Procurement & Logistics",
        "managerId": 17,
        "email": "mirunteem@company.com",
        "phone": "+66 815-234-5678",
        "bio": "Officer in the Procurement & Logistics department."
    },
    {
        "id": 38,
        "name": "NUTTHAWA T.",
        "role": "Officer",
        "department": "Procurement & Logistics",
        "managerId": 39,
        "email": "nutthawat@company.com",
        "phone": "+66 821-234-5678",
        "bio": "Officer in the Procurement & Logistics department."
    },
    {
        "id": 39,
        "name": "PINPAWEE K.",
        "role": "Officer",
        "department": "Procurement & Logistics",
        "managerId": 17,
        "email": "pinpaweek@company.com",
        "phone": "+66 825-234-5678",
        "bio": "Officer in the Procurement & Logistics department."
    },
    {
        "id": 40,
        "name": "SASIPHA S.",
        "role": "Officer",
        "department": "Procurement & Logistics",
        "managerId": 39,
        "email": "sasiphas@company.com",
        "phone": "+66 830-234-5678",
        "bio": "Officer in the Procurement & Logistics department."
    },
    {
        "id": 41,
        "name": "SUDARA T.",
        "role": "Officer",
        "department": "Procurement & Logistics",
        "managerId": 37,
        "email": "sudarat@company.com",
        "phone": "+66 831-234-5678",
        "bio": "Officer in the Procurement & Logistics department."
    },
    {
        "id": 42,
        "name": "SUPAWIT J.",
        "role": "Officer",
        "department": "Procurement & Logistics",
        "managerId": 36,
        "email": "supawitj@company.com",
        "phone": "+66 832-234-5678",
        "bio": "Officer in the Procurement & Logistics department."
    },
    {
        "id": 43,
        "name": "PORNCHITAR D.",
        "role": "Officer",
        "department": "Procurement & Logistics",
        "managerId": 36,
        "email": "pornchitard@company.com",
        "phone": "+66 827-234-5678",
        "bio": "Officer in the Procurement & Logistics department."
    },
    {
        "id": 44,
        "name": "JIRAPA R.",
        "role": "Officer",
        "department": "Finance & Accounting",
        "managerId": 18,
        "email": "jirapar@company.com",
        "phone": "+66 810-234-5678",
        "bio": "Officer in the Finance & Accounting department."
    },
    {
        "id": 45,
        "name": "JUTAMAS P.",
        "role": "Officer",
        "department": "Finance & Accounting",
        "managerId": 18,
        "email": "jutamasp@company.com",
        "phone": "+66 811-234-5678",
        "bio": "Officer in the Finance & Accounting department."
    },
    {
        "id": 46,
        "name": "NILIN W.",
        "role": "Officer",
        "department": "Finance & Accounting",
        "managerId": 18,
        "email": "nilinw@company.com",
        "phone": "+66 819-234-5678",
        "bio": "Officer in the Finance & Accounting department."
    },
    {
        "id": 47,
        "name": "NATTHANIDA L.",
        "role": "Officer",
        "department": "Finance & Accounting",
        "managerId": 45,
        "email": "natthanidal@company.com",
        "phone": "+66 817-234-5678",
        "bio": "Officer in the Finance & Accounting department."
    },
    {
        "id": 48,
        "name": "SUTAWAN S.",
        "role": "Officer",
        "department": "Finance & Accounting",
        "managerId": 18,
        "email": "sutawans@company.com",
        "phone": "+66 833-234-5678",
        "bio": "Officer in the Finance & Accounting department."
    },
    {
        "id": 49,
        "name": "KULTHARA W.",
        "role": "Officer",
        "department": "HR",
        "managerId": 19,
        "email": "kultharaw@company.com",
        "phone": "+66 814-234-5678",
        "bio": "Officer in the HR department."
    },
    {
        "id": 50,
        "name": "NE W.",
        "role": "Officer",
        "department": "Overview",
        "managerId": 1,
        "email": "new@company.com",
        "phone": "+66 818-234-5678",
        "bio": "Officer in the Overview department."
    }
];

// State variables
let employees = [];
let positions = [];
let positionsNeedEmployeeReconciliation = false;
let collapsedNodes = new Set();
let operationRootPositionId = null;
let operationCollapsedNodesByScope = new Map();
let operationCycleWarningKey = null;
let additionalPreferences = {};
let currentChartRenderContext = null;
let positionLifecycleDrawerSource = "chart";
let overviewGroupDialogController = null;
let highlightedConnections = new Set();
let selectedConnection = null;
let activeConnectionRouteDrag = null;
let selectedDept = "All"; // "All" or department name
let lastDepartmentClick = null;
let chartMode = "current";
let currentScale = 1.0;
let panX = 0;
let panY = 0;
let isSidebarCollapsed = false;
let isPresentationMode = false;
let presentationSession = null;
let presentationHideTimer = null;
let presentationPan = null;
let presentationFitToken = 0;
let presentationNavigationCommand = null;
let isLayoutLocked = false;
let workspaceEditing = false;

const SIDEBAR_COLLAPSED_STORAGE_KEY = "hr_org_sidebar_collapsed";
const PRESENTATION_HUD_HIDE_DELAY_MS = 1500;

// Dragging state
let dragDropCombineTargetId = null;

// DOM Elements
const viewport = document.getElementById("chart-viewport");
const presentationInteractionShield = document.getElementById("presentation-interaction-shield");
const canvas = document.getElementById("chart-canvas");
const svgOverlay = document.getElementById("svg-overlay");
const alignmentGuidesOverlay = document.getElementById("alignment-guides-overlay");
const combineDropZonesOverlay = document.getElementById("combine-drop-zones-overlay");
const treeContainer = document.getElementById("tree-container");
const EMPLOYEES_API_URL = "/api/employees";
const POSITIONS_API_URL = "/api/positions";
const PREFERENCES_API_URL = "/api/preferences";
const OPERATION_COLLAPSE_SCOPE_KEYS = [
    "__operation_current__",
    "__operation_future__"
];
const KNOWN_PREFERENCE_KEYS = new Set([
    "collapsedNodeIds",
    "collapsedNodeIdsByScope",
    "layoutLocked",
    "operationRootPositionId"
]);

function getActiveStorageScopeKey() {
    return ChartViewScope.getStorageScopeKey(selectedDept, chartMode);
}

function getOperationCollapseScopeKey() {
    return getActiveStorageScopeKey();
}

function getActiveCollapsedNodes() {
    if (!ChartViewScope.isOperation(selectedDept)) return collapsedNodes;
    const scope = getOperationCollapseScopeKey();
    if (!operationCollapsedNodesByScope.has(scope)) {
        operationCollapsedNodesByScope.set(scope, new Set());
    }
    return operationCollapsedNodesByScope.get(scope);
}

function getOperationCollapsedNodeIdsByScope() {
    return Object.fromEntries(OPERATION_COLLAPSE_SCOPE_KEYS.map(scope => [
        scope,
        [...(operationCollapsedNodesByScope.get(scope) || [])]
            .filter(Number.isInteger)
            .sort((a, b) => a - b)
    ]));
}

function sanitizeOperationRootPositionId(value) {
    if (value === null || value === undefined || value === "") return null;
    const id = Number(value);
    return Number.isInteger(id) ? id : null;
}

function getAdditionalPreferences(value) {
    if (!value || typeof value !== "object" || Array.isArray(value)) return {};
    return Object.fromEntries(Object.entries(value)
        .filter(([key]) => !KNOWN_PREFERENCE_KEYS.has(key)));
}

function removeCollapsedPositionId(id) {
    collapsedNodes.delete(id);
    operationCollapsedNodesByScope.forEach(ids => ids.delete(id));
}

function refreshDisplayModeIcons() {
    if (window.lucide) window.lucide.createIcons();
}

function updateSidebarControl() {
    const appContainer = document.getElementById("app-container");
    const button = document.getElementById("btn-toggle-sidebar");
    if (!appContainer || !button) return;

    appContainer.classList.toggle("sidebar-collapsed", isSidebarCollapsed);
    button.setAttribute("aria-expanded", String(!isSidebarCollapsed));
    button.title = isSidebarCollapsed ? "Show sidebar" : "Hide sidebar";
    button.setAttribute("aria-label", button.title);
    button.innerHTML = `
        <i data-lucide="${isSidebarCollapsed ? "panel-left-open" : "panel-left-close"}"></i>
        <span>${isSidebarCollapsed ? "Show sidebar" : "Hide sidebar"}</span>
    `;
    refreshDisplayModeIcons();
}

function setSidebarCollapsed(collapsed, { persist = true, refit = true } = {}) {
    isSidebarCollapsed = Boolean(collapsed);
    updateSidebarControl();

    if (persist) {
        try {
            localStorage.setItem(SIDEBAR_COLLAPSED_STORAGE_KEY, String(isSidebarCollapsed));
        } catch (error) {
            console.warn("Failed to save sidebar state:", error);
        }
    }

    if (refit) {
        requestAnimationFrame(() => {
            drawConnections();
            fitToScreen();
        });
    }
}

function restoreWorkspaceDisplayState() {
    let shouldCollapseSidebar = true;
    try {
        shouldCollapseSidebar = localStorage.getItem(SIDEBAR_COLLAPSED_STORAGE_KEY) !== "false";
    } catch (error) {
        console.warn("Failed to load sidebar state:", error);
    }
    setSidebarCollapsed(shouldCollapseSidebar, { persist: false, refit: false });
}

function getPresentationSlides() {
    const counts = EmployeeDirectory.getDepartmentCounts(getChartModePositions());
    const departments = Object.keys(counts).sort();
    return PresentationController.buildSlides(departments, ChartViewScope.OPERATION_VIEW_ID);
}

function capturePresentationSnapshot() {
    return { selectedDept, chartMode, currentScale, panX, panY };
}

function restorePresentationSnapshot(snapshot) {
    if (!snapshot) return;
    chartMode = snapshot.chartMode;
    setSelectedDepartment(snapshot.selectedDept);
    renderAll();
    // Publish restored values immediately so a rapid re-entry captures the original view.
    currentScale = snapshot.currentScale;
    panX = snapshot.panX;
    panY = snapshot.panY;
    requestAnimationFrame(() => {
        if (isPresentationMode) return;
        setCanvasZoom(snapshot.currentScale, snapshot.panX, snapshot.panY);
    });
}

function schedulePresentationFit() {
    const fitToken = ++presentationFitToken;
    requestAnimationFrame(() => requestAnimationFrame(() => {
        if (!isPresentationMode || fitToken !== presentationFitToken) return;
        fitToScreen();
    }));
}

function updatePresentationControl() {
    const button = document.getElementById("btn-presentation");
    document.body.classList.toggle("presentation-mode", isPresentationMode);
    if (!button) return;

    button.setAttribute("aria-pressed", String(isPresentationMode));
    button.title = isPresentationMode ? "Exit presentation mode" : "Start presentation mode";
    button.innerHTML = isPresentationMode
        ? `<i data-lucide="x"></i><span>Exit Presentation</span><kbd>Esc</kbd>`
        : `<i data-lucide="presentation"></i><span>Presentation</span><kbd>P</kbd>`;
    refreshDisplayModeIcons();
}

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

function showPresentationHud({ autoHide = true } = {}) {
    if (!isPresentationMode) return;
    window.clearTimeout(presentationHideTimer);
    document.getElementById("presentation-hud")?.classList.add("is-visible");
    if (autoHide) schedulePresentationHudHide();
}

function hidePresentationHud() {
    const hud = document.getElementById("presentation-hud");
    if (!hud || hud.matches(":hover") || hud.matches(":focus-within")) return;
    hud.classList.remove("is-visible");
}

function schedulePresentationHudHide() {
    window.clearTimeout(presentationHideTimer);
    presentationHideTimer = window.setTimeout(hidePresentationHud, PRESENTATION_HUD_HIDE_DELAY_MS);
}

function revealPresentationHudFromShieldPointer(event) {
    if (!isPresentationMode) return;
    const { bottom } = event.currentTarget.getBoundingClientRect();
    if (event.clientY >= bottom - 72) {
        showPresentationHud({ autoHide: false });
    } else {
        schedulePresentationHudHide();
    }
}

function executePresentationCommand(command) {
    if (!presentationSession || !command) return false;
    if (["next", "previous", "home", "end"].includes(command)) {
        const index = PresentationController.getTargetIndex(
            presentationSession.slides,
            presentationSession.index,
            command
        );
        presentationNavigationCommand = command;
        goToPresentationSlide(index);
    } else {
        switch (command) {
            case "fit":
                fitToScreen();
                break;
            case "zoomIn":
                zoom(1.2);
                break;
            case "zoomOut":
                zoom(0.8);
                break;
            default:
                return false;
        }
    }
    updatePresentationHud();
    showPresentationHud();
    return true;
}

function handlePresentationKeydown(event) {
    if (!isPresentationMode && document.querySelector(".modal.active, .drawer.active, dialog[open], .workspace-menu:is(.is-open, :popover-open)")) return;
    const target = event.target;
    const isEditing = target instanceof HTMLElement && (
        target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)
    );
    if (isEditing) return;

    if (event.key === "Escape" && isPresentationMode) {
        event.preventDefault();
        setPresentationMode(false);
        return;
    }

    if (isPresentationMode) {
        const isFocusedHudButton = event.key === " "
            && target instanceof HTMLElement
            && Boolean(target.closest("#presentation-hud button"));
        if (isFocusedHudButton) return;

        const command = PresentationController.getCommandForKey(event.key);
        if (executePresentationCommand(command)) event.preventDefault();
        return;
    }

    if (event.key.toLowerCase() === "p" && !event.ctrlKey && !event.metaKey && !event.altKey) {
        event.preventDefault();
        setPresentationMode(!isPresentationMode);
    }
}

function goToPresentationSlide(index) {
    if (!presentationSession) return false;
    const slides = getPresentationSlides();
    const previousIndex = presentationSession.index;
    const currentScope = presentationSession.slides[previousIndex]?.scopeId;
    presentationSession.slides = slides;
    const fallbackIndex = PresentationController.findSlideIndex(slides, currentScope);
    const scopeStillExists = slides.some(slide => slide.scopeId === currentScope);
    const rebasedIndex = scopeStillExists
        ? fallbackIndex
        : Math.max(0, Math.min(slides.length - 1, previousIndex));
    const requestedOffset = Number.isInteger(index) ? index - previousIndex : 0;
    const targetIndex = ["home", "end"].includes(presentationNavigationCommand)
        ? PresentationController.getTargetIndex(slides, rebasedIndex, presentationNavigationCommand)
        : Math.max(0, Math.min(slides.length - 1, rebasedIndex + requestedOffset));
    presentationNavigationCommand = null;
    presentationSession.index = targetIndex;
    const slide = slides[targetIndex];
    if (targetIndex === rebasedIndex && slide?.scopeId === currentScope) {
        updatePresentationHud();
        return false;
    }
    setSelectedDepartment(slide.scopeId);
    renderAll();
    updatePresentationHud();
    const canvas = document.getElementById("chart-canvas");
    canvas?.classList.add("presentation-slide-changing");
    schedulePresentationFit();
    window.setTimeout(() => canvas?.classList.remove("presentation-slide-changing"), 220);
    return true;
}

function setPresentationMode(enabled, { syncFullscreen = true } = {}) {
    const wasPresentationMode = isPresentationMode;
    const shouldEnable = Boolean(enabled);

    if (shouldEnable && !wasPresentationMode) {
        overviewUI.exitFull();
        const slides = typeof getPresentationSlides === "function" ? getPresentationSlides() : [];
        const snapshot = typeof capturePresentationSnapshot === "function" ? capturePresentationSnapshot() : null;
        const chartCanvas = document.getElementById("chart-canvas");
        presentationSession = {
            snapshot,
            chartCanvas,
            chartWasInert: chartCanvas?.inert,
            opener: document.activeElement,
            slides,
            index: typeof PresentationController !== "undefined"
                ? PresentationController.findSlideIndex(slides, selectedDept)
                : 0
        };
        isPresentationMode = true;
        overviewUI.render();
        // The pointer shield cannot prevent keyboard focus reaching chart controls.
        if (chartCanvas) chartCanvas.inert = true;
        clearConnectionRouteEditing({ redraw: false });
        updatePresentationControl();
        if (typeof updatePresentationHud === "function") updatePresentationHud();
        if (typeof showPresentationHud === "function") showPresentationHud();
        drawConnections();

        if (syncFullscreen && !document.fullscreenElement && document.documentElement.requestFullscreen) {
            document.documentElement.requestFullscreen().then(() => {
                if (!isPresentationMode && document.fullscreenElement) {
                    return document.exitFullscreen?.();
                }
            }).catch(() => {
                // CSS presentation mode remains available when browser fullscreen is blocked.
            });
        }

        if (typeof schedulePresentationFit === "function") {
            schedulePresentationFit();
        } else if (typeof requestAnimationFrame === "function") {
            requestAnimationFrame(() => requestAnimationFrame(fitToScreen));
        } else {
            setTimeout(fitToScreen, 220);
        }
        return;
    }

    if (!shouldEnable && wasPresentationMode) {
        const { snapshot, chartCanvas, chartWasInert, opener } = presentationSession || {};
        if (typeof presentationFitToken === "number") presentationFitToken += 1;
        const presentationPointerId = presentationPan?.pointerId;
        const presentationShield = document.getElementById?.("presentation-interaction-shield");
        presentationSession = null;
        presentationPan = null;
        document.body?.classList.remove("presentation-panning");
        if (presentationPointerId !== undefined && presentationShield?.hasPointerCapture?.(presentationPointerId)) {
            presentationShield.releasePointerCapture(presentationPointerId);
        }
        window.clearTimeout(presentationHideTimer);
        document.getElementById("presentation-hud")?.classList.remove("is-visible");
        isPresentationMode = false;
        if (chartCanvas) chartCanvas.inert = chartWasInert;
        updatePresentationControl();
        restorePresentationSnapshot(snapshot);
        const focusTarget = opener?.isConnected ? opener : document.getElementById("btn-presentation");
        focusTarget?.focus?.({ preventScroll: true });

        if (syncFullscreen && document.fullscreenElement && document.exitFullscreen) {
            document.exitFullscreen().catch(() => {});
        }
        return;
    }

    isPresentationMode = shouldEnable;
    updatePresentationControl();
    drawConnections();
}

function isViewerMode() {
    return document.body.classList.contains("role-viewer");
}

function isLayoutEditingBlocked() {
    return !workspaceEditing || isLayoutLocked || isViewerMode();
}

function updateLayoutLockUI() {
    const button = document.getElementById("btn-layout-lock");
    const banner = document.getElementById("canvas-lock-banner");
    const autoLayoutButton = document.getElementById("btn-auto-layout");
    const viewer = isViewerMode();

    if (isLayoutLocked && activeConnectionRouteDrag) {
        clearConnectionRouteEditing({ preserveSelection: true });
    }

    const edit = document.getElementById("workspace-edit");
    document.body.classList.toggle("workspace-view", !workspaceEditing);
    document.getElementById("workspace-view")?.setAttribute("aria-pressed", String(!workspaceEditing));
    edit?.setAttribute("aria-pressed", String(workspaceEditing));
    document.body.classList.toggle("layout-locked", isLayoutLocked);
    if (banner) banner.setAttribute("aria-hidden", String(!isLayoutLocked));

    if (button) {
        const actionLabel = isLayoutLocked ? "Unlock Layout" : "Lock Layout";
        button.disabled = viewer;
        button.classList.toggle("is-locked", isLayoutLocked);
        button.setAttribute("aria-pressed", String(isLayoutLocked));
        button.setAttribute("aria-label", viewer ? (isLayoutLocked ? "Layout locked" : "Layout unlocked") : actionLabel);
        button.title = viewer
            ? `Only editors can ${isLayoutLocked ? "unlock" : "lock"} the shared layout`
            : `${actionLabel} editing`;
        button.innerHTML = `<i data-lucide="${isLayoutLocked ? "lock" : "lock-open"}"></i> ${actionLabel}`;
    }

    if (autoLayoutButton) {
        autoLayoutButton.disabled = isLayoutEditingBlocked();
        autoLayoutButton.title = isLayoutEditingBlocked()
            ? "Unlock the layout to restore saved positions"
            : "Restore Latest Saved Layout";
    }

    if (typeof updateAnnotationToolbarButtons === "function") {
        updateAnnotationToolbarButtons();
    }
    updateOperationRootButtonState();
    updateConnectionRouteToolbar();
    refreshDisplayModeIcons();
}

async function toggleLayoutLock() {
    if (isViewerMode()) {
        showNotification("Only editors can change the shared layout lock.", "error");
        return;
    }
    cancelChartEdit();
    isLayoutLocked = !isLayoutLocked;
    updateLayoutLockUI();
    renderAnnotations();

    const saveRequest = savePreferences();
    const saved = await saveRequest;
    if (saveRequest.isCurrentPreferenceSave?.() === false) return;
    if (!saved) {
        updateLayoutLockUI();
        renderAnnotations();
        showNotification("Could not update the shared layout lock.", "error");
        return;
    }

    renderAll();
    renderPositionsList();
    showNotification(
        isLayoutLocked
            ? "Layout locked. Cards and annotations can no longer be moved."
            : "Layout unlocked. Editing is available again.",
        "success"
    );
}
const PHOTO_MAX_SIZE = 256;
const PHOTO_QUALITY = 0.82;

// Authentication and cookie SSO
const SESSION_API_URL = "/api/session";
const CONFIG_API_URL = "/api/config";
const MICROSOFT_STATE_STORAGE_KEY = "hr_org_microsoft_state";
const EXPECTED_SILENT_ERRORS = new Set([
    "login_required",
    "interaction_required",
    "consent_required"
]);
let authSession = null;
let appStarted = false;
let runtimeConfig = {
    microsoft: {
        enabled: false,
        tenantId: "",
        clientId: ""
    }
};
const MUTATION_STORAGE_KEYS = {
    employees: "hr_employees",
    positions: "hr_positions",
    preferences: "hr_org_preferences",
    annotations: "hr_org_annotations"
};
const confirmedMutationState = new Map();

function cloneMutationState(value) {
    return JSON.parse(JSON.stringify(value));
}

function canEditHr() {
    return authSession?.canEdit === true;
}

function getConnectionRouteCapabilities() {
    return ConnectionRouting.getCapabilities({
        canEdit: workspaceEditing && canEditHr(),
        locked: isLayoutLocked,
        presentation: isPresentationMode
    });
}

function getConnectionRouteStoragePosition(childDisplayId) {
    return positions.find(position => position.id === Number(childDisplayId)) || null;
}

function isSelectedConnection(parentId, childId) {
    return selectedConnection?.parentId === Number(parentId)
        && selectedConnection?.childId === Number(childId);
}

function updateConnectionRouteToolbar() {
    const toolbar = document.getElementById("connection-route-toolbar");
    const capabilities = getConnectionRouteCapabilities();
    const hasSelection = Boolean(selectedConnection);
    toolbar.hidden = !capabilities.selectable || !hasSelection;
    document.getElementById("btn-reset-connection-route").disabled = !hasSelection || !capabilities.resettable;
    document.getElementById("btn-reset-all-connection-routes").disabled = !capabilities.resettable;
}

async function resetSelectedConnectionRoute() {
    if (!requireEditorAction()) return false;
    if (isLayoutEditingBlocked() || isPresentationMode || !getConnectionRouteCapabilities().resettable) return false;
    if (!selectedConnection) return false;

    const scopeKey = ConnectionRouting.getScopeKey(
        selectedDept,
        typeof chartMode === "string" ? chartMode : "current"
    );
    const childId = Number(selectedConnection.childId);
    const candidatePositions = positions.map(position => position.id === childId
        ? {
            ...position,
            connectionRoutes: ConnectionRouting.clearScopedRoute(position.connectionRoutes, scopeKey)
        }
        : position);

    latestPositionsSavePromise = savePositions(candidatePositions);
    const saved = await latestPositionsSavePromise;
    if (!saved) return false;
    requestConnectionDraw();
    updateConnectionRouteToolbar();
    return true;
}

async function resetAllConnectionRoutes() {
    if (!requireEditorAction()) return false;
    if (isLayoutEditingBlocked() || isPresentationMode || !getConnectionRouteCapabilities().resettable) return false;
    if (!window.confirm("Reset all customized connector lines in this view?")) return false;

    const scopeKey = ConnectionRouting.getScopeKey(
        selectedDept,
        typeof chartMode === "string" ? chartMode : "current"
    );
    const candidatePositions = ConnectionRouting.clearScopeFromPositions(positions, scopeKey);
    latestPositionsSavePromise = savePositions(candidatePositions);
    const saved = await latestPositionsSavePromise;
    if (!saved) return false;
    requestConnectionDraw();
    updateConnectionRouteToolbar();
    return true;
}

function requireEditorAction({ notify = true } = {}) {
    if (canEditHr()) return true;
    if (notify) {
        showNotification(
            "Viewer access is read-only. An HR Admin or Portal Admin is required to edit.",
            "error"
        );
    }
    return false;
}

function getCurrentMutationState(collection) {
    if (collection === "employees") return employees;
    if (collection === "positions") return positions;
    if (collection === "annotations") return annotations;
    if (collection === "preferences") {
        return getPreferencesPayload();
    }
    throw new Error(`Unknown mutation collection: ${collection}`);
}

function applyMutationState(collection, value) {
    const restored = cloneMutationState(value);
    if (collection === "employees") employees = restored;
    else if (collection === "positions") positions = restored;
    else if (collection === "annotations") annotations = restored;
    else if (collection === "preferences") {
        applyPreferences(restored);
    } else {
        throw new Error(`Unknown mutation collection: ${collection}`);
    }
}

function writeMutationBackup(collection, state = getCurrentMutationState(collection)) {
    const storageKey = MUTATION_STORAGE_KEYS[collection];
    if (!storageKey) return;
    try {
        localStorage.setItem(
            storageKey,
            JSON.stringify(state)
        );
    } catch (error) {
        console.warn(`Failed to write ${collection} to localStorage:`, error);
    }
}

function renderMutationCollection(collection) {
    if (collection === "annotations") {
        renderAnnotations();
        return;
    }
    renderAll();
    if (collection === "positions") renderPositionsList();
}

function recordConfirmedMutationState(collection, state = getCurrentMutationState(collection)) {
    confirmedMutationState.set(
        collection,
        cloneMutationState(state)
    );
}

function restoreConfirmedMutationState(collection) {
    if (!confirmedMutationState.has(collection)) return false;
    applyMutationState(collection, confirmedMutationState.get(collection));
    writeMutationBackup(collection);
    renderMutationCollection(collection);
    return true;
}

function captureMutationSnapshot() {
    return {
        employees: cloneMutationState(employees),
        positions: cloneMutationState(positions),
        annotations: cloneMutationState(annotations),
        preferences: getPreferencesPayload(),
        selectedDept
    };
}

function restoreMutationSnapshot(snapshot) {
    for (const collection of ["employees", "positions", "annotations", "preferences"]) {
        applyMutationState(collection, snapshot[collection]);
        recordConfirmedMutationState(collection);
        writeMutationBackup(collection);
    }
    setSelectedDepartment(snapshot.selectedDept);
    renderAll();
    renderAnnotations();
}

function confirmMutationState(collection, state = getCurrentMutationState(collection)) {
    recordConfirmedMutationState(collection, state);
    writeMutationBackup(collection, state);
}

function restoreRejectedMutation(collection, response) {
    if (collection === "preferences") {
        return restoreConfirmedMutationState(collection);
    }
    if (response?.status !== 401 && response?.status !== 403) return false;
    return restoreConfirmedMutationState(collection);
}

function applyAuthSession(session) {
    const hadEditAccess = canEditHr();
    authSession = session?.identity
        ? {
            identity: session.identity,
            csrfToken: session.csrfToken || "",
            canEdit: session.identity.canEdit === true
        }
        : null;
    document.body.classList.toggle("role-viewer", !authSession?.canEdit);
    if (!canEditHr()) workspaceEditing = false;
    document.body.classList.toggle("workspace-view", !workspaceEditing);
    if (hadEditAccess && !canEditHr()) {
        clearConnectionRouteEditing();
    }
    updateAuthControls();
    if (appStarted) {
        renderAnnotations();
        if (canEditHr()) setupAnnotationListeners();
        requestConnectionDraw();
        updateConnectionRouteToolbar();
    }
}

function updateAuthControls() {
    const button = document.getElementById("btn-admin-login");
    const isAdmin = authSession?.canEdit === true;
    // The HR personnel link stays read-only. Open a separate PFIG sign-in flow
    // for module admins without reusing the viewer session for writes.
    const editorSignIn = document.getElementById("hr-editor-signin");
    if (editorSignIn) {
        editorSignIn.hidden = !(isHrViewerLaunch() && authSession?.identity.readOnly === true
            && authSession.identity.canStartEditorSignIn === true && !isAdmin);
    }
    if (button) {
        button.hidden = isHrViewerLaunch();
        button.innerHTML = isAdmin
            ? `<i data-lucide="log-out"></i> Sign out Admin`
            : `<i data-lucide="shield-check"></i> Admin Sign in`;
        button.title = isAdmin
            ? "Sign out of the HR Org Chart only"
            : "Sign in with Microsoft as an administrator";
    }
    const importButton = document.getElementById("btn-import-trigger");
    if (importButton) {
        importButton.hidden = !isAdmin;
        importButton.disabled = !isAdmin;
    }
    const syncButton = document.getElementById("btn-sync-microsoft");
    if (syncButton) {
        syncButton.hidden = !isAdmin;
        syncButton.disabled = !isAdmin;
    }
    if (window.lucide) window.lucide.createIcons();
}

function showLoginOverlay(message = "") {
    const overlay = document.getElementById("login-overlay");
    const error = document.getElementById("login-error-msg");
    const errorText = error?.querySelector("span");
    if (error && errorText) {
        errorText.textContent = message || "Microsoft sign-in failed. Please try again.";
        error.style.display = message ? "flex" : "none";
    }
    overlay?.classList.add("active");
    document.getElementById("btn-login-sso")?.focus();
}

function hideLoginOverlay() {
    document.getElementById("login-overlay")?.classList.remove("active");
    const error = document.getElementById("login-error-msg");
    if (error) error.style.display = "none";
}

function isHrViewerLaunch() {
    return new URLSearchParams(window.location?.search).get("view") === "hr";
}

async function authenticatedFetch(input, options = {}) {
    const {
        suppressAuthFeedback = false,
        ...fetchOptions
    } = options;
    const method = String(fetchOptions.method || "GET").toUpperCase();
    const headers = new Headers(fetchOptions.headers || {});
    if (isHrViewerLaunch()) headers.set("X-PFIG-Org-Chart-View", "hr");
    if (
        !["GET", "HEAD", "OPTIONS"].includes(method)
        && authSession?.csrfToken
    ) {
        headers.set("X-CSRF-Token", authSession.csrfToken);
    }

    const response = await fetch(input, {
        ...fetchOptions,
        method,
        headers,
        credentials: "same-origin"
    });
    if (!suppressAuthFeedback && response.status === 401) {
        applyAuthSession(null);
        hideLoginOverlay();
        showNotification(
            "Admin session expired. You are now viewing as Anonymous Viewer.",
            "error"
        );
    } else if (!suppressAuthFeedback && response.status === 403) {
        showNotification(
            "Viewer access is read-only. An HR Admin or Portal Admin is required to edit.",
            "error"
        );
    }
    return response;
}

async function readServerSession() {
    try {
        const response = await authenticatedFetch(SESSION_API_URL, {
            suppressAuthFeedback: true,
            headers: { Accept: "application/json" }
        });
        if (!response.ok) {
            applyAuthSession(null);
            return null;
        }
        const session = await response.json();
        if (isHrViewerLaunch() && (session.identity?.readOnly !== true || session.identity.canEdit !== false)) {
            applyAuthSession(null);
            return null;
        }
        applyAuthSession(session);
        return session;
    } catch (error) {
        console.warn("Unable to read the current HR session:", error);
        applyAuthSession(null);
        return null;
    }
}

async function loadRuntimeConfig() {
    try {
        const response = await authenticatedFetch(CONFIG_API_URL, {
            suppressAuthFeedback: true,
            headers: { Accept: "application/json" }
        });
        if (!response.ok) return;
        const config = await response.json();
        const microsoft = config.microsoft || {
            tenantId: config.tenantId,
            clientId: config.clientId
        };
        const tenantId = microsoft.tenantId || "";
        const clientId = microsoft.clientId || "";
        runtimeConfig = {
            ...config,
            microsoft: {
                ...microsoft,
                enabled: microsoft.enabled !== false && Boolean(tenantId && clientId),
                tenantId,
                clientId
            }
        };
    } catch (error) {
        console.warn("Runtime configuration unavailable; continuing as Viewer.", error);
    }
}

function clearMicrosoftCallbackUrl() {
    const url = new URL(window.location.href);
    url.searchParams.delete("code");
    url.searchParams.delete("state");
    url.searchParams.delete("session_state");
    url.searchParams.delete("error");
    url.searchParams.delete("error_description");
    url.searchParams.delete("pfig_sso");
    window.history.replaceState(
        {},
        document.title,
        `${url.pathname}${url.search}${url.hash}`
    );
}

function beginMicrosoftSignIn() {
    beginMicrosoftSignInAsync().catch(error => {
        console.error("Microsoft sign-in setup failed:", error);
        showLoginOverlay("Microsoft sign-in could not be started. Please try again.");
    });
}

function toBase64Url(bytes) {
    let binary = "";
    bytes.forEach(byte => { binary += String.fromCharCode(byte); });
    return btoa(binary)
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=+$/g, "");
}

function createSecureRandomToken(byteLength = 32) {
    return toBase64Url(
        window.crypto.getRandomValues(new Uint8Array(byteLength))
    );
}

async function createPkceChallenge(codeVerifier) {
    const data = new TextEncoder().encode(codeVerifier);
    const digest = await window.crypto.subtle.digest("SHA-256", data);
    return toBase64Url(new Uint8Array(digest));
}

async function beginMicrosoftSignInAsync({ prompt = "", silent = false } = {}) {
    const microsoft = runtimeConfig.microsoft || {};
    if (!microsoft.enabled || !microsoft.tenantId || !microsoft.clientId) {
        if (!silent) {
            showLoginOverlay("Microsoft sign-in is not configured for this environment.");
        }
        return false;
    }

    const state = window.crypto.randomUUID?.() || createSecureRandomToken();
    const nonce = window.crypto.randomUUID?.() || createSecureRandomToken();
    const codeVerifier = createSecureRandomToken();
    const codeChallenge = await createPkceChallenge(codeVerifier);
    sessionStorage.setItem(
        MICROSOFT_STATE_STORAGE_KEY,
        JSON.stringify({ state, nonce, codeVerifier, silent })
    );

    const redirectUri = `${window.location.origin}${window.location.pathname}`;
    const authorizeUrl = new URL(
        `https://login.microsoftonline.com/${encodeURIComponent(microsoft.tenantId)}/oauth2/v2.0/authorize`
    );
    const authorizeParams = {
        client_id: microsoft.clientId,
        response_type: "code",
        redirect_uri: redirectUri,
        response_mode: "query",
        scope: "openid profile email",
        state,
        nonce,
        code_challenge: codeChallenge,
        code_challenge_method: "S256"
    };
    if (prompt) authorizeParams.prompt = prompt;
    authorizeUrl.search = new URLSearchParams(authorizeParams).toString();
    window.location.assign(authorizeUrl.toString());
    return true;
}

async function processMicrosoftCallback() {
    const params = new URLSearchParams(window.location.search);
    const code = params.get("code") || "";
    const returnedState = params.get("state") || "";
    const authErrorCode = params.get("error") || "";
    const authErrorDescription = params.get("error_description") || "";
    if (!code && !authErrorCode && !authErrorDescription) {
        return { handled: false, session: null };
    }

    let savedState = null;
    try {
        savedState = JSON.parse(
            sessionStorage.getItem(MICROSOFT_STATE_STORAGE_KEY) || "null"
        );
    } catch (storageError) {
        console.warn("Unable to read Microsoft sign-in state:", storageError);
    }
    const silentIntent = savedState?.silent === true
        || params.get("pfig_sso") === "1";
    clearMicrosoftCallbackUrl();

    try {
        if (
            !savedState?.state
            || !returnedState
            || returnedState !== savedState.state
        ) {
            throw new Error(
                "Microsoft sign-in could not be verified. Please try again."
            );
        }
        sessionStorage.removeItem(MICROSOFT_STATE_STORAGE_KEY);
        if (authErrorCode || authErrorDescription) {
            if (
                savedState?.silent
                && EXPECTED_SILENT_ERRORS.has(authErrorCode)
            ) {
                return { handled: true, session: null };
            }
            throw new Error(authErrorDescription || authErrorCode);
        }
        if (
            !code
            || !savedState?.nonce
            || !savedState?.codeVerifier
        ) {
            throw new Error(
                "Microsoft sign-in could not be verified. Please try again."
            );
        }

        const microsoft = runtimeConfig.microsoft || {};
        const redirectUri = `${window.location.origin}${window.location.pathname}`;
        const tokenResponse = await fetch(
            `https://login.microsoftonline.com/${encodeURIComponent(microsoft.tenantId)}/oauth2/v2.0/token`,
            {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: new URLSearchParams({
                    client_id: microsoft.clientId,
                    code,
                    code_verifier: savedState.codeVerifier,
                    redirect_uri: redirectUri,
                    grant_type: "authorization_code",
                    scope: "openid profile email"
                })
            }
        );
        const tokenResult = await tokenResponse.json();
        if (!tokenResponse.ok || !tokenResult.id_token) {
            throw new Error(
                tokenResult.error_description
                || tokenResult.error
                || "Microsoft token exchange failed"
            );
        }

        const response = await authenticatedFetch("/api/login-sso", {
            method: "POST",
            suppressAuthFeedback: true,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                idToken: tokenResult.id_token,
                nonce: savedState.nonce
            })
        });
        const result = await response.json();
        if (!response.ok || !result.ok) {
            throw new Error(result.error || "Microsoft sign-in failed");
        }

        applyAuthSession(result);
        hideLoginOverlay();
        return { handled: true, session: result };
    } catch (errorValue) {
        if (savedState?.silent || silentIntent) {
            console.warn("Silent Microsoft sign-in failed:", errorValue);
            applyAuthSession(null);
            hideLoginOverlay();
            showNotification(
                "Microsoft sign-in could not be completed. Continuing as Anonymous Viewer.",
                "error"
            );
            return { handled: true, session: null };
        }
        applyAuthSession(null);
        showLoginOverlay(errorValue.message || "Microsoft sign-in failed");
        return { handled: true, session: null };
    }
}

async function signOutHrAdmin() {
    if (!authSession?.csrfToken) {
        showNotification(
            "HR sign-out could not be completed because the CSRF token is missing.",
            "error"
        );
        throw new Error("HR sign-out requires a CSRF token");
    }
    const response = await authenticatedFetch("/api/logout", {
        method: "POST",
        suppressAuthFeedback: true
    });
    if (!response.ok) {
        showNotification(
            "HR sign-out could not be completed. Please try again.",
            "error"
        );
        throw new Error(`HR sign-out failed with status ${response.status}`);
    }
    applyAuthSession(null);
    hideLoginOverlay();
    showNotification(
        "Signed out. You are viewing as Anonymous Viewer.",
        "success"
    );
}

function setupAuthListeners() {
    document.getElementById("btn-login-sso")
        ?.addEventListener("click", beginMicrosoftSignIn);
    document.getElementById("btn-continue-viewer")
        ?.addEventListener("click", hideLoginOverlay);
    document.getElementById("btn-admin-login")?.addEventListener("click", () => {
        if (authSession?.canEdit) {
            signOutHrAdmin().catch(error => {
                console.error("HR sign-out failed:", error);
            });
            return;
        }
        beginMicrosoftSignIn();
    });
}

async function startApplication() {
    if (appStarted) return;
    if (isHrViewerLaunch()) {
        const session = await readServerSession();
        if (!session) {
            document.getElementById("app-container").inert = true;
            document.getElementById("hr-viewer-signin").classList.add("active");
            document.getElementById("hr-viewer-retry")?.focus();
            hideLoader();
            return;
        }
        document.getElementById("sync-status").textContent = "อ่านอย่างเดียว";
        appStarted = true;
        await init();
        return;
    }
    await loadRuntimeConfig();
    const callback = await processMicrosoftCallback();
    const serverSession = callback.session || await readServerSession();

    if (
        !callback.handled
        && !serverSession
        && runtimeConfig.microsoft?.enabled
        && new URL(window.location.href).searchParams.get("pfig_sso") === "1"
    ) {
        try {
            const redirected = await beginMicrosoftSignInAsync({
                prompt: "none",
                silent: true
            });
            if (redirected) return;
        } catch (error) {
            console.warn("Silent Microsoft sign-in could not be started:", error);
            applyAuthSession(null);
            hideLoginOverlay();
            showNotification(
                "Microsoft sign-in could not be completed. Continuing as Anonymous Viewer.",
                "error"
            );
        }
    }

    clearMicrosoftCallbackUrl();
    if (!authSession) applyAuthSession(null);
    if (!document.getElementById("login-overlay")?.classList.contains("active")) {
        hideLoginOverlay();
    }
    appStarted = true;
    await init();
}

// Loader helper functions
function setLoaderProgress(percent, statusText) {
    const progressBar = document.getElementById("loader-progress-bar");
    const loaderPercent = document.getElementById("loader-percent");
    const loaderStatus = document.getElementById("loader-status");
    
    if (progressBar) progressBar.style.width = `${percent}%`;
    if (loaderPercent) loaderPercent.innerText = `${percent}%`;
    if (loaderStatus && statusText) loaderStatus.innerText = statusText;
}

function hideLoader() {
    const loader = document.getElementById("app-loader");
    if (loader) {
        loader.classList.add("fade-out");
        setTimeout(() => {
            loader.style.display = "none";
        }, 600); // matches CSS fade-out transition duration
    }
}

let activeSyncOperations = 0;

function setSyncStatus(status) {
    const container = document.getElementById("sync-status");
    if (!container) return;
    
    let icon = "cloud";
    let text = "Saved to Cloud";
    let iconClass = "success";
    
    if (status === "saving") {
        activeSyncOperations++;
        icon = "refresh-cw";
        text = "Saving...";
        iconClass = "loading";
    } else if (status === "success") {
        activeSyncOperations = Math.max(0, activeSyncOperations - 1);
        if (activeSyncOperations > 0) {
            return;
        }
        icon = "cloud";
        text = "Saved to Cloud";
        iconClass = "success";
    } else if (status === "error") {
        activeSyncOperations = Math.max(0, activeSyncOperations - 1);
        icon = "cloud-off";
        text = "Sync Error";
        iconClass = "error";
    }
    
    container.innerHTML = `
        <i data-lucide="${icon}" class="sync-icon ${iconClass}"></i>
        <span class="sync-text">${text}</span>
    `;
    if (window.lucide) {
        window.lucide.createIcons();
    }
}

// Load data initially
async function init() {
    setLoaderProgress(15, "กำลังจัดเตรียมสภาพแวดล้อม...");
    
    setLoaderProgress(40, "กำลังดึงข้อมูลบุคลากรจากฐานข้อมูล...");
    await Promise.all([
        loadData(),
        loadPositions({ deferEmployeeReconciliation: true })
    ]);
    await reconcilePositionsWithEmployees();
    
    setLoaderProgress(70, "กำลังดาวน์โหลดค่ากำหนดการแสดงผล...");
    await Promise.all([
        loadPreferences(),
        loadAnnotations()
    ]);
    
    setLoaderProgress(90, "กำลังเรนเดอร์แผนผังโครงสร้างองค์กร...");
    setupEventListeners();
    renderAll();
    
    setLoaderProgress(100, "เสร็จสิ้น!");
    
    hideLoader();
    requestAnimationFrame(() => {
        fitToScreen();
    });
}

function compressBase64Image(base64Str) {
    return new Promise((resolve) => {
        if (!base64Str || !base64Str.startsWith("data:image/") || base64Str.length < 50000) {
            resolve(base64Str);
            return;
        }
        const img = new Image();
        img.onload = () => {
            try {
                const scale = Math.min(1, PHOTO_MAX_SIZE / Math.max(img.width, img.height));
                const width = Math.max(1, Math.round(img.width * scale));
                const height = Math.max(1, Math.round(img.height * scale));
                const canvas = document.createElement("canvas");
                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext("2d");
                ctx.drawImage(img, 0, 0, width, height);
                resolve(canvas.toDataURL("image/jpeg", PHOTO_QUALITY));
            } catch (err) {
                console.warn("Failed to compress image on canvas, using original", err);
                resolve(base64Str);
            }
        };
        img.onerror = () => {
            resolve(base64Str);
        };
        img.src = base64Str;
    });
}

function isLegacyPhotoDataUrl(photoUrl) {
    return typeof photoUrl === "string" && /^data:image\/[a-z0-9.+-]+;base64,/i.test(photoUrl);
}

async function compressAllEmployeePhotos() {
    const promises = employees.map(async (emp) => {
        if (emp.photoUrl && emp.photoUrl.startsWith("data:image/") && emp.photoUrl.length > 50000) {
            const compressed = await compressBase64Image(emp.photoUrl);
            if (compressed !== emp.photoUrl) {
                emp.photoUrl = compressed;
                return true;
            }
        }
        return false;
    });
    const results = await Promise.all(promises);
    return results.some(r => r === true);
}

// Load data from the server database. LocalStorage is only a fallback for file:// previews.
async function loadData() {
    try {
        const response = await authenticatedFetch(EMPLOYEES_API_URL);
        if (!response.ok) {
            throw new Error(`Server responded with ${response.status}`);
        }

        const savedEmployees = await response.json();
        employees = Array.isArray(savedEmployees) && savedEmployees.length > 0
            ? savedEmployees
            : [...DEFAULT_EMPLOYEES];

        const didNormalizeProfiles = normalizeEmployeeProfiles();

        // Editors can self-heal legacy Base64 profile pictures. The server
        // converts them to Blob URLs before writing, so anonymous viewers do
        // not keep re-downloading the old payload.
        const hasLegacyPhotos = authSession?.canEdit === true
            && employees.some(emp => isLegacyPhotoDataUrl(emp.photoUrl));
        const photoCompressed = authSession?.canEdit === true
            ? await compressAllEmployeePhotos()
            : false;
        recordConfirmedMutationState("employees");

        if (authSession?.canEdit === true && (
            !Array.isArray(savedEmployees)
            || savedEmployees.length === 0
            || didNormalizeProfiles
            || photoCompressed
            || hasLegacyPhotos
        )) {
            await saveData();
        }
        return;
    } catch (error) {
        console.warn("Database API unavailable; falling back to localStorage.", error);
    }

    const saved = localStorage.getItem("hr_employees");
    if (saved) {
        try {
            employees = JSON.parse(saved);
            normalizeEmployeeProfiles();
            recordConfirmedMutationState("employees");
            return;
        } catch (error) {
            console.warn("Failed to parse localStorage backup.", error);
        }
    }

    employees = [...DEFAULT_EMPLOYEES];
    normalizeEmployeeProfiles();
    saveLocalBackup();
    recordConfirmedMutationState("employees");
}

// Save to server database, with a local browser backup as a fallback copy.
async function saveData() {
    if (!requireEditorAction({ notify: false })) {
        restoreConfirmedMutationState("employees");
        return false;
    }
    setSyncStatus("saving");
    saveLocalBackup();
    let response = null;

    try {
        response = await authenticatedFetch(EMPLOYEES_API_URL, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(employees)
        });

        if (!response.ok) {
            throw new Error(`Server responded with ${response.status}`);
        }
        confirmMutationState("employees");
        setSyncStatus("success");
        return true;
    } catch (error) {
        const restored = restoreRejectedMutation("employees", response);
        console.error("Failed to save data to database.", error);
        setSyncStatus("error");
        if (!restored) {
            showNotification("Database save failed. A browser backup was kept.", "error");
        }
        return false;
    }
}

function saveLocalBackup() {
    try {
        localStorage.setItem("hr_employees", JSON.stringify(employees));
    } catch (error) {
        console.warn("Failed to write to localStorage (quota exceeded or private mode):", error);
    }
}

function toNullableInteger(value) {
    if (value === undefined || value === null || value === "") return null;
    const parsed = parseInt(value, 10);
    return Number.isInteger(parsed) ? parsed : null;
}

function normalizeManualLayouts(value) {
    if (!value || typeof value !== "object" || Array.isArray(value)) return {};

    return Object.entries(value).reduce((layouts, [viewKey, coordinates]) => {
        const x = toNullableInteger(coordinates?.x);
        const y = toNullableInteger(coordinates?.y);
        if (x !== null && y !== null) {
            layouts[viewKey] = { x, y };
        }
        return layouts;
    }, {});
}

function normalizePosition(position, fallbackId) {
    const id = toNullableInteger(position?.id) || fallbackId;
    const title = (position?.title || position?.role || "Open Position").trim();
    const department = (position?.department || "Unassigned").trim();

    let layoutStyle = "horizontal";
    let isManual = false;
    let manualLayouts = normalizeManualLayouts(position?.manualLayouts);
    let connectionRoutes = ConnectionRouting.normalizeRoutes(position?.connectionRoutes);
    let notesText = (position?.notes || "").trim();
    let status = PositionLifecycle.normalizeStatus(position?.status);
    let effectiveDate = PositionLifecycle.normalizeDate(position?.effectiveDate);
    let statusReason = String(position?.statusReason || "").trim();
    let overviewGroupId = String(position?.overviewGroupId || "").trim();
    let overviewGroupTitle = String(position?.overviewGroupTitle || "").trim();
    let overviewPrimaryPositionId = toNullableInteger(position?.overviewPrimaryPositionId);

    // Check if notes contains layout style JSON
    if (notesText.startsWith("{") && notesText.endsWith("}")) {
        try {
            const parsed = JSON.parse(notesText);
            layoutStyle = parsed.layoutStyle || "horizontal";
            isManual = !!parsed.isManual;
            manualLayouts = {
                ...manualLayouts,
                ...normalizeManualLayouts(parsed.manualLayouts)
            };
            connectionRoutes = ConnectionRouting.normalizeRoutes(parsed.connectionRoutes ?? connectionRoutes);
            status = PositionLifecycle.normalizeStatus(parsed.status ?? status);
            effectiveDate = PositionLifecycle.normalizeDate(parsed.effectiveDate ?? effectiveDate);
            statusReason = String(parsed.statusReason ?? statusReason).trim();
            overviewGroupId = String(parsed.overviewGroupId ?? overviewGroupId).trim();
            overviewGroupTitle = String(parsed.overviewGroupTitle ?? overviewGroupTitle).trim();
            overviewPrimaryPositionId = toNullableInteger(parsed.overviewPrimaryPositionId ?? overviewPrimaryPositionId);
            notesText = parsed.text || "";
        } catch (e) {
            // Not valid JSON, keep as is
        }
    }

    return {
        id,
        title,
        department,
        managerId: toNullableInteger(position?.managerId ?? position?.manager_id),
        employeeId: toNullableInteger(position?.employeeId ?? position?.employee_id),
        x: toNullableInteger(position?.x),
        y: toNullableInteger(position?.y),
        layoutStyle,
        isManual: isManual || (position?.isManual === true),
        manualLayouts,
        connectionRoutes,
        status,
        effectiveDate,
        statusReason,
        overviewGroupId: overviewGroupId || undefined,
        overviewGroupTitle: overviewGroupTitle || undefined,
        overviewPrimaryPositionId: overviewPrimaryPositionId ?? undefined,
        notes: notesText
    };
}

function normalizePositionsList(rawPositions, { validateEmployeeIds = true } = {}) {
    if (!Array.isArray(rawPositions)) return [];

    const normalized = [];
    const usedIds = new Set();
    let nextId = 1;

    rawPositions.forEach(position => {
        while (usedIds.has(nextId)) nextId += 1;
        const candidate = normalizePosition(position, toNullableInteger(position?.id) || nextId);
        if (!Number.isInteger(candidate.id) || usedIds.has(candidate.id)) {
            candidate.id = nextId;
        }
        usedIds.add(candidate.id);
        nextId = Math.max(nextId, candidate.id + 1);
        normalized.push(candidate);
    });

    const validPositionIds = new Set(normalized.map(position => position.id));
    const validEmployeeIds = new Set(employees.map(employee => employee.id));

    normalized.forEach(position => {
        if (position.managerId !== null && !validPositionIds.has(position.managerId)) {
            position.managerId = null;
        }
        if (validateEmployeeIds && position.employeeId !== null && !validEmployeeIds.has(position.employeeId)) {
            position.employeeId = null;
        }
    });

    return normalized;
}

function derivePositionsFromEmployees() {
    const employeeIds = new Set(employees.map(employee => employee.id));

    return employees.map(employee => normalizePosition({
        id: employee.id,
        title: employee.role,
        department: employee.department,
        managerId: employeeIds.has(employee.managerId) ? employee.managerId : null,
        employeeId: employee.id,
        x: employee.x,
        y: employee.y,
        notes: ""
    }, employee.id));
}

function saveLocalPositionsBackup(sourcePositions = positions) {
    try {
        localStorage.setItem("hr_positions", JSON.stringify(sourcePositions));
    } catch (error) {
        console.warn("Failed to write positions to localStorage:", error);
    }
}

async function reconcilePositionsWithEmployees() {
    const reconciliationMode = positionsNeedEmployeeReconciliation;
    if (!reconciliationMode) return;

    const beforeNormalization = JSON.stringify(positions);
    positions = normalizePositionsList(positions);
    let positionsChanged = beforeNormalization !== JSON.stringify(positions);

    if (positions.length === 0) {
        positions = derivePositionsFromEmployees();
        positionsChanged = true;
    } else {
        const assignedEmployeeIds = new Set(positions.map(position => position.employeeId).filter(id => id !== null));

        employees.forEach(employee => {
            if (assignedEmployeeIds.has(employee.id)) return;

            const matchedVacant = positions.find(position =>
                position.employeeId === null &&
                PositionLifecycle.normalizeStatus(position.status) === "active" &&
                position.title.toLowerCase().trim() === employee.role.toLowerCase().trim() &&
                position.department.toLowerCase().trim() === employee.department.toLowerCase().trim()
            );

            if (matchedVacant) {
                matchedVacant.employeeId = employee.id;
                assignedEmployeeIds.add(employee.id);
                positionsChanged = true;
                return;
            }

            const positionAutoPos = getAutoPositionForPosition(null);
            positions.push({
                id: getNextPositionId(),
                title: employee.role,
                department: employee.department,
                managerId: null,
                employeeId: employee.id,
                x: positionAutoPos.x,
                y: positionAutoPos.y,
                status: "active",
                effectiveDate: "",
                statusReason: "",
                notes: ""
            });
            assignedEmployeeIds.add(employee.id);
            positionsChanged = true;
        });
    }

    positionsNeedEmployeeReconciliation = false;
    if (!positionsChanged && !reconciliationMode.endsWith("-save")) return;

    if (PositionPersistence.shouldPersistAutomaticRepair(
        reconciliationMode,
        authSession?.canEdit === true
    )) {
        await savePositions();
    } else {
        saveLocalPositionsBackup();
    }
}

async function loadPositions() {
    const { deferEmployeeReconciliation = false } = arguments[0] || {};

    try {
        const response = await authenticatedFetch(POSITIONS_API_URL);
        if (!response.ok) {
            throw new Error(`Server responded with ${response.status}`);
        }

        const savedPositions = await response.json();
        positions = normalizePositionsList(savedPositions, {
            validateEmployeeIds: !deferEmployeeReconciliation
        });
        const hierarchyRepair = OrgHierarchy.repairPositionHierarchy(positions, { repairCycles: false });
        positions = hierarchyRepair.positions;

        if (deferEmployeeReconciliation) {
            positionsNeedEmployeeReconciliation = hierarchyRepair.changed ? "remote-save" : "remote";
            return;
        }

        if (!Array.isArray(savedPositions) || positions.length === 0) {
            positions = derivePositionsFromEmployees();
            recordConfirmedMutationState("positions");
            await savePositions();
        } else {
            recordConfirmedMutationState("positions");
            // Auto-align employees who don't have positions (e.g. newly synced from Microsoft AD)
            let positionsChanged = hierarchyRepair.changed;
            const assignedEmployeeIds = new Set(positions.map(p => p.employeeId).filter(id => id !== null));
            
            employees.forEach(employee => {
                if (!assignedEmployeeIds.has(employee.id)) {
                    // 1. Try to find a vacant position that matches the employee's role and department
                    const matchedVacant = positions.find(p => 
                        p.employeeId === null && 
                        PositionLifecycle.normalizeStatus(p.status) === "active" &&
                        p.title.toLowerCase().trim() === employee.role.toLowerCase().trim() && 
                        p.department.toLowerCase().trim() === employee.department.toLowerCase().trim()
                    );
                    
                    if (matchedVacant) {
                        matchedVacant.employeeId = employee.id;
                        assignedEmployeeIds.add(employee.id);
                        positionsChanged = true;
                        console.log(`Auto-assigned employee ${employee.name} to matching vacant position ${matchedVacant.title}`);
                    } else {
                        // 2. Create a new position for the employee
                        const positionAutoPos = getAutoPositionForPosition(null);
                        positions.push({
                            id: getNextPositionId(),
                            title: employee.role,
                            department: employee.department,
                            managerId: null,
                            employeeId: employee.id,
                            x: positionAutoPos.x,
                            y: positionAutoPos.y,
                            status: "active",
                            effectiveDate: "",
                            statusReason: "",
                            notes: ""
                        });
                        assignedEmployeeIds.add(employee.id);
                        positionsChanged = true;
                    }
                }
            });

                                // e.g. position→62→75 is valid, don't flatten to position→75
            if (positionsChanged) {
                await savePositions();
            }
        }
        return;
    } catch (error) {
        console.warn("Positions API unavailable; falling back to localStorage.", error);
    }

    const saved = localStorage.getItem("hr_positions");
    if (saved) {
        try {
            positions = normalizePositionsList(JSON.parse(saved), {
                validateEmployeeIds: !deferEmployeeReconciliation
            });
            const localHierarchyRepair = OrgHierarchy.repairPositionHierarchy(positions, { repairCycles: false });
            positions = localHierarchyRepair.positions;
            if (positions.length > 0) {
                if (deferEmployeeReconciliation) {
                    positionsNeedEmployeeReconciliation = localHierarchyRepair.changed ? "local-save" : "local";
                    return;
                }
                if (localHierarchyRepair.changed) saveLocalPositionsBackup();
                recordConfirmedMutationState("positions");
                return;
            }
        } catch (error) {
            console.warn("Failed to parse localStorage positions backup.", error);
        }
    }

    if (deferEmployeeReconciliation) {
        positions = [];
        positionsNeedEmployeeReconciliation = "local";
        return;
    }

    positions = derivePositionsFromEmployees();
    writeMutationBackup("positions");
    recordConfirmedMutationState("positions");
}

let latestPositionsSavePromise = Promise.resolve(true);

async function savePositions() {
    const candidatePositions = cloneMutationState(arguments.length > 0 ? arguments[0] : positions);
    const basePositions = cloneMutationState(positions);
    const sequence = ++positionsSaveSequence;
    const run = () => persistPositions(candidatePositions, basePositions, sequence);
    const queuedSave = positionsSaveQueue.then(run, run);
    positionsSaveQueue = queuedSave.catch(() => false);
    latestPositionsSavePromise = queuedSave;
    return queuedSave;
}

let positionsSaveQueue = Promise.resolve(true);
let positionsSaveSequence = 0;

function canApplyPositionSave(sequence, basePositions) {
    return sequence === positionsSaveSequence
        && JSON.stringify(positions) === JSON.stringify(basePositions);
}

async function persistPositions(candidatePositions, basePositions, sequence) {
    if (!requireEditorAction({ notify: false })) {
        if (canApplyPositionSave(sequence, basePositions)) {
            restoreConfirmedMutationState("positions");
        }
        return false;
    }
    setSyncStatus("saving");
    const normalizedCandidate = normalizePositionsList(candidatePositions);
    const saveHierarchyRepair = OrgHierarchy.repairPositionHierarchy(normalizedCandidate, { repairCycles: false });
    const repairedCandidate = saveHierarchyRepair.positions;
    const payload = repairedCandidate.map(p => ({
        ...p,
        notes: JSON.stringify({
            layoutStyle: p.layoutStyle || "horizontal",
            isManual: !!p.isManual,
            manualLayouts: p.manualLayouts || {},
            connectionRoutes: PositionPersistence.serializeConnectionRoutes(
                p.connectionRoutes,
                ConnectionRouting.normalizeRoutes
            ),
            status: PositionLifecycle.normalizeStatus(p.status),
            effectiveDate: PositionLifecycle.normalizeDate(p.effectiveDate),
            statusReason: p.statusReason || "",
            overviewGroupId: p.overviewGroupId || undefined,
            overviewGroupTitle: p.overviewGroupTitle || undefined,
            overviewPrimaryPositionId: p.overviewPrimaryPositionId ?? undefined,
            text: p.notes || ""
        })
    }));

    let response = null;
    try {
        response = await authenticatedFetch(POSITIONS_API_URL, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            throw new Error(`Server responded with ${response.status}`);
        }
        if (canApplyPositionSave(sequence, basePositions)) {
            positions = repairedCandidate;
        }
        confirmMutationState("positions", repairedCandidate);
        setSyncStatus("success");
        return true;
    } catch (error) {
        if (canApplyPositionSave(sequence, basePositions)) {
            const restored = restoreConfirmedMutationState("positions");
            if (!restored) positions = basePositions;
        }
        console.error("Failed to save positions to database.", error);
        setSyncStatus("error");
        showNotification(
            "Position save failed. The active chart was restored to the last confirmed state.",
            "error"
        );
        return false;
    }
}

function sanitizeCollapsedNodeIds(value) {
    if (!Array.isArray(value)) return [];

    const validIds = new Set((positions.length > 0 ? positions : employees).map(item => item.id));
    return [...new Set(value.map(id => parseInt(id, 10)))]
        .filter(id => Number.isInteger(id) && validIds.has(id));
}

function applyPreferences(preferences) {
    additionalPreferences = getAdditionalPreferences(preferences);
    collapsedNodes = new Set(sanitizeCollapsedNodeIds(preferences?.collapsedNodeIds));
    operationCollapsedNodesByScope = new Map(OPERATION_COLLAPSE_SCOPE_KEYS.map(scope => [
        scope,
        new Set(sanitizeCollapsedNodeIds(preferences?.collapsedNodeIdsByScope?.[scope]))
    ]));
    isLayoutLocked = preferences?.layoutLocked === true;
    operationRootPositionId = sanitizeOperationRootPositionId(preferences?.operationRootPositionId);
    updateLayoutLockUI();
}

function getPreferencesPayload() {
    return {
        ...additionalPreferences,
        collapsedNodeIds: [...collapsedNodes]
            .filter(id => Number.isInteger(id))
            .sort((a, b) => a - b),
        collapsedNodeIdsByScope: getOperationCollapsedNodeIdsByScope(),
        layoutLocked: isLayoutLocked,
        operationRootPositionId
    };
}

async function loadPreferences() {
    try {
        const response = await authenticatedFetch(PREFERENCES_API_URL);
        if (!response.ok) {
            throw new Error(`Server responded with ${response.status}`);
        }

        applyPreferences(await response.json());
        recordConfirmedMutationState("preferences");
        return;
    } catch (error) {
        console.warn("Preferences API unavailable; falling back to localStorage.", error);
    }

    const saved = localStorage.getItem("hr_org_preferences");
    if (saved) {
        try {
            applyPreferences(JSON.parse(saved));
            recordConfirmedMutationState("preferences");
            return;
        } catch (error) {
            console.warn("Failed to parse localStorage preferences backup.", error);
        }
    }

    applyPreferences({});
    recordConfirmedMutationState("preferences");
}

let preferencesSaveQueue = Promise.resolve(true);
let preferencesSaveSequence = 0;

function preferencesEqual(left, right) {
    return JSON.stringify(left) === JSON.stringify(right);
}

function canApplyPreferenceSave(sequence, candidatePreferences) {
    return sequence === preferencesSaveSequence
        && preferencesEqual(getPreferencesPayload(), candidatePreferences);
}

async function persistPreferences(candidatePreferences, sequence) {
    if (!requireEditorAction({ notify: false })) {
        if (canApplyPreferenceSave(sequence, candidatePreferences)) {
            restoreConfirmedMutationState("preferences");
        }
        return false;
    }
    setSyncStatus("saving");

    let response = null;
    try {
        response = await authenticatedFetch(PREFERENCES_API_URL, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(candidatePreferences)
        });

        if (!response.ok) {
            throw new Error(`Server responded with ${response.status}`);
        }
        confirmMutationState("preferences", candidatePreferences);
        if (canApplyPreferenceSave(sequence, candidatePreferences)) {
            setSyncStatus("success");
        }
        return true;
    } catch (error) {
        const isCurrent = canApplyPreferenceSave(sequence, candidatePreferences);
        if (isCurrent) restoreConfirmedMutationState("preferences");
        console.error("Failed to save shared view preferences.", error);
        if (isCurrent) setSyncStatus("error");
        return false;
    }
}

function queuePreferencesSave() {
    const candidatePreferences = cloneMutationState(getPreferencesPayload());
    const sequence = ++preferencesSaveSequence;
    const run = () => persistPreferences(candidatePreferences, sequence);
    const promise = preferencesSaveQueue.then(run, run);
    preferencesSaveQueue = promise.catch(() => false);
    return { sequence, candidatePreferences, promise };
}

function savePreferences() {
    const request = queuePreferencesSave();
    request.promise.isCurrentPreferenceSave = () => request.sequence === preferencesSaveSequence;
    return request.promise;
}

function normalizePersonKey(name) {
    return (name || "")
        .trim()
        .toLowerCase()
        .replace(/\s+/g, " ");
}

function createPersonId(name, fallbackId) {
    const slug = normalizePersonKey(name)
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 40) || "employee";
    return `person-${slug}-${fallbackId}`;
}

function normalizeEmployeeProfiles() {
    let changed = false;
    const managerRepair = OrgHierarchy.repairEmployeeManagers(employees);
    if (managerRepair.changed) {
        employees = managerRepair.employees;
        changed = true;
    }
    const personIdByName = new Map();

    employees.forEach(emp => {
        const key = normalizePersonKey(emp.name);
        if (!emp.personId) {
            if (!personIdByName.has(key)) {
                personIdByName.set(key, createPersonId(emp.name, emp.id));
            }
            emp.personId = personIdByName.get(key);
            changed = true;
        } else if (key && !personIdByName.has(key)) {
            personIdByName.set(key, emp.personId);
        }
    });

    const profileByPersonId = new Map();
    employees.forEach(emp => {
        const current = profileByPersonId.get(emp.personId);
        if (!current || profileCompletenessScore(emp) > profileCompletenessScore(current)) {
            profileByPersonId.set(emp.personId, emp);
        }
    });

    employees.forEach(emp => {
        const profile = profileByPersonId.get(emp.personId);
        if (!profile) return;
        ["name", "email", "phone", "bio", "photoUrl"].forEach(field => {
            const nextValue = profile[field] || "";
            if ((emp[field] || "") !== nextValue) {
                emp[field] = nextValue;
                changed = true;
            }
        });
    });

    return changed;
}

function profileCompletenessScore(emp) {
    return ["photoUrl", "email", "phone", "bio", "name"]
        .reduce((score, field) => score + ((emp[field] || "").trim ? (emp[field] || "").trim().length > 0 : Boolean(emp[field])), 0);
}

function samePerson(a, b) {
    if (!a || !b) return false;
    if (a.personId && b.personId) return a.personId === b.personId;
    return normalizePersonKey(a.name) === normalizePersonKey(b.name);
}

function getPersonProfile(personId) {
    return employees.find(emp => emp.personId === personId) || null;
}

function getUniquePersonProfiles() {
    const profiles = new Map();
    employees.forEach(emp => {
        if (!profiles.has(emp.personId)) {
            profiles.set(emp.personId, emp);
            return;
        }
        if (profileCompletenessScore(emp) > profileCompletenessScore(profiles.get(emp.personId))) {
            profiles.set(emp.personId, emp);
        }
    });

    return [...profiles.values()].sort((a, b) => a.name.localeCompare(b.name));
}

function getPersonPositionCount(personId) {
    return employees.filter(emp => emp.personId === personId).length;
}

function getPersonOptionLabel(profile) {
    const count = getPersonPositionCount(profile.personId);
    const suffix = count > 1 ? `${count} positions` : `${count} position`;
    return `${profile.name} (${suffix})`;
}

function findPersonProfileFromInput(value) {
    const trimmed = value.trim();
    if (!trimmed) return null;
    return getUniquePersonProfiles().find(profile =>
        getPersonOptionLabel(profile) === trimmed ||
        profile.name === trimmed ||
        profile.personId === trimmed
    ) || null;
}

function syncPersonProfile(personId, profileFields) {
    employees.forEach(emp => {
        if (emp.personId !== personId) return;
        emp.name = profileFields.name;
        emp.email = profileFields.email;
        emp.phone = profileFields.phone;
        emp.bio = profileFields.bio;
        emp.photoUrl = profileFields.photoUrl;
    });
}

function getAvatarHTML(emp, className = "avatar", extraStyle = "") {
    if (emp?.photoUrl) {
        const color = emp.avatarColor || getDeptColor(emp.department);
        return `
            <div class="${className} avatar-photo" style="background-color: ${color}; ${extraStyle}">
                <span class="avatar-fallback" aria-hidden="true">${getInitials(emp.name || "")}</span>
                <img src="${escapeHTML(emp.photoUrl)}" alt="${escapeHTML(emp.name || "Employee")}" onerror="this.remove()">
            </div>
        `;
    }

    const color = emp?.avatarColor || getDeptColor(emp?.department);
    return `<div class="${className}" style="background-color: ${color}; ${extraStyle}">${getInitials(emp?.name || "")}</div>`;
}

function setPhotoPreview(photoUrl, name = "") {
    const preview = document.getElementById("form-photo-preview");
    if (!preview) return;

    if (photoUrl) {
        preview.innerHTML = `<img src="${escapeHTML(photoUrl)}" alt="${escapeHTML(name || "Employee photo")}">`;
        preview.classList.add("has-photo");
    } else {
        preview.innerHTML = `<i data-lucide="camera"></i>`;
        preview.classList.remove("has-photo");
        refreshDisplayModeIcons();
    }
}

function resizeImageFile(file) {
    return new Promise((resolve, reject) => {
        if (!file.type.startsWith("image/")) {
            reject(new Error("Please choose an image file."));
            return;
        }

        const reader = new FileReader();
        reader.onload = () => {
            const image = new Image();
            image.onload = () => {
                const scale = Math.min(1, PHOTO_MAX_SIZE / Math.max(image.width, image.height));
                const width = Math.max(1, Math.round(image.width * scale));
                const height = Math.max(1, Math.round(image.height * scale));
                const canvasEl = document.createElement("canvas");
                canvasEl.width = width;
                canvasEl.height = height;
                const ctx = canvasEl.getContext("2d");
                ctx.drawImage(image, 0, 0, width, height);
                resolve(canvasEl.toDataURL("image/jpeg", PHOTO_QUALITY));
            };
            image.onerror = () => reject(new Error("Could not read the selected image."));
            image.src = reader.result;
        };
        reader.onerror = () => reject(new Error("Could not read the selected image."));
        reader.readAsDataURL(file);
    });
}

async function handleImportFileChange(e) {
    const fileInput = e.target;
    if (!requireEditorAction()) {
        fileInput.value = "";
        return;
    }
    const file = fileInput.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
        try {
            const parsed = JSON.parse(event.target.result);
            const snapshot = captureMutationSnapshot();
            let shouldSaveAnnotations = false;
            let unifiedImport = false;

            if (
                parsed
                && parsed.version
                && Array.isArray(parsed.employees)
                && Array.isArray(parsed.positions)
            ) {
                if (!confirm(`Are you sure you want to import this unified backup? It will restore all ${parsed.employees.length} employees, ${parsed.positions.length} positions, annotations, and layouts.`)) {
                    return;
                }
                employees = parsed.employees;
                positions = parsed.positions;
                annotations = parsed.annotations || [];
                applyPreferences(parsed.preferences || {});
                setSelectedDepartment("All");
                await compressAllEmployeePhotos();
                shouldSaveAnnotations = true;
                unifiedImport = true;
            } else if (
                Array.isArray(parsed)
                && parsed.length > 0
                && parsed[0].name
                && parsed[0].department
            ) {
                if (!confirm(`Are you sure you want to import this backup? It will overwrite your current chart with ${parsed.length} employees.`)) {
                    return;
                }
                employees = parsed;
                normalizeEmployeeProfiles();
                positions = derivePositionsFromEmployees();
                applyPreferences({});
                setSelectedDepartment("All");
                await compressAllEmployeePhotos();
            } else {
                showNotification("Invalid backup file format", "error");
                return;
            }

            const writeResults = await Promise.all([
                saveData(),
                savePositions(),
                shouldSaveAnnotations ? saveAnnotations() : Promise.resolve(true),
                savePreferences()
            ]);
            if (!writeResults.every(Boolean)) {
                restoreMutationSnapshot(snapshot);
                showNotification(
                    "Backup import could not be saved. The previous chart was restored.",
                    "error"
                );
                return;
            }

            renderAll();
            renderAnnotations();
            fitToScreen();
            const successMessage = unifiedImport
                ? "Unified backup imported successfully!"
                : "Legacy backup imported successfully!";
            showNotification(successMessage, "success");
        } catch (err) {
            console.error(err);
            showNotification("Failed to import JSON backup file", "error");
        } finally {
            fileInput.value = "";
        }
    };
    reader.readAsText(file);
}

// A drag may produce a compatibility click or none at all. Reset on the next press.
let suppressChartClick = false;

function cancelChartEdit() {
    if (activeDragCard) handleCardDragEnd({ type: "pointercancel", pointerId: dragPointerId });
    if (activeAnnotationGesture) finishAnnotationGesture({ type: "pointercancel", pointerId: activeAnnotationGesture.pointerId });
    if (activeConnectionRouteDrag) handleConnectionRoutePointerCancel(activeConnectionRouteDrag);
}

function setupChartGestures() {
    let spaceHeld = false;
    let pan = null;
    const touches = new Map();
    let pinch = null;
    document.addEventListener("keydown", event => {
        if (isPresentationMode || event.ctrlKey || event.metaKey || event.altKey ||
            event.target.closest("input, textarea, select, [contenteditable=true]") ||
            document.querySelector(".modal.active, .drawer.active, dialog[open], .workspace-menu:is(.is-open, :popover-open)")) return;
        if (event.code === "Space" && (!event.target.closest("button") || !event.target.matches(":focus-visible"))) {
            event.preventDefault();
            spaceHeld = true;
        }
        if (event.repeat) return;
        if (event.key.toLowerCase() === "f") fitToScreen();
        if (event.key === "0") overviewUI.goHome();
        if (event.key === "Escape") {
            resetGestures();
            overviewUI.exitFull();
            selectAnnotation(null);
            clearConnectionRouteEditing();
        }
    });
    window.addEventListener("keyup", e => { if (e.code === "Space") spaceHeld = false; });
    function endPan() {
        pan = null;
        viewport.style.cursor = "";
    }
    function resetGestures() {
        spaceHeld = false;
        touches.clear();
        pinch = null;
        endPan();
        cancelChartEdit();
    }
    window.addEventListener("blur", resetGestures);
    window.addEventListener("pagehide", resetGestures);
    document.addEventListener("visibilitychange", () => { if (document.hidden) resetGestures(); });
    window.addEventListener("resize", resetGestures);

    function measurePair() {
        const [a, b] = touches.values();
        const rect = viewport.getBoundingClientRect();
        return {
            x: (a.x + b.x) / 2 - rect.left,
            y: (a.y + b.y) / 2 - rect.top,
            distance: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y))
        };
    }

    viewport.addEventListener("pointerdown", e => {
        if (isPresentationMode || e.button !== 0) return;
        if (!touches.size && e.isPrimary) suppressChartClick = false;
        const control = e.target.closest("button,input,select,textarea,a,[contenteditable=true],#overview-nav,.annotation-toolbar,.connection-route-toolbar,.drawer,.modal");
        if (control && !(e.pointerType === "touch" && touches.size)) return;
        if (e.pointerType === "touch") {
            if (e.isPrimary && touches.size) resetGestures();
            touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
            if (touches.size > 1) {
                e.stopPropagation();
                suppressChartClick = true;
                endPan();
                cancelChartEdit();
                if (touches.size === 2) {
                    const pair = measurePair();
                    pinch = {
                        distance: pair.distance, scale: currentScale,
                        x: (pair.x - panX) / currentScale, y: (pair.y - panY) / currentScale
                    };
                    for (const id of touches.keys()) {
                        try { viewport.setPointerCapture(id); } catch {}
                    }
                } else pinch = null;
                return;
            }
        }
        if (!e.isPrimary || pan || activeDragCard || activeAnnotationGesture || activeConnectionRouteDrag) {
            e.stopPropagation();
            return;
        }
        if (!spaceHeld && !isLayoutEditingBlocked() &&
            e.target.closest(".node-card,.annotation-card,.annotation-text-wrapper,.connection-hit-path,.connection-route-handle")) return;
        e.stopPropagation();
        if (e.pointerType === "mouse") e.preventDefault();
        if (document.activeElement?.matches("button,input,textarea,[contenteditable=true]")) document.activeElement.blur();
        pan = { id: e.pointerId, x: e.clientX, y: e.clientY, left: panX, top: panY };
        if (selectedConnection) clearConnectionRouteEditing();
    }, true);
    window.addEventListener("pointermove", e => {
        if (isPresentationMode) return;
        if (touches.has(e.pointerId)) {
            touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
            if (pinch) {
                const pair = measurePair();
                const scale = Math.max(Math.min(0.03, pinch.scale), Math.min(3, pinch.scale * pair.distance / pinch.distance));
                setCanvasZoom(scale, pair.x - pinch.x * scale, pair.y - pinch.y * scale);
                return;
            }
        }
        if (pan?.id !== e.pointerId) return;
        const dx = e.clientX - pan.x, dy = e.clientY - pan.y;
        if (!pan.moved) {
            if (Math.hypot(dx, dy) < 5) return;
            try { viewport.setPointerCapture(e.pointerId); } catch {}
            pan.moved = true;
            suppressChartClick = true;
            viewport.style.cursor = "grabbing";
        }
        panX = pan.left + dx;
        panY = pan.top + dy;
        updateCanvasTransform();
    });
    function finishPointer(e) {
        if (touches.delete(e.pointerId)) pinch = null;
        if (pan?.id === e.pointerId) endPan();
    }
    window.addEventListener("pointerup", finishPointer);
    window.addEventListener("pointercancel", finishPointer);
    viewport.addEventListener("lostpointercapture", e => {
        // A child loses implicit capture when the viewport takes over.
        if (e.target === viewport) finishPointer(e);
    });
    viewport.addEventListener("click", e => {
        if (!isPresentationMode && suppressChartClick && e.detail) {
            e.stopPropagation();
            e.preventDefault();
        }
    }, true);

    viewport.addEventListener("dragstart", e => {
        if (e.target.closest(".node-card")) e.preventDefault();
    });
}

function setupWorkspaceMenus() {
    document.querySelectorAll(".workspace-menu").forEach(menu => {
        const trigger = document.querySelector(`[popovertarget="${menu.id}"]`);
        // Safari versions without the Popover API otherwise render both menus inline.
        const native = typeof menu.hidePopover === "function";
        function toggleFallback(open) {
            menu.classList.toggle("is-open", open);
            trigger.setAttribute("aria-expanded", String(open));
        }
        if (!native) {
            menu.removeAttribute("popover");
            trigger.setAttribute("aria-controls", menu.id);
            toggleFallback(false);
            trigger.addEventListener("click", () => toggleFallback(!menu.classList.contains("is-open")));
            document.addEventListener("click", e => {
                if (!trigger.contains(e.target) && !menu.contains(e.target)) toggleFallback(false);
            });
            document.addEventListener("keydown", e => {
                if (e.key === "Escape" && menu.classList.contains("is-open")) {
                    toggleFallback(false);
                    trigger.focus();
                }
            });
        }
        menu.addEventListener("click", e => {
            if (!e.target.closest("button")) return;
            if (native) menu.hidePopover();
            else toggleFallback(false);
        }, true);
    });
}

function setupDialogViewport() {
    // iPadOS can pan the visual viewport when the keyboard opens without resizing the layout.
    const visual = window.visualViewport;
    if (visual && window.matchMedia("(any-pointer: coarse)").matches) {
        const updateDialogBounds = () => {
            const style = document.documentElement.style;
            if (Math.abs(visual.scale - 1) > 0.01) {
                style.removeProperty("--dialog-height");
                style.removeProperty("--dialog-top");
                return;
            }
            style.setProperty("--dialog-height", `${visual.height}px`);
            style.setProperty("--dialog-top", `${visual.offsetTop}px`);
        };
        visual.addEventListener("resize", updateDialogBounds);
        visual.addEventListener("scroll", updateDialogBounds);
        updateDialogBounds();
    }
}

function setupEventListeners() {
    setupWorkspaceMenus();
    setupDialogViewport();
    document.querySelectorAll(".annotation-toolbar button[title]").forEach(button => {
        button.setAttribute("aria-label", button.title);
    });

    function setWorkspaceEditing(enabled) {
        if (!canEditHr() || isPresentationMode || enabled === workspaceEditing) return;
        cancelChartEdit();
        workspaceEditing = enabled;
        clearConnectionRouteEditing();
        selectAnnotation(null);
        renderAll();
    }
    document.getElementById("workspace-edit").onclick = () => setWorkspaceEditing(true);
    document.getElementById("workspace-view").onclick = () => setWorkspaceEditing(false);
    document.getElementById("quick-position").onclick = () => openEmployeeForm(null, "position");
    document.getElementById("quick-vacant").onclick = () => openEmployeeForm(null, "vacant");
    document.getElementById("quick-assign").onclick = () => openEmployeeForm(null, "assign");
    document.getElementById("btn-hidden-people")?.addEventListener("click", () => {
        if (isPresentationMode) return;
        renderHiddenPeopleList();
        document.getElementById("hidden-people-dialog").showModal();
    });
    document.getElementById("close-hidden-people")?.addEventListener("click", () => {
        document.getElementById("hidden-people-dialog").close();
    });
    document.getElementById("restore-all-hidden-people")?.addEventListener("click", () => {
        if (changeHiddenPeople(() => ChartVisibility.restoreAll(selectedDept, chartMode))) {
            document.getElementById("close-hidden-people").focus();
        }
    });
    const selectConnectionFromTarget = target => {
        const hitPath = target.closest(".connection-hit-path");
        if (!hitPath || !getConnectionRouteCapabilities().selectable) return false;
        selectedConnection = {
            parentId: Number(hitPath.dataset.parentId),
            childId: Number(hitPath.dataset.childId)
        };
        requestConnectionDraw();
        updateConnectionRouteToolbar();
        return true;
    };

    svgOverlay.addEventListener("click", event => {
        selectConnectionFromTarget(event.target);
    });

    svgOverlay.addEventListener("keydown", event => {
        if (event.key !== "Enter" && event.key !== " ") return;
        if (selectConnectionFromTarget(event.target)) event.preventDefault();
    });

    svgOverlay.addEventListener("pointerdown", handleConnectionRoutePointerDown);
    document.getElementById("btn-reset-connection-route").addEventListener("click", resetSelectedConnectionRoute);
    document.getElementById("btn-reset-all-connection-routes").addEventListener("click", resetAllConnectionRoutes);

    const layoutLockButton = document.getElementById("btn-layout-lock");
    if (layoutLockButton) {
        layoutLockButton.addEventListener("click", toggleLayoutLock);
    }

    const sidebarToggleButton = document.getElementById("btn-toggle-sidebar");
    if (sidebarToggleButton) {
        sidebarToggleButton.addEventListener("click", () => {
            setSidebarCollapsed(!isSidebarCollapsed);
        });
    }

    const presentationButton = document.getElementById("btn-presentation");
    if (presentationButton) {
        presentationButton.addEventListener("click", () => {
            setPresentationMode(!isPresentationMode);
        });
    }

    document.addEventListener("fullscreenchange", () => {
        if (!document.fullscreenElement && isPresentationMode) {
            setPresentationMode(false, { syncFullscreen: false });
        }
    });

    document.addEventListener("keydown", handlePresentationKeydown);

    // Zoom in/out buttons
    document.getElementById("zoom-in").addEventListener("click", () => zoom(1.2));
    document.getElementById("zoom-out").addEventListener("click", () => zoom(0.8));
    document.getElementById("zoom-fit").addEventListener("click", fitToScreen);
    const btnExpandAll = document.getElementById("btn-expand-all");
    if (btnExpandAll) {
        btnExpandAll.addEventListener("click", expandAllCollapsedNodes);
    }
    
    if (presentationInteractionShield) {
        presentationInteractionShield.addEventListener("pointerdown", startPresentationPan);
        presentationInteractionShield.addEventListener("pointermove", event => {
            revealPresentationHudFromShieldPointer(event);
            movePresentationPan(event);
        });
        presentationInteractionShield.addEventListener("pointerup", finishPresentationPan);
        presentationInteractionShield.addEventListener("pointercancel", cancelPresentationPan);
        presentationInteractionShield.addEventListener("lostpointercapture", cancelPresentationPan);
        presentationInteractionShield.addEventListener("click", suppressPresentationClick);
        presentationInteractionShield.addEventListener("dblclick", suppressPresentationClick);
        presentationInteractionShield.addEventListener("wheel", event => {
            event.preventDefault();
            event.stopPropagation();
            if (isPresentationMode) zoomAtViewportPoint(event.clientX, event.clientY, event.deltaY);
        }, { passive: false });
    }

    const presentationHud = document.getElementById("presentation-hud");
    if (presentationHud) {
        presentationHud.addEventListener("pointerenter", () => showPresentationHud({ autoHide: false }));
        presentationHud.addEventListener("pointerleave", schedulePresentationHudHide);
        presentationHud.addEventListener("focusin", () => showPresentationHud({ autoHide: false }));
        presentationHud.addEventListener("focusout", schedulePresentationHudHide);
    }

    const presentationCommands = [
        ["presentation-previous", "previous"],
        ["presentation-next", "next"],
        ["presentation-zoom-out", "zoomOut"],
        ["presentation-zoom-in", "zoomIn"],
        ["presentation-fit", "fit"]
    ];
    presentationCommands.forEach(([id, command]) => {
        document.getElementById(id)?.addEventListener("click", () => executePresentationCommand(command));
    });
    document.getElementById("presentation-exit")?.addEventListener("click", () => setPresentationMode(false));

    // Mouse Wheel Zoom
    viewport.addEventListener("wheel", (e) => {
        e.preventDefault();
        zoomAtViewportPoint(e.clientX, e.clientY, e.deltaY);
    }, { passive: false });
    
    setupChartGestures();

    // Export Backup data
    document.getElementById("btn-export-data").addEventListener("click", () => {
        const backupData = {
            version: "1.0",
            employees: employees,
            positions: positions,
            annotations: annotations,
            preferences: getPreferencesPayload()
        };
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(backupData, null, 2));
        const downloadAnchor = document.createElement('a');
        downloadAnchor.setAttribute("href", dataStr);
        downloadAnchor.setAttribute("download", "hr_org_chart_unified_backup.json");
        document.body.appendChild(downloadAnchor);
        downloadAnchor.click();
        downloadAnchor.remove();
        showNotification("Unified backup file downloaded successfully", "success");
    });
    
    // Import Backup data trigger
    const fileInput = document.getElementById("import-file-input");
    document.getElementById("btn-import-trigger").addEventListener("click", () => {
        if (!requireEditorAction()) return;
        fileInput.click();
    });
    fileInput.addEventListener("change", handleImportFileChange);
    
    // Sync Microsoft 365 button
    const btnSync = document.getElementById("btn-sync-microsoft");
    if (btnSync) {
        btnSync.addEventListener("click", async () => {
            if (!requireEditorAction()) return;
            if (!confirm("ตรวจสอบข้อมูล Microsoft 365 ก่อน Sync หรือไม่? ขั้นตอนนี้ยังไม่แก้ไขข้อมูล")) return;
            
            btnSync.disabled = true;
            const originalHTML = btnSync.innerHTML;
            btnSync.innerHTML = `<i data-lucide="refresh-cw" class="spin"></i> Checking...`;
            if (window.lucide) window.lucide.createIcons();
            
            try {
                const previewResponse = await authenticatedFetch(
                    "/api/sync-microsoft?mode=preview",
                    { method: "POST" }
                );
                const preview = await previewResponse.json();
                if (!previewResponse.ok || !preview.ok || !preview.safe) {
                    throw new Error(window.MicrosoftSyncUI.getFailureMessage(preview));
                }

                const approved = confirm(
                    window.MicrosoftSyncUI.buildPreviewConfirmation(
                        preview.stats,
                        preview.positionUpdates
                    )
                );
                if (!approved) return;

                btnSync.innerHTML = `<i data-lucide="refresh-cw" class="spin"></i> Syncing...`;
                if (window.lucide) window.lucide.createIcons();

                const applyResponse = await authenticatedFetch(
                    "/api/sync-microsoft?mode=apply",
                    { method: "POST" }
                );
                const result = await applyResponse.json();
                if (!applyResponse.ok || !result.ok || !result.applied) {
                    throw new Error(window.MicrosoftSyncUI.getFailureMessage(result));
                }

                showNotification(
                    `Sync พนักงาน ${result.count} คน จาก Microsoft 365 สำเร็จ`,
                    "success"
                );
                await loadData();
                await loadPositions();
                renderAll();
            } catch (error) {
                console.error("Microsoft sync failed:", error);
                showNotification(`Sync Microsoft 365 ไม่สำเร็จ: ${error.message}`, "error");
            } finally {
                btnSync.disabled = false;
                btnSync.innerHTML = originalHTML;
                if (window.lucide) window.lucide.createIcons();
            }
        });
    }

    // Auto-Arrange Layout Button
    const btnAutoLayout = document.getElementById("btn-auto-layout");
    if (btnAutoLayout) {
        btnAutoLayout.addEventListener("click", async () => {
            if (isLayoutEditingBlocked()) return;
            if (!confirm("ต้องการคืนค่าตำแหน่งล่าสุดที่บันทึกไว้หรือไม่?")) return;

            btnAutoLayout.disabled = true;
            try {
                await restoreSavedLayout();
                showNotification("คืนค่าตำแหน่งล่าสุดที่บันทึกไว้เรียบร้อยแล้ว", "success");
            } catch (error) {
                console.error("Failed to restore saved layout:", error);
                showNotification("ไม่สามารถคืนค่าตำแหน่งที่บันทึกไว้ได้", "error");
            } finally {
                btnAutoLayout.disabled = false;
            }
        });
    }

    document.querySelectorAll("[data-chart-mode]").forEach(button => {
        button.addEventListener("click", () => setChartMode(button.dataset.chartMode));
    });

    // Add Employee Button
    document.getElementById("btn-add-employee").addEventListener("click", () => {
        openEmployeeForm();
    });

    const btnManagePositions = document.getElementById("btn-manage-positions");
    if (btnManagePositions) {
        btnManagePositions.addEventListener("click", () => openPositionsModal());
    }

    const btnManageEmployees = document.getElementById("btn-manage-employees");
    if (btnManageEmployees) {
        btnManageEmployees.addEventListener("click", () => openEmployeeManagementModal());
    }
    
    // Search logic
    const searchInput = document.getElementById("search-input");
    const searchResults = document.getElementById("search-results");
    
    searchInput.addEventListener("input", (e) => {
        const query = e.target.value.toLowerCase().trim();
        if (query.length < 2) {
            searchResults.style.display = "none";
            clearHighlights();
            return;
        }
        
        const matches = employees.filter(emp => 
            emp.name.toLowerCase().includes(query) || 
            emp.role.toLowerCase().includes(query) || 
            emp.department.toLowerCase().includes(query)
        );
        
        if (matches.length === 0) {
            searchResults.innerHTML = `<div class="search-result-item" style="cursor: default; color: var(--text-tertiary);">No matches found</div>`;
        } else {
            searchResults.innerHTML = matches.map(emp => `
                <div class="search-result-item" data-id="${emp.id}">
                    ${getAvatarHTML(emp, "avatar", "width: 32px; height: 32px; font-size: 11px;")}
                    <div class="search-result-info">
                        <h4>${escapeHTML(emp.name)}</h4>
                        <p>${escapeHTML(emp.role)} • ${escapeHTML(emp.department)}</p>
                    </div>
                </div>
            `).join("");
            
            // Add click listeners to results
            searchResults.querySelectorAll(".search-result-item").forEach(item => {
                item.addEventListener("click", () => {
                    const id = parseInt(item.dataset.id);
                    searchResults.style.display = "none";
                    searchInput.value = "";
                    focusAndHighlightEmployee(id);
                });
            });
        }
        searchResults.style.display = "block";
    });
    
    // Close search dropdown on click outside
    document.addEventListener("click", (e) => {
        if (!e.target.closest(".search-container")) {
            searchResults.style.display = "none";
        }
    });
    
    // Form submission
    document.getElementById("employee-form").addEventListener("submit", handleFormSubmit);
    document.getElementById("position-form").addEventListener("submit", handlePositionFormSubmit);
    document.getElementById("form-position-status").addEventListener("change", updatePositionFormLifecycleGuidance);
    document.getElementById("btn-photo-trigger").addEventListener("click", () => {
        document.getElementById("form-photo-input").click();
    });
    
    document.getElementById("form-photo-input").addEventListener("change", async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        
        try {
            const resizedPhoto = await resizeImageFile(file);
            document.getElementById("form-photo-data").value = resizedPhoto;
            setPhotoPreview(resizedPhoto, document.getElementById("form-name").value.trim());
            showNotification("Photo added to employee profile", "success");
        } catch (error) {
            showNotification(error.message || "Could not upload photo", "error");
        } finally {
            e.target.value = "";
        }
    });
    
    document.getElementById("btn-remove-photo").addEventListener("click", () => {
        document.getElementById("form-photo-data").value = "";
        setPhotoPreview("", document.getElementById("form-name").value.trim());
    });
    
    document.getElementById("form-person-link").addEventListener("change", () => {
        applySelectedPersonProfile();
    });
    
    document.getElementById("form-person-link").addEventListener("input", () => {
        applySelectedPersonProfile();
    });
    
    // Close buttons for drawers/modals
    document.getElementById("close-detail-drawer").addEventListener("click", closeDetailDrawer);
    document.getElementById("detail-drawer-overlay").addEventListener("click", closeDetailDrawer);
    document.getElementById("close-position-lifecycle-drawer").addEventListener("click", closePositionLifecycleDrawer);
    document.getElementById("position-lifecycle-drawer-overlay").addEventListener("click", closePositionLifecycleDrawer);
    document.querySelectorAll("[data-position-status]").forEach(button => {
        button.addEventListener("click", () => setPositionLifecycleStatus(button.dataset.positionStatus));
    });
    document.getElementById("position-lifecycle-reason").addEventListener("input", updatePositionLifecycleReasonCount);
    document.getElementById("btn-close-position").addEventListener("click", preparePositionClosure);
    document.getElementById("btn-save-position-lifecycle").addEventListener("click", savePositionLifecycle);
    document.getElementById("close-form-modal").addEventListener("click", closeFormModal);
    document.getElementById("form-modal").addEventListener("keydown", event => {
        if (event.key === "Escape" && !event.isComposing) {
            event.stopPropagation();
            closeFormModal();
        }
    });
    document.getElementById("btn-cancel-form").addEventListener("click", closeFormModal);
    document.getElementById("form-modal-overlay").addEventListener("click", closeFormModal);
    document.getElementById("close-position-modal").addEventListener("click", closePositionsModal);
    document.getElementById("position-modal-overlay").addEventListener("click", closePositionsModal);
    document.getElementById("close-employee-management-modal").addEventListener("click", closeEmployeeManagementModal);
    document.getElementById("employee-management-modal-overlay").addEventListener("click", closeEmployeeManagementModal);
    const closeCombineBtn = document.getElementById("close-combine-positions-modal");
    if (closeCombineBtn) closeCombineBtn.addEventListener("click", closeCombinePositionsModal);
    const combineOverlay = document.getElementById("combine-positions-modal-overlay");
    if (combineOverlay) combineOverlay.addEventListener("click", closeCombinePositionsModal);
    const cancelCombineBtn = document.getElementById("btn-cancel-combine");
    if (cancelCombineBtn) cancelCombineBtn.addEventListener("click", closeCombinePositionsModal);
    const submitCombineBtn = document.getElementById("btn-submit-combine");
    if (submitCombineBtn) submitCombineBtn.addEventListener("click", handleCombinePositionsSubmit);
    const closeOverviewGroupBtn = document.getElementById("close-overview-group-modal");
    const overviewGroupOverlay = document.getElementById("overview-group-modal-overlay");
    const cancelOverviewGroupBtn = document.getElementById("btn-cancel-overview-group");
    overviewGroupDialogController = window.DialogFocus?.createDialogController({
        documentRef: document,
        dialog: document.getElementById("overview-group-modal"),
        overlay: overviewGroupOverlay,
        closeElements: [closeOverviewGroupBtn, cancelOverviewGroupBtn],
        initialFocus: document.getElementById("overview-group-title")
    }) || null;
    const submitOverviewGroupBtn = document.getElementById("btn-submit-overview-group");
    if (submitOverviewGroupBtn) submitOverviewGroupBtn.addEventListener("click", handleOverviewGroupSubmit);

    const closeSplitBtn = document.getElementById("close-split-positions-modal");
    if (closeSplitBtn) closeSplitBtn.addEventListener("click", closeSplitPositionModal);
    const splitOverlay = document.getElementById("split-positions-modal-overlay");
    if (splitOverlay) splitOverlay.addEventListener("click", closeSplitPositionModal);
    const cancelSplitBtn = document.getElementById("btn-cancel-split");
    if (cancelSplitBtn) cancelSplitBtn.addEventListener("click", closeSplitPositionModal);
    const submitSplitBtn = document.getElementById("btn-submit-split");
    if (submitSplitBtn) submitSplitBtn.addEventListener("click", handleSplitPositionSubmit);
    const addSplitTitleBtn = document.getElementById("btn-add-split-title");
    if (addSplitTitleBtn) addSplitTitleBtn.addEventListener("click", () => addSplitTitleInput(""));
    const btnSplitEmployeePosition = document.getElementById("btn-split-employee-position");
    if (btnSplitEmployeePosition) {
        btnSplitEmployeePosition.addEventListener("click", () => {
            const positionId = parseInt(btnSplitEmployeePosition.dataset.positionId, 10);
            if (Number.isInteger(positionId)) openSplitPositionModal(positionId, { source: "chart" });
        });
    }
    const btnGroupOverviewPositions = document.getElementById("btn-group-overview-positions");
    if (btnGroupOverviewPositions) {
        btnGroupOverviewPositions.addEventListener("click", () => {
            const employeeId = parseInt(btnGroupOverviewPositions.dataset.employeeId, 10);
            const selectedPositionId = parseInt(btnGroupOverviewPositions.dataset.positionId, 10);
            if (Number.isInteger(employeeId) && Number.isInteger(selectedPositionId)) {
                openOverviewGroupModal(employeeId, [selectedPositionId]);
            }
        });
    }
    const btnUngroupOverviewPositions = document.getElementById("btn-ungroup-overview-positions");
    if (btnUngroupOverviewPositions) {
        btnUngroupOverviewPositions.addEventListener("click", () => {
            const positionId = parseInt(btnUngroupOverviewPositions.dataset.positionId, 10);
            if (Number.isInteger(positionId)) handleOverviewUngroup(positionId);
        });
    }
    const btnSplitLifecycle = document.getElementById("btn-split-position-lifecycle");
    if (btnSplitLifecycle) {
        btnSplitLifecycle.addEventListener("click", () => {
            const positionId = parseInt(document.getElementById("position-lifecycle-id").value, 10);
            if (positionId) {
                closePositionLifecycleDrawer();
                openSplitPositionModal(positionId, { source: positionLifecycleDrawerSource });
            }
        });
    }
    const btnCombineLifecycle = document.getElementById("btn-combine-position-lifecycle");
    if (btnCombineLifecycle) {
        btnCombineLifecycle.addEventListener("click", () => {
            const employeeId = parseInt(btnCombineLifecycle.dataset.employeeId, 10);
            const selectedIds = String(btnCombineLifecycle.dataset.positionIds || "")
                .split(",")
                .map(Number)
                .filter(Number.isInteger);
            if (!Number.isInteger(employeeId)) return;
            closePositionLifecycleDrawer();
            openCombinePositionsModal(employeeId, selectedIds, { source: "position-management" });
        });
    }
    const btnOpenPositionActions = document.getElementById("btn-open-position-actions");
    if (btnOpenPositionActions) {
        btnOpenPositionActions.addEventListener("click", () => {
            const positionId = parseInt(document.getElementById("form-position-id").value, 10);
            if (Number.isInteger(positionId)) {
                openPositionLifecycleDrawer(positionId, { source: "position-management" });
            }
        });
    }
    document.getElementById("vacant-positions-card").addEventListener("click", openVacancyReportModal);
    document.getElementById("acting-positions-card").addEventListener("click", openActingReportModal);
    document.getElementById("close-vacancy-report-modal").addEventListener("click", closeVacancyReportModal);
    document.getElementById("vacancy-report-modal-overlay").addEventListener("click", closeVacancyReportModal);
    document.getElementById("close-acting-report-modal").addEventListener("click", closeActingReportModal);
    document.getElementById("acting-report-modal-overlay").addEventListener("click", closeActingReportModal);
    document.addEventListener("keydown", event => {
        const modal = document.getElementById("vacancy-report-modal");
        if (event.key === "Escape" && modal?.classList.contains("active")) {
            closeVacancyReportModal();
        }

        const actingModal = document.getElementById("acting-report-modal");
        if (event.key === "Escape" && actingModal?.classList.contains("active")) {
            closeActingReportModal();
        }

        const lifecycleDrawer = document.getElementById("position-lifecycle-drawer");
        if (event.key === "Escape" && lifecycleDrawer?.classList.contains("active")) {
            closePositionLifecycleDrawer();
        }

        const overviewGroupModal = document.getElementById("overview-group-modal");
        if (event.key === "Escape" && overviewGroupModal?.classList.contains("active")) {
            closeOverviewGroupModal();
        }
    });
    document.getElementById("employee-search").addEventListener("input", (event) => renderEmployeeList(event.target.value));
    document.getElementById("position-list-search-input").addEventListener("input", () => renderPositionsList());
    document.getElementById("btn-new-employee").addEventListener("click", () => openEmployeeForm());
    document.getElementById("btn-reset-position-form").addEventListener("click", () => resetPositionForm());
    document.getElementById("btn-delete-position").addEventListener("click", () => {
        const id = parseInt(document.getElementById("form-position-id").value, 10);
        if (Number.isInteger(id)) {
            deletePosition(id);
        }
    });
    const btnSetOperationRoot = document.getElementById("btn-set-operation-root");
    if (btnSetOperationRoot) {
        btnSetOperationRoot.addEventListener("click", () => {
            const positionId = parseInt(document.getElementById("form-position-id").value, 10);
            if (Number.isInteger(positionId)) {
                setOperationRootPosition(positionId);
            }
        });
    }
    
    // Edit & Delete actions inside Detail view
    document.getElementById("btn-edit-employee").addEventListener("click", () => {
        const id = parseInt(document.getElementById("btn-edit-employee").dataset.id);
        openEmployeeForm(id);
    });
    
    document.getElementById("btn-delete-employee").addEventListener("click", () => {
        const id = parseInt(document.getElementById("btn-delete-employee").dataset.id);
        const emp = employees.find(e => e.id === id);
        if (emp) {
            deleteEmployee(id)
                .then(deleted => {
                    if (deleted) closeDetailDrawer();
                })
                .catch(error => {
                    console.error("Failed to delete employee:", error);
                    showNotification("Employee deletion failed", "error");
                });
        }
    });
    
    setupAnnotationListeners();
}

// Update the canvas scale and pan position
function updateCanvasTransform() {
    overviewUI.refresh();
    canvas.style.transform = `translate(${panX}px, ${panY}px) scale(${currentScale})`;
    canvas.style.setProperty("--canvas-scale", currentScale);
    document.getElementById("zoom-percent").innerText = `${Math.round(currentScale * 100)}%`;
    const presentationZoomPercent = document.getElementById("presentation-zoom-percent");
    if (presentationZoomPercent) presentationZoomPercent.innerText = `${Math.round(currentScale * 100)}%`;
}

function setCanvasZoom(nextScale, nextPanX, nextPanY) {
    currentScale = nextScale;
    panX = nextPanX;
    panY = nextPanY;
    updateCanvasTransform();
    requestConnectionDraw();
}

function zoomAtViewportPoint(clientX, clientY, deltaY) {
    const zoomFactor = 1.1;
    const unclampedScale = deltaY < 0 ? currentScale * zoomFactor : currentScale / zoomFactor;
    const minimumScale = typeof isPresentationMode !== "undefined" && isPresentationMode ? Number.EPSILON : Math.min(currentScale, 0.03);
    const nextScale = Math.max(minimumScale, Math.min(3, unclampedScale));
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

function startPresentationPan(event) {
    if (!isPresentationMode || !event.isPrimary || event.button !== 0 || presentationPan) return;
    event.preventDefault();
    presentationPan = {
        pointerId: event.pointerId,
        lastClientX: event.clientX,
        lastClientY: event.clientY
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    document.body.classList.add("presentation-panning");
}

function finishPresentationPan(event) {
    if (!presentationPan || event.pointerId !== presentationPan.pointerId) return;
    const shield = event.currentTarget;
    if (shield.hasPointerCapture?.(event.pointerId)) shield.releasePointerCapture(event.pointerId);
    presentationPan = null;
    document.body.classList.remove("presentation-panning");
}

function cancelPresentationPan(event) {
    if (!presentationPan || event.pointerId !== presentationPan.pointerId) return;
    presentationPan = null;
    document.body.classList.remove("presentation-panning");
}

function suppressPresentationClick(event) {
    event.preventDefault();
    event.stopPropagation();
}

function movePresentationPan(event) {
    if (!presentationPan || event.pointerId !== presentationPan.pointerId) return;
    event.preventDefault();
    const deltaX = event.clientX - presentationPan.lastClientX;
    const deltaY = event.clientY - presentationPan.lastClientY;
    presentationPan.lastClientX = event.clientX;
    presentationPan.lastClientY = event.clientY;
    setCanvasZoom(currentScale, panX + deltaX, panY + deltaY);
}

// Simple Zoom function
function zoom(factor) {
    const minimumScale = typeof isPresentationMode !== "undefined" && isPresentationMode ? Number.EPSILON : Math.min(currentScale, 0.03);
    const nextScale = Math.max(minimumScale, Math.min(3.0, currentScale * factor));
    
    // Centering the zoom in the middle of the viewport
    const rect = viewport.getBoundingClientRect();
    const midX = rect.width / 2;
    const midY = rect.height / 2;
    
    const canvasMidX = (midX - panX) / currentScale;
    const canvasMidY = (midY - panY) / currentScale;
    
    const nextPanX = midX - canvasMidX * nextScale;
    const nextPanY = midY - canvasMidY * nextScale;

    setCanvasZoom(nextScale, nextPanX, nextPanY);
}

// Helper: get bounding box of all employee cards in canvas-local coordinates
function getTreeContentBounds({ includeAnnotations = false } = {}) {
    const selector = includeAnnotations
        ? ".node-card, .overview-frame, .annotation-card, .annotation-text-wrapper"
        : ".node-card, .overview-frame";
    const contentElements = document.querySelectorAll(selector);
    if (contentElements.length === 0) return { minX: 0, maxX: 0, minY: 0, maxY: 0, width: 0, height: 0 };
    
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    
    contentElements.forEach(element => {
        const r = getCanvasLocalRect(element);
        if (r.width === 0 || r.height === 0) return;
        minX = Math.min(minX, r.x);
        maxX = Math.max(maxX, r.x + r.width);
        minY = Math.min(minY, r.y);
        maxY = Math.max(maxY, r.y + r.height);
    });
    
    return {
        minX,
        maxX,
        minY,
        maxY,
        width: maxX - minX,
        height: maxY - minY
    };
}

// Fit organization tree to screen bounds based on actual card positions
function fitToScreen() {
    updateCanvasBounds();
    
    const bounds = getTreeContentBounds({ includeAnnotations: true });
    if (!(bounds.width > 0 && bounds.height > 0)) return;
    const { width, height } = viewport.getBoundingClientRect();
    if (!width || !height) return;
    const padding = Math.min(isPresentationMode ? 80 : 24, width / 8, height / 8);
    const toolbarHeight = viewport.querySelector?.("#annotation-toolbar")?.offsetHeight || 0;
    const navHeight = viewport.querySelector?.("#overview-nav")?.offsetHeight || 0;
    const top = toolbarHeight ? toolbarHeight + 20 : 0;
    const bottom = navHeight ? navHeight + 12 : 0;
    const nextScale = Math.min(1.2, (width - padding * 2) / bounds.width,
        Math.max(1, height - padding * 2 - top - bottom) / bounds.height);
    const nextPanX = (width - bounds.width * nextScale) / 2 - bounds.minX * nextScale;
    const nextPanY = (height + top - bottom - bounds.height * nextScale) / 2 - bounds.minY * nextScale;
    setCanvasZoom(nextScale, nextPanX, nextPanY);
}

// Highlight employee and zoom into them
function focusAndHighlightEmployee(id) {
    renderAll(); // Full redraw to clear previous filters/highlights
    const assignedPosition = currentChartRenderContext.realVisiblePositions.find(p => getAssignedEmployee(p)?.id === id);
    if (!assignedPosition) {
        showEmployeeDetails(id);
        return;
    }
    const targetCardId = assignedPosition
        ? currentChartRenderContext?.realToDisplayId.get(assignedPosition.id) ?? assignedPosition.id
        : id;

    const card = document.querySelector(`.node-card[data-id="${targetCardId}"]`);
    if (!card) {
        // Employee might be hidden under a collapsed node. Find and expand path!
        expandPathToEmployee(id, assignedPosition.id);
        renderAll();
    }
    
    // Need a tiny delay for DOM to render the card
    setTimeout(() => {
        const targetCard = document.querySelector(`.node-card[data-id="${targetCardId}"]`);
        if (!targetCard) return;
        
        targetCard.classList.add("highlighted");
        if (!workspaceEditing) overviewUI.centerCard(targetCard);
        
        // Centering viewport on the target card using canvas-local coordinates
        const viewportRect = viewport.getBoundingClientRect();
        const tLocal = getCanvasLocalRect(targetCard);
        
        // Center the card in the viewport
        panX = (viewportRect.width / 2) - (tLocal.x + tLocal.width / 2) * currentScale;
        panY = (viewportRect.height / 2) - (tLocal.y + tLocal.height / 2) * currentScale;
        
        updateCanvasTransform();
        drawConnections();
        showEmployeeDetails(id, assignedPosition.id);
    }, 100);
}

// Recursively expand all managers of an employee so they are visible
function expandPathToEmployee(id, positionId = null) {
    if (!ChartViewScope.supportsCollapse(selectedDept)) return;
    const position = positions.find(p => p.id === positionId) || positions.find(position => position.employeeId === id) || positions.find(position => position.id === id);
    let displayPositionId = position
        ? currentChartRenderContext?.realToDisplayId.get(position.id) ?? position.id
        : id;

    const visited = new Set();
    while (displayPositionId != null && !visited.has(displayPositionId)) {
        visited.add(displayPositionId);
        const managerId = currentChartRenderContext?.effectiveManagerByDisplayId.get(displayPositionId) ?? null;
        if (managerId === null) break;
        getCollapsedRealPositionIdsForDisplayId(managerId).forEach(positionId => {
            getActiveCollapsedNodes().delete(positionId);
        });
        displayPositionId = managerId;
    }
}

function isOverallView() {
    return ChartViewScope.isOverview(selectedDept);
}

function isOperationView() {
    return ChartViewScope.isOperation(selectedDept);
}

function chartStructuralActionsAllowed() {
    return !ChartViewScope.blocksStructuralActions(selectedDept) && workspaceEditing && canEditHr();
}

function getCollapsedRealPositionIdsForDisplayId(positionId, renderContext = currentChartRenderContext) {
    return [...getActiveCollapsedNodes()].filter(collapsedPositionId => {
        const displayPositionId = renderContext?.realToDisplayId.get(collapsedPositionId)
            ?? collapsedPositionId;
        return displayPositionId === positionId;
    });
}

function isDisplayPositionCollapsed(positionId, renderContext = currentChartRenderContext) {
    return getCollapsedRealPositionIdsForDisplayId(positionId, renderContext).length > 0;
}

// Expand / Collapse sub-tree toggle
function toggleNode(id) {
    if (!ChartViewScope.supportsCollapse(selectedDept)) return;
    const activeCollapsedNodes = getActiveCollapsedNodes();
    const collapsedMemberIds = getCollapsedRealPositionIdsForDisplayId(id);
    if (collapsedMemberIds.length > 0) {
        collapsedMemberIds.forEach(positionId => activeCollapsedNodes.delete(positionId));
    } else {
        activeCollapsedNodes.add(id);
    }
    
    if (workspaceEditing && canEditHr()) savePreferences();
    renderAll();
    fitToScreen();
}

async function expandAllCollapsedNodes() {
    if (!ChartViewScope.supportsCollapse(selectedDept)) return false;
    const activeCollapsedNodes = getActiveCollapsedNodes();
    if (activeCollapsedNodes.size === 0) return false;

    activeCollapsedNodes.clear();
    renderAll();
    fitToScreen();
    return workspaceEditing && canEditHr() ? savePreferences() : true;
}

// Reset highlights
function clearHighlights() {
    document.querySelectorAll(".node-card").forEach(c => c.classList.remove("highlighted"));
    highlightedConnections.clear();
    drawConnections();
}

/* Rendering Methods */

function getChartModePositions() {
    return PositionLifecycle.filterVisiblePositions(positions, chartMode);
}

function getChartDisplayPositions() {
    const modePositions = getChartModePositions();
    if (isOverallView()) return modePositions;
    if (isOperationView()) return getOperationRenderState(modePositions).visiblePositions;
    return modePositions.filter(position => position.department === selectedDept);
}

function getOperationRenderState(modePositions) {
    return OperationView.buildSubtree(positions, modePositions, operationRootPositionId);
}

function buildChartRenderContext() {
    const modePositions = getChartModePositions();
    const filterVisible = items => typeof ChartVisibility === "undefined" ? items
        : ChartVisibility.filterPositions(items, employees, selectedDept, chartMode);
    if (isOperationView()) {
        const operationState = getOperationRenderState(modePositions);
        const operationVisiblePositions = operationState.status === "ready"
            ? filterVisible(operationState.visiblePositions)
            : [];
        const operationVisibleIds = new Set(operationVisiblePositions.map(position => position.id));
        const effectiveManagers = OrgHierarchy.buildEffectiveManagerByRealId(
            positions,
            operationVisibleIds,
            operationState.displayManagerByRealId
        );
        const identityModel = {
            displayPositions: operationVisiblePositions,
            realToDisplayId: new Map(operationVisiblePositions.map(position => [position.id, position.id])),
            membersByDisplayId: new Map(operationVisiblePositions.map(position => [position.id, [position]])),
            allMembersByDisplayId: new Map(operationVisiblePositions.map(position => [position.id, [position]])),
            effectiveManagerByDisplayId: new Map(operationVisiblePositions.map(position => [
                position.id,
                effectiveManagers.get(position.id) ?? null
            ]))
        };
        const displayPositionIds = new Set(identityModel.displayPositions.map(position => position.id));
        const positionByDisplayId = new Map(identityModel.displayPositions.map(position => [position.id, position]));
        const hasReportsByPositionId = new Set();
        identityModel.effectiveManagerByDisplayId.forEach(managerId => {
            if (managerId !== null && displayPositionIds.has(managerId)) {
                hasReportsByPositionId.add(managerId);
            }
        });

        return {
            viewKind: "operation",
            operationStatus: operationState.status,
            operationRootPosition: operationState.rootPosition,
            operationCyclePositionIds: new Set(operationState.cyclePositionIds),
            modePositions,
            realVisiblePositions: operationVisiblePositions,
            overviewEffectiveManagerByRealId: new Map(),
            ...identityModel,
            displayPositionIds,
            positionByDisplayId,
            hasReportsByPositionId
        };
    }

    const realVisiblePositions = filterVisible(isOverallView()
        ? modePositions
        : modePositions.filter(position => position.department === selectedDept));
    const realVisibleIds = new Set(realVisiblePositions.map(position => position.id));
    const overviewRenderModel = OverviewGroupConsumer.buildRenderModel(
        positions,
        filterVisible(modePositions)
    );
    const overviewEffectiveManagerByRealId = overviewRenderModel.overviewEffectiveManagerByRealId;
    const viewEffectiveManagerByRealId = isOverallView()
        ? overviewEffectiveManagerByRealId
        : OrgHierarchy.buildEffectiveManagerByRealId(positions, realVisibleIds);
    const effectiveManagerByRealId = new Map(realVisiblePositions.map(position => [
        position.id,
        viewEffectiveManagerByRealId.get(position.id) ?? null
    ]));

    const model = isOverallView()
        ? overviewRenderModel
        : {
            displayPositions: realVisiblePositions,
            realToDisplayId: new Map(realVisiblePositions.map(position => [position.id, position.id])),
            membersByDisplayId: new Map(realVisiblePositions.map(position => [position.id, [position]])),
            allMembersByDisplayId: new Map(realVisiblePositions.map(position => [position.id, [position]])),
            effectiveManagerByDisplayId: new Map(effectiveManagerByRealId)
        };
    const displayPositionIds = new Set(model.displayPositions.map(position => position.id));
    const positionByDisplayId = new Map(model.displayPositions.map(position => [position.id, position]));
    const hasReportsByPositionId = new Set();
    model.effectiveManagerByDisplayId.forEach(managerId => {
        if (managerId !== null && displayPositionIds.has(managerId)) {
            hasReportsByPositionId.add(managerId);
        }
    });

    return {
        viewKind: isOverallView() ? "overview" : "department",
        operationStatus: null,
        operationRootPosition: null,
        operationCyclePositionIds: new Set(),
        modePositions,
        realVisiblePositions,
        overviewEffectiveManagerByRealId,
        ...model,
        displayPositionIds,
        positionByDisplayId,
        hasReportsByPositionId
    };
}

function getCollapsedHiddenPositionIds(renderContext) {
    const hiddenIds = new Set();
    if (!ChartViewScope.supportsCollapse(selectedDept)) return hiddenIds;

    const reportsMap = new Map();
    renderContext.effectiveManagerByDisplayId.forEach((managerId, positionId) => {
        if (managerId === null) return;
        if (!reportsMap.has(managerId)) reportsMap.set(managerId, []);
        reportsMap.get(managerId).push(positionId);
    });

    function markHidden(managerId, visited = new Set()) {
        if (visited.has(managerId)) return;
        visited.add(managerId);
        (reportsMap.get(managerId) || []).forEach(childId => {
            if (visited.has(childId)) return;
            hiddenIds.add(childId);
            markHidden(childId, visited);
        });
    }

    getActiveCollapsedNodes().forEach(positionId => {
        const displayPositionId = renderContext.realToDisplayId.get(positionId) ?? positionId;
        if (renderContext.displayPositionIds.has(displayPositionId)) markHidden(displayPositionId);
    });
    return hiddenIds;
}

function updateChartModeControls() {
    document.querySelectorAll("[data-chart-mode]").forEach(button => {
        const isActive = button.dataset.chartMode === chartMode;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });

    const title = document.getElementById("current-view-title");
    title.dataset.timeframe = chartMode === "future" ? "Future" : "";
    const desc = document.getElementById("current-view-desc");
    if (isOperationView()) {
        const operationState = getOperationRenderState(getChartModePositions());
        title.innerText = "Operation Organization";
        if (operationState.status === "ready") {
            desc.innerText = `Root: ${getPositionTitle(operationState.rootPosition)}`;
        } else if (operationState.status === "hidden") {
            desc.innerText = `${getPositionTitle(operationState.rootPosition)} is not visible in the ${chartMode === "future" ? "Future" : "Current"} Chart`;
        } else if (operationState.status === "missing") {
            desc.innerText = "The configured Operation root could not be found";
        } else {
            desc.innerText = "Select an Operation root in Position Management";
        }
        return;
    }

    title.innerText = isOverallView() ? "Overall Organization" : `${selectedDept} Department`;
    if (isOverallView()) {
        desc.innerText = chartMode === "future"
            ? "Showing approved active and future positions"
            : "Showing the organization as of today";
    } else {
        desc.innerText = chartMode === "future"
            ? `Showing the planned ${selectedDept} hierarchy`
            : `Showing the current ${selectedDept} hierarchy`;
    }
}

function setChartMode(mode) {
    const nextMode = mode === "future" ? "future" : "current";
    if (chartMode === nextMode) return;

    clearConnectionRouteEditing();
    chartMode = nextMode;
    selectedAnnotationId = null;
    closePositionLifecycleDrawer();
    renderAll();
    requestAnimationFrame(fitToScreen);
}

function renderAll() {
    updateChartModeControls();
    renderSidebarStats();
    renderSidebarDeptList();
    renderTree();

    const employeeManagementModal = document.getElementById("employee-management-modal");
    if (employeeManagementModal?.classList.contains("active")) {
        renderEmployeeList(document.getElementById("employee-search").value);
    }

    const vacancyReportModal = document.getElementById("vacancy-report-modal");
    if (vacancyReportModal?.classList.contains("active")) {
        renderVacancyReport();
    }

    const actingReportModal = document.getElementById("acting-report-modal");
    if (actingReportModal?.classList.contains("active")) {
        renderActingReport();
    }

    updateCollapseControls();
    updateLayoutLockUI();
}

function updateCollapseControls() {
    const btnExpandAll = document.getElementById("btn-expand-all");
    if (!btnExpandAll) return;

    btnExpandAll.disabled = !ChartViewScope.supportsCollapse(selectedDept);
    btnExpandAll.title = ChartViewScope.supportsCollapse(selectedDept)
        ? "Expand All Positions"
        : "Available in Overall and OPERATION views only";
}

// Compute counts and populate sidebar
function renderSidebarStats() {
    const summary = getVisibleStaffing();
    document.getElementById("total-employees").innerText = summary.employeeCount;
    document.getElementById("total-positions").innerText = summary.positionCount;
    document.getElementById("total-acting-positions").innerText = summary.actingCount;
    document.getElementById("total-vacant-positions").innerText = summary.vacantCount;
    document.getElementById("acting-positions-card").setAttribute(
        "aria-label",
        `View acting positions (${summary.actingCount})`
    );
    document.getElementById("vacant-positions-card").setAttribute(
        "aria-label",
        `View vacant positions (${summary.vacantCount})`
    );
}

// The chart already resolves date, department, hidden people and planned moves.
// Count real seats before grouping or collapsing the display cards.
function getVisibleStaffing() {
    const seats = buildChartRenderContext().realVisiblePositions;
    const people = new Set();
    const vacantPositions = [];
    const actingPositions = [];
    for (const seat of seats) {
        const person = getAssignedEmployee(seat);
        if (person) people.add(ChartVisibility.personKey(person));
        else vacantPositions.push(seat);
        if (isActingPosition(seat)) actingPositions.push(seat);
    }
    vacantPositions.sort((a, b) => getPositionDepartment(a).localeCompare(getPositionDepartment(b))
        || getPositionTitle(a).localeCompare(getPositionTitle(b)));
    return { positionCount: seats.length, employeeCount: people.size, vacantPositions,
        vacantCount: vacantPositions.length, actingPositions, actingCount: actingPositions.length };
}

// Build department items list in sidebar
function renderScopeCounts(scopePositions, scope) {
    if (typeof ChartVisibility !== "undefined") {
        scopePositions = ChartVisibility.filterPositions(scopePositions, employees, scope, chartMode);
    }
    const people = new Set(scopePositions.map(getAssignedEmployee).filter(Boolean)
        .map(employee => employee.personId ? `person:${employee.personId}` : `employee:${employee.id}`));
    return `<span class="department-counts" title="P: จำนวนตำแหน่ง · S: จำนวนคนไม่ซ้ำ" aria-label="${scopePositions.length} ตำแหน่ง, ${people.size} คนไม่ซ้ำ"><span class="department-count">P ${scopePositions.length}</span><span class="department-count">S ${people.size}</span></span>`;
}

function renderSidebarDeptList() {
    const list = document.getElementById("sidebar-dept-list");

    // Count real positions and distinct assigned people within each visible scope.
    const visibleChartPositions = getChartModePositions();
    const deptCounts = EmployeeDirectory.getDepartmentCounts(visibleChartPositions);
    const operationPositions = getOperationRenderState(visibleChartPositions).visiblePositions;
    
    // Sort departments alphabetically
    const sortedDepts = Object.keys(deptCounts).sort();
    
    let html = `
        <li>
            <button type="button" class="department-item ${isOverallView() ? "active" : ""}"
                data-dept="All" aria-current="${isOverallView() ? "page" : "false"}">
                <span>Overall View</span>
                ${renderScopeCounts(visibleChartPositions, "All")}
            </button>
        </li>
        <li>
            <button type="button" class="department-item operation-item ${isOperationView() ? "active" : ""}"
                data-dept="${ChartViewScope.OPERATION_VIEW_ID}" aria-current="${isOperationView() ? "page" : "false"}">
                <span>OPERATION</span>
                ${renderScopeCounts(operationPositions, ChartViewScope.OPERATION_VIEW_ID)}
            </button>
        </li>
    `;
    
    html += sortedDepts.map(dept => `
        <li>
            <button type="button" class="department-item ${selectedDept === dept ? "active" : ""}"
                data-dept="${escapeHTML(dept)}" aria-current="${selectedDept === dept ? "page" : "false"}">
                <span>${escapeHTML(dept)}</span>
                ${renderScopeCounts(visibleChartPositions.filter(position => (String(position.department || "Unassigned").trim() || "Unassigned") === dept), dept)}
            </button>
        </li>
    `).join("");
    
    list.innerHTML = html;
    
    // Add Click listeners to departments
    list.querySelectorAll(".department-item").forEach(item => {
        item.addEventListener("click", event => {
            const dept = item.dataset.dept;
            // The list is replaced on selection, so native dblclick loses its target.
            const focus = event.detail && lastDepartmentClick?.dept === dept
                && event.timeStamp - lastDepartmentClick.time < 450;
            lastDepartmentClick = { dept, time: event.timeStamp };
            selectDepartment(dept);
            if (focus || window.matchMedia("(max-width: 820px)").matches) setSidebarCollapsed(true);
        });
    });
}

// Filter or focus by department
function setSelectedDepartment(dept) {
    if (selectedDept === dept) return false;
    clearConnectionRouteEditing();
    selectedDept = dept;
    return true;
}

function selectDepartment(dept) {
    setSelectedDepartment(dept);

    updateChartModeControls();
    renderSidebarStats();
    renderSidebarDeptList();
    updateCollapseControls();
    renderTree();
    fitToScreen();
}

function getRootsForDepartment(dept) {
    if (dept === "All") {
        const validIds = new Set(employees.map(e => e.id));
        const roots = employees.filter(e => e.managerId === null || !validIds.has(e.managerId));
        return roots.length > 0 || employees.length === 0 ? roots : [employees[0]];
    }

    const deptEmployees = employees.filter(e => e.department === dept);
    const deptEmployeeIds = new Set(deptEmployees.map(e => e.id));
    const roots = deptEmployees.filter(e => e.managerId === null || !deptEmployeeIds.has(e.managerId));
    return roots.length > 0 || deptEmployees.length === 0 ? roots : [deptEmployees[0]];
}

function buildReportsMap(dept) {
    const reportsMap = {};

    employees.forEach(emp => {
        if (emp.managerId === null) return;

        if (!reportsMap[emp.managerId]) {
            reportsMap[emp.managerId] = [];
        }

        if (dept === "All" || emp.department === dept) {
            reportsMap[emp.managerId].push(emp);
        }
    });

    Object.values(reportsMap).forEach(reports => {
        reports.sort((a, b) => a.name.localeCompare(b.name));
    });

    return reportsMap;
}

function overviewRoleIncludes(emp, roleText) {
    return (emp?.role || "").toLowerCase().includes(roleText.toLowerCase());
}

function overviewMatchesAnyRole(emp, roleTexts) {
    return roleTexts.some(roleText => overviewRoleIncludes(emp, roleText));
}

function buildOverviewFrame(label, className, reports, reportsMap) {
    if (reports.length === 0) return "";

    return `
        <div class="overview-frame ${className} overview-child-group">
            <span class="overview-frame-label">${label}</span>
            ${reports.map(report => buildOverviewNodeHTML(report, reportsMap)).join("")}
        </div>
    `;
}

function buildOverviewChildrenHTML(employee, reports, reportsMap) {
    if (overviewRoleIncludes(employee, "CEO")) {
        const frontReports = reports.filter(report => overviewRoleIncludes(report, "CMO"));
        const operationReports = reports.filter(report => overviewRoleIncludes(report, "COO"));
        const groupedIds = new Set([...frontReports, ...operationReports].map(report => report.id));
        const otherReports = reports.filter(report => !groupedIds.has(report.id));

        return [
            buildOverviewFrame("Front", "overview-front-frame", frontReports, reportsMap),
            buildOverviewFrame("Operation", "overview-operation-frame", operationReports, reportsMap),
            ...otherReports.map(report => buildOverviewNodeHTML(report, reportsMap))
        ].join("");
    }

    if (overviewRoleIncludes(employee, "DOS")) {
        const directRoles = ["Manager of EN", "Manager of BC", "Manager of SG"];
        const specialRoles = ["Manager of SV", "Manager of WT", "Manager of WS/RDF"];
        const directReports = reports.filter(report => overviewMatchesAnyRole(report, directRoles));
        const specialReports = reports.filter(report => overviewMatchesAnyRole(report, specialRoles));
        const groupedIds = new Set([...directReports, ...specialReports].map(report => report.id));
        const otherReports = reports.filter(report => !groupedIds.has(report.id));

        return [
            ...otherReports.map(report => buildOverviewNodeHTML(report, reportsMap)),
            buildOverviewFrame("Direct", "overview-direct-frame", directReports, reportsMap),
            buildOverviewFrame("Special", "overview-special-frame", specialReports, reportsMap)
        ].join("");
    }

    return reports.map(report => buildOverviewNodeHTML(report, reportsMap)).join("");
}

function buildNodeHTML(employee, reportsMap, options = {}) {
    const reports = reportsMap[employee.id] || [];
    const hasReports = reports.length > 0;
    const deptClass = getDeptClass(employee.department);
    const dualRoleCount = employees.filter(e => samePerson(e, employee)).length;
    const isDualRole = dualRoleCount > 1;
    
    let html = `
        <div class="tree-node" data-id="${employee.id}">
            <div class="node-card-wrapper">
                <div class="node-card" draggable="false" style="touch-action: none;" data-id="${employee.id}">
                    <div class="card-header">
                        ${getAvatarHTML(employee)}
                        <div class="card-title-group">
                            <div class="card-name" style="display: flex; align-items: center; gap: 4px; overflow: visible;">
                                <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${escapeHTML(employee.name)}</span>
                                ${isDualRole ? `<span class="dual-role-badge" title="เธกเธตเธซเธฅเธฒเธขเธ•เธณเนเธซเธเนเธเธเธฒเธ (Dual Role)" style="font-size: 8px; color: var(--accent-primary); background-color: var(--accent-light); padding: 2px 4px; border-radius: 4px; font-weight: 700; text-transform: uppercase; line-height: 1; flex-shrink: 0;">Dual</span>` : ''}
                            </div>
                            <div class="card-role">${escapeHTML(employee.role)}</div>
                        </div>
                    </div>
                    <div class="card-department-badge ${deptClass}">
                        ${escapeHTML(employee.department)}
                    </div>
    `;
    
    if (hasReports && isOverallView()) {
        const isCollapsed = collapsedNodes.has(employee.id);
        html += `
            <button class="node-toggle-btn ${isCollapsed ? 'collapsed' : ''}" data-id="${employee.id}">
                <i data-lucide="${isCollapsed ? 'chevron-down' : 'chevron-up'}"></i>
            </button>
        `;
    }
    
    html += `
                </div>
            </div>
    `;
    
    if (hasReports && isOverallView()) {
        const isCollapsed = collapsedNodes.has(employee.id);
        const childrenHTML = options.overview
            ? buildOverviewChildrenHTML(employee, reports, reportsMap)
            : reports.map(report => buildNodeHTML(report, reportsMap, options)).join("");

        html += `
            <div class="node-children ${isCollapsed ? 'collapsed' : ''}">
                ${childrenHTML}
            </div>
        `;
    }
    
    html += `</div>`;
    return html;
}

function buildOverviewNodeHTML(employee, reportsMap) {
    return buildNodeHTML(employee, reportsMap, { overview: true });
}

function wireTreeInteractions(renderContext = currentChartRenderContext) {
    refreshDisplayModeIcons();
    
    document.querySelectorAll(".node-card").forEach(card => {
        card.addEventListener("click", () => {
            const id = parseInt(card.dataset.id, 10);
            const position = renderContext?.positionByDisplayId.get(id)
                || positions.find(position => position.id === id);
            const members = OverviewGroupConsumer.getVisibleMembers(renderContext, id, position);
            const representativePosition = members.find(position => position?.id === id) || position;
            const employee = representativePosition ? getAssignedEmployee(representativePosition) : null;

            if (employee) {
                showEmployeeDetails(employee.id, position.id);
            } else if (representativePosition) {
                openPositionLifecycleDrawer(id, { source: "chart" });
            }

            document.querySelectorAll(".node-card").forEach(c => c.classList.remove("selected-focus"));
            card.classList.add("selected-focus");
        });

        card.addEventListener("pointerdown", handleCardDragStart);
    });

    document.querySelectorAll(".node-toggle-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id, 10);
            toggleNode(id);
        });
    });
}

function getAssignedEmployee(position) {
    if (!position || position.employeeId === null || position.employeeId === undefined) return null;
    const employee = employees.find(candidate => candidate.id === position.employeeId) || null;
    if (!employee) return null;

    const mode = (typeof chartMode !== "undefined" ? chartMode : "current");
    if (mode === "future" && typeof positions !== "undefined" && Array.isArray(positions)) {
        const status = PositionLifecycle.normalizeStatus(position.status);
        if (status === "active" && !isActingPosition(position)) {
            const hasFuturePosition = positions.some(candidate =>
                candidate.id !== position.id
                && candidate.employeeId === employee.id
                && PositionLifecycle.normalizeStatus(candidate.status) === "future"
                && !isActingPosition(candidate)
            );
            if (hasFuturePosition) {
                return null;
            }
        }
    }

    return employee;
}

function isActingPosition(position) {
    return EmployeeDirectory.isActingPosition(position);
}

function getPositionTitle(position) {
    return (position?.displayTitle || position?.title || "Open Position").trim();
}

function getPositionDepartment(position) {
    return (position?.department || "Unassigned").trim();
}

function getPositionNote(position) {
    return String(position?.notes || "").trim();
}

function getManualPositionCoordinates(position) {
    const coordinates = isOverallView()
        ? (position.isManual ? { x: position.x, y: position.y } : null)
        : position.manualLayouts?.[getActiveStorageScopeKey()];

    if (!coordinates) return null;

    const x = toNullableInteger(coordinates.x);
    const y = toNullableInteger(coordinates.y);
    return x !== null && y !== null ? { x, y } : null;
}

function getRenderedPositionCoordinates(position) {
    return {
        x: position.renderX ?? position.x ?? 0,
        y: position.renderY ?? position.y ?? 0
    };
}

function getPositionCardHTML(position, renderContext = null) {
    renderContext = renderContext || currentChartRenderContext;
    const members = OverviewGroupConsumer.getVisibleMembers(renderContext, position.id, position);
    const representativePosition = members.find(member => member.id === position.id) || position;
    const employee = getAssignedEmployee(representativePosition);
    const title = getPositionTitle(position);
    const department = getPositionDepartment(position);
    const note = getPositionNote(position);
    const hasReports = renderContext?.hasReportsByPositionId.has(position.id) || false;
    const isCollapsed = isDisplayPositionCollapsed(position.id, renderContext);
    const isVacant = !employee;
    const isFuturePlan = chartMode === "future" && PositionLifecycle.normalizeStatus(position.status) === "future";
    const displayName = employee ? employee.name : "VACANT";
    const avatarHTML = employee
        ? getAvatarHTML({ ...employee, department }, "avatar")
        : `<div class="avatar position-vacant-avatar ${isFuturePlan ? "is-future" : ""}">${isFuturePlan ? "FP" : "OP"}</div>`;
    const { x, y } = getRenderedPositionCoordinates(position);

    let cardHtml = `
        <div class="node-card absolute-card ${isVacant ? "position-card-vacant" : "position-card-filled"} ${isFuturePlan ? "position-card-future" : ""}" data-id="${position.id}" data-position-member-count="${members.length}" style="position: absolute; left: ${x}px; top: ${y}px; touch-action: none;">
            ${isFuturePlan ? `<span class="position-future-marker" title="Future position${position.effectiveDate ? ` effective ${escapeHTML(position.effectiveDate)}` : ""}"><i data-lucide="calendar-days"></i></span>` : ""}
            <div class="card-header">
                ${avatarHTML}
                <div class="card-title-group">
                    <div class="card-name" style="display: flex; align-items: center; gap: 4px; overflow: visible;">
                        <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${escapeHTML(displayName)}</span>
                    </div>
                    <div class="card-role">${escapeHTML(title)}</div>
                </div>
            </div>
            ${note ? `
                <div class="position-card-footer">
                    <span class="position-note-badge" title="${escapeHTML(note)}">${escapeHTML(note)}</span>
                </div>
            ` : ""}
    `;

    if (hasReports && ChartViewScope.supportsCollapse(selectedDept)) {
        cardHtml += `
            <button class="node-toggle-btn ${isCollapsed ? "collapsed" : ""}" data-id="${position.id}">
                <i data-lucide="${isCollapsed ? "chevron-down" : "chevron-up"}"></i>
            </button>
        `;
    }

    cardHtml += `</div>`;
    return cardHtml;
}

function renderOperationEmptyState(status, rootPosition) {
    const modeLabel = chartMode === "future" ? "Future Chart" : "Current Chart";
    const rootTitle = rootPosition ? getPositionTitle(rootPosition) : "";
    const messages = {
        unconfigured: {
            title: "Operation root has not been configured",
            detail: "Choose the position that should anchor the dedicated Operation organization."
        },
        missing: {
            title: "The configured Operation root could not be found",
            detail: "The saved root may have been removed. Select another position to restore this view."
        },
        hidden: {
            title: `${rootTitle} is not visible in the ${modeLabel}`,
            detail: "Switch chart timeframe or update the position lifecycle to make this hierarchy visible."
        }
    };
    const message = messages[status] || messages.unconfigured;
    const editorAction = workspaceEditing && canEditHr()
        ? `<button type="button" class="btn btn-primary operation-empty-state-action" onclick="openPositionsModal()">Select Operation Root</button>`
        : "";

    treeContainer.innerHTML = `
        <section class="operation-empty-state" role="status">
            <div class="operation-empty-state-icon" aria-hidden="true"><i data-lucide="network"></i></div>
            <h3>${escapeHTML(message.title)}</h3>
            <p>${escapeHTML(message.detail)}</p>
            ${editorAction}
        </section>
    `;
    if (window.lucide) window.lucide.createIcons();
}

function notifyOperationCycleWarning(renderContext) {
    if (!isOperationView()) {
        operationCycleWarningKey = null;
        return;
    }

    const cyclePositionIds = [...(renderContext?.operationCyclePositionIds || [])]
        .filter(Number.isInteger)
        .sort((left, right) => left - right);
    if (cyclePositionIds.length === 0) {
        operationCycleWarningKey = null;
        return;
    }
    if (!canEditHr()) return;

    const warningKey = `${operationRootPositionId}:${chartMode}:${cyclePositionIds.join(",")}`;
    if (warningKey === operationCycleWarningKey) return;
    operationCycleWarningKey = warningKey;
    showNotification(
        `Operation hierarchy contains a reporting cycle involving ${cyclePositionIds.map(id => `#${id}`).join(", ")}. Valid positions are shown once; update the reporting lines to resolve it.`,
        "error"
    );
}

function renderTree() {
    treeContainer.innerHTML = "";
    svgOverlay.innerHTML = "";
    clearAlignmentGuides();
    clearCombineDropZones();

    // Build the lifecycle-aware display hierarchy once. Collapse, cards, layout,
    // and connections all consume this same context.
    const renderContext = buildChartRenderContext();
    currentChartRenderContext = renderContext;
    overviewUI.render();
    notifyOperationCycleWarning(renderContext);
    if (renderContext.viewKind === "operation" && renderContext.operationStatus !== "ready") {
        renderOperationEmptyState(renderContext.operationStatus, renderContext.operationRootPosition);
        scheduleConnectionDraw();
        renderAnnotations();
        return;
    }
    const hiddenIds = getCollapsedHiddenPositionIds(renderContext);
    renderContext.displayPositions = renderContext.displayPositions.filter(
        position => !hiddenIds.has(position.id)
    );
    renderContext.displayPositionIds = new Set(
        renderContext.displayPositions.map(position => position.id)
    );
    // Run auto-layout dynamically to adjust layout and close gaps automatically on visibility/filter changes.
    calculateInitialCoordinates(renderContext);

    // Render cards flat with absolute positioning.
    const html = renderContext.displayPositions
        .map(position => getPositionCardHTML(position, renderContext))
        .join("");
    treeContainer.innerHTML = html;
    wireTreeInteractions(renderContext);
    scheduleConnectionDraw();
    renderAnnotations();
}

function drawConnections(renderContext = currentChartRenderContext) {
    svgOverlay.innerHTML = "";
    clearMissingConnectionRouteEditing(renderContext);
    updateCanvasBounds();
    if (!renderContext) {
        updateConnectionRouteToolbar();
        return;
    }

    const visibleCards = document.querySelectorAll(".node-card.absolute-card");
    const cardById = new Map();
    visibleCards.forEach(card => {
        const positionId = parseInt(card.dataset.id, 10);
        if (Number.isInteger(positionId)) cardById.set(positionId, card);
    });

    const childrenByManager = new Map();

    renderContext.displayPositions.forEach(position => {
        if (!cardById.has(position.id)) return;
        const visibleManagerId = renderContext.effectiveManagerByDisplayId.get(position.id) ?? null;
        if (visibleManagerId === null) return;
        const childIds = childrenByManager.get(visibleManagerId) || [];
        childIds.push(position.id);
        childrenByManager.set(visibleManagerId, childIds);
    });

    const minChildYByManager = new Map();
    const capabilities = getConnectionRouteCapabilities();
    const scopeKey = ConnectionRouting.getScopeKey(
        selectedDept,
        typeof chartMode === "string" ? chartMode : "current"
    );
    let selectedRouteGeometry = null;
    childrenByManager.forEach((childIds, managerId) => {
        const childYs = childIds
            .map(childId => cardById.get(childId))
            .filter(Boolean)
            .map(card => getCanvasLocalRect(card).y);
        if (childYs.length > 0) {
            minChildYByManager.set(managerId, Math.min(...childYs));
        }
    });

    renderContext.displayPositions.forEach(position => {
        const positionId = position.id;
        const visibleManagerId = renderContext.effectiveManagerByDisplayId.get(positionId) ?? null;
        if (visibleManagerId === null) return;

        const childCard = cardById.get(positionId);
        const parentCard = cardById.get(visibleManagerId);
        if (!childCard || !parentCard) return;

        const pLocal = getCanvasLocalRect(parentCard);
        const cLocal = getCanvasLocalRect(childCard);
        if (pLocal.width === 0 || pLocal.height === 0 || cLocal.width === 0 || cLocal.height === 0) return;

        const parentPosition = renderContext.positionByDisplayId.get(visibleManagerId);
        const isVerticalLayout = parentPosition && parentPosition.layoutStyle === "vertical";

        const storagePosition = getConnectionRouteStoragePosition(positionId);
        const routeGeometry = ConnectionRouting.calculateRoute({
            parentRect: pLocal,
            childRect: cLocal,
            minChildY: minChildYByManager.get(visibleManagerId) ?? cLocal.y,
            layoutStyle: isVerticalLayout ? "vertical" : "horizontal",
            parentId: visibleManagerId,
            route: ConnectionRouting.getScopedRoute(
                storagePosition?.connectionRoutes,
                scopeKey,
                visibleManagerId
            )
        });

        const edgeGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
        edgeGroup.setAttribute("class", "connection-edge");

        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute("d", routeGeometry.pathData);
        path.setAttribute("class", "connection-path");
        path.dataset.parentId = String(visibleManagerId);
        path.dataset.childId = String(positionId);
        
        if (highlightedConnections.has(`${visibleManagerId}-${positionId}`) || highlightedConnections.has(`${position.managerId}-${positionId}`)) {
            path.classList.add("highlighted");
        }
        const selected = capabilities.selectable && isSelectedConnection(visibleManagerId, positionId);
        if (selected) path.classList.add("is-selected");
        edgeGroup.appendChild(path);

        if (capabilities.selectable) {
            const hitPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
            hitPath.setAttribute("d", routeGeometry.pathData);
            hitPath.setAttribute("class", "connection-hit-path");
            hitPath.dataset.parentId = String(visibleManagerId);
            hitPath.dataset.childId = String(positionId);
            hitPath.setAttribute("tabindex", "0");
            hitPath.setAttribute("role", "button");
            hitPath.setAttribute("aria-label", `Select reporting line from position ${visibleManagerId} to position ${positionId}`);
            edgeGroup.appendChild(hitPath);
        }

        svgOverlay.appendChild(edgeGroup);

        if (selected) {
            selectedRouteGeometry = { routeGeometry, parentId: visibleManagerId, childId: positionId };
        }
    });
    if (selectedRouteGeometry) {
        const { routeGeometry, parentId, childId } = selectedRouteGeometry;
        createConnectionRouteHandle("branch", routeGeometry.branchHandle, parentId, childId);
        createConnectionRouteHandle("lane", routeGeometry.laneHandle, parentId, childId);
    }
    updateConnectionRouteToolbar();
}

function createConnectionRouteHandle(kind, point, parentId, childId) {
    const handle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    handle.setAttribute("class", `connection-route-handle is-${kind}`);
    handle.setAttribute("cx", point.x);
    handle.setAttribute("cy", point.y);
    const radius = window.matchMedia("(any-pointer: coarse)").matches ? 16 : 9;
    handle.setAttribute("r", radius / currentScale);
    handle.dataset.parentId = String(parentId);
    handle.dataset.childId = String(childId);
    svgOverlay.appendChild(handle);
}

function getCanvasPoint(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    return {
        x: (clientX - rect.left) / currentScale,
        y: (clientY - rect.top) / currentScale
    };
}

function isConnectionRouteEdgeVisible(connection, renderContext = currentChartRenderContext) {
    if (!connection || !renderContext) return false;
    const childId = Number(connection.childId);
    const parentId = Number(connection.parentId);
    return Number.isInteger(childId)
        && Number.isInteger(parentId)
        && renderContext.displayPositionIds.has(childId)
        && renderContext.effectiveManagerByDisplayId.get(childId) === parentId
        && Boolean(getConnectionRouteStoragePosition(childId));
}

function clearMissingConnectionRouteEditing(renderContext = currentChartRenderContext) {
    if (!selectedConnection || isConnectionRouteEdgeVisible(selectedConnection, renderContext)) return false;
    clearConnectionRouteEditing({ redraw: false });
    return true;
}

function hasActiveConnectionRouteEdge() {
    return isConnectionRouteEdgeVisible(activeConnectionRouteDrag);
}

function removeConnectionRoutePointerListeners(drag = activeConnectionRouteDrag) {
    if (!drag) return;

    window.removeEventListener("pointermove", handleConnectionRoutePointerMove);
    window.removeEventListener("pointerup", handleConnectionRoutePointerUp);
    window.removeEventListener("pointercancel", handleConnectionRoutePointerCancel);
    drag.captureElement.removeEventListener("lostpointercapture", handleConnectionRouteLostPointerCapture);
    try {
        drag.captureElement.releasePointerCapture(drag.pointerId);
    } catch (error) {}
}

function clearActiveConnectionRouteDrag(restore) {
    const drag = activeConnectionRouteDrag;
    if (!drag) return;

    removeConnectionRoutePointerListeners(drag);

    if (restore) {
        const storagePosition = getConnectionRouteStoragePosition(drag.childId);
        if (storagePosition) {
            storagePosition.connectionRoutes = structuredClone(drag.beforeRoutes);
        }
    }
    activeConnectionRouteDrag = null;
}

function clearConnectionRouteEditing({
    restoreDrag = true,
    preserveSelection = false,
    redraw = true
} = {}) {
    const connection = selectedConnection;
    clearActiveConnectionRouteDrag(restoreDrag);
    selectedConnection = preserveSelection ? connection : null;
    updateConnectionRouteToolbar();
    if (redraw) requestConnectionDraw();
}

function handleConnectionRoutePointerDown(event) {
    const handle = event.target.closest(".connection-route-handle");
    if (!handle) return;
    event.stopPropagation();
    event.preventDefault();
    if (!getConnectionRouteCapabilities().draggable) return;
    if (activeConnectionRouteDrag) return;
    if (event.isPrimary === false) return;
    if ((event.pointerType === "mouse" || event.pointerType === "pen") && event.button !== 0) return;

    const parentId = Number(handle.dataset.parentId);
    const childId = Number(handle.dataset.childId);
    const storagePosition = getConnectionRouteStoragePosition(childId);
    if (!Number.isInteger(parentId) || !Number.isInteger(childId) || !storagePosition) return;

    const scopeKey = ConnectionRouting.getScopeKey(
        selectedDept,
        typeof chartMode === "string" ? chartMode : "current"
    );
    const route = ConnectionRouting.getScopedRoute(storagePosition.connectionRoutes, scopeKey, parentId)
        || { parentId, branchOffsetX: 0, branchOffsetY: 0, laneOffsetY: 0 };
    activeConnectionRouteDrag = {
        parentId,
        childId,
        pointerId: event.pointerId,
        scopeKey,
        startX: event.clientX,
        startY: event.clientY,
        beforeRoutes: structuredClone(storagePosition.connectionRoutes),
        handle,
        captureElement: svgOverlay,
        model: ConnectionRouting.beginDrag({
            kind: handle.classList.contains("is-lane") ? "lane" : "branch",
            pointerId: event.pointerId,
            startPoint: getCanvasPoint(event.clientX, event.clientY),
            route
        })
    };

    try {
        svgOverlay.setPointerCapture(event.pointerId);
    } catch (error) {}
    svgOverlay.addEventListener("lostpointercapture", handleConnectionRouteLostPointerCapture);
    window.addEventListener("pointermove", handleConnectionRoutePointerMove);
    window.addEventListener("pointerup", handleConnectionRoutePointerUp);
    window.addEventListener("pointercancel", handleConnectionRoutePointerCancel);
}

function handleConnectionRoutePointerMove(event) {
    if (!activeConnectionRouteDrag || event.pointerId !== activeConnectionRouteDrag.pointerId) return;
    if (!hasActiveConnectionRouteEdge()) {
        clearConnectionRouteEditing();
        return;
    }

    const drag = activeConnectionRouteDrag;
    if (!drag.moved && Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) < 5) return;
    drag.moved = true;
    const storagePosition = getConnectionRouteStoragePosition(activeConnectionRouteDrag.childId);
    const route = ConnectionRouting.updateDrag(
        activeConnectionRouteDrag.model,
        getCanvasPoint(event.clientX, event.clientY)
    );
    storagePosition.connectionRoutes = ConnectionRouting.setScopedRoute(
        storagePosition.connectionRoutes,
        activeConnectionRouteDrag.scopeKey,
        route
    );
    requestConnectionDraw();
}

async function handleConnectionRoutePointerUp(event) {
    if (!activeConnectionRouteDrag || event.pointerId !== activeConnectionRouteDrag.pointerId) return;
    if (!hasActiveConnectionRouteEdge()) {
        clearConnectionRouteEditing();
        return;
    }

    const moved = activeConnectionRouteDrag.moved;
    clearActiveConnectionRouteDrag(false);
    if (!moved) return;
    latestPositionsSavePromise = savePositions();
    const saved = await latestPositionsSavePromise;
    if (!saved) renderTree();
    else requestConnectionDraw();
}

function handleConnectionRoutePointerCancel(event) {
    if (!activeConnectionRouteDrag || event.pointerId !== activeConnectionRouteDrag.pointerId) return;
    clearActiveConnectionRouteDrag(true);
    requestConnectionDraw();
}

function handleConnectionRouteLostPointerCapture(event) {
    if (event.target && event.target !== svgOverlay) return;
    handleConnectionRoutePointerCancel(event);
}

function calculateInitialCoordinates(renderContext) {
    const activePositions = renderContext.displayPositions;

    if (activePositions.length === 0) return;

    positions.forEach(position => {
        delete position.renderX;
        delete position.renderY;
    });

    activePositions.forEach(position => {
        delete position.renderX;
        delete position.renderY;
    });

    const activeIds = renderContext.displayPositionIds;
    const positionById = renderContext.positionByDisplayId;
    const roots = activePositions.filter(position => {
        const managerId = renderContext.effectiveManagerByDisplayId.get(position.id) ?? null;
        return managerId === null || !activeIds.has(managerId);
    });
    
    // Dynamic spacing based on active positions count
    const totalCount = activePositions.length;
    let xSpacing = 260;    // default sibling width allocated (220 width + 40 gap)
    let ySpacing = 220;    // default vertical gap (100 height + 120 gap)
    let rootSpacing = 150; // default horizontal gap between independent root trees

    if (totalCount <= 8) {
        xSpacing = 236;    // 220 width + 16 gap
        ySpacing = 160;    // 100 height + 60 gap
        rootSpacing = 80;
    } else if (totalCount <= 20) {
        xSpacing = 250;    // 220 width + 30 gap
        ySpacing = 190;    // 100 height + 90 gap
        rootSpacing = 120;
    } else if (totalCount > 40) {
        xSpacing = 280;    // 220 width + 60 gap
        ySpacing = 245;    // 100 height + 145 gap
        rootSpacing = 200;
    }

    const reportsMap = {};
    activePositions.forEach(position => {
        const managerId = renderContext.effectiveManagerByDisplayId.get(position.id) ?? null;
        if (managerId !== null && activeIds.has(managerId)) {
            if (!reportsMap[managerId]) reportsMap[managerId] = [];
            reportsMap[managerId].push(position);
        }
    });
    for (let key in reportsMap) {
        reportsMap[key].sort((a, b) => getPositionTitle(a).localeCompare(getPositionTitle(b)));
    }

    const subtreeWidths = {};
    const subtreeHeights = {};
    const visitedWidths = new Set();
    
    function computeWidthsAndHeights(positionId) {
        if (visitedWidths.has(positionId)) return 0;
        visitedWidths.add(positionId);

        const children = reportsMap[positionId] || [];
        const position = positionById.get(positionId);
        
        if (children.length === 0) {
            subtreeWidths[positionId] = xSpacing;
            subtreeHeights[positionId] = 140; // default height for a leaf node
            return xSpacing;
        }

        const isVertical = position && position.layoutStyle === "vertical";
        
        if (isVertical) {
            // Children are stacked vertically, so width is just xSpacing
            subtreeWidths[positionId] = xSpacing;
            
            let totalHeight = 140; // height for parent itself
            children.forEach(child => {
                computeWidthsAndHeights(child.id);
                totalHeight += (subtreeHeights[child.id] || 140);
            });
            subtreeHeights[positionId] = totalHeight;
            return xSpacing;
        } else {
            // Horizontal layout (default)
            let width = 0;
            let maxHeight = 0;
            children.forEach(child => {
                width += computeWidthsAndHeights(child.id);
                maxHeight = Math.max(maxHeight, subtreeHeights[child.id] || 140);
            });
            subtreeWidths[positionId] = Math.max(xSpacing, width);
            subtreeHeights[positionId] = ySpacing + maxHeight;
            return subtreeWidths[positionId];
        }
    }
    roots.forEach(root => computeWidthsAndHeights(root.id));

    const assignedCoords = new Set();

    function assignCoords(position, xStart, y) {
        if (assignedCoords.has(position.id)) return;
        assignedCoords.add(position.id);

        const children = reportsMap[position.id] || [];
        const w = subtreeWidths[position.id] || xSpacing;

        // Keep manual coordinates only for the active view; other views use their own layout.
        const manualCoordinates = getManualPositionCoordinates(position);
        const useManual = manualCoordinates !== null;
        if (useManual) {
            position.renderX = manualCoordinates.x;
            position.renderY = manualCoordinates.y;
            xStart = manualCoordinates.x + 110 - w / 2;
        } else {
            const myX = xStart + w / 2;
            position.renderX = Math.round(myX - 110);
            position.renderY = Math.round(y);
        }

        const renderedX = position.renderX;
        const renderedY = position.renderY;
        
        const isVertical = position.layoutStyle === "vertical";
        
        if (isVertical) {
            // Stack children vertically under the parent
            let currentChildY = renderedY + 140; // Start below the parent
            children.forEach(child => {
                // Place child shifted horizontally to the right
                const childXStart = renderedX + 110 - (subtreeWidths[child.id] || xSpacing) / 2 + 140;
                assignCoords(child, childXStart, currentChildY);
                currentChildY += (subtreeHeights[child.id] || 140);
            });
        } else {
            // Standard horizontal sibling layout
            let childXStart = xStart;
            children.forEach(child => {
                assignCoords(child, childXStart, renderedY + ySpacing);
                childXStart += (subtreeWidths[child.id] || xSpacing);
            });
        }
    }

    let currentXStart = 200;
    roots.forEach(root => {
        assignCoords(root, currentXStart, 150);
        currentXStart += (subtreeWidths[root.id] || xSpacing) + rootSpacing;
    });
}

let connectionDrawFrame = null;

function requestConnectionDraw() {
    if (connectionDrawFrame !== null) return;
    connectionDrawFrame = requestAnimationFrame(() => {
        connectionDrawFrame = null;
        drawConnections();
    });
}

function scheduleConnectionDraw() {
    requestAnimationFrame(() => {
        requestConnectionDraw();
        setTimeout(requestConnectionDraw, 300);
    });
}

// Helper: get element's position in canvas-local coordinates (unaffected by CSS transform)
function getCanvasLocalRect(el) {
    // Walk up the DOM accumulating offsetTop/offsetLeft until we reach chart-canvas
    let x = 0, y = 0;
    let cur = el;
    while (cur && cur !== canvas) {
        x += cur.offsetLeft;
        y += cur.offsetTop;
        cur = cur.offsetParent;
    }
    return { x, y, width: el.offsetWidth, height: el.offsetHeight };
}

// Update the SVG overlay bounds based on all employee cards
function updateCanvasBounds() {
    const minWidth = 20000;
    const minHeight = 10000;
    const padding = 600;
    const contentElements = document.querySelectorAll(".node-card, .overview-frame");
    let maxX = minWidth;
    let maxY = minHeight;

    contentElements.forEach(element => {
        const r = getCanvasLocalRect(element);
        if (r.width === 0 || r.height === 0) return;
        maxX = Math.max(maxX, r.x + r.width);
        maxY = Math.max(maxY, r.y + r.height);
    });

    const width = Math.max(minWidth, Math.ceil(maxX) + padding);
    const height = Math.max(minHeight, Math.ceil(maxY) + padding);

    svgOverlay.setAttribute("width", width);
    svgOverlay.setAttribute("height", height);
    svgOverlay.setAttribute("viewBox", `0 0 ${width} ${height}`);
    if (alignmentGuidesOverlay) {
        alignmentGuidesOverlay.setAttribute("width", width);
        alignmentGuidesOverlay.setAttribute("height", height);
        alignmentGuidesOverlay.setAttribute("viewBox", `0 0 ${width} ${height}`);
    }
}


// Window resize handler to redraw connections
window.addEventListener("resize", () => {
    requestConnectionDraw();
});

/* Drawer: Employee Details Profile Slide-out */

function getEmployeeRealPositions(employee) {
    if (!employee) return [];
    return positions.filter(position => {
        const assignedEmployee = getAssignedEmployee(position);
        return assignedEmployee && samePerson(assignedEmployee, employee);
    });
}

function getOverviewEffectiveManagerByRealId() {
    if (currentChartRenderContext?.overviewEffectiveManagerByRealId instanceof Map) {
        return currentChartRenderContext.overviewEffectiveManagerByRealId;
    }
    const modePositionIds = new Set(getChartModePositions().map(position => position.id));
    return OrgHierarchy.buildEffectiveManagerByRealId(positions, modePositionIds);
}

function getCompatibleOverviewPositions(employeeId, selectedPosition) {
    if (!selectedPosition) return [];
    return OrgHierarchy.getCompatibleOverviewPositions(
        positions,
        employeeId,
        selectedPosition.id,
        getOverviewEffectiveManagerByRealId()
    );
}

function showEmployeeDetails(id, selectedPositionId = null) {
    const emp = employees.find(e => e.id === id);
    if (!emp) return;
    document.getElementById("btn-hide-person").onclick = () => {
        if (isPresentationMode) return;
        if (changeHiddenPeople(() => ChartVisibility.hide(emp, selectedDept, chartMode))) closeDetailDrawer();
    };

    const employeePositions = getEmployeeRealPositions(emp);
    const selectedPosition = employeePositions.find(position => position.id === Number(selectedPositionId))
        || getPrimaryPositionForEmployee(id)
        || employeePositions[0]
        || null;
    const addReport = document.getElementById("add-report");
    addReport.hidden = !selectedPosition || !workspaceEditing || isLayoutEditingBlocked();
    addReport.onclick = () => openEmployeeForm(null, "team", selectedPosition);
    const displayPositionId = selectedPosition
        ? currentChartRenderContext?.realToDisplayId.get(selectedPosition.id) ?? selectedPosition.id
        : null;
    const displayPosition = displayPositionId !== null
        ? currentChartRenderContext?.positionByDisplayId.get(displayPositionId) || selectedPosition
        : null;
    const representedPositions = displayPositionId !== null
        ? OverviewGroupConsumer.getProfileMembers(currentChartRenderContext, displayPositionId, selectedPosition)
        : [];
    const isGroupedOverviewCard = isOverallView() && representedPositions.length > 1;
    const structuralActionsAllowed = chartStructuralActionsAllowed();
    
    // Add active classes
    document.getElementById("detail-drawer-overlay").classList.add("active");
    const drawer = document.getElementById("detail-drawer");
    drawer.classList.add("active");
    
    // Setup Action button IDs
    document.getElementById("btn-edit-employee").dataset.id = id;
    document.getElementById("btn-delete-employee").dataset.id = id;
    
    const btnSplitEmployeePosition = document.getElementById("btn-split-employee-position");
    if (btnSplitEmployeePosition) {
        const canSplit = structuralActionsAllowed && Boolean(selectedPosition);
        btnSplitEmployeePosition.hidden = !canSplit;
        btnSplitEmployeePosition.disabled = !canSplit;
        if (selectedPosition) {
            btnSplitEmployeePosition.dataset.positionId = String(selectedPosition.id);
        } else {
            delete btnSplitEmployeePosition.dataset.positionId;
        }
    }

    const selectedEmployeeId = selectedPosition?.employeeId ?? id;
    const compatibleOverviewPositions = getCompatibleOverviewPositions(selectedEmployeeId, selectedPosition);
    const btnGroupOverviewPositions = document.getElementById("btn-group-overview-positions");
    if (btnGroupOverviewPositions) {
        const canGroup = structuralActionsAllowed && compatibleOverviewPositions.length >= 2;
        btnGroupOverviewPositions.hidden = !canGroup;
        btnGroupOverviewPositions.disabled = !canGroup;
        if (selectedPosition) {
            btnGroupOverviewPositions.dataset.employeeId = String(selectedEmployeeId);
            btnGroupOverviewPositions.dataset.positionId = String(selectedPosition.id);
        }
    }

    const btnUngroupOverviewPositions = document.getElementById("btn-ungroup-overview-positions");
    if (btnUngroupOverviewPositions) {
        const canUngroup = structuralActionsAllowed && Boolean(selectedPosition?.overviewGroupId);
        btnUngroupOverviewPositions.hidden = !canUngroup;
        btnUngroupOverviewPositions.disabled = !canUngroup;
        if (selectedPosition) {
            btnUngroupOverviewPositions.dataset.positionId = String(selectedPosition.id);
        }
    }

    const parentPosition = selectedPosition && selectedPosition.managerId !== null
        ? positions.find(position => position.id === selectedPosition.managerId)
        : null;
    const parentEmployee = parentPosition ? getAssignedEmployee(parentPosition) : null;
    const manager = parentPosition ? {
        ...(parentEmployee || {}),
        id: parentEmployee?.id || 0,
        name: parentEmployee?.name || "VACANT",
        role: getPositionTitle(parentPosition),
        department: getPositionDepartment(parentPosition),
        avatarColor: parentEmployee?.avatarColor || "#f43f5e",
        photoUrl: parentEmployee?.photoUrl || ""
    } : null;
    const managerHTML = manager ? `
        <div class="mini-profile-card" onclick="focusAndHighlightEmployee(${manager.id})">
            ${getAvatarHTML(manager, "avatar-sm")}
            <div class="mini-profile-info">
                <h5>${escapeHTML(manager.name)}</h5>
                <p>${escapeHTML(manager.role)} • ${escapeHTML(manager.department)}</p>
            </div>
        </div>
    ` : `<p style="font-size: 13px; color: var(--text-tertiary); font-style: italic;">No manager (Top level)</p>`;
    
    // Direct reports are child positions, including vacant seats.
    const reports = selectedPosition
        ? positions.filter(position => position.managerId === selectedPosition.id).map(position => {
            const assignedEmployee = getAssignedEmployee(position);
            return {
                ...position,
                id: assignedEmployee?.id || null,
                name: assignedEmployee?.name || "VACANT",
                role: getPositionTitle(position),
                department: getPositionDepartment(position),
                avatarColor: assignedEmployee?.avatarColor || "#f43f5e",
                photoUrl: assignedEmployee?.photoUrl || ""
            };
        })
        : [];
    let reportsHTML = `<p style="font-size: 13px; color: var(--text-tertiary); font-style: italic;">No direct reports</p>`;
    
    if (reports.length > 0) {
        reportsHTML = `
            <div class="reports-list">
                ${reports.map(rep => `
                    <div class="mini-profile-card" ${rep.id ? `onclick="focusAndHighlightEmployee(${rep.id})"` : ""}>
                        ${getAvatarHTML(rep, "avatar-sm")}
                        <div class="mini-profile-info">
                            <h5>${escapeHTML(rep.name)}</h5>
                            <p>${escapeHTML(rep.role)} • ${escapeHTML(rep.department)}</p>
                        </div>
                    </div>
                `).join("")}
            </div>
        `;
    }
    
    const siblingPositions = employeePositions
        .filter(position => position.id !== selectedPosition?.id)
        .map(position => {
            const assignedEmployee = getAssignedEmployee(position);
            const parent = position.managerId !== null
                ? positions.find(candidate => candidate.id === position.managerId)
                : null;
            return {
                ...position,
                positionId: position.id,
                employeeId: assignedEmployee.id,
                name: assignedEmployee.name,
                role: getPositionTitle(position),
                department: getPositionDepartment(position),
                photoUrl: assignedEmployee.photoUrl || "",
                avatarColor: assignedEmployee.avatarColor,
                managerName: parent ? getPositionTitle(parent) : "Top Level"
            };
        });
    let siblingsHTML = "";
    if (siblingPositions.length > 0) {
        const combineButtonHTML = structuralActionsAllowed && employeePositions.length >= 2 ? `
            <button type="button" class="btn btn-danger" id="btn-open-combine-modal" style="margin-top: 12px; width: 100%; display: flex; align-items: center; justify-content: center; gap: 8px; font-weight: 600;">
                <i data-lucide="combine"></i> Combine Real Positions
            </button>
        ` : "";
        siblingsHTML = `
            <div>
                <div class="info-section-title">ตำแหน่งงานอื่น ๆ ของพนักงานคนนี้ (${siblingPositions.length})</div>
                <div class="reports-list">
                    ${siblingPositions.map(pos => {
                        const mgr = pos.managerName ? { name: pos.managerName } : null;
                        return `
                            <div class="mini-profile-card" onclick="showEmployeeDetails(${id}, ${pos.positionId})">
                                ${getAvatarHTML(pos, "avatar-sm")}
                                <div class="mini-profile-info">
                                    <h5>${escapeHTML(pos.role)}</h5>
                                    <p>${escapeHTML(pos.department)} • หัวหน้า: ${mgr ? escapeHTML(mgr.name) : 'ระดับสูงสุด (Top Level)'}</p>
                                </div>
                            </div>
                        `;
                    }).join("")}
                </div>
                ${combineButtonHTML}
            </div>
        `;
    }

    const overviewGroupHTML = isGroupedOverviewCard ? `
        <div>
            <div class="info-section-title">Overview group (${representedPositions.length} real positions)</div>
            <ul class="overview-group-member-list">
                ${representedPositions.map(position => `
                    <li>
                        <strong>${escapeHTML(getPositionTitle(position))}</strong>
                        <small>${escapeHTML(getPositionDepartment(position))} • Position #${position.id}</small>
                    </li>
                `).join("")}
            </ul>
        </div>
    ` : "";

    const body = document.getElementById("detail-drawer-body");
    const profilePosition = displayPosition || selectedPosition;
    const profileDepartment = profilePosition ? getPositionDepartment(profilePosition) : emp.department;
    const deptClass = getDeptClass(profileDepartment);
    
    body.innerHTML = `
        <div class="profile-card-large">
            ${getAvatarHTML(emp, "avatar-lg")}
            <div class="profile-name">${escapeHTML(emp.name)}</div>
            <div class="profile-role">${escapeHTML(profilePosition ? getPositionTitle(profilePosition) : emp.role)}</div>
            <span class="profile-dept-badge ${deptClass}">${escapeHTML(profileDepartment)}</span>
        </div>
        
        <div class="info-section">
            <div class="info-item">
                <div class="info-icon-wrapper"><i data-lucide="mail"></i></div>
                <div class="info-content">
                    <span class="info-label">Email</span>
                    <a href="mailto:${emp.email}" class="info-value link">${escapeHTML(emp.email || "N/A")}</a>
                </div>
            </div>
            
            <div class="info-item">
                <div class="info-icon-wrapper"><i data-lucide="phone"></i></div>
                <div class="info-content">
                    <span class="info-label">Phone</span>
                    <a href="tel:${emp.phone}" class="info-value link">${escapeHTML(emp.phone || "N/A")}</a>
                </div>
            </div>
        </div>
        
        <div>
            <div class="info-section-title">Reports To Position</div>
            ${managerHTML}
        </div>
        
        <div>
            <div class="info-section-title">Direct Reports (${reports.length})</div>
            ${reportsHTML}
        </div>

        ${overviewGroupHTML}
        
        ${siblingsHTML}
        
        ${emp.bio ? `
            <div>
                <div class="info-section-title">Bio / Notes</div>
                <p style="font-size: 13px; line-height: 1.6; color: var(--text-secondary); background-color: var(--bg-tertiary); padding: 12px; border-radius: var(--radius-md); border: 1px solid var(--border-color);">${escapeHTML(emp.bio)}</p>
            </div>
        ` : ""}
    `;
    
    const btnCombine = document.getElementById("btn-open-combine-modal");
    if (btnCombine) {
        btnCombine.addEventListener("click", () => {
            const selectedIds = selectedPosition
                ? [selectedPosition.id, ...employeePositions.filter(position => position.id !== selectedPosition.id).map(position => position.id)]
                : employeePositions.map(position => position.id);
            openCombinePositionsModal(id, selectedIds, { source: "chart" });
        });
    }

    refreshDisplayModeIcons();
}

function changeHiddenPeople(change) {
    if (isPresentationMode) return false;
    try {
        change();
    } catch (error) {
        showNotification("บันทึกการซ่อนไม่สำเร็จ กรุณาตรวจการอนุญาตจัดเก็บข้อมูลของเบราว์เซอร์", "error");
        return false;
    }
    clearConnectionRouteEditing();
    renderAll();
    fitToScreen();
    renderHiddenPeopleList();
    return true;
}

function renderHiddenPeopleList() {
    const keys = ChartVisibility.keys(selectedDept, chartMode);
    const scopeName = isOverallView() ? "Overall View" : isOperationView() ? "OPERATION" : selectedDept;
    document.getElementById("hidden-people-scope").textContent = `${scopeName} · ${chartMode === "future" ? "Future" : "Current"} · ${keys.length} คนที่ซ่อน`;
    const list = document.getElementById("hidden-people-list");
    list.replaceChildren();
    if (!keys.length) list.textContent = "ไม่มีพนักงานที่ซ่อนในมุมมองนี้";
    keys.forEach(key => {
        const person = employees.find(employee => ChartVisibility.personKey(employee) === key);
        const row = document.createElement("div");
        row.className = "hidden-person-row";
        const name = document.createElement("span");
        name.textContent = person?.name || "พนักงานที่ไม่อยู่ในรายการปัจจุบัน";
        const restore = document.createElement("button");
        restore.type = "button";
        restore.className = "btn btn-secondary";
        restore.textContent = "ยกเลิกซ่อน";
        restore.setAttribute("aria-label", `ยกเลิกซ่อน ${name.textContent}`);
        restore.onclick = () => {
            if (changeHiddenPeople(() => ChartVisibility.restore(key, selectedDept, chartMode))) {
                document.getElementById("close-hidden-people").focus();
            }
        };
        row.append(name, restore);
        list.append(row);
    });
    document.getElementById("restore-all-hidden-people").disabled = keys.length === 0;
}

function closeDetailDrawer() {
    document.getElementById("detail-drawer-overlay").classList.remove("active");
    document.getElementById("detail-drawer").classList.remove("active");
    document.querySelectorAll(".node-card").forEach(c => c.classList.remove("selected-focus"));
}

function getSelectedPositionLifecycleStatus() {
    return document.querySelector(".position-status-btn.active")?.dataset.positionStatus || "active";
}

function updatePositionLifecycleReasonCount() {
    const reason = document.getElementById("position-lifecycle-reason");
    document.getElementById("position-lifecycle-reason-count").innerText = `${reason.value.length}/250`;
}

function updatePositionLifecycleGuidance(status) {
    const guidance = document.getElementById("position-lifecycle-guidance-text");
    if (!guidance) return;
    const messages = {
        active: "Active positions appear in both Current Chart and Future Chart.",
        future: "Future positions appear in Future Chart now and move into Current Chart on the effective date.",
        closed: "Closed positions remain active on the Current Chart until the effective closure date, but are hidden from the Future Chart immediately."
    };
    guidance.innerText = messages[PositionLifecycle.normalizeStatus(status)];
}

function updatePositionFormLifecycleGuidance() {
    const statusSelect = document.getElementById("form-position-status");
    const dateLabel = document.getElementById("form-position-effective-date-label");
    const guidanceBox = document.getElementById("form-position-lifecycle-guidance-box");
    const guidanceText = document.getElementById("form-position-lifecycle-guidance-text");
    if (!statusSelect || !guidanceBox || !guidanceText) return;

    const val = PositionLifecycle.normalizeStatus(statusSelect.value);
    if (val === "closed") {
        if (dateLabel) dateLabel.innerText = "Closure date (วันที่มีผลปิด/ยุบตำแหน่ง)";
        guidanceText.innerHTML = "🗓️ <strong>ปิด/ยุบตำแหน่งในอนาคต (Scheduled Close)</strong>: ตำแหน่งนี้จะยังคงแสดงผลและมีพนักงานในผังปัจจุบันตามปกติ จนกว่าจะถึงวันที่เลือก แต่จะถูกซ่อนหายไปในผังอนาคตทันที (ไม่กระทบกับผังปัจจุบัน)";
        guidanceBox.style.display = "block";
    } else if (val === "future") {
        if (dateLabel) dateLabel.innerText = "Effective date (วันที่มีผลเริ่มตำแหน่ง)";
        guidanceText.innerHTML = "✨ <strong>ตำแหน่งใหม่ในอนาคต (Future Plan)</strong>: แสดงในผังอนาคตทันที และจะย้ายเข้าสู่ผังปัจจุบันอัตโนมัติเมื่อถึงวันที่มีผล";
        guidanceBox.style.display = "block";
    } else {
        if (dateLabel) dateLabel.innerText = "Effective date (วันที่มีผล)";
        guidanceBox.style.display = "none";
    }
}

function setPositionLifecycleStatus(status, force = false) {
    const normalizedStatus = PositionLifecycle.normalizeStatus(status);
    document.querySelectorAll("[data-position-status]").forEach(button => {
        const isActive = button.dataset.positionStatus === normalizedStatus;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });
    updatePositionLifecycleGuidance(normalizedStatus);
    return true;
}

function openPositionLifecycleDrawer(positionId, options = {}) {
    const position = positions.find(candidate => candidate.id === positionId);
    if (!position) return;

    const source = options.source === "position-management" ? "position-management" : "chart";
    positionLifecycleDrawerSource = source;
    const employee = getAssignedEmployee(position);
    const employeePositions = getEmployeeRealPositions(employee);
    const manager = position.managerId !== null
        ? positions.find(candidate => candidate.id === position.managerId)
        : null;
    const isViewer = !workspaceEditing || document.body.classList.contains("role-viewer");
    const structuralActionsAllowed = source === "position-management"
        || chartStructuralActionsAllowed();

    document.getElementById("position-lifecycle-id").value = position.id;
    document.getElementById("position-lifecycle-title").innerText = getPositionTitle(position);
    document.getElementById("position-lifecycle-department").innerText = getPositionDepartment(position);
    document.getElementById("position-lifecycle-reporting").innerText = manager
        ? `Reports to ${getPositionTitle(manager)}`
        : "Top level position";
    document.getElementById("position-lifecycle-assignment").innerText = employee?.name || "Vacant";
    document.getElementById("position-lifecycle-date").value = PositionLifecycle.normalizeDate(position.effectiveDate);
    document.getElementById("position-lifecycle-reason").value = position.statusReason || "";
    setPositionLifecycleStatus(position.status, true);
    updatePositionLifecycleReasonCount();

    document.querySelectorAll("[data-position-status]").forEach(button => {
        const closingFilledPosition = button.dataset.positionStatus === "closed" && Boolean(employee);
        button.disabled = isViewer || closingFilledPosition;
        if (closingFilledPosition) button.title = "Unassign the employee before closing this position";
    });
    document.getElementById("position-lifecycle-date").disabled = isViewer;
    document.getElementById("position-lifecycle-reason").disabled = isViewer;
    document.getElementById("btn-close-position").disabled = Boolean(employee) || isViewer;
    document.getElementById("btn-close-position").title = employee
        ? "Unassign the employee before closing this position"
        : "Mark this vacant position as closed";

    const btnSplitLifecycle = document.getElementById("btn-split-position-lifecycle");
    if (btnSplitLifecycle) {
        const canSplit = !isViewer && structuralActionsAllowed;
        btnSplitLifecycle.hidden = !canSplit;
        btnSplitLifecycle.disabled = !canSplit;
    }

    const btnCombineLifecycle = document.getElementById("btn-combine-position-lifecycle");
    if (btnCombineLifecycle) {
        const canCombine = !isViewer && structuralActionsAllowed && Boolean(employee) && employeePositions.length >= 2;
        btnCombineLifecycle.hidden = !canCombine;
        btnCombineLifecycle.disabled = !canCombine;
        if (canCombine) {
            const selectedIds = [
                position.id,
                ...employeePositions.filter(candidate => candidate.id !== position.id).map(candidate => candidate.id)
            ];
            btnCombineLifecycle.dataset.employeeId = String(employee.id);
            btnCombineLifecycle.dataset.positionIds = selectedIds.join(",");
        } else {
            delete btnCombineLifecycle.dataset.employeeId;
            delete btnCombineLifecycle.dataset.positionIds;
        }
    }

    closeDetailDrawer();
    document.getElementById("position-lifecycle-drawer-overlay").classList.add("active");
    document.getElementById("position-lifecycle-drawer").classList.add("active");
    document.getElementById("position-lifecycle-drawer").setAttribute("aria-hidden", "false");
    document.getElementById("position-lifecycle-drawer").removeAttribute("inert");
    if (window.lucide) window.lucide.createIcons();
    document.getElementById("close-position-lifecycle-drawer").focus();
}

function closePositionLifecycleDrawer() {
    document.getElementById("position-lifecycle-drawer-overlay").classList.remove("active");
    document.getElementById("position-lifecycle-drawer").classList.remove("active");
    document.getElementById("position-lifecycle-drawer").setAttribute("aria-hidden", "true");
    document.getElementById("position-lifecycle-drawer").setAttribute("inert", "");
    document.querySelectorAll(".node-card").forEach(card => card.classList.remove("selected-focus"));
}

function preparePositionClosure() {
    const positionId = parseInt(document.getElementById("position-lifecycle-id").value, 10);
    const position = positions.find(candidate => candidate.id === positionId);
    if (!position) return;
    if (getAssignedEmployee(position)) {
        showNotification("Unassign the employee before closing this position", "error");
        return;
    }

    if (!setPositionLifecycleStatus("closed")) return;
    const dateInput = document.getElementById("position-lifecycle-date");
    dateInput.value = PositionLifecycle.getTodayKey();
    document.getElementById("position-lifecycle-reason").focus();
}

async function savePositionLifecycle() {
    if (!workspaceEditing || isPresentationMode || !requireEditorAction()) return;

    const positionId = parseInt(document.getElementById("position-lifecycle-id").value, 10);
    const position = positions.find(candidate => candidate.id === positionId);
    if (!position) return;

    const status = getSelectedPositionLifecycleStatus();
    const effectiveDate = PositionLifecycle.normalizeDate(document.getElementById("position-lifecycle-date").value);
    const statusReason = document.getElementById("position-lifecycle-reason").value.trim();

    if (status !== "active" && !effectiveDate) {
        showNotification("Choose an effective date for this lifecycle change", "error");
        document.getElementById("position-lifecycle-date").focus();
        return;
    }

    const updated = { ...position };
    if (status === "closed" && effectiveDate <= PositionLifecycle.getTodayKey()) updated.employeeId = null;
    updated.status = status;
    updated.effectiveDate = status === "active" ? "" : effectiveDate;
    updated.statusReason = statusReason;

    const saved = await savePositions(positions.map(item => item === position ? updated : item));
    if (!saved) return;

    closePositionLifecycleDrawer();
    renderAll();
    if (document.getElementById("position-modal")?.classList.contains("active")) renderPositionsList();
    requestAnimationFrame(fitToScreen);
    showNotification(`${getPositionTitle(position)} is now ${PositionLifecycle.getStatusLabel(status).toLowerCase()}`, "success");
}

/* Modals: CRUD Form management */

function populatePersonDatalist() {
    const personList = document.getElementById("person-list");
    personList.innerHTML = getUniquePersonProfiles()
        .map(profile => `<option value="${escapeHTML(getPersonOptionLabel(profile))}">`)
        .join("");
}

function applySelectedPersonProfile() {
    const linkInput = document.getElementById("form-person-link");
    const profile = findPersonProfileFromInput(linkInput.value);
    if (!profile) return;

    document.getElementById("form-person-id").value = profile.personId;
    document.getElementById("form-name").value = profile.name || "";
    document.getElementById("form-email").value = profile.email || "";
    document.getElementById("form-phone").value = profile.phone || "";
    document.getElementById("form-bio").value = profile.bio || "";
    document.getElementById("form-photo-data").value = profile.photoUrl || "";
    setPhotoPreview(profile.photoUrl || "", profile.name || "");
}

function configurePlacement(mode, manager) {
    const field = id => document.getElementById(id);
    const managerInput = field("placement-manager");
    const seat = field("placement-seat");
    const person = field("placement-person");
    const role = field("form-role");
    const department = field("form-department");
    const editing = mode === "edit";
    field("placement-fields").hidden = editing;
    field("placement-error").textContent = "";
    field("form-person-link").closest(".form-row").hidden = !editing;
    field("employee-form").querySelector(".position-hierarchy-note").parentElement.hidden = !editing;
    field("btn-submit-form").textContent = "บันทึก";
    field("modal-title").textContent = {
        edit: "แก้ไขพนักงาน", employee: "เพิ่มพนักงาน", team: "เพิ่มลูกทีม",
        vacant: "สร้างตำแหน่งว่าง", position: "เพิ่มตำแหน่ง", assign: "มอบหมายให้พนักงานเดิม"
    }[mode];
    role.readOnly = department.readOnly = false;
    function updatePerson() {
        const showProfile = editing || person.value === "new";
        field("form-email").disabled = !showProfile;
        for (const id of ["btn-photo-trigger", "form-name", "form-email", "form-bio"]) {
            field(id).closest(".form-row").hidden = !showProfile;
        }
        field("form-name").required = showProfile;
    }
    person.onchange = updatePerson;
    person.required = !editing && mode === "assign";
    if (editing) {
        updatePerson();
        return;
    }
    person.replaceChildren();
    if (mode === "assign") person.add(new Option("เลือกพนักงาน", ""));
    if (["vacant", "position"].includes(mode)) person.add(new Option("ยังไม่ระบุผู้ดำรงตำแหน่ง", "vacant"));
    if (!["assign", "vacant"].includes(mode)) person.add(new Option("พนักงานใหม่", "new"));
    if (mode !== "vacant") {
        for (const emp of getUniquePersonProfiles()) {
            person.add(new Option(emp.name + " · " + emp.department + " #" + emp.id, emp.id));
        }
    }
    field("placement-person-row").hidden = mode === "vacant";
    updatePerson();
    const available = getChartModePositions().filter(p => p.status !== "closed");
    const managerIds = new Set(available.map(p => p.id));
    managerInput.replaceChildren(new Option("ระดับบนสุด", ""));
    for (const p of available) managerInput.add(new Option(getPositionOptionLabel(p), p.id));
    managerInput.value = manager ? String(manager.id) : "";
    const defaultDept = isOverallView() || isOperationView() ? "" : selectedDept;
    function updateSeat() {
        const vacancy = available.find(p => String(p.id) === seat.value);
        const parent = available.find(p => String(p.id) === managerInput.value);
        const wasVacancy = role.readOnly;
        role.readOnly = department.readOnly = Boolean(vacancy);
        if (vacancy || wasVacancy) role.value = vacancy?.title || "";
        department.value = vacancy?.department || parent?.department || defaultDept;
        if (vacancy) managerInput.value = String(vacancy.managerId ?? "");
    }
    function listSeats() {
        seat.replaceChildren(new Option("สร้างตำแหน่งใหม่", ""));
        const onlyNew = ["position", "vacant"].includes(mode);
        seat.parentElement.hidden = onlyNew;
        if (!onlyNew) {
            for (const p of available) {
                if (p.employeeId != null || (p.managerId != null && !managerIds.has(p.managerId))) continue;
                if (managerInput.value && String(p.managerId) !== managerInput.value) continue;
                seat.add(new Option(getPositionOptionLabel(p), p.id));
            }
        }
        updateSeat();
    }
    seat.onchange = updateSeat;
    managerInput.onchange = listSeats;
    listSeats();
}

async function submitPlacement(fields) {
    const form = document.getElementById("employee-form");
    if (form.inert || isLayoutEditingBlocked() || isPresentationMode) return;
    const error = document.getElementById("placement-error");
    const person = document.getElementById("placement-person");
    const managerId = Number(document.getElementById("placement-manager").value) || null;
    const seatId = Number(document.getElementById("placement-seat").value) || null;
    const vacancy = positions.find(p => p.id === seatId);
    let employeeId = Number(person.value) || null;
    if (!fields.role || !fields.department || (person.value === "new" && !fields.name)) {
        error.textContent = "กรุณากรอกข้อมูลที่จำเป็น";
        return;
    }
    if (seatId && (!vacancy || vacancy.employeeId != null || vacancy.managerId !== managerId || vacancy.status === "closed")) {
        error.textContent = "ตำแหน่งไม่ว่างแล้ว กรุณาเลือกใหม่";
        return;
    }
    if (managerId && !positions.some(p => p.id === managerId && p.status !== "closed")) {
        error.textContent = "กรุณาเลือกผู้บังคับบัญชาใหม่";
        return;
    }
    if (!["new", "vacant"].includes(person.value) && !employees.some(e => e.id === employeeId)) {
        error.textContent = "กรุณาเลือกพนักงาน";
        return;
    }
    error.textContent = "";
    form.inert = true;
    try {
        if (person.value === "new") {
            const previous = employees;
            const added = EmployeeDirectory.addManualEmployee(employees, positions, {
                ...fields, avatarColor: getDeptColor(fields.department)
            });
            employees = added.employees;
            if (!await saveData()) {
                employees = previous;
                saveLocalBackup();
                error.textContent = "บันทึกพนักงานไม่สำเร็จ กรุณาลองใหม่";
                return;
            }
            employeeId = added.employee.id;
            person.add(new Option(fields.name + " #" + employeeId, employeeId));
            person.value = String(employeeId);
            person.onchange();
        }
        const id = seatId || getNextPositionId();
        const next = vacancy
            ? positions.map(p => p.id === id ? { ...p, employeeId } : p)
            : [...positions, {
                id, employeeId, managerId, title: fields.role, department: fields.department,
                layoutStyle: "horizontal", status: "active", notes: "",
                ...getAutoPositionForPosition(managerId)
            }];
        if (!await savePositions(next)) {
            error.textContent = employeeId
                ? "มีข้อมูลพนักงานแล้ว แต่ยังไม่บันทึกตำแหน่ง กดบันทึกเพื่อลองใหม่"
                : "บันทึกตำแหน่งไม่สำเร็จ กรุณาลองใหม่";
            return;
        }
        form.inert = false;
        closeFormModal();
        closeDetailDrawer();
        closeEmployeeManagementModal();
        if (!getChartDisplayPositions().some(p => p.id === id)) setSelectedDepartment("All");
        renderAll();
        expandPathToEmployee(employeeId, id);
        renderAll();
        const displayId = currentChartRenderContext?.realToDisplayId.get(id) ?? id;
        const card = document.querySelector('.node-card[data-id="' + displayId + '"]');
        if (card) {
            const box = getCanvasLocalRect(card);
            const scale = Math.max(0.7, currentScale);
            setCanvasZoom(scale, viewport.clientWidth / 2 - (box.x + box.width / 2) * scale,
                viewport.clientHeight / 2 - (box.y + box.height / 2) * scale);
            card.classList.add("selected-focus");
        }
        showNotification("บันทึกตำแหน่งแล้ว", "success");
    } finally {
        form.inert = false;
    }
}

function openEmployeeForm(editId = null, mode = "employee", manager = null) {
    if (!editId && isLayoutLocked) {
        showNotification("โปรดปลดล็อกผังในเมนูเพิ่มเติมก่อนเพิ่มตำแหน่ง", "error");
        return false;
    }
    if (!workspaceEditing || !requireEditorAction()) return false;
    if (document.body.classList.contains("role-viewer")) return false;

    const modal = document.getElementById("form-modal");
    const overlay = document.getElementById("form-modal-overlay");
    const title = document.getElementById("modal-title");
    const form = document.getElementById("employee-form");
    
    // Clear and reset form
    form.reset();
    document.getElementById("form-employee-id").value = "";
    document.getElementById("form-person-id").value = "";
    document.getElementById("form-photo-data").value = "";
    setPhotoPreview("");
    populatePersonDatalist();
    
    if (editId) {
        title.innerText = "Edit Employee Details";
        document.getElementById("form-employee-id").value = editId;
        
        const emp = employees.find(e => e.id === editId);
        if (emp) {
            document.getElementById("form-person-id").value = emp.personId || "";
            document.getElementById("form-person-link").value = emp.personId ? getPersonOptionLabel(getPersonProfile(emp.personId) || emp) : "";
            document.getElementById("form-photo-data").value = emp.photoUrl || "";
            setPhotoPreview(emp.photoUrl || "", emp.name);
            document.getElementById("form-name").value = emp.name;
            document.getElementById("form-role").value = emp.role;
            document.getElementById("form-department").value = emp.department;
            document.getElementById("form-email").value = emp.email || "";
            document.getElementById("form-phone").value = emp.phone || "";
            document.getElementById("form-bio").value = emp.bio || "";
            
        }
    }
    configurePlacement(editId ? "edit" : mode, manager);

    // Populate Department Suggestions Datalist
    const deptList = document.getElementById("department-list");
    const uniqueDepts = [...new Set(employees.map(e => e.department))].sort();
    deptList.innerHTML = uniqueDepts.map(dept => `<option value="${escapeHTML(dept)}">`).join("");
    
    overlay.classList.add("active");
    modal.classList.add("active");
    modal.inert = false;
    modal.querySelector(".modal-body").scrollTop = 0;
    const initial = editId || mode === "team" || mode === "employee" ? "form-name"
        : mode === "assign" ? "placement-person" : "form-role";
    document.getElementById(initial).focus({ preventScroll: true });
    return true;
}

function closeFormModal() {
    if (document.getElementById("employee-form").inert) return;
    document.getElementById("form-modal").inert = true;
    document.getElementById("form-modal-overlay").classList.remove("active");
    document.getElementById("form-modal").classList.remove("active");
}

function getNextPositionId() {
    return positions.length > 0 ? Math.max(...positions.map(position => position.id)) + 1 : 1;
}

function getPositionOptionLabel(position) {
    const employee = getAssignedEmployee(position);
    const assignee = employee ? ` - ${employee.name}` : " - VACANT";
    return `${getPositionTitle(position)} (${getPositionDepartment(position)}) #${position.id}${assignee}`;
}

function findPositionFromInput(value) {
    const trimmed = value.trim();
    if (!trimmed) return null;

    const idMatch = trimmed.match(/#(\d+)/);
    if (idMatch) {
        const id = parseInt(idMatch[1], 10);
        const byId = positions.find(position => position.id === id);
        if (byId) return byId;
    }

    return positions.find(position =>
        getPositionOptionLabel(position) === trimmed ||
        getPositionTitle(position) === trimmed ||
        String(position.id) === trimmed
    ) || null;
}

function getEmployeeOptionLabel(employee) {
    const source = EmployeeDirectory.getEmployeeSource(employee) === "manual" ? "Manual" : "Microsoft";
    const assignment = EmployeeDirectory.getAssignmentSummary(employee.id, positions);
    const assignmentText = assignment.count === 0
        ? "Unassigned (0 positions)"
        : `Assigned (${assignment.count} ${assignment.count === 1 ? "position" : "positions"})`;
    return `${employee.name} (${employee.role} - ${employee.department}) [${source}; ${assignmentText}] #${employee.id}`;
}

function findEmployeeFromInput(value) {
    const trimmed = value.trim();
    if (!trimmed) return null;

    const idMatch = trimmed.match(/#(\d+)/);
    if (idMatch) {
        const id = parseInt(idMatch[1], 10);
        const byId = employees.find(employee => employee.id === id);
        if (byId) return byId;
    }

    return employees.find(employee =>
        getEmployeeOptionLabel(employee) === trimmed ||
        employee.name === trimmed ||
        String(employee.id) === trimmed
    ) || null;
}

function getPrimaryPositionForEmployee(employeeId) {
    return positions.find(position => position.employeeId === employeeId) || null;
}

function getDescendantPositionIds(positionId) {
    const rootId = Number(positionId);
    return OrgHierarchy.getDescendantPositionIds(positions, positionId)
        .filter(descendantId => descendantId !== rootId);
}

function getAutoPositionForPosition(managerId, excludePositionId = null) {
    let newX = 200;
    let newY = 150;

    if (managerId !== null) {
        const manager = positions.find(position => position.id === managerId);
        if (manager) {
            newY = manager.y !== undefined && manager.y !== null ? manager.y + 220 : 150;

            const siblings = positions.filter(position => position.managerId === managerId && position.id !== excludePositionId);
            if (siblings.length > 0) {
                const validSiblingXs = siblings
                    .filter(position => position.x !== undefined && position.x !== null)
                    .map(position => position.x);
                newX = validSiblingXs.length > 0
                    ? Math.max(...validSiblingXs) + 260
                    : (manager.x !== undefined && manager.x !== null ? manager.x : 200);
            } else {
                newX = manager.x !== undefined && manager.x !== null ? manager.x : 200;
            }
        }
    } else {
        const roots = positions.filter(position => position.managerId === null && position.id !== excludePositionId);
        if (roots.length > 0) {
            const validRootXs = roots
                .filter(position => position.x !== undefined && position.x !== null)
                .map(position => position.x);
            if (validRootXs.length > 0) {
                newX = Math.max(...validRootXs) + 300;
            }
        }
    }

    return { x: newX, y: newY };
}

function populatePositionFormLookups(excludePositionId = null) {
    const positionDeptList = document.getElementById("position-department-list");
    const managerList = document.getElementById("position-manager-list");
    const employeeList = document.getElementById("position-employee-list");

    const departments = [...new Set([
        ...positions.map(position => getPositionDepartment(position)),
        ...employees.map(employee => employee.department)
    ].filter(Boolean))].sort();
    positionDeptList.innerHTML = departments.map(department => `<option value="${escapeHTML(department)}">`).join("");

    const blockedIds = excludePositionId ? new Set([excludePositionId, ...getDescendantPositionIds(excludePositionId)]) : new Set();
    managerList.innerHTML = `<option value="Top Level">` + positions
        .filter(position => !blockedIds.has(position.id))
        .sort((a, b) => getPositionTitle(a).localeCompare(getPositionTitle(b)))
        .map(position => `<option value="${escapeHTML(getPositionOptionLabel(position))}">`)
        .join("");

    employeeList.innerHTML = employees
        .slice()
        .sort((a, b) => a.name.localeCompare(b.name))
        .map(employee => `<option value="${escapeHTML(getEmployeeOptionLabel(employee))}">`)
        .join("");
}

function updateOperationRootButtonState() {
    const button = document.getElementById("btn-set-operation-root");
    if (!button) return;

    const selectedId = parseInt(document.getElementById("form-position-id")?.value, 10);
    const position = Number.isInteger(selectedId)
        ? positions.find(candidate => candidate.id === selectedId)
        : null;
    const label = document.getElementById("operation-root-button-label");
    const title = !position
        ? "Select a saved position to set the OPERATION root"
        : isLayoutLocked
            ? "Unlock the shared layout to change the OPERATION root"
            : position.id === operationRootPositionId
                ? "This position is the current OPERATION root"
                : "Set this position as the OPERATION root";

    button.disabled = !position || isLayoutLocked;
    button.title = title;
    button.setAttribute?.("aria-label", title);
    if (label) {
        label.textContent = position?.id === operationRootPositionId
            ? "Current Operation Root"
            : "Set as Operation Root";
    }
}

function resetPositionForm(editId = null) {
    const form = document.getElementById("position-form");
    form.reset();
    document.getElementById("form-position-id").value = "";
    const defaultStatus = (typeof chartMode !== "undefined" && chartMode === "future") ? "future" : "active";
    document.getElementById("form-position-status").value = defaultStatus;
    document.getElementById("form-position-effective-date").value = "";
    document.getElementById("form-position-status-reason").value = "";
    document.getElementById("btn-delete-position").disabled = true;
    document.getElementById("btn-open-position-actions").disabled = true;
    populatePositionFormLookups(editId);

    if (editId === null) {
        updateOperationRootButtonState();
        return;
    }

    const position = positions.find(position => position.id === editId);
    if (!position) {
        updateOperationRootButtonState();
        return;
    }

    document.getElementById("form-position-id").value = position.id;
    document.getElementById("form-position-title").value = getPositionTitle(position);
    document.getElementById("form-position-department").value = getPositionDepartment(position);
    document.getElementById("form-position-layout").value = position.layoutStyle || "horizontal";
    document.getElementById("form-position-notes").value = position.notes || "";
    document.getElementById("form-position-status").value = PositionLifecycle.normalizeStatus(position.status);
    document.getElementById("form-position-effective-date").value = PositionLifecycle.normalizeDate(position.effectiveDate);
    document.getElementById("form-position-status-reason").value = position.statusReason || "";
    document.getElementById("btn-delete-position").disabled = false;
    document.getElementById("btn-open-position-actions").disabled = false;
    updateOperationRootButtonState();

    const manager = positions.find(candidate => candidate.id === position.managerId);
    document.getElementById("form-position-manager").value = manager ? getPositionOptionLabel(manager) : "";

    const employee = getAssignedEmployee(position);
    document.getElementById("form-position-employee").value = employee ? getEmployeeOptionLabel(employee) : "";
    updatePositionFormLifecycleGuidance();
}

function openPositionsModal() {
    const editId = arguments.length > 0 ? arguments[0] : null;
    document.getElementById("position-modal-overlay").classList.add("active");
    document.getElementById("position-modal").classList.add("active");
    const filterInput = document.getElementById("position-list-search-input");
    if (filterInput) filterInput.value = "";
    renderPositionsList();
    resetPositionForm(editId);
    refreshDisplayModeIcons();
}

function closePositionsModal() {
    document.getElementById("position-modal-overlay").classList.remove("active");
    document.getElementById("position-modal").classList.remove("active");
}

function openEmployeeManagementModal() {
    document.getElementById("employee-management-modal-overlay").classList.add("active");
    document.getElementById("employee-management-modal").classList.add("active");
    document.getElementById("employee-search").value = "";
    renderEmployeeList();
    refreshDisplayModeIcons();
}

function closeEmployeeManagementModal() {
    document.getElementById("employee-management-modal-overlay").classList.remove("active");
    document.getElementById("employee-management-modal").classList.remove("active");
}

function updateOverviewGroupPrimaryOptions(preferredPositionId = null) {
    const primarySelect = document.getElementById("overview-group-primary");
    if (!primarySelect) return;

    const checkedPositionIds = Array.from(document.querySelectorAll(".overview-group-position-checkbox:checked"))
        .map(checkbox => parseInt(checkbox.dataset.positionId, 10))
        .filter(Number.isInteger);
    const currentValue = Number(preferredPositionId) || parseInt(primarySelect.value, 10);

    primarySelect.innerHTML = checkedPositionIds.map(positionId => {
        const position = positions.find(candidate => candidate.id === positionId);
        return position
            ? `<option value="${position.id}">${escapeHTML(getPositionTitle(position))} (#${position.id})</option>`
            : "";
    }).join("");

    if (checkedPositionIds.includes(currentValue)) {
        primarySelect.value = String(currentValue);
    }
}

function openOverviewGroupModal(employeeId, selectedPositionIds = []) {
    if (!requireEditorAction()) return false;
    if (document.body.classList.contains("role-viewer")) return false;
    if (!chartStructuralActionsAllowed()) return false;

    const employee = employees.find(candidate => candidate.id === employeeId);
    if (!employee) return false;

    const requestedIds = [...new Set(selectedPositionIds.map(Number).filter(Number.isInteger))];
    const selectedPosition = positions.find(position =>
        requestedIds.includes(position.id) && position.employeeId === employeeId
    ) || positions.find(position => position.employeeId === employeeId);
    if (!selectedPosition) return false;

    const compatiblePositions = getCompatibleOverviewPositions(employeeId, selectedPosition);
    if (compatiblePositions.length < 2) {
        showNotification("At least two positions with the same employee and reporting manager are required.", "error");
        return false;
    }

    const existingGroupId = selectedPosition.overviewGroupId || "";
    const existingGroupMemberIds = existingGroupId
        ? positions.filter(position => position.overviewGroupId === existingGroupId).map(position => position.id)
        : [];
    const preselectedIds = new Set([...requestedIds, ...existingGroupMemberIds]);
    if (preselectedIds.size === 0) preselectedIds.add(selectedPosition.id);

    const modal = document.getElementById("overview-group-modal");
    const employeeName = document.getElementById("overview-group-employee-name");
    const positionList = document.getElementById("overview-group-position-list");
    const titleInput = document.getElementById("overview-group-title");
    const suggestedPrimaryId = selectedPosition.overviewPrimaryPositionId || selectedPosition.id;

    if (employeeName) employeeName.textContent = employee.name;
    if (positionList) {
        positionList.innerHTML = compatiblePositions.map(position => `
            <label class="overview-group-position-option">
                <input type="checkbox" class="overview-group-position-checkbox" data-position-id="${position.id}" ${preselectedIds.has(position.id) ? "checked" : ""}>
                <span class="overview-group-position-copy">
                    <strong>${escapeHTML(getPositionTitle(position))}</strong>
                    <small>${escapeHTML(getPositionDepartment(position))} • Position #${position.id}</small>
                </span>
            </label>
        `).join("");
        positionList.querySelectorAll(".overview-group-position-checkbox").forEach(checkbox => {
            checkbox.addEventListener("change", () => updateOverviewGroupPrimaryOptions());
        });
    }

    const suggestedPositions = compatiblePositions.filter(position => preselectedIds.has(position.id));
    const suggestedTitles = (suggestedPositions.length >= 2 ? suggestedPositions : compatiblePositions)
        .map(position => getPositionTitle(position));
    if (titleInput) {
        titleInput.value = selectedPosition.overviewGroupTitle
            || (EmployeeDirectory.suggestCombinedTitle
                ? EmployeeDirectory.suggestCombinedTitle(suggestedTitles)
                : suggestedTitles.join(" & "));
    }

    if (modal) {
        modal.dataset.employeeId = String(employeeId);
        modal.dataset.selectedPositionId = String(selectedPosition.id);
    }
    updateOverviewGroupPrimaryOptions(suggestedPrimaryId);

    if (window.lucide) window.lucide.createIcons();
    overviewGroupDialogController?.open();
    return true;
}

function closeOverviewGroupModal() {
    overviewGroupDialogController?.close();
}

function getOverviewGroupErrorMessage(error) {
    const messages = {
        need_at_least_two_positions: "Choose at least two real positions.",
        invalid_primary_id: "Choose a primary position from the selected positions.",
        missing_title: "Enter a title for the Overview card.",
        different_employees: "All selected positions must belong to the same employee.",
        different_managers: "All selected positions must share the same reporting manager.",
        conflicting_groups: "The selected positions belong to conflicting Overview groups.",
        invalid_group_id: "This Overview group is no longer available."
    };
    return messages[error] || "Could not update the Overview group.";
}

async function handleOverviewGroupSubmit() {
    if (!requireEditorAction()) return false;
    if (document.body.classList.contains("role-viewer")) return false;
    if (!chartStructuralActionsAllowed()) return false;

    const memberIds = Array.from(document.querySelectorAll(".overview-group-position-checkbox:checked"))
        .map(checkbox => parseInt(checkbox.dataset.positionId, 10))
        .filter(Number.isInteger);
    const titleInput = document.getElementById("overview-group-title");
    const primarySelect = document.getElementById("overview-group-primary");
    const overviewTitle = titleInput?.value.trim() || "";
    const primaryPositionId = parseInt(primarySelect?.value, 10);

    if (memberIds.length < 2) {
        showNotification("Choose at least two real positions.", "error");
        return false;
    }
    if (!overviewTitle) {
        showNotification("Enter a title for the Overview card.", "error");
        titleInput?.focus();
        return false;
    }
    if (!Number.isInteger(primaryPositionId) || !memberIds.includes(primaryPositionId)) {
        showNotification("Choose a primary position from the selected positions.", "error");
        primarySelect?.focus();
        return false;
    }

    const result = OrgHierarchy.groupPositionsForOverview(positions, memberIds, {
        title: overviewTitle,
        primaryPositionId,
        effectiveManagerByRealId: getOverviewEffectiveManagerByRealId()
    });
    if (!result.changed) {
        showNotification(getOverviewGroupErrorMessage(result.error), "error");
        return false;
    }
    const saved = await savePositions(result.positions);
    if (!saved) return false;

    closeOverviewGroupModal();
    renderAll();
    requestAnimationFrame(fitToScreen);
    showNotification(`Grouped ${memberIds.length} positions in Overview.`, "success");
    return true;
}

async function handleOverviewUngroup(positionId) {
    if (!requireEditorAction()) return false;
    if (document.body.classList.contains("role-viewer")) return false;
    if (!chartStructuralActionsAllowed()) return false;

    const selectedPosition = positions.find(position => position.id === Number(positionId));
    const groupId = selectedPosition?.overviewGroupId;
    if (!groupId) {
        showNotification("This position is not part of an Overview group.", "error");
        return false;
    }
    if (!window.confirm("Ungroup these positions in Overview? Real positions and reporting lines will remain unchanged.")) {
        return false;
    }

    const result = OrgHierarchy.ungroupOverviewPositions(positions, groupId);
    if (!result.changed) {
        showNotification(getOverviewGroupErrorMessage(result.error), "error");
        return false;
    }
    const saved = await savePositions(result.positions);
    if (!saved) return false;

    closeDetailDrawer();
    renderAll();
    requestAnimationFrame(fitToScreen);
    showNotification("Overview group removed. Real positions were not changed.", "success");
    return true;
}

function openCombinePositionsModal(employeeId, selectedPosIds = null, options = {}) {
    if (!requireEditorAction()) return false;
    if (document.body.classList.contains("role-viewer")) return false;
    const source = options.source === "position-management" ? "position-management" : "chart";
    const sourceAllowsStructuralAction = source === "position-management"
        || chartStructuralActionsAllowed();
    if (!sourceAllowsStructuralAction) return false;

    const emp = employees.find(e => e.id === employeeId);
    if (!emp) return false;

    const assignedPositions = positions.filter(p => {
        const assigned = getAssignedEmployee(p);
        return assigned && samePerson(assigned, emp);
    });

    if (assignedPositions.length < 2) {
        showNotification("พนักงานคนนี้มีตำแหน่งงานเพียงตำแหน่งเดียว ไม่จำเป็นต้องรวบตำแหน่ง", "info");
        return false;
    }

    const preSelectedSet = selectedPosIds ? new Set(selectedPosIds.map(Number)) : null;
    if (preSelectedSet) {
        assignedPositions.sort((left, right) => {
            const leftIndex = selectedPosIds.map(Number).indexOf(left.id);
            const rightIndex = selectedPosIds.map(Number).indexOf(right.id);
            return (leftIndex < 0 ? Number.MAX_SAFE_INTEGER : leftIndex)
                - (rightIndex < 0 ? Number.MAX_SAFE_INTEGER : rightIndex);
        });
    }

    const modal = document.getElementById("combine-positions-modal");
    const nameEl = document.getElementById("combine-employee-name");
    if (nameEl) nameEl.innerText = emp.name;

    const checkboxList = document.getElementById("combine-positions-checkbox-list");
    if (checkboxList) {
        checkboxList.innerHTML = assignedPositions.map(pos => {
            const title = getPositionTitle(pos);
            const dept = getPositionDepartment(pos);
            const isChecked = preSelectedSet ? preSelectedSet.has(pos.id) : true;
            return `
                <label style="display: flex; align-items: center; gap: 8px; font-size: 13px; cursor: pointer; padding: 6px 8px; border-radius: var(--radius-sm); background: var(--bg-card); border: 1px solid var(--border-color);">
                    <input type="checkbox" class="combine-pos-checkbox" data-position-id="${pos.id}" ${isChecked ? "checked" : ""} style="width: 16px; height: 16px; accent-color: var(--accent-primary);">
                    <span><strong>${escapeHTML(title)}</strong> (${escapeHTML(dept)}) #${pos.id}</span>
                </label>
            `;
        }).join("");
    }

    const targetPositions = preSelectedSet
        ? assignedPositions.filter(p => preSelectedSet.has(p.id))
        : assignedPositions;

    const titles = targetPositions.map(p => getPositionTitle(p));
    const suggestedTitle = EmployeeDirectory.suggestCombinedTitle ? EmployeeDirectory.suggestCombinedTitle(titles) : titles.join(" & ");
    const titleInput = document.getElementById("combine-position-title");
    if (titleInput) titleInput.value = suggestedTitle;

    const primaryPos = targetPositions[0] || assignedPositions[0];

    const deptInput = document.getElementById("combine-position-department");
    if (deptInput) deptInput.value = primaryPos.department || "";
    const deptDatalist = document.getElementById("combine-dept-datalist");
    if (deptDatalist) {
        const uniqueDepts = [...new Set(positions.map(p => getPositionDepartment(p)))].sort();
        deptDatalist.innerHTML = uniqueDepts.map(d => `<option value="${escapeHTML(d)}">`).join("");
    }

    const managerInput = document.getElementById("combine-position-manager");
    const primaryMgr = primaryPos.managerId !== null
        ? positions.find(p => p.id === primaryPos.managerId)
        : null;
    if (managerInput) managerInput.value = primaryMgr ? getPositionOptionLabel(primaryMgr) : "";

    const managerDatalist = document.getElementById("combine-manager-datalist");
    if (managerDatalist) {
        const blockedIds = new Set(assignedPositions.map(p => p.id));
        managerDatalist.innerHTML = `<option value="Top Level">` + positions
            .filter(p => !blockedIds.has(p.id))
            .sort((a, b) => getPositionTitle(a).localeCompare(getPositionTitle(b)))
            .map(p => `<option value="${escapeHTML(getPositionOptionLabel(p))}">`)
            .join("");
    }

    if (modal) {
        modal.dataset.employeeId = employeeId;
        modal.dataset.source = source;
    }

    const overlay = document.getElementById("combine-positions-modal-overlay");
    if (overlay) overlay.classList.add("active");
    if (modal) modal.classList.add("active");
    if (window.lucide) window.lucide.createIcons();
    return true;
}

function closeCombinePositionsModal() {
    const overlay = document.getElementById("combine-positions-modal-overlay");
    const modal = document.getElementById("combine-positions-modal");
    if (overlay) overlay.classList.remove("active");
    if (modal) modal.classList.remove("active");
}

async function handleCombinePositionsSubmit() {
    if (!requireEditorAction()) return false;
    if (document.body.classList.contains("role-viewer")) return;

    const modal = document.getElementById("combine-positions-modal");
    const source = modal?.dataset.source === "position-management" ? "position-management" : "chart";
    if (source !== "position-management" && !chartStructuralActionsAllowed()) return false;
    const employeeId = parseInt(modal?.dataset.employeeId, 10);
    const emp = employees.find(e => e.id === employeeId);
    if (!emp) return;

    const checkedBoxes = Array.from(document.querySelectorAll(".combine-pos-checkbox:checked"));
    const selectedPositionIds = checkedBoxes.map(cb => parseInt(cb.dataset.positionId, 10));

    if (selectedPositionIds.length < 2) {
        showNotification("โปรดเลือกอย่างน้อย 2 ตำแหน่งที่ต้องการนำมารวมกัน", "error");
        return;
    }

    const titleInput = document.getElementById("combine-position-title");
    const newTitle = titleInput ? titleInput.value.trim() : "";
    if (!newTitle) {
        showNotification("กรุณาระบุชื่อตำแหน่งงานรวม", "error");
        if (titleInput) titleInput.focus();
        return;
    }

    const deptInput = document.getElementById("combine-position-department");
    const newDept = deptInput ? deptInput.value.trim() : "";
    const managerInput = document.getElementById("combine-position-manager");
    const managerInputValue = managerInput ? managerInput.value : "";
    const selectedManager = findPositionFromInput(managerInputValue);
    const newManagerId = selectedManager ? selectedManager.id : null;

    const primaryId = selectedPositionIds[0];
    const secondaryIds = selectedPositionIds.slice(1);

    const result = OrgHierarchy.combinePositions(positions, primaryId, secondaryIds, {
        title: newTitle,
        department: newDept,
        managerId: newManagerId
    });

    if (!result.changed) {
        showNotification("ไม่สามารถรวมตำแหน่งได้", "error");
        return;
    }

    const saved = await savePositions(result.positions);
    if (!saved) return;

    closeCombinePositionsModal();
    closeDetailDrawer();
    closePositionLifecycleDrawer();
    renderAll();
    if (document.getElementById("position-modal")?.classList.contains("active")) {
        renderPositionsList();
        resetPositionForm(primaryId);
    }
    requestAnimationFrame(fitToScreen);

    showNotification(`รวมตำแหน่งเป็น "${newTitle}" เรียบร้อยแล้ว`, "success");
}

function openSplitPositionModal(positionId, options = {}) {
    if (!requireEditorAction({ notify: false })) {
        showLoginOverlay();
        return false;
    }
    const source = options.source === "position-management" ? "position-management" : "chart";
    if (source !== "position-management" && !chartStructuralActionsAllowed()) return false;

    const pos = positions.find(p => p.id === positionId);
    if (!pos) return false;

    const emp = getAssignedEmployee(pos);
    const title = getPositionTitle(pos);

    const modal = document.getElementById("split-positions-modal");
    const titleEl = document.getElementById("split-current-title");
    const nameEl = document.getElementById("split-employee-name");

    if (titleEl) titleEl.innerText = `${title} (#${pos.id})`;
    if (nameEl) nameEl.innerText = emp ? emp.name : "Vacant / ไม่ระบุ";

    const suggestedSplits = EmployeeDirectory.suggestSplitTitles
        ? EmployeeDirectory.suggestSplitTitles(title)
        : [title, `${title} (Secondary)`];

    const titleContainer = document.getElementById("split-title-inputs");
    if (titleContainer) {
        titleContainer.innerHTML = "";
        const initialTitles = suggestedSplits.length >= 2
            ? suggestedSplits
            : [suggestedSplits[0] || title, `${title} (Secondary)`];
        initialTitles.forEach(splitTitle => addSplitTitleInput(splitTitle));
    }

    if (modal) {
        modal.dataset.positionId = positionId;
        modal.dataset.source = source;
    }

    closeDetailDrawer();
    closePositionLifecycleDrawer();
    const overlay = document.getElementById("split-positions-modal-overlay");
    if (overlay) overlay.classList.add("active");
    if (modal) modal.classList.add("active");
    if (window.lucide) window.lucide.createIcons();
    return true;
}

let splitTitleInputSequence = 0;

function updateSplitTitleRows() {
    const rows = Array.from(document.querySelectorAll(".split-title-row"));
    rows.forEach((row, index) => {
        const label = row.querySelector(".split-title-label");
        const removeButton = row.querySelector(".split-title-remove");
        if (label) {
            label.textContent = index === 0
                ? `ตำแหน่งที่ ${index + 1} (ตำแหน่งหลัก)`
                : `ตำแหน่งที่ ${index + 1}`;
        }
        if (removeButton) {
            removeButton.disabled = rows.length <= 2;
            removeButton.title = rows.length <= 2
                ? "ต้องมีอย่างน้อย 2 ตำแหน่ง"
                : "ลบตำแหน่งนี้";
        }
    });
}

function addSplitTitleInput(value = "") {
    const container = document.getElementById("split-title-inputs");
    if (!container) return null;

    splitTitleInputSequence += 1;
    const inputId = `split-title-${splitTitleInputSequence}`;
    const row = document.createElement("div");
    row.className = "split-title-row";
    row.innerHTML = `
        <label class="split-title-label" for="${inputId}">ตำแหน่ง</label>
        <div class="split-title-control">
            <input type="text" id="${inputId}" class="form-input split-title-input" value="${escapeHTML(value)}" placeholder="เช่น Procurement Manager">
            <button type="button" class="split-title-remove" aria-label="ลบตำแหน่ง">
                <i data-lucide="x"></i>
            </button>
        </div>
    `;

    row.querySelector(".split-title-remove")?.addEventListener("click", () => {
        const rows = container.querySelectorAll(".split-title-row");
        if (rows.length <= 2) return;
        row.remove();
        updateSplitTitleRows();
    });
    container.appendChild(row);
    updateSplitTitleRows();
    if (window.lucide) window.lucide.createIcons();
    return row;
}

function closeSplitPositionModal() {
    const overlay = document.getElementById("split-positions-modal-overlay");
    const modal = document.getElementById("split-positions-modal");
    if (overlay) overlay.classList.remove("active");
    if (modal) modal.classList.remove("active");
}

async function handleSplitPositionSubmit() {
    if (!requireEditorAction()) return;

    const modal = document.getElementById("split-positions-modal");
    if (!modal) return;
    const source = modal.dataset.source === "position-management" ? "position-management" : "chart";
    if (source !== "position-management" && !chartStructuralActionsAllowed()) return false;

    const positionId = parseInt(modal.dataset.positionId, 10);
    if (!positionId) return;

    const splitTitleInputs = Array.from(document.querySelectorAll(".split-title-input"));
    const splitTitles = splitTitleInputs.map(input => input.value.trim());

    if (splitTitles.length < 2 || splitTitles.some(title => !title)) {
        showNotification("กรุณาระบุชื่อตำแหน่งอย่างน้อย 2 ตำแหน่งให้ครบ", "error");
        return;
    }

    const result = OrgHierarchy.splitPosition(positions, positionId, splitTitles, {
        effectiveManagerByRealId: getOverviewEffectiveManagerByRealId()
    });
    if (!result.changed) {
        showNotification("ไม่สามารถแยกตำแหน่งได้: " + (result.error || "unknown_error"), "error");
        return;
    }

    const saved = await savePositions(result.positions);
    if (!saved) return;

    closeSplitPositionModal();
    closeDetailDrawer();
    closePositionLifecycleDrawer();
    renderAll();
    if (document.getElementById("position-modal")?.classList.contains("active")) {
        renderPositionsList();
        resetPositionForm(positionId);
    }
    requestAnimationFrame(fitToScreen);

    showNotification(`แยกตำแหน่งสำเร็จเป็น ${splitTitles.length} ตำแหน่ง`, "success");
}

function renderVacancyReport() {
    const summary = getVisibleStaffing();
    const title = document.getElementById("vacancy-report-title");
    const list = document.getElementById("vacancy-report-list");
    title.innerText = `Vacant positions (${summary.vacantCount})`;

    if (summary.vacantCount === 0) {
        list.innerHTML = `<div class="vacancy-report-empty">No vacant positions</div>`;
        return;
    }

    list.innerHTML = summary.vacantPositions.map(position => `
        <div class="vacant-report-card">
            <span class="vacant-report-card-title">${escapeHTML(position.title)}</span>
            <span class="vacant-report-card-dept">${escapeHTML(position.department)}</span>
        </div>
    `).join("");
}

function openVacancyReportModal() {
    document.getElementById("vacancy-report-modal-overlay").classList.add("active");
    document.getElementById("vacancy-report-modal").classList.add("active");
    renderVacancyReport();
    if (window.lucide) window.lucide.createIcons();
    document.getElementById("close-vacancy-report-modal").focus();
}

function closeVacancyReportModal() {
    document.getElementById("vacancy-report-modal-overlay").classList.remove("active");
    document.getElementById("vacancy-report-modal").classList.remove("active");
    document.getElementById("vacant-positions-card").focus();
}

function getActingPositions() {
    return getVisibleStaffing().actingPositions;
}

function renderActingReport() {
    const actingPositions = getActingPositions();
    const title = document.getElementById("acting-report-title");
    const list = document.getElementById("acting-report-list");
    title.innerText = `Acting positions (${actingPositions.length})`;

    if (actingPositions.length === 0) {
        list.innerHTML = `<div class="vacancy-report-empty">No acting positions</div>`;
        return;
    }

    list.innerHTML = actingPositions.map(position => {
        const employee = getAssignedEmployee(position);
        return `
            <div class="acting-report-card">
                <div class="acting-report-card-main">
                    <strong>${escapeHTML(getPositionTitle(position))}</strong>
                    <small>${escapeHTML(getPositionDepartment(position))}</small>
                </div>
                <div class="acting-report-card-person">
                    <span>${escapeHTML(employee?.name || "Unknown employee")}</span>
                    <small>Acting</small>
                </div>
            </div>
        `;
    }).join("");
}

function openActingReportModal() {
    document.getElementById("acting-report-modal-overlay").classList.add("active");
    document.getElementById("acting-report-modal").classList.add("active");
    renderActingReport();
    if (window.lucide) window.lucide.createIcons();
    document.getElementById("close-acting-report-modal").focus();
}

function closeActingReportModal() {
    document.getElementById("acting-report-modal-overlay").classList.remove("active");
    document.getElementById("acting-report-modal").classList.remove("active");
    document.getElementById("acting-positions-card").focus();
}

function getEmployeeListSearchText(employee) {
    return [employee.name, employee.role, employee.department, employee.email]
        .map(value => String(value || "").toLowerCase())
        .join(" ");
}

function renderEmployeeList(query = "") {
    const list = document.getElementById("employee-list");
    const summary = document.getElementById("employee-summary");
    const normalizedQuery = String(query || "").trim().toLowerCase();
    const matchingEmployees = employees
        .filter(employee => getEmployeeListSearchText(employee).includes(normalizedQuery))
        .sort((a, b) => String(a.name || "").localeCompare(String(b.name || "")));

    summary.innerText = `${matchingEmployees.length} of ${employees.length} employees`;

    if (matchingEmployees.length === 0) {
        list.innerHTML = `<div class="employee-empty-state">${employees.length === 0 ? "No employees yet" : "No employees match your search"}</div>`;
        return;
    }

    list.innerHTML = matchingEmployees.map(employee => {
        const source = EmployeeDirectory.getEmployeeSource(employee);
        const assignment = EmployeeDirectory.getAssignmentSummary(employee.id, positions);
        const assignmentText = assignment.count === 0
            ? "Unassigned"
            : `${assignment.count} assigned position${assignment.count === 1 ? "" : "s"}`;
        return `
            <div class="employee-row-shell">
                <button type="button" class="employee-row" data-employee-id="${employee.id}">
                    <span class="employee-row-main">
                        <strong>${escapeHTML(employee.name || "Unnamed employee")}</strong>
                        <small>${escapeHTML(employee.role || "No role")} - ${escapeHTML(employee.department || "No department")}</small>
                    </span>
                    <span class="employee-row-meta">
                        <span class="employee-source-badge is-${source}">${source === "manual" ? "Manual" : "Microsoft"}</span>
                        <span class="employee-assignment-state is-${assignment.status}">${assignmentText}</span>
                    </span>
                </button>
                <button type="button" class="employee-row-delete" data-employee-id="${employee.id}" aria-label="Delete ${escapeHTML(employee.name || "Unnamed employee")}">
                    <i data-lucide="trash-2"></i>
                </button>
            </div>
        `;
    }).join("");

    list.querySelectorAll(".employee-row").forEach(row => {
        row.addEventListener("click", () => {
            const id = Number(row.dataset.employeeId);
            if (workspaceEditing) return openEmployeeForm(id);
            closeEmployeeManagementModal();
            showEmployeeDetails(id);
        });
    });
    list.querySelectorAll(".employee-row-delete").forEach(button => {
        button.addEventListener("click", event => {
            event.stopPropagation();
            deleteEmployee(parseInt(button.dataset.employeeId, 10)).catch(error => {
                console.error("Failed to delete employee:", error);
                showNotification("Employee deletion failed", "error");
            });
        });
    });

    if (window.lucide) window.lucide.createIcons();
}

function renderPositionsList() {
    const list = document.getElementById("positions-list");
    const summary = document.getElementById("positions-summary");
    const filterInput = document.getElementById("position-list-search-input");
    const query = filterInput ? filterInput.value.toLowerCase().trim() : "";

    const vacantCount = positions.filter(position => PositionLifecycle.normalizeStatus(position.status) === "active" && !getAssignedEmployee(position)).length;

    if (positions.length === 0) {
        summary.innerText = `0 positions - 0 vacant`;
        list.innerHTML = `<div class="positions-empty">No positions yet</div>`;
        return;
    }

    let filteredPositions = positions;
    if (query) {
        filteredPositions = positions.filter(position => {
            const employee = getAssignedEmployee(position);
            const title = getPositionTitle(position).toLowerCase();
            const dept = getPositionDepartment(position).toLowerCase();
            const empName = employee ? employee.name.toLowerCase() : "";
            const lifecycleText = `${PositionLifecycle.getStatusLabel(position.status)} ${position.effectiveDate || ""} ${position.statusReason || ""}`.toLowerCase();
            return title.includes(query) || dept.includes(query) || empName.includes(query) || lifecycleText.includes(query);
        });
    }

    summary.innerText = `${filteredPositions.length} positions - ${vacantCount} vacant`;

    if (filteredPositions.length === 0) {
        list.innerHTML = `<div class="positions-empty" style="text-align: center; padding: 20px; color: var(--text-secondary);">ไม่พบคลิกค้นหาที่ตรงกัน</div>`;
        return;
    }

    const sortedPositions = filteredPositions
        .slice()
        .sort((a, b) => {
            const deptCompare = getPositionDepartment(a).localeCompare(getPositionDepartment(b));
            return deptCompare !== 0 ? deptCompare : getPositionTitle(a).localeCompare(getPositionTitle(b));
        });

    list.innerHTML = sortedPositions.map(position => {
        const employee = getAssignedEmployee(position);
        const isActing = isActingPosition(position);
        const manager = position.managerId !== null
            ? positions.find(candidate => candidate.id === position.managerId)
            : null;
        const childCount = positions.filter(candidate => candidate.managerId === position.id).length;
        const childCountLabel = `${childCount} direct report${childCount === 1 ? "" : "s"}`;
        const lifecycleLabel = PositionLifecycle.getStatusLabel(position.status);
        const lifecycleDate = PositionLifecycle.normalizeDate(position.effectiveDate);
        return `
            <button type="button" class="position-row ${employee ? "" : "is-vacant"} is-${PositionLifecycle.normalizeStatus(position.status)}" data-id="${position.id}">
                <span class="position-row-main">
                    <strong>${escapeHTML(getPositionTitle(position))}</strong>
                    <small>${escapeHTML(getPositionDepartment(position))}</small>
                    ${position.id === operationRootPositionId
                        ? `<small class="operation-root-badge">OPERATION ROOT</small>`
                        : ""}
                </span>
                <span class="position-row-meta">
                    <span>${employee ? escapeHTML(employee.name) : "VACANT"}</span>
                    ${isActing ? `<small class="position-row-acting">Acting</small>` : ""}
                    <small>${manager ? `Reports to ${escapeHTML(getPositionTitle(manager))}` : "Top level"} - ${childCountLabel}</small>
                    <small class="position-row-lifecycle">${escapeHTML(lifecycleLabel)}${lifecycleDate ? ` - ${escapeHTML(lifecycleDate)}` : ""}</small>
                </span>
            </button>
        `;
    }).join("");

    list.querySelectorAll(".position-row").forEach(row => {
        row.addEventListener("click", () => {
            const id = parseInt(row.dataset.id, 10);
            resetPositionForm(id);
        });
    });
}

async function setOperationRootPosition(positionId) {
    if (!requireEditorAction()) return false;
    if (isLayoutEditingBlocked()) {
        showNotification("Unlock the shared layout before changing the OPERATION root.", "error");
        return false;
    }
    const position = positions.find(candidate => candidate.id === Number(positionId));
    if (!position) {
        showNotification("Select a valid position for the OPERATION root.", "error");
        return false;
    }
    if (position.id === operationRootPositionId) return true;
    if (!window.confirm(`Set "${getPositionTitle(position)}" as the OPERATION root?`)) return false;

    operationRootPositionId = position.id;
    const saveRequest = savePreferences();
    const saved = await saveRequest;
    if (saveRequest.isCurrentPreferenceSave?.() === false) return saved;
    if (!saved) {
        showNotification("Could not change the OPERATION root; the previous root was restored.", "error");
        renderAll();
        renderPositionsList();
        return false;
    }

    renderAll();
    renderPositionsList();
    resetPositionForm(position.id);
    showNotification(`OPERATION now starts at ${getPositionTitle(position)}.`, "success");
    return true;
}

async function handlePositionFormSubmit(e) {
    e.preventDefault();
    if (!requireEditorAction()) return false;
    const form = document.getElementById("position-form");
    if (!workspaceEditing || isPresentationMode || form.inert) return false;

    const idVal = document.getElementById("form-position-id").value;
    const title = document.getElementById("form-position-title").value.trim();
    const department = document.getElementById("form-position-department").value.trim();
    const managerInputVal = document.getElementById("form-position-manager").value.trim();
    const employeeInputVal = document.getElementById("form-position-employee").value.trim();
    const layoutStyle = document.getElementById("form-position-layout").value;
    let status = PositionLifecycle.normalizeStatus(document.getElementById("form-position-status").value);
    const effectiveDate = PositionLifecycle.normalizeDate(document.getElementById("form-position-effective-date").value);
    const statusReason = document.getElementById("form-position-status-reason").value.trim();
    const notes = document.getElementById("form-position-notes").value.trim();

    if (!title || !department) {
        showNotification("Please fill in all required position fields", "error");
        return;
    }

    const currentId = idVal ? parseInt(idVal, 10) : null;
    let managerId = null;
    if (managerInputVal && managerInputVal.toLowerCase() !== "top level") {
        const manager = findPositionFromInput(managerInputVal);
        if (!manager) {
            showNotification("Reports To position is not valid", "error");
            return;
        }

        managerId = manager.id;
        if (currentId) {
            const parentValidation = OrgHierarchy.validatePositionParent(positions, currentId, managerId);
            if (!parentValidation.valid) {
                const messageByReason = {
                    self: "A position cannot report to itself",
                    descendant: "A position cannot report to its own child position",
                    missing: "Reports To position is not valid"
                };
                showNotification(messageByReason[parentValidation.reason] || "Reports To position is not valid", "error");
                return;
            }
        }
    }

    let employeeId = null;
    if (employeeInputVal) {
        const employee = findEmployeeFromInput(employeeInputVal);
        if (!employee) {
            showNotification("Assigned employee is not valid", "error");
            return;
        }
        employeeId = employee.id;
    }

    if (status === "closed") {
        const todayKey = PositionLifecycle.getTodayKey();
        if (!effectiveDate || effectiveDate <= todayKey) {
            employeeId = null;
        }
    }
    if (status !== "active" && !effectiveDate) {
        showNotification("Choose an effective date for this lifecycle change", "error");
        document.getElementById("form-position-effective-date").focus();
        return;
    }

    const savedPositionId = currentId || getNextPositionId();

    const next = positions.map(position => ({ ...position }));
    if (currentId) {
        const index = next.findIndex(position => position.id === currentId);
        if (index === -1) return;

        const oldManagerId = next[index].managerId;
        const managerChanged = oldManagerId !== managerId;
        next[index] = {
            ...next[index],
            title,
            department,
            managerId,
            employeeId,
            layoutStyle,
            status,
            effectiveDate: status === "active" ? "" : effectiveDate,
            statusReason,
            notes
        };

        if (managerChanged) {
            const autoPos = getAutoPositionForPosition(managerId, currentId);
            const dx = autoPos.x - (next[index].x || 0);
            const dy = autoPos.y - (next[index].y || 0);
            next[index].x = autoPos.x;
            next[index].y = autoPos.y;

            getDescendantPositionIds(currentId).forEach(descId => {
                const descIndex = next.findIndex(position => position.id === descId);
                if (descIndex > -1) {
                    next[descIndex].x = (next[descIndex].x || 0) + dx;
                    next[descIndex].y = (next[descIndex].y || 0) + dy;
                }
            });
        }

    } else {
        const autoPos = getAutoPositionForPosition(managerId);
        next.push({
            id: savedPositionId,
            title,
            department,
            managerId,
            employeeId,
            layoutStyle,
            status,
            effectiveDate: status === "active" ? "" : effectiveDate,
            statusReason,
            x: autoPos.x,
            y: autoPos.y,
            notes
        });
    }

    form.inert = true;
    try {
        if (!await savePositions(next)) return false;
    } finally {
        form.inert = false;
    }
    showNotification(`${currentId ? "Updated" : "Added"} position: ${title}`, "success");
    renderAll();
    renderPositionsList();
    resetPositionForm();
}

async function deletePosition(id) {
    if (!requireEditorAction()) return false;
    const positionToDelete = positions.find(position => position.id === id);
    if (!positionToDelete) return;

    if (!confirm(`Delete position "${getPositionTitle(positionToDelete)}"? Child positions will move up one level.`)) {
        return;
    }

    const next = positions.filter(position => position.id !== id).map(position =>
        position.managerId === id ? { ...position, managerId: positionToDelete.managerId } : position
    );
    if (!await savePositions(next)) return false;
    removeCollapsedPositionId(id);
    await savePreferences();
    renderAll();
    renderPositionsList();
    resetPositionForm();
    showNotification(`Deleted position: ${getPositionTitle(positionToDelete)}`, "info");
}

// Calculate the automatic coordinates for a new or relocated employee card
function getAutoPositionForNode(managerId, excludeEmployeeId = null) {
    let newX = 200;
    let newY = 150;

    if (managerId !== null) {
        const manager = employees.find(e => e.id === managerId);
        if (manager) {
            newY = (manager.y !== undefined && manager.y !== null) ? manager.y + 220 : 150;

            const siblings = employees.filter(e => e.managerId === managerId && e.id !== excludeEmployeeId);
            if (siblings.length > 0) {
                const validSiblingXs = siblings.filter(s => s.x !== undefined && s.x !== null).map(s => s.x);
                if (validSiblingXs.length > 0) {
                    newX = Math.max(...validSiblingXs) + 260;
                } else {
                    newX = (manager.x !== undefined && manager.x !== null) ? manager.x : 200;
                }
            } else {
                newX = (manager.x !== undefined && manager.x !== null) ? manager.x : 200;
            }
        }
    } else {
        const roots = employees.filter(e => e.managerId === null && e.id !== excludeEmployeeId);
        if (roots.length > 0) {
            const validRootXs = roots.filter(r => r.x !== undefined && r.x !== null).map(r => r.x);
            if (validRootXs.length > 0) {
                newX = Math.max(...validRootXs) + 300;
            }
        }
    }
    return { x: newX, y: newY };
}

async function handleFormSubmit(e) {
    e.preventDefault();
    if (!requireEditorAction()) return false;
    if (document.body.classList.contains("role-viewer")) return false;
    
    const idVal = document.getElementById("form-employee-id").value;
    const selectedPersonProfile = findPersonProfileFromInput(document.getElementById("form-person-link").value);
    const name = document.getElementById("form-name").value.trim();
    const role = document.getElementById("form-role").value.trim();
    const department = document.getElementById("form-department").value.trim();
    const email = document.getElementById("form-email").value.trim();
    const phone = document.getElementById("form-phone").value.trim();
    const bio = document.getElementById("form-bio").value.trim();
    const photoUrl = document.getElementById("form-photo-data").value;
    if (!idVal) return submitPlacement({ name, role, department, email, phone, bio, photoUrl });
    const form = document.getElementById("employee-form");
    const error = document.getElementById("placement-error");
    if (!workspaceEditing || form.inert || isPresentationMode) return;
    const id = Number(idVal);
    const employee = employees.find(item => item.id === id);
    if (!employee || !name || !role || !department) {
        error.textContent = employee ? "กรุณากรอกข้อมูลที่จำเป็น" : "ไม่พบพนักงาน กรุณาเปิดรายการใหม่";
        return;
    }

    const previous = employees;
    const personId = selectedPersonProfile?.personId || document.getElementById("form-person-id").value
        || employee.personId || createPersonId(employee.name, id);
    const avatarColor = employee.department === department ? employee.avatarColor : getDeptColor(department);
    employees = employees.map(item => {
        if (item.id === id) return { ...item, personId, role, department, avatarColor };
        return item.personId === personId ? { ...item } : item;
    });
    syncPersonProfile(personId, { name, email, phone, bio, photoUrl });
    error.textContent = "";
    form.inert = true;
    try {
        if (!await saveData()) {
            employees = previous;
            saveLocalBackup();
            error.textContent = "บันทึกไม่สำเร็จ ข้อมูลเดิมยังอยู่ กรุณาลองใหม่";
            return;
        }
    } finally {
        form.inert = false;
    }
    closeFormModal();
    closeDetailDrawer();
    closeEmployeeManagementModal();
    showNotification(`Updated profile for ${name}`, "success");
    focusAndHighlightEmployee(id);
}

async function deleteEmployee(id) {
    if (!requireEditorAction()) return false;
    if (document.body.classList.contains("role-viewer")) return false;

    const employeeToDelete = employees.find(e => e.id === id);
    if (!employeeToDelete) return false;

    if (!confirm(`Delete employee "${employeeToDelete.name}"? Assigned positions will remain vacant.`)) {
        return false;
    }

    const employeesSnapshot = structuredClone(employees);
    const positionsSnapshot = structuredClone(positions);
    const collapsedNodesSnapshot = new Set(collapsedNodes);
    const operationCollapsedNodesByScopeSnapshot = new Map(
        [...operationCollapsedNodesByScope].map(([scope, ids]) => [scope, new Set(ids)])
    );
    const operationRootPositionIdSnapshot = operationRootPositionId;
    const linkedPositionIds = positions
        .filter(position => position.employeeId === id)
        .map(position => position.id);

    employees = employees
        .filter(employee => employee.id !== id)
        .map(employee => employee.managerId === id
            ? { ...employee, managerId: null }
            : employee);
    positions = EmployeeDirectory.detachEmployeeFromPositions(id, positions);
    linkedPositionIds.forEach(positionId => collapsedNodes.delete(positionId));
    linkedPositionIds.forEach(positionId => {
        operationCollapsedNodesByScope.forEach(ids => ids.delete(positionId));
    });

    const saveSafely = async save => {
        try {
            return await save();
        } catch (error) {
            console.error("Unexpected persistence error while deleting an employee.", error);
            return false;
        }
    };
    const [employeesSaved, positionsSaved, preferencesSaved] = await Promise.all([
        saveSafely(saveData),
        saveSafely(savePositions),
        saveSafely(savePreferences)
    ]);

    if (!employeesSaved || !positionsSaved || !preferencesSaved) {
        employees = employeesSnapshot;
        positions = positionsSnapshot;
        collapsedNodes = collapsedNodesSnapshot;
        operationCollapsedNodesByScope = operationCollapsedNodesByScopeSnapshot;
        operationRootPositionId = operationRootPositionIdSnapshot;
        saveLocalBackup();
        saveLocalPositionsBackup();
        try {
            localStorage.setItem("hr_org_preferences", JSON.stringify(getPreferencesPayload()));
        } catch (error) {
            console.warn("Failed to restore preferences in localStorage:", error);
        }

        await Promise.allSettled([
            employeesSaved ? saveData() : Promise.resolve(false),
            positionsSaved ? savePositions() : Promise.resolve(false),
            preferencesSaved ? savePreferences() : Promise.resolve(false)
        ]);

        renderAll();
        renderPositionsList();
        showNotification("Could not delete employee; changes were restored.", "error");
        return false;
    }

    renderAll();
    renderPositionsList();
    showNotification(`Deleted employee: ${employeeToDelete.name}`, "info");
    return true;
}

/* Helpers */

// Helper to get descendant IDs to prevent cyclical structures
function getDescendantIds(employeeId) {
    const descendants = [];
    const queue = [employeeId];
    
    while (queue.length > 0) {
        const currentId = queue.shift();
        employees.forEach(emp => {
            if (emp.managerId === currentId) {
                descendants.push(emp.id);
                queue.push(emp.id);
            }
        });
    }
    
    return descendants;
}

// Generate initials for avatar circles
function getInitials(name) {
    if (!name) return "";
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
        return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
}

// Class matching for styling badges in CSS
function getDeptClass(dept) {
    if (!dept) return "dept-generic";
    const d = dept.toLowerCase().trim();
    if (d.includes("engineering") || d.includes("developer") || d.includes("tech")) return "dept-engineering";
    if (d.includes("hr") || d.includes("human")) return "dept-hr";
    if (d.includes("design") || d.includes("ux") || d.includes("creative")) return "dept-design";
    if (d.includes("marketing") || d.includes("mktg") || d.includes("growth")) return "dept-marketing";
    if (d.includes("sales") || d.includes("biz")) return "dept-sales";
    if (d.includes("exec") || d.includes("ceo") || d.includes("president") || d.includes("chief")) return "dept-exec";
    return "dept-generic";
}

// Hex colors matching dept for avatars
function getDeptColor(dept) {
    if (!dept) return "#64748b"; // default slate
    const d = dept.toLowerCase().trim();
    if (d.includes("engineering") || d.includes("developer") || d.includes("tech")) return "#3b82f6"; // blue
    if (d.includes("hr") || d.includes("human")) return "#10b981"; // emerald
    if (d.includes("design") || d.includes("ux") || d.includes("creative")) return "#8b5cf6"; // purple
    if (d.includes("marketing") || d.includes("mktg") || d.includes("growth")) return "#ec4899"; // pink
    if (d.includes("sales") || d.includes("biz")) return "#f59e0b"; // amber
    if (d.includes("exec") || d.includes("ceo") || d.includes("president") || d.includes("chief")) return "#0f172a"; // dark slate
    
    // Generate a random-ish hash-based aesthetic color if department is custom
    const colors = ["#0ea5e9", "#f43f5e", "#14b8a6", "#f97316", "#84cc16", "#a855f7"];
    let hash = 0;
    for (let i = 0; i < dept.length; i++) {
        hash = dept.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash) % colors.length;
    return colors[index];
}

// Simple HTML escaping helper (coerced safely to string)
function escapeHTML(str) {
    if (str === null || str === undefined) return "";
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// Toast Notifications System
function showNotification(message, type = "info") {
    const container = document.getElementById("notification-container");
    const toast = document.createElement("div");
    toast.className = `notification ${type}`;
    
    let iconName = "info";
    if (type === "success") iconName = "check-circle";
    if (type === "error") iconName = "alert-triangle";
    
    toast.innerHTML = `
        <i data-lucide="${iconName}"></i>
        <span>${escapeHTML(message)}</span>
    `;
    
    container.appendChild(toast);
    refreshDisplayModeIcons();
    
    // Animating slide-in
    setTimeout(() => {
        toast.classList.add("active");
    }, 10);
    
    // Auto remove toast after 3 seconds
    setTimeout(() => {
        toast.classList.remove("active");
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

// Drag and Drop Global State & Handlers
let draggedId = null;

let activeDragCard = null;
let dragGrabOffsetX = 0;
let dragGrabOffsetY = 0;
let dragStartClientX = 0;
let dragStartClientY = 0;
let dragPointerCaptured = false;
let cardDragMoved = false;
let dragPointerId = null;
let draggedPositionIds = [];
let dragStartCoordinates = new Map();
let suppressedCombineDropTargetIds = new Set();

function getDragStartCoordinates(position, card) {
    if (!position) return null;

    const renderedX = toNullableInteger(position.renderX);
    const renderedY = toNullableInteger(position.renderY);
    if (renderedX !== null && renderedY !== null) {
        return { x: renderedX, y: renderedY };
    }

    const manualCoordinates = getManualPositionCoordinates(position);
    if (manualCoordinates) return { ...manualCoordinates };

    const domX = toNullableInteger(card?.style?.left);
    const domY = toNullableInteger(card?.style?.top);
    if (domX !== null && domY !== null) {
        return { x: domX, y: domY };
    }

    const offsetX = toNullableInteger(card?.offsetLeft);
    const offsetY = toNullableInteger(card?.offsetTop);
    return offsetX !== null && offsetY !== null
        ? { x: offsetX, y: offsetY }
        : null;
}

function clearAlignmentGuides() {
    if (alignmentGuidesOverlay) alignmentGuidesOverlay.innerHTML = "";
}

function clearCombineDropZones() {
    if (combineDropZonesOverlay) combineDropZonesOverlay.innerHTML = "";
    suppressedCombineDropTargetIds.clear();
}

function renderCombineDropZones(draggedPosition) {
    clearCombineDropZones();
    if (!chartStructuralActionsAllowed()) return;
    if (!combineDropZonesOverlay || !draggedPosition) return;

    const draggedEmployee = getAssignedEmployee(draggedPosition);
    if (!draggedEmployee) return;

    positions.forEach(candidate => {
        if (candidate.id === draggedPosition.id) return;
        const candidateEmployee = getAssignedEmployee(candidate);
        if (!candidateEmployee || !samePerson(draggedEmployee, candidateEmployee)) return;

        const candidateCard = document.querySelector(`.node-card.absolute-card[data-id="${candidate.id}"]`);
        if (!candidateCard || candidateCard.offsetWidth === 0 || candidateCard.offsetHeight === 0) return;

        const rect = getCanvasLocalRect(candidateCard);
        const zone = document.createElement("div");
        zone.className = "combine-drop-zone";
        zone.dataset.positionId = String(candidate.id);
        zone.style.left = `${rect.x}px`;
        zone.style.top = `${rect.y}px`;
        zone.style.width = `${rect.width}px`;
        zone.style.height = `${rect.height}px`;
        zone.innerHTML = `
            <span>รวมกับ</span>
            <strong>${escapeHTML(getPositionTitle(candidate))}</strong>
        `;
        combineDropZonesOverlay.appendChild(zone);
    });
}

function captureStartingCombineDropTargets(card) {
    suppressedCombineDropTargetIds.clear();
    if (!card) return;

    const cardRect = card.getBoundingClientRect();
    const cardCenterX = cardRect.left + cardRect.width / 2;
    const cardCenterY = cardRect.top + cardRect.height / 2;

    document.querySelectorAll(".combine-drop-zone").forEach(zone => {
        const zoneRect = zone.getBoundingClientRect();
        const positionId = parseInt(zone.dataset.positionId, 10);
        if (!Number.isInteger(positionId)) return;

        const decision = AlignmentAssist.getCombineDropDecision({
            distance: Math.hypot(
                cardCenterX - (zoneRect.left + zoneRect.width / 2),
                cardCenterY - (zoneRect.top + zoneRect.height / 2)
            ),
            targetWidth: zoneRect.width,
            targetHeight: zoneRect.height
        });
        if (decision.active) suppressedCombineDropTargetIds.add(positionId);
    });
}

function createAlignmentSvgElement(name, attributes = {}) {
    const element = document.createElementNS("http://www.w3.org/2000/svg", name);
    Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, String(value)));
    return element;
}

function renderAlignmentMeasurementSegment(measurement, y, label) {
    if (!alignmentGuidesOverlay || !measurement || measurement.to - measurement.from < 12) return;

    const group = createAlignmentSvgElement("g", { class: "alignment-measurement" });
    group.appendChild(createAlignmentSvgElement("line", {
        x1: measurement.from,
        y1: y,
        x2: measurement.to,
        y2: y,
        class: "alignment-measure-line"
    }));
    [measurement.from, measurement.to].forEach(x => {
        group.appendChild(createAlignmentSvgElement("line", {
            x1: x,
            y1: y - 5,
            x2: x,
            y2: y + 5,
            class: "alignment-measure-tick"
        }));
    });

    const centerX = (measurement.from + measurement.to) / 2;
    const labelWidth = Math.max(48, label.length * 7 + 16);
    group.appendChild(createAlignmentSvgElement("rect", {
        x: centerX - labelWidth / 2,
        y: y - 24,
        width: labelWidth,
        height: 18,
        rx: 9,
        class: "alignment-measure-label-bg"
    }));
    const text = createAlignmentSvgElement("text", {
        x: centerX,
        y: y - 15,
        class: "alignment-measure-label"
    });
    text.textContent = label;
    group.appendChild(text);
    alignmentGuidesOverlay.appendChild(group);
}

function renderAlignmentGuides(snapResult) {
    clearAlignmentGuides();
    if (!alignmentGuidesOverlay || !snapResult) return;

    updateCanvasBounds();
    (snapResult.guides || []).forEach(guide => {
        const attributes = guide.axis === "x"
            ? { x1: guide.value, y1: guide.start, x2: guide.value, y2: guide.end }
            : { x1: guide.start, y1: guide.value, x2: guide.end, y2: guide.value };
        alignmentGuidesOverlay.appendChild(createAlignmentSvgElement("line", {
            ...attributes,
            class: `alignment-guide-line${guide.kind === "grid" ? " is-grid" : ""}`
        }));
    });

    const measurement = snapResult.measurement;
    if (!measurement) return;
    if (measurement.left) {
        renderAlignmentMeasurementSegment(
            measurement.left,
            measurement.y,
            measurement.equal ? `Equal ${measurement.left.gap}px` : `${measurement.left.gap}px`
        );
    }
    if (measurement.right) {
        renderAlignmentMeasurementSegment(measurement.right, measurement.y, `${measurement.right.gap}px`);
    }
}

function getAlignmentCandidateBounds(position) {
    const card = document.querySelector(`.node-card.absolute-card[data-id="${position.id}"]`);
    if (!card || card.offsetWidth === 0 || card.offsetHeight === 0) return null;

    const coordinates = getRenderedPositionCoordinates(position);
    return {
        id: position.id,
        x: coordinates.x,
        y: coordinates.y,
        width: card.offsetWidth,
        height: card.offsetHeight
    };
}

function handleCardDragStart(e) {
    if (isLayoutEditingBlocked()) return;
    if (!requireEditorAction()) return;
    if (activeDragCard || !e.isPrimary || e.button !== 0 || isPresentationMode) return;
    if (e.target.closest(".node-toggle-btn") || e.target.closest("input") || e.target.closest("a")) return;
    
    const card = e.currentTarget;
    const id = Number(card.dataset.id);
    const position = positions.find(position => position.id === id);
    if (!position) return;
    draggedId = id;

    const groupedOverviewDragPositionIds = isOverallView()
        ? OverviewGroupConsumer.getGroupedDragPositionIds(positions, currentChartRenderContext, draggedId)
        : null;
    draggedPositionIds = groupedOverviewDragPositionIds
        ?? OrgHierarchy.getDescendantPositionIds(positions, draggedId);
    dragStartCoordinates = new Map();
    draggedPositionIds.forEach(positionId => {
        const draggedPosition = positions.find(candidate => candidate.id === positionId);
        const displayPositionId = currentChartRenderContext?.realToDisplayId.get(positionId) ?? positionId;
        const startCard = positionId === draggedId
            ? card
            : document.querySelector(`.node-card.absolute-card[data-id="${displayPositionId}"]`);
        const startCoordinates = getDragStartCoordinates(draggedPosition, startCard);
        if (startCoordinates) {
            dragStartCoordinates.set(positionId, startCoordinates);
        }
    });

    if (!dragStartCoordinates.has(draggedId)) {
        draggedPositionIds = [];
        dragStartCoordinates.clear();
        activeDragCard = null;
        draggedId = null;
        clearCombineDropZones();
        return;
    }

    activeDragCard = card;
    dragPointerId = e.pointerId;
    card.addEventListener("lostpointercapture", handleCardDragEnd);
    clearAlignmentGuides();

    const rootStart = dragStartCoordinates.get(draggedId);
    dragStartClientX = e.clientX;
    dragStartClientY = e.clientY;
    dragPointerCaptured = false;
    cardDragMoved = false;
    dragGrabOffsetX = (e.clientX / currentScale) - rootStart.x;
    dragGrabOffsetY = (e.clientY / currentScale) - rootStart.y;
    window.addEventListener("pointermove", handleCardDragMove);
    window.addEventListener("pointerup", handleCardDragEnd);
    window.addEventListener("pointercancel", handleCardDragEnd);
}

function handleCardDragMove(e) {
    if (isLayoutEditingBlocked()) return;
    if (!activeDragCard || e.pointerId !== dragPointerId || !activeDragCard.isConnected || isPresentationMode) return;

    if (!cardDragMoved) {
        const distance = Math.hypot(e.clientX - dragStartClientX, e.clientY - dragStartClientY);
        if (distance < 8) return;
        cardDragMoved = true;
        suppressChartClick = true;
        activeDragCard.classList.add("dragging");
        if (chartStructuralActionsAllowed()) {
            renderCombineDropZones(positions.find(position => position.id === draggedId));
            captureStartingCombineDropTargets(activeDragCard);
        }
    }

    if (!dragPointerCaptured) {
        try {
            activeDragCard.setPointerCapture(e.pointerId);
            dragPointerCaptured = true;
        } catch (err) {}
    }

    const rootStart = dragStartCoordinates.get(draggedId);
    if (!rootStart) return;

    const newX = Math.round(e.clientX / currentScale - dragGrabOffsetX);
    const newY = Math.round(e.clientY / currentScale - dragGrabOffsetY);

    // Magnetic snap (ดูดล็อคเป็นขั้นๆ) - Snap to other positions' X and Y if within 25px
    const draggedIds = new Set(draggedPositionIds);
    const alignmentCandidates = positions
        .filter(position => !draggedIds.has(position.id))
        .map(getAlignmentCandidateBounds)
        .filter(Boolean);
    const snapResult = AlignmentAssist.findSnap({
        bounds: {
            id: draggedId,
            x: newX,
            y: newY,
            width: activeDragCard.offsetWidth || 240,
            height: activeDragCard.offsetHeight || 120
        },
        candidates: alignmentCandidates
    });
    const snappedX = snapResult.x;
    const snappedY = snapResult.y;

    const deltaX = snappedX - rootStart.x;
    const deltaY = snappedY - rootStart.y;

    draggedPositionIds.forEach(positionId => {
        const subtreePosition = positions.find(candidate => candidate.id === positionId);
        const start = dragStartCoordinates.get(positionId);
        if (!subtreePosition || !start) return;

        subtreePosition.renderX = Math.round(start.x + deltaX);
        subtreePosition.renderY = Math.round(start.y + deltaY);

        const subtreeCard = document.querySelector(`.node-card.absolute-card[data-id="${positionId}"]`);
        if (subtreeCard) {
            subtreeCard.style.left = `${subtreePosition.renderX}px`;
            subtreeCard.style.top = `${subtreePosition.renderY}px`;
        }
    });

    renderAlignmentGuides(snapResult);

    // Check the stationary drop zones captured before the subtree started moving.
    let currentDropTargetId = null;
    if (activeDragCard) {
        const draggedRect = activeDragCard.getBoundingClientRect();
        const draggedCenterX = draggedRect.left + draggedRect.width / 2;
        const draggedCenterY = draggedRect.top + draggedRect.height / 2;

        document.querySelectorAll(".combine-drop-zone").forEach(zone => {
            const zoneRect = zone.getBoundingClientRect();
            const distance = Math.hypot(
                draggedCenterX - (zoneRect.left + zoneRect.width / 2),
                draggedCenterY - (zoneRect.top + zoneRect.height / 2)
            );
            const positionId = parseInt(zone.dataset.positionId, 10);
            const decision = AlignmentAssist.getCombineDropDecision({
                distance,
                targetWidth: zoneRect.width,
                targetHeight: zoneRect.height,
                suppressed: suppressedCombineDropTargetIds.has(positionId)
            });

            if (!decision.suppressed) {
                suppressedCombineDropTargetIds.delete(positionId);
            }

            zone.classList.toggle("is-active", decision.active);
            if (decision.active && Number.isInteger(positionId)) {
                currentDropTargetId = positionId;
            }
        });
    }

    dragDropCombineTargetId = currentDropTargetId;

    requestConnectionDraw();
}

function handleCardDragEnd(e) {
    if (!activeDragCard || e.pointerId !== dragPointerId) return;
    if (e.type === "lostpointercapture" && e.target !== activeDragCard) return;
    window.removeEventListener("pointermove", handleCardDragMove);
    window.removeEventListener("pointerup", handleCardDragEnd);
    window.removeEventListener("pointercancel", handleCardDragEnd);
    activeDragCard.removeEventListener("lostpointercapture", handleCardDragEnd);
    if (dragPointerCaptured) {
        try { activeDragCard.releasePointerCapture(dragPointerId); } catch {}
    }
    activeDragCard.classList.remove("dragging");

    const commit = cardDragMoved && e.type === "pointerup" && activeDragCard.isConnected
        && !isLayoutEditingBlocked() && !isPresentationMode;
    const combineTargetId = dragDropCombineTargetId;
    const sourceId = draggedId;
    let combineEmployee = null;
    if (commit && combineTargetId !== null && chartStructuralActionsAllowed()
        && combineTargetId !== sourceId && positions.some(p => p.id === combineTargetId)) {
        combineEmployee = getAssignedEmployee(positions.find(p => p.id === sourceId));
    }

    if (cardDragMoved && activeDragCard.isConnected) {
        draggedPositionIds.forEach(positionId => {
            const movedPosition = positions.find(p => p.id === positionId);
            const start = dragStartCoordinates.get(positionId);
            if (!movedPosition || !start) return;
            if (!commit || combineEmployee) {
                movedPosition.renderX = start.x;
                movedPosition.renderY = start.y;
                const card = document.querySelector(`.node-card.absolute-card[data-id="${positionId}"]`);
                if (card) {
                    card.style.left = `${start.x}px`;
                    card.style.top = `${start.y}px`;
                }
                return;
            }
            const renderedCoordinates = getRenderedPositionCoordinates(movedPosition);
            if (isOverallView()) {
                movedPosition.x = renderedCoordinates.x;
                movedPosition.y = renderedCoordinates.y;
                movedPosition.isManual = true;
            } else {
                const manualLayouts = normalizeManualLayouts(movedPosition.manualLayouts);
                manualLayouts[getActiveStorageScopeKey()] = {
                    x: renderedCoordinates.x,
                    y: renderedCoordinates.y
                };
                movedPosition.manualLayouts = manualLayouts;
            }
        });
        if (!commit || combineEmployee) requestConnectionDraw();
    }
    activeDragCard = null;
    dragDropCombineTargetId = null;
    draggedPositionIds = [];
    dragStartCoordinates.clear();
    clearAlignmentGuides();
    clearCombineDropZones();
    draggedId = null;
    dragPointerId = null;
    dragPointerCaptured = false;
    cardDragMoved = false;

    if (combineEmployee) openCombinePositionsModal(combineEmployee.id, [combineTargetId, sourceId]);
    else if (commit) latestPositionsSavePromise = savePositions();
}

async function restoreSavedLayout() {
    if (isLayoutEditingBlocked()) return;
    await latestPositionsSavePromise;
    await loadPositions();
    renderTree();
}

// Run application on load
// Run application on load
window.addEventListener("DOMContentLoaded", () => {
    restoreWorkspaceDisplayState();
    setupAuthListeners();
    startApplication();
    
    const treeResizeObserver = new ResizeObserver(() => {
        requestConnectionDraw();
    });
    treeResizeObserver.observe(treeContainer);
});

/* Canvas Annotations (Frames & Free Texts) Logic */

let annotations = [];
let annotationHistory = [];
let annotationRedoHistory = [];

const ANNOTATIONS_API_URL = "/api/annotations";
const ANNOTATION_DEFAULT_COLOR = "#4f46e5";
const ANNOTATION_DEFAULT_FONT_SIZE = 15;
const ANNOTATION_MIN_FONT_SIZE = 12;
const ANNOTATION_MAX_FONT_SIZE = 2000;
const ANNOTATION_MIN_WIDTH = 120;
const ANNOTATION_MAX_WIDTH = 20000;
const ANNOTATION_MIN_HEIGHT = 80;
const ANNOTATION_MAX_HEIGHT = 10000;
let selectedAnnotationId = null;

function normalizeAnnotationChartMode(value) {
    return value === "future" ? "future" : "current";
}

function getAnnotationChartMode(annotation) {
    return normalizeAnnotationChartMode(annotation?.chartMode);
}

function normalizeAnnotationsList(value) {
    if (!Array.isArray(value)) return [];
    return value
        .filter(annotation => annotation && typeof annotation === "object")
        .map(annotation => ({
            ...annotation,
            chartMode: getAnnotationChartMode(annotation)
        }));
}

function getVisibleAnnotations() {
    return annotations.filter(annotation =>
        (annotation.department || "All") === selectedDept
        && getAnnotationChartMode(annotation) === chartMode
    );
}

function normalizeAnnotationColor(value) {
    const color = String(value || "").trim();
    return /^#[0-9a-f]{6}$/i.test(color) ? color.toLowerCase() : ANNOTATION_DEFAULT_COLOR;
}

function getAnnotationColor(annotation) {
    return normalizeAnnotationColor(annotation?.color);
}

function getAnnotationLocked(annotation) {
    return annotation?.locked === true;
}

function getAnnotationNumber(annotation, property, fallback, min, max) {
    const value = Number(annotation?.[property]);
    if (!Number.isFinite(value)) return fallback;
    return Math.min(max, Math.max(min, Math.round(value)));
}

function getAnnotationFontSize(annotation) {
    return getAnnotationNumber(annotation, "fontSize", ANNOTATION_DEFAULT_FONT_SIZE, ANNOTATION_MIN_FONT_SIZE, ANNOTATION_MAX_FONT_SIZE);
}

function getAnnotationDimension(annotation, property, fallback, min, max) {
    return getAnnotationNumber(annotation, property, fallback, min, max);
}

function getAnnotationFillColor(color, opacity = 8) {
    const normalized = normalizeAnnotationColor(color);
    const red = parseInt(normalized.slice(1, 3), 16);
    const green = parseInt(normalized.slice(3, 5), 16);
    const blue = parseInt(normalized.slice(5, 7), 16);
    const value = Number(opacity ?? 8);
    const alpha = Number.isFinite(value) ? Math.min(100, Math.max(0, value)) / 100 : 0.08;
    return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
}

function getSelectedAnnotation() {
    return annotations.find(annotation => annotation.id === selectedAnnotationId) || null;
}

function selectAnnotation(id) {
    selectedAnnotationId = id;
    document.querySelectorAll(".annotation-card, .annotation-text-wrapper").forEach(element => {
        element.classList.toggle("selected", element.dataset.id === id);
    });
    updateAnnotationToolbarButtons();
}

function updateAnnotationStyleControls() {
    const borderInput = document.getElementById("annotation-border-opacity");
    const borderOutput = document.getElementById("annotation-border-opacity-value");
    const opacityInput = document.getElementById("annotation-opacity");
    const opacityOutput = document.getElementById("annotation-opacity-value");
    const controls = document.getElementById("annotation-style-controls");
    const colorInput = document.getElementById("annotation-color-picker");
    const fontSizeInput = document.getElementById("annotation-font-size");
    const widthInput = document.getElementById("annotation-width");
    const heightInput = document.getElementById("annotation-height");
    const selected = getSelectedAnnotation();
    const hasSelection = Boolean(selected);
    const editingBlocked = isLayoutEditingBlocked();
    if (borderInput) {
        borderInput.disabled = !selected || selected.type !== "frame" || editingBlocked;
        borderInput.value = getAnnotationNumber({ borderOpacity: selected?.borderOpacity ?? 100 }, "borderOpacity", 100, 0, 100);
        if (borderOutput) borderOutput.textContent = `${borderInput.value}%`;
    }
    if (opacityInput) {
        opacityInput.disabled = !selected || selected.type !== "frame" || editingBlocked;
        opacityInput.value = getAnnotationNumber({ fillOpacity: selected?.fillOpacity ?? 8 }, "fillOpacity", 8, 0, 100);
        if (opacityOutput) opacityOutput.textContent = `${opacityInput.value}%`;
    }

    if (controls) {
        controls.classList.toggle("has-selection", hasSelection);
        controls.dataset.annotationType = selected?.type || "";
    }
    if (colorInput) {
        colorInput.disabled = !hasSelection || editingBlocked;
        colorInput.value = selected ? getAnnotationColor(selected) : ANNOTATION_DEFAULT_COLOR;
    }
    if (fontSizeInput) {
        fontSizeInput.disabled = !selected || selected.type !== "text" || editingBlocked;
        fontSizeInput.value = selected ? getAnnotationFontSize(selected) : ANNOTATION_DEFAULT_FONT_SIZE;
    }
    if (widthInput) {
        widthInput.disabled = !selected || selected.type !== "frame" || editingBlocked;
        widthInput.value = selected
            ? getAnnotationDimension(selected, "width", 240, ANNOTATION_MIN_WIDTH, ANNOTATION_MAX_WIDTH)
            : 240;
    }
    if (heightInput) {
        heightInput.disabled = !selected || selected.type !== "frame" || editingBlocked;
        heightInput.value = selected
            ? getAnnotationDimension(selected, "height", 160, ANNOTATION_MIN_HEIGHT, ANNOTATION_MAX_HEIGHT)
            : 160;
    }
}

function applySelectedAnnotationStyle(changes) {
    if (!requireEditorAction()) return;
    if (isLayoutEditingBlocked()) return;
    const annotation = getSelectedAnnotation();
    if (!annotation) return;

    const nextChanges = {};
    if (Object.prototype.hasOwnProperty.call(changes, "borderOpacity") && annotation.type === "frame") {
        const value = Number(changes.borderOpacity);
        if (Number.isFinite(value)) nextChanges.borderOpacity = Math.min(100, Math.max(0, Math.round(value)));
    }
    if (Object.prototype.hasOwnProperty.call(changes, "fillOpacity") && annotation.type === "frame") {
        const value = Number(changes.fillOpacity);
        if (Number.isFinite(value)) nextChanges.fillOpacity = Math.min(100, Math.max(0, Math.round(value)));
    }
    if (Object.prototype.hasOwnProperty.call(changes, "color")) {
        nextChanges.color = normalizeAnnotationColor(changes.color);
    }
    if (Object.prototype.hasOwnProperty.call(changes, "fontSize") && annotation.type === "text") {
        const fontSize = Number(changes.fontSize);
        if (Number.isFinite(fontSize)) {
            nextChanges.fontSize = Math.min(ANNOTATION_MAX_FONT_SIZE, Math.max(ANNOTATION_MIN_FONT_SIZE, Math.round(fontSize)));
        }
    }
    if (Object.prototype.hasOwnProperty.call(changes, "width") && annotation.type === "frame") {
        const width = Number(changes.width);
        if (Number.isFinite(width)) {
            nextChanges.width = Math.min(ANNOTATION_MAX_WIDTH, Math.max(ANNOTATION_MIN_WIDTH, Math.round(width)));
        }
    }
    if (Object.prototype.hasOwnProperty.call(changes, "height") && annotation.type === "frame") {
        const height = Number(changes.height);
        if (Number.isFinite(height)) {
            nextChanges.height = Math.min(ANNOTATION_MAX_HEIGHT, Math.max(ANNOTATION_MIN_HEIGHT, Math.round(height)));
        }
    }

    const hasChanges = Object.entries(nextChanges).some(([key, value]) => annotation[key] !== value);
    if (!hasChanges) return;

    pushAnnotationHistory();
    Object.assign(annotation, nextChanges);
    renderAnnotations();
    saveAnnotations();
}

async function loadAnnotations() {
    try {
        const response = await authenticatedFetch(ANNOTATIONS_API_URL);
        if (!response.ok) {
            throw new Error(`Server responded with ${response.status}`);
        }
        annotations = await response.json();
        annotations = normalizeAnnotationsList(annotations);
        recordConfirmedMutationState("annotations");
    } catch (err) {
        console.warn("Failed to load annotations from database, falling back to local storage", err);
        const local = localStorage.getItem("hr_org_annotations");
        if (local) {
            try {
                annotations = JSON.parse(local);
                annotations = normalizeAnnotationsList(annotations);
                recordConfirmedMutationState("annotations");
            } catch (e) {
                annotations = [];
            }
        }
    }
    if (!confirmedMutationState.has("annotations")) {
        recordConfirmedMutationState("annotations");
    }
    renderAnnotations();
}

async function saveAnnotations() {
    if (!requireEditorAction({ notify: false })) {
        restoreConfirmedMutationState("annotations");
        return false;
    }
    // The endpoint replaces the complete list. Keep rapid edits in gesture order.
    const snapshot = cloneMutationState(annotations);
    const sequence = ++annotationSaveSequence;
    writeMutationBackup("annotations", snapshot);
    const run = () => persistAnnotations(snapshot, sequence);
    const save = annotationSaveQueue.then(run, run);
    annotationSaveQueue = save.catch(() => false);
    return save;
}

let annotationSaveQueue = Promise.resolve(true);
let annotationSaveSequence = 0;

async function persistAnnotations(snapshot, sequence) {
    if (!requireEditorAction({ notify: false })) {
        restoreConfirmedMutationState("annotations");
        return false;
    }
    setSyncStatus("saving");
    let response = null;
    try {
        response = await authenticatedFetch(ANNOTATIONS_API_URL, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(snapshot)
        });
        if (!response.ok) throw new Error(`Server responded with ${response.status}`);
        recordConfirmedMutationState("annotations", snapshot);
        setSyncStatus("success");
        return true;
    } catch (err) {
        if (sequence === annotationSaveSequence) {
            if (!restoreRejectedMutation("annotations", response)) {
                showNotification("บันทึกข้อความหรือกรอบไม่สำเร็จ โปรดตรวจสอบการเชื่อมต่อก่อนแก้ไขต่อ", "error");
            }
        }
        console.error("Failed to save annotations to database", err);
        setSyncStatus("error");
        return false;
    }
}

function pushAnnotationHistory() {
    annotationHistory.push(JSON.stringify(annotations));
    annotationRedoHistory = []; // clear redo on new action
    updateAnnotationToolbarButtons();
}

function undoAnnotation() {
    if (!requireEditorAction()) return;
    if (isLayoutEditingBlocked()) return;
    if (annotationHistory.length === 0) return;
    const currentState = JSON.stringify(annotations);
    annotationRedoHistory.push(currentState);
    
    const prev = annotationHistory.pop();
    annotations = JSON.parse(prev);
    renderAnnotations();
    saveAnnotations();
    updateAnnotationToolbarButtons();
}

function redoAnnotation() {
    if (!requireEditorAction()) return;
    if (isLayoutEditingBlocked()) return;
    if (annotationRedoHistory.length === 0) return;
    const currentState = JSON.stringify(annotations);
    annotationHistory.push(currentState);
    
    const next = annotationRedoHistory.pop();
    annotations = JSON.parse(next);
    renderAnnotations();
    saveAnnotations();
    updateAnnotationToolbarButtons();
}

function updateAnnotationToolbarButtons() {
    const btnUndo = document.getElementById("tool-undo");
    const btnRedo = document.getElementById("tool-redo");
    const btnDeleteSelected = document.getElementById("tool-delete-selected");
    const btnToggleLock = document.getElementById("tool-toggle-lock");
    const selected = getSelectedAnnotation();
    const isLocked = getAnnotationLocked(selected);
    const editingBlocked = isLayoutEditingBlocked();
    const btnAddFrame = document.getElementById("tool-add-frame");
    const btnAddText = document.getElementById("tool-add-text");
    const btnClear = document.getElementById("tool-clear");

    if (btnAddFrame) btnAddFrame.disabled = editingBlocked;
    if (btnAddText) btnAddText.disabled = editingBlocked;
    if (btnClear) btnClear.disabled = editingBlocked;
    if (btnUndo) btnUndo.disabled = editingBlocked || annotationHistory.length === 0;
    if (btnRedo) btnRedo.disabled = editingBlocked || annotationRedoHistory.length === 0;
    if (btnDeleteSelected) btnDeleteSelected.disabled = editingBlocked || !selected;
    if (btnToggleLock) {
        btnToggleLock.disabled = editingBlocked || !selected;
        btnToggleLock.title = isLocked ? "Unlock Selected" : "Lock Selected";
        btnToggleLock.setAttribute("aria-label", btnToggleLock.title);
        btnToggleLock.setAttribute("aria-pressed", String(isLocked));
        btnToggleLock.innerHTML = '<i data-lucide="' + (isLocked ? "lock-open" : "lock") + '"></i>';
    }
    if (window.lucide) window.lucide.createIcons();
    updateAnnotationStyleControls();
}

let activeAnnotationGesture = null;

function renderAnnotations() {
    const container = document.getElementById("annotations-container");
    if (!container) return;
    const canEditAnnotations = workspaceEditing && canEditHr();

    const visibleAnnotations = getVisibleAnnotations();
    const layoutEditingBlocked = isLayoutEditingBlocked();
    if (selectedAnnotationId && !visibleAnnotations.some(annotation => annotation.id === selectedAnnotationId)) {
        selectedAnnotationId = null;
    }
    
    container.innerHTML = "";

    const filteredAnnots = visibleAnnotations;
    filteredAnnots.forEach(annot => {
        if (annot.type === "frame") {
            const el = document.createElement("div");
            el.className = `annotation-card${getAnnotationLocked(annot) ? " locked" : ""}`;
            el.dataset.id = annot.id;
            el.style.left = `${annot.x}px`;
            el.style.top = `${annot.y}px`;
            el.style.width = `${getAnnotationDimension(annot, "width", 240, ANNOTATION_MIN_WIDTH, ANNOTATION_MAX_WIDTH)}px`;
            el.style.height = `${getAnnotationDimension(annot, "height", 160, ANNOTATION_MIN_HEIGHT, ANNOTATION_MAX_HEIGHT)}px`;
            el.style.borderColor = getAnnotationColor(annot);
            if (annot.borderOpacity != null) el.style.borderColor = getAnnotationFillColor(annot.color, getAnnotationNumber(annot, "borderOpacity", 100, 0, 100));
            el.style.backgroundColor = getAnnotationFillColor(annot.color, annot.fillOpacity);
            el.classList.toggle("selected", annot.id === selectedAnnotationId);
            
            el.innerHTML = `
                <div class="annotation-header">
                    <div class="annotation-title" spellcheck="false">${escapeHTML(annot.text || "กรอบข้อความ")}</div>
                    <button class="annotation-delete-btn" title="ลบ">&times;</button>
                </div>
                <div class="annotation-content"></div>
                <div class="annotation-resize-handle"></div>
            `;
            
            // Edit title
            const titleEl = el.querySelector(".annotation-title");
            titleEl.contentEditable = String(canEditAnnotations && !getAnnotationLocked(annot));
            if (layoutEditingBlocked) titleEl.contentEditable = "false";
            if (!canEditAnnotations) {
                el.querySelector(".annotation-delete-btn")?.remove();
                el.querySelector(".annotation-resize-handle")?.remove();
                container.appendChild(el);
                return;
            }
            titleEl.addEventListener("blur", () => {
                if (isLayoutEditingBlocked()) return;
                const text = titleEl.innerText.trim();
                if (text !== annot.text) {
                    pushAnnotationHistory();
                    annot.text = text;
                    saveAnnotations();
                }
            });
            titleEl.addEventListener("keydown", (e) => {
                if (e.key === "Enter" && !e.isComposing) {
                    e.preventDefault();
                    titleEl.blur();
                }
            });
            
            // Delete btn
            const deleteButton = el.querySelector(".annotation-delete-btn");
            deleteButton.disabled = layoutEditingBlocked;
            deleteButton.addEventListener("click", (e) => {
                e.stopPropagation();
                if (isLayoutEditingBlocked()) return;
                deleteAnnotation(annot.id);
            });
            
            // Drag listeners
            el.addEventListener("pointerdown", (e) => {
                selectAnnotation(annot.id);
                if (isLayoutEditingBlocked()) return;
                if (e.target.closest(".annotation-resize-handle") || e.target.closest("[contenteditable='true']") || e.target.closest(".annotation-delete-btn")) return;
                if (getAnnotationLocked(annot)) return;
                e.stopPropagation();
                startDragAnnotation(e, annot, el);
            });
            
            // Resize listener
            el.querySelector(".annotation-resize-handle").addEventListener("pointerdown", (e) => {
                e.stopPropagation();
                selectAnnotation(annot.id);
                if (isLayoutEditingBlocked()) return;
                if (getAnnotationLocked(annot)) return;
                startResizeAnnotation(e, annot, el);
            });
            
            container.appendChild(el);
        } else if (annot.type === "text") {
            const wrapper = document.createElement("div");
            wrapper.className = `annotation-text-wrapper ${annot.id === selectedAnnotationId ? "selected" : ""}${getAnnotationLocked(annot) ? " locked" : ""}`;
            wrapper.dataset.id = annot.id;
            wrapper.style.left = `${annot.x}px`;
            wrapper.style.top = `${annot.y}px`;
            
            const txt = document.createElement("div");
            txt.className = "annotation-text";
            txt.contentEditable = String(canEditAnnotations && !getAnnotationLocked(annot));
            if (layoutEditingBlocked) txt.contentEditable = "false";
            txt.spellcheck = false;
            txt.innerText = annot.text || "ดับเบิ้ลคลิกแก้ไขข้อความ";
            txt.style.color = getAnnotationColor(annot);
            txt.style.fontSize = `${getAnnotationFontSize(annot)}px`;
            
            const del = document.createElement("button");
            del.className = "annotation-text-delete-btn";
            del.innerHTML = "&times;";
            del.title = "ลบ";
            del.disabled = layoutEditingBlocked;
            
            wrapper.appendChild(txt);
            if (!canEditAnnotations) {
                container.appendChild(wrapper);
                return;
            }
            wrapper.appendChild(del);
            if (!layoutEditingBlocked && !getAnnotationLocked(annot)) {
                const grip = document.createElement("span");
                grip.className = "annotation-move-handle";
                grip.title = "ลากเพื่อย้ายข้อความ";
                grip.innerHTML = '<i data-lucide="move"></i>';
                wrapper.appendChild(grip);
            }
            
            // Edit text
            txt.addEventListener("blur", () => {
                if (isLayoutEditingBlocked()) return;
                const text = txt.innerText.trim();
                if (text !== annot.text) {
                    pushAnnotationHistory();
                    annot.text = text;
                    saveAnnotations();
                }
            });
            txt.addEventListener("keydown", (e) => {
                if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
                    e.preventDefault();
                    txt.blur();
                }
            });
            
            // Delete btn
            del.addEventListener("click", (e) => {
                e.stopPropagation();
                if (isLayoutEditingBlocked()) return;
                deleteAnnotation(annot.id);
            });
            
            // Drag listeners
            wrapper.addEventListener("pointerdown", (e) => {
                selectAnnotation(annot.id);
                if (isLayoutEditingBlocked()) return;
                if (e.target.closest(".annotation-text-delete-btn")) return;
                if (txt.contains(e.target) && (e.pointerType !== "mouse" || document.activeElement === txt)) return;
                if (getAnnotationLocked(annot)) return;
                e.stopPropagation();
                startDragAnnotation(e, annot, wrapper);
            });
            
            container.appendChild(wrapper);
        }
    });

    updateAnnotationToolbarButtons();
}

function startDragAnnotation(e, annot, el) {
    if (!requireEditorAction()) return;
    if (isLayoutEditingBlocked() || e.button !== 0 || getAnnotationLocked(annot)) return;
    beginAnnotationGesture(e, annot, el, false);
}

function startResizeAnnotation(e, annot, el) {
    if (!requireEditorAction()) return;
    if (isLayoutEditingBlocked() || e.button !== 0 || getAnnotationLocked(annot)) return;
    beginAnnotationGesture(e, annot, el, true);
}

function beginAnnotationGesture(e, annot, el, resize) {
    if (!e.isPrimary || activeAnnotationGesture) return;
    activeAnnotationGesture = {
        pointerId: e.pointerId, annot, el, resize, x: e.clientX, y: e.clientY,
        width: el.offsetWidth, height: el.offsetHeight, scale: currentScale
    };
    try { el.setPointerCapture(e.pointerId); } catch {}
    el.addEventListener("lostpointercapture", finishAnnotationGesture);
    window.addEventListener("pointermove", moveAnnotationGesture);
    window.addEventListener("pointerup", finishAnnotationGesture);
    window.addEventListener("pointercancel", finishAnnotationGesture);
}

function moveAnnotationGesture(e) {
    const drag = activeAnnotationGesture;
    if (!drag || drag.pointerId !== e.pointerId || isLayoutEditingBlocked()) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.preview && Math.hypot(dx, dy) < 6) return;
    suppressChartClick = true;
    // Keep previews out of history and any writes triggered by another control.
    const { annot, el, scale } = drag;
    if (drag.resize) {
        const width = Math.min(ANNOTATION_MAX_WIDTH, Math.max(ANNOTATION_MIN_WIDTH, Math.round(drag.width + dx / scale)));
        const height = Math.min(ANNOTATION_MAX_HEIGHT, Math.max(ANNOTATION_MIN_HEIGHT, Math.round(drag.height + dy / scale)));
        drag.preview = { width, height };
        el.style.width = `${width}px`;
        el.style.height = `${height}px`;
    } else {
        const x = Math.round(Number(annot.x) + dx / scale), y = Math.round(Number(annot.y) + dy / scale);
        drag.preview = { x, y };
        el.style.left = `${x}px`;
        el.style.top = `${y}px`;
    }
}

function finishAnnotationGesture(e) {
    const drag = activeAnnotationGesture;
    if (!drag || drag.pointerId !== e.pointerId) return;
    const { el, annot, preview } = drag;
    if (e.type === "lostpointercapture" && e.target !== el) return;
    activeAnnotationGesture = null;
    window.removeEventListener("pointermove", moveAnnotationGesture);
    window.removeEventListener("pointerup", finishAnnotationGesture);
    window.removeEventListener("pointercancel", finishAnnotationGesture);
    el.removeEventListener("lostpointercapture", finishAnnotationGesture);
    try { el.releasePointerCapture(e.pointerId); } catch {}
    if (!preview) return;
    if (e.type !== "pointerup" || isLayoutEditingBlocked() || isPresentationMode ||
        !el.isConnected || getAnnotationLocked(annot) || !annotations.includes(annot)) {
        if (drag.resize) {
            el.style.width = `${drag.width}px`;
            el.style.height = `${drag.height}px`;
        } else {
            el.style.left = `${annot.x}px`;
            el.style.top = `${annot.y}px`;
        }
        return;
    }
    if (Object.keys(preview).every(key => annot[key] === preview[key])) return;
    pushAnnotationHistory();
    Object.assign(annot, preview);
    saveAnnotations();
    updateAnnotationStyleControls();
}

function deleteAnnotation(id) {
    if (!requireEditorAction()) return;
    if (isLayoutEditingBlocked()) return;
    pushAnnotationHistory();
    if (selectedAnnotationId === id) selectedAnnotationId = null;
    annotations = annotations.filter(a => a.id !== id);
    renderAnnotations();
    saveAnnotations();
}

function deleteSelectedAnnotation() {
    if (isLayoutEditingBlocked()) return;
    if (!selectedAnnotationId) return;
    deleteAnnotation(selectedAnnotationId);
}

function toggleSelectedAnnotationLock() {
    if (!requireEditorAction()) return;
    if (isLayoutEditingBlocked()) return;
    const annotation = getSelectedAnnotation();
    if (!annotation) return;

    pushAnnotationHistory();
    annotation.locked = !getAnnotationLocked(annotation);
    renderAnnotations();
    saveAnnotations();
}

let annotationListenersInitialized = false;

function setupAnnotationListeners() {
    if (!canEditHr()) return;
    if (annotationListenersInitialized) return;
    annotationListenersInitialized = true;
    const borderInput = document.getElementById("annotation-border-opacity");
    borderInput?.addEventListener("input", e => {
        if (!canEditHr() || isLayoutEditingBlocked()) return;
        const selected = getSelectedAnnotation();
        if (!selected || selected.type !== "frame") return;
        document.getElementById("annotation-border-opacity-value").textContent = `${e.target.value}%`;
        document.querySelectorAll(".annotation-card").forEach(card => {
            if (card.dataset.id === selected.id) card.style.borderColor = getAnnotationFillColor(selected.color, e.target.value);
        });
    });
    borderInput?.addEventListener("change", e => {
        applySelectedAnnotationStyle({ borderOpacity: e.target.value });
    });
    const opacityInput = document.getElementById("annotation-opacity");
    opacityInput?.addEventListener("input", e => {
        if (!canEditHr() || isLayoutEditingBlocked()) return;
        const selected = getSelectedAnnotation();
        if (!selected || selected.type !== "frame") return;
        document.getElementById("annotation-opacity-value").textContent = `${e.target.value}%`;
        document.querySelectorAll(".annotation-card").forEach(card => {
            if (card.dataset.id === selected.id) card.style.backgroundColor = getAnnotationFillColor(selected.color, e.target.value);
        });
    });
    opacityInput?.addEventListener("change", e => {
        applySelectedAnnotationStyle({ fillOpacity: e.target.value });
    });
    const colorInput = document.getElementById("annotation-color-picker");
    const fontSizeInput = document.getElementById("annotation-font-size");
    const widthInput = document.getElementById("annotation-width");
    const heightInput = document.getElementById("annotation-height");

    colorInput?.addEventListener("change", (e) => {
        applySelectedAnnotationStyle({ color: e.target.value });
    });
    fontSizeInput?.addEventListener("change", (e) => {
        applySelectedAnnotationStyle({ fontSize: e.target.value });
    });
    fontSizeInput?.addEventListener("keydown", e => {
        if (e.key === "Enter") {
            e.preventDefault();
            e.target.blur();
        }
    });
    fontSizeInput?.addEventListener("input", (e) => {
        if (!canEditHr() || isLayoutEditingBlocked()) return;
        const selected = getSelectedAnnotation();
        const size = Number(e.target.value);
        if (!selected || selected.type !== "text" || e.target.value === ""
            || !Number.isFinite(size) || size < ANNOTATION_MIN_FONT_SIZE || size > ANNOTATION_MAX_FONT_SIZE) return;
        document.querySelectorAll(".annotation-text-wrapper").forEach(wrapper => {
            if (wrapper.dataset.id === selected.id) wrapper.querySelector(".annotation-text").style.fontSize = `${size}px`;
        });
    });
    // Preview dimensions while typing. Re-rendering on every digit resets the iPad caret.
    function previewSize(input, key, min, max) {
        const selected = getSelectedAnnotation();
        if (isLayoutEditingBlocked() || selected?.type !== "frame") return;
        const value = input.valueAsNumber;
        if (!Number.isFinite(value) || value < min || value > max) return;
        const frame = document.querySelector(".annotation-card.selected");
        if (frame) frame.style[key] = `${Math.round(value)}px`;
    }
    function commitSize(input, key) {
        if (input.value !== "") applySelectedAnnotationStyle({ [key]: input.value });
        else renderAnnotations();
        updateAnnotationStyleControls();
    }
    widthInput?.addEventListener("input", () => previewSize(widthInput, "width", ANNOTATION_MIN_WIDTH, ANNOTATION_MAX_WIDTH));
    widthInput?.addEventListener("change", () => commitSize(widthInput, "width"));
    heightInput?.addEventListener("input", () => previewSize(heightInput, "height", ANNOTATION_MIN_HEIGHT, ANNOTATION_MAX_HEIGHT));
    heightInput?.addEventListener("change", () => commitSize(heightInput, "height"));

    // Toolbar buttons
    document.getElementById("tool-add-frame").addEventListener("click", () => {
        if (!requireEditorAction()) return;
        if (isLayoutEditingBlocked()) return;
        pushAnnotationHistory();
        const id = `annot-${Date.now()}`;
        // Position it centered in current viewport
        const rect = viewport.getBoundingClientRect();
        const centerX = (rect.width / 2 - panX) / currentScale - 120;
        const centerY = (rect.height / 2 - panY) / currentScale - 80;
        
        annotations.push({
            id,
            type: "frame",
            x: Math.round(centerX),
            y: Math.round(centerY),
            width: 240,
            height: 160,
            color: ANNOTATION_DEFAULT_COLOR,
            locked: false,
            text: "กรอบระบุกลุ่มงาน",
            department: selectedDept,
            chartMode
        });
        selectedAnnotationId = id;
        renderAnnotations();
        saveAnnotations();
    });
    
    document.getElementById("tool-add-text").addEventListener("click", () => {
        if (!requireEditorAction()) return;
        if (isLayoutEditingBlocked()) return;
        pushAnnotationHistory();
        const id = `annot-${Date.now()}`;
        const rect = viewport.getBoundingClientRect();
        const centerX = (rect.width / 2 - panX) / currentScale - 80;
        const centerY = (rect.height / 2 - panY) / currentScale - 20;
        
        annotations.push({
            id,
            type: "text",
            x: Math.round(centerX),
            y: Math.round(centerY),
            color: ANNOTATION_DEFAULT_COLOR,
            fontSize: ANNOTATION_DEFAULT_FONT_SIZE,
            locked: false,
            text: "พิมพ์คำอธิบาย...",
            department: selectedDept,
            chartMode
        });
        selectedAnnotationId = id;
        renderAnnotations();
        saveAnnotations();
    });
    
    document.getElementById("tool-undo").addEventListener("click", undoAnnotation);
    document.getElementById("tool-redo").addEventListener("click", redoAnnotation);
    document.getElementById("tool-delete-selected")?.addEventListener("click", deleteSelectedAnnotation);
    document.getElementById("tool-toggle-lock")?.addEventListener("click", toggleSelectedAnnotationLock);
    
    document.getElementById("tool-clear").addEventListener("click", () => {
        if (!requireEditorAction()) return;
        if (isLayoutEditingBlocked()) return;
        const currentDeptsAnnots = getVisibleAnnotations();
        if (currentDeptsAnnots.length === 0) return;
        if (confirm("คุณแน่ใจหรือไม่ว่าต้องการลบกรอบและข้อความทั้งหมดของหน้าจอนี้?")) {
            pushAnnotationHistory();
            annotations = annotations.filter(annot =>
                (annot.department || "All") !== selectedDept
                || getAnnotationChartMode(annot) !== chartMode
            );
            selectedAnnotationId = null;
            renderAnnotations();
            saveAnnotations();
        }
    });
}
