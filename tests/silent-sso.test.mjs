import assert from "node:assert/strict";
import crypto from "node:crypto";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";

const appSource = readFileSync(new URL("../app.js", import.meta.url), "utf8");
const indexSource = readFileSync(
  new URL("../index.html", import.meta.url),
  "utf8",
);

test("Portal launch requests silent PKCE and keeps credentials out of the URL", () => {
  assert.match(appSource, /searchParams\.get\("pfig_sso"\) === "1"/);
  assert.match(appSource, /prompt:\s*"none"/);
  assert.match(appSource, /silent:\s*true/);
  assert.match(appSource, /code_challenge_method:\s*"S256"/);
  assert.doesNotMatch(
    appSource,
    /login_hint|idToken.*searchParams|accessToken.*searchParams/,
  );
});

test("expected silent errors fall back to Viewer without opening the overlay", () => {
  assert.match(appSource, /login_required/);
  assert.match(appSource, /interaction_required/);
  assert.match(appSource, /consent_required/);
  assert.match(appSource, /savedState\?\.silent/);
});

test("unexpected silent errors notify and still start in Viewer mode", () => {
  assert.match(appSource, /Continuing as Anonymous Viewer/);
  assert.match(appSource, /savedState\?\.silent/);
  assert.match(appSource, /hideLoginOverlay\(\)/);
});

test("HR authentication uses cookies and CSRF instead of localStorage bearer tokens", () => {
  assert.match(appSource, /credentials:\s*"same-origin"/);
  assert.match(appSource, /X-CSRF-Token/);
  assert.match(appSource, /\/api\/logout/);
  assert.doesNotMatch(appSource, /hr_org_auth_session|Authorization.*Bearer/);
  assert.doesNotMatch(appSource, /persistAuthSession|readStoredAuthSession/);
});

test("the login surface has Microsoft and Viewer choices with a header Admin control", () => {
  assert.match(indexSource, /id="btn-login-sso"/);
  assert.match(indexSource, /id="btn-continue-viewer"/);
  assert.match(indexSource, /id="btn-admin-login"/);
  assert.match(indexSource, /Continue as Viewer/);
  assert.doesNotMatch(indexSource, /id="login-form"|id="login-password"|id="btn-login-submit"/);
  assert.match(indexSource, /<script src="app\.js\?v=3\.29"><\/script>/);
});

