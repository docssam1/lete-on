(function () {
  "use strict";

  const exam = window.GFIELDGrade7UnitMock;
  const renderer = window.GFIELDGrade7MockQuestionCard;
  const supportedClusters = new Set(["7.EE.A", "7.EE.B", "7.G.A", "7.G.B", "7.SP.A", "7.SP.B", "7.SP.C.models"]);
  if (!exam || !supportedClusters.has(exam.clusterId) || !Array.isArray(exam.items) ||
      exam.items.length !== 8 || !Array.isArray(exam.standards) || typeof renderer !== "function" || !exam.title ||
      !document.querySelector(".mock-header") || document.getElementById("ee-print-exam")) return;

  const ids = exam.items.map(item => item && item.id);
  if (ids.some(id => typeof id !== "string" || !id) || new Set(ids).size !== ids.length ||
      exam.items.some(item => !Array.isArray(item.choices) || !item.choices.length ||
        !exam.standards.includes(item.standard))) return;

  const copy = {
    ko: {
      print: "시험지 인쇄", name: "이름", date: "날짜", question: "문항", page: "쪽",
      fallbackA: "식과 상황 표현 단원 모의고사", fallbackB: "방정식과 부등식 단원 모의고사",
      fallbackGA: "축척·삼각형·단면 단원 모의고사", fallbackGB: "원·각·넓이와 부피 단원 모의고사"
    },
    en: {
      print: "Print question paper", name: "Name", date: "Date", question: "Question", page: "Page",
      fallbackA: "Expressions and Contexts Unit Mock Exam", fallbackB: "Equations and Inequalities Unit Mock Exam",
      fallbackGA: "Scale, Triangles and Cross Sections Unit Mock Exam", fallbackGB: "Circles, Angles, Area and Volume Unit Mock Exam"
    },
    "zh-Hans": {
      print: "打印试卷", name: "姓名", date: "日期", question: "题目", page: "页",
      fallbackA: "代数式与情境单元模拟测验", fallbackB: "方程与不等式单元模拟测验",
      fallbackGA: "比例图、三角形与截面单元模拟测验", fallbackGB: "圆、角、面积与体积单元模拟测验"
    }
  };

  function activeLocale() {
    const lang = document.documentElement.lang || "ko";
    if (lang === "en" || lang.toLowerCase().startsWith("en-")) return "en";
    if (lang === "zh-Hans" || lang.toLowerCase().startsWith("zh-")) return "zh-Hans";
    return "ko";
  }

  function localized(value, locale) {
    if (typeof value === "string") return value;
    if (!value || typeof value !== "object") return "";
    return value[locale] || value[locale === "zh-Hans" ? "zh" : locale] || value.ko || value.en || "";
  }

  function examTitle(locale) {
    if (typeof exam.title === "string" && locale !== "ko") {
      const words = copy[locale];
      return exam.clusterId === "7.EE.A" ? words.fallbackA
        : exam.clusterId === "7.EE.B" ? words.fallbackB
          : exam.clusterId === "7.G.A" ? words.fallbackGA : words.fallbackGB;
    }
    const title = localized(exam.title, locale);
    if (title) return title;
    const words = copy[locale];
    return exam.clusterId === "7.EE.A" ? words.fallbackA
      : exam.clusterId === "7.EE.B" ? words.fallbackB
        : exam.clusterId === "7.G.A" ? words.fallbackGA : words.fallbackGB;
  }

  function printQuestion(item, index, locale) {
    const source = renderer(item, index);
    const card = document.createElement("article");
    card.className = "ee-exam-print-question";
    const number = document.createElement("h2");
    number.className = "ee-exam-question-number";
    number.textContent = `${copy[locale].question} ${index + 1}`;

    const prompt = document.createElement("p");
    prompt.className = "ee-exam-prompt";
    for (const node of source.querySelector("h2").childNodes) prompt.append(node.cloneNode(true));
    const figure = source.querySelector(".mock-question-figure");

    const choices = document.createElement("ol");
    choices.className = "mock-choices ee-exam-print-choices";
    source.querySelectorAll(".mock-choice").forEach(button => {
      const option = document.createElement("li");
      option.className = "ee-exam-print-option";
      for (const node of button.childNodes) option.append(node.cloneNode(true));
      const marker = option.querySelector("marker");
      if (marker) {
        marker.id = "print-" + marker.id;
        option.querySelector("[marker-end]").setAttribute("marker-end", `url(#${marker.id})`);
      }
      choices.append(option);
    });

    const work = document.createElement("div");
    work.className = "ee-exam-print-work";
    work.setAttribute("aria-hidden", "true");
    card.append(number, prompt);
    if (figure) card.append(figure.cloneNode(true));
    card.append(choices, work);
    return card;
  }

  function buildPrintDocument() {
    const locale = activeLocale();
    const root = document.getElementById("ee-print-exam-root");
    if (!root) return false;
    const pages = [];

    try {
      for (let pageIndex = 0; pageIndex < 4; pageIndex += 1) {
        const page = document.createElement("section");
        page.className = "ee-exam-paper";
        page.setAttribute("lang", locale === "en" ? "en" : locale);

        const heading = document.createElement("header");
        heading.className = "ee-exam-paper-heading";
        const title = document.createElement("h1");
        title.textContent = examTitle(locale);
        heading.append(title);
        if (pageIndex === 0 && !["7.G.A", "7.G.B"].includes(exam.clusterId)) {
          const fields = document.createElement("div");
          fields.className = "ee-exam-paper-fields";
          fields.innerHTML = `<span>${copy[locale].name}<i></i></span><span>${copy[locale].date}<i></i></span>`;
          heading.append(fields);
        }

        const questions = document.createElement("div");
        questions.className = "ee-exam-paper-questions";
        const start = pageIndex * 2;
        questions.append(
          printQuestion(exam.items[start], start, locale),
          printQuestion(exam.items[start + 1], start + 1, locale)
        );

        const footer = document.createElement("footer");
        footer.className = "ee-exam-paper-footer";
        footer.textContent = `${copy[locale].page} ${pageIndex + 1} / 4`;
        page.append(heading, questions, footer);
        pages.push(page);
      }
    } catch (error) {
      console.warn("Grade 7 EE print document could not be built.", error);
      return false;
    }

    root.replaceChildren(...pages);
    root.setAttribute("lang", locale === "en" ? "en" : locale);
    return true;
  }

  const button = document.createElement("button");
  button.type = "button";
  button.id = "ee-print-exam";
  button.className = "ee-exam-print-button";
  button.addEventListener("click", function () {
    if (buildPrintDocument()) window.print();
  });
  const root = document.createElement("div");
  root.id = "ee-print-exam-root";
  root.className = "ee-exam-print-root";
  root.dataset.localizeWorkbook = "";
  document.body.append(root);

  function syncLocale() {
    const label = copy[activeLocale()].print;
    if (button.textContent !== label) button.textContent = label;
  }
  syncLocale();
  document.querySelector(".mock-header").append(button);
  new MutationObserver(syncLocale).observe(document.documentElement, {
    attributes: true, attributeFilter: ["lang"]
  });
  window.addEventListener("beforeprint", buildPrintDocument);
})();
