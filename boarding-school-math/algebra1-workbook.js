(function () {
  "use strict";
  const course = window.GFIELDMathCourse || window.GFIELDAlgebra1Course;
  const host = document.getElementById("workbook-pages");
  const unitSelect = document.getElementById("unit-select");
  const materialSelect = document.getElementById("material-select");
  const editionSelect = document.getElementById("edition-select");
  const printButton = document.getElementById("print-workbook");
  const status = document.getElementById("workbook-status");
  if (!course || !host) throw new Error("GFIELD_MATH_WORKBOOK_SOURCE_MISSING");
  const heading = document.getElementById("workbook-title");
  const workbookTitle = window.GFIELDContentI18n?.sourceText(heading) || heading?.textContent || course.title;
  const query = new URLSearchParams(location.search);
  const progressModel = window.GFIELDStudyPlan;
  const progressCourseId = progressModel?.canonicalCourseId(course.id);
  let courseProgress = { total: 0, completedCount: 0, completed: [], firstUnfinished: "", complete: false };
  let progressError = "";
  const progressSummary = document.createElement("p");
  progressSummary.id = "course-progress-summary";
  progressSummary.className = "screen-only course-progress-summary";
  progressSummary.setAttribute("aria-live", "polite");
  progressSummary.dataset.contentOriginal = "";
  const progressStatus = document.createElement("p");
  progressStatus.id = "lesson-progress-status";
  progressStatus.className = "screen-only course-progress-status";
  progressStatus.setAttribute("role", "status");
  progressStatus.dataset.contentOriginal = "";

  function progressLocale() {
    const locale = window.GFIELDContentI18n?.current() || document.documentElement.lang;
    return locale === "en-SG" ? "en" : ["ko", "en", "zh-Hans"].includes(locale) ? locale : "ko";
  }

  function progressCopy(locale) {
    return {
      ko: { label: "이 차시 공부 완료", summary: count => "전체 과정 · " + count + "/" + courseProgress.total + "차시 완료", failed: "저장할 수 없어 완료 표시를 되돌렸어요. 브라우저 저장 설정을 확인해 주세요.", readFailed: "진도를 읽지 못했어요. 브라우저 저장 설정을 확인해 주세요." },
      en: { label: "Mark this lesson complete", summary: count => "Whole course · " + count + " of " + courseProgress.total + " lessons complete", failed: "Could not save. The checkbox was restored to the saved state. Check browser storage settings.", readFailed: "Could not read progress. Check browser storage settings." },
      "zh-Hans": { label: "标记本课已完成", summary: count => "全课程 · 已完成" + count + "课，共" + courseProgress.total + "课", failed: "无法保存，已恢复为实际保存状态。请检查浏览器存储设置。", readFailed: "无法读取学习进度。请检查浏览器存储设置。" }
    }[locale];
  }

  function renderCourseProgress() {
    const copy = progressCopy(progressLocale());
    const visible = progressCourseId && editionSelect.value === "student";
    progressSummary.hidden = !visible || !courseProgress.total;
    progressStatus.hidden = !visible || !progressError;
    progressSummary.textContent = copy.summary(courseProgress.completedCount);
    progressStatus.textContent = copy[progressError] || "";
    host.querySelectorAll("[data-course-lesson-complete]").forEach(function (input) {
      input.checked = courseProgress.completed.includes(input.dataset.lessonId);
      input.nextElementSibling.textContent = copy.label;
    });
  }

  function refreshCourseProgress() {
    if (!progressCourseId || editionSelect.value !== "student") return renderCourseProgress();
    try {
      courseProgress = progressModel.readCourseProgress(localStorage, progressCourseId, course.units);
      progressError = "";
    } catch (_error) {
      progressError = "readFailed";
    }
    renderCourseProgress();
  }

  const checkAttempt = query.get("checkAttempt");
  const checkCourse = course.id === "gfield-algebra-1-v1" ? "algebra-1" : course.id;
  const fromCheck = /^[a-f0-9-]{8,40}$/.test(checkAttempt || "") &&
    ["pre-algebra", "algebra-1", "algebra-2", "geometry", "precalculus"].includes(checkCourse);
  const checkReturn = fromCheck ? node("a", "workbook-check-return screen-only") : null;
  const practiceReturn = fromCheck ? node("a", "workbook-check-return screen-only") : null;
  const linkedLesson = () => document.getElementById(location.hash.slice(1))?.closest(".lesson-page");

  function updateCheckReturn(language) {
    const locale = language === "en-SG" ? "en" : language;
    const labels = { ko: "← 진단 결과로 돌아가기", en: "← Back to check results", "zh-Hans": "← 返回诊断结果" };
    const url = new URL("./us-math-check.html", location.href);
    url.searchParams.set("course", checkCourse);
    url.searchParams.set("attempt", checkAttempt);
    url.searchParams.set("locale", Object.hasOwn(labels, locale) ? locale : "ko");
    const question = query.get("checkQuestion");
    if (/^[1-9]\d?$/.test(question || "")) url.searchParams.set("question", question);
    [checkReturn, practiceReturn].filter(Boolean).forEach(link => {
      link.href = url.href;
      link.textContent = labels[locale] || labels.ko;
    });
  }

  if (checkReturn) {
    checkReturn.dataset.contentOriginal = "";
    practiceReturn.dataset.contentOriginal = "";
    updateCheckReturn(window.GFIELDContentI18n?.current() || document.documentElement.lang);
    document.querySelector("[data-boarding-language-buttons]")?.addEventListener("click", event => {
      const language = event.target.closest("button[data-locale]")?.dataset.locale;
      if (language) updateCheckReturn(language);
    });
  }


  function node(tag, className, content) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (content != null) {
      if (window.GFIELDMathText) window.GFIELDMathText.append(element, content);
      else element.textContent = content;
    }
    return element;
  }
  function page(className) {
    const element = node("article", "print-page " + className);
    element.dataset.pageNumber = String(host.children.length + 1);
    element.setAttribute("aria-label", className === "cover-page" ? "교재 표지" : "교재 본문");
    return element;
  }
  function contentLocale() {
    const locale = window.GFIELDContentI18n?.current() || document.documentElement.lang;
    return locale === "en" || locale === "en-SG" ? "en" : locale === "zh-SG" || locale === "zh-Hans" ? "zhHans" : "ko";
  }
  function lessonChallenge(unit, lessonIndex) {
    return (window.GFIELDAlgebra1Advanced || []).find(function (entry) {
      return entry.unitId === unit.id && entry.lesson === lessonIndex + 1;
    })?.locales?.[contentLocale()];
  }
  function labelPage(sheet) {
    const labels = [sheet.querySelector(".running-label"), sheet.querySelector("h2")];
    const ids = labels.map(function (label, index) {
      label.id = "workbook-page-" + sheet.dataset.pageNumber + "-label-" + index;
      return label.id;
    });
    sheet.removeAttribute("aria-label");
    sheet.setAttribute("aria-labelledby", ids.join(" "));
  }
  function addCover(units, edition, challengeOnly) {
    const cover = page("cover-page");
    const locale = contentLocale();
    const challengeCopy = {
      ko: { title: "Algebra 1 심화 문제집", subtitle: "각 차시에서 익힌 개념을 새로운 문제에 연결해요.", count: "32개 심화 문항", material: "심화 문제", student: "학생용", teacher: "교사용 풀이 포함" },
      en: { title: "Algebra 1 Challenge Book", subtitle: "Apply each lesson’s ideas to a new problem.", count: "32 challenge problems", material: "Challenge problems", student: "Student edition", teacher: "Teacher solutions" },
      zhHans: { title: "代数一进阶题集", subtitle: "把每课学到的概念运用到新的问题中。", count: "32道进阶题", material: "进阶题", student: "学生用书", teacher: "教师解答" }
    }[locale];
    cover.append(node("p", "series-mark", "GFIELD MATH · 지필드 자체 과정"));
    cover.append(node("p", "course-label", challengeOnly ? challengeCopy.material : course.shortTitle || course.title));
    cover.append(node("h1", "", challengeOnly ? challengeCopy.title : units.length === 1 ? units[0].title : workbookTitle));
    cover.append(node("p", "cover-subtitle", challengeOnly ? challengeCopy.subtitle : units.length === 1 ? units[0].question : course.scope));
    const count = units.reduce(function (sum, unit) { return sum + unit.lessons.length; }, 0);
    cover.append(node("p", "cover-count", challengeOnly ? challengeCopy.count + " · " + (edition === "teacher" ? challengeCopy.teacher : challengeCopy.student) : units.length + "개 단원 · " + count + "차시 · " + (edition === "teacher" ? "교사용 풀이 포함" : "연습 공간 포함")));
    const fields = node("div", "student-fields");
    ["이름", "반", "날짜"].forEach(function (label) {
      const field = node("div", ""); field.append(node("span", "", label), node("i", "")); fields.append(field);
    });
    cover.append(fields);
    cover.append(node("p", "scope-note", "학습 범위 표시는 Common Core 기준 코드이며, 수업 내용과 문제는 지필드가 작성했습니다."));
    host.append(cover);
  }
  function addUnitPage(unit, index) {
    const sheet = page("unit-page");
    sheet.append(node("p", "running-label", "지필드 " + (course.shortTitle || course.title) + " · 단원 " + String(index + 1).padStart(2, "0")));
    sheet.append(node("h2", "unit-title", unit.title));
    sheet.append(node("p", "unit-question", unit.question));
    sheet.append(node("h3", "", "이 단원에서 익힐 내용"));
    const goals = node("ul", "unit-goals");
    unit.goals.forEach(function (goal) { goals.append(node("li", "", goal)); });
    sheet.append(goals);
    sheet.append(node("p", "standards", "학습 범위 코드 · " + unit.standards.join(" · ")));
    labelPage(sheet);
    host.append(sheet);
  }
  function addLessonPage(unit, unitIndex, lesson, lessonIndex, edition) {
    const sheet = page("lesson-page");
    sheet.id = `lesson-${unit.id}-${lessonIndex + 1}`;
    sheet.append(node("p", "running-label", "단원 " + String(unitIndex + 1).padStart(2, "0") + " · 차시 " + String(lessonIndex + 1).padStart(2, "0")));
    sheet.append(node("h2", "lesson-title", lesson.title));
    sheet.append(node("p", "objective", lesson.objective));
    const idea = node("section", "concept-note");
    idea.append(node("h3", "", "개념"), node("p", "", lesson.idea));
    sheet.append(idea);
    const example = node("section", "worked-example");
    example.append(node("h3", "", "예제"), node("p", "example-prompt", lesson.example.prompt));
    if (edition === "student") {
      example.append(node("p", "example-solution", lesson.example.solution));
    } else {
      example.append(node("p", "answer-label", "예제 풀이"), node("p", "teacher-answer", lesson.example.solution));
    }
    sheet.append(example);
    if (edition === "student") {
      const targetId = `practice-${unit.id}-${lessonIndex + 1}`;
      const practiceLink = node("button", "workbook-practice-link screen-only", "연습문제 풀기");
      practiceLink.type = "button";
      practiceLink.addEventListener("click", function () {
        const target = document.getElementById(targetId);
        if (!target) return;
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
        target.scrollIntoView({ block: "start", behavior: "instant" });
      });
      sheet.append(practiceLink);
      if (lessonChallenge(unit, lessonIndex)) {
        const challengeTargetId = `challenge-${unit.id}-${lessonIndex + 1}`;
        const challengeLink = node("button", "workbook-practice-link workbook-challenge-link screen-only", {ko:"도전 문제 풀기",en:"Try the challenge",zhHans:"挑战进阶题"}[contentLocale()]);
        challengeLink.type = "button";
        challengeLink.addEventListener("click", function () {
          const target = document.getElementById(challengeTargetId);
          if (!target) return;
          target.tabIndex = -1;
          target.focus({ preventScroll: true });
          target.scrollIntoView({ block: "start", behavior: "instant" });
        });
        sheet.append(challengeLink);
      }
    }
    labelPage(sheet);
    host.append(sheet);
    if (edition === "student") {
      addPracticePage(unit, unitIndex, lesson, lessonIndex);
      addChallengePage(unit, unitIndex, lesson, lessonIndex);
    } else {
      addTeacherKeyPage(unitIndex, lesson, lessonIndex);
      addChallengeAnswerPage(unit, unitIndex, lesson, lessonIndex);
    }
  }
  function challengePageCopy() {
    return {
      ko: { unit: "단원", lesson: "차시", challenge: "도전", challengeLabel: "심화 문제", work: "풀이와 근거", teacher: "교사용 도전 풀이", answer: "답", solution: "풀이" },
      en: { unit: "Unit", lesson: "Lesson", challenge: "Challenge", challengeLabel: "Challenge problem", work: "Show your work and reasoning", teacher: "Challenge solution", answer: "Answer", solution: "Solution" },
      zhHans: { unit: "第", lesson: "课", challenge: "挑战", challengeLabel: "进阶题", work: "写出过程与理由", teacher: "进阶题解答", answer: "答案", solution: "解答" }
    }[contentLocale()];
  }
  function addChallengePage(unit, unitIndex, lesson, lessonIndex) {
    const challenge = lessonChallenge(unit, lessonIndex);
    if (!challenge) return;
    const labels = challengePageCopy();
    const unitNumber = String(unitIndex + 1).padStart(2, "0");
    const lessonNumber = String(lessonIndex + 1).padStart(2, "0");
    const running = contentLocale() === "zhHans" ? labels.unit + unitNumber + "单元 · 第" + lessonNumber + labels.lesson + " · " + labels.challenge : labels.unit + " " + unitNumber + " · " + labels.lesson + " " + lessonNumber + " · " + labels.challenge;
    const sheet = page("challenge-page");
    sheet.id = `challenge-${unit.id}-${lessonIndex + 1}`;
    sheet.append(node("p", "running-label", running));
    sheet.append(node("h2", "challenge-title", lesson.title));
    sheet.append(node("p", "challenge-label", labels.challengeLabel));
    sheet.append(node("p", "challenge-prompt", challenge.prompt));
    sheet.append(node("p", "challenge-work-label", labels.work));
    sheet.append(node("div", "challenge-workspace", ""));
    labelPage(sheet);
    host.append(sheet);
  }
  function addChallengeAnswerPage(unit, unitIndex, lesson, lessonIndex) {
    const challenge = lessonChallenge(unit, lessonIndex);
    if (!challenge) return;
    const labels = challengePageCopy();
    const unitNumber = String(unitIndex + 1).padStart(2, "0");
    const lessonNumber = String(lessonIndex + 1).padStart(2, "0");
    const running = contentLocale() === "zhHans" ? labels.unit + unitNumber + "单元 · 第" + lessonNumber + labels.lesson + " · " + labels.teacher : labels.unit + " " + unitNumber + " · " + labels.lesson + " " + lessonNumber + " · " + labels.teacher;
    const sheet = page("challenge-answer-page");
    sheet.append(node("p", "running-label", running));
    sheet.append(node("h2", "challenge-title", lesson.title));
    sheet.append(node("p", "challenge-label", labels.challengeLabel));
    sheet.append(node("p", "challenge-prompt", challenge.prompt));
    const answer = node("section", "challenge-solution");
    answer.append(node("h3", "", labels.answer), node("p", "", challenge.answer));
    answer.append(node("h3", "", labels.solution), node("p", "", challenge.solution));
    sheet.append(answer);
    labelPage(sheet);
    host.append(sheet);
  }
  function addPracticePage(unit, unitIndex, lesson, lessonIndex) {
    const sheet = page("practice-page");
    sheet.id = `practice-${unit.id}-${lessonIndex + 1}`;
    sheet.append(node("p", "running-label", "단원 " + String(unitIndex + 1).padStart(2, "0") + " · 차시 " + String(lessonIndex + 1).padStart(2, "0") + " 연습"));
    sheet.append(node("h2", "practice-title", lesson.title));
    const practice = node("section", "practice-section");
    practice.append(node("h3", "", "직접 풀어 보기"));
    lesson.practice.forEach(function (exercise, exerciseIndex) {
      const item = node("article", "exercise");
      item.append(node("p", "exercise-number", "문제 " + (exerciseIndex + 1)));
      item.append(node("p", "exercise-prompt", exercise.prompt));
      item.append(node("div", "work-lines", "풀이"));
      const solution = node("details", "exercise-solution screen-only");
      solution.append(node("summary", "", "답과 풀이"));
      solution.append(node("p", "answer-label", "답"), node("p", "teacher-answer", exercise.answer));
      solution.append(node("p", "teacher-feedback", exercise.feedback));
      item.append(solution);
      practice.append(item);
    });
    if (progressCourseId) {
      const label = node("label", "course-lesson-complete screen-only");
      const input = node("input");
      input.type = "checkbox";
      input.dataset.courseLessonComplete = "";
      input.dataset.lessonId = "lesson-" + unit.id + "-" + (lessonIndex + 1);
      label.dataset.contentOriginal = "";
      label.append(input, node("span", "", progressCopy(progressLocale()).label));
      practice.append(label);
    }
    sheet.append(practice);
    labelPage(sheet);
    host.append(sheet);
  }
  function addTeacherKeyPage(unitIndex, lesson, lessonIndex) {
    const sheet = page("answer-page");
    sheet.append(node("p", "running-label", "단원 " + String(unitIndex + 1).padStart(2, "0") + " · 차시 " + String(lessonIndex + 1).padStart(2, "0") + " 교사용"));
    const heading = node("h2", "practice-title", lesson.title);
    heading.append(" · ", node("span", "", "정답과 풀이"));
    sheet.append(heading);
    lesson.practice.forEach(function (exercise, exerciseIndex) {
      const item = node("article", "key-exercise");
      item.append(node("p", "exercise-number", "문제 " + (exerciseIndex + 1)));
      item.append(node("p", "exercise-prompt", exercise.prompt));
      item.append(node("p", "answer-label", "답"), node("p", "teacher-answer", exercise.answer));
      item.append(node("p", "teacher-feedback", exercise.feedback));
      sheet.append(item);
    });
    labelPage(sheet);
    host.append(sheet);
  }
  function render() {
    const units = unitSelect.value === "all" ? course.units : course.units.filter(function (unit) { return unit.id === unitSelect.value; });
    const edition = editionSelect.value;
    const challengeOnly = materialSelect?.value === "challenge";
    const locale = contentLocale();
    const materialCopy = {
      ko: { label: "자료 범위", all: "전체 차시 교재", challenge: "심화 문제집", title: "Algebra 1 심화 문제집" },
      en: { label: "Book content", all: "Complete lesson book", challenge: "Challenge problems only", title: "Algebra 1 Challenge Book" },
      zhHans: { label: "教材内容", all: "完整课程教材", challenge: "仅进阶题", title: "代数一进阶题集" }
    }[locale];
    if (materialSelect) {
      document.getElementById("material-label").textContent = materialCopy.label;
      materialSelect.options[0].textContent = materialCopy.all;
      materialSelect.options[1].textContent = materialCopy.challenge;
    }
    const picker = document.getElementById("lesson-picker");
    if (picker && query.get("view") === "practice") {
      const title = {ko:"차시 선택",en:"Choose a lesson",zhHans:"选择课程"}[locale];
      const library = node("a","lesson-library",{ko:"교재실",en:"Library",zhHans:"教材库"}[locale]);
      library.href = "./print-library.html?locale=" + progressLocale() + "#" + picker.dataset.course;
      library.setAttribute("data-content-original","");
      const pickerTitle = node("h2","",title);
      pickerTitle.setAttribute("data-content-original","");
      picker.setAttribute("aria-label",title);
      picker.replaceChildren(library, pickerTitle);
      picker.hidden = challengeOnly;
      if (!challengeOnly) units.forEach((unit, index) => {
        const group = node("details");
        group.open = index === 0;
        const summary = node("summary","",unit.title);
        group.append(summary);
        unit.lessons.forEach((lesson, i) => {
          const link = node("a");
          link.href = "#lesson-" + unit.id + "-" + (i+1);
          link.append(node("span","", (course.units.indexOf(unit)+1) + "–" + (i+1)),node("span","",lesson.title));
          group.append(link);
        });
        picker.append(group);
      });
    }
    host.replaceChildren();
    addCover(units, edition, challengeOnly);
    units.forEach(function (unit) {
      const unitIndex = course.units.indexOf(unit);
      addUnitPage(unit, unitIndex);
      unit.lessons.forEach(function (lesson, lessonIndex) {
        if (challengeOnly) {
          if (edition === "student") addChallengePage(unit, unitIndex, lesson, lessonIndex);
          else addChallengeAnswerPage(unit, unitIndex, lesson, lessonIndex);
        } else addLessonPage(unit, unitIndex, lesson, lessonIndex, edition);
      });
    });
    const lessonCount = units.reduce(function (sum, unit) { return sum + unit.lessons.length; }, 0);
    const questionCount = units.reduce(function (sum, unit) { return sum + unit.lessons.reduce(function (subtotal, lesson) { return subtotal + lesson.practice.length; }, 0); }, 0);
    const challengeCount = units.reduce(function (sum, unit) { return sum + unit.lessons.filter(function (_lesson, index) { return Boolean(lessonChallenge(unit, index)); }).length; }, 0);
    const count = challengeOnly ? challengeCount + " challenge problems" : lessonCount + " lessons · " + questionCount + " practice questions" + (challengeCount ? " · " + challengeCount + " challenge questions" : "");
    status.textContent = challengeOnly ? ({
      ko: units.length + "개 단원 · 심화 " + challengeCount + "문항 · A4",
      en: units.length + " units · " + count + " · A4",
      zhHans: units.length + "个单元 · " + challengeCount + "道进阶题 · A4"
    })[locale] : ({
      ko: units.length + "개 단원 · " + lessonCount + "차시 · 연습 " + questionCount + "문항" + (challengeCount ? " · 심화 " + challengeCount + "문항" : "") + " · A4",
      en: units.length + " units · " + count + " · A4",
      zhHans: units.length + "个单元 · " + lessonCount + "课 · " + questionCount + "道练习题" + (challengeCount ? " · " + challengeCount + "道进阶题" : "") + " · A4"
    })[locale];
    if (materialSelect) heading.textContent = challengeOnly ? materialCopy.title : workbookTitle;
    document.body.dataset.edition = edition;
    document.body.dataset.courseId = course.id || "algebra-1";
    const url = new URL(location.href);
    if (unitSelect.value === "all") url.searchParams.delete("unit"); else url.searchParams.set("unit", unitSelect.value);
    if (challengeOnly) url.searchParams.set("material", "challenge"); else url.searchParams.delete("material");
    url.searchParams.set("edition", edition);
    if (url.hash.startsWith("#lesson-") && !linkedLesson()) url.hash = "";
    history.replaceState({}, "", url);
    document.title = (challengeOnly ? materialCopy.title : units.length === 1 ? units[0].title : workbookTitle) + " · " + (edition === "teacher" ? "교사용" : "학생용") + " · GFIELD Math";
    printButton.textContent = challengeOnly
      ? ({ ko: edition === "teacher" ? "심화 풀이 인쇄 · PDF 저장" : "심화 문제 인쇄 · PDF 저장", en: edition === "teacher" ? "Print challenge solutions · Save PDF" : "Print challenge problems · Save PDF", zhHans: edition === "teacher" ? "打印进阶题解答 · 保存 PDF" : "打印进阶题 · 保存 PDF" })[locale]
      : edition === "teacher" ? "교사용 자료 인쇄 · PDF 저장" : "학생용 교재 인쇄 · PDF 저장";
    printButton.disabled = false;
    if (checkReturn) (linkedLesson() || document.querySelector(".workbook-controls")).prepend(checkReturn);
    if (practiceReturn && edition === "student") {
      const lesson = linkedLesson();
      const practicePage = lesson?.nextElementSibling;
      if (practicePage?.matches(".practice-page")) practicePage.prepend(practiceReturn);
    }
    refreshCourseProgress();
  }
  course.units.forEach(function (unit, index) {
    const option = node("option", "", String(index + 1).padStart(2, "0") + " · " + unit.title);
    option.value = unit.id; unitSelect.append(option);
  });
  if (course.units.some(function (unit) { return unit.id === query.get("unit"); })) unitSelect.value = query.get("unit");
  if (["student", "teacher"].includes(query.get("edition"))) editionSelect.value = query.get("edition");
  if (materialSelect && query.get("material") === "challenge") materialSelect.value = "challenge";
  unitSelect.addEventListener("change", render);
  materialSelect?.addEventListener("change", render);
  editionSelect.addEventListener("change", render);
  printButton.addEventListener("click", function () { window.print(); });
  host.addEventListener("change", function (event) {
    const input = event.target.closest("[data-course-lesson-complete]");
    if (!input || !progressCourseId) return;
    try {
      courseProgress = progressModel.setCourseLessonCompleted(localStorage, progressCourseId, course.units, input.dataset.lessonId, input.checked);
      progressError = "";
    } catch (_error) {
      refreshCourseProgress();
      progressError = "failed";
    }
    renderCourseProgress();
  });
  document.querySelector("[data-boarding-language-buttons]")?.addEventListener("click", function (event) {
    renderCourseProgress();
    if (!event.target.closest("button[data-locale]")) return;
    const solutions = Array.from(host.querySelectorAll(".exercise-solution"), e => e.open);
    const picker = document.getElementById("lesson-picker");
    const units = Array.from(picker?.querySelectorAll("details") || [], e => e.open);
    requestAnimationFrame(() => {
      render();
      host.querySelectorAll(".exercise-solution").forEach((e, i) => e.open = !!solutions[i]);
      picker?.querySelectorAll("details").forEach((e, i) => e.open = !!units[i]);
    });
  });
  window.addEventListener("pageshow", refreshCourseProgress);
  window.addEventListener("storage", function (event) {
    if (progressCourseId && (event.key === progressModel.courseProgressKey(progressCourseId) || event.key === null)) refreshCourseProgress();
  });
  if (status) status.after(progressSummary, progressStatus);
  render();
  const startLesson = linkedLesson();
  if (startLesson) {
    startLesson.tabIndex = -1;
    requestAnimationFrame(() => {
      if (document.activeElement !== document.body && document.activeElement !== startLesson) return;
      startLesson.focus({ preventScroll: true });
      startLesson.scrollIntoView({ block: "start", behavior: "instant" });
    });
  }
})();
