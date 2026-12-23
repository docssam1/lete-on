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
        title: "想学习什么？", library: "教材库", books: "教材与练习册", myStudy: "我的学习", teacher: "教师用", catalogue: "课程资源目录",
        papers: "数学竞赛", directory: "按年级或单元查找资源",
        curriculumDescription: "按年级学习数学概念，完成单元练习",
        curriculumAction: "选择单元", amcDescription: "练习 AMC 8、10 和 12 的历届试题，并查看逐步解答。",
        aimeDescription: "美国数学邀请赛，凭 AMC 10 或 AMC 12 成绩获邀，题目涉及代数、几何、数论和组合数学。", sasmoDescription: "新加坡与亚洲学校数学奥林匹克竞赛，题目涵盖校内数学、数的规律和逻辑推理。",
        kangarooDescription: "国际袋鼠数学竞赛，题目要求观察图形的对称性，分析哪些情况符合条件。", amcAction: "做历届试题",
        aimeAction: "做历届试题", sasmoAction: "选择小六试卷", kangarooAction: "选择历届试卷",
        kmoDescription: "初中组 · 第一轮简答题与第二轮解答题", kmoAction: "选择竞赛轮次",
        orderHint: "拖动或用箭头调整顺序",
        boardingDescription: "查看各年级的学习内容和后续课程。",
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
