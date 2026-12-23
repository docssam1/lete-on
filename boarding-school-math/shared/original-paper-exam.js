(function () {
  "use strict";
  const $ = id => document.getElementById(id), panel = $("original-exam-panel"), library = window.GFIELDAMCOriginalPaperLibrary;
  const prefix = "gfield-original-exam-clock-v1:"; let interval, active = null, currentKey = "", automatic = false;
  function identity() {
    const program = $("review-program").value, year = Number($("archive-year").value), form = $("archive-form").value || "";
    const format = library.formatFor(program, year, form), key = window.GFIELDAMCOriginalAnswerKeyReference.formFor(program, year, form);
    return format && key && key.itemCount === format.itemCount && format.durationMinutes ? { program, year, form, format, key: prefix + [program, year, form].join(":") } : null;
  }
  const labels = {
    ko: {
      language: "시험지 언어", ko: "한국어 시험지 · 준비 중", zh: "싱가포르 중국어 시험지 · 준비 중", title: "기출시험",
      start: "시험 시작", resume: "이어서 풀기", restart: "새 시험 시작", again: "다시 응시",
      ready: "시험지를 펼친 뒤 시험을 시작하세요.", available: "제출하면 점수와 풀이를 확인할 수 있어요.",
      running: "시험 중입니다. 풀이를 마치면 제출하세요.", done: "시험을 제출했어요. 결과와 풀이를 확인하세요.",
      submit: "시험 제출", result: "결과 보기", items: "문항", minutes: "분", elapsed: "응시 시간", time: "남은 시간", timer: "시간 제한",
      draft: n => `입력한 답 ${n}개를 그대로 이어서 풀 수 있어요.`,
      reset: "이 회차의 답안을 지울까요?", resetNote: "다른 회차의 답안과 저장한 성적은 그대로 남습니다.",
      erase: "답안 지우기", fresh: "지우고 새로 시작", cancel: "취소",
      partial: n => `아직 ${n}문항에 답하지 않았어요.`, submitNote: "제출하면 빈칸은 미응답으로 채점합니다.", back: "돌아가기"
    },
    en: {
      language: "Paper language", ko: "Korean paper · Coming soon", zh: "Singapore Chinese paper · Coming soon", title: "Past-paper test",
      start: "Start test", resume: "Continue test", restart: "New test", again: "Retake test",
      ready: "Open the paper before starting the test.", available: "Submit to see your score and solutions.",
      running: "Test in progress. Submit when you finish.", done: "Test submitted. Review your results and solutions.",
      submit: "Submit test", result: "View results", items: "questions", minutes: "minutes", elapsed: "Time used", time: "Time remaining", timer: "Time limit",
      draft: n => `Continue with ${n} saved ${n === 1 ? "answer" : "answers"}.`,
      reset: "Clear the answers to this paper?", resetNote: "Saved scores and answers to other papers will be kept.",
      erase: "Clear answers", fresh: "Clear and restart", cancel: "Cancel",
      partial: n => `${n} unanswered ${n === 1 ? "question" : "questions"}`, submitNote: "If you submit now, blanks will be scored as unanswered.", back: "Go back"
    },
    zh: {
      language: "试卷语言", ko: "韩文试卷 · 准备中", zh: "新加坡简体中文试卷 · 准备中", title: "历年原卷测试",
      start: "开始考试", resume: "继续答题", restart: "开始新考试", again: "重新考试",
      ready: "请先打开试卷，再开始考试。", available: "交卷后可以查看成绩和解析。",
      running: "正在考试。完成后请交卷。", done: "已交卷。请查看成绩和解析。",
      submit: "交卷", result: "查看结果", items: "题", minutes: "分钟", elapsed: "用时", time: "剩余时间", timer: "限时",
      draft: n => `已保存 ${n} 道题的答案，可以继续答题。`,
      reset: "要清除本卷的答案吗？", resetNote: "其他试卷的答案和已保存的成绩不会被删除。",
      erase: "清除答案", fresh: "清除并重新开始", cancel: "取消",
      partial: n => `还有 ${n} 道题未作答。`, submitNote: "现在交卷，空白题将按未作答计分。", back: "返回"
    }
  };
  function copy() { return labels[(document.documentElement.lang || "ko").split("-")[0]] || labels.ko; }
  function formatSummary(paper, locale, copy) {
    const { itemCount, durationMinutes, scoring } = paper.format;
    const gap = locale.startsWith("ko") ? "" : " ";
    const parts = [itemCount + gap + copy.items, durationMinutes + gap + copy.minutes];
    if (!scoring) return parts.join(" · ");
    const { correct, wrong, blank, max, base } = scoring;
    const adjustments = Object.entries(paper.format.scoreAdjustment?.pointsByQuestion || {});
    if (locale.startsWith("en")) {
      if (base) parts.push(`Starting score ${base}`);
      parts.push(`Correct ${correct} · Wrong ${wrong} · Blank ${blank} · Max ${max}`);
      adjustments.forEach(([number, points]) => parts.push(`Q${number} awards ${points} points to everyone`));
    } else if (locale.startsWith("zh")) {
      if (base) parts.push(`起始分 ${base}`);
      parts.push(`答对 ${correct} · 答错 ${wrong} · 未作答 ${blank} · 满分 ${max}`);
      adjustments.forEach(([number, points]) => parts.push(`第 ${number} 题统一计 ${points} 分`));
    } else {
      if (base) parts.push(`기본 ${base}점`);
      parts.push(`정답 ${correct}점 · 오답 ${wrong}점 · 미응답 ${blank}점 · 만점 ${max}점`);
      adjustments.forEach(([number, points]) => parts.push(`${number}번 전원 ${points}점`));
    }
    return parts.join(" · ");
  }
  function read(paper) {
    try {
      const row = JSON.parse(sessionStorage.getItem(paper.key) || "null");
      if (!row || !["running", "submitted"].includes(row.status) || !Number.isFinite(row.startedAt)) return null;
      if (row.deadline === null && row.untimed === true) return row;
      return Number.isFinite(row.deadline) && row.deadline - row.startedAt === paper.format.durationMinutes * 60000 ? row : null;
    } catch (_) { return null; }
  }
  function write() { try { const keys = Object.keys(sessionStorage).filter(k => k.startsWith(prefix)); if (keys.length >= 20 && !keys.includes(currentKey)) sessionStorage.removeItem(keys[0]); sessionStorage.setItem(currentKey, JSON.stringify(active)); } catch (_) {} }
  function isRunning() { return Boolean(active && active.status === "running"); }
  function isSubmitted() { return Boolean(active && active.status === "submitted"); }
  function clock(milliseconds) { const seconds = Math.max(0, Math.ceil(milliseconds / 1000)); return Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2,"0"); }
  function tick() {
    const paper = identity(); if (!paper) return;
    if (isRunning() && active.untimed) return;
    $("original-exam-clock").textContent = clock(isRunning() ? active.deadline - Date.now() : active ? Math.max(0, (active.submittedAt || Date.now()) - active.startedAt) : paper.format.durationMinutes * 60000);
    if (isRunning() && active.deadline <= Date.now() && !automatic) {
      automatic = true;
      if (dialog.open) dialog.close();
      $("paper-review-form").requestSubmit();
    }
  }
  function questionPaperReady() {
    const state = $("paper-book").dataset;
    return state.renderState === "ready" || state.officialOpened === "true" || state.worksheetReady === "true";
  }
  function apply() {
    const paper = identity(), c = copy(), running = isRunning();
    panel.hidden = !paper; if (!paper) return;
    const chineseWeb = $("paper-chinese-web-link");
    const chineseUrl = library.chineseStudyRoute(paper.program, paper.year, paper.form);
    const locale = document.documentElement.lang || "ko";
    chineseWeb.hidden = running || !chineseUrl;
    if (chineseWeb.hidden) chineseWeb.removeAttribute("href");
    else chineseWeb.href = chineseUrl;
    chineseWeb.textContent = locale.startsWith("zh") ? "中文网页试卷 ↗"
      : locale.startsWith("en") ? "Chinese paper online ↗" : "중국어 웹 시험지 ↗";
    panel.querySelectorAll('[data-paper-language]').forEach(function(button){const version=window.GFIELDPaperLanguages.versionFor(paper.program,paper.year,paper.form,button.dataset.paperLanguage,library);button.disabled=running||!version||version.status!=="available";button.setAttribute("aria-pressed",String(button.dataset.paperLanguage===(window.GFIELDPaperEditions?window.GFIELDPaperEditions.currentLanguage():window.GFIELDPaperBookReader.currentLanguage())));});
    $("paper-language-label").textContent = c.language; ['ko','zh-Hans'].forEach(function(lang){const version=window.GFIELDPaperLanguages.versionFor(paper.program,paper.year,paper.form,lang,library),text=lang==='ko'?c.ko:c.zh;panel.querySelector('[data-paper-language="'+lang+'"]').textContent=version&&version.status==='available'?text.split(' · ')[0]:text;});
    $("original-exam-heading").textContent = library.paperTitle(paper.program, paper.year, paper.form, locale) || c.title;
    $("original-exam-format").textContent = formatSummary(paper, locale, c);
    const { answered, marked } = counts();
    const draft = !running && !isSubmitted() && (answered > 0 || marked);
    $("exam-timing-label").textContent = c.timer;
    $("exam-timed").parentElement.hidden = running;
    $("original-exam-clock").hidden = !isSubmitted() && !$("exam-timed").checked;
    $("original-exam-start").textContent = isSubmitted() ? c.again : draft && answered ? c.resume : c.start;
    $("original-exam-restart").textContent = c.restart;
    $("original-exam-restart").hidden = !draft || !questionPaperReady();
    $("original-exam-start").disabled = running || !questionPaperReady();
    $("original-exam-status").textContent = running ? c.running : isSubmitted() ? c.done
      : !questionPaperReady() ? c.ready : answered ? c.draft(answered) : c.available;
    $("original-exam-clock").setAttribute("aria-label", isSubmitted() ? c.elapsed : c.time);
    document.body.classList.toggle("is-original-exam-running", running);
    document.querySelectorAll('#review-program-buttons button,.paper-choice,#review-program,#archive-year,#archive-form,#review-grade,#clear-marks,#book-detail-marks').forEach(el => { el.disabled = running; });
    $("apply-answer-key").disabled = running || !window.GFIELDAMCOriginalAnswerKeyReference.formFor(paper.program,paper.year,paper.form);
    $("paper-review-form").querySelector('.review-form-actions button[type="submit"]').textContent = running ? c.submit : c.result;
    tick();
  }
  function sync() {
    const paper = identity(), key = paper && paper.key;
    if (key !== currentKey) {
      clearInterval(interval);
      if (dialog.open) dialog.close();
      currentKey = key;
      active = paper ? read(paper) : null;
      if (active) $("exam-timed").checked = !active.untimed;
      automatic = false;
      if (isRunning() && !active.untimed) interval = setInterval(tick, 1000);
    }
    apply();
  }
  function counts() {
    const list = $("paper-mark-list");
    const answers = Array.from(list.querySelectorAll('[data-field="answer"]:not(:disabled)'));
    const answered = answers.filter(el => el.value.trim() !== "").length;
    const marked = !!list.querySelector('[data-status-origin="manual"]');
    return { answered, blank: answers.length - answered, marked };
  }
  function begin(paper) {
    currentKey = paper.key;
    const now = Date.now(), worksheet = $("paper-book").dataset.worksheetReady === "true";
    const untimed = !$("exam-timed").checked;
    active = {
      status: "running", startedAt: now, untimed, deadline: untimed ? null : now + paper.format.durationMinutes * 60000,
      worksheetLanguage: worksheet ? window.GFIELDPaperEditions.currentLanguage() : null
    };
    automatic = false;
    write();
    clearInterval(interval);
    if (!untimed) interval = setInterval(tick, 1000);
    document.dispatchEvent(new Event("gfield:original-exam-started"));
    apply();
  }
  function finish() {
    if (!isRunning()) return;
    active = { ...active, status: "submitted", submittedAt: active.untimed ? Date.now() : Math.min(Date.now(), active.deadline) };
    write();
    clearInterval(interval);
    apply();
  }
  const dialog = $("exam-confirm");
  let confirmed = false;
  function ask(mode, count) {
    const c = copy();
    const submit = mode === "submit";
    const paper = identity();
    $("exam-confirm-title").textContent = submit ? c.partial(count) : c.reset;
    $("exam-confirm-note").textContent = submit ? c.submitNote : c.resetNote;
    $("exam-confirm-cancel").textContent = submit ? c.back : c.cancel;
    $("exam-confirm-action").textContent = submit ? c.submit : mode === "restart" ? c.fresh : c.erase;
    $("exam-confirm-action").onclick = () => {
      dialog.close();
      if (identity()?.key !== paper.key) return;
      confirmed = true;
      try {
        if (submit) {
          if (isRunning()) $("paper-review-form").requestSubmit();
        } else if (!isRunning() && (mode !== "restart" || questionPaperReady())) {
          $("clear-marks").click();
          if (mode === "restart") begin(paper);
        }
      } finally { confirmed = false; }
    };
    dialog.showModal();
  }
  function start() {
    const paper = identity();
    if (!paper || !questionPaperReady() || isRunning()) return;
    const { answered, marked } = counts();
    if (isSubmitted() && (answered || marked)) ask("restart");
    else begin(paper);
  }
  $("exam-confirm-cancel").addEventListener("click", () => dialog.close());
  $("original-exam-start").addEventListener("click", start);
  $("original-exam-restart").addEventListener("click", () => ask("restart"));
  $("exam-timed").addEventListener("change", apply);
  // Intercept before either the book reader or the mark list clears a saved attempt.
  $("clear-marks").addEventListener("click", event => {
    if (!identity() || confirmed) return;
    const { answered, marked } = counts();
    if (!answered && !marked) return;
    event.stopImmediatePropagation();
    ask("clear");
  }, true);
  $("paper-review-form").addEventListener("submit", event => {
    if (!isRunning() || confirmed || automatic) return;
    const { blank } = counts();
    if (!blank) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    ask("submit", blank);
  }, true);
  function updateDraft(event) {
    if (!isRunning() && !isSubmitted() && event.target.dataset.field === "answer") apply();
  }
  $("paper-mark-list").addEventListener("change", updateDraft);
  $("paper-mark-list").addEventListener("input", updateDraft);
  panel.querySelectorAll('[data-paper-language]').forEach(function(button){button.addEventListener("click",function(){if(!isRunning()&&(window.GFIELDPaperEditions?window.GFIELDPaperEditions.selectLanguage(button.dataset.paperLanguage):window.GFIELDPaperBookReader.selectLanguage(button.dataset.paperLanguage))){const url=new URL(location.href);url.searchParams.set("paperLanguage",button.dataset.paperLanguage);history.replaceState(null,"",url);apply();}});});
  document.addEventListener("gfield:paper-marks-ready",sync);
  document.addEventListener("gfield:paper-edition-language",apply);
  new MutationObserver(apply).observe($("paper-book"),{attributes:true,attributeFilter:["data-render-state","data-official-opened","data-worksheet-ready"]});
  let language=document.documentElement.lang;new MutationObserver(function(){if(language!==document.documentElement.lang){language=document.documentElement.lang;apply();}}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  window.GFIELDOriginalPaperExam=Object.freeze({isRunning, isSubmitted, start, finish, worksheetLanguage:()=>active?.worksheetLanguage});sync();
})();
