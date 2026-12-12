(function () {
  "use strict";
  const graph = window.GFIELDConceptPaths;
  const language = window.GFIELDStudyLocale;
  if (!graph || !language) return;
  const params = new URLSearchParams(location.search);
  const KANGAROO_SOURCE_FIELDS = ["sourceProgram", "sourceYear", "sourceForm", "sourceQuestions"];
  const kangarooSourceRequested = params.get("sourceProgram") === "kangaroo";
  const copy = {
    title: ["개념을 연결해 공부하기", "Connect the concepts", "把概念联系起来学"],
    prompt: ["지점을 골라 개념과 연습을 확인하세요.", "Choose a point to open concepts and practice.", "选择一个学习点，查看概念与练习。"],
    question: ["이렇게 설명해 보세요", "Explain your reasoning", "说说你的思路"],
    prerequisite: ["먼저 익힐 개념", "Prerequisite", "先备概念"],
    recommended: ["함께 연결할 개념", "Helpful connection", "相关概念"],
    study: ["개념·연습", "Concepts and practice", "概念与练习"],
    animation: ["그림으로 배우기", "Visual lesson", "图解课程"],
    contest: ["경시 적용 연습", "Competition application", "竞赛应用练习"],
    add: ["이 단원 담기", "Add this unit", "添加本单元"],
    added: ["내 공부에 담은 단원", "Unit in my study list", "已加入清单的单元"],
    complete: ["단원 연습 완료", "Unit practice complete", "单元练习已完成"],
    check: ["다시 확인하기", "Recheck", "再次检测"],
    note: ["연결은 학습 안내예요. 지점을 누르거나 자료를 열어도 완료로 표시하지 않아요.", "These are study connections. Selecting a point or opening material does not mark it complete.", "连线用于学习指导。选择学习点或打开资料不会被标记为完成。"],
    source: ["기출 복습에서 연결", "Linked from paper review", "来自真题复习"],
    standard: ["교재의 관련 기준", "Related material standards", "教材相关标准"],
    pending: ["학습 자료 준비 중", "Study materials in preparation", "学习资料准备中"]
  };
  const pick = value => Array.isArray(value) ? value[language.current() === "ko" ? 0 : language.current() === "en" ? 1 : 2] : value[language.current()] || value.ko;
  const text = key => pick(copy[key]);
  function currentRoadmapGrade() {
    const current = new URLSearchParams(location.search);
    const values = current.getAll("grade");
    if (values.length !== 1 || !/^(?:[3-9]|1[0-2])$/.test(values[0])) return null;
    return Number(values[0]);
  }
  function resourceGrade() {
    return currentRoadmapGrade() || params.get("grade") || "7";
  }
  function kangarooSourceFor(selectedPath, selectedNode) {
    if (!sourceContextActive || !kangarooSourceRequested || KANGAROO_SOURCE_FIELDS.some(key => params.getAll(key).length !== 1)
        || new URLSearchParams(location.search).get("sourceProgram") !== "kangaroo") return null;
    const grade = currentRoadmapGrade();
    const yearText = params.get("sourceYear");
    const form = params.get("sourceForm");
    const numberText = params.get("sourceQuestions");
    if (grade < 3 || grade > 12 || String(grade) !== params.get("grade")
        || !/^\d{4}$/.test(yearText || "") || !/^(?:[1-9]|[12]\d|30)$/.test(numberText || "")) return null;
    const year = Number(yearText);
    const library = window.GFIELDKangarooPaperLibrary;
    const paper = library?.paperFor(grade, year);
    if (!paper || paper.year !== year || paper.form !== form) return null;
    const maximum = Math.min(grade <= 4 ? 24 : 30, paper.officialKey?.answers?.length ?? 30);
    const number = Number(numberText);
    if (number > maximum || paper.officialKey?.voidedQuestions?.includes(number)) return null;
    const edition = paper.officialKey ? paper.printPublisher : "us";
    const tag = window.GFIELDKangarooStudyTags?.courseTagFor(year, form, edition, number);
    if (!tag) return null;
    const related = graph.studyForTags([tag]);
    const sourcePath = params.get("conceptPath");
    const sourceNode = params.get("conceptNode");
    if (!related || related.path.id !== sourcePath || related.node.id !== sourceNode
        || selectedPath.id !== sourcePath || selectedNode.id !== sourceNode) return null;
    return { year, form, grade, number };
  }
  let pathId = graph.paths.some(p => p.id === params.get("conceptPath")) ? params.get("conceptPath") : "";
  let nodeId = graph.nodes.some(n => n.id === params.get("conceptNode")) ? params.get("conceptNode") : "";
  let lastItem = null;
  let sourceContextActive = true;
  let currentOptions;
  function el(tag, value, className) {
    const node = document.createElement(tag);
    if (value) node.textContent = value;
    if (className) node.className = className;
    return node;
  }
  function resource(href, label, selectedPath, selectedNode, kangarooSource) {
    const url = new URL(href, location.href);
    url.searchParams.set("locale", language.current());
    url.searchParams.set("study", "1");
    url.searchParams.set("studyGrade", String(resourceGrade()));
    url.searchParams.set("conceptPath", selectedPath.id);
    url.searchParams.set("conceptNode", selectedNode.id);
    const evidencePatterns = { sourceProgram: /^(amc8|amc10|amc12|aime)$/, sourceYear: /^\d{4}$/, sourceForm: /^(A|B|C|D|I|II)?$/, sourceQuestions: /^\d{1,2}(,\d{1,2}){0,24}$/ };
    if (!kangarooSourceRequested) {
      Object.entries(evidencePatterns).forEach(([key, pattern]) => {
        if (sourceContextActive && params.has(key) && pattern.test(params.get(key))) url.searchParams.set(key, params.get(key));
      });
    } else if (kangarooSource) {
      KANGAROO_SOURCE_FIELDS.forEach(key => url.searchParams.set(key, params.get(key)));
    }
    const a = el("a", label, "study-link"); a.href = url.href;
    return a;
  }
  function completed(node, storage) {
    if (!node.cluster) return false;
    try { return storage.getItem(window.GFIELDStudyPlan.workbookCompletionKey(node.cluster)) === "complete-v1"; }
    catch (_error) { return false; }
  }
  function select(path, id) {
    pathId = path.id; nodeId = id || path.nodes[0];
    const url = new URL(location.href);
    url.searchParams.set("conceptPath", pathId); url.searchParams.set("conceptNode", nodeId);
    history.replaceState({}, "", url);
    render(currentOptions);
  }
  function render(options) {
    currentOptions = options;
    const host = document.getElementById("study-concept-path");
    if (!host) return;
    host.replaceChildren();
    if (!options.item && !pathId) { host.hidden = true; return; }
    host.hidden = false;
    const itemId = options.item ? options.item.id : "";
    if (lastItem && lastItem !== itemId) { pathId = ""; nodeId = ""; sourceContextActive = false; }
    lastItem = itemId;
    const path = graph.paths.find(p => p.id === pathId) || graph.forItem(options.item);
    pathId = path.id;
    const grade = Number(resourceGrade());
    const elementaryGrade = grade === 3 || grade === 4;
    const gradeScope = id => options.catalog.get(graph.nodes.find(candidate => candidate.id === id)?.cluster)?.gradeScope;
    const pathNodes = path.nodes.filter(id => gradeScope(id)?.includes(grade) ?? true);
    const node = graph.nodes.find(n => pathNodes.includes(n.id) && n.id === nodeId) || graph.nodes.find(n => pathNodes.includes(n.id) && n.cluster === itemId) || graph.nodes.find(n => n.id === pathNodes[0]);
    nodeId = node.id;
    const availableAtGrade = id => gradeScope(id)?.includes(grade);
    const elementaryCourse = elementaryGrade && availableAtGrade(node.id);
    const stateUrl = new URL(location.href);
    stateUrl.searchParams.set("conceptPath", path.id); stateUrl.searchParams.set("conceptNode", node.id);
    const changedSourceGrade = kangarooSourceRequested && stateUrl.searchParams.get("grade") !== params.get("grade");
    if (!sourceContextActive || changedSourceGrade) KANGAROO_SOURCE_FIELDS.forEach(key => stateUrl.searchParams.delete(key));
    history.replaceState({}, "", stateUrl);
    const section = el("section", "", "concept-path");
    section.setAttribute("aria-labelledby", "concept-path-title");
    const heading = el("h2", text("title")); heading.id = "concept-path-title";
    section.append(heading, el("p", text("prompt"), "study-muted"));
    const routes = el("div", "", "concept-path-routes"); routes.setAttribute("role", "group"); routes.setAttribute("aria-label", text("title"));
    graph.paths.filter(p => !elementaryCourse || p.nodes.some(availableAtGrade)).forEach(p => {
      const button = el("button", pick(p.title), "study-button"); button.type = "button";
      button.dataset.conceptPath = p.id; button.setAttribute("aria-pressed", String(p.id === path.id));
      button.addEventListener("click", () => { select(p, elementaryCourse ? p.nodes.find(availableAtGrade) : undefined); host.querySelector('[data-concept-path="' + p.id + '"]').focus(); });
      routes.append(button);
    });
    section.append(routes);
    const sourceProgram = params.get("sourceProgram");
    const sourceYear = Number(params.get("sourceYear"));
    const sourceForm = params.get("sourceForm") || "";
    const library = window.GFIELDAMCOriginalPaperLibrary;
    const format = library.formatFor(sourceProgram, sourceYear);
    const sourceQuestions = [...new Set((params.get("sourceQuestions") || "").split(",").map(Number).filter(n => Number.isInteger(n) && n > 0 && format && n <= format.itemCount))];
    if (sourceContextActive && format && library.formsFor(sourceProgram, sourceYear).includes(sourceForm) && sourceQuestions.length) {
      const source = el("p", text("source") + " · " + library.paperTitle(sourceProgram, sourceYear, sourceForm, language.current()) + " · " + sourceQuestions.join(", "), "concept-path-source");
      const sourceHref = "./competition-paper-review.html?" + new URLSearchParams({ grade: params.get("grade") || "7", program: sourceProgram, year: String(sourceYear), form: sourceForm });
      source.append(resource(sourceHref, language.current() === "ko" ? "회차 열기" : language.current() === "en" ? "Open paper" : "打开试卷", path, node));
      section.append(source);
    }
    const kangarooSource = kangarooSourceFor(path, node);
    if (kangarooSource) {
      const locale = language.current();
      const numberLabel = locale === "ko" ? kangarooSource.number + "번" : locale === "en" ? "Question " + kangarooSource.number : "第" + kangarooSource.number + "题";
      const source = el("p", kangarooSource.year + " Math Kangaroo · " + numberLabel, "concept-path-source");
      const link = el("a", locale === "ko" ? "그림판서" : locale === "en" ? "Worked solution" : "图解板书", "study-link");
      const href = new URLSearchParams({ year: String(kangarooSource.year), form: kangarooSource.form,
        grade: String(kangarooSource.grade), number: String(kangarooSource.number), locale: locale });
      link.href = "./kangaroo-worked-paper.html?" + href.toString();
      source.append(link);
      section.append(source);
    }
    const stops = el("ol", "", "concept-path-stops");
    const visibleStops = elementaryCourse ? pathNodes.filter(availableAtGrade) : pathNodes;
    visibleStops.forEach((id, index) => {
      const n = graph.nodes.find(candidate => candidate.id === id);
      const li = el("li");
      if (index > 0) li.dataset.connection = graph.edges.some(edge => edge.from === visibleStops[index - 1] && edge.to === id) ? "forward" : "parallel";
      const button = el("button", pick(n.title), "concept-path-stop"); button.type = "button";
      button.dataset.conceptNode = id; button.setAttribute("aria-pressed", String(id === node.id));
      button.addEventListener("click", () => { select(path, id); host.querySelector('[data-concept-node="' + id + '"]').focus(); });
      if (completed(n, options.storage)) button.append(el("span", text("complete"), "concept-path-badge"));
      li.append(button); stops.append(li);
    });
    section.append(stops);
    const detail = el("div", "", "concept-path-detail"); detail.setAttribute("aria-live", "polite");
    detail.append(el("h3", pick(node.title)), el("h4", text("question")), el("p", pick(node.evidence)));
    graph.edges.filter(edge => edge.to === node.id).forEach(edge => {
      const from = graph.nodes.find(n => n.id === edge.from);
      const p = el("p", "", "concept-path-reason");
      p.append(el("strong", text(edge.kind === "required" ? "prerequisite" : "recommended") + ": " + pick(from.title) + " "), document.createTextNode(pick(edge.reason)));
      detail.append(p);
    });
    const actions = el("div", "", "study-actions");
    if (node.href) actions.append(resource(node.href, text("study"), path, node, kangarooSource));
    else actions.append(el("span", text("pending"), "study-muted"));
    if (node.animation) actions.append(resource("./animated-math.html?lesson=" + node.animation, text("animation"), path, node));
    const requestedProgram = options.item && options.item.program || params.get("sourceProgram");
    const program = ["amc8", "amc10", "amc12", "aime"].includes(requestedProgram) ? requestedProgram : "amc8";
    if (!elementaryGrade && graph.practiceCounts[node.id][program]) {
      const target = program === "amc8" ? "amc8-topic-practice" : program + "-practice";
      const grade = params.get("grade") || { amc8: "7", amc10: "8", amc12: "10", aime: "8" }[program];
      const query = new URLSearchParams({ grade, sourceConcepts: node.tags.join(",") });
      actions.append(resource("./" + target + ".html?" + query, ({amc8: "AMC 8", amc10: "AMC 10", amc12: "AMC 12", aime: "AIME"}[program]) + " · " + text("contest"), path, node));
    }
    else if (!elementaryGrade && node.tags.length) {
      const pending = el("button", ({amc8: "AMC 8", amc10: "AMC 10", amc12: "AMC 12", aime: "AIME"}[program]) + " · " + text("pending"), "study-button"); pending.type = "button"; pending.disabled = true; actions.append(pending);
    }
    if (node.cluster && options.catalog.has(node.cluster)) {
      if (options.plan.items.includes(node.cluster)) actions.append(el("span", text("added"), "concept-path-added"));
      else {
        const add = el("button", text("add"), "study-button"); add.type = "button";
        add.dataset.conceptAdd = node.cluster; add.disabled = options.storageAvailable === false;
        add.addEventListener("click", () => {
          options.add(node.cluster);
          const selected = host.querySelector('[data-concept-node="' + node.id + '"]');
          if (selected) selected.focus();
        }); actions.append(add);
      }
      if (completed(node, options.storage)) actions.append(resource(node.href.replace("mode=workbook", "mode=recheck"), text("check"), path, node, kangarooSource));
    }
    detail.append(actions);
    if (node.standards.length) detail.append(el("p", text("standard") + ": " + node.standards.join(", "), "concept-path-standards"));
    section.append(detail, el("p", text("note"), "study-muted concept-path-note"));
    host.append(section);
  }
  window.GFIELDConceptPathView = Object.freeze({ render });
  const gradeLabel = document.getElementById("grade-label");
  if (gradeLabel && kangarooSourceRequested) new MutationObserver(() => { if (currentOptions) render(currentOptions); })
    .observe(gradeLabel, { childList: true, characterData: true, subtree: true });
})();
