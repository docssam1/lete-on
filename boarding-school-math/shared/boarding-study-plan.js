(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.GFIELDStudyPlan = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  const key = "gfield-boarding-study-plan:v1";
  const courseIds = Object.freeze({
    "pre-algebra": "pre-algebra", prealgebra: "pre-algebra", "gfield-pre-algebra-v1": "pre-algebra",
    "algebra-1": "algebra-1", algebra1: "algebra-1", "gfield-algebra-1-v1": "algebra-1",
    "algebra-2": "algebra-2", algebra2: "algebra-2", "gfield-algebra-2-v1": "algebra-2",
    geometry: "geometry", "gfield-geometry-v1": "geometry",
    precalculus: "precalculus", "gfield-precalculus-v1": "precalculus"
  });
  const courseProgressPrefix = "gfield-us-course-progress:";

  function clean(value, catalog) {
    const saved = value && value.version === 1 ? value : {};
    const ids = Array.isArray(saved.items) ? saved.items : [];
    const opened = saved.opened && typeof saved.opened === "object" ? saved.opened : {};
    return {
      version: 1,
      items: Array.from(new Set(ids.filter(function (id) { return catalog.has(id); }))),
      active: ids.includes(saved.active) && catalog.has(saved.active) ? saved.active : "",
      opened: Object.fromEntries(Object.entries(opened).filter(function (entry) {
        return catalog.has(entry[0]) && Number.isFinite(entry[1]) && entry[1] > 0;
      }))
    };
  }

  function workbookCompletionKey(cluster) {
    return (["6.SP.A", "6.SP.B"].includes(cluster) ? "gfield-clinic-workbook:" : "gfield-unit-workbook:") + cluster + ":v1";
  }

  function canonicalCourseId(courseId) {
    return typeof courseId === "string" && Object.hasOwn(courseIds, courseId) ? courseIds[courseId] : "";
  }

  function courseLessonIds(courseId, units) {
    const canonical = canonicalCourseId(courseId);
    if (!canonical || !Array.isArray(units)) throw new TypeError("GFIELD_INVALID_COURSE_PROGRESS_SCOPE");
    const ids = [];
    const seenUnits = new Set();
    units.forEach(function (unit) {
      if (!unit || typeof unit.id !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(unit.id) || seenUnits.has(unit.id)) {
        throw new TypeError("GFIELD_INVALID_COURSE_PROGRESS_UNIT");
      }
      seenUnits.add(unit.id);
      const count = Array.isArray(unit.lessons) ? unit.lessons.length : unit.lessons;
      if (!Number.isSafeInteger(count) || count < 0) throw new TypeError("GFIELD_INVALID_COURSE_PROGRESS_LESSONS");
      for (let index = 1; index <= count; index += 1) ids.push("lesson-" + unit.id + "-" + index);
    });
    if (new Set(ids).size !== ids.length) throw new TypeError("GFIELD_DUPLICATE_COURSE_PROGRESS_ID");
    return ids;
  }

  function courseProgressKey(courseId) {
    const canonical = canonicalCourseId(courseId);
    if (!canonical) throw new TypeError("GFIELD_UNKNOWN_COURSE_PROGRESS_ID");
    return courseProgressPrefix + canonical + ":v1";
  }

  function cleanCourseProgress(value, canonical, validIds) {
    const saved = value && value.version === 1 && value.courseId === canonical && Array.isArray(value.completed) ? value.completed : [];
    const valid = new Set(validIds);
    const completed = [];
    const seen = new Set();
    saved.forEach(function (id) {
      if (typeof id !== "string" || !valid.has(id) || seen.has(id)) return;
      seen.add(id);
      completed.push(id);
    });
    return { version: 1, courseId: canonical, completed: completed };
  }

  function courseProgressSnapshot(saved, validIds) {
    const completed = new Set(saved.completed);
    const firstUnfinished = validIds.find(function (id) { return !completed.has(id); }) || "";
    return Object.freeze({
      courseId: saved.courseId,
      total: validIds.length,
      completedCount: completed.size,
      completed: Object.freeze(saved.completed.slice()),
      firstUnfinished: firstUnfinished,
      complete: validIds.length > 0 && completed.size === validIds.length
    });
  }

  function readCourseProgress(storage, courseId, units) {
    const canonical = canonicalCourseId(courseId);
    const validIds = courseLessonIds(canonical, units);
    let value = null;
    const raw = storage.getItem(courseProgressKey(canonical));
    if (raw) {
      try { value = JSON.parse(raw); } catch (_error) { value = null; }
    }
    return courseProgressSnapshot(cleanCourseProgress(value, canonical, validIds), validIds);
  }

  function setCourseLessonCompleted(storage, courseId, units, lessonId, checked) {
    const canonical = canonicalCourseId(courseId);
    const validIds = courseLessonIds(canonical, units);
    if (typeof lessonId !== "string" || !validIds.includes(lessonId) || typeof checked !== "boolean") {
      throw new TypeError("GFIELD_INVALID_COURSE_PROGRESS_LESSON");
    }
    const storageKey = courseProgressKey(canonical);
    let latest = null;
    const raw = storage.getItem(storageKey);
    if (raw) {
      try { latest = JSON.parse(raw); } catch (_error) { latest = null; }
    }
    const saved = cleanCourseProgress(latest, canonical, validIds);
    const completed = new Set(saved.completed);
    if (checked) completed.add(lessonId); else completed.delete(lessonId);
    storage.setItem(storageKey, JSON.stringify({ version: 1, courseId: canonical, completed: validIds.filter(function (id) { return completed.has(id); }) }));
    return readCourseProgress(storage, canonical, units);
  }

  function load(storage, catalog) {
    return clean(JSON.parse(storage.getItem(key) || "null"), catalog);
  }

  // Always read the latest saved order before applying an edit, including edits from another tab.
  function update(storage, catalog, change) {
    const plan = load(storage, catalog);
    change(plan);
    const next = clean(plan, catalog);
    storage.setItem(key, JSON.stringify(next));
    return next;
  }

  function move(plan, id, offset) {
    const from = plan.items.indexOf(id);
    const to = from + offset;
    if (from < 0 || to < 0 || to >= plan.items.length) return;
    plan.items.splice(from, 1);
    plan.items.splice(to, 0, id);
  }

  return Object.freeze({ key: key, clean: clean, load: load, update: update, move: move, workbookCompletionKey: workbookCompletionKey,
    canonicalCourseId: canonicalCourseId, courseProgressKey: courseProgressKey, courseLessonIds: courseLessonIds,
    readCourseProgress: readCourseProgress, setCourseLessonCompleted: setCourseLessonCompleted });
});
