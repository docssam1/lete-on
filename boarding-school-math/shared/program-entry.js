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

  // Each row leads to the same practice pages as the US curriculum.
  function showPaths(locale) {
    const list = document.querySelector('[data-entry-topics]');
    const catalog = window.GFIELDUSStudyCatalog;
    if (!list || !catalog) return;
    const units = new Map();
    for (const course of catalog) {
      for (const unit of course.units) units.set(unit.id, { course, unit });
    }
    const t = (ko, en, zh) => locale === "ko" ? ko : locale === "zh-Hans" ? zh : en;
    const paths = [
      {
        name: t("수와 식", "Numbers and expressions", "数与代数式"),
        labels: t(["유리수의 계산", "문자와 식", "다항식"], ["Rational numbers", "Expressions", "Polynomials"], ["有理数运算", "代数式", "多项式"]),
        units: ["rational-number-operations", "expressions-and-equivalence", "exponents-polynomials"],
        connection: t("수의 계산에서 배운 분배법칙은 문자식의 괄호를 풀거나 다항식을 곱할 때도 쓰여요.",
          "The distributive law works for numbers, expressions in brackets and products of polynomials.",
          "用分配律计算数的乘积，也可以用同样的方法去括号、展开多项式。")
      },
      {
        name: t("방정식", "Equations", "方程"),
        labels: t(["일차방정식", "연립방정식", "이차방정식"], ["Linear", "Simultaneous", "Quadratic"], ["一元一次方程", "联立方程", "一元二次方程"]),
        units: ["equations-and-inequalities", "systems-inequalities", "quadratic-models"],
        connection: t("연립방정식에서 미지수 하나를 없애면 익숙한 일차방정식이 남아요. 이차방정식도 인수분해를 이용하면 일차방정식으로 나누어 풀 수 있어요.",
          "Elimination lets you solve a pair of linear equations one variable at a time. A factorised quadratic can also lead to two linear equations.",
          "用消元法把二元一次方程组化为一元一次方程。二次方程若能分解成两个一次因式的积等于零，也可分别解两个一次方程。")
      },
      {
        name: t("함수와 그래프", "Functions and graphs", "函数与图像"),
        labels: t(["비례 관계", "일차함수", "이차함수"], ["Proportion", "Linear functions", "Quadratics"], ["正比例", "一次函数", "二次函数"]),
        units: ["ratio-proportional-relationships", "linear-functions", "quadratic-functions"],
        connection: t("x가 1씩 늘어날 때 y의 값은 얼마나 변할까요? 정비례와 일차함수에서는 변화량이 일정하지만, 이차함수에서는 달라져요.",
          "When x increases by 1, how much does y change? The change is constant for a straight line, but varies on a parabola.",
          "每当 x 增加 1，y 会改变多少？直线上的变化量是固定的，抛物线上的变化量则不同。")
      },
      {
        name: t("도형과 삼각비", "Geometry and trigonometry", "几何与三角比"),
        labels: t(["합동", "닮음과 삼각비", "삼각함수"], ["Congruence", "Similarity", "Trigonometry"], ["全等", "相似与三角比", "三角函数"]),
        units: ["transformations-congruence", "similarity-right-triangles", "trigonometry-unit-circle"],
        connection: t("한 예각의 크기가 같은 두 직각삼각형은 서로 닮았어요. 그래서 삼각형의 크기가 달라도 그 예각에 대한 삼각비는 같아요.",
          "Similar right triangles have the same side ratios. A trigonometric ratio depends on the angle, not the size of the triangle.",
          "相似直角三角形的对应边成比例。所以只要锐角相同，三角形的大小就不会影响三角比。")
      },
      {
        name: t("지수와 로그", "Powers and logarithms", "指数与对数"),
        labels: t(["거듭제곱", "지수법칙", "지수함수와 로그함수"], ["Powers", "Index laws", "Logarithms"], ["乘方", "指数定律", "指数函数与对数函数"]),
        units: ["expressions-and-equivalence", "exponents-polynomials", "exponential-logarithmic-models"],
        connection: t("2의 세제곱은 8이에요. 반대로 2를 몇 제곱하면 8이 되는지 구할 때는 로그를 써요.",
          "Two cubed is eight. A logarithm answers the reverse question. What power of 2 gives 8?",
          "2 的三次方是 8。反过来，2 的几次方等于 8？这个问题可以用对数来表示。")
      }
    ];
    const topics = document.createDocumentFragment();
    for (const path of paths) {
      if (!path.units.every(id => units.has(id))) continue;
      const row = document.createElement("details");
      row.name = "concept-path";
      const summary = document.createElement("summary");
      const heading = document.createElement("strong");
      heading.textContent = path.name;
      const flow = document.createElement("span");
      flow.className = "topic-flow";
      flow.textContent = path.labels.join(" → ");
      summary.append(heading, flow);
      const explanation = document.createElement("p");
      explanation.textContent = path.connection;
      const steps = document.createElement("ol");
      for (const id of path.units) {
        const { course, unit } = units.get(id);
        const li = document.createElement("li");
        const link = document.createElement("a");
        const url = new URL(unit.href, location.href);
        url.searchParams.set("locale", locale);
        url.searchParams.set("view", "practice");
        link.href = url.href;
        // Entering from a topic has the same effect as opening a unit from the course list.
        link.addEventListener("click", function () {
          try {
            const key = "gfield-us-unit-study-v1";
            const saved = JSON.parse(localStorage.getItem(key) || "{}");
            const id = course.id + ":" + unit.id;
            if (!saved || typeof saved !== "object" || Array.isArray(saved) || saved[id]) return;
            saved[id] = "started";
            localStorage.setItem(key, JSON.stringify(saved));
          } catch (_) { /* The lesson remains available when storage is disabled. */ }
        });
        const source = document.createElement("small");
        source.textContent = course.title;
        link.append(unit.title[locale], source);
        li.append(link);
        steps.append(li);
      }
      row.append(summary, explanation, steps);
      topics.append(row);
    }
    if (topics.childElementCount) list.replaceChildren(topics);
  }


  // Keep the vector stills for reduced motion, no JavaScript and failed GIF loads.
  function setupMotion() {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    document.querySelectorAll(".study-panel").forEach(panel => {
      const img = panel.querySelector("img[data-motion]");
      const button = panel.querySelector(".motion-switch");
      const still = img.getAttribute("src");
      function setMotion(on) {
        button.setAttribute("aria-pressed", String(on));
        img.src = on ? img.dataset.motion : still;
      }
      img.addEventListener("error", () => {
        if (img.getAttribute("src") === still) return;
        setMotion(false);
        button.hidden = true;
      });
      button.hidden = false;
      button.addEventListener("click", () => setMotion(button.getAttribute("aria-pressed") !== "true"));
      reduced.addEventListener("change", () => setMotion(!reduced.matches));
      setMotion(!reduced.matches);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    const locale = document.documentElement.lang;
    const chinese = locale === "zh-Hans";
    showPaths(locale);
    if (chinese) {
      const copy = {
        site: "寄宿学校数学", title: "美国数学课程与竞赛能力诊断",
        library: "教材库", myStudy: "我的学习", teacher: "教师用", catalogue: "课程资源目录",
        paths: "数学知识脉络", pathIntro: "依据美国数学课程", pathList: "按主题学习",
        contests: "重点题型诊断", contestIntro: "各国主要数学竞赛",
        graphMotion: "函数图像动画", angleMotion: "圆周角动画",
        papers: "历届试题", directory: "按年级或单元查找资源", curriculum: "按课程学习", unitFallback: "按课程查找单元",
        amcDescription: "美国数学竞赛", amcAction: "AMC 8、10、12",
        aimeDescription: "美国数学邀请赛", aimeAction: "AIME I、II",
        sasmoDescription: "新加坡与亚洲学校数学奥林匹克竞赛", sasmoAction: "按年级选卷",
        kangarooDescription: "国际袋鼠数学竞赛", kangarooAction: "3 至 12 年级",
        kmoDescription: "韩国数学奥林匹克竞赛初中组", kmoAction: "第一轮、第二轮",
        orderHint: "拖动或用箭头调整顺序", boarding: "学习路线"
      };
      document.querySelectorAll("[data-entry-copy]").forEach(function (element) {
        element.textContent = copy[element.dataset.entryCopy];
      });
      document.querySelector('meta[name="description"]').content = "按美国数学课程学习各主题，利用 AMC、AIME、SASMO、KMO 和袋鼠数学竞赛历届试题，找出擅长的题型和需要加强的知识点。";
      document.querySelector("[data-entry-nav]").setAttribute("aria-label", "学习菜单");
      document.querySelector("[data-entry-languages]").setAttribute("aria-label", "选择语言");
      document.querySelector("[data-entry-home]").href = "./international.html?locale=zh-Hans";
    }
    setupMotion();
    const list = document.querySelector("[data-entry-paper-list]");
    if (list) {
      const orderStatus = document.querySelector("[data-entry-order-status]");
      const labels = locale === "zh-Hans"
        ? { up: "上移", down: "下移", moved: function (name, position, total) { return name + "已移至第" + position + "/" + total + "项。"; } }
        : locale === "ko"
          ? { up: "위로 이동", down: "아래로 이동", moved: function (name, position, total) { return name + " 카드가 " + total + "개 중 " + position + "번째로 이동했어요."; } }
          : { up: "Move up", down: "Move down", moved: function (name, position, total) { return name + " moved to position " + position + " of " + total + "."; } };
      const storageKey = "gfield.gmap.competition-order.v1";
      const cards = function () { return Array.from(list.querySelectorAll(":scope > [data-entry-paper-item]")); };
      const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      function rememberOrder() {
        try { localStorage.setItem(storageKey, JSON.stringify(cards().map(function (item) { return item.dataset.entryPaperItem; }))); } catch (_) {}
      }
      function positions() {
        return new Map(cards().map(function (item) { return [item, item.getBoundingClientRect()]; }));
      }
      function animatePositions(previous) {
        if (reducedMotion) return;
        cards().forEach(function (item) {
          const first = previous.get(item);
          const last = item.getBoundingClientRect();
          if (!first || !item.animate) return;
          const x = first.left - last.left;
          const y = first.top - last.top;
          if (x || y) item.animate([{ transform: "translate(" + x + "px, " + y + "px)" }, { transform: "translate(0, 0)" }], { duration: 180, easing: "ease-out" });
        });
      }
      function refreshControls(movedItem) {
        const current = cards();
        current.forEach(function (item, index) {
          item.setAttribute("aria-posinset", String(index + 1));
          item.setAttribute("aria-setsize", String(current.length));
          item.querySelector('[data-entry-move="up"]').disabled = index === 0;
          item.querySelector('[data-entry-move="down"]').disabled = index === current.length - 1;
        });
        if (movedItem && orderStatus) {
          const index = current.indexOf(movedItem);
          const name = movedItem.querySelector("h3").textContent.trim();
          orderStatus.textContent = labels.moved(name, index + 1, current.length);
        }
      }
      try {
        const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
        if (Array.isArray(saved)) {
          const byId = new Map(cards().map(function (item) { return [item.dataset.entryPaperItem, item]; }));
          saved.forEach(function (id) { if (byId.has(id)) list.appendChild(byId.get(id)); });
        }
      } catch (_) {}
      const edit = document.getElementById("entry-edit-order");
      const hint = document.getElementById("entry-paper-order-hint");
      const editLabels = chinese ? ["调整顺序", "完成"] : locale === "ko" ? ["순서 편집", "완료"] : ["Edit order", "Done"];
      function setEditing(active) {
        edit.hidden = false;
        edit.textContent = editLabels[Number(active)];
        edit.setAttribute("aria-pressed", String(active));
        hint.hidden = !active;
        list.classList.toggle("editing", active);
        cards().forEach(item => {
          item.draggable = active;
          item.querySelector(".entry-card-controls").hidden = !active;
        });
      }
      setEditing(false);
      edit.addEventListener("click", () => {
        setEditing(!list.classList.contains("editing"));
        edit.focus({preventScroll:true});
      });
      list.addEventListener("keydown", event => {
        if (event.key === "Escape" && list.classList.contains("editing")) {
          setEditing(false);
          edit.focus();
        }
      });
      refreshControls();
      list.querySelectorAll("[data-entry-move]").forEach(function (button) {
        const item = button.closest("[data-entry-paper-item]");
        const name = item.querySelector("h3").textContent.trim();
        const direction = button.dataset.entryMove;
        button.textContent = direction === "up" ? "↑" : "↓";
        button.title = direction === "up" ? labels.up : labels.down;
        button.setAttribute("aria-label", name + " · " + (direction === "up" ? labels.up : labels.down));
        button.addEventListener("click", function () {
          const current = cards();
          const index = current.indexOf(item);
          const target = direction === "up" ? current[index - 1] : current[index + 1];
          if (!target) return;
          const previous = positions();
          if (direction === "up") list.insertBefore(item, target);
          else list.insertBefore(target, item);
          animatePositions(previous);
          rememberOrder();
          refreshControls(item);
          (button.disabled ? item.querySelector("[data-entry-move]:not(:disabled)") : button)?.focus();
        });
      });
      let draggedItem = null;
      list.addEventListener("dragstart", function (event) {
        const item = event.target.closest("[data-entry-paper-item]");
        if (!item || !item.draggable || event.target.closest(".entry-card-controls")) { event.preventDefault(); return; }
        draggedItem = item;
        item.classList.add("is-dragging");
        if (event.dataTransfer) {
          event.dataTransfer.effectAllowed = "move";
          event.dataTransfer.setData("text/plain", item.dataset.entryPaperItem);
        }
      });
      list.addEventListener("dragover", function (event) {
        if (!draggedItem) return;
        const target = event.target.closest("[data-entry-paper-item]");
        if (!target || target === draggedItem) return;
        event.preventDefault();
        const rect = target.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const horizontal = Math.abs(event.clientX - centerX) > Math.abs(event.clientY - centerY);
        const before = horizontal ? event.clientX < centerX : event.clientY < centerY;
        list.insertBefore(draggedItem, before ? target : target.nextElementSibling);
      });
      list.addEventListener("drop", function (event) { if (draggedItem) event.preventDefault(); });
      list.addEventListener("dragend", function () {
        if (!draggedItem) return;
        const item = draggedItem;
        item.classList.remove("is-dragging");
        draggedItem = null;
        rememberOrder();
        refreshControls(item);
      });
    }
    document.querySelectorAll("[data-program-entry], [data-entry-study], [data-library]").forEach(function (link) {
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
