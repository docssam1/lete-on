(function (root) {
  "use strict";

  const study = root.GFIELDSASMOWorkedReview;
  const session = root.GFIELDSASMOLocalPaperSession;
  const strings = {
    ko: {
      close: "닫기", questions: "문항", languages: "언어", number: n => `${n}번`, round: "Grade 6",
      loading: "문제지를 불러오는 중입니다.", failed: "문제지를 표시하지 못했습니다. 문항 번호를 눌러 다시 열어 주세요.",
      hint: "힌트", step: (n, total) => `${n} / ${total}단계`, page: n => `원본 ${n}쪽`, answer: "정답", before: "이전 단계",
      next: "다음 단계", practise: "유사문제 풀기", back: "판서로 돌아가기", prompt: "내 답", numerator: "분자", denominator: "분모",
      check: "답 확인", correct: "맞았어요.", complete: "완료", completed: "유사문제 연습도 완료했어요.", invalid: "정수 또는 분수를 입력하세요.",
      retry: "다시 풀어 보세요.", choose: "보기를 고르세요.", printedKey: "지필드 풀이 · 인쇄 정답표 대조"
    },
    en: {
      close: "Close", questions: "Questions", languages: "Language", number: n => `Question ${n}`, round: "Primary 6",
      loading: "Opening the exam paper…", failed: "The exam paper could not be displayed. Select the question to try again.",
      hint: "Hint", step: (n, total) => `Step ${n} of ${total}`, page: n => `Paper page ${n}`, answer: "Answer", before: "Previous step",
      next: "Next step", practise: "Try a similar problem", back: "Back to the board", prompt: "Your answer", numerator: "Numerator", denominator: "Denominator",
      check: "Check answer", correct: "Correct.", complete: "Complete", completed: "Similar-problem practice is complete.", invalid: "Enter a whole number or a fraction.", retry: "Try again.", choose: "Choose an answer.", printedKey: "GFIELD solution · checked against the printed key"
    },
    "zh-Hans": {
      close: "关闭", questions: "题号", languages: "语言", number: n => `第${n}题`, round: "小六",
      loading: "正在打开试卷……", failed: "无法显示试卷。请点击题号重试。",
      hint: "提示", step: (n, total) => `第${n}步，共${total}步`, page: n => `试卷第${n}页`, answer: "答案", before: "上一步",
      next: "下一步", practise: "做同类题", back: "返回板书", prompt: "我的答案", numerator: "分子", denominator: "分母",
      check: "核对答案", correct: "答对了。", complete: "已完成", completed: "相似题练习也完成了。", invalid: "请输入整数或分数。", retry: "再试一次。", choose: "请选择一个答案。", printedKey: "GFIELD解法 · 已对照印刷答案表"
    }
  };
  const svgNS = "http://www.w3.org/2000/svg";

  function create(dialog, initialLocale, options = {}) {
    const el = name => dialog.querySelector(`[data-board="${name}"]`);
    const pageCanvas = el("canvas");
    const source = el("source");
    const overlay = el("marks");
    const languages = [...dialog.querySelectorAll("[data-board-locale]")];
    const questionNav = el("questions");
    const studyLinkHost = typeof options.renderStudyLink === "function" ? document.createElement("p") : null;
    const studyLink = studyLinkHost ? document.createElement("a") : null;
    if (studyLinkHost) {
      studyLinkHost.className = "paper-board-study-link";
      studyLinkHost.hidden = true;
      studyLink.target = "_blank";
      studyLink.rel = "noopener noreferrer";
      studyLinkHost.append(studyLink);
      el("explanation").after(studyLinkHost);
    }
    const input = el("input");
    const numerator = el("numerator");
    const denominator = el("denominator");
    const inputs = [input, numerator, denominator];
    let language = Object.hasOwn(strings, initialLocale) ? initialLocale : "ko";
    let access = null;
    let question = null;
    let lesson = null;
    let step = -1;
    let mode = "board";
    let feedback = null;
    let practiceCompletionSaved = false;
    let rasterState = "loading";
    let activeCrop = null;
    let activePageNumber = null;
    let renderGeneration = 0;
    let renderTask = null;

    function setText(name, value) {
      const target = el(name);
      if (options.formatText && ["step-text", "practice-question"].includes(name)) options.formatText(target, value);
      else target.textContent = value;
    }
    function typeset(target, rows = []) {
      // Static lesson markup contains only authored MathML. The verified key is added as text.
      target.innerHTML = rows.map(row => `<math display="block"><mrow>${row}</mrow></math>`).join("");
    }
    function renderDiagram(name, diagram) {
      const holder = el(name);
      holder.replaceChildren();
      if (!diagram) return;
      const graphic = document.createElementNS(svgNS, "svg");
      graphic.setAttribute("viewBox", diagram.viewBox.join(" "));
      graphic.setAttribute("role", "img");
      graphic.setAttribute("aria-label", diagram.label[language]);
      for (const [tag, attrs, label] of diagram.shapes) {
        const shape = document.createElementNS(svgNS, tag);
        for (const [key, value] of Object.entries(attrs)) shape.setAttribute(key, value);
        if (label) shape.textContent = typeof label === "string" ? label : label[language];
        graphic.append(shape);
      }
      holder.append(graphic);
    }
    function renderTable(data) {
      const holder = el("table");
      holder.replaceChildren();
      if (!data) return;
      const local = value => typeof value === "string" ? value : value[language];
      const table = document.createElement("table");
      table.className = "paper-board-table";
      if (data.caption) table.createCaption().textContent = local(data.caption);
      const headings = table.createTHead().insertRow();
      for (const column of data.columns) {
        const heading = document.createElement("th");
        heading.scope = "col";
        heading.textContent = local(column);
        headings.append(heading);
      }
      const body = table.createTBody();
      data.rows.forEach((cells, index) => {
        const row = body.insertRow();
        const heading = document.createElement("th");
        heading.scope = "row";
        heading.textContent = local(cells[0]);
        row.append(heading);
        for (const value of cells.slice(1)) row.insertCell().textContent = local(value);
        if (data.marked?.includes(index)) {
          row.classList.add("paper-board-table-marked");
          if (data.status) {
            const status = document.createElement("small");
            status.textContent = local(data.status);
            heading.append(status);
          }
        }
      });
      holder.append(table);
    }
    function renderOptions() {
      const labels = (lesson.practice.options || []).map(value => {
        const label = document.createElement("label");
        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "paper-board-practice-choice";
        radio.value = value;
        const text = document.createElement("span");
        text.textContent = value;
        label.append(radio, text);
        return label;
      });
      el("choices").replaceChildren(...labels);
    }
    function drawMarks() {
      overlay.replaceChildren();
      if (rasterState !== "ready" || step < 0) return;
      const current = lesson.steps[step];
      for (const coordinates of current.marks) {
        const path = document.createElementNS(svgNS, "path");
        path.setAttribute("d", coordinates);
        path.setAttribute("pathLength", "1");
        overlay.append(path);
      }
      for (const label of current.labels || []) {
        const text = document.createElementNS(svgNS, "text");
        text.setAttribute("x", label.x);
        text.setAttribute("y", label.y);
        text.setAttribute("class", "paper-board-mark-label");
        text.textContent = typeof label.text === "string" ? label.text : label.text[language];
        overlay.append(text);
      }
    }
    function refreshPracticeStatus(selectedQuestion) {
      const ui = strings[language];
      for (const button of questionNav.querySelectorAll("button")) {
        const number = Number(button.dataset.question);
        if (selectedQuestion != null && number !== selectedQuestion) continue;
        const practiced = Boolean(access && options.hasPracticed?.(number, access));
        button.dataset.practiceComplete = String(practiced);
        const label = practiced ? `${ui.number(number)} · ${ui.complete}` : ui.number(number);
        if (button.getAttribute("aria-label") !== label) button.setAttribute("aria-label", label);
      }
    }
    function refreshLabels() {
      const ui = strings[language];
      const finalStep = step === lesson.steps.length - 1;
      const inPractice = mode === "practice";
      const currentStep = lesson.steps[step];
      dialog.lang = { ko: "ko", en: "en-SG", "zh-Hans": "zh-Hans-SG" }[language];
      dialog.dataset.question = String(question);
      dialog.dataset.mode = mode;
      dialog.dataset.step = String(step);
      dialog.dataset.paper = rasterState;
      dialog.toggleAttribute("data-focused", Boolean(currentStep?.crop));
      setText("title", `${access.title || `${access.year} SASMO ${ui.round}`} · ${ui.number(question)}`);
      const progress = step < 0 ? ui.hint : ui.step(step + 1, lesson.steps.length);
      const pageLabel = lesson.steps.some(item => item.page !== undefined) ? ui.page(activePageNumber) : "";
      setText("count", [progress, pageLabel, access.printedKey?.(question) ? ui.printedKey : ""].filter(Boolean).join(" · "));
      setText("step-title", currentStep ? currentStep.title[language] : lesson.title[language]);
      setText("step-text", currentStep ? currentStep.text[language] : lesson.hint[language]);
      el("close").setAttribute("aria-label", ui.close);
      questionNav.setAttribute("aria-label", ui.questions);
      el("languages").setAttribute("aria-label", ui.languages);
      for (const button of languages) button.setAttribute("aria-pressed", String(button.dataset.boardLocale === language));
      refreshPracticeStatus();
      pageCanvas.setAttribute("aria-label", `${ui.number(question)} · ${lesson.title[language]}`);
      setText("pdf-status", rasterState === "loading" ? ui.loading : rasterState === "failed" ? ui.failed : "");
      source.hidden = rasterState !== "ready";
      const answer = finalStep ? access.answer?.(question) : "";
      setText("answer", answer ? `${ui.answer} ${answer}` : "");
      el("answer").hidden = !answer;
      el("explanation").hidden = inPractice;
      el("practice").hidden = !inPractice;
      el("previous").hidden = inPractice;
      el("previous").disabled = step < 0;
      el("next").hidden = finalStep || inPractice;
      el("next").setAttribute("aria-disabled", String(rasterState !== "ready"));
      el("practice-toggle").hidden = !finalStep;
      setText("previous", ui.before);
      setText("next", ui.next);
      setText("practice-toggle", inPractice ? ui.back : ui.practise);
      setText("practice-title", ui.practise);
      setText("practice-question", lesson.practice.question[language]);
      setText("input-label", ui.prompt);
      setText("check", ui.check);
      const fraction = lesson.practice.answer.includes("/");
      const multipleChoice = Boolean(lesson.practice.options);
      input.inputMode = options.answerInputMode?.(lesson.practice.answer) || "numeric";
      el("integer-field").hidden = multipleChoice || fraction;
      el("fraction-field").hidden = !fraction;
      el("choices-field").hidden = !multipleChoice;
      setText("choices-label", ui.prompt);
      const clues = (lesson.practice.clues || []).map(clue => {
        const li = document.createElement("li");
        li.textContent = clue[language];
        return li;
      });
      el("practice-clues").replaceChildren(...clues);
      el("practice-clues").hidden = clues.length === 0;
      renderTable(currentStep?.table);
      renderDiagram("diagram", currentStep?.diagram);
      renderDiagram("practice-diagram", inPractice ? lesson.practice.diagram : null);
      setText("fraction-label", ui.prompt);
      numerator.setAttribute("aria-label", ui.numerator);
      denominator.setAttribute("aria-label", ui.denominator);
      numerator.placeholder = ui.numerator;
      denominator.placeholder = ui.denominator;
      refreshFeedback();
      if (studyLinkHost) {
        const visible = options.renderStudyLink({ link: studyLink, question: question, locale: language,
          isFinalStep: finalStep, isBoardMode: !inPractice, rasterReady: rasterState === "ready" });
        studyLinkHost.hidden = visible !== true;
      }
    }
    function refreshFeedback() {
      const ui = strings[language];
      const practice = lesson.practice;
      const response = el("feedback");
      response.dataset.result = feedback || "";
      const invalid = practice.options ? ui.choose : options.invalidAnswer?.[language] || ui.invalid;
      const message = !feedback ? "" : feedback === "correct" ? `${ui.correct}${practiceCompletionSaved ? ` ${ui.completed}` : ""} ${practice.solution[language]}`
        : feedback === "invalid" ? invalid : `${ui.retry} ${practice.hint[language]}`;
      if (options.formatText) options.formatText(response, message);
      else response.textContent = message;
      typeset(el("practice-solution"), feedback === "correct" ? practice.solutionMath : undefined);
      renderDiagram("solution-diagram", feedback === "correct" ? practice.solutionDiagram : null);
    }
    function refreshStep() {
      const ink = el("ink");
      const current = lesson.steps[step];
      const crop = current?.crop || lesson.crop;
      const pageNumber = current?.page ?? lesson.page ?? access.page(question);
      const needsCrop = activePageNumber !== pageNumber || !activeCrop
        || crop.some((value, index) => value !== activeCrop[index]);
      if (needsCrop) {
        cancelRender();
        activeCrop = crop;
        activePageNumber = pageNumber;
        rasterState = "loading";
        dialog.querySelector(".paper-board-content").scrollTop = 0;
      }
      const inkSteps = current?.showOnlyStepMath ? [current] : lesson.steps.slice(0, step + 1);
      const rows = inkSteps.flatMap(item => item.math || []);
      typeset(ink, rows);
      if (rows.length && current?.appendAnswer) {
        const answer = document.createElementNS("http://www.w3.org/1998/Math/MathML", "mn");
        answer.textContent = access.answer(question);
        ink.lastElementChild.firstElementChild.append(answer);
      }
      drawMarks();
      refreshLabels();
      if (needsCrop) cropPdf(pageNumber, crop);
    }
    function cancelRender() {
      renderGeneration += 1;
      if (renderTask) renderTask.cancel();
      renderTask = null;
    }
    async function cropPdf(pageNumber, crop) {
      const generation = renderGeneration;
      const [left, top, width, height] = crop;
      try {
        const page = await access.pdf.getPage(pageNumber);
        if (generation !== renderGeneration) return;
        const scale = 2.5;
        const viewport = page.getViewport({ scale, offsetX: -left * scale, offsetY: -top * scale });
        pageCanvas.width = Math.ceil(width * scale);
        pageCanvas.height = Math.ceil(height * scale);
        source.style.setProperty("--paper-crop-ratio", String(width / height));
        overlay.setAttribute("viewBox", crop.join(" "));
        renderTask = page.render({ canvasContext: pageCanvas.getContext("2d", { alpha: false }), viewport });
        await renderTask.promise;
        if (generation !== renderGeneration) return;
        rasterState = "ready";
      } catch (error) {
        if (generation !== renderGeneration) return;
        rasterState = "failed";
      } finally {
        if (generation === renderGeneration) {
          renderTask = null;
          refreshStep();
        }
      }
    }
    function selectQuestion(number) {
      cancelRender();
      question = number;
      lesson = (access.lessons || study[access.year])[question];
      step = -1;
      mode = "board";
      feedback = null;
      practiceCompletionSaved = false;
      activeCrop = null;
      activePageNumber = null;
      for (const field of inputs) field.value = "";
      renderOptions();
      typeset(el("practice-math"), lesson.practice.math);
      for (const button of questionNav.querySelectorAll("button")) {
        if (Number(button.dataset.question) === number) button.setAttribute("aria-current", "true");
        else button.removeAttribute("aria-current");
      }
      refreshStep();
      revealActiveQuestion();
      options.onQuestion?.(number);
    }
    function revealActiveQuestion() {
      const selected = questionNav.querySelector('[aria-current="true"]');
      if (!selected || !dialog.open) return;
      const button = selected.getBoundingClientRect();
      const rail = questionNav.getBoundingClientRect();
      if (getComputedStyle(questionNav).flexDirection === "row") {
        questionNav.scrollTop = 0;
        questionNav.scrollLeft += Math.min(0, button.left - rail.left) + Math.max(0, button.right - rail.right);
      } else {
        questionNav.scrollLeft = 0;
        questionNav.scrollTop += Math.min(0, button.top - rail.top) + Math.max(0, button.bottom - rail.bottom);
      }
    }
    function open(sourceAccess, number) {
      access = sourceAccess;
      const buttons = Object.keys(access.lessons || study[access.year]).map(key => {
        const button = document.createElement("button");
        button.type = "button";
        button.dataset.question = key;
        button.textContent = key;
        button.addEventListener("click", () => selectQuestion(Number(key)));
        return button;
      });
      questionNav.replaceChildren(...buttons);
      dialog.showModal();
      selectQuestion(number);
    }
    function close() {
      cancelRender();
      access = null;
      pageCanvas.width = 0;
      pageCanvas.height = 0;
      el("answer").replaceChildren();
      el("answer").hidden = true;
      el("ink").replaceChildren();
      renderTable(null);
      renderDiagram("diagram", null);
      renderDiagram("practice-diagram", null);
      renderDiagram("solution-diagram", null);
      overlay.replaceChildren();
      for (const field of inputs) field.value = "";
      if (dialog.open) dialog.close();
    }
    function setLocale(value) {
      if (!Object.hasOwn(strings, value)) return;
      language = value;
      if (access) {
        if (lesson?.steps[step]?.labels) drawMarks();
        refreshLabels();
      }
    }
    window.addEventListener("resize", revealActiveQuestion);
    el("close").addEventListener("click", close);
    dialog.addEventListener("cancel", event => { event.preventDefault(); close(); });
    languages.forEach(button => button.addEventListener("click", () => {
      setLocale(button.dataset.boardLocale);
      options.onLocale?.(language);
    }));
    el("previous").addEventListener("click", function () {
      step -= 1;
      refreshStep();
      if (step < 0) el("next").focus();
    });
    el("next").addEventListener("click", function () {
      if (rasterState !== "ready") return;
      step += 1;
      refreshStep();
      if (el("next").hidden) el("practice-toggle").focus();
    });
    el("practice-toggle").addEventListener("click", function () {
      mode = mode === "board" ? "practice" : "board";
      refreshLabels();
      dialog.querySelector(".paper-board-content").scrollTop = 0;
      if (mode === "practice" && !window.matchMedia("(pointer: coarse)").matches) {
        const firstChoice = el("choices").querySelector("input");
        (firstChoice || (lesson.practice.answer.includes("/") ? numerator : input)).focus({ preventScroll: true });
      }
    });
    el("practice").addEventListener("submit", function (event) {
      event.preventDefault();
      const normalize = field => field.value.normalize("NFKC").trim().replace(/−/gu, "-");
      const normalized = lesson.practice.answer.includes("/")
        ? normalize(numerator) + "/" + normalize(denominator)
        : normalize(input);
      const correct = lesson.practice.answer;
      const multipleChoice = Boolean(lesson.practice.options);
      const normalizeAnswer = options.normalizeAnswer || session?.normalizedRational;
      const answer = multipleChoice ? el("choices").querySelector("input:checked")?.value : normalizeAnswer(normalized);
      const expected = multipleChoice ? correct : normalizeAnswer(correct);
      feedback = !answer ? "invalid" : answer === expected ? "correct" : "retry";
      practiceCompletionSaved = false;
      if (feedback === "correct" && typeof options.onPracticeCorrect === "function") {
        try { practiceCompletionSaved = options.onPracticeCorrect(question, access) === true; }
        catch (_error) { practiceCompletionSaved = false; }
      }
      refreshFeedback();
      refreshPracticeStatus(question);
    });
    el("practice").addEventListener("input", function () {
      if (!feedback) return;
      feedback = null;
      practiceCompletionSaved = false;
      refreshFeedback();
    });
    return Object.freeze({ open, close, setLocale, refreshPracticeStatus });
  }

  root.GFIELDSASMOPaperBoard = Object.freeze({ create });
})(window);
