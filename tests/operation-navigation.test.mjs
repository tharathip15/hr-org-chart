import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import vm from "node:vm";

const appSource = readFileSync(new URL("../app.js", import.meta.url), "utf8");
const operationViewSource = readFileSync(new URL("../operation-view.js", import.meta.url), "utf8");
const chartViewScopeSource = readFileSync(new URL("../chart-view-scope.js", import.meta.url), "utf8");
const hierarchySource = readFileSync(new URL("../hierarchy-utils.js", import.meta.url), "utf8");
const lifecycleSource = readFileSync(new URL("../position-lifecycle.js", import.meta.url), "utf8");

function extractFunction(name) {
  const marker = `function ${name}(`;
  let start = appSource.indexOf(marker);
  assert.notEqual(start, -1, `${name} must exist`);
  if (appSource.slice(Math.max(0, start - 6), start) === "async ") start -= 6;

  const bodyStart = appSource.indexOf("{", start);
  let depth = 0;
  for (let index = bodyStart; index < appSource.length; index += 1) {
    if (appSource[index] === "{") depth += 1;
    if (appSource[index] === "}") depth -= 1;
    if (depth === 0) return appSource.slice(start, index + 1);
  }
  throw new Error(`Could not extract ${name}`);
}

test("OPERATION is a dedicated navigation and render-context branch", () => {
  assert.match(appSource, /ChartViewScope\.OPERATION_VIEW_ID/);
  assert.match(appSource, /<span>OPERATION<\/span>/);
  assert.match(appSource, /Operation Organization/);
  assert.match(appSource, /OperationView\.buildSubtree\(positions, modePositions, operationRootPositionId\)/);
  assert.match(
    appSource,
    /OrgHierarchy\.buildEffectiveManagerByRealId\(\s*positions,\s*operationVisibleIds,\s*operationState\.displayManagerByRealId\s*\)/
  );
  assert.match(appSource, /renderOperationEmptyState\(renderContext\.operationStatus/);
});

test("scope counts deduplicate shared identities and exclude vacant or unresolved seats", () => {
  const records = new Map([
    [1, { id: 1, personId: "person-a" }],
    [2, { id: 2, personId: "person-a" }],
    [3, { id: 3 }]
  ]);
  const context = vm.createContext({ getAssignedEmployee: position => records.get(position.employeeId) || null });
  vm.runInContext(extractFunction("renderScopeCounts"), context);
  const html = context.renderScopeCounts([
    { employeeId: 1 }, { employeeId: 1 }, { employeeId: 2 },
    { employeeId: 3 }, { employeeId: null }, { employeeId: 999 }
  ]);
  assert.match(html, />P 6<\/span>/);
  assert.match(html, />S 2<\/span>/);
  assert.match(context.renderScopeCounts([]), />S 0<\/span>/);
});

test("P/S excludes hidden people and their seats only in the matching scope and restores counts", () => {
  const employees = [{ id: 1, personId: "a" }, { id: 2, personId: "a" }, { id: 3, personId: "b" }];
  const seats = [{ employeeId: 1 }, { employeeId: 2 }, { employeeId: 3 }, { employeeId: null }];
  const context = vm.createContext({ employees, chartMode: "current", getAssignedEmployee: p => employees.find(e => e.id === p.employeeId) });
  vm.runInContext(readFileSync(new URL("../chart-visibility.js", import.meta.url), "utf8"), context);
  vm.runInContext(extractFunction("renderScopeCounts"), context);
  context.ChartVisibility.hide(employees[0], "All", "current");
  assert.match(context.renderScopeCounts(seats, "All"), />P 2<\/span>/);
  assert.match(context.renderScopeCounts(seats, "All"), />S 1<\/span>/);
  assert.match(context.renderScopeCounts(seats, "Sales"), />P 4<\/span>/);
  context.chartMode = "future";
  assert.match(context.renderScopeCounts(seats, "All"), />S 2<\/span>/);
  context.chartMode = "current";
  context.ChartVisibility.restoreAll("All", "current");
  assert.match(context.renderScopeCounts(seats, "All"), />P 4<\/span>/);
  assert.match(context.renderScopeCounts(seats, "All"), />S 2<\/span>/);
});

test("every active connector route uses the chart-mode-aware OPERATION scope", () => {
  assert.equal(
    (appSource.match(/ConnectionRouting\.getScopeKey\(\s*selectedDept,\s*typeof chartMode === "string" \? chartMode : "current"\s*\)/g) || []).length,
    4
  );
  assert.doesNotMatch(appSource, /ConnectionRouting\.getScopeKey\(selectedDept\)/);
});

test("sidebar orders Overall, OPERATION, then sorted departments and counts the visible Operation subtree", () => {
  const list = {
    innerHTML: "",
    querySelectorAll() {
      return [];
    }
  };
  const positions = [
    { id: 1, title: "CEO", managerId: null, department: "Executive" },
    { id: 2, title: "COO", managerId: 1, department: "Executive" },
    { id: 3, title: "Hidden Manager", managerId: 2, department: "Sales" },
    { id: 4, title: "Visible Officer", managerId: 3, department: "Sales" },
    { id: 5, title: "Accountant", managerId: 1, department: "Accounting" }
  ];
  const modePositions = positions.filter(position => position.id !== 3);
  const context = vm.createContext({
    positions,
    operationRootPositionId: 2,
    selectedDept: "All",
    document: {
      getElementById(id) {
        assert.equal(id, "sidebar-dept-list");
        return list;
      }
    },
    EmployeeDirectory: {
      getDepartmentCounts(items) {
        return items.reduce((counts, position) => ({
          ...counts,
          [position.department]: (counts[position.department] || 0) + 1
        }), {});
      }
    },
    getChartModePositions: () => modePositions,
    getAssignedEmployee: position => position.id === 5 ? null : ({id: 10, personId: "same-person"}),
    escapeHTML: value => value,
    selectDepartment() {}
  });

  vm.runInContext([
    chartViewScopeSource,
    operationViewSource,
    extractFunction("isOverallView"),
    extractFunction("isOperationView"),
    extractFunction("getOperationRenderState"),
    extractFunction("renderScopeCounts"),
    extractFunction("renderSidebarDeptList"),
    "renderSidebarDeptList();"
  ].join("\n"), context);

  const items = [...list.innerHTML.matchAll(
    /<button[^>]*data-dept="([^"]+)"[^>]*>\s*<span>([^<]+)<\/span>\s*<span class="department-counts"[^>]*><span class="department-count">P (\d+)<\/span><span class="department-count">S (\d+)<\/span>/g
  )].map(match => ({ scope: match[1], label: match[2], count: Number(match[3]), people: Number(match[4]) }));

  assert.deepEqual(items, [
    { scope: "All", label: "Overall View", count: 4, people: 1 },
    { scope: "__operation__", label: "OPERATION", count: 2, people: 1 },
    { scope: "Accounting", label: "Accounting", count: 1, people: 0 },
    { scope: "Executive", label: "Executive", count: 2, people: 1 },
    { scope: "Sales", label: "Sales", count: 1, people: 1 }
  ]);
});

