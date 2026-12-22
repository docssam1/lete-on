(() => {
  "use strict";
  const url = new URL(location.href);
  const translations = {
    title: ["Math library", "数学教材库"], skip: ["Skip to content", "跳至正文"],
    online: ["Online lessons", "在线学习"], separate: ["Individual books", "分册下载"],
    key: ["Answer key", "参考答案"], solutions: ["Complete solutions · 85 pages", "合订本解答 · 85 页"],
    prealgebra: ["Integers, rational numbers, expressions, equations and ratios", "整数、有理数、代数式、方程与比"],
    algebra1: ["Expressions, linear functions, systems and quadratics", "代数式、一次函数、联立方程与二次函数"],
    geometry: ["Transformations, congruence, similarity, circles and coordinates", "图形变换、全等、相似、圆与坐标几何"],
    algebra2: ["Polynomials, rational functions, exponents, logarithms and sequences", "多项式、有理函数、指数、对数与数列"],
    precalculus: ["Functions, trigonometry, vectors and complex numbers", "函数、三角学、向量与复数"],
    "proof-writing": ["Hypotheses and conclusions, direct proof, counterexamples and contradiction", "条件与结论、直接证明、反例与反证法"]
  };
  const books = {
    complete: ["수업 + 워크북 + 심화", "Lessons + workbook + challenges", "课程、练习与进阶题"],
    book: ["본교재", "Course book", "主教材"],
    homework: ["홈워크북", "Homework workbook", "课后练习册"],
    challenge: ["심화 문제집", "Challenges", "进阶题集"]
  };
  const labels = Array.from(document.querySelectorAll("[data-label]"), el => [el, el.textContent, ...translations[el.dataset.label]]);
  const buttons = document.querySelectorAll("[data-lang]");
  const locales = ["ko", "en", "zh-Hans"];
  function render(lang) {
    const i = locales.indexOf(lang);
    document.documentElement.lang = lang;
    buttons.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    document.querySelector(".entry-brand").href = "./index.html?locale=" + lang;
    document.querySelector(".library-bar nav").setAttribute("aria-label", ["언어", "Language", "语言"][i]);
    document.querySelector(".courses").setAttribute("aria-label", ["과정", "Courses", "课程"][i]);
    labels.forEach(([el,...text]) => el.textContent = text[i]);
    document.title = document.querySelector("h1").textContent + " · G·MAP";
    document.querySelectorAll("[data-units]").forEach(el => {
      const {units:u, lessons:l} = el.dataset;
      el.textContent = [u+"개 단원 · "+l+"차시",u+" units · "+l+" lessons",u+" 个单元 · "+l+" 课"][i];
    });
    document.querySelectorAll("[data-kind]").forEach(el => {
      const {kind, count:n} = el.dataset;
      el.textContent = books[kind][i]+" · "+[n+"문항",n+" problems",n+" 题"][i]
        +(kind === "complete" ? [" · 252쪽"," · 252 pages"," · 252 页"][i] : "");
    });
    document.querySelectorAll(".pdf").forEach(link => {
      link.hidden = link.lang !== (lang === "zh-Hans" ? "zh-SG" : lang);
      link.setAttribute("aria-label", [link.closest("section").querySelector("h2").textContent,
        link.closest(".volume").querySelector("h3").textContent, link.textContent].join(" · "));
    });
    document.querySelectorAll(".online").forEach(link => {
      const dest = new URL(link.href);
      dest.searchParams.set("locale", lang);
      link.href = dest.href;
      if (link.closest("#proof-writing") && lang !== "ko") {
        link.textContent += i === 1 ? " (Korean)" : "（韩文）";
      }
    });
  }
  function current() {
    for (const a of document.querySelectorAll(".courses a")) {
      if (a.hash === location.hash) a.setAttribute("aria-current","location");
      else a.removeAttribute("aria-current");
    }
  }
  buttons.forEach(b => b.addEventListener("click", () => {
    const lang = b.dataset.lang;
    const next = new URL(location.href);
    next.searchParams.set("locale", lang);
    history.replaceState(null,"",next);
    render(lang);
  }));
  const locale = url.searchParams.get("locale");
  render(locales.includes(locale) ? locale : locale === "zh-SG" ? "zh-Hans" : locale === "en-SG" ? "en" : "ko");
  window.addEventListener("hashchange",current);
  current();
})();