test("every browser HR API call is routed through authenticatedFetch", () => {
  for (const endpoint of [
    "EMPLOYEES_API_URL",
    "POSITIONS_API_URL",
    "PREFERENCES_API_URL",
    "ANNOTATIONS_API_URL",
  ]) {
    assert.doesNotMatch(
      appSource,
      new RegExp(`(?<!authenticated)fetch\\(${endpoint}`),
      endpoint,
    );
  }
  assert.doesNotMatch(
    appSource,
    /(?<!authenticated)fetch\(["']\/api\/(?:config|session|login-sso|logout|sync-microsoft)/,
  );
  assert.match(
    appSource,
    /fetch\(\s*`https:\/\/login\.microsoftonline\.com\/\$\{encodeURIComponent\(microsoft\.tenantId\)\}\/oauth2\/v2\.0\/token`/,
  );
});

function extractAuthSource() {
  const start = appSource.indexOf("// Authentication and cookie SSO");
  const end = appSource.indexOf("// Loader helper functions");
  assert.ok(start >= 0, "app.js must define the cookie SSO block");
  assert.ok(end > start, "cookie SSO block must end before loader helpers");
  return appSource.slice(start, end);
}

function extractSourceRange(startMarker, endMarker) {
  const start = appSource.indexOf(startMarker);
  const end = appSource.indexOf(endMarker, start);
  assert.ok(start >= 0, `source marker was found: ${startMarker}`);
  assert.ok(end > start, `source marker was found after ${startMarker}: ${endMarker}`);
  return appSource.slice(start, end);
}

function createClassList() {
  const values = new Set();
  return {
    add(value) { values.add(value); },
    remove(value) { values.delete(value); },
    contains(value) { return values.has(value); },
    toggle(value, force) {
      const enabled = force === undefined ? !values.has(value) : force;
      if (enabled) values.add(value);
      else values.delete(value);
      return enabled;
    },
  };
}

function createAuthHarness({
  url = "https://hr.example.test/",
  fetchImpl = async () => new Response("{}", { status: 200 }),
} = {}) {
  let currentUrl = new URL(url);
  const assignedUrls = [];
  const fetchCalls = [];
  const notifications = [];
  const positionRouteSerializationCalls = [];
  const elements = new Map();
  let initCalls = 0;

  const getElement = (id) => {
    if (!elements.has(id)) {
      elements.set(id, {
        classList: createClassList(),
        style: {},
        innerHTML: "",
        title: "",
        focus() {},
        addEventListener() {},
        querySelector() { return { textContent: "" }; },
      });
    }
    return elements.get(id);
  };
  const sessionValues = new Map();
  const localValues = new Map();
  const sessionStorage = {
    getItem(key) { return sessionValues.get(key) ?? null; },
    setItem(key, value) { sessionValues.set(key, String(value)); },
    removeItem(key) { sessionValues.delete(key); },
  };
  const localStorage = {
    getItem(key) { return localValues.get(key) ?? null; },
    setItem(key, value) { localValues.set(key, String(value)); },
    removeItem(key) { localValues.delete(key); },
  };
  const location = {
    get href() { return currentUrl.href; },
    get origin() { return currentUrl.origin; },
    get pathname() { return currentUrl.pathname; },
    get search() { return currentUrl.search; },
    get hash() { return currentUrl.hash; },
    assign(nextUrl) { assignedUrls.push(String(nextUrl)); },
  };
  const window = {
    crypto: crypto.webcrypto,
    location,
    history: {
      replaceState(_state, _title, nextUrl) {
        currentUrl = new URL(nextUrl, currentUrl);
      },
    },
    lucide: { createIcons() {} },
  };
  const context = vm.createContext({
    workspaceEditing: false,
    URL,
    URLSearchParams,
    TextEncoder,
    Uint8Array,
    Headers,
    Response,
    structuredClone,
    window,
    document: {
      title: "HR Org Chart",
      body: { classList: createClassList() },
      getElementById: getElement,
    },
    sessionStorage,
    localStorage,
    employees: [],
    positions: [],
    annotations: [],
    collapsedNodes: new Set(),
    EMPLOYEES_API_URL: "/api/employees",
    POSITIONS_API_URL: "/api/positions",
    PREFERENCES_API_URL: "/api/preferences",
    ANNOTATIONS_API_URL: "/api/annotations",
    normalizePositionsList(value) { return structuredClone(value); },
    OrgHierarchy: {
      repairPositionHierarchy(value) {
        return { positions: structuredClone(value), changed: false };
      },
    },
    PositionLifecycle: {
      normalizeStatus(value) { return value || "active"; },
      normalizeDate(value) { return value || ""; },
    },
    ConnectionRouting: {
      getCapabilities: () => ({ selectable: false, resettable: false }),
      normalizeRoutes(value) { return structuredClone(value || {}); },
    },
    PositionPersistence: {
      serializeConnectionRoutes(connectionRoutes, normalizeRoutes) {
        const normalized = normalizeRoutes(connectionRoutes);
        const sentinelRoute = Object.values(normalized)[0] || {
          parentId: 0,
          branchOffsetX: 0,
          laneOffsetY: 0,
        };
        const result = {
          ...normalized,
          __persistence_serializer__: sentinelRoute,
        };
        positionRouteSerializationCalls.push({
          connectionRoutes: structuredClone(connectionRoutes),
          result: structuredClone(result),
        });
        return result;
      },
    },
    setSyncStatus() {},
    renderAll() {},
    renderPositionsList() {},
    renderAnnotations() {},
    requestConnectionDraw() {},
    isLayoutLocked: false,
    isPresentationMode: false,
    selectedConnection: null,
    fetch: async (input, options = {}) => {
      fetchCalls.push({ input, options });
      return fetchImpl(input, options);
    },
    btoa(value) {
      return Buffer.from(value, "binary").toString("base64");
    },
    console: {
      error() {},
      warn() {},
      log() {},
    },
    showNotification(message, type) {
      notifications.push({ message, type });
    },
    async init() { initCalls += 1; },
    hideLoader() {},
    setTimeout,
    clearTimeout,
  });

  const testExports = `
    globalThis.__authTest = {
      applyAuthSession,
      authenticatedFetch,
      processMicrosoftCallback,
      startApplication,
      setupAuthListeners,
      signOutHrAdmin,
      canEditHr: typeof canEditHr === "function" ? canEditHr : null,
      requireEditorAction: typeof requireEditorAction === "function" ? requireEditorAction : null,
      recordConfirmedMutationState:
        typeof recordConfirmedMutationState === "function"
          ? recordConfirmedMutationState
          : null,
      getState: () => ({ authSession, appStarted, runtimeConfig })
    };
  `;
  vm.runInContext(`${extractAuthSource()}\n${testExports}`, context);

  return {
    api: context.__authTest,
    assignedUrls,
    currentUrl: () => currentUrl,
    elements,
    fetchCalls,
    notifications,
    positionRouteSerializationCalls,
    sessionStorage,
    localStorage,
    context,
    initCalls: () => initCalls,
  };
}

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { "content-type": "application/json" },
  });
}