test("Overall, OPERATION, and department navigation are native keyboard controls with selected state", () => {
  const activations = [];
  const list = {
    markup: "",
    controls: [],
    set innerHTML(value) {
      this.markup = value;
      this.controls = [...value.matchAll(
        /<button type="button" class="([^"]*department-item[^"]*)"\s+data-dept="([^"]+)" aria-current="([^"]+)">/g
      )].map(match => ({
        tagName: "BUTTON",
        className: match[1],
        dataset: { dept: match[2] },
        ariaCurrent: match[3],
        listeners: {},
        addEventListener(type, listener) { this.listeners[type] = listener; },
        click() { this.listeners.click({ detail: 0, timeStamp: 1 }); }
      }));
    },
    get innerHTML() { return this.markup; },
    querySelectorAll(selector) {
      assert.equal(selector, ".department-item");
      return this.controls;
    }
  };
  const positions = [
    { id: 1, managerId: null, department: "Executive" },
    { id: 2, managerId: 1, department: "Accounting" },
    { id: 3, managerId: 1, department: "Sales" }
  ];
  const context = vm.createContext({
    positions,
    operationRootPositionId: 1,
    selectedDept: "All",
    document: { getElementById: () => list },
    lastDepartmentClick: null, window: { matchMedia: () => ({matches: false}) },
    EmployeeDirectory: {
      getDepartmentCounts(items) {
        return items.reduce((counts, position) => {
          counts[position.department] = (counts[position.department] || 0) + 1;
          return counts;
        }, {});
      }
    },
    getChartModePositions: () => positions,
    getAssignedEmployee: () => null,
    escapeHTML: value => value,
    selectDepartment: dept => activations.push(dept)
  });

  vm.runInContext([
    chartViewScopeSource,
    operationViewSource,
    extractFunction("isOverallView"),
    extractFunction("isOperationView"),
    extractFunction("getOperationRenderState"),
    extractFunction("renderScopeCounts"),
    extractFunction("renderSidebarDeptList")
  ].join("\n"), context);

  context.renderSidebarDeptList();
  assert.equal(list.controls.every(control => control.tagName === "BUTTON"), true);
  assert.deepEqual(list.controls.map(control => [control.dataset.dept, control.ariaCurrent]), [
    ["All", "page"],
    ["__operation__", "false"],
    ["Accounting", "false"],
    ["Executive", "false"],
    ["Sales", "false"]
  ]);
  list.controls.find(control => control.dataset.dept === "All").click();
  list.controls.find(control => control.dataset.dept === "__operation__").click();
  list.controls.find(control => control.dataset.dept === "Sales").click();
  assert.deepEqual(activations, ["All", "__operation__", "Sales"]);

  context.selectedDept = "__operation__";
  context.renderSidebarDeptList();
  assert.equal(list.controls.find(control => control.dataset.dept === "__operation__").ariaCurrent, "page");
  context.selectedDept = "Accounting";
  context.renderSidebarDeptList();
  assert.equal(list.controls.find(control => control.dataset.dept === "Accounting").ariaCurrent, "page");
});

