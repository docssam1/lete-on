(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.GFIELDSimilarPracticeCompletion = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function (root) {
  "use strict";

  const PREFIX = "gfield-similar-practice:v1:";
  const MARKER = "1";
  const EVENT_NAME = "gfield:similar-practice-completion";
  const SASMO_FORMS = Object.freeze({
    "sasmo-2019-g6-baseline-a": Object.freeze({ version: "2019-g6-r1", maxQuestion: 25 }),
    "sasmo-2020-g6-local-a": Object.freeze({ version: "2020-g6-r1", maxQuestion: 25 }),
    "sasmo-2023-g6-local-a": Object.freeze({ version: "2023-g6-r1", maxQuestion: 25 })
  });
  const KANGAROO_FORMS = Object.freeze({
    "3-4": 24,
    "5-6": 30,
    "7-8": 30,
    "9-10": 30,
    "11-12": 30
  });
  const KANGAROO_PUBLISHERS = Object.freeze(["us", "cyprus", "mawhiba"]);
  const LEGACY_CYPRUS_STORAGE_FORMS = Object.freeze({
    2022: Object.freeze(["7-8", "11-12"]),
    2023: Object.freeze(["3-4", "5-6", "11-12"]),
    2024: Object.freeze(["3-4", "5-6", "7-8", "9-10", "11-12"]),
    2026: Object.freeze(["5-6", "7-8", "9-10"])
  });

  function storage() {
    try { return root.localStorage || null; }
    catch (_error) { return null; }
  }

  function dispatchChange(key) {
    try {
      const event = new root.CustomEvent(EVENT_NAME, { detail: { key: key } });
      root.dispatchEvent(event);
    } catch (_error) {
      // Persistence is useful without notifications; callers keep the current UI behavior.
    }
  }

  function makeScope(keyPrefix, maxQuestion) {
    function keyFor(question) {
      return Number.isInteger(question) && question >= 1 && question <= maxQuestion
        ? keyPrefix + ":q" + question
        : null;
    }
    function has(question) {
      const key = keyFor(question);
      const store = key && storage();
      if (!store) return false;
      try { return store.getItem(key) === MARKER; }
      catch (_error) { return false; }
    }
    function mark(question) {
      const key = keyFor(question);
      const store = key && storage();
      if (!store) return false;
      try {
        const existing = store.getItem(key);
        if (existing !== null) return existing === MARKER;
        store.setItem(key, MARKER);
        if (store.getItem(key) !== MARKER) return false;
        dispatchChange(key);
        return true;
      } catch (_error) { return false; }
    }
    return Object.freeze({ has: has, mark: mark });
  }

  function kangaroo(year, form, publisher) {
    if (!Number.isInteger(year) || year < 2019 || year > 2026
      || !Object.hasOwn(KANGAROO_FORMS, form)
      || !KANGAROO_PUBLISHERS.includes(publisher)) return null;
    // These verified Cyprus editions already used the legacy US completion namespace.
    const legacyForms = LEGACY_CYPRUS_STORAGE_FORMS[year];
    const storagePublisher = publisher === "cyprus" && legacyForms?.includes(form) ? "us" : publisher;
    return makeScope(PREFIX + "kangaroo:" + year + ":" + form + ":" + storagePublisher, KANGAROO_FORMS[form]);
  }

  function sasmo(formId, formVersion) {
    const form = SASMO_FORMS[formId];
    if (!form || form.version !== formVersion) return null;
    return makeScope(PREFIX + "sasmo:" + formId + ":" + form.version, form.maxQuestion);
  }

  function subscribe(callback) {
    if (typeof callback !== "function" || typeof root.addEventListener !== "function") return function () {};
    const notify = function (event) {
      const key = event.type === EVENT_NAME ? event.detail?.key : event.key;
      if (typeof key !== "string" || !key.startsWith(PREFIX)) return;
      try { callback(); }
      catch (_error) { /* A UI listener must not affect storage or other subscribers. */ }
    };
    root.addEventListener("storage", notify);
    root.addEventListener(EVENT_NAME, notify);
    return function () {
      root.removeEventListener("storage", notify);
      root.removeEventListener(EVENT_NAME, notify);
    };
  }

  return Object.freeze({ kangaroo: kangaroo, sasmo: sasmo, subscribe: subscribe });
});
