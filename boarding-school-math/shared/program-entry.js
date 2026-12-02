(function () {
  "use strict";

  const requested = new URL(location.href).searchParams.get("locale");
  const isKoreanHome = document.documentElement.lang === "ko";
  const translated = ["en", "en-SG", "zh-Hans"].includes(requested);
  if ((isKoreanHome && translated) || (!isKoreanHome && requested === "ko")) {
    const url = new URL(isKoreanHome ? "./international.html" : "./index.html", location.href);
    url.search = location.search;
    if (requested === "en-SG") url.searchParams.set("locale", "en");
    url.hash = location.hash;
    location.replace(url.href);
    return;
  }

  document.addEventListener("DOMContentLoaded", function () {
    const locale = document.documentElement.lang;
    const chinese = locale === "zh-Hans";
    if (chinese) {
      const copy = {
        title: "想学习什么？", myStudy: "我的学习", teacher: "教师用", catalogue: "课程资源目录",
        papers: "数学竞赛", directory: "按年级或单元查找资源",
        curriculumDescription: "按年级学习数学概念，完成单元练习",
        curriculumAction: "选择单元", amcDescription: "AMC 8、10 和 12 历届试题",
        aimeDescription: "答案为整数的历届试题", sasmoDescription: "按年级查找历届试题和练习",
        kangarooDescription: "逻辑与几何练习", boardingDescription: "查看各年级的学习内容和后续课程。",
        boardingAction: "打开学习路线图"
      };
      document.querySelectorAll("[data-entry-copy]").forEach(function (element) {
        element.textContent = copy[element.dataset.entryCopy];
      });
      document.querySelector("[data-program-entry='boarding'] h2").textContent = "寄宿学校学习路线";
      document.querySelector("[data-entry-nav]").setAttribute("aria-label", "学习菜单");
      document.querySelector("[data-entry-languages]").setAttribute("aria-label", "选择语言");
      document.querySelector("[data-entry-home]").href = "./international.html?locale=zh-Hans";
    }
    document.querySelectorAll("[data-program-entry], [data-entry-study]").forEach(function (link) {
      const url = new URL(link.getAttribute("href"), location.href);
      url.searchParams.set("locale", locale);
      link.setAttribute("href", "./" + url.pathname.split("/").pop() + url.search + url.hash);
    });

    // Historical bookmarks can point to a grade, course, or tab inside the directory.
    function revealBookmark() {
      const id = location.hash.slice(1);
      const alias = locale === "ko" ? { "us-curriculum": "map" } : { map: "us-curriculum" };
      const target = document.getElementById(id) || document.getElementById(alias[id]);
      const directory = document.getElementById("directory-details");
      if (!target || !directory.contains(target)) return;
      for (let ancestor = target; ancestor; ancestor = ancestor.parentElement) {
        if (ancestor.tagName === "DETAILS") ancestor.open = true;
      }
      target.scrollIntoView({ behavior: "instant", block: "start" });
    }
    function updateLanguageLinks() {
      document.querySelectorAll(".entry-languages a").forEach(function (link) {
        const url = new URL(link.href);
        url.search = location.search;
        if (link.lang === "ko") url.searchParams.delete("locale");
        else url.searchParams.set("locale", link.lang);
        url.hash = location.hash;
        link.href = url.href;
      });
    }
    window.addEventListener("hashchange", function () {
      updateLanguageLinks();
      revealBookmark();
    });
    updateLanguageLinks();
    revealBookmark();
  });
})();
