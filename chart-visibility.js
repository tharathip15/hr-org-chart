(function (root) {
    const STORAGE_KEY = "hr_org_hidden_people_v1";
    const scopeKey = (view, mode) => JSON.stringify([view, mode]);
    const personKey = person => person?.personId ? `person:${person.personId}` : `employee:${person?.id}`;
    function createStore(storage) {
        let scopes = {};
        try {
            const saved = JSON.parse(storage?.getItem(STORAGE_KEY) || "{}");
            if (saved && typeof saved === "object" && !Array.isArray(saved)) {
                for (const [key, value] of Object.entries(saved)) {
                    if (Array.isArray(value)) scopes[key] = value.filter(item => typeof item === "string");
                }
            }
        } catch { /* Invalid or unavailable local storage starts with a visible chart. */ }
        const keys = (view, mode) => [...(scopes[scopeKey(view, mode)] || [])];
        function save(view, mode, values) {
            const next = { ...scopes };
            if (values.length) next[scopeKey(view, mode)] = [...new Set(values)];
            else delete next[scopeKey(view, mode)];
            storage?.setItem(STORAGE_KEY, JSON.stringify(next));
            scopes = next;
        }
        return {
            keys,
            hide(person, view, mode) { save(view, mode, [...keys(view, mode), personKey(person)]); },
            restore(key, view, mode) { save(view, mode, keys(view, mode).filter(value => value !== key)); },
            restoreAll(view, mode) { save(view, mode, []); },
            filterPositions(positions, people, view, mode) {
                const hidden = new Set(keys(view, mode));
                const byId = new Map(people.map(person => [String(person.id), person]));
                return positions.filter(position => {
                    const person = position.employeeId == null ? null : byId.get(String(position.employeeId));
                    return !person || !hidden.has(personKey(person));
                });
            }
        };
    }
    let storage;
    try { storage = root.localStorage; } catch { /* Session-only fallback. */ }
    root.ChartVisibility = Object.assign(createStore(storage), { createStore, personKey });
})(globalThis);
