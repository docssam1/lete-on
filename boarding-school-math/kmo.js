(function () {
  "use strict";

  const api = window.GFIELDKMO;
  const questionMap = window.GFIELDKMOQuestionMap;
  const practice = window.GFIELDKMOPractice;
  const { lessons, examples, linkedConcept } = window.GFIELDKMOConcepts;
  const $ = (id) => document.getElementById(id);
  const params = new URLSearchParams(location.search);
  const locale = params.get("locale") === "en-SG" ? "en" : ["en", "zh-Hans"].includes(params.get("locale")) ? params.get("locale") : "ko";
  const round = params.get("round") === "2" ? 2 : 1;
  const list = api.exams.filter((entry) => entry.round === round);
  const exam = list.find((entry) => String(entry.year) === params.get("year")) || list.find((entry) => entry.forms.length) || list[0];
  const form = exam.forms.find((entry) => entry.id === params.get("form")) || exam.forms[0];
  const keys = {
    skip: ["본문으로 바로가기", "Skip to content", "跳至正文"],
    myStudy: ["내 공부", "My study plan", "我的学习"],
    title: ["한국수학올림피아드 중등부", "Korean Mathematical Olympiad · Junior Division", "韩国数学奥林匹克竞赛 · 初中组"],
    round1: ["1차 · 단답형", "Round 1 · Short answer", "第一轮 · 简答题"],
    round2: ["2차 · 서술형", "Round 2 · Written solutions", "第二轮 · 解答题"],
    years: ["연도별 시험", "Papers by year", "历年试卷"],
    stages: ["시험 단계", "Round", "竞赛轮次"],
    forms: ["시험 유형", "Paper form", "试卷类型"],
    ga: ["유형 가", "Form A (가)", "甲卷（가）"],
    na: ["유형 나", "Form B (나)", "乙卷（나）"],
    archive: ["대한수학회 연도별 문제", "KMS past-paper archive", "韩国数学会历年试题"],
    copyright: ["기출 이용 안내", "Past-paper use", "试题使用须知"],
    practice: ["지필드 연습", "GFIELD practice", "GFIELD 练习"],
    concepts: ["개념 정리", "Concept library", "概念梳理"],
    pickConcept: ["다른 개념 보기", "Choose a concept", "选择概念"],
    examTab: ["기출·채점", "Papers & marking", "历年试卷与批改"],
    diagnosis: ["복습 진단", "Review report", "复习分析"],
    learning: ["학습 메뉴", "Study menu", "学习菜单"],
    board: ["손글씨 풀이", "Handwritten solution", "手写解答"],
    sample: ["지필드 예제", "GFIELD worked example", "GFIELD 例题"],
    similar: ["같은 개념 문제", "Practice the same concept", "同概念练习"],
    similarShort: ["유사문제 풀기", "Try a similar problem", "练习相似题"],
    newVariant: ["다른 문제", "Another problem", "换一道题"],
    generatedPractice: ["개념별 연습", "Skill practice", "按知识点练习"],
    writeProof: ["답을 구한 근거도 써 보세요.", "Write the reasoning that supports your answer.", "请写出得出答案的理由。"],
    proofCheck: ["수치 답 확인", "Check numerical answer", "核对数值答案"],
    checkedRight: ["맞았어요.", "Correct.", "正确。"],
    checkedWrong: ["한 번 더 풀어 보세요.", "Try once more.", "再试一次。"],
    openReason: ["풀이 확인", "Review solution", "查看解答"],
    switchExam: ["시험지 고르기", "Choose a paper", "选试卷"],
    noReport: ["채점하면 이 회차의 복습 진단을 볼 수 있어요.", "Mark the paper to see what to review for this sitting.", "批改后可查看本次考试的复习分析。"],
    all: ["전체", "All", "全部"],
    retry: ["오답", "Incorrect", "答错"],
    unfinished: ["부분점수", "Partial credit", "部分得分"],
    zero: ["0점", "Zero points", "零分"],
    analysis: ["영역별 결과", "Results by topic", "分领域结果"],
    recommended: ["먼저 복습할 개념", "Start your review here", "先复习这些概念"],
    assigned: ["같은 개념", "Same concept", "同一概念"],
    areaReview: ["영역 개념", "Related topic", "相关领域"],
    learnQuestionConcept: ["개념 풀이", "Study concept", "学习概念"],
    algebra: ["대수", "Algebra", "代数"],
    number: ["정수", "Number theory", "数论"],
    geometry: ["기하", "Geometry", "几何"],
    midpointFigure: ["삼각형 ABC에서 D, E는 각각 AB, AC의 중점", "Triangle ABC with D and E at the midpoints of AB and AC", "三角形 ABC，D 和 E 分别是 AB 和 AC 的中点"],
    counting: ["조합", "Combinatorics", "组合数学"],
    source: ["기출 시험지", "Past paper", "历年试卷"],
    openOriginal: ["원문 시험지 열기", "Open original paper", "打开原始试卷"],
    sourceWithKey: ["기출 시험지·정답", "Past paper and answers", "历年试卷与答案"],
    answerKey: ["공식 정답표", "Official answer key", "官方答案"],
    print: ["A4 답안지 인쇄", "Print A4 answer sheet", "打印 A4 答题纸"],
    sheet: ["연습 답안지", "Practice answer sheet", "练习答题纸"],
    name: ["이름", "Name", "姓名"],
    question: ["문항", "Question", "题号"],
    answer: ["내 답", "My answer", "我的答案"],
    key: ["정답", "Key", "正确答案"],
    points: ["배점", "Points", "满分"],
    earned: ["채점 점수", "Awarded", "得分"],
    topic: ["영역", "Topic", "领域"],
    unspecified: ["선택", "Choose", "选择"],
    local: ["이 기기에 저장됩니다.", "Saved on this device.", "记录保存在此设备上。"],
    compare: ["기출에 적은 답과 공식 정답표를 옮겨 적으세요. 빈 답은 미응답으로 채점됩니다.", "Enter your answers and copy the key from the official paper. Empty answers count as unanswered.", "录入你的答案和官方答案。留空的题目按未作答计。"],
    maxAward: ["이 문항의 배점 이내로 입력하세요.", "Enter a score within this question’s maximum.", "录入的分数不能超过本题满分。"],
    teacher: ["서술형 풀이를 채점한 뒤 문항별 점수를 입력하세요. 미응답은 0점을 적으세요.", "After a teacher marks the written work, enter the points for each question. Enter 0 for unanswered questions.", "请在教师批改后录入各题得分。未作答的题目录入 0 分。"],
    threeDigits: ["세 자리로 기입합니다. 1000 이상이면 1000으로 나눈 나머지를 써요.", "Use three digits. For a result of 1000 or more, enter the remainder on division by 1000.", "填写三位数。结果达到 1000 时，填写除以 1000 的余数。"],
    manualWeights: ["문항별 배점을 확인한 경우에만 입력하세요.", "Enter points for each question if you have verified them.", "确认各题满分后方可录入。"],
    wrongWeights: ["문항별 배점은 4·5·6점 중 하나이며 합계는 100점이어야 합니다.", "Each question is worth 4, 5 or 6 points. The points must total 100.", "各题满分为 4、5 或 6 分，合计须为 100 分。"],
    exactWeights: ["배점을 모두 입력하면 총점을 계산합니다.", "Enter the full set of points to calculate a score.", "录入全部题目的满分后即可计算总分。"],
    correct: ["정답 수", "Correct answers", "答对题数"],
    pending: ["시험지 준비 중", "Paper pending", "试卷准备中"],
    notice: ["시험 안내", "Exam notice", "考试公告"],
    grade: ["채점하기", "Mark answers", "批改答案"],
    record: ["채점 결과 보기", "Review marks", "查看得分"],
    result: ["채점 결과", "Result", "批改结果"],
    partial: ["입력한 문항 기준", "Marked questions only", "仅统计已批改题目"],
    noMarks: ["채점 가능한 문항이 없습니다.", "There are no marked questions yet.", "暂时没有可统计的题目。"],
    review: ["다시 볼 문항", "Questions to revisit", "需要复习的题目"],
    blank: ["미응답", "Unanswered", "未作答"],
    incorrect: ["오답", "Incorrect", "答错"],
    next: ["다음 풀이", "Next step", "下一步"],
    prev: ["이전 풀이", "Previous step", "上一步"],
    start: ["풀이 보기", "Show solution", "查看解答"],
    period: ["교시", "Session", "场次"],
    timer: ["타이머", "Timer", "计时器"],
    timerStart: ["시작", "Start", "开始"],
    timerPause: ["일시정지", "Pause", "暂停"],
    timerReset: ["초기화", "Reset", "重置"],
    timerEnded: ["시험 시간이 끝났습니다.", "Time is up.", "考试时间到。"],
    language: ["언어 선택", "Language", "选择语言"],
    storageError: ["브라우저에서 저장할 수 없습니다.", "This browser could not save the record.", "此浏览器无法保存记录。"]
  };
  const languageIndex = { ko: 0, en: 1, "zh-Hans": 2 }[locale];
  const t = (key) => keys[key][languageIndex];
  const description = (count, max, periods) => [
    [count && count + "문항 · " + max + "점 만점", periods.join("분 + ") + "분"].filter(Boolean).join(" · "),
    [count && count + " questions · " + max + " points", periods.join(" + ") + " min"].filter(Boolean).join(" · "),
    [count && count + " 题 · 满分 " + max + " 分", periods.join(" + ") + " 分钟"].filter(Boolean).join(" · ")
  ][languageIndex];
  const examLabel = [
    exam.year + "년 제" + (exam.year - 1986) + "회 · " + round + "차시험",
    exam.year + " · KMO " + (exam.year - 1986) + " · Round " + round,
    exam.year + " 年第 " + (exam.year - 1986) + " 届 · 第 " + round + " 轮"
  ][languageIndex];

  function make(tag, content, attrs = {}) {
    const element = document.createElement(tag);
    if (content !== "") element.textContent = content;
    Object.entries(attrs).forEach(([key, value]) => element.setAttribute(key, value));
    return element;
  }

  function url(options) {
    const query = new URLSearchParams({ round, year: exam.year, locale });
    if (params.get("study") === "1") {
      query.set("study", "1");
      query.set("studyGrade", params.get("studyGrade") || "7");
    }
    if (form) query.set("form", form.id);
    Object.entries(options).forEach(([key, value]) => value === null ? query.delete(key) : query.set(key, value));
    return "?" + query;
  }

  function source(label, href) {
    return make("a", label, { href, target: "_blank", rel: "noopener noreferrer", class: "kmo-button" });
  }

  function activeLink(label, href, active) {
    const link = make("a", label, { href });
    if (active) link.setAttribute("aria-current", "page");
    return link;
  }

  document.documentElement.lang = locale;
  document.body.dataset.round = round;
  document.title = t("title") + " | G·MAP";
  document.querySelectorAll("[data-text]").forEach((node) => { node.textContent = t(node.dataset.text); });
  $("home").href = locale === "ko" ? "./index.html" : "./international.html?locale=" + locale;
  if (params.get("study") === "1") {
    const query = new URLSearchParams({ grade: params.get("studyGrade") || "7", locale });
    $("home").after(make("a", t("myStudy"), { href: "./boarding-roadmap.html?" + query + "#my-study" }));
  }
  $("languages").setAttribute("aria-label", t("language"));
  $("languages").querySelectorAll("[data-lang]").forEach((link) => {
    link.href = url({ locale: link.dataset.lang });
    if (link.dataset.lang === locale) link.setAttribute("aria-current", "page");
  });
  $("rounds").setAttribute("aria-label", t("stages"));
  [1, 2].forEach((stage) => $("rounds").append(activeLink(t("round" + stage), url({ round: stage, form: null }), round === stage)));
  $("years").setAttribute("aria-label", t("years"));
  list.forEach((entry) => $("years").append(activeLink(entry.year, url({ year: entry.year, form: null }), entry.year === exam.year)));
  $("archive").href = api.archive;
  $("terms").href = api.copyright;

  let hasReport = false;
  function showWorkspace() {
    const hash = location.hash.slice(1).split("/")[0];
    const active = ["practice", "exam", "result"].includes(hash) ? hash
      : params.has("round") || params.has("year") || params.has("study") ? "exam" : "practice";
    document.body.dataset.workspace = active;
    if (hash === "practice") {
      const [, concept, number] = location.hash.slice(1).split("/");
      const question = /^[1-9]\d*$/.test(number || "") && Number(number) <= exam.count && form ? Number(number) : null;
      if (Object.hasOwn(lessons, concept) && (concept !== currentConcept || question !== currentQuestion)) {
        renderPractice(concept, question);
      }
    }
    $("workspaces").setAttribute("aria-label", t("learning"));
    $("workspaces").querySelectorAll("[data-view]").forEach((link) => {
      if (link.dataset.view === active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    $("practice").hidden = active !== "practice";
    $("exam").hidden = active !== "exam";
    $("result").hidden = active !== "result";
    if (active === "result" && !hasReport) {
      $("result").replaceChildren(make("h2", t("diagnosis")),
        make("p", t("noReport")), make("a", t("switchExam"), { href: "#exam", class: "kmo-button" }));
    }
    $("languages").querySelectorAll("[data-lang]").forEach((link) => {
      link.href = url({ locale: link.dataset.lang }) + location.hash;
    });
  }

  function drawMidpoints(canvas, step, paired = false) {
    const ctx = canvas.getContext("2d");
    const a = [94, 24], b = [29, 129], c = [244, 129];
    const midpoint = (p, q) => [ (p[0] + q[0]) / 2, (p[1] + q[1]) / 2 ];
    const d = midpoint(a, b), e = midpoint(a, c);
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    ctx.clearRect(0, 0, 280, 155);
    function polygon(points, stroke, fill) {
      ctx.beginPath();
      ctx.moveTo(...points[0]);
      points.slice(1).forEach((point) => ctx.lineTo(...point));
      ctx.closePath();
      if (fill) { ctx.fillStyle = fill; ctx.fill(); }
      ctx.lineWidth = 2;
      ctx.strokeStyle = stroke;
      ctx.stroke();
    }
    polygon([a, b, c], "#25384e", "#fbfcf9");
    if (step === 3) polygon([d, b, c, e], "#206348", "#d1e8d9");
    polygon([a, d, e], step ? "#2464a7" : "#788592", step === 2 ? "#d2e3f7" : null);
    ctx.fillStyle = "#102638";
    ctx.font = "700 18px 'Gaegu KMO', cursive";
    for (const [label, [x, y], offsetX, offsetY] of [
      ["A", a, -4, -7], ["B", b, -8, 18], ["C", c, 1, 18], ["D", d, -17, -3], ["E", e, 6, -4]
    ]) ctx.fillText(label, x + offsetX, y + offsetY);
    ctx.fillStyle = "#2464a7";
    if (step === 2) ctx.fillText(paired ? "18" : "15", 96, 68);
    if (step === 3) ctx.fillText(paired ? "54" : "45", 130, 110);
  }

  let currentConcept = "algebra";
  let currentQuestion = null;
  const compactConceptPicker = matchMedia("(max-width: 540px)");
  function sizeConceptPicker() { $("concept-picker").open = !compactConceptPicker.matches; }
  compactConceptPicker.addEventListener("change", sizeConceptPicker);
  sizeConceptPicker();
  function renderPractice(id = "algebra", question = null) {
    const item = lessons[id];
    if (!item) return;
    currentConcept = id;
    currentQuestion = question;
    $("concept-picker-label").textContent = t("pickConcept");
    $("workspaces").querySelector('[data-view="practice"]').href = "#practice/" + id + (question ? "/" + question : "");
    const menu = $("practice-topics");
    const exercise = $("exercise");
    menu.replaceChildren();
    for (const area of Object.keys(practice)) {
      const heading = make("h3", t(area));
      const group = make("div", "", { class: "kmo-concept-group" });
      group.append(heading);
      for (const [name, concept] of Object.entries(lessons)) {
        if (concept.area !== area) continue;
        const link = make("a", concept.title[languageIndex], { href: "#practice/" + name,
          class: "kmo-concept-link", "data-concept": name });
        if (id === name) link.setAttribute("aria-current", "page");
        link.addEventListener("click", () => { if (compactConceptPicker.matches) $("concept-picker").open = false; });
        group.append(link);
      }
      menu.append(group);
    }

    const entry = practice[id]?.[locale];
    const sample = examples[id];
    const title = make("h2", item.title[languageIndex], { class: "kmo-concept-title", tabindex: "-1" });
    const principle = make("p", item.principle[languageIndex], { class: "kmo-principle" });
    const stem = make("p", entry ? entry[round === 1 ? 0 : 1] : sample[0][languageIndex]);
    const reasoning = entry ? entry[2] : sample.slice(1).map((step) => step[languageIndex]);
    const proof = make("div", "", { class: "kmo-proof" });
    proof.append(make("h3", t("sample")), stem);
    const board = make("div", "", { class: "kmo-ink-board" });
    board.append(make("h3", t("board")));
    const figure = item.sketch ? make("canvas", t("topic"),
      { width: "560", height: "310", class: "kmo-diagram", role: "img",
        "aria-label": id === "geometry" ? t("midpointFigure") : item.title[languageIndex] }) : null;
    const writing = make("ol", "", { class: "kmo-ink-lines" });
    const explained = make("ol", "", { class: "kmo-step", "aria-live": "polite", hidden: "" });
    if (figure) proof.append(figure);
    board.append(writing);
    const moves = make("div", "", { class: "kmo-actions" });
    const prev = make("button", t("prev"), { type: "button", hidden: "" });
    const next = make("button", t("start"), { type: "button", class: "kmo-primary" });
    const apply = make("a", t("similarShort"), { href: "#kmo-similar", class: "kmo-button" });
    apply.addEventListener("click", (event) => {
      event.preventDefault();
      const target = $("kmo-similar-title");
      target.scrollIntoView({ block: "start" });
      target.focus({ preventScroll: true });
    });
    let step = 0;
    function update() {
      if (figure) drawConcept(figure, item.sketch, step);
      explained.hidden = step === 0;
      prev.hidden = step === 0;
      next.disabled = step === reasoning.length;
      next.textContent = step ? t("next") : t("start");
      writing.querySelectorAll("li").forEach((line, index) => {
        line.hidden = index >= step;
        line.classList.toggle("is-current", index === step - 1);
      });
      explained.replaceChildren(...reasoning.slice(0, step).map((line) => make("li", line)));
    }
    const inkLines = Array.isArray(item.ink) ? item.ink
      : item.ink[locale] || item.ink.ko;
    inkLines.forEach((line) => writing.append(make("li", line, { hidden: "" })));
    prev.addEventListener("click", () => { step -= 1; update(); if (prev.hidden) next.focus(); });
    next.addEventListener("click", () => { step += 1; update(); if (next.disabled) apply.focus(); });
    moves.append(prev, next, apply);
    proof.append(moves);

    const similar = make("section", "", { class: "kmo-similar", id: "kmo-similar", "aria-labelledby": "kmo-similar-title" });
    const prompt = make("h3", t("similar"), { id: "kmo-similar-title", tabindex: "-1" });
    const answerForm = make("form", "", { class: "kmo-actions kmo-paired-answer" });
    const answer = make("input", "", { inputmode: "numeric", type: "text", autocomplete: "off",
      pattern: "-?[0-9０-９]{1,9}(?:\\.[0-9０-９]+)?(?:/[0-9０-９]{1,9})?", required: "", "aria-label": t("answer") });
    const feedback = make("p", "", { class: "kmo-check", role: "status" });
    const reason = make("details", "", { class: "kmo-paired-reason" });
    reason.append(make("summary", t("openReason")));
    answerForm.append(answer, make("button", t("proofCheck"), { type: "submit", class: "kmo-primary" }));
    const bankHeader = make("div", "", { class: "kmo-bank-header" });
    const bankLabel = make("span", t("generatedPractice"), { class: "kmo-bank-label" });
    const another = make("button", t("newVariant"), { type: "button", class: "kmo-button kmo-bank-next" });
    bankHeader.append(bankLabel, another);
    const generatedStem = make("p", "", { class: "kmo-bank-stem" });
    const variantFigure = make("canvas", "", { width: "640", height: "320", class: "variant-figure", role: "img" });
    const generatedIndex = make("span", "", { class: "kmo-bank-index" });
    let variantSeed = 0;
    try { variantSeed = Math.max(0, Number(localStorage.getItem("gfield-kmo-bank-" + id)) || 0); } catch {}
    let variant;
    function renderVariant() {
      variant = window.GFIELDKMOBank.generate(id, variantSeed, locale);
      generatedStem.textContent = variant.stem;
      variantFigure.hidden = !variant.diagram;
      if (variant.diagram) {
        variantFigure.setAttribute("aria-label", variant.stem);
        drawVariant(variantFigure, variant.diagram, false);
      }
      generatedIndex.textContent = "#" + (variantSeed + 1);
      answer.value = "";
      feedback.textContent = "";
      delete feedback.dataset.correct;
      reason.replaceChildren(make("summary", t("openReason")), ...variant.steps.map((line) => make("p", line)));
      reason.open = false;
    }
    another.addEventListener("click", () => {
      variantSeed += 1;
      try { localStorage.setItem("gfield-kmo-bank-" + id, String(variantSeed)); } catch {}
      renderVariant();
      answer.focus();
    });
    answerForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const normalized = answer.value.replace(/[０-９]/g, (digit) => String(digit.charCodeAt(0) - 0xff10));
      const [numerator, denominator = "1"] = normalized.split("/");
      const parsed = Number(numerator) / Number(denominator);
      const [targetNumerator, targetDenominator = "1"] = String(variant.answer).split("/");
      const expected = Number(targetNumerator) / Number(targetDenominator);
      const correct = denominator !== "0" && targetDenominator !== "0" && Number.isFinite(parsed)
        && Number.isFinite(expected) && Math.abs(parsed - expected) < 1e-10;
      feedback.textContent = t(correct ? "checkedRight" : "checkedWrong");
      feedback.dataset.correct = String(correct);
      if (correct) reason.open = true;
      if (variant.diagram) drawVariant(variantFigure, variant.diagram, correct || reason.open);
    });
    reason.addEventListener("toggle", () => {
      if (variant.diagram) drawVariant(variantFigure, variant.diagram, reason.open || feedback.dataset.correct === "true");
    });
    similar.append(prompt, bankHeader, generatedIndex, generatedStem, variantFigure, answerForm, feedback, reason);

    const spread = make("div", "", { class: "kmo-board-spread" });
    spread.append(proof, board);
    exercise.replaceChildren(title, principle, spread, explained, similar);
    if (form?.paperUrl) {
      const reference = make("div", "", { class: "kmo-question-reference" });
      const identifier = question
        ? [question + "번", "Question " + question, "第 " + question + " 题"][languageIndex]
        : "";
      reference.append(make("span", [examLabel, identifier].filter(Boolean).join(" · ")),
        source(t("openOriginal"), form.paperUrl));
      if (question) reference.append(make("a", t("diagnosis"), { href: "#result" }));
      title.before(reference);
    }
    renderVariant();
    update();
  }

  // The original worked example and a generated practice item can have different givens.
  function drawVariant(canvas, d, reveal) {
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const ink = "#163764", blue = "#1a61bc", red = "#b23d23";
    ctx.lineWidth = 3;
    ctx.lineJoin = "round";
    ctx.font = "600 24px system-ui";
    const line = (color, ...points) => {
      ctx.strokeStyle = color;
      ctx.beginPath();
      points.forEach(([x,y], i) => i ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
      ctx.stroke();
    };
    const text = (s, x, y) => { ctx.fillStyle = ink; ctx.fillText(s, x, y); };
    const dot = ([x,y], label, ox, oy) => {
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(x,y,5,0,2*Math.PI);
      ctx.fill();
      text(label,x+ox,y+oy);
    };
    if (d.kind === "coordinateSlope") {
      const { dx, dy, ell } = d;
      const a=[106,259], b=[528,43], c=[106,259-216*ell/dy], e=[106+422/dx,259];
      line("#9aafc2",[106,16],a,[590,259]);
      line(blue,a,b);
      line(red,c,e);
      if (reveal) {
        ctx.setLineDash([7,6]);
        line(blue,a,[528,259],b);
        line(red,c,a,e);
        ctx.setLineDash([]);
      }
      dot(a,"A",-30,32); dot(b,"B",9,0); dot(c,"C",-30,0); dot(e,"D",-8,32);
    } else if (d.kind === "gridRectangles") {
      const size=Math.min(255/d.rows,545/d.cols), x=(640-size*d.cols)/2, y=(320-size*d.rows)/2;
      for (let i=0;i<=d.rows;i++) line(ink,[x,y+i*size],[640-x,y+i*size]);
      for (let j=0;j<=d.cols;j++) line(ink,[x+j*size,y],[x+j*size,320-y]);
      if (reveal) {
        ctx.lineWidth=6;
        line(blue,[x,y],[x+2*size,y],[x+2*size,y+size],[x,y+size],[x,y]);
        ctx.lineWidth=3;
      }
    } else if (d.kind === "trapezoidMidsegment") {
      const scale=245/Math.max(d.a,d.b), h=d.a*scale, k=d.b*scale;
      line(ink,[320-h,55],[320+h,55],[320+k,255],[320-k,255],[320-h,55]);
      text(String(d.a),310,39); text(String(d.b),310,288);
      const left=[320-(h+k)/2,155], right=[320+(h+k)/2,155];
      line(reveal?red:blue,left,right);
      dot(left,"M",-34,5); dot(right,"N",14,5);
    } else if (d.kind === "altitudeCoordinate") {
      const {u,v}=d, scale=Math.min(250/u,205/v);
      const a=[320-u*scale,260], b=[320+u*scale,260], c=[320,260-v*scale];
      line(ink,a,b,c,a);
      dot(a,"A",-16,32);dot(b,"B",-8,32);dot(c,"C",-8,-10);
      if (reveal) {
        const rise=Math.min(233,u*u/v*scale);
        line(red,a,[a[0]+rise*v/u,260-rise]);
        ctx.setLineDash([6,6]);
        line(blue,[320,30],[320,260]);
        ctx.setLineDash([]);
      }
    }
  }

  function drawConcept(canvas, sketch, step, paired = false) {
    if (sketch === "triangle") return drawMidpoints(canvas, step, paired);
    const ctx = canvas.getContext("2d");
    const label = (ko, en, zh) => [ko, en, zh][languageIndex];
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    ctx.clearRect(0, 0, 280, 155);
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.font = "700 17px 'Gaegu KMO', cursive";
    function segment(a, b, color = "#365450", width = 2) {
      ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b);
      ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
    }
    function polygon(points, color = "#365450", fill = null) {
      ctx.beginPath(); ctx.moveTo(...points[0]);
      points.slice(1).forEach((point) => ctx.lineTo(...point));
      ctx.closePath();
      if (fill) { ctx.fillStyle = fill; ctx.fill(); }
      ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.stroke();
    }
    function dot(x, y, label, dx, dy) {
      ctx.beginPath(); ctx.arc(x, y, 3.3, 0, 2 * Math.PI);
      ctx.fillStyle = "#254943"; ctx.fill();
      ctx.fillText(label, x + dx, y + dy);
    }
    if (sketch === "graph") {
      const xy = (x, y) => [48 + 14 * x, 135 - 10.5 * y];
      const height = paired ? 10 : 8;
      const value = paired ? 7 : 4;
      for (let i = 0; i <= 8; i += 1) segment(xy(i, 0), xy(i, height), "#dbe5e1", 1);
      for (let i = 0; i <= height; i += 1) segment(xy(0, i), xy(8, i), "#dbe5e1", 1);
      segment(xy(0, 0), xy(8.6, 0));
      segment(xy(0, 0), xy(0, height + .6));
      ctx.fillStyle = "#274742";
      ctx.fillText("x", ...xy(8.9, 0));
      ctx.fillText("y", ...xy(-.7, height + .35));
      ctx.fillText("0", ...xy(-.7, -1.2));
      if (step) {
        segment(xy(0, 1), xy(paired ? 4.5 : 7, height), "#167854", 2.7);
        segment(xy(0, paired ? 10 : 7), xy(paired ? 8 : 7, paired ? 2 : 0), "#315db1", 2.7);
        ctx.fillStyle = "#167854";
        ctx.fillText(paired ? "y = 2x + 1" : "y = x + 1", 170, 34);
        ctx.fillStyle = "#315db1";
        ctx.fillText(paired ? "y = −x + 10" : "y = −x + 7", 170, 56);
      }
      if (step > 1) {
        ctx.setLineDash([4, 4]);
        segment(xy(3, 0), xy(3, value), "#315db1");
        if (step === 3) segment(xy(0, value), xy(3, value), "#167854");
        ctx.setLineDash([]);
        ctx.fillText("3", ...xy(2.8, -1.2));
        dot(...xy(3, value), step === 3 ? "(3, " + value + ")" : "", 8, -8);
      }
    } else if (sketch === "intercepts") {
      const xy = (x, y) => [44 + 27 * x, 124 - 15 * y];
      const xMax = paired ? 7 : 7;
      for (let x = 0; x <= xMax; x += 1) segment(xy(x, 0), xy(x, paired ? 3 : 6), "#e1e9e5", 1);
      for (let y = paired ? -4 : 0; y <= (paired ? 3 : 6); y += 1) segment(xy(0, y), xy(7, y), "#e1e9e5", 1);
      segment(xy(0, 0), xy(7.5, 0));
      segment(xy(0, paired ? -4.5 : 6.5), xy(0, paired ? 3.5 : -1));
      ctx.fillStyle = "#274742"; ctx.fillText("x", ...xy(7.55, 0)); ctx.fillText("y", ...xy(0, paired ? 3.5 : 6.5));
      const interceptX = paired ? 2 : 3;
      const interceptY = paired ? -4 : 6;
      const pointA = paired ? [1, -2] : [1, 4];
      const pointB = paired ? [3, 2] : [3, 0];
      if (step) {
        segment(xy(0, interceptY), xy(paired ? 4.5 : 4, paired ? 5 : -2), "#315db1", 2.8);
        dot(...xy(...pointA), "A", 4, -6); dot(...xy(...pointB), "B", 4, 13);
        ctx.fillStyle = "#176f56"; ctx.fillText(paired ? "m = 2" : "m = −2", 192, 27);
      }
      if (step > 1) {
        dot(...xy(interceptX, 0), paired ? "a" : "B=a", 5, 14); dot(...xy(0, interceptY), "b", -15, 0);
        ctx.fillStyle = "#bd493d"; ctx.fillText(paired ? "y = 2x − 4" : "y = −2x + 6", 142, 50);
      }
      if (step > 2) {
        polygon([xy(0, 0), xy(interceptX, 0), xy(0, interceptY)], "#bd493d", "rgba(195,78,61,.14)");
        ctx.fillStyle = "#176f56"; ctx.fillText(paired ? "S = 4" : "S = 9", 145, 145);
      }
    } else if (sketch === "line") {
      segment([22, 78], [258, 78]);
      if (step) segment([70, 78], [210, 78], "#2e8b6b", 5);
      if (step > 1) dot(127, 78, "x", -5, 26);
      dot(70, 78, "2", -5, 25); dot(210, 78, "8", -5, 25);
    } else if (sketch === "circle") {
      const center = [100, 77], a = [118.5, 32.7], b = [118.5, 121.3], point = [225, 77];
      ctx.beginPath(); ctx.arc(...center, 48, 0, 2 * Math.PI);
      ctx.strokeStyle = "#365450"; ctx.stroke();
      segment(a, point); segment(b, point);
      if (step) { segment(center, a, "#2e8b6b", 3); segment(center, b, "#2e8b6b", 3); }
      if (step > 1) segment(center, point, "#1c638a", 3);
      dot(...center, "O", -19, 6); dot(...a, "A", 2, -7); dot(...b, "B", 2, 19); dot(...point, "P", 8, 6);
      if (step) {
        ctx.fillStyle = "#bd493d";
        ctx.fillText(step === 1 ? label("r ⟂ 접선", "r ⟂ tangent", "r ⟂ 切线") : "PA = PB", 145, 28);
      }
      if (step > 2) { ctx.fillStyle = "#176f56"; ctx.fillText("OP² = r² + PA²", 145, 48); }
    } else if (sketch === "trapezoid") {
      const a = [42, 120], b = [238, 120], c = [190, 42], d = [88, 42];
      polygon([a, b, c, d], "#355b54", "#f7fbf8");
      const midpoint = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
      const m = midpoint(a, d), n = midpoint(b, c);
      if (step) segment(m, n, "#176f56", 3);
      if (step > 1) {
        segment([d[0], d[1]], [d[0], a[1]], "#c34e3d", 2);
        segment([c[0], c[1]], [c[0], b[1]], "#c34e3d", 2);
        ctx.fillStyle = "#176f56"; ctx.fillText("MN ∥ AB ∥ DC", 115, 25);
      }
      [a,b,c,d,m,n].forEach((p,i)=>dot(...p, ["A","B","C","D","M","N"][i], 4, i<4?14:-5));
      if (step > 1) { ctx.fillStyle="#bd493d"; ctx.fillText("MN = (AB + DC) ÷ 2", 78, 148); }
      if (step > 2) { ctx.beginPath();ctx.arc(...m,5,0,2*Math.PI);ctx.strokeStyle="#bd493d";ctx.stroke();ctx.beginPath();ctx.arc(...n,5,0,2*Math.PI);ctx.stroke();ctx.fillStyle="#176f56";ctx.fillText(label("중점 연결선", "midpoint segment", "中点连线"),138,38); }
    } else if (sketch === "altitude") {
      const a=[38,125], b=[242,125], c=[174,27], h=[174,125];
      polygon([a,b,c], "#355b54", "#fbfcf9");
      if (step) segment(c,h,"#176f56",4);
      if (step>1) {
        segment([174,113],[186,113],"#bd493d",2); segment([186,113],[186,125],"#bd493d",2);
        ctx.fillStyle="#176f56";ctx.fillText("CH ⟂ AB",188,78);
      }
      [a,b,c,h].forEach((p,i)=>dot(...p,["A","B","C","H"][i], i===1?5:-12, i===2?-8:18));
      if (step>1) { ctx.fillStyle="#bd493d";ctx.fillText("CH² = AC² − AH²",82,150); }
      if (step>2) { ctx.beginPath();ctx.arc(...h,7,0,2*Math.PI);ctx.strokeStyle="#bd493d";ctx.lineWidth=2;ctx.stroke();ctx.fillStyle="#176f56";ctx.fillText(label("높이", "altitude", "高"),182,99); }
    } else if (sketch === "grid") {
      const left=40,top=28,w=176,h=96,cols=4,rows=3;
      ctx.fillStyle=step>1?"#d7e9df":"#fff";ctx.fillRect(left,top,w,h);
      ctx.strokeStyle="#365450";ctx.lineWidth=2;ctx.strokeRect(left,top,w,h);
      for(let i=1;i<cols;i++) segment([left+i*w/cols,top],[left+i*w/cols,top+h],"#9fb6ad",1);
      for(let i=1;i<rows;i++) segment([left,top+i*h/rows],[left+w,top+i*h/rows],"#9fb6ad",1);
      if(step) { ctx.fillStyle="rgba(31,119,87,.34)";ctx.fillRect(left+w/cols,top+h/rows,w/cols,h/rows); }
      if(step>1) { ctx.fillStyle="#176f56";ctx.fillText(label("행 × 열", "row × column", "行 × 列"),222,73);ctx.fillText(label("개수", "count", "数量"),222,96); }
      if(step>2) { ctx.fillStyle="#bd493d";ctx.fillText(label("겹치는 경우 빼기", "subtract overlap", "减去重复情况"),135,148); }
    } else if (sketch === "numberline") {
      segment([27,87],[253,87],"#355b54",2);
      for(let i=0;i<=10;i++) { const x=32+i*21.5; segment([x,81],[x,93],"#355b54",1); if(i%2===0){ctx.fillStyle="#355b54";ctx.fillText(String(i),x-3,111);} }
      if(step) { segment([74,73],[139,73],"#176f56",4); ctx.fillStyle="#176f56";ctx.fillText("⌊x⌋",78,58); }
      if(step>1) { segment([139,102],[204,102],"#bd493d",3);ctx.fillStyle="#bd493d";ctx.fillText("⌈x⌉",155,126); }
      if(step>2) { ctx.fillStyle="#176f56";ctx.fillText(label("내림값 ≤ x ≤ 올림값", "floor ≤ x ≤ ceiling", "向下取整 ≤ x ≤ 向上取整"),88,146); }
    } else if (sketch === "ring") {
      const cx=140,cy=78,r=48;
      ctx.beginPath();ctx.arc(cx,cy,r,0,2*Math.PI);ctx.strokeStyle="#355b54";ctx.stroke();
      for(let i=0;i<8;i++) { const a=-Math.PI/2+i*Math.PI/4,x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;dot(x,y,String(i+1),4,4); }
      if(step) segment([140,30],[174,44],"#176f56",3);
      if(step>1) { ctx.fillStyle="#bd493d";ctx.fillText(label("전체 쌍 − 이웃한 쌍", "all pairs − adjacent pairs", "全部点对 − 相邻点对"),70,145); }
      if(step>2) { ctx.fillStyle="#176f56";ctx.fillText(label("순서 있는 쌍은 2로 나누기", "divide ordered pairs by 2", "有序点对除以 2"),64,21); }
    } else if (sketch === "line") {
      segment([22, 78], [258, 78]);
      if (step) segment([70, 78], [210, 78], "#2e8b6b", 5);
      if (step > 1) dot(127, 78, "x", -5, 26);
      dot(70, 78, "2", -5, 25); dot(210, 78, "8", -5, 25);
      if (step > 2) { ctx.fillStyle="#bd493d";ctx.fillText("distance = 6",92,48); }
    } else {
      const points = [[110, 27], [154, 52], [154, 101], [110, 126], [65, 101], [65, 52]];
      if (step === 1) segment(points[0], points[3], "#1c638a", 4);
      if (step > 1) points.forEach((point, index) => segment(point, points[(index + 1) % points.length], "#2e8b6b", 3));
      points.forEach((point, index) => dot(...point, "ABCDEF"[index], 8, 5));
    }
  }

  showWorkspace();
  if (!$("exercise").childElementCount) renderPractice();
  window.addEventListener("hashchange", () => {
    showWorkspace();
    if (location.hash.startsWith("#practice/")) $("exercise").querySelector("h2")?.focus();
  });

  function optionalTimer(periods) {
    const timer = make("details", "", { class: "kmo-timer" });
    const time = make("output", "", { role: "timer" });
    const status = make("span", "", { role: "status" });
    const start = make("button", t("timerStart"), { type: "button" });
    const reset = make("button", t("timerReset"), { type: "button" });
    const controls = make("div", "", { class: "kmo-actions" });
    let period = 0;
    let remaining = periods[period] * 60000;
    let deadline = null;
    let pulse;
    function paint() {
      const seconds = Math.ceil(remaining / 1000);
      time.value = Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
    }
    function stop() {
      clearInterval(pulse);
      deadline = null;
      start.textContent = t("timerStart");
      sessions.forEach((button) => { button.disabled = false; });
    }
    function tick() {
      remaining = Math.max(0, deadline - Date.now());
      paint();
      if (remaining === 0) {
        stop();
        status.textContent = t("timerEnded");
      }
    }
    function setPeriod(index) {
      period = index;
      remaining = periods[index] * 60000;
      status.textContent = "";
      sessions.forEach((button, session) => button.setAttribute("aria-pressed", session === index));
      paint();
    }
    const sessions = periods.length > 1 ? periods.map((_, index) => {
      const button = make("button", t("period") + " " + (index + 1), { type: "button", "aria-pressed": index === 0 });
      button.addEventListener("click", () => setPeriod(index));
      return button;
    }) : [];
    start.addEventListener("click", () => {
      if (deadline !== null) {
        tick();
        stop();
        return;
      }
      if (!remaining) setPeriod(period);
      deadline = Date.now() + remaining;
      pulse = setInterval(tick, 250);
      start.textContent = t("timerPause");
      sessions.forEach((button) => { button.disabled = true; });
    });
    reset.addEventListener("click", () => {
      stop();
      setPeriod(period);
    });
    paint();
    controls.append(...sessions, time, start, reset, status);
    timer.append(make("summary", t("timer")), controls);
    return timer;
  }

  const panel = $("exam");
  panel.append(make("h2", examLabel, { id: "exam-title" }),
    make("p", description(exam.count, exam.max, exam.periods), { class: "kmo-spec" }));
  if (!form) {
    panel.append(make("p", t("pending")), source(t("notice"), exam.noticeUrl));
    return;
  }
  if (exam.forms.length > 1) {
    const forms = make("nav", "", { "aria-label": t("forms"), class: "kmo-switch" });
    exam.forms.forEach((entry) => forms.append(activeLink(t(entry.id), url({ form: entry.id }), form.id === entry.id)));
    panel.append(forms);
  } else if (["ga", "na"].includes(form.id)) {
    panel.append(make("p", t(form.id), { class: "kmo-spec" }));
  }

  const roundOne = round === 1;
  const storageKey = api.attemptKey(round, exam.year, form.id);
  const topicFor = (index, row = {}) => questionMap?.get(exam, form, index + 1)?.area || form.topics?.[index] || row.topic || "";
  const rows = Array.from({ length: exam.count }, () => ({}));
  // Student entries are local. Asking for the key again avoids retaining a copy of it.
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || "[]");
    if (Array.isArray(stored)) stored.slice(0, rows.length).forEach((entry, index) => {
      if (!entry || typeof entry !== "object") return;
      ["answer", "weight", "earned", "topic"].forEach((name) => {
        if (typeof entry[name] === "string") rows[index][name] = entry[name];
      });
    });
  } catch (_) { /* A bad local record should not prevent opening the exam. */ }

  function printSheet() {
    const sheet = $("print-sheet");
    const pageCount = roundOne ? 1 : Math.ceil(exam.count / 2);
    sheet.replaceChildren();
    for (let page = 0; page < pageCount; page += 1) {
      const part = make("div", "", { class: "kmo-print-page" });
      const formLabel = ["ga", "na"].includes(form.id) ? " · " + t(form.id) : "";
      part.append(make("h1", examLabel + formLabel),
        make("p", "GFIELD · KMO · " + t("sheet") + " · " + (page + 1) + " / " + pageCount),
        make("p", t("name") + " __________________________"));
      if (form.digits === 3) part.append(make("p", t("threeDigits")));
      const numbers = Array.from({ length: exam.count }, (_, index) => index);
      const answers = make("div", "", { class: roundOne ? "kmo-print-grid" : "kmo-print-written" });
      (roundOne ? numbers : numbers.slice(page * 2, page * 2 + 2)).forEach((index) => {
        const score = exam.weights?.[index];
        const number = [`${index + 1}번`, `Question ${index + 1}`, `第 ${index + 1} 题`][languageIndex];
        const pointLabel = [`${score}점`, `${score} points`, `${score} 分`][languageIndex];
        answers.append(make(roundOne ? "p" : "div", number + (score ? " · " + pointLabel : ""),
          roundOne ? {} : { class: "kmo-print-box" }));
      });
      part.append(answers);
      sheet.append(part);
    }
  }

  const actions = make("div", "", { class: "kmo-actions" });
  actions.append(source(t(form.includesKey ? "sourceWithKey" : "source"), form.paperUrl));
  if (form.keyUrl) actions.append(source(t("answerKey"), form.keyUrl));
  const print = make("button", t("print"), { type: "button", id: "kmo-print-btn" });
  print.addEventListener("click", () => { printSheet(); window.print(); });
  actions.append(print);
  panel.append(actions, optionalTimer(exam.periods), make("p", t(roundOne ? "compare" : "teacher")));
  if (form.digits === 3) panel.append(make("p", t("threeDigits"), { class: "kmo-spec" }));
  if (!exam.weights) panel.append(make("p", t("manualWeights"), { class: "kmo-spec" }));

  function numericCell(name, label, row, index, limit) {
    const cell = make("td", "");
    const input = make("input", "", { type: "text", inputmode: "numeric", autocomplete: "off", maxlength: limit,
      pattern: "[0-9０-９]{1," + limit + "}", "aria-label": (index + 1) + " · " + t(label), "data-field": name });
    input.value = row[name] || "";
    cell.append(input);
    return cell;
  }

  const worksheet = make("form", "");
  const table = make("table", "", { class: "kmo-table" });
  const header = make("tr", "");
  const columns = roundOne ? ["question", "answer", "key", "points", "topic"] : ["question", "earned", "points", "topic"];
  columns.forEach((label) => header.append(make("th", t(label), { scope: "col" })));
  const head = make("thead", "");
  head.append(header);
  table.append(head);
  const body = make("tbody", "");
  rows.forEach((row, index) => {
    if (exam.periods.length === 2 && (index === 0 || index === exam.count / 2)) {
      const period = make("tr", "", { class: "kmo-period" });
      period.append(make("th", t("period") + " " + (index ? 2 : 1), { colspan: columns.length }));
      body.append(period);
    }
    const line = make("tr", "", { "data-question": index + 1 });
    line.append(make("th", index + 1, { scope: "row" }));
    if (roundOne) {
      line.append(numericCell("answer", "answer", row, index, form.digits || 9),
        numericCell("key", "key", row, index, form.digits || 9));
    } else {
      line.append(numericCell("earned", "earned", row, index, 1));
    }
    line.append(exam.weights ? make("td", exam.weights[index]) : numericCell("weight", "points", row, index, 1));
    const topicCell = make("td", "");
    const questionMeta = questionMap?.get(exam, form, index + 1);
    const topic = questionMeta?.area || form.topics?.[index];
    if (questionMeta && lessons[questionMeta.skill]) {
      topicCell.append(make("span", t(topic)), make("a",
        t("learnQuestionConcept") + " · " + lessons[questionMeta.skill].title[languageIndex],
        { href: "#practice/" + questionMeta.skill + "/" + (index + 1), class: "kmo-question-concept" }));
    } else if (topic) {
      topicCell.textContent = t(topic);
    } else {
      const choice = make("select", "", { "aria-label": (index + 1) + " · " + t("topic"), "data-field": "topic" });
      choice.append(make("option", t("unspecified"), { value: "" }));
      Object.keys(practice).forEach((key) => choice.append(make("option", t(key), { value: key })));
      choice.value = row.topic || "";
      topicCell.append(choice);
    }
    line.append(topicCell);
    body.append(line);
  });
  table.append(body);
  const submit = make("button", t(roundOne ? "grade" : "record"), { type: "submit", class: "kmo-primary" });
  const storageStatus = make("p", t("local"), { class: "kmo-spec", role: "status" });
  worksheet.append(table, submit, storageStatus);
  panel.append(worksheet);

  function collect() {
    body.querySelectorAll("[data-question]").forEach((line, index) => {
      const row = rows[index];
      line.querySelectorAll("[data-field]").forEach((field) => { row[field.dataset.field] = field.value; });
    });
  }

  worksheet.addEventListener("input", (event) => {
    collect();
    hasReport = false;
    if (event.target instanceof HTMLInputElement) event.target.setCustomValidity("");
    try {
      localStorage.setItem(storageKey, JSON.stringify(rows.map(({ answer, weight, earned, topic }) =>
        ({ answer, weight, earned, topic }))));
    } catch (_) {
      storageStatus.textContent = t("storageError");
    }
  });

  function showResult(report, focus = true) {
    const result = $("result");
    result.replaceChildren(make("h2", t("result") + " · " + examLabel, { tabindex: "-1" }));
    if (report.missingWeights) result.append(make("p", t("exactWeights")));
    if (report.rated.length || report.compared.length) {
      if (report.rated.length) {
        result.append(make("p", (report.complete ? "" : t("partial") + " · ") + report.total + " / " + report.ratedMax));
      }
      if (roundOne) {
        const count = (state) => report.compared.filter((item) => item.state === state).length;
        result.append(make("p", t("correct") + " " + count("correct") + " / " + report.compared.length
          + " · " + t("incorrect") + " " + count("incorrect") + " · " + t("blank") + " " + count("blank")));
      }
      const stats = make("ul", "", { class: "kmo-score-map" });
      Object.keys(practice).forEach((topic) => {
        const scored = report.rated.filter((item) => item.topic === topic);
        const compared = report.compared.filter((item) => item.topic === topic);
        if (!scored.length && !compared.length) return;
        const numerator = scored.length ? scored.reduce((sum, item) => sum + item.earned, 0)
          : compared.filter((item) => item.state === "correct").length;
        const denominator = scored.length ? scored.reduce((sum, item) => sum + item.max, 0) : compared.length;
        const topicName = t(topic);
        const description = (scored.length ? "" : t("correct") + " ") + numerator + " / " + denominator;
        const line = make("li", "");
        const meter = make("meter", "", { min: 0, max: denominator, value: numerator, "aria-label": topicName + " · " + description });
        line.append(make("span", topicName), meter, make("strong", description));
        stats.append(line);
      });
      if (stats.childElementCount) result.append(make("h3", t("analysis")), stats);
      const review = roundOne ? report.compared.filter((item) => item.state !== "correct")
        : report.rated.filter((item) => item.earned < item.max);
      if (review.length) {
        const getMatch = (item) => linkedConcept(exam, form, item.number);
        const priority = make("div", "", { class: "kmo-review-priority" });
        const groups = new Map();
        review.forEach((item) => {
          const concept = getMatch(item) || item.topic;
          if (Object.hasOwn(lessons, concept)) groups.set(concept, (groups.get(concept) || 0) + 1);
        });
        if (groups.size) {
          priority.append(make("h3", t("recommended")));
          const ranked = [...groups].sort((a, b) => b[1] - a[1]).slice(0, 3);
          ranked.forEach(([concept]) => priority.append(make("a", lessons[concept].title[languageIndex], {
            href: "#practice/" + concept, class: "kmo-button"
          })));
          result.append(priority);
        }
        result.append(make("h3", t("review")));
        const filter = make("div", "", { class: "kmo-actions kmo-review-filters" });
        const reviewList = make("ul", "", { class: "kmo-review-list" });
        const groupsForRound = roundOne ? ["all", "retry", "blank"] : ["all", "zero", "unfinished"];
        function selectedItems(mode) {
          if (mode === "all") return review;
          if (roundOne) return review.filter((item) => item.state === (mode === "retry" ? "incorrect" : "blank"));
          return review.filter((item) => (item.earned === 0) === (mode === "zero"));
        }
        function renderItems(mode) {
          reviewList.replaceChildren(...selectedItems(mode).map((item) => {
            const mark = roundOne ? t(item.state) : item.earned + " / " + item.max;
            const line = make("li", item.number + " · " + mark);
            const match = getMatch(item);
            const concept = match || item.topic;
            if (Object.hasOwn(lessons, concept)) {
              const link = make("a", t(match ? "assigned" : "areaReview") + " · " + lessons[concept].title[languageIndex],
                { href: "#practice/" + concept + "/" + item.number });
              line.append(" · ", link);
            }
            return line;
          }));
        }
        groupsForRound.forEach((mode) => {
          const button = make("button", t(mode) + " " + selectedItems(mode).length, { type: "button", "aria-pressed": mode === "all" });
          button.addEventListener("click", () => {
            for (const control of filter.children) control.setAttribute("aria-pressed", control === button);
            renderItems(mode);
          });
          filter.append(button);
        });
        renderItems("all");
        result.append(filter, reviewList);
      }
    } else {
      result.append(make("p", t("noMarks")));
    }
    hasReport = true;
    if (focus) {
      history.replaceState(null, "", "#result");
      showWorkspace();
      result.querySelector("h2").focus();
    } else {
      showWorkspace();
    }
  }

  worksheet.addEventListener("submit", (event) => {
    event.preventDefault();
    collect();
    const invalid = [...worksheet.querySelectorAll('[data-field="earned"], [data-field="weight"]')].find((input) => {
      if (!input.value.trim()) return false;
      const value = api.integer(input.value);
      const index = Number(input.closest("[data-question]").dataset.question) - 1;
      return input.dataset.field === "weight" ? ![4, 5, 6].includes(value) : value === null || value > exam.weights[index];
    });
    if (invalid) {
      invalid.setCustomValidity(t(invalid.dataset.field === "weight" ? "wrongWeights" : "maxAward"));
      invalid.reportValidity();
      return;
    }
    const report = api.summarize(exam, { ...form, topics: rows.map((row, index) => topicFor(index, row)) }, rows);
    showResult(report);
    if (!report.rated.length && !report.compared.length) return;
    try {
      const record = JSON.parse(localStorage.getItem(storageKey) || "null");
      // Retain only scored points and status. Do not retain the answer key.
      localStorage.setItem(storageKey + ":result", JSON.stringify({
        record, complete: report.complete, earned: report.items.map(({ earned, state }) => ({ earned, state }))
      }));
    } catch (_) {
      storageStatus.textContent = t("storageError");
    }
  });

  try {
    const raw = JSON.parse(localStorage.getItem(storageKey + ":result") || "null");
    const current = JSON.parse(localStorage.getItem(storageKey) || "null");
    if (raw && JSON.stringify(current) === JSON.stringify(raw.record) && raw.earned?.length === exam.count) {
      const items = rows.map((row, index) => {
        const max = exam.weights?.[index] ?? api.integer(row.weight);
        const saved = raw.earned[index];
        const scored = Number.isInteger(max) && max > 0 && Number.isInteger(saved?.earned) && saved.earned >= 0 && saved.earned <= max;
        const state = ["correct", "incorrect", "blank"].includes(saved?.state) ? saved.state : "";
        return { number: index + 1, topic: topicFor(index, row), max,
          earned: scored && (!roundOne || state) ? saved.earned : null, state };
      });
      showResult(api.reportFor(items, !exam.weights && items.every((item) => item.earned === null)), false);
    }
  } catch (_) { /* The answers can still be marked again. */ }
}());