test("PFIG HR viewer starts only with its dedicated read-only session", async () => {
  for (const identity of [null, { canEdit: true }, { canEdit: false, readOnly: true }]) {
    const harness = createAuthHarness({
      url: "https://hr.example.test/?view=hr",
      fetchImpl: async () => identity ? jsonResponse({ identity }) : jsonResponse({}, 401),
    });

    await harness.api.startApplication();

    assert.deepEqual(harness.fetchCalls.map(call => call.input), ["/api/session"]);
    assert.equal(new Headers(harness.fetchCalls[0].options.headers).get("X-PFIG-Org-Chart-View"), "hr");
    assert.equal(harness.initCalls(), identity?.readOnly ? 1 : 0);
    assert.equal(harness.elements.get("hr-viewer-signin")?.classList.contains("active") === true, !identity?.readOnly);
    assert.equal(harness.elements.get("btn-admin-login").hidden, true);
  }
});

test("HR personnel admin link offers a fresh sign-in without making the viewer editable", async () => {
  for (const canStartEditorSignIn of [true, false, undefined]) {
    const identity = { canEdit: false, readOnly: true, canStartEditorSignIn };
    const harness = createAuthHarness({
      url: "https://hr.example.test/?view=hr",
      fetchImpl: async () => jsonResponse({ identity }),
    });
    await harness.api.startApplication();
    assert.equal(harness.elements.get("hr-editor-signin").hidden, canStartEditorSignIn !== true);
    assert.equal(harness.api.getState().authSession.canEdit, false);
    assert.equal(harness.elements.get("btn-admin-login").hidden, true);
    assert.deepEqual(harness.assignedUrls, []);
    harness.api.applyAuthSession(null);
    assert.equal(harness.elements.get("hr-editor-signin").hidden, true);
  }
  assert.match(indexSource, /<a id="hr-editor-signin"[^>]+href="\/api\/pfig-sso\?action=start" hidden>/);
});

test("authenticatedFetch sends cookies on reads and CSRF only on unsafe methods", async () => {
  const harness = createAuthHarness();
  harness.api.applyAuthSession({
    identity: { name: "HR Admin", canEdit: true },
    csrfToken: "known-csrf",
  });

  await harness.api.authenticatedFetch("/api/employees");
  await harness.api.authenticatedFetch("/api/employees", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: "[]",
  });

  assert.equal(harness.fetchCalls[0].options.credentials, "same-origin");
  assert.equal(
    new Headers(harness.fetchCalls[0].options.headers).has("X-CSRF-Token"),
    false,
  );
  assert.equal(harness.fetchCalls[1].options.credentials, "same-origin");
  assert.equal(
    new Headers(harness.fetchCalls[1].options.headers).get("X-CSRF-Token"),
    "known-csrf",
  );
});