test("Operation empty states explain unconfigured, missing, and hidden roots", () => {
  const treeContainer = { innerHTML: "" };
  const context = vm.createContext({
    treeContainer,
    chartMode: "current",
    canEditHr: () => false,
    workspaceEditing: false,
    escapeHTML: value => value,
    getPositionTitle: position => position.title,
    window: {}
  });
  vm.runInContext(`${extractFunction("renderOperationEmptyState")}\n` +
    "globalThis.renderEmpty = (status, root) => { renderOperationEmptyState(status, root); return treeContainer.innerHTML; };",
  context);

  assert.match(context.renderEmpty("unconfigured", null), /Operation root has not been configured/i);
  assert.match(context.renderEmpty("missing", null), /configured Operation root could not be found/i);
  assert.match(
    context.renderEmpty("hidden", { title: "Future Operations Director" }),
    /Future Operations Director[^]*not visible in the Current Chart/i
  );
});

test("only editors receive the Select Operation Root empty-state action", () => {
  function renderFor(canEdit) {
    const treeContainer = { innerHTML: "" };
    const context = vm.createContext({
      treeContainer,
      chartMode: "future",
      canEditHr: () => canEdit,
      workspaceEditing: canEdit,
      escapeHTML: value => value,
      getPositionTitle: position => position.title,
      window: {}
    });
    vm.runInContext(`${extractFunction("renderOperationEmptyState")}\nrenderOperationEmptyState("unconfigured", null);`, context);
    return treeContainer.innerHTML;
  }

  const editorHtml = renderFor(true);
  assert.match(editorHtml, /Select Operation Root/);
  assert.match(editorHtml, /openPositionsModal\(\)/);
  assert.doesNotMatch(renderFor(false), /Select Operation Root/);
});

