(function () {
  "use strict";
  const engine = window.GFIELDPaperLearningProfile;
  const range = window.GFIELDPaperScoreRange;
  const library = window.GFIELDAMCOriginalPaperLibrary;
  const practiceCompletion = window.GFIELDSimilarPracticeCompletion;
  const titles = { amc8: "AMC 8", amc10: "AMC 10", amc12: "AMC 12", aime: "AIME", kangaroo: "Math Kangaroo", sasmo: "SASMO" };
  function node(tag, text, className) {
    const el = document.createElement(tag);
    if (text) el.textContent = text;
    if (className) el.className = className;
    return el;
  }
  function workbookForConcept(id) {
    // Original tags keep their existing practice destinations.
    if (Object.hasOwn(window.GFIELDPaperConceptLabels || {}, id)) return null;
    const related = window.GFIELDConceptPaths?.studyForTags([id]);
    return related?.node.href.split(/[?#]/, 1)[0].endsWith("-workbook.html") ? related : null;
  }
  function conceptLabel(id, related = workbookForConcept(id), authoredTitle = null) {
    const title = related?.node.title || authoredTitle;
    const translations = window.GFIELDContentTranslations;
    if (title && translations) translations[title.ko] ??= [title.en, title["zh-Hans"]];
    return title?.ko || window.GFIELDPaperConceptLabels?.[id] || id.replace(/-/g, " ");
  }
  function resolveKangarooScope(record) {
    const kangarooLibrary = window.GFIELDKangarooPaperLibrary;
    const practice = window.GFIELDKangarooPaperPractice;
    const identity = range.identityFromDiagnostic(record, library, kangarooLibrary);
    if (!identity || !practice || !kangarooLibrary) return null;
    const paper = kangarooLibrary.paperFor(record.grade, identity.year);
    const libraryEdition = paper?.officialKey ? paper.printPublisher : "us";
    const bankEdition = practice.editionFor(identity.year, identity.form)?.publisher || "us";
    if (!paper || identity.edition !== libraryEdition || identity.edition !== bankEdition) return null;
    return { identity: identity, paper: paper, practice: practice, bankEdition: bankEdition };
  }
  function resolveKangarooConcept(record, id) {
    const scope = resolveKangarooScope(record);
    if (!scope) return null;
    const { identity, paper, practice, bankEdition } = scope;
    const voided = paper.officialKey?.voidedQuestions || [];
    const itemCount = identity.form === "3-4" ? 24 : 30;
    function matchQuestion(number) {
      if (!Number.isInteger(number) || number < 1 || number > itemCount || voided.includes(number)) return null;
      const reference = practice.referenceFor(identity.year, identity.form, number);
      if (!reference) return null;
      const rawTags = reference.sourceConcepts || [];
      const mapped = window.GFIELDKangarooStudyTags?.tagFor(identity.year, identity.form, bankEdition, number, rawTags);
      const related = mapped === id ? window.GFIELDConceptPaths?.studyForTags([id]) : null;
      return rawTags.includes(id) || related ? { identity, grade: record.grade, number, title: reference.title, related } : null;
    }
    const questions = record.reviewQuestions;
    if (questions) {
      const missed = (Array.isArray(questions.wrong) ? questions.wrong : [])
        .concat(Array.isArray(questions.blank) ? questions.blank : []);
      for (const number of missed) {
        const match = matchQuestion(number);
        if (match) return match;
      }
    }
    for (let number = 1; number <= itemCount; number += 1) {
      const match = matchQuestion(number);
      if (match) return match;
    }
    return null;
  }
  function profileLocale() {
    const locale = window.GFIELDContentI18n?.current();
    return locale === "en-SG" ? "en" : locale || "ko";
  }
  function authoredQuestionCopy() {
    const copy = {
      ko: { heading: "다시 볼 문항", wrong: "오답", blank: "미응답", chip: n => `${n}번`, concept: "문항 풀이", complete: "유사문제 완료", aria: (state, n) => `${state === "wrong" ? "오답" : "미응답"} ${n}번 문항 풀이` },
      en: { heading: "Questions to review", wrong: "Incorrect", blank: "Unanswered", chip: n => `Q${n}`, concept: "Worked solution", complete: "Practice complete", aria: (state, n) => `Worked solution for ${state === "wrong" ? "incorrect" : "unanswered"} question ${n}` },
      "zh-Hans": { heading: "复习题目", wrong: "答错", blank: "未作答", chip: n => `第${n}题`, concept: "查看解法", complete: "相似题已完成", aria: (state, n) => `查看${state === "wrong" ? "答错" : "未作答"}的第${n}题解法` }
    };
    return copy[profileLocale()] || copy.ko;
  }
  function authoredQuestionHref(record, identity, number) {
    const params = new URLSearchParams({ grade: String(record.grade), program: record.programId, year: String(identity.year), form: identity.form || "", locale: profileLocale() });
    return "./competition-paper-review.html?" + params.toString() + "#" + record.programId + "-" + identity.year + (identity.form || "") + "-q" + number;
  }
  function authoredQuestionContext(record) {
    const identity = range.identityFromDiagnostic(record, library, window.GFIELDKangarooPaperLibrary);
    const attempt = range.attemptFromDiagnostic(record, library, window.GFIELDKangarooPaperLibrary);
    const papers = window.GFIELDAMCStudyPapers;
    const keys = window.GFIELDAMCOriginalAnswerKeyReference;
    if (!identity || !attempt || record.programId === "kangaroo" || !record.reviewQuestions || !papers || !keys) return null;
    const paper = papers.paperFor(record.programId, identity.year, identity.form);
    const key = keys.formFor(record.programId, identity.year, identity.form);
    if (!paper?.available || !key || key.itemCount !== record.summary.itemCount) return null;
    return { identity, paper, key, keys };
  }
  function authoredQuestionLink(record, identity, number, state, copy) {
    const link = node("a", copy.chip(number), "paper-profile-practice authored-question-link");
    link.href = authoredQuestionHref(record, identity, number);
    link.target = "_blank";
    link.rel = "noopener";
    link.dataset.authoredQuestionNumber = String(number);
    link.dataset.authoredQuestionState = state;
    link.dataset.authoredQuestionGrade = String(record.grade);
    link.dataset.authoredQuestionProgram = record.programId;
    link.dataset.authoredQuestionYear = String(identity.year);
    link.dataset.authoredQuestionForm = identity.form || "";
    link.dataset.practiceComplete = "false";
    link.dataset.contentOriginal = "";
    link.setAttribute("aria-label", copy.aria(state, number));
    return link;
  }
  function kangarooBoardLink(match, label, ariaLabel) {
    const params = new URLSearchParams({ year: String(match.identity.year), form: match.identity.form, grade: String(match.grade), number: String(match.number), locale: profileLocale() });
    const link = node("a", label || "같은 개념 판서", "paper-profile-practice kangaroo-board-link");
    link.href = "./kangaroo-worked-paper.html?" + params.toString();
    link.target = "_blank";
    link.rel = "noopener";
    link.dataset.kangarooProfileLink = "";
    if (ariaLabel) link.setAttribute("aria-label", ariaLabel);
    const translations = window.GFIELDContentTranslations;
    if (translations) translations["같은 개념 판서"] ??= ["Review the same concept", "复习同一概念的板书"];
    return link;
  }
  function kangarooQuestionCopy() {
    const copy = {
      ko: { heading: "다시 볼 문항", wrong: "오답", blank: "미응답", complete: "유사문제 완료", number: n => `${n}번`, link: (state, n) => `${state} ${n}번 문항 그림판서 열기` },
      en: { heading: "Questions to review", wrong: "Incorrect", blank: "Unanswered", complete: "Practice complete", number: n => `Q${n}`, link: (state, n) => `Open worked solution for question ${n} (${state.toLowerCase()})` },
      "zh-Hans": { heading: "复习题目", wrong: "答错", blank: "未作答", complete: "相似题已完成", number: n => `第${n}题`, link: (state, n) => `查看第${n}题${state}的图解板书` }
    };
    return copy[profileLocale()] || copy.ko;
  }
  function syncKangarooReviewLink(link, copy) {
    const number = Number(link.dataset.kangarooReviewNumber);
    const state = link.dataset.kangarooReviewState;
    const scope = practiceCompletion?.kangaroo(
      Number(link.dataset.kangarooCompletionYear), link.dataset.kangarooCompletionForm, link.dataset.kangarooCompletionPublisher
    );
    const completed = Boolean(scope?.has(number));
    link.dataset.practiceComplete = String(completed);
    const label = copy.number(number);
    const accessibleLabel = copy.link(copy[state], number) + (completed ? ` · ${copy.complete}` : "");
    if (link.textContent !== label) link.textContent = label;
    if (link.getAttribute("aria-label") !== accessibleLabel) link.setAttribute("aria-label", accessibleLabel);
  }
  function savedKangarooQuestionReview(record) {
    const scope = resolveKangarooScope(record);
    const questions = record.reviewQuestions;
    if (!scope || !questions || !range.attemptFromDiagnostic(record, library, window.GFIELDKangarooPaperLibrary)) return null;
    const numbers = questions.wrong.concat(questions.blank);
    const voided = scope.paper.officialKey?.voidedQuestions || [];
    if (!numbers.length || numbers.some(function (number) {
      return voided.includes(number) || !scope.practice.referenceFor(scope.identity.year, scope.identity.form, number);
    })) return null;
    const copy = kangarooQuestionCopy();
    const host = node("details", "", "paper-profile-question-review");
    host.dataset.kangarooQuestionReview = "";
    const heading = node("summary", copy.heading);
    heading.dataset.kangarooReviewHeading = "";
    host.append(heading);
    [["wrong", questions.wrong], ["blank", questions.blank]].forEach(function ([state, values]) {
      if (!values.length) return;
      const row = node("p", "", "paper-profile-question-group");
      const label = node("span", copy[state]);
      label.className = "paper-profile-question-status";
      label.dataset.kangarooReviewState = state;
      const links = node("span", "", "paper-profile-question-links");
      values.forEach(function (number) {
        const ariaLabel = copy.link(copy[state], number);
        const link = kangarooBoardLink({ identity: scope.identity, grade: record.grade, number: number }, copy.number(number), ariaLabel);
        link.dataset.kangarooReviewNumber = String(number);
        link.dataset.kangarooReviewState = state;
        link.dataset.kangarooCompletionYear = String(scope.identity.year);
        link.dataset.kangarooCompletionForm = scope.identity.form;
        link.dataset.kangarooCompletionPublisher = scope.bankEdition;
        syncKangarooReviewLink(link, copy);
        links.append(link);
      });
      row.append(label, links);
      host.append(row);
    });
    return host;
  }
  function authoredQuestionReview(record) {
    const questions = record.reviewQuestions;
    const context = authoredQuestionContext(record);
    if (!context) return null;
    const { identity, keys } = context;
    const copy = authoredQuestionCopy();
    const host = node("details", "", "paper-profile-question-review");
    host.dataset.authoredQuestionReview = "";
    const heading = node("summary", copy.heading); heading.dataset.authoredReviewHeading = ""; heading.dataset.contentOriginal = ""; host.append(heading);
    [["wrong", questions.wrong], ["blank", questions.blank]].forEach(function ([state, numbers]) {
      if (!numbers?.length) return;
      const row = node("p", "", "paper-profile-question-group");
      const label = node("span", copy[state], "paper-profile-question-status");
      label.dataset.authoredQuestionState = state;
      label.dataset.contentOriginal = "";
      const links = node("span", "", "paper-profile-question-links");
      numbers.forEach(function (number) {
        const answer = keys.answerFor(record.programId, identity.year, identity.form, number);
        if (!Number.isInteger(number) || number < 1 || number > context.key.itemCount || !answer || answer.voided) return;
        links.append(authoredQuestionLink(record, identity, number, state, copy));
      });
      if (links.childElementCount) { row.append(label, links); host.append(row); }
    });
    return host.childElementCount > 1 ? host : null;
  }
  function syncAuthoredLocale() {
    const copy = authoredQuestionCopy();
    document.querySelectorAll("[data-authored-question-review]").forEach(function (review) {
      const heading = review.querySelector("[data-authored-review-heading]"); if (heading) { heading.textContent = copy.heading; heading.dataset.contentOriginal = ""; }
    });
    document.querySelectorAll("a[data-authored-question-number]").forEach(function (link) {
      const number = Number(link.dataset.authoredQuestionNumber);
      link.textContent = link.dataset.authoredQuestionConceptLink !== undefined ? copy.concept : copy.chip(number);
      link.dataset.contentOriginal = "";
      const identity = { year: Number(link.dataset.authoredQuestionYear), form: link.dataset.authoredQuestionForm };
      const record = { grade: link.dataset.authoredQuestionGrade, programId: link.dataset.authoredQuestionProgram };
      link.href = authoredQuestionHref(record, identity, number);
    });
    document.querySelectorAll(".paper-profile-question-status[data-authored-question-state]").forEach(function (label) {
      label.textContent = copy[label.dataset.authoredQuestionState]; label.dataset.contentOriginal = "";
    });
    refreshAuthoredCompletion();
  }
  function authoredConceptLinks(record, conceptId) {
    const context = authoredQuestionContext(record);
    const references = window.GFIELDAMCOriginalItemConceptReference;
    if (!context || !references) return [];
    const { identity, keys } = context;
    for (const [state, numbers] of [["wrong", record.reviewQuestions.wrong], ["blank", record.reviewQuestions.blank]]) for (const number of numbers || []) {
      if (!Number.isInteger(number) || number < 1 || number > context.key.itemCount) continue;
      const reference = references.referenceFor(record.programId, identity.year, identity.form, number);
      const reviewed = window.GFIELDConceptPaths?.reviewedTagFor(reference);
      const answer = keys.answerFor(record.programId, identity.year, identity.form, number);
      const linked = reviewed ? reviewed === conceptId : reference?.sourceConcepts?.includes(conceptId);
      if (!reference || !answer || answer.voided || !linked) continue;
      const link = authoredQuestionLink(record, identity, number, state, authoredQuestionCopy());
      link.textContent = authoredQuestionCopy().concept;
      link.dataset.authoredQuestionConceptLink = "";
      link.dataset.contentOriginal = "";
      return [link];
    }
    return [];
  }
  function syncKangarooLocale() {
    const copy = kangarooQuestionCopy();
    document.querySelectorAll("[data-kangaroo-profile-link]").forEach(function (link) {
      const url = new URL(link.href);
      url.searchParams.set("locale", profileLocale());
      link.href = url.href;
    });
    document.querySelectorAll("[data-kangaroo-question-review]").forEach(function (review) {
      const heading = review.querySelector("[data-kangaroo-review-heading]");
      if (heading) heading.textContent = copy.heading;
      review.querySelectorAll("[data-kangaroo-review-state]").forEach(function (label) {
        const state = label.dataset.kangarooReviewState;
        if (label.matches(".paper-profile-question-status")) label.textContent = copy[state];
      });
      review.querySelectorAll("a[data-kangaroo-review-number]").forEach(function (link) {
        syncKangarooReviewLink(link, copy);
      });
    });
    syncAuthoredLocale();
  }
  function refreshAuthoredCompletion(event) {
    const notebook = window.GFIELDStudyNotebook;
    if (!notebook) return;
    const groups = new Map();
    for (const link of document.querySelectorAll("a[data-authored-question-number]")) {
      const data = link.dataset;
      const paper = { program: data.authoredQuestionProgram, year: Number(data.authoredQuestionYear), form: data.authoredQuestionForm };
      const key = [paper.program, paper.year, paper.form].join(":");
      if (!groups.has(key)) groups.set(key, { paper, links: [] });
      groups.get(key).links.push(link);
    }
    for (const { paper, links } of groups.values()) {
      if (event && !notebook.isPracticeChange(paper, event)) continue;
      const progress = notebook.practiceResults(paper);
      const loader = window.GFIELDContestPracticeLoader;
      const completedNumbers = new Set(Object.keys(progress).map(key => Number(key.split(":")[0])));
      function paint() {
        const copy = authoredQuestionCopy();
        const records = notebook.practiceResults(paper);
        const source = paper.program === "amc8" ? window.GFIELDAMC8ReviewPractice : window.GFIELDAMCItemPractice;
        const bank = source?.forPaper(paper.program, paper.year, paper.form);
        for (const link of links) {
          if (!link.isConnected) continue;
          const number = Number(link.dataset.authoredQuestionNumber);
          const pair = bank?.[number];
          const complete = Boolean(pair && records[notebook.practiceKey(number, pair.practiceVersion)]);
          link.dataset.practiceComplete = String(complete);
          const label = copy.aria(link.dataset.authoredQuestionState, number);
          link.setAttribute("aria-label", complete ? label + " · " + copy.complete : label);
        }
      }
      paint();
      if (loader && !loader.ready(paper) && links.some(link => completedNumbers.has(Number(link.dataset.authoredQuestionNumber)))) {
        loader.ensure(paper).then(paint);
      }
    }
  }
  window.addEventListener("storage", refreshAuthoredCompletion);
  window.addEventListener("gfield:reviewed-practice-change", refreshAuthoredCompletion);
  document.addEventListener("DOMContentLoaded", () => refreshAuthoredCompletion(), { once: true });
  if (practiceCompletion) practiceCompletion.subscribe(function () {
    const copy = kangarooQuestionCopy();
    document.querySelectorAll("a[data-kangaroo-review-number]").forEach(function (link) {
      syncKangarooReviewLink(link, copy);
    });
  });
  function conceptResources(record, id) {
    if (record.programId !== "kangaroo") {
      const related = workbookForConcept(id);
      return { related: related, label: conceptLabel(id, related) };
    }
    const match = resolveKangarooConcept(record, id);
    return match && { match: match, related: match.related, label: conceptLabel(id, match.related, match.title) };
  }
  function paperTitle(record, attempt) {
    if (!attempt) return record.paperLabel || record.programTitle;
    if (record.programId === "kangaroo") return window.GFIELDKangarooPaperLibrary?.paperFor(record.grade, attempt.year)?.title ||
      `${attempt.year} Math Kangaroo · Grade ${attempt.form.replace("-", "–")}`;
    return library.paperTitle(record.programId, attempt.year, attempt.form) ||
      [attempt.year, titles[record.programId], attempt.form].filter(Boolean).join(" ");
  }
  function identityLabel(record) {
    const identity = range.identityFromDiagnostic(record, library, window.GFIELDKangarooPaperLibrary);
    return identity ? paperTitle(record, identity) : null;
  }
  function countEvidence(attempt, reference) {
    const { programId, year, form, points } = attempt;
    const counts = window.GFIELDAMCHistoricalScoreCounts;
    function withBand(position, total, source, partialZero, eligible = true) {
      const band = eligible && position && Number.isInteger(total)
        ? range.scorePositionBand(position.below, position.tied, position.above, total) : null;
      return { position: position, source: source, partialZero: Boolean(partialZero), positionBand: band };
    }
    if (programId === "aime") {
      const archive = window.GFIELDAimeScoreDistributionReference.archivedFrequencyFor(year, form);
      const official = reference?.scoreCounts;
      const frequencies = official || archive?.scoreCounts;
      if (frequencies) {
        const minimum = official ? 0 : archive.minimum;
        const total = frequencies.reduce((sum, count) => sum + count, 0);
        const table = { minimum, counts: frequencies, scoreStep: 1, participants: minimum ? null : total };
        const position = points < minimum ? { below: null, tied: null, above: total } : counts.positionFor(table, points);
        return withBand(position, total, official ? reference.sourceUrl : archive.sourceUrl, Boolean(minimum));
      }
    }
    const table = counts.referenceFor(programId, year, form);
    if (table) return withBand(counts.positionFor(table, points), table.participants, table.sourceUrl, false,
      table.minimum === 0 && Number.isInteger(table.participants));
    const chart = counts.chartRangeFor(programId, year, form);
    if (chart) {
      const position = counts.chartPositionFor(chart, points);
      const minimumTotal = chart.countRanges.reduce((sum, item) => sum + item[0], 0);
      const maximumTotal = chart.countRanges.reduce((sum, item) => sum + item[1], 0);
      const total = Number.isInteger(chart.participants) && minimumTotal <= chart.participants && maximumTotal >= chart.participants
        ? chart.participants : null;
      return withBand(position, total, chart.sourceUrl, false, counts.chartCoverageForPosition(chart, points));
    }
    if (programId !== "amc8") return null;
    const overall = window.GFIELDAMC8OverallCohortReference.referenceFor(year, points);
    if (!overall?.distributionParticipants) return null;
    const { belowLearner: below, scoreAtLearner: tied, distributionParticipants } = overall;
    const position = { below, tied, above: distributionParticipants - below - tied };
    const countTotal = Array.isArray(overall.scoreCounts) ? overall.scoreCounts.reduce((sum, count) => sum + count, 0) : null;
    return withBand(position, countTotal === distributionParticipants ? distributionParticipants : null, overall.sourceUrl, false);
  }
  function appendSource(row, url, label) {
    if (!url) return;
    const source = node("a", label);
    source.href = url;
    source.target = "_blank";
    source.rel = "noopener noreferrer";
    row.append(" · ", source);
  }
  function scoreComparison(attempt) {
    const host = node("div", "", "paper-profile-band");
    if (!attempt) return host;
    if (attempt.programId === "kangaroo") {
      if (attempt.edition === "us") {
        const awardCounts = window.GFIELDPaperScoreOverview.renderKangarooAwardCounts(attempt.year, attempt.grade, attempt.points, true);
        if (awardCounts) host.append(awardCounts);
      }
      return host;
    }
    const { programId, year, form, points, max } = attempt;
    const isAime = programId === "aime";
    const data = isAime ? window.GFIELDAimeScoreDistributionReference : window.GFIELDAMCScoreDistributionReference;
    const reference = isAime ? data.referenceFor(year, form) : data.referenceFor(programId, year, form);
    const scoringFormat = library?.formatFor(programId, year, form);
    const interval = range.intervalFor(points, max, reference, data.bands, scoringFormat);
    const evidence = countEvidence(attempt, reference);
    const summary = isAime && data.archivedSummaryFor(year, form);
    if (interval) {
      const bounds = interval.lower === interval.upper && interval.upperInclusive ? interval.lower + "점"
        : interval.lower + "점 이상 · " + interval.upper + (interval.upperInclusive ? "점 이하" : "점 미만");
      const row = node("p", "", "paper-profile-score-interval");
      row.append(node("strong", "공개 기준 구간"), " · ", node("span", bounds));
      if (reference.sourceUrl !== evidence?.source) appendSource(row, reference.sourceUrl, "기준점 출처");
      host.append(row);
    }
    if (evidence) {
      const { position } = evidence;
      const format = new Intl.NumberFormat("en-US");
      function count(value) {
        if (!Array.isArray(value)) return format.format(value);
        return value[0] === value[1] ? format.format(value[0]) : value.map(n => format.format(n)).join("–");
      }
      let text = "자료에서 내 점수의 인원은 확인되지 않아요.";
      if (position) {
        const sections = [];
        if (position.below !== null) sections.push("낮은 점수 " + count(position.below) + "명");
        if (position.tied !== null) sections.push("동점 " + count(position.tied) + "명");
        sections.push("높은 점수 " + count(position.above) + "명");
        text = sections.join(" · ");
      }
      const row = node("p", "", "paper-profile-count-position");
      row.append(node("span", text));
      appendSource(row, evidence.source, "인원 자료 출처");
      host.append(row);
      const positionBand = !attempt.adjusted && window.GFIELDPaperScoreOverview.renderPositionBand(evidence.positionBand, profileLocale());
      if (positionBand) host.append(positionBand);
      if (evidence.partialZero) host.append(node("p", "이 자료에서 0점 인원은 확인되지 않아요.", "paper-profile-note"));
    }
    if (summary && !evidence) {
      const parts = [Number.isFinite(summary.average) ? "평균 " + summary.average.toFixed(2) : "", "중앙값 " + summary.median].filter(Boolean);
      const row = node("p", "", "paper-profile-score-summary");
      row.append(node("strong", "보존 성적 요약"), " · ", node("span", parts.join(" · ")));
      appendSource(row, summary.sourceUrl, "성적 자료 출처");
      host.append(row);
    }
    if (!host.childElementCount) host.append(node("p", "이 회차의 분포 기준점 자료가 아직 없어요."));
    return host;
  }
  function editionLabel(edition) {
    return edition === "cyprus" ? "키프로스판" : edition === "mawhiba" ? "사우디판" : "미국판";
  }
  function paperLink(record, identity) {
    if (record.programId === "kangaroo") {
      const active = window.GFIELDKangarooPaperLibrary?.paperFor(record.grade, identity.year);
      if (!active) return null;
      if (identity.edition === "us" && active.officialKey) {
        const external = node("a", "미국판 시험지 열기", "paper-profile-practice");
        external.href = active.paperUrl;
        external.target = "_blank";
        external.rel = "noopener noreferrer";
        return external;
      }
    }
    const params = new URLSearchParams({ grade: String(record.grade), program: record.programId, year: String(identity.year) });
    if (identity.form) params.set("form", identity.form);
    const link = node("a", "이 시험지 열기", "paper-profile-practice");
    link.href = "./competition-paper-review.html?" + params.toString();
    return link;
  }
  function forecastAt(record, records) {
    const kangarooLibrary = window.GFIELDKangarooPaperLibrary;
    const attempt = range.attemptFromDiagnostic(record, library, kangarooLibrary);
    if (!attempt) return null;
    const attempts = records.filter(function (row) { return row.examDate < record.examDate || row.examDate === record.examDate && String(row.savedAt || "") <= String(record.savedAt || ""); })
      .map(function (row) { return range.attemptFromDiagnostic(row, library, kangarooLibrary); }).filter(Boolean);
    const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
    const asOf = record.examDate && record.examDate <= today ? record.examDate : today;
    return range.forecast(attempts, { programId: record.programId, grade: record.grade, max: attempt.max, scoringKey: attempt.scoringKey, adjusted: attempt.adjusted, asOf: asOf });
  }
  function forecastText(forecast) { return forecast && forecast.ready ? forecast.lower + "–" + forecast.upper + " / " + forecast.max + "점" : "서로 다른 시험지 3회가 필요해요."; }
  function practiceLink(record, conceptId, related, kangarooMatch) {
    const routes = { amc8: "amc8-topic-practice.html", amc10: "amc10-practice.html", amc12: "amc12-practice.html", aime: "aime-practice.html" };
    const attempt = range.identityFromDiagnostic(record, library, window.GFIELDKangarooPaperLibrary);
    if (related && attempt) {
      const params = new URLSearchParams({ study: "1", studyGrade: String(record.grade), conceptPath: related.path.id,
        conceptNode: related.node.id });
      const link = node("a", "교재 열기", "paper-profile-practice");
      if (record.programId === "kangaroo") {
        if (kangarooMatch) {
          params.set("sourceProgram", "kangaroo");
          params.set("sourceYear", String(kangarooMatch.identity.year));
          params.set("sourceForm", kangarooMatch.identity.form);
          params.set("sourceQuestions", String(kangarooMatch.number));
        }
        params.set("locale", profileLocale());
        link.dataset.kangarooProfileLink = "";
      } else {
        params.set("sourceProgram", record.programId);
        params.set("sourceYear", String(attempt.year));
        params.set("sourceForm", attempt.form || "");
      }
      const url = new URL(related.node.href, location.href);
      for (const [key, value] of params) url.searchParams.set(key, value);
      link.href = url.pathname + url.search + url.hash;
      link.target = "_blank";
      link.rel = "noopener";
      link.setAttribute("aria-label", "교재 열기 (새 탭)");
      return link;
    }
    if (!routes[record.programId]) return null;
    const params = new URLSearchParams({ grade: String(record.grade), sourceConcepts: conceptId });
    if (attempt) { params.set("sourceYear", String(attempt.year)); params.set("sourceForm", attempt.form); }
    const link = node("a", "복습 문제 풀기", "paper-profile-practice");
    link.href = "./" + routes[record.programId] + "?" + params.toString();
    return link;
  }
  function strengths(domains) {
    const host = node("div", "", "paper-profile-strengths");
    [["strength", "강점으로 나타난 영역", "paper-strengths"], ["review", "복습할 영역", "paper-review-areas"]].forEach(function (entry) {
      const box = node("section", "", entry[2]); box.append(node("h4", entry[1]));
      const matches = domains.filter(function (row) { return row.state === entry[0]; });
      if (!matches.length) box.append(node("p", domains.every(function (row) { return row.total < 3; }) ? "판단할 문항이 부족해요." : "해당 기준에 해당하는 영역이 없어요."));
      const list = node("ul");
      matches.forEach(function (row) { const item = node("li"); item.dataset.domain = row.id; item.append(node("strong", row.name), node("span", row.correct + "/" + row.total + " · " + row.rate + "%")); list.append(item); });
      box.append(list); host.append(box);
    });
    return host;
  }
  function conceptReview(record) {
    const host = node("div", "", "paper-profile-concepts");
    const weak = (record.concepts || []).filter(function (row) { return row.wrong + row.blank > 0; })
      .sort(function (a, b) { return b.wrong + b.blank - a.wrong - a.blank || a.id.localeCompare(b.id); })
      .map(row => ({ row, resources: conceptResources(record, row.id) }))
      .filter(entry => entry.resources);
    if (!weak.length) return host;
    host.append(node("h4", "다시 볼 개념"));
    const list = node("ul");
    const extraList = node("ul");
    weak.forEach(function ({row, resources}, index) {
      const item = node("li"); item.dataset.concept = row.id;
      item.append(node("span", resources.label), node("small", "오답 " + row.wrong + " · 미응답 " + row.blank));
      if (resources.match) item.append(kangarooBoardLink(resources.match));
      authoredConceptLinks(record, row.id).forEach(link => item.append(link));
      const link = practiceLink(record, row.id, resources.related, resources.match); if (link) item.append(link);
      (index < 5 ? list : extraList).append(item);
    });
    host.append(list);
    if (weak.length > 5) { const more = node("details"); more.append(node("summary", "다른 복습 개념 보기"), extraList); host.append(more); }
    return host;
  }
  function criteria() { return node("p", "영역별 표시 문항 3개 이상에서 정답률 80% 이상은 강점, 60% 이하는 복습 대상으로 표시해요. 미응답도 포함하며, 학년 수준을 판정하는 기준은 아니에요.", "paper-profile-note"); }
  function card(record, records) {
    const host = node("section", "", "saved-paper-learning-profile");
    const kangarooLibrary = window.GFIELDKangarooPaperLibrary;
    const attempt = range.attemptFromDiagnostic(record, library, kangarooLibrary);
    const identity = range.identityFromDiagnostic(record, library, kangarooLibrary);
    if (identity?.edition) host.append(node("span", editionLabel(identity.edition), "paper-profile-edition"));
    const adjustedKangaroo = attempt?.programId === "kangaroo" && attempt.adjusted;
    const score = node("p", attempt && !adjustedKangaroo ? "이번 점수 " + attempt.points + " / " + attempt.max : "", "paper-profile-score");
    if (adjustedKangaroo) score.append(node("span", "지필드 진단 점수"), " " + attempt.points + " / " + attempt.max);
    if (!attempt) score.textContent = identity ? record.summary.unmarked ? "답안 입력을 마쳐 주세요" : "이 회차는 정답 수로 확인해요." : "점수 비교는 원본 회차 확인 후 표시해요.";
    if (!identity) host.append(node("p", "원본 회차 미확인", "paper-profile-note"));
    host.append(score);
    if (identity) {
      const link = paperLink(record, identity);
      if (link) host.append(link);
    }
    const questionReview = record.programId === "kangaroo" ? savedKangarooQuestionReview(record) : authoredQuestionReview(record);
    if (questionReview) host.append(questionReview);
    if (attempt && !adjustedKangaroo) {
      host.append(scoreComparison(attempt));
      if (!attempt.adjusted) {
        const forecast = node("p", "이 회차까지의 예상 범위", "paper-profile-forecast-label");
        forecast.append(node("strong", forecastText(forecastAt(record, records)))); host.append(forecast);
      }
    }
    host.append(strengths(engine.domainsFor(record.domains)));
    const details = node("details"); details.append(node("summary", "개념·판단 기준 보기"), conceptReview(record), criteria()); host.append(details);
    return host;
  }
  function current(record) {
    const host = document.getElementById("current-paper-learning-profile"); if (!host) return;
    const identity = [record.programId, record.grade, record.paper?.year, record.paper?.form, record.paper?.edition].join(":");
    const conceptsOpen = host.dataset.identity === identity && host.querySelector("[data-concept-details]")?.open;
    host.dataset.identity = identity;
    host.replaceChildren(); host.append(node("h3", "이번 회차 강점·약점"), strengths(engine.domainsFor(record.domains)));
    const concepts = conceptReview(record);
    if (concepts.childElementCount) {
      const conceptDetails = node("details");
      conceptDetails.dataset.conceptDetails = "";
      conceptDetails.open = Boolean(conceptsOpen);
      conceptDetails.append(node("summary", "개념별 복습 보기"), concepts);
      host.append(conceptDetails);
    }
    const details = node("details"); details.append(node("summary", "판단 기준 보기"), criteria(), node("p", "한 문항에 여러 개념 태그가 붙을 수 있어요. 개념별 오답 수를 합쳐 전체 오답 수로 읽지는 않아요.", "paper-profile-note")); host.append(details);
    const link = node("a", "회차별 기록과 누적 진단 보기", "paper-profile-practice"); link.href = "#saved-diagnostic-history"; if (!document.getElementById("saved-diagnostic-history").hidden) host.append(link);
    else host.append(node("p", "결과를 저장하면 회차별 기록과 누적 진단에 반영해요.", "paper-profile-note"));
  }
  function accumulated(records, context) {
    const host = document.getElementById("paper-learning-accumulated"); if (!host) return;
    host.replaceChildren();
    const groups = engine.groups(records, { range: range, library: library, kangarooLibrary: window.GFIELDKangarooPaperLibrary, asOf: context.asOf });
    if (!groups.length) { host.append(node("p", "원본 회차가 확인되는 기출의 전체 채점 결과를 저장하면 누적 진단을 보여 드려요.")); return; }
    host.append(node("h3", "누적 강점·약점"), node("p", "대회와 학년별로 모았어요. 같은 시험지는 첫 완료 기록 1회만 반영하고, 일부 입력·미확인 회차·미래 날짜 기록은 제외해요.", "paper-profile-note"));
    groups.forEach(function (group) {
      const section = node("details", "", "paper-cumulative-group"); section.dataset.program = group.programId; section.dataset.grade = String(group.grade);
      if (group.programId === "kangaroo") section.dataset.edition = group.edition;
      section.open = group.grade === context.grade && group.programId === context.programId;
      const summary = node("summary", titles[group.programId] + " · Grade " + group.grade + " · 누적 " + group.count + "회");
      if (group.edition) summary.append(" · ", node("span", editionLabel(group.edition), "paper-profile-edition"));
      if (group.adjusted) summary.append(" · ", node("span", "무효 문항 제외"));
      section.append(summary);
      section.append(strengths(group.domains));
      const domainList = node("ul", "", "paper-profile-domain-list");
      group.domains.forEach(function (row) {
        const item = node("li"); item.dataset.domain = row.id; item.dataset.state = row.state;
        item.append(node("strong", row.name), node("span", row.correct + "/" + row.total + (row.rate == null ? "" : " · " + row.rate + "%")), node("span", { strength: "강점", review: "복습", developing: "학습 중", insufficient: "문항 부족" }[row.state]));
        if (row.trend) item.append(node("p", "처음 " + row.trend.count + "회 " + row.trend.earlier.correct + "/" + row.trend.earlier.total + " → 최근 " + row.trend.count + "회 " + row.trend.recent.correct + "/" + row.trend.recent.total, "paper-profile-note"));
        domainList.append(item);
      });
      section.append(domainList, criteria(), node("p", "회차마다 문항 구성이 달라 정답률 변화는 학습 기록으로 비교해요.", "paper-profile-note"));
      const recurring = node("section", "", "paper-recurring-concepts"); recurring.append(node("h4", "여러 회차에서 다시 볼 개념"));
      const list = node("ul");
      const extraList = node("ul");
      const rows = group.recurring.map(row => ({ row, resources: conceptResources(row.latestRecord, row.id) }))
        .filter(entry => entry.resources);
      rows.forEach(function ({row, resources}, index) {
        const item = node("li"); item.dataset.concept = row.id;
        item.append(node("strong", resources.label), node("span", "오답·미응답이 나온 회차 " + row.reviewPapers + "회"));
        if (resources.match) item.append(kangarooBoardLink(resources.match));
        authoredConceptLinks(row.latestRecord, row.id).forEach(link => item.append(link));
        const link = practiceLink(row.latestRecord, row.id, resources.related, resources.match); if (link) item.append(link);
        (index < 8 ? list : extraList).append(item);
      });
      recurring.append(list);
      if (rows.length > 8) { const more = node("details"); more.append(node("summary", "다른 복습 개념 보기"), extraList); recurring.append(more); }
      if (!rows.length) recurring.append(node("p", group.conceptPaperCount ? "여러 회차에서 반복된 복습 개념이 아직 없어요." : "이전 기록에는 개념별 집계가 없어요. 다음 채점부터 함께 저장해요."));
      const recovered = group.recovered.map(row => conceptResources(row.latestRecord, row.id)?.label).filter(Boolean).slice(0, 5);
      if (recovered.length) {
        const labels = node("p", "", "paper-profile-recovered");
        recovered.forEach(function (label, index) { if (index) labels.append(" · "); labels.append(node("span", label)); });
        recurring.append(node("p", "최근 맞힌 복습 개념", "paper-profile-note"), labels);
      }
      section.append(recurring);
      const reasonNames = { concept: "개념", approach: "접근 아이디어", calculation: "계산", reading: "조건 읽기", time: "시간", "blank:time": "시간 부족", "blank:skipped": "건너뜀", "blank:could-not-start": "시작 못 함" };
      const reasons = Object.keys(group.reasons).sort(function (a, b) { return group.reasons[b] - group.reasons[a]; });
      if (reasons.length) { const box = node("details"); box.append(node("summary", "직접 선택한 오답·미응답 이유")); reasons.forEach(function (id) { box.append(node("p", (reasonNames[id] || id) + " · " + group.reasons[id] + "문항")); }); section.append(box); }
      const timeline = node("details", "", "paper-profile-timeline"); timeline.append(node("summary", group.adjusted ? "회차별 점수" : "회차별 점수·구간·예상 범위"));
      const entries = node("ol");
      group.records.forEach(function (record, index) {
        const row = node("li"); row.dataset.recordId = record.id;
        const date = node("time", "응시 날짜 · " + record.examDate, "paper-profile-attempt-date"); date.dateTime = record.examDate;
        const attempt = group.attempts[index];
        const adjustedKangaroo = attempt.programId === "kangaroo" && attempt.adjusted;
        const score = node("p", adjustedKangaroo ? "" : "이번 점수 " + attempt.points + " / " + attempt.max);
        if (adjustedKangaroo) score.append(node("span", "지필드 진단 점수"), " " + attempt.points + " / " + attempt.max);
        row.append(node("strong", paperTitle(record, attempt)), date, score);
        if (!adjustedKangaroo) {
          row.append(scoreComparison(attempt));
          if (!attempt.adjusted) row.append(node("p", forecastText(forecastAt(record, records)), "paper-profile-history-forecast"));
        }
        entries.append(row);
      });
      timeline.append(entries);
      if (!group.adjusted) timeline.append(node("p", "예상 범위는 각 회차까지의 최근 성적에서 계산해요. 이후 회차 점수는 앞선 기록에 섞지 않아요.", "paper-profile-note"));
      section.append(timeline); host.append(section);
    });
  }
  window.GFIELDPaperLearningProfileUI = Object.freeze({ card: card, current: current, accumulated: accumulated, identityLabel: identityLabel, syncKangarooLocale: syncKangarooLocale, refreshAuthoredCompletion: refreshAuthoredCompletion });
})();