test("direct HR access starts the anonymous chart without an auth overlay", async () => {
  const harness = createAuthHarness({
    fetchImpl: async (input) => {
      if (String(input) === "/api/config") {
        return jsonResponse({ tenantId: "", clientId: "" });
      }
      if (String(input) === "/api/session") {
        return jsonResponse({ ok: false }, 401);
      }
      return jsonResponse({ ok: true });
    },
  });

  await harness.api.startApplication();

  assert.equal(harness.initCalls(), 1);
  assert.equal(harness.assignedUrls.length, 0);
  assert.equal(
    harness.elements.get("login-overlay")?.classList.contains("active"),
    false,
  );
  assert.equal(harness.api.getState().authSession, null);
});

test("pfig_sso requests prompt none once and records silent PKCE state", async () => {
  const harness = createAuthHarness({
    url: "https://hr.example.test/?pfig_sso=1",
    fetchImpl: async (input) => {
      if (String(input) === "/api/config") {
        return jsonResponse({
          tenantId: "tenant-id",
          clientId: "client-id",
        });
      }
      if (String(input) === "/api/session") {
        return jsonResponse({ ok: false }, 401);
      }
      return jsonResponse({ ok: true });
    },
  });

  await harness.api.startApplication();

  assert.equal(harness.initCalls(), 0);
  assert.equal(harness.assignedUrls.length, 1);
  const authorizeUrl = new URL(harness.assignedUrls[0]);
  assert.equal(authorizeUrl.searchParams.get("prompt"), "none");
  assert.equal(authorizeUrl.searchParams.get("code_challenge_method"), "S256");
  assert.ok(authorizeUrl.searchParams.get("code_challenge"));
  const savedState = JSON.parse(
    harness.sessionStorage.getItem("hr_org_microsoft_state"),
  );
  assert.equal(savedState.silent, true);
  assert.ok(savedState.nonce);
  assert.ok(savedState.codeVerifier);
});

test("OAuth state, nonce, and verifier use only Web Crypto entropy", () => {
  const authSource = extractAuthSource();
  assert.doesNotMatch(authSource, /Date\.now|Math\.random/);
  assert.match(authSource, /window\.crypto\.getRandomValues/);
});

test("expected silent callbacks clear OAuth intent and continue without a modal", async () => {
  const harness = createAuthHarness({
    url: "https://hr.example.test/?pfig_sso=1&error=login_required&error_description=No+session&state=expected-state&session_state=microsoft-session",
    fetchImpl: async (input) => {
      if (String(input) === "/api/config") {
        return jsonResponse({
          tenantId: "tenant-id",
          clientId: "client-id",
        });
      }
      if (String(input) === "/api/session") {
        return jsonResponse({ ok: false }, 401);
      }
      return jsonResponse({ ok: true });
    },
  });
  harness.sessionStorage.setItem(
    "hr_org_microsoft_state",
    JSON.stringify({
      state: "expected-state",
      nonce: "expected-nonce",
      codeVerifier: "expected-verifier",
      silent: true,
    }),
  );

  await harness.api.startApplication();

  assert.equal(harness.initCalls(), 1);
  assert.equal(harness.assignedUrls.length, 0);
  assert.equal(harness.notifications.length, 0);
  assert.equal(harness.currentUrl().search, "");
  assert.equal(
    harness.elements.get("login-overlay")?.classList.contains("active"),
    false,
  );
});

test("unexpected silent callbacks toast and still continue as Viewer", async () => {
  const harness = createAuthHarness({
    url: "https://hr.example.test/?pfig_sso=1&error=server_error&error_description=Unexpected&state=expected-state",
    fetchImpl: async (input) => {
      if (String(input) === "/api/config") {
        return jsonResponse({
          tenantId: "tenant-id",
          clientId: "client-id",
        });
      }
      if (String(input) === "/api/session") {
        return jsonResponse({ ok: false }, 401);
      }
      return jsonResponse({ ok: true });
    },
  });
  harness.sessionStorage.setItem(
    "hr_org_microsoft_state",
    JSON.stringify({
      state: "expected-state",
      nonce: "expected-nonce",
      codeVerifier: "expected-verifier",
      silent: true,
    }),
  );

  await harness.api.startApplication();

  assert.equal(harness.initCalls(), 1);
  assert.equal(harness.assignedUrls.length, 0);
  assert.equal(harness.currentUrl().search, "");
  assert.match(
    harness.notifications.at(-1)?.message || "",
    /Continuing as Anonymous Viewer/,
  );
  assert.equal(
    harness.elements.get("login-overlay")?.classList.contains("active"),
    false,
  );
});

