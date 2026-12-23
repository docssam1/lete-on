(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) {
    root.GFIELDGrade7ChoiceWorkbookCore = api;
    root.GFIELDGrade7GeometryWorkbookCore = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const LOCALES = Object.freeze(["ko", "en", "zh-Hans"]);
  const CLUSTERS = Object.freeze({
    "7.G.A": Object.freeze({ suffix: "g-a", range: "7.G.A.1–3", standardsPath: "G", practice: 9, recheck: 3 }),
    "7.G.B": Object.freeze({ suffix: "g-b", range: "7.G.B.4–6", standardsPath: "G", practice: 9, recheck: 3 }),
    "7.SP.A": Object.freeze({ suffix: "sp-a", range: "7.SP.A.1–2", standardsPath: "SP", practice: 8, recheck: 4 }),
    "7.SP.B": Object.freeze({ suffix: "sp-b", range: "7.SP.B.3–4", standardsPath: "SP", practice: 8, recheck: 4 }),
    "7.SP.C.models": Object.freeze({ suffix: "sp-c-models", range: "7.SP.C.5–6 · 7b · 8c", standardsPath: "SP", practice: 8, recheck: 4 })
  });
  const STATISTICS_SCOPE_NOTICE = Object.freeze([
    "표본 자료를 표와 식으로 정리하고 풀이를 종이에 적어 보세요. 표본에서 모집단에 대해 추정할 때는 자료가 뒷받침하는 범위와 한계를 설명하세요.",
    "Organise sample data in tables and equations, showing your work on paper. When you infer something about a population from a sample, explain what the data supports and where its limits are.",
    "用表格和算式整理样本数据，并把过程写在纸上。根据样本推断总体时，说明数据支持什么结论，以及推断有哪些局限。"
  ]);
  const freeze = function (value) {
    if (!value || typeof value !== "object" || Object.isFrozen(value)) return value;
    Object.keys(value).forEach(function (key) { freeze(value[key]); });
    return Object.freeze(value);
  };
  function localized(value, field) {
    if (Array.isArray(value)) {
      if (value.length !== 3 || value.some(function (entry) { return typeof entry !== "string" || !entry.trim(); })) {
        throw new Error("G7_CHOICE_LOCALIZATION_INVALID:" + field);
      }
      return freeze({ ko: value[0], en: value[1], "zh-Hans": value[2] });
    }
    if (typeof value === "string" && value.trim()) return freeze({ ko: value, en: value, "zh-Hans": value });
    if (value && typeof value === "object" && LOCALES.every(function (locale) { return typeof value[locale] === "string" && value[locale].trim(); })) {
      return freeze({ ko: value.ko, en: value.en, "zh-Hans": value["zh-Hans"] });
    }
    throw new Error("G7_CHOICE_LOCALIZATION_INVALID:" + field);
  }
  function local(value, locale) {
    return value && (value[locale] || value.en || value.ko) || "";
  }
  function makeItem(item, section, strandKeys) {
    if (!item || typeof item.id !== "string" || !item.id.trim()) throw new Error("G7_CHOICE_ITEM_ID_REQUIRED");
    if (typeof item.standard !== "string" || !strandKeys.has(item.standard)) throw new Error("G7_CHOICE_STANDARD_UNKNOWN:" + item.standard);
    if (!Array.isArray(item.choices) || item.choices.length !== 4 || !Number.isInteger(item.answer) || item.answer < 0 || item.answer > 3) {
      throw new Error("G7_CHOICE_CHOICES_INVALID:" + item.id);
    }
    const choices = item.choices.map(function (choice, index) {
      return freeze({
        id: String.fromCharCode(65 + index),
        label: localized(choice, item.id + ":choice:" + index),
        correct: index === item.answer
      });
    });
    return freeze({
      id: item.id,
      section: section,
      strand: item.standard,
      standardIds: freeze([item.standard]),
      level: "core",
      kind: "multiple-choice",
      responseFormat: "multiple-choice",
      prompt: localized(item.prompt, item.id + ":prompt"),
      choices: freeze(choices),
      hint: localized(item.hint, item.id + ":hint"),
      solution: localized(item.solution, item.id + ":solution"),
      ...(item.visual == null ? {} : { visual: item.visual })
    });
  }
  function makeUnit(config) {
    const spec = config && CLUSTERS[config.cluster];
    if (!spec) throw new Error("G7_CHOICE_CLUSTER_INVALID");
    if (config.range !== spec.range) throw new Error("G7_CHOICE_RANGE_INVALID:" + config.cluster);
    if (!config.strands || typeof config.strands !== "object" || !Object.keys(config.strands).length) throw new Error("G7_CHOICE_STRANDS_REQUIRED");
    const strandKeys = new Set(Object.keys(config.strands));
    const strands = {};
    strandKeys.forEach(function (standard) { strands[standard] = localized(config.strands[standard], "strand:" + standard); });
    if (!Array.isArray(config.concepts) || !config.concepts.length) throw new Error("G7_CHOICE_CONCEPTS_REQUIRED");
    const conceptPages = config.concepts.map(function (concept, index) {
      return freeze({
        title: localized(concept.title, "concept:" + index + ":title"),
        body: localized(concept.body, "concept:" + index + ":body"),
        example: localized(concept.example, "concept:" + index + ":example")
      });
    });
    if (!Array.isArray(config.practice) || config.practice.length !== spec.practice || !Array.isArray(config.recheck) || config.recheck.length !== spec.recheck) {
      throw new Error("G7_CHOICE_ITEM_COUNT_INVALID:" + config.cluster);
    }
    const workbookItems = config.practice.map(function (item) { return makeItem(item, "practice", strandKeys); });
    const recheckItems = config.recheck.map(function (item) { return makeItem(item, "recheck", strandKeys); });
    const pack = freeze({
      schemaVersion: 1,
      id: "gfield-grade7-" + spec.suffix + "-unit-workbook-v1",
      clusterId: config.cluster,
      standardRange: config.range,
      standardsSource: "https://www.thecorestandards.org/Math/Content/7/" + spec.standardsPath + "/",
      completionKey: "gfield-unit-workbook:" + config.cluster + ":v1",
      learnerStage: "US Grade 7",
      contentOrigin: "gfield-original-authored-public-unit-workbook",
      conceptDelivery: "embedded",
      rights: freeze({ publication: "public", assetRights: "original", containsThirdPartyAssets: false }),
      title: localized(config.title, "title"),
      subtitle: localized(config.subtitle, "subtitle"),
      scopeNotice: localized(config.scopeNotice || (config.cluster.startsWith("7.SP.") ? STATISTICS_SCOPE_NOTICE : [
        "문제를 풀고 풀이를 종이에 적어 도형의 성질과 계산을 확인해 보세요.",
        "Solve each problem, show your work on paper, and check the geometry and calculations.",
        "完成题目，在纸上写出过程，并检查图形关系与计算。"
      ]), "scopeNotice"),
      studentSolutions: true,
      conceptPages: freeze(conceptPages),
      teacherObservation: localized(config.teacherObservation, "teacherObservation"),
      reflection: localized(config.reflection, "reflection"),
      reflectionPrompt: localized(config.reflectionPrompt, "reflectionPrompt"),
      printPlan: freeze({
        paperSizes: freeze(["A4", "Letter"]),
        itemsPerPracticePage: 2,
        conceptsPerPage: 2,
        teacherEdition: true,
        answerSheetSeparate: true,
        studentSolutionsOnlineOnly: true
      }),
      ui: freeze({
        sectionOrder: freeze(["practice", "recheck"]),
        sectionLabels: freeze({
          practice: localized(["연습", "Practice", "练习"], "practiceLabel"),
          recheck: localized(["재확인", "Recheck", "复核"], "recheckLabel"),
          lesson1: localized(["개념 1", "Concept 1", "概念 1"], "conceptLabel1"),
          lesson2: localized(["개념 2", "Concept 2", "概念 2"], "conceptLabel2"),
          lesson3: localized(["개념 3", "Concept 3", "概念 3"], "conceptLabel3")
        })
      }),
      workbookItems: freeze(workbookItems),
      recheckItems: freeze(recheckItems),
      strands: freeze(strands)
    });
    function solveItem(item) {
      const choice = item && item.choices && item.choices.find(function (entry) { return entry.correct; });
      return choice ? choice.id : "";
    }
    function evaluateResponse(item, response) { return Boolean(solveItem(item)) && String(response) === solveItem(item); }
    function choiceLabel(item, answer, locale) {
      const choice = item && item.choices && item.choices.find(function (entry) { return entry.id === answer; });
      return choice ? local(choice.label, locale) : "";
    }
    function formatResult(item, locale) { return choiceLabel(item, solveItem(item), locale || "en"); }
    function hintFor(item, locale) { return local(item && item.hint, locale); }
    function solutionFor(item, locale) { return local(item && item.solution, locale); }
    function renderVisual(item, locale) {
      return typeof config.renderVisual === "function" ? config.renderVisual(item, locale) || "" : "";
    }
    function validatePack() {
      const all = pack.workbookItems.concat(pack.recheckItems);
      if (pack.workbookItems.length !== spec.practice || pack.recheckItems.length !== spec.recheck || new Set(all.map(function (item) { return item.id; })).size !== all.length) {
        throw new Error("G7_CHOICE_PACK_COUNTS_INVALID:" + config.cluster);
      }
      all.forEach(function (item) {
        if (!item.prompt.ko || !item.prompt.en || !item.prompt["zh-Hans"] || item.choices.length !== 4 ||
          item.choices.filter(function (choice) { return choice.correct; }).length !== 1 ||
          !item.hint.ko || !item.hint.en || !item.hint["zh-Hans"] ||
          !item.solution.ko || !item.solution.en || !item.solution["zh-Hans"]) {
          throw new Error("G7_CHOICE_ITEM_INVALID:" + item.id);
        }
      });
      return true;
    }
    validatePack();
    return freeze({ pack, validatePack, evaluateResponse, solveItem, formatResult, choiceLabel, hintFor, solutionFor, renderVisual });
  }
  return Object.freeze({ makeUnit });
});
