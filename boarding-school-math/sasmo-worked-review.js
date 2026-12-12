(function (root) {
  "use strict";

  const study = root.GFIELDSASMOWorkedReview;
  const session = root.GFIELDSASMOLocalPaperSession;
  const strings = {
    ko: {
      close: "닫기", questions: "문항", languages: "언어", number: n => `${n}번`, round: "Grade 6",
      loading: "문제지를 불러오는 중입니다.", failed: "문제지를 표시하지 못했습니다. 문항 번호를 눌러 다시 열어 주세요.",
      hint: "힌트", step: (n, total) => `${n} / ${total}단계`, answer: "정답", before: "이전 단계",
      next: "다음 단계", practise: "유사문제 풀기", back: "판서로 돌아가기", prompt: "내 답", numerator: "분자", denominator: "분모",
      check: "답 확인", correct: "맞았어요.", invalid: "정수 또는 분수를 입력하세요.",
      retry: "다시 계산해 보세요."
    },
    en: {
      close: "Close", questions: "Questions", languages: "Language", number: n => `Question ${n}`, round: "Primary 6",
      loading: "Opening the exam paper…", failed: "The exam paper could not be displayed. Select the question to try again.",
      hint: "Hint", step: (n, total) => `Step ${n} of ${total}`, answer: "Answer", before: "Previous step",
      next: "Next step", practise: "Try a similar problem", back: "Back to the board", prompt: "Your answer", numerator: "Numerator", denominator: "Denominator",
      check: "Check answer", correct: "Correct.", invalid: "Enter a whole number or a fraction.", retry: "Try the calculation again."
    },
    "zh-Hans": {
      close: "关闭", questions: "题号", languages: "语言", number: n => `第${n}题`, round: "小六",
      loading: "正在打开试卷……", failed: "无法显示试卷。请点击题号重试。",
      hint: "提示", step: (n, total) => `第${n}步，共${total}步`, answer: "答案", before: "上一步",
      next: "下一步", practise: "做同类题", back: "返回板书", prompt: "我的答案", numerator: "分子", denominator: "分母",
      check: "核对答案", correct: "答对了。", invalid: "请输入整数或分数。", retry: "再算一次。"
    }
  };
  const svgNS = "http://www.w3.org/2000/svg";

  function create(dialog, initialLocale) {
    const el = name => dialog.querySelector(`[data-board="${name}"]`);
    const pageCanvas = el("canvas");
    const source = el("source");
    const overlay = el("marks");
    const languages = [...dialog.querySelectorAll("[data-board-locale]")];
    const questionNav = el("questions");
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
    let rasterState = "loading";
    let renderGeneration = 0;
    let renderTask = null;

    function setText(name, value) {
      el(name).textContent = value;
    }
    function typeset(target, rows) {
      // Static lesson markup contains only authored MathML. The verified key is added as text.
      target.innerHTML = rows.map(row => `<math display="block"><mrow>${row}</mrow></math>`).join("");
    }
    function drawMarks() {
      overlay.replaceChildren();
      if (rasterState !== "ready" || mode !== "board" || step < 0) return;
      for (const coordinates of lesson.steps[step].marks) {
        const path = document.createElementNS(svgNS, "path");
        path.setAttribute("d", coordinates);
        path.setAttribute("pathLength", "1");
        overlay.append(path);
      }
    }
    function refreshLabels() {
      const ui = strings[language];
      const finalStep = step === lesson.steps.length - 1;
      const inPractice = mode === "practice";
      const currentStep = lesson.steps[step];
      dialog.lang = { ko: "ko", en: "en-SG", "zh-Hans": "zh-Hans-SG" }[language];
      dialog.dataset.question = String(question);
      dialog.dataset.step = String(step);
      dialog.dataset.paper = rasterState;
      setText("title", `${access.year} SASMO ${ui.round} · ${ui.number(question)}`);
      setText("count", step < 0 ? ui.hint : ui.step(step + 1, lesson.steps.length));
      setText("step-title", currentStep ? currentStep.title[language] : lesson.title[language]);
      setText("step-text", currentStep ? currentStep.text[language] : lesson.hint[language]);
      el("close").setAttribute("aria-label", ui.close);
      questionNav.setAttribute("aria-label", ui.questions);
      el("languages").setAttribute("aria-label", ui.languages);
      for (const button of languages) button.setAttribute("aria-pressed", String(button.dataset.boardLocale === language));
      for (const button of questionNav.querySelectorAll("button")) {
        button.setAttribute("aria-label", ui.number(Number(button.dataset.question)));
      }
      pageCanvas.setAttribute("aria-label", `${ui.number(question)} · ${lesson.title[language]}`);
      setText("pdf-status", rasterState === "loading" ? ui.loading : rasterState === "failed" ? ui.failed : "");
      source.hidden = rasterState !== "ready";
      setText("answer", finalStep ? `${ui.answer} ${access.answer(question)}` : "");
      el("answer").hidden = !finalStep;
      el("explanation").hidden = inPractice;
      el("practice").hidden = !inPractice;
      el("previous").hidden = inPractice;
      el("previous").disabled = step < 0;
      el("next").hidden = finalStep || inPractice;
      el("next").disabled = rasterState !== "ready";
      el("practice-toggle").hidden = !finalStep;
      setText("previous", ui.before);
      setText("next", ui.next);
      setText("practice-toggle", inPractice ? ui.back : ui.practise);
      setText("practice-title", ui.practise);
      setText("practice-question", lesson.practice.question[language]);
      setText("input-label", ui.prompt);
      setText("check", ui.check);
      const fraction = lesson.practice.answer.includes("/");
      el("integer-field").hidden = fraction;
      el("fraction-field").hidden = !fraction;
      setText("fraction-label", ui.prompt);
      numerator.setAttribute("aria-label", ui.numerator);
      denominator.setAttribute("aria-label", ui.denominator);
      numerator.placeholder = ui.numerator;
      denominator.placeholder = ui.denominator;
      refreshFeedback();
    }
    function refreshFeedback() {
      const ui = strings[language];
      const practice = lesson.practice;
      const response = el("feedback");
      response.dataset.result = feedback || "";
      const message = !feedback ? "" : feedback === "correct" ? `${ui.correct} ${practice.solution[language]}`
        : feedback === "invalid" ? ui.invalid : `${ui.retry} ${practice.hint[language]}`;
      response.textContent = message;
      typeset(el("practice-solution"), feedback === "correct" ? practice.solutionMath : []);
    }
    function refreshStep() {
      const ink = el("ink");
      const rows = mode === "board" ? lesson.steps.slice(0, step + 1).flatMap(item => item.math) : [];
      typeset(ink, rows);
      if (rows.length && step === lesson.steps.length - 1) {
        const answer = document.createElementNS("http://www.w3.org/1998/Math/MathML", "mn");
        answer.textContent = access.answer(question);
        ink.lastElementChild.firstElementChild.append(answer);
      }
      drawMarks();
      refreshLabels();
    }
    function cancelRender() {
      renderGeneration += 1;
      if (renderTask) renderTask.cancel();
      renderTask = null;
    }
    async function cropPdf() {
      const generation = renderGeneration;
      const [left, top, width, height] = lesson.crop;
      try {
        const page = await access.pdf.getPage(access.page(question));
        if (generation !== renderGeneration) return;
        const scale = 2.5;
        const viewport = page.getViewport({ scale, offsetX: -left * scale, offsetY: -top * scale });
        pageCanvas.width = Math.ceil(width * scale);
        pageCanvas.height = Math.ceil(height * scale);
        overlay.setAttribute("viewBox", lesson.crop.join(" "));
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
      lesson = study[access.year][question];
      step = -1;
      mode = "board";
      feedback = null;
      rasterState = "loading";
      for (const field of inputs) field.value = "";
      typeset(el("practice-math"), lesson.practice.math);
      for (const button of questionNav.querySelectorAll("button")) {
        if (Number(button.dataset.question) === number) button.setAttribute("aria-current", "true");
        else button.removeAttribute("aria-current");
      }
      dialog.querySelector(".paper-board-content").scrollTop = 0;
      refreshStep();
      cropPdf();
    }
    function open(sourceAccess, number) {
      access = sourceAccess;
      const buttons = Object.keys(study[access.year]).map(key => {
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
      overlay.replaceChildren();
      for (const field of inputs) field.value = "";
      if (dialog.open) dialog.close();
    }
    el("close").addEventListener("click", close);
    dialog.addEventListener("cancel", event => { event.preventDefault(); close(); });
    languages.forEach(button => button.addEventListener("click", () => {
      language = button.dataset.boardLocale;
      refreshLabels();
    }));
    el("previous").addEventListener("click", function () {
      step -= 1;
      refreshStep();
      if (step < 0) el("next").focus();
    });
    el("next").addEventListener("click", function () {
      step += 1;
      refreshStep();
      if (el("next").hidden) el("practice-toggle").focus();
    });
    el("practice-toggle").addEventListener("click", function () {
      mode = mode === "board" ? "practice" : "board";
      refreshStep();
      if (mode === "practice") (lesson.practice.answer.includes("/") ? numerator : input).focus();
    });
    el("practice").addEventListener("submit", function (event) {
      event.preventDefault();
      const normalize = field => field.value.normalize("NFKC").trim().replace(/−/gu, "-");
      const normalized = lesson.practice.answer.includes("/")
        ? normalize(numerator) + "/" + normalize(denominator)
        : normalize(input);
      const answer = session.normalizedRational(normalized);
      feedback = !answer ? "invalid" : answer === session.normalizedRational(lesson.practice.answer) ? "correct" : "retry";
      refreshFeedback();
    });
    for (const field of inputs) field.addEventListener("input", function () {
      if (!feedback) return;
      feedback = null;
      refreshFeedback();
    });
    return Object.freeze({ open, close });
  }

  root.GFIELDSASMOPaperBoard = Object.freeze({ create });
})(window);