test("interactive callback errors keep the Microsoft retry surface visible", async () => {
  const harness = createAuthHarness({
    url: "https://hr.example.test/?error=access_denied&error_description=Denied&state=expected-state",
    fetchImpl: async (input) => {
      if (String(input) === "/api/config") {
        return jsonResponse({
          tenantId: "tenant-id",
          clientId: "client-id",
        });
      }
      if (String(input) === "/api/session") {
        return jsonResponse({ ok: false }, 401);
      }
      return jsonResponse({ ok: true });
    },
  });
  harness.sessionStorage.setItem(
    "hr_org_microsoft_state",
    JSON.stringify({
      state: "expected-state",
      nonce: "expected-nonce",
      codeVerifier: "expected-verifier",
      silent: false,
    }),
  );

  await harness.api.startApplication();

  assert.equal(harness.initCalls(), 1);
  assert.equal(harness.currentUrl().search, "");
  assert.equal(
    harness.elements.get("login-overlay")?.classList.contains("active"),
    true,
  );
});

test("OAuth error callbacks preserve the outstanding PKCE attempt on invalid state", async (t) => {
  for (const [name, stateParameter] of [
    ["mismatched", "&state=wrong-state"],
    ["missing", ""],
  ]) {
    await t.test(name, async () => {
      const harness = createAuthHarness({
        url: `https://hr.example.test/?pfig_sso=1&error=login_required&error_description=No+session${stateParameter}`,
      });
      const savedAttempt = JSON.stringify({
        state: "expected-state",
        nonce: "expected-nonce",
        codeVerifier: "expected-verifier",
        silent: true,
      });
      harness.sessionStorage.setItem("hr_org_microsoft_state", savedAttempt);

      const result = await harness.api.processMicrosoftCallback();

      assert.deepEqual(
        JSON.parse(JSON.stringify(result)),
        { handled: true, session: null },
      );
      assert.equal(
        harness.sessionStorage.getItem("hr_org_microsoft_state"),
        savedAttempt,
      );
      assert.equal(harness.currentUrl().search, "");
      assert.match(
        harness.notifications.at(-1)?.message || "",
        /Continuing as Anonymous Viewer/,
      );
    });
  }
});

test("failed HR logout keeps the Admin session active", async () => {
  const harness = createAuthHarness({
    fetchImpl: async (input) => {
      if (String(input) === "/api/logout") {
        return jsonResponse({ ok: false, error: "Logout failed" }, 500);
      }
      return jsonResponse({ ok: true });
    },
  });
  harness.api.applyAuthSession({
    identity: { name: "HR Admin", canEdit: true },
    csrfToken: "known-csrf",
  });

  await assert.rejects(
    harness.api.signOutHrAdmin(),
    /HR sign-out failed with status 500/,
  );

  assert.equal(harness.api.getState().authSession.canEdit, true);
  assert.equal(
    harness.notifications.some(({ type }) => type === "success"),
    false,
  );
  assert.equal(
    harness.notifications.some(({ type }) => type === "error"),
    true,
  );
});

test("an unauthorized logout response cannot clear Admin state before success", async () => {
  const harness = createAuthHarness({
    fetchImpl: async (input) => {
      if (String(input) === "/api/logout") {
        return jsonResponse({ ok: false, error: "Expired" }, 401);
      }
      return jsonResponse({ ok: true });
    },
  });
  harness.api.applyAuthSession({
    identity: { name: "HR Admin", canEdit: true },
    csrfToken: "known-csrf",
  });

  await assert.rejects(
    harness.api.signOutHrAdmin(),
    /HR sign-out failed with status 401/,
  );

  assert.equal(harness.api.getState().authSession.canEdit, true);
  assert.equal(
    harness.notifications.some(({ type }) => type === "success"),
    false,
  );
});

test("HR logout fails closed when the Admin session has no CSRF token", async () => {
  const harness = createAuthHarness();
  harness.api.applyAuthSession({
    identity: { name: "HR Admin", canEdit: true },
    csrfToken: "",
  });

  await assert.rejects(
    harness.api.signOutHrAdmin(),
    /CSRF token/,
  );

  assert.equal(harness.fetchCalls.length, 0);
  assert.equal(harness.api.getState().authSession.canEdit, true);
  assert.equal(
    harness.notifications.some(({ type }) => type === "error"),
    true,
  );
});

