(() => {
  const $ = id => document.getElementById(id);
  const ILPUM_SEMESTERS = new Set(["4-1", "4-2", "6-2"]);
  const BOOKS = { ilpum: { title: "일품" }, silryeok: { title: "실력" }, simwha: { title: "심화" } };
  const SECTION_ORDER = { exploration: 0, example: 1, similar: 2, mission: 3, practice: 4 };
  const SECTION_NAME = { exploration: "개념탐구", example: "예제", similar: "유사문항", mission: "미션", practice: "확인학습", "creative-practice": "창작 연습" };
  const FILTER_TYPES = [{ key: "exploration", label: "개탐", name: "개념탐구" }, { key: "example", label: "예제", name: "예제" }, { key: "mission", label: "미션", name: "미션" }, { key: "practice", label: "확인", name: "확인학습" }, { key: "similar", label: "유사", name: "유사문제" }];
  const SPECIAL_SIMILAR_IDS = new Set(["4-1i-u1-p6-exploration-2"]);
  let bank = null, book = "ilpum", selectedType = null, currentQuestion = null, currentSeed = 0, toastTimer, requestId = 0;
  let bankLoadPromise = null, bankStyles = [], bankBase = "";
  const unitKindFilters = new Map();
  const seedFrom = text => { let value = 2166136261; for (const char of text) value = Math.imul(value ^ char.charCodeAt(0), 16777619); return value >>> 0; };
  /* 쌓은 분수·대분수·위첨자 마크업은 태그만 지우면 「1 4 5배」「cm 2」처럼 뜻이 바뀐다. 태그를 지우기 전에 「1 4/5배」「cm²」 표기로 되돌린다. */
  const mathMarkup = html => {
    const part = text => /^(?:\d+|□|[A-Za-z가-힣])$/u.test(text.trim()) ? text.trim() : `{${text.trim()}}`;
    return html.replace(/<span class="math-fraction"[^<>]*>\s*<span[^<>]*>([^<>]+)<\/span>\s*<span[^<>]*>([^<>]+)<\/span>\s*<\/span>/gu, (_, top, bottom) => `${part(top)}/${part(bottom)}`)
      .replace(/([A-Za-z0-9])?<span class="math-mixed-number"[^<>]*>\s*<span[^<>]*>([^<>]+)<\/span>\s*([^<>]+)<\/span>/gu, (_, before, whole, fraction) => `${before ? `${before} ` : ""}${whole.trim()} ${fraction.trim()}`)
      .replace(/<sup>\s*([23])\s*<\/sup>/gu, (_, power) => power === "2" ? "²" : "³");
  };
  const normalized = value => mathMarkup(String(value ?? "")).replace(/<\/?[a-z][\w:-]*(?:\s[^<>]*?)?\s*\/?>/giu, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
  const announce = message => { const toast = $("toast"); toast.textContent = message; toast.classList.add("is-visible"); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600); };
  function setApiStatus(ready, text) { $("apiDot").classList.toggle("is-ready", ready); $("apiStatus").textContent = text; }
  async function checkApi() { try { const response = await fetch("/api/health", { headers: { Accept: "application/json" } }); const health = await response.json(); setApiStatus(Boolean(health.ready), health.ready ? "선생님과 풀이할 수 있어요" : "저장된 풀이로 공부할 수 있어요"); } catch { setApiStatus(false, "저장된 풀이로 공부할 수 있어요"); } }
  function accessFor(grade, term) { try { return Boolean(bank?.access?.canAccess(Number(grade), Number(term))); } catch { return false; } }
  function filterKind(type) {
    const label = String(type.sourceItemLabel || "");
    if (type.sourceSection === "exploration" || /^개념탐구/u.test(label)) return "exploration";
    if (type.sourceSection === "example" || /^예제/u.test(label)) return "example";
    if (type.sourceSection === "mission" || /^(?:Mission|미션)/iu.test(label)) return "mission";
    if (type.sourceSection === "practice" || /^확인학습/u.test(label)) return "practice";
    return null;
  }
  function hasSimilar(type, question = null) {
    return SPECIAL_SIMILAR_IDS.has(type.id) || Number(question?.verifiedVariantCount ?? type.verifiedVariantCount) > 1;
  }
  function listTypes(grade, term) {
    if (!bank) return [];
    const semester = bank.curriculum.semesters.find(item => item.grade === Number(grade) && item.term === Number(term));
    if (!semester || !accessFor(grade, term)) return [];
    return semester.units.flatMap(unit => unit.subunits.flatMap(subunit => subunit.types.map(raw => {
      const type = { ...raw, grade: semester.grade, term: semester.term, semesterId: semester.id, unitId: unit.id, unitNumber: unit.number,
        unitName: unit.name, book: unit.book || "simwha", subunitId: subunit.id, subunitNumber: subunit.number, subunitName: subunit.name };
      type.generator = bank.generators.generatorKey(type);
      type.filterKind = filterKind(type);
      type.filterKinds = [type.filterKind, ...(hasSimilar(type) ? ["similar"] : [])].filter(Boolean);
      return { type, unit };
    }))).filter(({ type }) => type.book === book && type.generator && !type.reviewLocked);
  }
  function sectionRank(type) {
    if (type.sourceSection in SECTION_ORDER) return SECTION_ORDER[type.sourceSection];
    if (/^개념탐구/u.test(type.sourceItemLabel || "")) return 0;
    if (/^예제/u.test(type.sourceItemLabel || "")) return 1;
    if (/유사문항/u.test(type.label || type.name || "")) return 2;
    if (/^mission|^미션/u.test(type.sourceItemLabel || "")) return 3;
    if (/^확인학습/u.test(type.sourceItemLabel || "")) return 4;
    return 5;
  }
  function sectionLabel(type) { return SECTION_NAME[type.sourceSection] || (type.sourceItemLabel?.match(/^(개념탐구|예제|Mission|미션|확인학습)/u)?.[1] || "유형"); }
  function itemOrder(type) { const numbers = String(type.sourceItemLabel || "").match(/\d+/gu); return numbers ? numbers.map(Number) : [Number(type.typeNumber || type.number || 0)]; }
  function compareTypes(a, b) {
    const pageDelta = Number(a.sourcePrintedPage || 0) - Number(b.sourcePrintedPage || 0);
    if (pageDelta) return pageDelta;
    const rankDelta = sectionRank(a) - sectionRank(b);
    if (rankDelta) return rankDelta;
    const an = itemOrder(a), bn = itemOrder(b);
    for (let i = 0; i < Math.max(an.length, bn.length); i++) { const d = (an[i] || 0) - (bn[i] || 0); if (d) return d; }
    return 0;
  }
  function sortTypesByPage(types) {
    const pageSlots = [], pagedTypes = [];
    types.forEach((type, index) => {
      if (Number(type.sourcePrintedPage) > 0) { pageSlots.push(index); pagedTypes.push(type); }
    });
    if (pagedTypes.length < 2) return;
    pagedTypes.sort(compareTypes);
    pageSlots.forEach((slot, index) => { types[slot] = pagedTypes[index]; });
  }
  function renderFilters(preferredGrade = choiceValue("gradeFilter"), preferredTerm = choiceValue("termFilter")) {
    const semesters = bank?.curriculum.semesters || [], available = semesters.filter(s => accessFor(s.grade, s.term) && (book !== "ilpum" || ILPUM_SEMESTERS.has(`${s.grade}-${s.term}`)));
    const grades = [...new Set(available.map(s => s.grade))].sort((a,b) => a-b);
    $("gradeFilter").innerHTML = grades.map(grade => `<button class="choice-button" type="button" data-value="${grade}" aria-pressed="false">${grade}학년</button>`).join("");
    const preferred = available.find(s => s.grade === Number(preferredGrade) && s.term === Number(preferredTerm))
      || available.find(s => s.grade === 4 && s.term === 1) || available[0];
    if (!preferred) { $("bankNotice").textContent = "승인된 학년·학기가 없습니다. 문제은행 관리자 승인을 확인해 주세요."; $("unitList").innerHTML = '<div class="empty-library">승인된 학년·학기의 문제만 표시합니다.</div>'; return; }
    setChoice("gradeFilter", preferred.grade); renderTerms(preferred.grade, preferred.term);
  }
  function renderTerms(grade, preferredTerm) {
    const terms = (bank?.curriculum.semesters || []).filter(s => s.grade === Number(grade) && accessFor(s.grade, s.term) && (book !== "ilpum" || ILPUM_SEMESTERS.has(`${s.grade}-${s.term}`)));
    const activeTerm = terms.some(s => s.term === Number(preferredTerm)) ? preferredTerm : terms[0]?.term || 1;
    $("termFilter").innerHTML = terms.map(s => `<button class="choice-button" type="button" data-value="${s.term}" aria-pressed="false">${s.term}학기</button>`).join("");
    setChoice("termFilter", activeTerm); renderUnits();
  }
  function setChoice(id, value) {
    $(id).querySelectorAll(".choice-button").forEach(button => {
      const active = Number(button.dataset.value) === Number(value);
      button.classList.toggle("is-active", active); button.setAttribute("aria-pressed", String(active));
    });
  }
  function choiceValue(id) { return Number($(id).querySelector(".choice-button.is-active")?.dataset.value || 0); }
  function renderUnits() {
    window.AdvisorBoard?.reset?.(); requestId++;
    if (selectedType) { selectedType = null; currentQuestion = null; document.body.classList.remove("lesson-open"); $("activeLesson").hidden = true; $("emptyLesson").hidden = false; $("mobileBack").hidden = true; }
    if (!bank) return;
    const grade = choiceValue("gradeFilter"), term = choiceValue("termFilter");
    if (book === "ilpum" && !ILPUM_SEMESTERS.has(`${grade}-${term}`)) { $("unitList").innerHTML = '<div class="empty-library">일품은 4학년 1·2학기와 6학년 2학기 문항을 함께 공부해요.</div>'; return; }
    if (!accessFor(grade, term)) { $("unitList").innerHTML = '<div class="empty-library">이 학기 문항은 아직 승인되지 않았습니다.</div>'; return; }
    const items = listTypes(grade, term), byUnit = new Map();
    for (const entry of items) { if (!byUnit.has(entry.unit.id)) byUnit.set(entry.unit.id, { unit: entry.unit, types: [] }); byUnit.get(entry.unit.id).types.push(entry.type); }
    if (!byUnit.size) { $("unitList").innerHTML = '<div class="empty-library">선택한 교재에서 생성 가능한 검증 문항을 찾지 못했습니다.</div>'; $("bankNotice").textContent = "잠금 문항은 표시하거나 열지 않습니다."; return; }
    $("bankNotice").textContent = `${grade}학년 ${term}학기 · 잠금 해제된 문항만 연결했습니다.`;
    $("unitList").innerHTML = [...byUnit.values()].map(({ unit, types }) => {
      sortTypesByPage(types);
      const filterKey = `${book}:${grade}-${term}:${unit.id}`, selectedKinds = unitKindFilters.get(filterKey) || new Set();
      const filters = FILTER_TYPES.filter(({ key }) => types.some(type => type.filterKinds.includes(key)));
      return `<section class="unit-block" data-filter-key="${filterKey}"><div class="unit-heading"><button class="unit-toggle" type="button" aria-expanded="false" aria-controls="unit-${unit.id}" data-unit-toggle="${unit.id}"><span class="unit-num">단원 ${unit.number}</span><span>${unit.name}</span><span class="chevron" aria-hidden="true">›</span></button><div class="unit-kind-filters" aria-label="${unit.name} 종류 필터">${filters.map(({ key, label, name }) => `<button class="unit-kind-filter${selectedKinds.has(key) ? " is-active" : ""}" type="button" data-kind-filter="${key}" aria-label="${name} 유형만 보기" aria-pressed="${selectedKinds.has(key)}" title="${name} 유형만 보기">${label}</button>`).join("")}</div></div><div class="unit-types" id="unit-${unit.id}" hidden>${types.map(type => {
        const label = type.sourceItemLabel || `유형 ${String(type.typeNumber || type.number).padStart(2,"0")}`;
        const hidden = selectedKinds.size > 0 && !type.filterKinds.some(kind => selectedKinds.has(kind));
        return `<button class="type-row" data-type-id="${type.id}" data-type-kind="${type.filterKind || ""}" data-type-kinds="${type.filterKinds.join(" ")}" type="button"${hidden ? " hidden" : ""}><span class="type-number">${label}</span><span class="type-info"><strong>${type.label || type.name}</strong><small>${type.book === "ilpum" && type.sourcePrintedPage ? `${type.sourcePrintedPage}쪽 · ` : ""}${sectionLabel(type)} · ${type.subunitName || unit.name}</small></span><span class="type-state">검증</span></button>`;
      }).join("")}</div></section>`;
    }).join("");
  }
  function enrichType(typeId) { const grade = choiceValue("gradeFilter"), term = choiceValue("termFilter"); return listTypes(grade, term).find(entry => entry.type.id === typeId)?.type || null; }
  /* 2026-12-07: 심화 생성기를 빌려 쓰는 실력 유형은 「교재 문제」에 교재 원문(textbookOriginal)을 쓴다. */
  function generate(type, seed) { return bank?.generators.textbookOriginal?.(type) || bank?.generators.generate(type, 1, 0, seed, type.variant ?? 0) || null; }
  /* 2026-12-09: 목록의 문항에 마우스를 올리거나 키보드 초점이 가면 문제를 팝업으로 미리 보여 준다(마우스가 있는 화면만).
     팝업 그림의 id를 바꾸고 판서 표시(data-board-target)를 떼어 열려 있는 문제·판서와 섞이지 않게 한다. */
  (() => {
    const hoverMedia = window.matchMedia?.("(hover:hover) and (pointer:fine) and (min-width:900px)");
    const list = $("unitList"); if (!list) return;
    const pop = document.createElement("div"); pop.id = "typePreview"; pop.className = "type-preview"; pop.hidden = true; pop.setAttribute("aria-hidden", "true");
    document.body.append(pop);
    const cache = new Map(); let timer = 0, current = null;
    function previewMarkup(typeId) {
      if (cache.has(typeId)) return cache.get(typeId);
      let html = "";
      try {
        const type = enrichType(typeId), question = type && generate(type, seedFrom(`preview:${typeId}`));
        if (question?.prompt) {
          const holder = document.createElement("template"); holder.innerHTML = render(question.prompt);
          holder.content.querySelectorAll("script,iframe,object,embed").forEach(node => node.remove());
          holder.content.querySelectorAll("[data-board-target]").forEach(node => node.removeAttribute("data-board-target"));
          const box = document.createElement("div"); box.append(holder.content); html = box.innerHTML;
          for (const id of new Set([...box.querySelectorAll("[id]")].map(node => node.id))) {
            const safe = id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            html = html.replace(new RegExp(`id="${safe}"`, "g"), `id="pv-${id}"`).replace(new RegExp(`url\\(#${safe}\\)`, "g"), `url(#pv-${id})`).replace(new RegExp(`href="#${safe}"`, "g"), `href="#pv-${id}"`);
          }
        }
      } catch { html = ""; }
      cache.set(typeId, html); return html;
    }
    function hide() { clearTimeout(timer); current = null; pop.hidden = true; }
    function show(row) {
      if (!hoverMedia?.matches || !row?.isConnected) return hide();
      const html = previewMarkup(row.dataset.typeId); if (!html) return hide();
      const rect = row.getBoundingClientRect(), left = rect.right + 14, width = Math.min(640, window.innerWidth - left - 18);
      if (width < 320) return hide();
      current = row; pop.textContent = "";
      const head = document.createElement("div"); head.className = "type-preview-head";
      const label = document.createElement("span"); label.textContent = row.querySelector(".type-number")?.textContent || "";
      const name = document.createElement("strong"); name.textContent = row.querySelector(".type-info strong")?.textContent || "";
      head.append(label, name);
      const body = document.createElement("div"); body.className = "question-prompt"; body.innerHTML = html;
      pop.append(head, body);
      Object.assign(pop.style, { left: `${left}px`, width: `${width}px`, top: "0px", visibility: "hidden" }); pop.hidden = false;
      const top = Math.max(12, Math.min(rect.top - 6, window.innerHeight - pop.offsetHeight - 12));
      pop.style.top = `${top}px`; pop.style.visibility = "";
    }
    list.addEventListener("mouseover", event => {
      const row = event.target.closest?.(".type-row");
      if (!row) return hide();
      if (row === current) return;
      clearTimeout(timer); timer = setTimeout(() => show(row), current ? 40 : 160);
    });
    list.addEventListener("mouseleave", hide);
    list.addEventListener("focusin", event => { const row = event.target.closest?.(".type-row"); if (row) { clearTimeout(timer); show(row); } else hide(); });
    list.addEventListener("focusout", hide);
    list.addEventListener("click", hide);
    list.addEventListener("scroll", hide, true);
    window.addEventListener("scroll", hide, true);
    window.addEventListener("resize", hide);
    document.addEventListener("keydown", event => { if (event.key === "Escape") hide(); });
  })();
  function chooseType(typeId, seed = null, supplied = null, practice = false, poolIndex = null) {
    const type = enrichType(typeId); if (!type) return announce("현재 승인된 검증 문항만 열 수 있어요.");
    const nextSeed = seed ?? seedFrom(`${type.id}:${Date.now()}`), question = supplied || generate(type, nextSeed);
    if (!question) return announce("이 문항의 문제를 불러오지 못했습니다.");
    requestId++;
    window.AdvisorBoard.reset();
    if (!practice) { originalQuestion = question; originalSeed = nextSeed; }
    currentPractice = practice; currentPoolIndex = practice ? poolIndex : null;
    $("similarButton").hidden = !hasSimilar(type, question);
    $("returnOriginal").hidden = !practice;
    $("answerInputWrap").hidden = !practice;
    $("answerInput").value = "";
    $("answerFeedback").textContent = "";
    $("startLesson").hidden = false;
    selectedType = type; currentQuestion = question; currentSeed = nextSeed;
    document.querySelectorAll(".type-row").forEach(row => row.classList.toggle("is-selected", row.dataset.typeId === type.id));
    $("emptyLesson").hidden = true; $("activeLesson").hidden = false;
    $("lessonBreadcrumb").textContent = `${type.grade}학년 ${type.term}학기 · ${type.unitName} · ${type.sourceItemLabel || sectionLabel(type)}`;
    $("lessonName").textContent = type.label || type.name; $("sourceBadge").textContent = practice ? "유사문제" : "교재 문제"; $("sourceBadge").classList.toggle("is-practice", practice);
    $("similarButton").textContent = practice ? "다른 유사문제" : "유사문제 풀기";
    $("questionPrompt").innerHTML = render(question.prompt || "문제 내용을 불러오지 못했습니다.");
    $("questionPrompt").querySelectorAll("script,iframe,object,embed").forEach(node => node.remove());
    renderNote(); resetHints(practice);
    document.querySelector(".lesson-columns")?.classList.toggle("has-figure", Boolean($("questionPrompt").querySelector("svg")));
    const answerText = String(question.answer || "").trim();
    const visualPlaceholder = Boolean(question.answerVisual) && answerText === "그림 예시 참고";
    const displayedAnswer = question.answerVisual ? answerText.replace(/(?:,\s*)?(?:\(\s*\d+\s*\)\s*)?(?:\(\s*(?:정답\s*그림(?:\s*참고)?|그림\s*예시\s*참고|답\s*그림\s*참고)\s*\)|그림\s*예시\s*참고|정답\s*그림(?:\s*참고)?|\(\s*답\s*그림\s*\)|\s*답\s*그림)(?:\s*,)?/gu, "").replace(/\s+/gu, " ").trim() : answerText;
    $("answerWrap").hidden = true; $("questionAnswer").innerHTML = visualPlaceholder ? "" : richText(normalized(displayedAnswer));
    if (question.answerVisual) {
      const diagram = document.createElement("div");
      diagram.className = "question-prompt";
      diagram.innerHTML = render(question.answerVisual);
      $("questionAnswer").append(diagram);
    }
    $("boardSurface").innerHTML = '<p class="board-hint">문제를 먼저 생각해 보고<br>풀이 시작을 눌러 보세요.</p>';
    $("mobileBack").hidden = false; document.body.classList.add("lesson-open");
    $("boardStatus").textContent = "한 단계씩 풀이를 따라가 보세요."; $("startLesson").disabled = false; $("startLesson").textContent = "풀이 시작 →";
    document.querySelector(".question-scroll").scrollTop = 0;
    if (practice) { announce("숫자가 바뀐 유사문제예요. 답을 써 보세요."); const card = document.querySelector(".question-card"); card.classList.remove("is-swapped"); void card.offsetWidth; card.classList.add("is-swapped"); }
    syncNoteUi();
  }
  function canonicalSteps(solution) {
    const holder = document.createElement("template"); holder.innerHTML = String(solution || "").replace(/<br\s*\/?\s*>/gi, "\n").replace(/<\/(div|li|p|tr)\s*>/gi, "</$1>\n");
    const fragment = holder.content;
    fragment.querySelectorAll("svg,style,script,[hidden]").forEach(node => node.remove());
    fragment.querySelectorAll("td + td, th + th, th + td, td + th").forEach(node => node.prepend(" · "));
    /* 2026-12-08: 쌓은 분수·대분수 마크업은 글자만 뽑으면 「323336」처럼 붙는다. 판서가 다시 쌓아 그리는 「323/336」 표기로 되돌린다(안쪽 분수부터). */
    const term = node => { const text = node.textContent.trim(); return /^(?:\d+|□|[A-Za-z가-힣])$/u.test(text) ? text : `{${text}}`; };
    const spaced = (node, text) => `${/[A-Za-z0-9]$/u.test(node.previousSibling?.textContent || "") ? " " : ""}${text}`;
    [...fragment.querySelectorAll(".math-fraction")].reverse().forEach(node => { const [top, bottom] = node.children; if (top && bottom) node.replaceWith(`${node.parentElement?.classList.contains("math-mixed-number") ? "" : spaced(node, "")}${term(top)}/${term(bottom)}`); });
    [...fragment.querySelectorAll(".math-mixed-number")].reverse().forEach(node => { const whole = node.firstElementChild?.textContent.trim() || ""; node.replaceWith(spaced(node, `${whole} ${node.textContent.trim().slice(whole.length).trim()}`)); });
    fragment.querySelectorAll("sup").forEach(node => { const text = node.textContent.trim(); if (text === "2" || text === "3") node.replaceWith(text === "2" ? "²" : "³"); });
    let lines = (fragment.textContent || "").split(/\n+/u).map(text => text.trim()).filter(Boolean);
    /* 한 문단으로 저장된 풀이는 문장 단위로 나누어 한 단계씩 보여 준다 (레벨업 풀이처럼) */
    if (lines.length <= 2) lines = lines.flatMap(line => line.split(/(?<=(?:다|요)\.)\s+/u).map(part => part.trim()).filter(Boolean));
    while (lines.length > 8) { let at = 0, best = Infinity; for (let i = 0; i < lines.length - 1; i++) { const size = lines[i].length + lines[i + 1].length; if (size < best) { best = size; at = i; } } lines.splice(at, 2, `${lines[at]} ${lines[at + 1]}`); }
    return lines.length ? lines : [normalized(solution) || "문제은행의 풀이 자료가 아직 없습니다."];
  }
  function escapeText(text) { const span = document.createElement("span"); span.textContent = String(text ?? ""); return span.innerHTML; }
  /* 문제은행과 같은 표기(쌓은 분수·제곱 단위). 문제은행 math-render.js를 쓴다 */
  const render = markup => window.HSE_MATH_RENDER ? window.HSE_MATH_RENDER.render(markup) : String(markup ?? "");
  const richText = text => render(escapeText(text));
  /* 지문 아래 글 표시: 구하는 것 · 주어진 것 (판서가 있으면 판서 자료의 값을 쓴다) */
  function renderNote(spec) {
    const box = $("promptNote"), info = spec ? { ask: spec.ask, given: spec.given } : (window.FigureMarks ? window.FigureMarks.autoNote($("questionPrompt")) : null);
    if (!info || (!info.ask && !(info.given || []).length)) { box.innerHTML = ""; box.hidden = true; return; }
    box.innerHTML = `${info.ask ? `<span class="pn-item pn-ask"><b>구하는 것</b> ${richText(info.ask)}</span>` : ""}${(info.given || []).length ? `<span class="pn-item pn-given"><b>주어진 것</b> ${richText(info.given.join(", "))}</span>` : ""}<span class="pn-item pn-step" hidden><b>쓰는 성질</b> <span id="promptNoteStep"></span></span>`;
    syncNote();
  }
  /* ---------- 힌트 먼저 보기 (레벨업처럼 하나씩 연다) ---------- */
  let hintItems = [], hintShown = 0, solveStarted = false;
  const askSentence = text => { const parts = String(text || "").replace(/\s+/gu, " ").split(/(?<=[.?!])\s+/u).map(t => t.trim()).filter(Boolean); return [...parts].reverse().find(t => /구하|몇|얼마|무엇|어느|어떤|쓰세요|쓰시오|찾아|나타내|그리|고르|설명/u.test(t)) || ""; };
  /* 실력·심화의 같은 문제에 연결된 문항(copyOfTypeId)은 자기 판서가 없으면 연결된 문제의 판서를 쓴다 */
  function boardFor(prompt) {
    const build = id => window.AdvisorBoards?.build(id, currentQuestion, prompt, { practice: currentPractice }) || null;
    return build(selectedType.id) || (selectedType.copyOfTypeId ? build(selectedType.copyOfTypeId) : null);
  }
  function buildHints() {
    const prompt = $("questionPrompt"), spec = boardFor(prompt);
    const auto = window.FigureMarks ? window.FigureMarks.autoNote(prompt) : { ask: "", given: [] };
    const plain = (() => { const box = prompt.cloneNode(true); box.querySelectorAll("svg,.ad-question-marks").forEach(n => n.remove()); return window.FigureMarks ? window.FigureMarks.plainOf(box) : (box.textContent || ""); })();
    const ask = spec?.ask || auto.ask || askSentence(plain), given = spec?.given || auto.given || [];
    const steps = spec ? spec.steps.map(st => String(st.t).split("\n")[0]) : canonicalSteps(currentQuestion.solution);
    const notes = spec ? [...new Set(spec.steps.map(st => st.note).filter(Boolean))] : [];
    const items = [];
    if (ask) items.push({ title: "무엇을 구하나요?", text: ask, mark: [ask] });
    if (given.length) items.push({ title: "문제에서 준 것", text: given.join(", "), mark: given });
    if (notes.length) items.push({ title: "떠올릴 성질", text: notes.join(" · ") });
    if (steps.length >= 2) items.push({ title: "첫 단계", text: steps[0] });
    if (!items.length) items.push({ title: "힌트", text: "문제를 한 번 더 천천히 읽고, 묻는 것에 밑줄을 그어 보세요." });
    return items;
  }
  function syncNote() {
    const box = $("promptNote"); if (!box.innerHTML) { box.hidden = true; return; }
    const showAsk = solveStarted || hintShown >= 1, showGiven = solveStarted || hintShown >= 2;
    const askEl = box.querySelector(".pn-ask"), givenEl = box.querySelector(".pn-given");
    if (askEl) askEl.hidden = !showAsk; if (givenEl) givenEl.hidden = !showGiven;
    box.hidden = !((askEl && showAsk) || (givenEl && showGiven) || solveStarted);
  }
  function markHints() {
    if (solveStarted || !window.FigureMarks) return;
    const prompt = $("questionPrompt"); prompt.querySelectorAll(".ad-question-marks").forEach(n => n.remove());
    const tokens = hintItems.slice(0, hintShown).flatMap(h => h.mark || []).filter(t => t && t.length <= 120); if (!tokens.length) return;
    const overlay = document.createElementNS("http://www.w3.org/2000/svg", "svg"); overlay.setAttribute("class", "ad-question-marks"); overlay.setAttribute("aria-hidden", "true");
    overlay.style.width = prompt.scrollWidth + "px"; overlay.style.height = prompt.scrollHeight + "px"; overlay.setAttribute("viewBox", `0 0 ${prompt.scrollWidth} ${prompt.scrollHeight}`);
    prompt.append(overlay); window.FigureMarks.highlight(prompt, overlay, tokens, true);
  }
  function renderHints() {
    const list = $("hintList");
    if (!hintShown) list.innerHTML = '<div class="hint-wait"><b>먼저 스스로 풀어 보세요.</b><span>막히면 힌트를 하나씩 열어 보세요.</span></div>';
    else list.innerHTML = hintItems.slice(0, hintShown).map((h, i) => `<div class="hint-item${i === hintShown - 1 ? " is-new" : ""}"><b class="hint-no">${i + 1}</b><div><strong>${richText(h.title)}</strong><p>${richText(h.text)}</p></div></div>`).join("");
    const left = hintItems.length - hintShown;
    $("hintCount").textContent = hintShown ? `힌트 ${hintShown} / ${hintItems.length}` : "";
    $("moreHint").textContent = !hintShown ? "힌트 보기" : left > 0 ? "힌트 하나 더" : "풀이 보기 →";
    list.scrollTop = list.scrollHeight; syncNote(); markHints();
  }
  function setTab(name) {
    $("tabHint").setAttribute("aria-selected", String(name === "hint")); $("tabSolve").setAttribute("aria-selected", String(name === "solve"));
    $("hintPanel").hidden = name !== "hint"; $("solvePanel").hidden = name !== "solve";
    if (name === "solve") window.dispatchEvent(new Event("resize"));
  }
  function resetHints() { hintItems = []; hintShown = 0; solveStarted = false; $("hintList").innerHTML = ""; setTab("hint"); if (selectedType || true) queueMicrotask(() => { if (currentQuestion && selectedType) { hintItems = buildHints(); renderHints(); } }); }
  $("moreHint").addEventListener("click", () => {
    if (!hintItems.length) return;
    if (hintShown >= hintItems.length) { setTab("solve"); return; }
    hintShown++; renderHints();
  });
  $("tabHint").addEventListener("click", () => setTab("hint"));
  $("tabSolve").addEventListener("click", () => setTab("solve"));
  function paintSteps(steps, finalAnswer, label, spec) {
    solveStarted = true; syncNote();
    $("startLesson").hidden = Boolean(window.AdvisorBoard);
    const visualAnswer = currentQuestion?.answerVisual ? finalAnswer.replace(/(?:,\s*)?(?:\(\s*\d+\s*\)\s*)?(?:\(\s*(?:정답\s*그림(?:\s*참고)?|그림\s*예시\s*참고|답\s*그림\s*참고)\s*\)|그림\s*예시\s*참고|정답\s*그림(?:\s*참고)?|\(\s*답\s*그림\s*\)|\s*답\s*그림)(?:\s*,)?/gu, "").replace(/\s+/gu, " ").trim() : finalAnswer;
    const boardAnswer = spec?.boardAnswer ?? visualAnswer;
    window.AdvisorBoard?.show?.({ steps, answer: boardAnswer, spec, onFinish: () => { $("answerWrap").hidden = Boolean(spec?.answerInPrompt); } });
    if (!window.AdvisorBoard) $("boardSurface").innerHTML = `${steps.map(step => `<p class="board-step">${richText(step)}</p>`).join("")}<button class="board-reveal" id="revealAnswer" type="button">풀이를 다 읽었어요 · 답 보기</button>`;
    $("boardSurface").querySelector("#revealAnswer")?.addEventListener("click", () => { $("answerWrap").hidden = false; });
    $("boardStatus").textContent = currentQuestion.practiceIndex != null ? label.replace("문제은행", "연습 문제") : label; $("startLesson").textContent = "풀이 다시 보기 ↻";
  }
  /* 판서는 글만 쓰므로 풀이 속 그림은 답 아래에 붙인다. 전용 CSS가 필요한 그림(class 있음)은 검게 나와 붙이지 않는다. */
  function appendSolutionFigures() {
    if ($("questionAnswer").querySelector("[data-solution-figures]")) return;
    const holder = document.createElement("template"); holder.innerHTML = String(currentQuestion.solution || "");
    const figures = [...holder.content.querySelectorAll("svg")].filter(node => !node.getAttribute("class") && !node.parentElement?.closest("svg"));
    if (!figures.length) return;
    const box = document.createElement("div"); box.className = "question-prompt"; box.dataset.solutionFigures = "";
    box.append(...figures); $("questionAnswer").append(box);
  }
  async function startLesson() {
    if (!currentQuestion || !selectedType) return;
    const expectedAnswer = normalized(currentQuestion.answer), savedSteps = canonicalSteps(currentQuestion.solution), thisRequest = ++requestId;
    const boardSpec = boardFor($("questionPrompt"));
    if (boardSpec) { renderNote(boardSpec); paintSteps(boardSpec.steps, expectedAnswer, "그림 위에 판서로 풀이해요.", boardSpec); return; }
    if (book === "silryeok") { appendSolutionFigures(); paintSteps(savedSteps, expectedAnswer, "문제은행에 저장된 풀이예요."); return; }   // 원장 지시(2026-12-08): 실력도 풀이를 보여 준다. 저장된 풀이를 그대로 쓴다
    $("startLesson").disabled = true; $("startLesson").textContent = "판서 준비 중…";
    $("boardStatus").textContent = "검증된 풀이를 차례대로 보여 드릴게요.";
    try {
      const response = await fetch("/api/lesson", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question: normalized(currentQuestion.prompt), answer: expectedAnswer, solution: savedSteps, verified: true }) });
      const payload = await response.json(); if (thisRequest !== requestId) return; if (!response.ok) throw new Error(payload.error || "Hermes API 연결이 준비되지 않았습니다.");
      if (normalized(payload.finalAnswer) !== expectedAnswer || !Array.isArray(payload.steps) || payload.steps.length < 1 || payload.steps.length > 8 || payload.steps.some(step => typeof step !== "string" || step.length > 240)) throw new Error("API 풀이가 저장된 정답과 다릅니다. 검증 풀이를 표시합니다.");
      paintSteps(payload.steps, expectedAnswer, "Claude가 문제은행 풀이를 정리했어요.");
    } catch (error) { if (thisRequest === requestId) paintSteps(savedSteps, expectedAnswer, "문제은행에 저장된 풀이예요."); }
    finally { if (thisRequest === requestId) $("startLesson").disabled = false; }
  }
  function setBook(nextBook) {
    if (!BOOKS[nextBook]) return; window.AdvisorBoard?.reset?.(); requestId++; document.body.classList.remove("lesson-open"); book = nextBook; document.body.dataset.book = nextBook; $("bookHeading").textContent = BOOKS[book].title;
    document.querySelectorAll(".teacher-card").forEach(card => { const active = card.dataset.book === book; card.classList.toggle("is-active", active); card.setAttribute("aria-pressed", String(active)); });
    $("welcome").hidden = true; $("studyShell").hidden = false; if (bank) renderFilters();
  }
  function setLoading(ratio) {
    const box = $("bankLoading"), pct = Math.round(Math.min(1, Math.max(0, ratio)) * 100);
    $("bankBar").style.width = pct + "%"; $("bankPct").textContent = pct + "%"; box.hidden = ratio >= 1;
  }
  /* 2026-12-07: 교재 그림의 선·채움과 빈칸·표·숫자 카드 모양은 문제은행 styles.css에 있다(없으면 모눈선·빈칸이 안 보인다).
     화면 틀은 가져오지 않고 문제 속 요소의 규칙만 문제 칸에 건다. 앱 스타일보다 앞에 넣어 겹치면 앱 쪽이 이긴다. */
  async function loadFigureStyles() {
    /* 배포본은 CSS를 한 파일로 묶어 이름이 바뀌므로 목록에서 찾지 않고 원본 styles.css를 직접 읽는다 */
    if (!bankBase) return;
    const href = new URL("styles.css?v=20261222-badge-1", bankBase).href;
    try {
      const sheet = new CSSStyleSheet(); sheet.replaceSync(await (await fetch(href)).text());
      const figure = /^(?:svg)?\.(?:geometry-diagram|source\d{2}|source-)/u;
      const content = /^\.(?:problem-table|equation|sequence|long-operation|math-|marked-digit|is-digit|digit-card|number-|choice-|condition-list|division-|fraction-series|solution-answer-caption|graph-|line-chart|bar-chart|pictograph-|large-icons|small-icons|dice-|cuboid-|triangle-|isosceles-|equilateral-|matchstick-|folded-|rectangle-triangle|area-e2|four-fours)/u;
      /* 쉼표로 이은 선택자를 괄호 밖에서만 나눈다 */
      const selectorList = text => { const out = [""]; let depth = 0; for (const char of text) { if (char === "(") depth++; else if (char === ")") depth--; if (char === "," && !depth) out.push(""); else out[out.length - 1] += char; } return out.map(part => part.trim()); };
      /* 문제은행에서 문항 틀(.question-prompt·.question-item)에 건 규칙은 앱의 문제 칸으로 옮겨 건다 */
      /* 2026-12-08: 그림용 규칙이 판서 층(.ad-layer)의 색·채움·글자 크기를 덮지 않게 뺀다(:where 라 우선순위는 그대로) */
      const outsideBoard = part => part.replace(/(::[a-z-]+(?:\([^)]*\))?)?$/iu, ":where(:not(.ad-layer, .ad-layer *))$1");
      const scoped = part => {
        const item = /^:is\(\.question-item,\s*\.solution-item,\s*\.solution-viewer-content\)\s+/u;
        if (item.test(part)) return part.replace(item, ".question-prompt ");
        const bare = part.replace(/^\.question-prompt\s+/u, "");
        return bare !== part || figure.test(part) || content.test(part) ? `:where(.question-prompt) ${bare}` : "";
      };
      const walk = rules => [...rules].map(rule => {
        if (rule.selectorText === ":root") {
          const vars = [...rule.style].filter(name => name.startsWith("--")).map(name => `${name}:${rule.style.getPropertyValue(name)}`);
          return vars.length ? `:where(.question-prompt){${vars.join(";")}}` : "";
        }
        if (rule.selectorText) {
          const parts = selectorList(rule.selectorText).map(scoped).filter(Boolean).map(outsideBoard);
          return parts.length ? `${parts.join(",")}{${rule.style.cssText}}` : "";
        }
        if (rule.media && !/print/u.test(rule.media.mediaText)) { const inner = walk(rule.cssRules); return inner ? `@media ${rule.media.mediaText}{${inner}}` : ""; }
        return "";
      }).join("");
      const style = document.createElement("style"); style.dataset.bankFigures = ""; style.textContent = walk(sheet.cssRules);
      document.head.prepend(style);
    } catch { /* 그림 스타일이 없어도 문제 풀이는 이어진다 */ }
  }
  async function loadBank() {
    if (bank) return bank;
    if (bankLoadPromise) return bankLoadPromise;
    bankLoadPromise = (async () => {
      const bankIndexUrl = new URL("../question-bank/index.html", location.href);
      const response = await fetch(bankIndexUrl, { cache: "no-store" });
      if (!response.ok) throw new Error("문제은행 파일을 읽지 못했습니다.");
      const html = await response.text();
      const doc = new DOMParser().parseFromString(html, "text/html");
      bankBase = new URL("./", bankIndexUrl).href;
      bankStyles = [...doc.querySelectorAll('link[rel="stylesheet"][href]')].map(link => new URL(link.getAttribute("href"), bankIndexUrl).href);
      loadFigureStyles();
      const sources = [...doc.querySelectorAll("script[src]")].map(script => script.getAttribute("src"))
        .filter(src => src && !new URL(src, bankIndexUrl).pathname.endsWith("/app.js"));
      /* 파일은 한꺼번에 내려받고(async=false) 실행 순서만 문제은행과 같게 지킨다 */
      let loaded = 0; setLoading(0);
      await Promise.all(sources.map(src => new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.async = false; script.src = new URL(src, bankIndexUrl).href;
        script.onload = () => { setLoading(++loaded / sources.length); resolve(); };
        script.onerror = () => reject(new Error(`문제은행 자료를 불러오지 못했습니다: ${src}`));
        document.head.append(script);
      })));
      if (!window.HSE_CURRICULUM || !window.HSE_GENERATORS || !window.HSE_BANK_ACCESS) throw new Error("문제은행 생성기 연결이 준비되지 않았습니다.");
      bank = { curriculum: window.HSE_CURRICULUM, generators: window.HSE_GENERATORS, access: window.HSE_BANK_ACCESS };
      setLoading(1); renderFilters(); if (!$("studyShell").hidden) renderUnits(); checkApi();
      return bank;
    })().catch(error => {
      bankLoadPromise = null; $("bankLoading").hidden = true;
      $("bankNotice").textContent = "문제은행 연결 중입니다. 잠시 뒤 다시 시도해 주세요.";
      setApiStatus(false, "문제은행 연결을 확인해 주세요"); console.warn("advisor bank bridge:", error.message); throw error;
    });
    return bankLoadPromise;
  }
  document.querySelectorAll(".teacher-card").forEach(card => card.addEventListener("click", () => setBook(card.dataset.book)));
  $("backHome").addEventListener("click", () => { window.AdvisorBoard?.reset?.(); requestId++; document.body.classList.remove("lesson-open"); $("studyShell").hidden = true; $("welcome").hidden = false; });
  $("mobileBack").addEventListener("click", () => { window.AdvisorBoard?.reset?.(); requestId++; document.body.classList.remove("lesson-open"); $("activeLesson").hidden = true; $("emptyLesson").hidden = false; document.querySelectorAll(".type-row").forEach(row => row.classList.remove("is-selected")); });
  $("gradeFilter").addEventListener("click", event => { const button = event.target.closest(".choice-button"); if (!button) return; setChoice("gradeFilter", button.dataset.value); renderTerms(button.dataset.value); });
  $("termFilter").addEventListener("click", event => { const button = event.target.closest(".choice-button"); if (!button) return; setChoice("termFilter", button.dataset.value); renderUnits(); });
  $("unitList").addEventListener("click", event => {
    const kindToggle = event.target.closest("[data-kind-filter]");
    if (kindToggle) {
      const block = kindToggle.closest(".unit-block"), filterKey = block.dataset.filterKey, selectedKinds = new Set(unitKindFilters.get(filterKey) || []), kind = kindToggle.dataset.kindFilter;
      if (selectedKinds.has(kind)) selectedKinds.delete(kind); else selectedKinds.add(kind);
      if (selectedKinds.size) unitKindFilters.set(filterKey, selectedKinds); else unitKindFilters.delete(filterKey);
      block.querySelectorAll("[data-kind-filter]").forEach(button => {
        const active = selectedKinds.has(button.dataset.kindFilter);
        button.classList.toggle("is-active", active); button.setAttribute("aria-pressed", String(active));
      });
      block.querySelectorAll("[data-type-id]").forEach(row => {
        const kinds = (row.dataset.typeKinds || row.dataset.typeKind || "").split(/\s+/u).filter(Boolean);
        row.hidden = selectedKinds.size > 0 && !kinds.some(kind => selectedKinds.has(kind));
      });
      return;
    }
    const toggle = event.target.closest("[data-unit-toggle]");
    if (toggle) { const panel = document.getElementById(`unit-${toggle.dataset.unitToggle}`), open = toggle.getAttribute("aria-expanded") !== "true"; toggle.setAttribute("aria-expanded", String(open)); panel.hidden = !open; return; }
    const row = event.target.closest("[data-type-id]"); if (row) chooseType(row.dataset.typeId);
  });
  $("startLesson").addEventListener("click", startLesson);
  let originalQuestion = null, originalSeed = 0, currentPractice = false, currentPoolIndex = null;
  $("similarButton").addEventListener("click", () => {
    if (!selectedType) return;
    if (selectedType.id === "4-1i-u1-p6-exploration-2") {
      const pairs = [[347,26],[512,83],[769,45]];
      const index = ((currentQuestion.practiceIndex ?? -1) + 1) % pairs.length;
      const [bundles, loose] = pairs[index], bills = bundles*100 + loose;
      const q = {practiceIndex:index, prompt:originalQuestion.prompt.replace("628묶음", bundles+"묶음").replace("54장", loose+"장"),
        answer:bills*1000+"원", solution:`지폐 수는 ${bundles}×100+${loose}=${bills}장입니다.<br>한 장이 1000원이므로 전체 금액은 ${bills}×1000=${bills*1000}원입니다.`};
      chooseType(selectedType.id,currentSeed,q,true,index);
      return;
    }
    const made = bank.generators.textbookSimilars?.(selectedType) || [];
    if (made.length) { /* 교재 원문 구조로 만들어 둔 유사문제. 번호 100대는 예전 생성기 유사문제의 노트와 겹치지 않게 */
      const i = ((currentQuestion.practiceIndex ?? -1) + 1) % made.length;
      chooseType(selectedType.id, currentSeed, made[i], true, 100 + i);
      return;
    }
    const count = Number(currentQuestion.verifiedVariantCount || selectedType.verifiedVariantCount || 9);
    const signature = q => normalized(q.prompt) + "|" + normalized(q.answer);
    for (let offset = 1; offset <= Math.min(count, 16); offset++) {
      const index = ((currentQuestion.verifiedPoolIndex || 0) + offset) % count;
      const seed = seedFrom(selectedType.id + ":" + currentSeed + ":" + offset);
      const q = bank.generators.generate(selectedType, 1, 0, seed, index);
      if (!q || [currentQuestion, originalQuestion].some(prev => signature(prev) === signature(q))) continue;
      chooseType(selectedType.id, seed, q, true, index);
      return;
    }
    announce("이 유형에는 더 풀 수 있는 다른 문제가 없어요.");
  });
  /* 교재 원문에서 답이 하나 더 성립하는 문항. 답지 답과 함께 맞는 것으로 채점한다(유사문제에는 쓰지 않는다).
     일품 확인학습 28번: 몫이 가장 큰 나눗셈이 865÷34(차 10), 856÷34(차 19) 두 가지다. */
  const ALSO_CORRECT = { "4-1i-u3-p131-practice-28": ["19", "10,19", "19,10", "10과19", "19와10", "10또는19", "19또는10"] };
  $("checkAnswer").addEventListener("click", () => {
    const clean = v => normalized(v).normalize("NFC").replace(/\s/g, "").replace(/(\d),(?=\d{3}(?:\D|$))/g,"$1");
    /* 정답 끝의 「※답지 기준」 표시는 답이 아니므로 떼고 비교한다(남겨 두면 「12군데」처럼 단위까지 쓴 답이 틀림이 된다) */
    const entered = clean($("answerInput").value), answer = clean(currentQuestion.answer).replace(/※답지기준$/u, "");
    const also = !currentPractice && ALSO_CORRECT[selectedType?.id]?.includes(entered);
    /* 값 하나짜리 답(수·분수 + 단위)은 단위를 빼고 써도 맞는 것으로 본다. 이런 답만 틀림을 확실히 가릴 수 있다 */
    const numeric = answer.match(/^(-?\d+(?:\.\d+)?(?:\/\d+)?)([^\d\/.,()]*)$/u);
    const expectedRelations = answer.match(/[><=]/g)?.join("") || "";
    const enteredRelations = entered.match(/[><=]/g)?.join("") || "";
    const relationAnswer = expectedRelations.length >= 2 && /^[><=,()\d]+$/u.test(answer) && enteredRelations === expectedRelations;
    const correct = entered && (entered === answer || entered === numeric?.[1] || relationAnswer || also);
    $("answerFeedback").textContent = !entered ? "답을 먼저 써 보세요." : correct ? "맞았어요! 풀이도 확인해 보세요." : numeric ? "다시 계산해 보세요." : "표현이 다를 수 있어요. 풀이의 답과 비교해 보세요.";
    $("answerFeedback").classList.toggle("is-correct", Boolean(correct));
    if (!entered) return;
    if (correct) { if (noteSolved()) $("answerFeedback").textContent = "맞았어요! 오답노트에서 맞힌 문제로 옮겼어요."; }
    else if (numeric) { noteAdd("wrong", $("answerInput").value.trim()); $("answerFeedback").textContent = "다시 계산해 보세요. 오답노트에 담아 두었어요."; }
  });
  $("returnOriginal").addEventListener("click", () => chooseType(selectedType.id, originalSeed || currentSeed, originalQuestion));
  /* 질문하기(사진·글) 검색: 문제 글과 문제은행 원문 문항의 글자 쌍(bigram) 일치도 + 숫자 일치도 */
  const matchCache = new Map();
  const squash = text => String(text ?? "").replace(/[^0-9A-Za-z\u3131-\u318e\uac00-\ud7a3\u3260-\u327f°%]/gu, "");
  const bigrams = text => { const set = new Map(); for (let i = 0; i < text.length - 1; i++) { const g = text.slice(i, i + 2); set.set(g, (set.get(g) || 0) + 1); } return set; };
  const dice = (a, b) => { let hit = 0, total = 0; for (const n of a.values()) total += n; for (const n of b.values()) total += n; for (const [g, n] of a) hit += Math.min(n, b.get(g) || 0); return total ? 2 * hit / total : 0; };
  const numbersOf = text => String(text ?? "").match(/\d+(?:\.\d+)?/gu) || [];
  function questionPlain(type) {
    const q = bank.generators.textbookOriginal?.(type) || bank.generators.generate(type, 1, 0, seedFrom(type.id), 0); if (!q) return "";
    const box = document.createElement("div"); box.innerHTML = q.prompt || "";
    box.querySelectorAll("script,iframe,object,embed,style").forEach(n => n.remove());
    return box.textContent || "";
  }
  async function findByText(text) {
    await loadBank();
    const grade = Number(choiceValue("gradeFilter") || 4), term = Number(choiceValue("termFilter") || 1);
    const query = squash(text); if (query.length < 4) return [];
    const qGrams = bigrams(query), qNums = numbersOf(text), saved = book, out = [];
    try {
      for (const b of Object.keys(BOOKS)) {
        book = b;
        for (const { type, unit } of listTypes(grade, term)) {
          const key = `${b}:${type.id}`; let item = matchCache.get(key);
          if (!item) { const plain = questionPlain(type); item = { grams: bigrams(squash(plain)), nums: numbersOf(plain), plain }; matchCache.set(key, item); }
          if (!item.grams.size) continue;
          const nums = qNums.length ? qNums.filter(n => item.nums.includes(n)).length / qNums.length : 0;
          const score = 0.65 * dice(qGrams, item.grams) + 0.35 * nums;
          out.push({ id: type.id, book: b, score, title: `${type.sourceItemLabel ? type.sourceItemLabel + " · " : ""}${type.label || type.name}`, where: `${BOOKS[b].title} · ${unit.name}`, text: item.plain });
        }
      }
    } finally { book = saved; }
    return out.filter(x => x.score >= 0.3).sort((x, y) => y.score - x.score).slice(0, 4);
  }
  function openFromSearch(typeId, bookName) {
    if (!BOOKS[bookName]) return;
    if (book !== bookName || $("studyShell").hidden) setBook(bookName);
    chooseType(typeId);
  }

  /* ---------- 오답노트: 틀린 문제는 자동으로, 별표로 직접 담기. 이 기기 브라우저(localStorage)에만 저장 ---------- */
  const NOTE_KEY = "hsAdvisor.note.v1";
  const NOTEBOOK_KEY = "hsAdvisor.notebooks.v1"; /* 이름 붙여 저장한 오답노트(이 기기 브라우저에만) */
  let noteFilter = "todo", noteShown = [], notePicked = new Set(), notebooksShown = [];
  function readNotebooks() { try { const list = JSON.parse(localStorage.getItem(NOTEBOOK_KEY) || "[]"); return Array.isArray(list) ? list.filter(book => book && book.id && Array.isArray(book.items)) : []; } catch { return []; } }
  function writeNotebooks(list) { try { localStorage.setItem(NOTEBOOK_KEY, JSON.stringify(list.slice(0, 60))); return true; } catch { announce("저장 공간이 부족해 오답노트를 저장하지 못했어요."); return false; } }
  const defaultNoteName = () => { const d = new Date(); return `오답노트 ${d.getMonth() + 1}월 ${d.getDate()}일`; };
  function readNote() { try { const list = JSON.parse(localStorage.getItem(NOTE_KEY) || "[]"); return Array.isArray(list) ? list.filter(item => item && item.key && item.typeId) : []; } catch { return []; } }
  function writeNote(list) { try { localStorage.setItem(NOTE_KEY, JSON.stringify(list.slice(0, 300))); } catch { announce("저장 공간이 부족해 노트를 저장하지 못했어요."); } syncNoteUi(); }
  function noteKey() { return selectedType && currentQuestion ? `${book}:${selectedType.id}:${currentPractice ? `s${currentPoolIndex ?? currentSeed}` : "o"}` : ""; }
  function noteEntryNow(reason, myAnswer) {
    const box = document.createElement("div"); box.innerHTML = render(currentQuestion.prompt || ""); box.querySelectorAll("svg,script,style").forEach(node => node.remove());
    const text = (window.FigureMarks ? window.FigureMarks.plainOf(box) : box.textContent || "").replace(/\s+/gu, " ").trim();
    const entry = { key: noteKey(), book, grade: selectedType.grade, term: selectedType.term, typeId: selectedType.id, seed: currentSeed, baseSeed: originalSeed,
      practice: currentPractice, index: currentPoolIndex, unit: selectedType.unitName, label: selectedType.sourceItemLabel || sectionLabel(selectedType), name: selectedType.label || selectedType.name,
      text: text.slice(0, 90), reason, myAnswer: myAnswer || "", wrong: reason === "wrong" ? 1 : 0, addedAt: Date.now(), solvedAt: null };
    if (currentQuestion.generationMode === "textbook-original") entry.textbook = true;
    /* 문제은행 생성기로 다시 만들 수 없는 유사문제(직접 만든 것)는 글을 함께 저장한다 */
    if (currentPractice && currentQuestion.practiceIndex != null) entry.snap = { prompt: currentQuestion.prompt, answer: currentQuestion.answer, solution: currentQuestion.solution, ...(currentQuestion.answerVisual ? { answerVisual: currentQuestion.answerVisual } : {}) };
    return entry;
  }
  function noteAdd(reason, myAnswer) {
    const key = noteKey(); if (!key) return;
    const list = readNote(), at = list.findIndex(item => item.key === key);
    if (at < 0) list.unshift(noteEntryNow(reason, myAnswer));
    else { const item = list[at]; if (reason === "wrong") { item.wrong = (item.wrong || 0) + 1; item.reason = "wrong"; item.myAnswer = myAnswer || item.myAnswer; } item.solvedAt = null; list.splice(at, 1); list.unshift(item); }
    writeNote(list);
  }
  function noteSolved() {
    const list = readNote(), item = list.find(entry => entry.key === noteKey()); if (!item || item.solvedAt) return false;
    item.solvedAt = Date.now(); writeNote(list); return true;
  }
  function noteRemove(key) { writeNote(readNote().filter(item => item.key !== key)); }
  function syncNoteUi() {
    const list = readNote(), todo = list.filter(item => !item.solvedAt).length, saved = list.find(item => item.key === noteKey());
    document.querySelectorAll("[data-note-count]").forEach(node => { node.textContent = String(todo); node.hidden = !todo; });
    document.querySelectorAll(".note-open-home").forEach(node => { node.hidden = !list.length; });
    const button = $("noteSave"), on = Boolean(saved && !saved.solvedAt);
    button.setAttribute("aria-pressed", String(on)); button.setAttribute("aria-label", on ? "오답노트에서 빼기" : "오답노트에 담기");
    button.querySelector(".note-star").textContent = on ? "★" : "☆";
    if (!$("noteSheet").hidden) renderNoteList();
  }
  const noteDate = time => { const d = new Date(time); return `${d.getMonth() + 1}월 ${d.getDate()}일`; };
  function renderNoteList() {
    const list = readNote();
    document.querySelectorAll("[data-note-filter]").forEach(button => { const active = button.dataset.noteFilter === noteFilter; button.classList.toggle("is-active", active); button.setAttribute("aria-pressed", String(active)); });
    $("noteSheet").dataset.view = noteFilter;
    if (noteFilter === "saved") return renderNotebooks();
    noteShown = list.filter(item => noteFilter === "done" ? item.solvedAt : !item.solvedAt);
    const alive = new Set(list.map(item => item.key)); notePicked.forEach(key => { if (!alive.has(key)) notePicked.delete(key); });
    const picked = noteShown.filter(item => notePicked.has(item.key)).length;
    $("notePickBar").hidden = !noteShown.length;
    $("notePickCount").textContent = `${picked}개 골랐어요`;
    $("notePickAll").textContent = picked === noteShown.length && picked ? "모두 풀기" : "모두 고르기";
    $("examPrintOpen").disabled = !picked;
    $("notePrintOpen").disabled = !picked;
    $("noteList").innerHTML = noteShown.length ? noteShown.map((item, i) => {
      const tag = item.solvedAt ? '<em class="note-tag is-done">맞힘</em>' : item.wrong ? `<em class="note-tag is-wrong">틀림 ${item.wrong}번</em>` : '<em class="note-tag">담아 둠</em>';
      const where = `${BOOKS[item.book]?.title || ""} ${item.grade}-${item.term} · ${noteUnitName(item)} · ${item.label || ""}${item.practice ? " · 유사문제" : ""}`;
      const meta = `${noteDate(item.solvedAt || item.addedAt)}${item.myAnswer && !item.solvedAt ? ` · 내 답 ${item.myAnswer}` : ""}`;
      return `<article class="note-row"><label class="note-pick" aria-label="오답노트에 넣을 문제로 고르기"><input type="checkbox" data-note-pick="${i}"${notePicked.has(item.key) ? " checked" : ""}></label><button class="note-row-main" type="button" data-note-go="${i}"><span class="note-row-top"><b>${escapeText(where)}</b>${tag}</span><strong>${richText(item.name || "")}</strong><span class="note-row-text">${richText(item.text || "")}</span><small>${escapeText(meta)}</small></button><button class="note-row-del" type="button" data-note-del="${i}" aria-label="오답노트에서 빼기">×</button></article>`;
    }).join("") : `<div class="note-empty"><b>${noteFilter === "done" ? "아직 다시 풀어 맞힌 문제가 없어요." : list.length ? "다시 풀 문제를 모두 맞혔어요!" : "아직 담긴 문제가 없어요."}</b><span>${noteFilter === "done" ? "노트의 문제를 다시 풀어 맞히면 여기로 옮겨져요." : "문제 위의 ☆ 노트를 눌러 담으세요. 유사문제에서 답을 틀려도 담겨요. 고른 문제는 시험지나 오답노트로 만들 수 있어요."}</span></div>`;
  }
  const notebookFormat = entry => entry?.format === "exam" ? "exam" : "note";
  const notebookFormatLabel = entry => notebookFormat(entry) === "exam" ? "시험지형" : "오답노트형";
  function renderNotebooks() {
    notebooksShown = readNotebooks();
    $("notePickBar").hidden = true;
    $("noteList").innerHTML = notebooksShown.length ? notebooksShown.map((nb, i) => {
      const o = nb.options || {};
      const detail = `${notebookFormatLabel(nb)} · ${nb.items.length}문제${o.similar ? ` · 유사문제 ${o.similar}개씩` : ""}${o.answers ? " · 정답 및 해설 쪽" : ""} · ${noteDate(nb.createdAt)}`;
      const format = notebookFormat(nb);
      return `<article class="note-row note-book"><div class="note-row-main"><span class="note-row-top"><b>${escapeText(nb.name)}</b><em class="note-tag is-local">이 기기에 저장됨</em></span><small>${escapeText(detail)}</small></div><button class="note-book-print" type="button" data-notebook-print="${i}">${format === "exam" ? "시험지 다시 열기" : "오답노트 다시 열기"}</button><button class="note-row-del" type="button" data-notebook-del="${i}" aria-label="저장한 출력물 지우기">×</button></article>`;
    }).join("") : '<div class="note-empty"><b>아직 저장한 출력물이 없어요.</b><span>「다시 풀 문제」에서 문제를 고르고 「시험지 만들기」 또는 「오답노트 만들기」를 누르면 이 기기에 저장돼요. 같은 이름이어도 출력 형식이 다르면 각각 보관해요.</span></div>';
  }
  function openNoteSheet() { $("noteSheet").hidden = false; $("npName").placeholder = "비우면 형식별 기본 이름"; renderNoteList(); $("noteClose").focus(); }
  function closeNoteSheet() { $("noteSheet").hidden = true; }
  async function openNoteEntry(item) {
    closeNoteSheet();
    try { await loadBank(); } catch { return announce("문제은행을 불러오는 중이에요. 잠시 뒤 다시 눌러 주세요."); }
    if (!BOOKS[item.book]) return;
    if (book !== item.book || $("studyShell").hidden) setBook(item.book);
    if (!accessFor(item.grade, item.term)) return announce("이 학기 문항은 지금 열 수 없어요.");
    if (choiceValue("gradeFilter") !== Number(item.grade)) { setChoice("gradeFilter", item.grade); renderTerms(item.grade, item.term); }
    else if (choiceValue("termFilter") !== Number(item.term)) { setChoice("termFilter", item.term); renderUnits(); }
    const typeId = resolveNoteTypeId(item), type = enrichType(typeId); if (!type) return announce("이 문제는 문제은행에서 바뀌어 지금은 열 수 없어요.");
    if (!item.practice) return chooseType(typeId, item.seed, originalForNote(item, type));
    const base = generate(type, item.baseSeed || item.seed), again = item.snap ? { ...item.snap, practiceIndex: item.index } : bank.generators.generate(type, 1, 0, item.seed, item.index ?? 0);
    if (!base || !again) return announce("이 유사문제를 다시 만들지 못했어요.");
    originalQuestion = base; originalSeed = item.baseSeed || item.seed;
    chooseType(typeId, item.seed, again, true, item.index);
  }
  $("noteSave").addEventListener("click", () => {
    const key = noteKey(); if (!key) return;
    const saved = readNote().find(item => item.key === key);
    if (saved && !saved.solvedAt) { noteRemove(key); announce("오답노트에서 뺐어요."); } else { noteAdd("saved", ""); announce("오답노트에 담았어요."); }
  });
  document.querySelectorAll("[data-note-open]").forEach(button => button.addEventListener("click", openNoteSheet));
  $("noteClose").addEventListener("click", closeNoteSheet);
  $("noteSheet").addEventListener("click", event => {
    if (event.target === $("noteSheet")) return closeNoteSheet();
    const filter = event.target.closest("[data-note-filter]"); if (filter) { noteFilter = filter.dataset.noteFilter; return renderNoteList(); }
    const book = event.target.closest("[data-notebook-print]"); if (book) { const nb = notebooksShown[Number(book.dataset.notebookPrint)]; if (nb) showNotePrint(nb.items, nb.options || {}, nb.name, notebookFormat(nb)); return; }
    const bookDel = event.target.closest("[data-notebook-del]"); if (bookDel) { const nb = notebooksShown[Number(bookDel.dataset.notebookDel)]; if (nb && confirm(`「${nb.name}」 ${notebookFormatLabel(nb)}을(를) 이 기기에서 지울까요?`)) { writeNotebooks(readNotebooks().filter(entry => entry.id !== nb.id)); renderNotebooks(); } return; }
    if (event.target.closest("#notePickAll")) { const all = noteShown.length && noteShown.every(item => notePicked.has(item.key)); noteShown.forEach(item => all ? notePicked.delete(item.key) : notePicked.add(item.key)); return renderNoteList(); }
    const remove = event.target.closest("[data-note-del]"); if (remove) { const item = noteShown[Number(remove.dataset.noteDel)]; if (item) noteRemove(item.key); return; }
    const go = event.target.closest("[data-note-go]"); if (go) { const item = noteShown[Number(go.dataset.noteGo)]; if (item) openNoteEntry(item); }
  });
  $("noteSheet").addEventListener("change", event => {
    const pick = event.target.closest("[data-note-pick]"); if (!pick) return;
    const item = noteShown[Number(pick.dataset.notePick)]; if (!item) return;
    if (pick.checked) notePicked.add(item.key); else notePicked.delete(item.key);
    renderNoteList();
  });
  document.addEventListener("keydown", event => { if (event.key === "Escape" && !$("noteSheet").hidden) closeNoteSheet(); });
  window.addEventListener("storage", event => { if (event.key === NOTE_KEY) syncNoteUi(); });

  /* ---------- 오답노트 인쇄: A4 한 장에 2단 × 3줄 = 6칸, 칸마다 자르는 점선. 잘라서 공책에 붙여 쓴다 ----------
     인쇄 면은 문제은행 스타일을 그대로 건 iframe 안에 그린다(그림·분수가 문제은행 인쇄와 같은 모양). 글꼴은 명조. */
  const signatureOf = q => `${normalized(q.prompt)}|${normalized(q.answer)}`;
  /* 2026-12-07: 실력 4-1 각도 확인학습 31개가 3·4단원 아래에서 2단원 아래로 옮겨져 문항 id가 바뀌었다(옛 id는 새 곱셈·이동 문항이 다시 쓴다).
     예전에 담은 노트는 id만으로는 어느 쪽인지 알 수 없어, 저장해 둔 문제 글(item.text)이 맞는 쪽으로 찾아 준다. */
  const MOVED_ANGLE = { 3: [41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 54, 55, 56, 57, 58, 60, 61, 62], 4: [65, 66, 67, 69, 70, 71, 75, 77, 78, 79, 80] };
  const typeById = (item, id) => { const saved = book; try { book = item.book; return listTypes(item.grade, item.term).find(entry => entry.type.id === id)?.type || null; } finally { book = saved; } };
  function plainPrompt(question) {
    const box = document.createElement("div"); box.innerHTML = render((question && question.prompt) || ""); box.querySelectorAll("svg,script,style").forEach(node => node.remove());
    return (window.FigureMarks ? window.FigureMarks.plainOf(box) : box.textContent || "").replace(/\s+/gu, " ").trim().slice(0, 90);
  }
  function resolveNoteTypeId(item) {
    const m = /^4-1s-u([34])-practice-(\d+)-original$/u.exec(item.typeId || "");
    if (!m || item.book !== "silryeok" || !item.text || !(MOVED_ANGLE[m[1]] || []).includes(Number(m[2]))) return item.typeId;
    const moved = `4-1s-u2-practice-${m[2]}-original`, head = item.text.slice(0, 40);
    const same = id => { try { const type = typeById(item, id); if (!type) return false; const q = item.practice ? (item.snap || bank.generators.generate(type, 1, 0, item.seed, item.index ?? 0)) : generate(type, item.seed); return Boolean(q) && plainPrompt(q).slice(0, 40) === head; } catch { return false; } };
    if (same(item.typeId)) return item.typeId;
    return same(moved) ? moved : item.typeId;
  }
  /* 교재 원문으로 바뀌기 전에 담은 노트(textbook 표시 없음)는 저장해 둔 문제 글이 맞으면 그때 문제를 다시 만든다. */
  function originalForNote(item, type) {
    if (!item.textbook && item.text && bank.generators.textbookOriginal?.(type)) {
      const before = bank.generators.generate(type, 1, 0, item.seed, type.variant ?? 0);
      if (before && plainPrompt(before) === item.text) return before;
    }
    return generate(type, item.seed);
  }
  function typeForNote(item) { return typeById(item, resolveNoteTypeId(item)); }
  /* 옮겨진 각도 문항은 저장돼 있는 옛 단원명 대신 지금 단원명을 보여 준다. */
  function noteUnitName(item) { const id = resolveNoteTypeId(item); return id !== item.typeId ? typeById(item, id)?.unitName || item.unit || "" : item.unit || ""; }
  function questionForNote(item, type) {
    if (!item.practice) return originalForNote(item, type);
    if (item.snap) return { ...item.snap };
    return bank.generators.generate(type, 1, 0, item.seed, item.index ?? 0);
  }
  /* 같은 문제를 바꿔 낸 유사문제 n개(서로 다르게). 유형에 만들어 둔 것이 n개보다 적으면 있는 만큼만. */
  function similarsForNote(item, type, base, n) {
    const made = bank.generators.textbookSimilars?.(type) || [];
    if (made.length) { const skip = signatureOf(base); return made.filter(q => signatureOf(q) !== skip).slice(0, Math.max(0, n)); }
    const out = [], count = Number(base.verifiedVariantCount || type.verifiedVariantCount || 1);
    if (count <= 1 || n < 1) return out;
    const seen = new Set([signatureOf(base)]);
    for (let offset = 1; offset <= Math.min(count * 2, 32) && out.length < n; offset++) {
      const index = ((item.practice ? item.index ?? 0 : 0) + offset) % count;
      const q = bank.generators.generate(type, 1, 0, seedFrom(`${type.id}:print:${offset}`), index);
      if (!q) continue;
      const sig = signatureOf(q); if (seen.has(sig)) continue;
      seen.add(sig); out.push(q);
    }
    return out;
  }
  function notePrintCells(items, withOriginal, similarCount) {
    const cells = [];
    items.forEach(item => {
      const type = typeForNote(item); if (!type) return;
      const base = questionForNote(item, type); if (!base) return;
      const where = `${BOOKS[item.book]?.title || ""} ${item.grade}-${item.term} · ${noteUnitName(item)} · ${item.label || ""}`;
      if (withOriginal) cells.push({ where: where + (item.practice ? " · 유사문제" : ""), q: base });
      similarsForNote(item, type, base, similarCount).forEach((q, k) => cells.push({ where: `${where} · 유사문제 ${k + 1}`, q }));
    });
    return cells;
  }
  const NOTE_PRINT_CSS = `
    @page { size: A4 portrait; margin: 8mm; }
    html, body { margin: 0 !important; padding: 0 !important; min-width: 0 !important; background: #fff !important; color: #111 !important; }
    body.np, body.np .question-prompt { font-family: "Noto Serif KR", "Batang", "AppleMyungjo", "Nanum Myeongjo", serif !important; font-size: 10.5pt; line-height: 1.6; color: #111; }
    body.np svg text { font-family: "Noto Serif KR", "Batang", "AppleMyungjo", "Nanum Myeongjo", serif !important; }
    body.np * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    .np-page { box-sizing: border-box; width: 194mm; height: 280mm; margin: 0 auto; overflow: hidden; display: flex; flex-direction: column; break-after: page; page-break-after: always; }
    .np-page:last-child { break-after: auto; page-break-after: auto; }
    .np-cut { flex: none; height: 5mm; font-size: 7.5pt; line-height: 5mm; color: #555; }
    .np-grid { flex: 1; min-height: 0; display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: repeat(3, minmax(0, 1fr)); border-top: 1px dashed #555; border-left: 1px dashed #555; }
    .np-cell { box-sizing: border-box; min-width: 0; min-height: 0; display: flex; flex-direction: column; padding: 3.5mm 4.5mm 3mm; border-right: 1px dashed #555; border-bottom: 1px dashed #555; overflow: hidden; }
    .np-meta { flex: none; display: flex; align-items: baseline; gap: 2mm; margin-bottom: 1.5mm; font-size: 7.5pt; color: #444; }
    .np-meta b { flex: none; min-width: 5mm; font-size: 10pt; color: #111; }
    .np-meta span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .np-body { flex: 1; min-height: 0; overflow: hidden; }
    .np-cell .question-item, .np-answer .question-item { display: block !important; margin: 0 !important; padding: 0 !important; border: 0 !important; min-height: 0 !important; background: none !important; box-shadow: none !important; }
    .np-cell .question-prompt, .np-answer .question-prompt { margin: 0 !important; padding: 0 !important; font-weight: 400 !important; word-break: keep-all; overflow-wrap: anywhere; }
    .np-cell .question-prompt > :first-child { margin-top: 0 !important; }
    .np-cell svg { max-width: 100% !important; height: auto; max-height: 46mm; }
    .np-cell table { max-width: 100%; }
    .np-answers { height: auto; overflow: visible; display: block; }
    .np-answers h1 { margin: 0 0 3mm; padding-bottom: 2mm; border-bottom: 1px solid #111; font-size: 13pt; }
    .np-answer-list { display: block; }
    .np-answer { break-inside: avoid; page-break-inside: avoid; min-width: 0; padding: 2.5mm 0; border-bottom: 1px solid #ddd; font-size: 10.5pt; }
    .np-answer-head { display: flex; gap: 3mm; align-items: baseline; }
    .np-answer-head > b { flex: none; min-width: 6mm; }
    .np-answer-head > div { min-width: 0; overflow-wrap: anywhere; }
    .np-answer svg { display: block; max-width: 100% !important; height: auto; max-height: 65mm; overflow: visible !important; margin: 4mm auto !important; }
    .np-solution { min-width: 0; margin: 1.5mm 0 0 9mm; color: #222; line-height: 1.65; overflow-wrap: anywhere; }
    .np-solution > .np-solution-label { display: block; font-size: 9pt; font-weight: 700; margin-bottom: .6mm; }
    .np-solution .question-prompt { font: inherit !important; white-space: pre-line; overflow: visible !important; }
    .np-solution table { max-width: 100% !important; }
    .np-solution img { max-width: 100%; height: auto; max-height: 65mm; }
    .np-solution p { padding: 0 !important; margin: 0 0 1mm !important; color: inherit !important; font: inherit !important; }
    .np-solution-missing { color: #555; font-size: 9pt; }
    /* 시험지형: 네 칸에 풀이 공간을 남기고, 번호는 왼쪽에서 오른쪽으로 읽는다. */
    .np-exam-page { height: 281mm; }
    .np-exam-head { flex: none; display: grid; gap: 3mm; margin: 0 0 2mm; padding: 1mm 0 3mm; border-bottom: 1px solid #222; }
    .np-exam-head h1 { margin: 0; color: #111; font-size: 16pt; font-weight: 500; line-height: 1.2; text-align: center; }
    .np-exam-fields { display: grid; grid-template-columns: 1.4fr 1fr 1.2fr; gap: 5mm; align-items: end; font-size: 10pt; }
    .np-exam-fields > span { display: flex; min-width: 0; align-items: baseline; gap: 2mm; white-space: nowrap; }
    .np-exam-fields i { flex: 1; min-width: 5mm; height: 1em; border-bottom: 1px solid #222; }
    .np-exam-grid { flex: 1; min-height: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-rows: repeat(2, minmax(0, 1fr)); grid-auto-flow: column; column-gap: 9mm; row-gap: 6mm; }
    .np-exam-cell { box-sizing: border-box; display: flex; min-width: 0; min-height: 0; flex-direction: column; overflow: hidden; }
    .np-exam-number { flex: none; margin: 0 0 2mm; color: #111; font-size: 10pt; font-weight: 500; }
    .np-exam-cell .np-body { flex: 0 1 auto; height: auto; min-height: 0; overflow: hidden; }
    .np-exam-cell .question-item { display: block !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important; border: 0 !important; background: transparent !important; box-shadow: none !important; }
    .np-exam-cell .question-prompt { margin: 0 !important; padding: 0 !important; color: #111 !important; font-size: 10.5pt !important; font-weight: 400 !important; line-height: 1.6; overflow-wrap: anywhere; }
    .np-exam-cell .question-prompt > :first-child { margin-top: 0 !important; }
    .np-exam-cell svg { max-width: 100% !important; height: auto; max-height: 62mm; }
    .np-exam-cell table { max-width: 100%; margin-right: auto !important; margin-left: auto !important; text-align: center !important; }
    .np-exam-cell th, .np-exam-cell td { text-align: center !important; }
    .np-exam-workspace { flex: 1; min-height: 0; }
    .np-exam-answer { flex: none; display: flex; align-items: baseline; gap: 2mm; height: 8mm; font-size: 10pt; }
    .np-exam-answer b { font-weight: 400; }
    .np-exam-answer span { flex: 1; height: 1em; border-bottom: 1px solid #222; }
    @media screen {
      html { background: #8d8d8d !important; zoom: var(--np-zoom, 1); }
      body.np { padding: 10px 0 !important; background: transparent !important; }
      .np-page { width: 210mm; height: 297mm; padding: 8mm; margin: 0 auto 10px; background: #fff; box-shadow: 0 2px 12px rgba(0, 0, 0, .3); }
      .np-page.np-exam-page { height: 297mm; }
      .np-answers { height: auto; min-height: 60mm; }
    }`;
  function notePrintMarkup(cells, withAnswers, title, format = "note") {
    const exam = format === "exam", pageSize = exam ? 4 : 6;
    const pages = []; for (let i = 0; i < cells.length; i += pageSize) pages.push(cells.slice(i, i + pageSize));
    const cellHtml = (cell, number) => {
      if (!cell) return exam ? '<article class="np-exam-cell"></article>' : '<article class="np-cell"></article>';
      const prompt = `<div class="np-body"><div class="np-fit"><div class="question-item"><div class="question-prompt">${render(cell.q.prompt || "")}</div></div></div></div>`;
      return exam
        ? `<article class="np-exam-cell"><b class="np-exam-number">${number}</b>${prompt}<div class="np-exam-workspace" aria-hidden="true"></div><div class="np-exam-answer"><b>답</b><span></span></div></article>`
        : `<article class="np-cell"><header class="np-meta"><b>${number}</b><span>${escapeText(cell.where)}</span></header>${prompt}</article>`;
    };
    const grid = pages.map((page, p) => {
      if (exam) {
        const header = p === 0 ? `<header class="np-exam-head"><h1>${escapeText(title || "시험지")}</h1><div class="np-exam-fields"><span><b>이름</b><i></i></span><span><b>날짜</b><i></i></span><span><b>맞은 개수</b><i></i><b>/ ${cells.length}</b></span></div></header>` : "";
        return `<section class="np-page np-exam-page">${header}<div class="np-exam-grid">${Array.from({ length: 4 }, (_, k) => cellHtml(page[k], p * 4 + k + 1)).join("")}</div></section>`;
      }
      return `<section class="np-page"><div class="np-cut">✂ 점선을 따라 잘라 공책에 붙이고, 아래에 다시 풀어 보세요.</div><div class="np-grid">${Array.from({ length: 6 }, (_, k) => cellHtml(page[k], p * 6 + k + 1)).join("")}</div></section>`;
    }).join("");
    const solutionHtml = q => {
      const raw = String(q.solution || "").trim();
      const holder = document.createElement("template"); holder.innerHTML = render(raw);
      holder.content.querySelectorAll("script,iframe,object,embed,[hidden]").forEach(node => node.remove());
      const text = normalized(holder.innerHTML);
      const hasFigure = Boolean(holder.content.querySelector("svg,img,table"));
      const answer = normalized(q.answer);
      const onlyAnswer = !hasFigure && (!text || text.replace(/^(?:정답|답)\s*[:：]?\s*/u, "") === answer);
      return onlyAnswer
        ? '<span class="np-solution-missing">등록된 풀이가 아직 없습니다.</span>'
        : `<div class="solution-viewer-content question-prompt">${holder.innerHTML}</div>`;
    };
    const answers = withAnswers ? `<section class="np-page np-answers"><h1>정답 및 해설</h1><div class="np-answer-list">${cells.map((cell, i) => `<article class="np-answer"><div class="np-answer-head"><b>${i + 1}</b><div><strong>답</strong> ${richText(normalized(cell.q.answer))}${cell.q.answerVisual ? `<div class="question-item"><div class="question-prompt">${render(cell.q.answerVisual)}</div></div>` : ""}</div></div><div class="np-solution"><b class="np-solution-label">풀이</b>${solutionHtml(cell.q)}</div></article>`).join("")}</div></section>` : "";
    const links = bankStyles.map(href => `<link rel="stylesheet" href="${escapeText(href)}">`).join("");
    return `<!doctype html><html lang="ko"><head><meta charset="utf-8"><base href="${escapeText(bankBase)}"><title>${escapeText(title || (exam ? "시험지" : "오답노트"))}</title>${links}<style>${NOTE_PRINT_CSS}</style></head><body class="np ${exam ? "np-exam" : "np-note"}">${grid}${answers}</body></html>`.replace(/<script[\s\S]*?<\/script>/giu, "");
  }
  function fitNotePrint(frame) {
    const doc = frame.contentDocument; if (!doc) return;
    doc.querySelectorAll(".np-body").forEach(body => {
      const inner = body.querySelector(".np-fit"); if (!inner) return;
      /* 시험지형은 리사이즈 때 앞선 맞춤 배율을 먼저 걷어 실제 넘침만 다시 잰다. */
      if (body.closest(".np-exam-cell")) inner.style.zoom = "";
      let zoom = 1;
      for (let turn = 0; turn < 8; turn++) {
        const innerRect = inner.getBoundingClientRect(), bodyRect = body.getBoundingClientRect();
        const need = innerRect.height, room = bodyRect.bottom - innerRect.top;
        if (need <= room + 0.5 || zoom <= 0.5) break;
        zoom = Math.max(0.5, zoom * Math.max(0.8, room / need) * 0.98); inner.style.zoom = String(zoom);
      }
    });
    const px = doc.querySelector(".np-page")?.getBoundingClientRect().width || 794, current = Number(doc.documentElement.style.getPropertyValue("--np-zoom")) || 1;
    doc.documentElement.style.setProperty("--np-zoom", String(Math.min(1, (frame.clientWidth - 24) / (px / current))));
  }
  let notePrintName = "오답노트", notePrintFormat = "note";
  /* 출력 형식을 골라 문제·옵션을 이름과 함께 이 기기에 저장하고 미리보기를 연다 */
  async function makeNotebook(format) {
    const items = noteShown.filter(item => notePicked.has(item.key));
    if (!items.length) return announce("출력할 문제를 먼저 골라 주세요.");
    const options = { original: $("npOriginal").checked, similar: Number($("npSimilarCount").value) || 0, answers: $("npAnswers").checked };
    if (!options.original && !options.similar) return announce("틀린 문제나 유사문제 중 하나는 골라 주세요.");
    const name = ($("npName").value || "").replace(/[\\/:*?"<>|]+/gu, " ").trim().slice(0, 40) || (format === "exam" ? `시험지 ${defaultNoteName().replace(/^오답노트\s*/u, "")}` : defaultNoteName());
    const list = readNotebooks(), same = list.findIndex(entry => entry.name === name && notebookFormat(entry) === format);
    const entry = { id: same >= 0 ? list[same].id : `nb${Date.now().toString(36)}`, name, format, createdAt: Date.now(), items: items.map(item => ({ ...item })), options };
    if (same >= 0) list.splice(same, 1);
    list.unshift(entry);
    if (writeNotebooks(list)) announce(`「${name}」 ${notebookFormatLabel(entry)}을(를) 이 기기에 저장했어요.`);
    showNotePrint(entry.items, options, name, format);
  }
  async function showNotePrint(items, options, name, format = "note") {
    const withOriginal = options.original !== false, similarCount = Number(options.similar) || 0, withAnswers = options.answers !== false;
    try { await loadBank(); } catch { return announce("문제은행을 불러오는 중이에요. 잠시 뒤 다시 눌러 주세요."); }
    const cells = notePrintCells(items, withOriginal, similarCount);
    if (!cells.length) return announce(withOriginal ? "지금 열 수 있는 문제가 없어요." : "담긴 문제에 인쇄할 유사문제가 없어요.");
    notePrintFormat = format === "exam" ? "exam" : "note";
    notePrintName = name || (notePrintFormat === "exam" ? "시험지" : "오답노트");
    const frame = $("notePrintFrame"), run = $("notePrintRun");
    const info = notePrintFormat === "exam"
      ? `${notePrintName} · ${cells.length}문제 · 4문제씩 ${Math.ceil(cells.length / 4)}쪽${withAnswers ? " + 정답 및 해설 쪽" : ""}`
      : `${notePrintName} · ${cells.length}문제 · 6칸씩 ${Math.ceil(cells.length / 6)}쪽${withAnswers ? " + 정답 및 해설 쪽" : ""}`;
    $("notePrintInfo").textContent = `${info} · 준비 중…`;
    $("notePrintHeading").textContent = notePrintFormat === "exam" ? "시험지 인쇄" : "오답노트 인쇄";
    $("notePrint").setAttribute("aria-label", notePrintFormat === "exam" ? "시험지 인쇄 미리보기" : "오답노트 인쇄 미리보기");
    frame.title = notePrintFormat === "exam" ? "시험지 인쇄 면" : "오답노트 인쇄 면";
    run.setAttribute("aria-label", notePrintFormat === "exam" ? "시험지 인쇄" : "오답노트 인쇄");
    run.disabled = true; $("notePrint").hidden = false;
    /* 명조 글꼴이 다 실린 뒤에 인쇄를 연다. 글꼴이 오기 전에 찍으면 폭이 넓은 대체 글꼴로 나가 그림의 숫자가 선에 닿는다. */
    frame.onload = async () => {
      const fonts = frame.contentDocument?.fonts;
      if (fonts) try { await Promise.race([Promise.all([fonts.load('400 11px "Noto Serif KR"', "가1°"), fonts.load('700 11px "Noto Serif KR"', "가1")]).then(() => fonts.ready), new Promise(done => setTimeout(done, 8000))]); } catch { /* 글꼴을 못 불러와도 인쇄는 열어 준다 */ }
      fitNotePrint(frame); run.disabled = false; $("notePrintInfo").textContent = info;
    };
    frame.srcdoc = notePrintMarkup(cells, withAnswers, notePrintName, notePrintFormat);
  }
  $("examPrintOpen").addEventListener("click", () => makeNotebook("exam"));
  $("notePrintOpen").addEventListener("click", () => makeNotebook("note"));
  $("noteSheet").addEventListener("click", event => { if (event.target.closest("[data-note-filter]")) $("npName").placeholder = "비우면 형식별 기본 이름"; });
  $("notePrintClose").addEventListener("click", () => { $("notePrint").hidden = true; $("notePrintFrame").srcdoc = ""; });
  $("notePrintRun").addEventListener("click", () => { const view = $("notePrintFrame").contentWindow; if (!view) return; const before = document.title; document.title = notePrintName; view.focus(); view.print(); setTimeout(() => { document.title = before; }, 1500); });
  window.addEventListener("resize", () => { if (!$("notePrint").hidden) fitNotePrint($("notePrintFrame")); });
  window.AdvisorApp = { find: findByText, open: openFromSearch };
  syncNoteUi();
  checkApi(); loadBank();
})();
