(function () {
  "use strict";

  var allowedLocales = ["ko", "en", "zh-Hans"];
  var allowedForms = ["3-4", "5-6", "7-8", "9-10", "11-12"];
  function gradeForForm(value, form) {
    var bounds = form.split("-").map(Number);
    var grade = Number(value);
    return Number.isInteger(grade) && grade >= bounds[0] && grade <= bounds[1] ? grade : bounds[0];
  }
  var copy = {
    ko: { title: "그림판서", loading: "그림판서를 여는 중입니다.", close: "닫기", fallback: "새 탭에서 그림판서 열기" },
    en: { title: "Worked solutions", loading: "Opening worked solutions…", close: "Close", fallback: "Open solutions in a new tab" },
    "zh-Hans": { title: "图解板书", loading: "正在打开图解板书……", close: "关闭", fallback: "在新标签页打开图解板书" }
  };
  var expectedPage = new URL("./kangaroo-worked-paper.html", window.location.href);
  if (!/^https?:$/.test(window.location.protocol)) return;

  var dialog;
  var frame;
  var activePair = "";
  var activeOpener = null;
  var activeRequest = null;
  var ready = false;
  var startupTimer = 0;
  var titleNode;
  var statusNode;
  var closeButton;
  var fallbackLink;

  function validRoute(url) {
    return url.protocol === window.location.protocol && url.origin === window.location.origin && url.pathname === expectedPage.pathname;
  }

  function normalizedRequest(anchor) {
    var url;
    try {
      url = new URL(anchor.href, window.location.href);
    } catch (_) {
      return null;
    }
    if (!validRoute(url)) return null;
    var locale = url.searchParams.get("locale");
    if (allowedLocales.indexOf(locale) < 0) locale = "ko";
    var form = url.searchParams.get("form");
    if (allowedForms.indexOf(form) < 0) form = "5-6";
    var requestedYear = url.searchParams.get("year");
    var year = window.GFIELDKangarooPaperPractice?.editionFor(requestedYear, form)
      ? Number(requestedYear) : 2025;
    var requestedNumber = Number(url.searchParams.get("number"));
    var maxNumber = form === "3-4" ? 24 : 30;
    var number = Number.isInteger(requestedNumber) && requestedNumber >= 1 && requestedNumber <= maxNumber ? requestedNumber : 1;
    return { url: url, locale: locale, form: form, year: year, grade: gradeForForm(url.searchParams.get("grade"), form), number: number, pair: year + "|" + form };
  }

  function ensureDialog() {
    if (dialog) return;
    dialog = document.createElement("dialog");
    dialog.className = "kangaroo-review-dialog";
    dialog.setAttribute("aria-labelledby", "kangaroo-review-dialog-title");
    titleNode = document.createElement("h2");
    titleNode.id = "kangaroo-review-dialog-title";
    titleNode.className = "kangaroo-review-dialog-visually-hidden";
    statusNode = document.createElement("p");
    statusNode.className = "kangaroo-review-dialog-status";
    statusNode.setAttribute("role", "status");
    statusNode.setAttribute("aria-live", "polite");
    closeButton = document.createElement("button");
    closeButton.type = "button";
    closeButton.className = "kangaroo-review-dialog-close";
    closeButton.addEventListener("click", closeDialog);
    fallbackLink = document.createElement("a");
    fallbackLink.className = "kangaroo-review-dialog-fallback";
    fallbackLink.target = "_blank";
    fallbackLink.rel = "noopener noreferrer";
    fallbackLink.hidden = true;
    dialog.append(titleNode, statusNode, closeButton, fallbackLink);
    dialog.addEventListener("cancel", function (event) {
      event.preventDefault();
      closeDialog();
    });
    dialog.addEventListener("close", function () {
      if (dialog.open) return;
      if (startupTimer) window.clearTimeout(startupTimer);
      startupTimer = 0;
      if (activeOpener && activeOpener.isConnected) activeOpener.focus();
    });
    document.body.append(dialog);
  }

  function updateCopy(request) {
    var text = copy[request.locale];
    titleNode.textContent = text.title;
    closeButton.textContent = text.close;
    fallbackLink.textContent = text.fallback;
    fallbackLink.href = request.url.href;
    if (!ready) statusNode.textContent = text.loading;
  }

  function sendOpen(request) {
    if (!frame || !frame.isConnected || !validLiveFrame()) return;
    frame.contentWindow.postMessage({
      type: "gfield:kangaroo-board-open",
      number: request.number,
      grade: request.grade,
      locale: request.locale
    }, window.location.origin);
  }

  function validLiveFrame() {
    if (!frame || !frame.isConnected) return false;
    try {
      var liveUrl = new URL(frame.contentWindow.location.href);
      return validRoute(liveUrl);
    } catch (_) {
      return false;
    }
  }

  function showFallback(request) {
    if (!dialog || !dialog.open) return;
    updateCopy(request);
    statusNode.textContent = request.locale === "ko"
      ? "그림판서를 열지 못했어요."
      : request.locale === "zh-Hans"
        ? "无法打开图解板书。"
        : "Worked solutions could not open.";
    fallbackLink.href = request.url.href;
    fallbackLink.hidden = false;
    closeButton.hidden = false;
  }

  function startTimer(request, expectedFrame) {
    if (startupTimer) window.clearTimeout(startupTimer);
    startupTimer = window.setTimeout(function () {
      if (frame === expectedFrame && !ready) showFallback(request);
    }, 10000);
  }

  function closeDialog() {
    if (dialog && dialog.open) dialog.close();
  }

  function openFrom(anchor) {
    var request = normalizedRequest(anchor);
    if (!request) return false;
    if (!window.HTMLDialogElement || typeof window.HTMLDialogElement.prototype.showModal !== "function") return false;
    ensureDialog();
    activeOpener = anchor;
    activeRequest = request;
    fallbackLink.hidden = true;

    if (activePair !== request.pair || !frame) {
      if (frame) frame.remove();
      if (startupTimer) window.clearTimeout(startupTimer);
      startupTimer = 0;
      ready = false;
      activePair = request.pair;
      frame = document.createElement("iframe");
      frame.className = "kangaroo-review-dialog-frame";
      frame.title = copy[request.locale].title;
      frame.hidden = true;
      var childUrl = new URL(request.url.href);
      childUrl.searchParams.set("year", String(request.year));
      childUrl.searchParams.set("form", request.form);
      childUrl.searchParams.set("number", String(request.number));
      childUrl.searchParams.set("grade", String(request.grade));
      childUrl.searchParams.set("locale", request.locale);
      childUrl.searchParams.set("embedded", "1");
      frame.src = childUrl.href;
      dialog.append(frame);
      startTimer(request, frame);
    } else {
      frame.title = copy[request.locale].title;
      if (!ready) startTimer(request, frame);
    }

    updateCopy(request);
    if (!dialog.open) dialog.showModal();
    if (ready) {
      sendOpen(request);
    } else {
      closeButton.hidden = false;
      closeButton.focus();
    }
    return true;
  }

  document.addEventListener("click", function (event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    var anchor = event.target && event.target.closest ? event.target.closest("a#kangaroo-worked-paper, a.kangaroo-board-link") : null;
    if (!anchor) return;
    if (openFrom(anchor)) event.preventDefault();
  });

  window.addEventListener("message", function (event) {
    if (!frame || event.origin !== window.location.origin || event.source !== frame.contentWindow || !validLiveFrame()) return;
    var message = event.data;
    if (!message || typeof message !== "object") return;
    if (message.type === "gfield:kangaroo-board-ready") {
      ready = true;
      if (startupTimer) window.clearTimeout(startupTimer);
      startupTimer = 0;
      statusNode.textContent = "";
      fallbackLink.hidden = true;
      closeButton.hidden = true;
      frame.hidden = false;
      if (dialog.open) sendOpen(activeRequest);
    } else if (message.type === "gfield:kangaroo-board-close") {
      closeDialog();
    }
  });
})();