test("Viewer mode blocks position-card drag mutations at their entry point", () => {
  assert.match(
    appSource,
    /function handleCardDragStart\(e\) \{\s*if \(isLayoutEditingBlocked\(\)\) return;\s*if \(!requireEditorAction\(/,
  );
});

function evaluateMutationSaves(harness) {
  const savePositionsSource = extractSourceRange(
    "async function savePositions()",
    "function sanitizeCollapsedNodeIds",
  );
  const saveAnnotationsSource = extractSourceRange(
    "async function saveAnnotations()",
    "function pushAnnotationHistory",
  );
  vm.runInContext(
    `${savePositionsSource}
     ${saveAnnotationsSource}
     globalThis.__mutationSaves = { savePositions, saveAnnotations };`,
    harness.context,
  );
  return harness.context.__mutationSaves;
}

function deferred() {
  let resolve;
  let reject;
  const promise = new Promise((resolvePromise, rejectPromise) => {
    resolve = resolvePromise;
    reject = rejectPromise;
  });
  return { promise, resolve, reject };
}

test("position saves serialize scoped routes and preserve an explicit reset", async () => {
  const harness = createAuthHarness({
    fetchImpl: async () => jsonResponse({ ok: true }),
  });
  harness.api.applyAuthSession({
    identity: { name: "HR Admin", canEdit: true },
    csrfToken: "known-csrf",
  });
  harness.context.positions = [{
    id: 12,
    title: "Sales manager",
    department: "Sales",
    managerId: null,
    employeeId: null,
    x: 100,
    y: 200,
    connectionRoutes: {
      Sales: { parentId: 12, branchOffsetX: 110, laneOffsetY: -30 },
    },
  }];

  const { savePositions } = evaluateMutationSaves(harness);
  assert.equal(await savePositions(), true);

  harness.context.positions[0].connectionRoutes = {};
  assert.equal(await savePositions(), true);

  const savedPayloads = harness.fetchCalls
    .filter(({ input, options }) => input === "/api/positions" && options.method === "PUT")
    .map(({ options }) => JSON.parse(options.body));
  assert.equal(savedPayloads.length, 2);
  assert.deepEqual(JSON.parse(savedPayloads[0][0].notes).connectionRoutes.Sales, {
    parentId: 12,
    branchOffsetX: 110,
    laneOffsetY: -30,
  });
  const resetRoutes = JSON.parse(savedPayloads[1][0].notes).connectionRoutes;
  assert.equal(Object.hasOwn(resetRoutes, "Sales"), false);
  assert.deepEqual(
    harness.positionRouteSerializationCalls.map(({ connectionRoutes }) => connectionRoutes),
    [{ Sales: { parentId: 12, branchOffsetX: 110, laneOffsetY: -30 } }, {}]
  );
  assert.deepEqual(
    JSON.parse(savedPayloads[0][0].notes).connectionRoutes,
    harness.positionRouteSerializationCalls[0].result
  );
  assert.deepEqual(resetRoutes, harness.positionRouteSerializationCalls[1].result);
  assert.equal(Object.hasOwn(resetRoutes, "__persistence_serializer__"), true);
});

test("rapid position candidates persist in order and only the newest response commits live state", async () => {
  const firstResponse = deferred();
  const secondResponse = deferred();
  let requestIndex = 0;
  const harness = createAuthHarness({
    fetchImpl: () => [firstResponse.promise, secondResponse.promise][requestIndex++],
  });
  harness.api.applyAuthSession({
    identity: { name: "HR Admin", canEdit: true },
    csrfToken: "known-csrf",
  });
  harness.context.positions = [{ id: 1, title: "Current" }];
  harness.api.recordConfirmedMutationState("positions");
  const { savePositions } = evaluateMutationSaves(harness);

  const firstSave = savePositions([{ id: 1, title: "First" }]);
  const secondSave = savePositions([{ id: 1, title: "Second" }]);
  await Promise.resolve();
  assert.equal(harness.fetchCalls.length, 1);

  firstResponse.resolve(jsonResponse({ ok: true }));
  assert.equal(await firstSave, true);
  await Promise.resolve();
  assert.equal(harness.fetchCalls.length, 2);
  assert.deepEqual(harness.context.positions, [{ id: 1, title: "Current" }]);

  secondResponse.resolve(jsonResponse({ ok: true }));
  assert.equal(await secondSave, true);
  assert.deepEqual(harness.context.positions, [{ id: 1, title: "Second" }]);
});

test("a queued reset supersedes an in-flight live drag save without stale commit", async () => {
  const dragResponse = deferred();
  const resetResponse = deferred();
  let requestIndex = 0;
  const harness = createAuthHarness({
    fetchImpl: () => [dragResponse.promise, resetResponse.promise][requestIndex++],
  });
  harness.api.applyAuthSession({
    identity: { name: "HR Admin", canEdit: true },
    csrfToken: "known-csrf",
  });
  harness.context.positions = [{
    id: 2,
    connectionRoutes: { Sales: { parentId: 1, branchOffsetX: 40, laneOffsetY: 20 } },
  }];
  harness.api.recordConfirmedMutationState("positions");
  const { savePositions } = evaluateMutationSaves(harness);

  const dragSave = savePositions();
  const resetSave = savePositions([{ id: 2, connectionRoutes: {} }]);
  await Promise.resolve();
  assert.equal(harness.fetchCalls.length, 1);

  dragResponse.resolve(jsonResponse({ ok: true }));
  assert.equal(await dragSave, true);
  assert.deepEqual(harness.context.positions[0].connectionRoutes, {
    Sales: { parentId: 1, branchOffsetX: 40, laneOffsetY: 20 },
  });

  resetResponse.resolve(jsonResponse({ ok: true }));
  assert.equal(await resetSave, true);
  assert.deepEqual(harness.context.positions[0].connectionRoutes, {});
});

test("a failed stale save cannot restore over a newer queued live edit", async () => {
  const staleResponse = deferred();
  const latestResponse = deferred();
  let requestIndex = 0;
  const harness = createAuthHarness({
    fetchImpl: () => [staleResponse.promise, latestResponse.promise][requestIndex++],
  });
  harness.api.applyAuthSession({
    identity: { name: "HR Admin", canEdit: true },
    csrfToken: "known-csrf",
  });
  harness.context.positions = [{ id: 1, title: "Confirmed" }];
  harness.api.recordConfirmedMutationState("positions");
  const { savePositions } = evaluateMutationSaves(harness);

  harness.context.positions = [{ id: 1, title: "First drag" }];
  const staleSave = savePositions();
  harness.context.positions = [{ id: 1, title: "Second drag" }];
  const latestSave = savePositions();

  staleResponse.resolve(jsonResponse({ error: "temporary failure" }, 500));
  assert.equal(await staleSave, false);
  assert.deepEqual(harness.context.positions, [{ id: 1, title: "Second drag" }]);

  latestResponse.resolve(jsonResponse({ ok: true }));
  assert.equal(await latestSave, true);
  assert.deepEqual(harness.context.positions, [{ id: 1, title: "Second drag" }]);
});

test("a failed latest save rolls back to the preceding queued success", async () => {
  const firstResponse = deferred();
  const secondResponse = deferred();
  let requestIndex = 0;
  const harness = createAuthHarness({
    fetchImpl: () => [firstResponse.promise, secondResponse.promise][requestIndex++],
  });
  harness.api.applyAuthSession({
    identity: { name: "HR Admin", canEdit: true },
    csrfToken: "known-csrf",
  });
  harness.context.positions = [{ id: 1, title: "Original" }];
  harness.api.recordConfirmedMutationState("positions");
  const { savePositions } = evaluateMutationSaves(harness);

  const firstSave = savePositions([{ id: 1, title: "First confirmed" }]);
  const secondSave = savePositions([{ id: 1, title: "Second rejected" }]);
  firstResponse.resolve(jsonResponse({ ok: true }));
  assert.equal(await firstSave, true);

  secondResponse.resolve(jsonResponse({ error: "temporary failure" }, 500));
  assert.equal(await secondSave, false);
  assert.deepEqual(
    JSON.parse(JSON.stringify(harness.context.positions)),
    [{ id: 1, title: "First confirmed" }],
  );
});

test("expired Admin card-drag save restores confirmed positions and local backup", async () => {
  const harness = createAuthHarness({
    fetchImpl: async (input) => {
      if (String(input) === "/api/positions") {
        return jsonResponse({ ok: false, error: "Expired" }, 401);
      }
      return jsonResponse({ ok: true });
    },
  });
  assert.equal(
    typeof harness.api.recordConfirmedMutationState,
    "function",
    "central mutation snapshots must be available",
  );
  harness.api.applyAuthSession({
    identity: { name: "HR Admin", canEdit: true },
    csrfToken: "known-csrf",
  });
  harness.context.positions = [{
    id: 7,
    title: "Confirmed",
    department: "HR",
    managerId: null,
    employeeId: null,
    x: 10,
    y: 20,
  }];
  harness.api.recordConfirmedMutationState("positions");
  harness.localStorage.setItem(
    "hr_positions",
    JSON.stringify(harness.context.positions),
  );
  harness.context.positions[0].x = 999;

  const { savePositions } = evaluateMutationSaves(harness);
  const saved = await savePositions();

  assert.equal(saved, false);
  assert.equal(harness.context.positions[0].x, 10);
  assert.equal(
    JSON.parse(harness.localStorage.getItem("hr_positions"))[0].x,
    10,
  );
});

test("expired Admin annotation save restores confirmed content and local backup", async () => {
  const harness = createAuthHarness({
    fetchImpl: async (input) => {
      if (String(input) === "/api/annotations") {
        return jsonResponse({ ok: false, error: "Read only" }, 403);
      }
      return jsonResponse({ ok: true });
    },
  });
  assert.equal(
    typeof harness.api.recordConfirmedMutationState,
    "function",
    "central mutation snapshots must be available",
  );
  harness.api.applyAuthSession({
    identity: { name: "HR Admin", canEdit: true },
    csrfToken: "known-csrf",
  });
  harness.context.annotations = [{
    id: "annotation-1",
    type: "text",
    text: "Confirmed text",
    x: 1,
    y: 2,
  }];
  harness.api.recordConfirmedMutationState("annotations");
  harness.localStorage.setItem(
    "hr_org_annotations",
    JSON.stringify(harness.context.annotations),
  );
  harness.context.annotations[0].text = "Rejected edit";

  const { saveAnnotations } = evaluateMutationSaves(harness);
  const saved = await saveAnnotations();

  assert.equal(saved, false);
  assert.equal(harness.context.annotations[0].text, "Confirmed text");
  assert.equal(
    JSON.parse(harness.localStorage.getItem("hr_org_annotations"))[0].text,
    "Confirmed text",
  );
});

test("consecutive annotation writes preserve gesture order and confirm only the submitted snapshot", async () => {
  const first = deferred();
  const second = deferred();
  let index = 0;
  const harness = createAuthHarness({ fetchImpl: () => [first.promise, second.promise][index++] });
  harness.api.applyAuthSession({ identity: { canEdit: true }, csrfToken: "fixture" });
  const { saveAnnotations } = evaluateMutationSaves(harness);
  harness.context.annotations = [{ id: "frame", x: 10 }];
  const move = saveAnnotations();
  harness.context.annotations[0].x = 20;
  const resize = saveAnnotations();
  await Promise.resolve();
  assert.equal(harness.fetchCalls.length, 1);
  assert.equal(JSON.parse(harness.fetchCalls[0].options.body)[0].x, 10);
  first.resolve(jsonResponse({ ok: true }));
  assert.equal(await move, true);
  await Promise.resolve();
  assert.equal(JSON.parse(harness.fetchCalls[1].options.body)[0].x, 20);
  assert.equal(JSON.parse(harness.localStorage.getItem("hr_org_annotations"))[0].x, 20);
  second.resolve(jsonResponse({ ok: false }, 403));
  assert.equal(await resize, false);
  assert.equal(harness.context.annotations[0].x, 10);
  assert.equal(JSON.parse(harness.localStorage.getItem("hr_org_annotations"))[0].x, 10);
});