test("an editor receives one stable cycle warning until leaving OPERATION", () => {
  const notifications = [];
  const context = vm.createContext({
    notifications,
    ChartViewScope: { isOperation: value => value === "__operation__" },
    canEditHr: () => true,
    showNotification: (...args) => notifications.push(args)
  });
  vm.runInContext(`
    let selectedDept = "__operation__";
    let chartMode = "current";
    let operationRootPositionId = 99;
    let operationCycleWarningKey = null;
    ${extractFunction("isOperationView")}
    ${extractFunction("notifyOperationCycleWarning")}
    const renderContext = { operationCyclePositionIds: new Set([7, 3]) };
    notifyOperationCycleWarning(renderContext);
    notifyOperationCycleWarning(renderContext);
    selectedDept = "Sales";
    notifyOperationCycleWarning(renderContext);
    globalThis.clearedKey = operationCycleWarningKey;
    selectedDept = "__operation__";
    notifyOperationCycleWarning(renderContext);
  `, context);

  assert.equal(notifications.length, 2);
  assert.equal(context.clearedKey, null);
  assert.match(notifications[0][0], /#3, #7/);
  assert.equal(notifications[0][1], "error");
});

test("resolving a cycle clears its warning key so the same recurring cycle warns again", () => {
  const notifications = [];
  const context = vm.createContext({
    notifications,
    ChartViewScope: { isOperation: value => value === "__operation__" },
    canEditHr: () => true,
    showNotification: (...args) => notifications.push(args)
  });
  vm.runInContext(`
    let selectedDept = "__operation__";
    let chartMode = "current";
    let operationRootPositionId = 99;
    let operationCycleWarningKey = null;
    ${extractFunction("isOperationView")}
    ${extractFunction("notifyOperationCycleWarning")}
    const cycleContext = { operationCyclePositionIds: new Set([7, 3]) };
    notifyOperationCycleWarning(cycleContext);
    notifyOperationCycleWarning({ operationCyclePositionIds: new Set() });
    globalThis.clearedKey = operationCycleWarningKey;
    notifyOperationCycleWarning(cycleContext);
  `, context);

  assert.equal(context.clearedKey, null);
  assert.equal(notifications.length, 2);
});

test("Overall, OPERATION modes, and a department restore independent view state", () => {
  const annotations = [
    { id: "overall-current", department: "All", chartMode: "current" },
    { id: "operation-current", department: "__operation__", chartMode: "current" },
    { id: "operation-future", department: "__operation__", chartMode: "future" },
    { id: "sales-future", department: "Sales", chartMode: "future" }
  ];
  const context = vm.createContext({ annotations });
  vm.runInContext(`
    ${chartViewScopeSource}
    let selectedDept = "All";
    let chartMode = "current";
    let selectedAnnotationId = null;
    let collapsedNodes = new Set([1]);
    let operationCollapsedNodesByScope = new Map([
      ["__operation_current__", new Set([2])],
      ["__operation_future__", new Set([3])]
    ]);
    const clearConnectionRouteEditing = () => {};
    const updateChartModeControls = () => {};
    const renderSidebarStats = () => {};
    const renderSidebarDeptList = () => {};
    const updateCollapseControls = () => {};
    const renderTree = () => {};
    const renderAll = () => {};
    const fitToScreen = () => {};
    const closePositionLifecycleDrawer = () => {};
    const requestAnimationFrame = callback => callback();
    ${extractFunction("getActiveStorageScopeKey")}
    ${extractFunction("getOperationCollapseScopeKey")}
    ${extractFunction("getActiveCollapsedNodes")}
    ${extractFunction("normalizeAnnotationChartMode")}
    ${extractFunction("getAnnotationChartMode")}
    ${extractFunction("getVisibleAnnotations")}
    ${extractFunction("setSelectedDepartment")}
    ${extractFunction("selectDepartment")}
    ${extractFunction("setChartMode")}
    const snapshot = label => ({
      label,
      department: selectedDept,
      mode: chartMode,
      storageScope: getActiveStorageScopeKey(),
      collapsed: [...getActiveCollapsedNodes()],
      annotationIds: getVisibleAnnotations().map(annotation => annotation.id)
    });
    const states = [snapshot("Overall Current")];
    selectDepartment(ChartViewScope.OPERATION_VIEW_ID);
    states.push(snapshot("OPERATION Current"));
    setChartMode("future");
    states.push(snapshot("OPERATION Future"));
    selectDepartment("Sales");
    states.push(snapshot("Sales Future"));
    setChartMode("current");
    selectDepartment(ChartViewScope.OPERATION_VIEW_ID);
    states.push(snapshot("OPERATION Current restored"));
    globalThis.states = states;
  `, context);

  assert.deepEqual(JSON.parse(JSON.stringify(context.states)), [
    {
      label: "Overall Current",
      department: "All",
      mode: "current",
      storageScope: "__overview__",
      collapsed: [1],
      annotationIds: ["overall-current"]
    },
    {
      label: "OPERATION Current",
      department: "__operation__",
      mode: "current",
      storageScope: "__operation_current__",
      collapsed: [2],
      annotationIds: ["operation-current"]
    },
    {
      label: "OPERATION Future",
      department: "__operation__",
      mode: "future",
      storageScope: "__operation_future__",
      collapsed: [3],
      annotationIds: ["operation-future"]
    },
    {
      label: "Sales Future",
      department: "Sales",
      mode: "future",
      storageScope: "Sales",
      collapsed: [1],
      annotationIds: ["sales-future"]
    },
    {
      label: "OPERATION Current restored",
      department: "__operation__",
      mode: "current",
      storageScope: "__operation_current__",
      collapsed: [2],
      annotationIds: ["operation-current"]
    }
  ]);
});

test("changing the Operation root preserves layouts, routes, annotations, and collapse scopes", async () => {
  const positions = [
    {
      id: 2,
      title: "Old Operation Root",
      manualLayouts: {
        __operation_current__: { x: 100, y: 200 },
        __operation_future__: { x: 300, y: 400 }
      },
      connectionRoutes: {
        __operation_current__: { parentId: 1, laneOffsetY: 20 },
        __operation_future__: { parentId: 1, laneOffsetY: 40 }
      }
    },
    {
      id: 3,
      title: "New Operation Root",
      manualLayouts: { Sales: { x: 500, y: 600 } },
      connectionRoutes: { Sales: { parentId: 2, branchOffsetX: 30 } }
    }
  ];
  const annotations = [
    { id: "current-frame", department: "__operation__", chartMode: "current", x: 10, y: 20 },
    { id: "future-text", department: "__operation__", chartMode: "future", x: 30, y: 40 }
  ];
  const collapseScopes = new Map([
    ["__operation_current__", new Set([2])],
    ["__operation_future__", new Set([3])]
  ]);
  const before = {
    positions: structuredClone(positions),
    annotations: structuredClone(annotations),
    collapseScopes: [...collapseScopes].map(([scope, ids]) => [scope, [...ids]])
  };
  const context = vm.createContext({
    positions,
    annotations,
    operationCollapsedNodesByScope: collapseScopes,
    operationRootPositionId: 2,
    requireEditorAction: () => true,
    isLayoutEditingBlocked: () => false,
    window: { confirm: () => true },
    getPositionTitle: position => position.title,
    savePreferences: async () => true,
    renderAll() {},
    renderPositionsList() {},
    resetPositionForm() {},
    showNotification() {},
    writeMutationBackup() {}
  });
  vm.runInContext(extractFunction("setOperationRootPosition"), context);

  assert.equal(await context.setOperationRootPosition(3), true);
  assert.equal(context.operationRootPositionId, 3);
  assert.deepEqual(JSON.parse(JSON.stringify(context.positions)), before.positions);
  assert.deepEqual(JSON.parse(JSON.stringify(context.annotations)), before.annotations);
  assert.deepEqual(
    [...context.operationCollapsedNodesByScope].map(([scope, ids]) => [scope, [...ids]]),
    before.collapseScopes
  );
});

test("anonymous startup renders a configured cross-department Operation subtree using reads only", async () => {
  const requests = [];
  const apiPayloads = {
    "/api/employees": [{
      id: 10,
      name: "Operations Lead",
      role: "Operations Lead",
      department: "Operations",
      managerId: null
    }],
    "/api/positions": [
      { id: 2, title: "Operations Lead", department: "Operations", managerId: null, employeeId: 10, status: "active" },
      { id: 3, title: "Finance Partner", department: "Finance", managerId: 2, employeeId: null, status: "active" },
      { id: 4, title: "Technology Partner", department: "Technology", managerId: 3, employeeId: null, status: "active" }
    ],
    "/api/preferences": {
      dashboardDensity: "compact",
      collapsedNodeIds: [],
      collapsedNodeIdsByScope: {
        __operation_current__: [3],
        __operation_future__: [4]
      },
      layoutLocked: false,
      operationRootPositionId: 2
    },
    "/api/annotations": []
  };
  const context = vm.createContext({
    employees: [],
    positions: [],
    annotations: [],
    authSession: null,
    positionsNeedEmployeeReconciliation: false,
    operationRootPositionId: null,
    collapsedNodes: new Set(),
    operationCollapsedNodesByScope: new Map(),
    additionalPreferences: {},
    isLayoutLocked: false,
    selectedDept: "All",
    chartMode: "current",
    selectedAnnotationId: null,
    EMPLOYEES_API_URL: "/api/employees",
    POSITIONS_API_URL: "/api/positions",
    PREFERENCES_API_URL: "/api/preferences",
    ANNOTATIONS_API_URL: "/api/annotations",
    OPERATION_COLLAPSE_SCOPE_KEYS: ["__operation_current__", "__operation_future__"],
    KNOWN_PREFERENCE_KEYS: new Set([
      "collapsedNodeIds",
      "collapsedNodeIdsByScope",
      "layoutLocked",
      "operationRootPositionId"
    ]),
    authenticatedFetch: async (url, options = {}) => {
      const method = options.method || "GET";
      requests.push({ url, method });
      if (method !== "GET") throw new Error(`Protected write attempted: ${method} ${url}`);
      return { ok: true, status: 200, json: async () => structuredClone(apiPayloads[url]) };
    },
    normalizeEmployeeProfiles: () => false,
    isLegacyPhotoDataUrl: () => false,
    compressAllEmployeePhotos: async () => false,
    normalizePositionsList: value => structuredClone(value),
    OrgHierarchy: { repairPositionHierarchy: value => ({ positions: value, changed: false }) },
    PositionLifecycle: { normalizeStatus: value => value || "active" },
    PositionPersistence: { shouldPersistAutomaticRepair: () => false },
    recordConfirmedMutationState() {},
    updateLayoutLockUI() {},
    saveData: async () => { throw new Error("saveData must not run for an anonymous startup"); },
    savePositions: async () => { throw new Error("savePositions must not run for an anonymous startup"); },
    savePreferences: async () => { throw new Error("savePreferences must not run for an anonymous startup"); },
    saveAnnotations: async () => { throw new Error("saveAnnotations must not run for an anonymous startup"); },
    loadAnnotations: async () => {
      const response = await context.authenticatedFetch("/api/annotations");
      context.annotations = await response.json();
    },
    setLoaderProgress() {},
    setupEventListeners() {},
    renderAll() {},
    hideLoader() {},
    requestAnimationFrame: callback => callback(),
    fitToScreen() {},
    clearConnectionRouteEditing() {},
    updateChartModeControls() {},
    renderSidebarStats() {},
    renderSidebarDeptList() {},
    updateCollapseControls() {},
    getChartModePositions: () => context.positions,
    renderTree() {
      context.renderedOperationState = context.getOperationRenderState(context.getChartModePositions());
    },
    localStorage: { setItem() {}, getItem() { return null; } },
    console: { log() {}, warn() {}, error() {} }
  });

  vm.runInContext([
    chartViewScopeSource,
    operationViewSource,
    extractFunction("getOperationCollapsedNodeIdsByScope"),
    extractFunction("sanitizeOperationRootPositionId"),
    extractFunction("getAdditionalPreferences"),
    extractFunction("sanitizeCollapsedNodeIds"),
    extractFunction("applyPreferences"),
    extractFunction("loadData"),
    extractFunction("reconcilePositionsWithEmployees"),
    extractFunction("loadPositions"),
    extractFunction("loadPreferences"),
    extractFunction("init"),
    extractFunction("isOperationView"),
    extractFunction("getOperationRenderState"),
    extractFunction("setSelectedDepartment"),
    extractFunction("selectDepartment")
  ].join("\n"), context);

  await context.init();
  context.selectDepartment("__operation__");

  const state = context.renderedOperationState;
  assert.equal(state.status, "ready");
  assert.equal(state.rootPosition.id, 2);
  assert.deepEqual([...state.visiblePositions].map(position => position.id), [2, 3, 4]);
  assert.deepEqual(requests, [
    { url: "/api/employees", method: "GET" },
    { url: "/api/positions", method: "GET" },
    { url: "/api/preferences", method: "GET" },
    { url: "/api/annotations", method: "GET" }
  ]);
});

test("editor startup preserves a configured cyclic Operation subtree through load, reconcile, and render", async () => {
  const requests = [];
  const notifications = [];
  const treeContainer = { innerHTML: "" };
  const apiPayloads = {
    "/api/employees": [
      { id: 20, name: "Cycle Two", role: "Two", department: "Operations" },
      { id: 30, name: "Cycle Three", role: "Three", department: "Finance" },
      { id: 40, name: "Cycle Four", role: "Four", department: "Technology" }
    ],
    "/api/positions": [
      { id: 2, title: "Two", department: "Operations", managerId: 4, employeeId: 20, status: "active" },
      { id: 3, title: "Three", department: "Finance", managerId: 2, employeeId: 30, status: "active" },
      { id: 4, title: "Four", department: "Technology", managerId: 3, employeeId: 40, status: "active" }
    ],
    "/api/preferences": {
      collapsedNodeIds: [],
      collapsedNodeIdsByScope: {},
      layoutLocked: false,
      operationRootPositionId: 3
    },
    "/api/annotations": []
  };
  const context = vm.createContext({
    employees: [],
    positions: [],
    annotations: [],
    authSession: { canEdit: true },
    positionsNeedEmployeeReconciliation: false,
    operationRootPositionId: null,
    operationCycleWarningKey: null,
    collapsedNodes: new Set(),
    operationCollapsedNodesByScope: new Map(),
    additionalPreferences: {},
    isLayoutLocked: false,
    selectedDept: "__operation__",
    chartMode: "current",
    currentChartRenderContext: null,
    EMPLOYEES_API_URL: "/api/employees",
    POSITIONS_API_URL: "/api/positions",
    PREFERENCES_API_URL: "/api/preferences",
    ANNOTATIONS_API_URL: "/api/annotations",
    OPERATION_COLLAPSE_SCOPE_KEYS: ["__operation_current__", "__operation_future__"],
    KNOWN_PREFERENCE_KEYS: new Set([
      "collapsedNodeIds",
      "collapsedNodeIdsByScope",
      "layoutLocked",
      "operationRootPositionId"
    ]),
    treeContainer,
    svgOverlay: { innerHTML: "" },
    authenticatedFetch: async (url, options = {}) => {
      const method = options.method || "GET";
      requests.push({ url, method });
      if (method !== "GET") throw new Error(`Unexpected startup write: ${method} ${url}`);
      return { ok: true, status: 200, json: async () => structuredClone(apiPayloads[url]) };
    },
    normalizeEmployeeProfiles: () => false,
    isLegacyPhotoDataUrl: () => false,
    compressAllEmployeePhotos: async () => false,
    normalizePositionsList: value => structuredClone(value),
    PositionPersistence: { shouldPersistAutomaticRepair: () => true },
    recordConfirmedMutationState() {},
    updateLayoutLockUI() {},
    saveData: async () => { throw new Error("startup must not repair employees"); },
    savePositions: async () => { throw new Error("startup must not persist a cycle repair"); },
    loadAnnotations: async () => {
      const response = await context.authenticatedFetch("/api/annotations");
      context.annotations = await response.json();
    },
    setLoaderProgress() {},
    setupEventListeners() {},
    renderAll() { context.renderTree(); },
    overviewUI: { render() {} },
    hideLoader() {},
    requestAnimationFrame: callback => callback(),
    fitToScreen() {},
    localStorage: { setItem() {}, getItem() { return null; } },
    clearAlignmentGuides() {},
    clearCombineDropZones() {},
    getCollapsedHiddenPositionIds: () => new Set(),
    calculateInitialCoordinates(renderContext) {
      context.renderedManagerMap = [...renderContext.effectiveManagerByDisplayId];
    },
    getPositionCardHTML: position => `<article data-position-id="${position.id}"></article>`,
    wireTreeInteractions() {},
    scheduleConnectionDraw() {},
    renderAnnotations() {},
    renderOperationEmptyState() {},
    canEditHr: () => true,
    getPositionTitle: position => position.title,
    showNotification: (...args) => notifications.push(args),
    console: { log() {}, warn() {}, error() {} }
  });

  vm.runInContext([
    chartViewScopeSource,
    hierarchySource,
    lifecycleSource,
    operationViewSource,
    extractFunction("getOperationCollapsedNodeIdsByScope"),
    extractFunction("sanitizeOperationRootPositionId"),
    extractFunction("getAdditionalPreferences"),
    extractFunction("sanitizeCollapsedNodeIds"),
    extractFunction("applyPreferences"),
    extractFunction("loadData"),
    extractFunction("reconcilePositionsWithEmployees"),
    extractFunction("loadPositions"),
    extractFunction("loadPreferences"),
    extractFunction("init"),
    extractFunction("isOverallView"),
    extractFunction("isOperationView"),
    extractFunction("getChartModePositions"),
    extractFunction("getOperationRenderState"),
    extractFunction("buildChartRenderContext"),
    extractFunction("notifyOperationCycleWarning"),
    extractFunction("renderTree")
  ].join("\n"), context);

  await context.init();

  assert.deepEqual(context.positions.map(position => [position.id, position.managerId]), [
    [2, 4],
    [3, 2],
    [4, 3]
  ]);
  assert.deepEqual(
    [...treeContainer.innerHTML.matchAll(/data-position-id="(\d+)"/g)].map(match => Number(match[1])).sort(),
    [2, 3, 4]
  );
  assert.deepEqual(JSON.parse(JSON.stringify(context.renderedManagerMap)), [[2, 4], [3, null], [4, 3]]);
  assert.equal(notifications.length, 1);
  assert.match(notifications[0][0], /reporting cycle/i);
  assert.deepEqual(requests, [
    { url: "/api/employees", method: "GET" },
    { url: "/api/positions", method: "GET" },
    { url: "/api/preferences", method: "GET" },
    { url: "/api/annotations", method: "GET" }
  ]);
});

test("anonymous Viewer collapse remains local and never attempts a protected preference write", () => {
  const collapsedNodes = new Set();
  const context = vm.createContext({
    selectedDept: "__operation__",
    authSession: null,
    ChartViewScope: { supportsCollapse: () => true },
    getActiveCollapsedNodes: () => collapsedNodes,
    getCollapsedRealPositionIdsForDisplayId: id => collapsedNodes.has(id) ? [id] : [],
    canEditHr: () => false,
    workspaceEditing: false,
    savePreferences() {
      throw new Error("anonymous Viewer must not attempt a protected preference write");
    },
    renderCount: 0,
    fitCount: 0,
    renderAll() { context.renderCount += 1; },
    fitToScreen() { context.fitCount += 1; }
  });

  vm.runInContext(extractFunction("toggleNode"), context);

  context.toggleNode(2);
  assert.deepEqual([...collapsedNodes], [2]);

  context.toggleNode(2);
  assert.deepEqual([...collapsedNodes], []);
  assert.equal(context.renderCount, 2);
  assert.equal(context.fitCount, 2);
});

test("Viewer Expand All remains local and performs zero protected writes", async () => {
  const collapsed = new Set([2, 3]);
  const context = vm.createContext({
    selectedDept: "__operation__",
    ChartViewScope: { supportsCollapse: () => true },
    getActiveCollapsedNodes: () => collapsed,
    canEditHr: () => false,
    workspaceEditing: false,
    savePreferences() { throw new Error("Viewer Expand All must not save shared preferences"); },
    renderCount: 0,
    fitCount: 0,
    renderAll() { context.renderCount += 1; },
    fitToScreen() { context.fitCount += 1; }
  });
  vm.runInContext(extractFunction("expandAllCollapsedNodes"), context);

  assert.equal(await context.expandAllCollapsedNodes(), true);
  assert.deepEqual([...collapsed], []);
  assert.equal(context.renderCount, 1);
  assert.equal(context.fitCount, 1);
});

test("Admin Expand All persists the cleared shared collapse candidate", async () => {
  const collapsed = new Set([2, 3]);
  let saves = 0;
  const context = vm.createContext({
    selectedDept: "All",
    ChartViewScope: { supportsCollapse: () => true },
    getActiveCollapsedNodes: () => collapsed,
    canEditHr: () => true,
    workspaceEditing: true,
    savePreferences: async () => { saves += 1; return true; },
    renderAll() {},
    fitToScreen() {}
  });
  vm.runInContext(extractFunction("expandAllCollapsedNodes"), context);

  assert.equal(await context.expandAllCollapsedNodes(), true);
  assert.deepEqual([...collapsed], []);
  assert.equal(saves, 1);
});
