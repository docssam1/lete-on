(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.GFIELDPaperScoreOverview = api;
})(typeof window !== "undefined" ? window : null, function () {
  "use strict";

  function positionFor(score, maximum, reference, bands) {
    if (!Number.isFinite(score) || !Number.isFinite(maximum) || maximum <= 0 || score < 0 || score > maximum || !reference || !Array.isArray(bands)) return null;
    const available = bands.filter(function (band) {
      return Number.isFinite(reference[band.id]) && reference[band.id] >= 0 && reference[band.id] <= maximum;
    }).map(function (band) { return { id: band.id, label: band.label, threshold: reference[band.id] }; });
    if (!available.length) return null;
    const reached = available.find(function (band) { return score >= band.threshold; }) || null;
    const next = reached ? available[available.indexOf(reached) - 1] || null : available[available.length - 1];
    return { bands: available, reached: reached, next: next, minimum: available[available.length - 1] };
  }

  function node(tag, text, className) {
    const item = document.createElement(tag);
    if (text) item.textContent = text;
    if (className) item.className = className;
    return item;
  }
  function link(text, href) {
    const item = node("a", text);
    item.href = href;
    return item;
  }
  function renderPositionBand(band, locale) {
    if (!band || !Number.isFinite(band.lower) || !Number.isFinite(band.upper) || !Number.isInteger(band.total) || band.total <= 0) return null;
    const language = locale === "en-SG" || String(locale || "").startsWith("en-") ? "en" : locale || "ko";
    const copy = {
      ko: ["표본 내 점수 위치", "내 점수보다 낮은 응시자의 비율부터 내 점수 이하인 응시자의 비율까지예요.", total => `${new Intl.NumberFormat("ko").format(total)}명 기준`],
      en: ["Position within this score table", "From the share below your score to the share at or below it.", total => `${new Intl.NumberFormat("en").format(total)} contestants`],
      "zh-Hans": ["在本成绩表中的位置", "从低于你分数的比例到不高于你分数的比例。", total => `以 ${new Intl.NumberFormat("zh-Hans").format(total)} 人为基准`]
    }[language] || ["표본 내 점수 위치", "내 점수보다 낮은 응시자의 비율부터 내 점수 이하인 응시자의 비율까지예요.", total => `${new Intl.NumberFormat("ko").format(total)}명 기준`];
    const number = new Intl.NumberFormat(language, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    const item = node("div", "", "paper-score-position-band");
    item.dataset.contentOriginal = "";
    item.dataset.bandLower = String(band.lower);
    item.dataset.bandUpper = String(band.upper);
    item.dataset.bandTotal = String(band.total);
    item.setAttribute("role", "group");
    item.setAttribute("aria-label", copy[0]);
    const result = node("p", "", "paper-score-position-result");
    result.append(node("strong", copy[0]), document.createTextNode(" · " + number.format(band.lower) + "%–" + number.format(band.upper) + "% · " + copy[2](band.total)));
    item.append(result, node("p", copy[1], "paper-score-note"));
    return item;
  }

  function syncPositionBandLocale(locale) {
    const language = locale === "en-SG" || String(locale || "").startsWith("en-") ? "en" : locale || "ko";
    document.querySelectorAll(".paper-score-position-band[data-band-total]").forEach(function (item) {
      const band = { lower: Number(item.dataset.bandLower), upper: Number(item.dataset.bandUpper), total: Number(item.dataset.bandTotal) };
      const rendered = renderPositionBand(band, language);
      if (rendered) item.replaceWith(rendered);
    });
  }

  function renderFrequencyFigure(frequency, score, maximum, locale) {
    if (!frequency || !Array.isArray(frequency.rows) || !frequency.rows.some(function (row) { return row.high > 0; })) return null;
    const language = locale === "en-SG" ? "en" : locale || "ko";
    const labels = {
      ko: { title: "점수별 응시 인원", rangeTitle: "점수별 응시 인원 범위", countAxis: "응시 인원", scoreAxis: max => `점수 / ${max}`,
        myScore: (value, max) => `내 점수 ${value} / ${max}`, marker: "내 점수", rangeLegend: "색 막대는 최소 인원, 사선 끝은 최대 인원이에요.",
        partial: "원자료에 표시된 점수만 그렸어요.", tooltip: (value, count) => `${value}점 · ${count}명`, rangeTooltip: (value, low, high) => `${value}점 · ${low}–${high}명` },
      en: { title: "Contestants by score", rangeTitle: "Contestant count ranges by score", countAxis: "Contestants", scoreAxis: max => `Score / ${max}`,
        myScore: (value, max) => `My score: ${value} / ${max}`, marker: "My score", rangeLegend: "Solid shows the minimum; the hatched top shows the maximum.",
        partial: "Only scores identified in the source are plotted.", tooltip: (value, count) => `${value} points · ${count} contestants`, rangeTooltip: (value, low, high) => `${value} points · ${low}–${high} contestants` },
      "zh-Hans": { title: "各分数的参赛人数", rangeTitle: "各分数的参赛人数范围", countAxis: "参赛人数", scoreAxis: max => `分数 / ${max}`,
        myScore: (value, max) => `我的分数 ${value} / ${max}`, marker: "我的分数", rangeLegend: "实色表示最少人数，斜线顶端表示最多人数。",
        partial: "仅绘制原始资料中标明的分数。", tooltip: (value, count) => `${value} 分 · ${count} 人`, rangeTooltip: (value, low, high) => `${value} 分 · ${low}–${high} 人` }
    };
    const copy = labels[language] || labels.ko;
    const number = new Intl.NumberFormat(language);
    const observations = frequency.rows.filter(function (row) {
      return Number.isFinite(row.score) && Number.isFinite(row.low) && Number.isFinite(row.high) && row.low >= 0 && row.high >= row.low;
    });
    if (!observations.some(function (row) { return row.high > 0; })) return null;
    const step = Number.isFinite(frequency.step) && frequency.step > 0 ? frequency.step : 1;
    const firstScore = Math.min(...observations.map(function (row) { return row.score; }));
    const lastScore = Math.max(...observations.map(function (row) { return row.score; }));
    const domainStart = Math.min(0, firstScore - step / 2);
    const domainEnd = Math.max(Number.isFinite(maximum) ? maximum : 0, lastScore) + step / 2;
    const domainSpan = Math.max(step, domainEnd - domainStart);
    const highCount = Math.max(...observations.map(function (row) { return row.high; }));
    const position = value => Math.max(0, Math.min(100, (value - domainStart) / domainSpan * 100));
    const figure = node("figure", "", "paper-frequency-figure");
    figure.dataset.contentOriginal = "";
    const title = node("h4", frequency.estimated ? copy.rangeTitle : copy.title, "paper-frequency-title");
    title.id = "paper-frequency-title";
    figure.setAttribute("aria-labelledby", title.id);
    const graph = node("div", "", "paper-frequency-graph");
    graph.setAttribute("aria-hidden", "true");
    const yAxis = node("div", "", "paper-frequency-y-axis");
    yAxis.append(node("span", copy.countAxis, "paper-frequency-y-title"),
      node("span", number.format(highCount), "paper-frequency-y-maximum"), node("span", "0", "paper-frequency-y-zero"));
    const plot = node("div", "", "paper-frequency-plot");
    observations.forEach(function (row) {
      const bar = node("span", "", "paper-frequency-bar");
      bar.dataset.score = String(row.score);
      bar.dataset.low = String(row.low);
      bar.dataset.high = String(row.high);
      bar.style.left = position(row.score) + "%";
      bar.style.width = (step * 0.84 / domainSpan * 100) + "%";
      bar.style.height = row.high ? row.high / highCount * 100 + "%" : "1px";
      if (row.high === 0) bar.classList.add("is-zero");
      const low = number.format(row.low);
      const high = number.format(row.high);
      bar.title = row.low === row.high ? copy.tooltip(number.format(row.score), low) : copy.rangeTooltip(number.format(row.score), low, high);
      if (row.high > row.low) {
        const hatched = node("span", "", "paper-frequency-bar-range");
        hatched.style.height = (row.high - row.low) / row.high * 100 + "%";
        bar.append(hatched);
      }
      if (row.low > 0) {
        const solid = node("span", "", "paper-frequency-bar-solid");
        solid.style.height = row.low / row.high * 100 + "%";
        bar.append(solid);
      }
      plot.append(bar);
    });
    if (Number.isFinite(score)) {
      const marker = node("span", "", "paper-frequency-user-marker");
      marker.dataset.score = String(score);
      marker.style.left = position(score) + "%";
      plot.append(marker);
    }
    graph.append(yAxis, plot);
    const xAxis = node("div", "", "paper-frequency-x-axis");
    const xTitle = node("span", copy.scoreAxis(number.format(maximum)), "paper-frequency-x-title");
    const ticks = node("div", "", "paper-frequency-x-ticks");
    const middleTick = Math.max(step, Math.min(maximum - step, Math.round(maximum / (2 * step)) * step));
    [0, middleTick, maximum].forEach(function (value, index) {
      const tick = node("span", number.format(value), "paper-frequency-x-tick");
      tick.style.left = position(value) + "%";

      ticks.append(tick);
    });
    xAxis.append(xTitle, ticks);
    const legend = node("div", "", "paper-frequency-legend");
    const markerKey = node("span", copy.marker, "paper-frequency-legend-item");
    markerKey.prepend(node("span", "", "paper-frequency-legend-marker"));
    legend.append(markerKey);
    if (frequency.estimated) {
      const rangeKey = node("span", copy.rangeLegend, "paper-frequency-legend-item");
      rangeKey.prepend(node("span", "", "paper-frequency-legend-hatch"));
      legend.append(rangeKey);
    }
    const caption = node("figcaption", copy.myScore(number.format(score), number.format(maximum)), "paper-frequency-caption");
    if (frequency.partial) caption.append(" · ", copy.partial);
    figure.append(title, graph, xAxis, legend, caption);
    return figure;
  }

  function renderKangarooAwardCounts(year, grade, score, showSource) {
    if (![year, grade, score].every(Number.isInteger)) return null;
    const reference = window.GFIELDKangarooRankReference;
    if (!reference || typeof reference.awardListFor !== "function") return null;
    const maximumScore = grade <= 4 ? 96 : 120;
    if (score < 0 || score > maximumScore) return null;
    const awardList = reference.awardListFor(year, grade);
    if (!awardList) return null;

    const host = node("div", "", "kangaroo-award-counts");
    host.append(node("p", `공개 명단 ${awardList.listed}명 · 최저 ${awardList.minimumScore}점`));

    if (score >= awardList.minimumScore) {
      const tied = awardList.rows.find((row) => row.score === score);
      const tiedCount = tied ? tied.count : 0;
      const higherCount = awardList.rows.reduce((total, row) => total + (row.score > score ? row.count : 0), 0);
      host.append(node("p", `이 점수와 같은 수상자 ${tiedCount}명 · 더 높은 점수 ${higherCount}명`));
    }

    const details = node("details", "", "paper-score-intervals");
    details.append(node("summary", "전국 수상자 명단 속 점수 분포"));
    const table = document.createElement("table");
    const caption = document.createElement("caption");
    caption.textContent = "2026 Math Kangaroo · Grade " + grade;
    table.append(caption);
    const thead = document.createElement("thead");
    const headerRow = document.createElement("tr");
    ["수상자 순위", "점수", "공개 인원"].forEach((label) => {
      const th = document.createElement("th");
      th.scope = "col";
      th.textContent = label;
      headerRow.append(th);
    });
    thead.append(headerRow);
    table.append(thead);
    const tbody = document.createElement("tbody");
    awardList.rows.forEach((row) => {
      const tr = node("tr", "", row.score === score ? "is-current" : "");
      const rank = node("th", String(row.rank));
      rank.scope = "row";
      tr.append(rank, node("td", String(row.score)), node("td", String(row.count)));
      tbody.append(tr);
    });
    table.append(tbody);
    details.append(table);

    if (showSource) {
      const source = link("전국 수상자 명단 열기", awardList.sourceUrl);
      source.target = "_blank";
      source.rel = "noopener noreferrer";
      details.append(source);
    }
    host.append(details);
    return host;
  }

  function render(context) {
    const host = document.getElementById("paper-score-overview");
    if (!host) return;
    host.replaceChildren();
    const result = context.result;
    const complete = result.complete && result.scoreEstimate;
    const score = complete ? result.scoreEstimate.points : null;
    const maximum = complete ? result.scoreEstimate.max : null;
    const position = complete ? positionFor(score, maximum, context.reference, context.bands || []) : null;
    const ranges = window.GFIELDPaperScoreRange;
    const interval = complete && ranges ? ranges.intervalFor(score, maximum, context.reference, context.bands || [], context.scoringFormat) : null;

    function sourceText(item) {
      return window.GFIELDContentI18n && window.GFIELDContentI18n.sourceText
        ? window.GFIELDContentI18n.sourceText(item) : item.textContent;
    }
    function card(label, value, note, id) {
      const item = node("div", "", "paper-score-fact");
      item.append(node("dt", label));
      const number = node("dd", value);
      if (id) number.id = id;
      item.append(number);
      if (note) item.append(node("p", note));
      return item;
    }
    function intervalText(range) {
      if (range.lower === range.upper && range.upperInclusive) return range.lower + "점";
      return range.lower + "점 이상 · " + range.upper + (range.upperInclusive ? "점 이하" : "점 미만");
    }
    function paperIdentity(year, form) {
      if (context.programId === "kangaroo") return window.GFIELDKangarooPaperLibrary?.paperFor(context.grade, year)?.title || `${year} Math Kangaroo`;
      return window.GFIELDAMCOriginalPaperLibrary?.paperTitle(context.programId, year, form) ||
        [year, context.title, form].filter(Boolean).join(" ");
    }
    const isAime = context.programId === "aime";
    const isKangaroo = context.programId === "kangaroo";
    const title = node("h3", isKangaroo ? "회차별 점수" : isAime ? "점수와 응시자 비교" : "점수 분포와 등급 구간");
    title.id = "paper-score-overview-title";
    const identity = paperIdentity(context.year, context.form);
    host.append(title, node("p", "원본 시험지 · " + identity, "paper-score-paper"), node("p", "응시 날짜 · " + (context.examDate || "날짜 미입력"), "paper-score-attempt-date"));

    const adjustedKangaroo = isKangaroo && result.voidedCount > 0;
    const facts = node("dl", "", "paper-score-facts");
    facts.append(card(
      adjustedKangaroo ? "지필드 진단 점수" : "이번 시험 점수",
      complete ? score + " / " + maximum : result.complete ? "정답 " + result.counts.correct + " / " + result.itemCount : "답안 입력을 마쳐 주세요",
      complete ? adjustedKangaroo ? "무효 문항을 제외한 점수" : "선택한 원본 시험지의 채점 결과" : result.complete ? "확인된 정답 수를 보여 드려요. 이 시험지의 배점은 원본 안내를 확인해 주세요." : "모든 문항의 정답·오답·미응답을 표시하면 점수를 확인할 수 있어요.",
      "paper-score-current"
    ));

    const overall = document.getElementById("amc8-overall-cohort-reference");
    const hasOverall = overall && !overall.hidden;
    const scoreCounts = document.getElementById(isAime ? "aime-score-counts" : "amc-historical-score-counts");
    const amcSummary = !isAime && document.getElementById("amc-cohort-reference");
    const hasScoreCounts = scoreCounts && !scoreCounts.hidden;
    const aimeSummary = isAime && document.getElementById("aime-archived-summary");
    const hasAimeSummary = aimeSummary && !aimeSummary.hidden;
    let bandText = "이 회차의 전체 응시자 기준점 자료가 아직 없어요.";
    if (hasOverall) bandText = sourceText(document.getElementById("amc8-overall-cohort-result"));
    if (hasAimeSummary) bandText = document.getElementById("aime-archived-summary-cohort-stats").textContent;
    const showCountSummary = hasScoreCounts && !position && (isAime || !hasOverall);
    if (showCountSummary) {
      const id = isAime ? "aime-score-counts-position" : "amc-historical-counts-position";
      bandText = document.getElementById(id).textContent;
    }
    if (!result.complete) bandText = "답안 입력 후 비교";
    if (position) bandText = position.reached ? position.reached.label + "점 이상" : position.minimum.label + "점 미만";
    let bandLabel = "분포 기준 구간";
    let bandNote = position ? "같은 연도·시험형의 전체 응시자 기준점" : "";
    if (!position && hasOverall) bandLabel = "전체 응시자 비교";
    if (!position && (isAime || showCountSummary)) bandLabel = "같은 회차 비교";
    if (!position && hasAimeSummary) bandNote = document.getElementById("aime-archived-summary-scope").textContent;
    if (showCountSummary) {
      const id = isAime ? "aime-score-counts-method" : "amc-historical-counts-scope";
      bandNote = document.getElementById(id).textContent;
    }
    const bandCard = card(bandLabel, bandText, bandNote, "paper-score-band");
    if (!position && (hasAimeSummary || showCountSummary)) {
      bandCard.querySelector("dd").setAttribute("data-content-original", "");
      bandCard.querySelector("p").setAttribute("data-content-original", "");
    }
    if (interval) {
      const bounds = node("p", intervalText(interval), "paper-score-bounds");
      bounds.id = "paper-score-bounds";
      bandCard.append(bounds);
    }
    if (context.reference && context.sourceUrl) {
      const source = link("분포 자료 출처", context.sourceUrl);
      source.target = "_blank";
      source.rel = "noopener noreferrer";
      bandCard.append(source);
    }
    if (hasOverall && !position) bandCard.append(link("전체 응시자 자료 자세히 보기", "#amc8-overall-cohort-reference"));
    if (hasScoreCounts) {
      const countsLink = link("점수별 인원 보기", "#" + scoreCounts.id);
      countsLink.addEventListener("click", function () { scoreCounts.open = true; });
      bandCard.append(countsLink);
    }
    if (hasAimeSummary) bandCard.append(link("성적 자료 보기", "#aime-archived-summary"));
    if (amcSummary && !amcSummary.hidden && !hasScoreCounts && !hasOverall) {
      bandCard.append(link("성적 자료 보기", "#amc-cohort-reference"));
    }
    if (!isKangaroo) facts.append(bandCard);

    const cutoffSection = document.getElementById("amc-aime-cutoff-reference");
    if (cutoffSection && !cutoffSection.hidden) {
      const row = cutoffSection.querySelector(".aime-cohort-band");
      if (row) {
        const cutoffCard = card(sourceText(row.querySelector("strong")), sourceText(row.querySelector("span")), sourceText(row.querySelector("small")), "paper-score-cutoff");
        cutoffCard.append(link("AIME 기준 자세히 보기", "#amc-aime-cutoff-reference"));
        facts.append(cutoffCard);
      }
    }
    host.append(facts);
    const learningProfile = node("section", "", "paper-learning-profile");
    learningProfile.id = "current-paper-learning-profile";
    learningProfile.setAttribute("aria-label", "이번 회차 강점·약점");
    host.append(learningProfile);

    if (position) {
      const chart = node("section", "", "paper-score-chart");
      const chartTitle = node("h4", "점수 분포 기준과 내 점수");
      chartTitle.id = "paper-score-chart-title";
      chart.setAttribute("aria-labelledby", chartTitle.id);
      chart.append(chartTitle, node("p", "보라색 막대는 공개 기준점, 세로선은 내 점수예요.", "paper-score-legend"));
      const rows = node("ol", "", "paper-score-rows");
      position.bands.forEach(function (band) {
        const reached = score >= band.threshold;
        const row = node("li", "", "paper-score-row");
        row.dataset.band = band.id;
        row.dataset.threshold = String(band.threshold);
        if (position.reached && band.id === position.reached.id) row.classList.add("is-current");
        const name = node("span", band.label);
        const bar = node("span", "", "paper-score-rail");
        bar.setAttribute("aria-hidden", "true");
        const fill = node("span", "", "paper-score-threshold");
        fill.style.width = (band.threshold / maximum * 100) + "%";
        const marker = node("span", "", "paper-score-marker");
        marker.style.left = (score / maximum * 100) + "%";
        bar.append(fill, marker);
        row.append(name, bar, node("span", band.threshold + " / " + maximum, "paper-score-threshold-value"), node("span", reached ? "기준점 이상" : "기준점 미만", "paper-score-reached"));
        rows.append(row);
      });
      chart.append(rows);
      host.append(chart);
      host.append(node("p", "동점자가 있을 수 있어 기준점 도달 여부와 정확한 개인 백분위는 다를 수 있어요.", "paper-score-note"));
      if (interval) {
        const details = node("details", "", "paper-score-intervals");
        details.append(node("summary", "모든 점수 구간 보기"));
        const table = node("table");
        const caption = node("caption", "공개 기준점 사이의 점수 범위");
        const head = node("thead");
        const headRow = node("tr");
        ["비교 기준", "하한 · 포함", "상한"].forEach(function (label) { const cell = node("th", label); cell.scope = "col"; headRow.append(cell); });
        head.append(headRow);
        const body = node("tbody");
        ranges.intervalsFor(maximum, context.reference, context.bands || [], context.scoringFormat).forEach(function (range) {
          const row = node("tr");
          row.dataset.range = range.id;
          if (range.id === interval.id) row.className = "is-current";
          const heading = node("th", range.labels.length ? range.labels.join(" · ") : "가장 낮은 공개 기준점 미만");
          heading.scope = "row";
          row.append(heading, node("td", range.lower + "점"), node("td", range.upper + (range.upperInclusive ? "점 이하" : "점 미만")));
          body.append(row);
        });
        table.append(caption, head, body); details.append(table);
        details.append(node("p", "공개되지 않은 중간 기준점은 나누지 않아요. 같은 점수에 겹치는 기준은 한 구간으로 보여 드려요.", "paper-score-note"));
        host.append(details);
      }
    }

    if (complete && ["amc8", "amc10", "amc12", "aime"].includes(context.programId)) {
      const frequencyFigure = renderFrequencyFigure(context.frequency, score, maximum, context.locale);
      if (frequencyFigure) host.append(frequencyFigure);
      const positionBand = !context.adjustedScore && renderPositionBand(context.frequency?.positionBand, context.locale);
      if (positionBand) host.append(positionBand);
    }

    if (!isAime) renderGradeComparison();

    function renderGradeComparison() {
      const comparison = node("div", "", "paper-score-grade");
      comparison.append(node("h4", "동학년 비교"));
      if (context.kangarooRank) {
        comparison.append(context.kangarooRank);
        const awardCounts = renderKangarooAwardCounts(context.year, context.grade, score, false);
        if (awardCounts) comparison.append(awardCounts);
        host.append(comparison);
        return;
      }
      const gradeSections = [
        ["amc8-global-grade-score-reference", "amc8-global-grade-score-title", "amc8-global-grade-score-value", "amc8-global-grade-score-summary"],
        ["amc-grade-percentile-reference", "amc-grade-percentile-title", "amc-grade-percentile-position", "amc-grade-percentile-summary"],
        ["amc-grade-reference", null, "amc-grade-reference-delta", "amc-grade-reference-summary"],
        ["amc8-korea-percentile-reference", null, "amc8-korea-percentile-value", "amc8-korea-percentile-summary"],
        ["amc8-korea-grade-mean-reference", null, "amc8-korea-grade-mean-result", "amc8-korea-grade-mean-summary"]
      ];
      let count = 0;
      gradeSections.forEach(function (entry) {
        const section = document.getElementById(entry[0]);
        if (!section || section.hidden) return;
        const heading = entry[1] ? document.getElementById(entry[1]) : section.querySelector("h3");
        const value = document.getElementById(entry[2]);
        if (!heading || !value || !value.textContent.trim()) return;
        const row = node("div", "", "paper-score-grade-row");
        row.append(link(sourceText(heading), "#" + entry[0]), node("p", sourceText(value)));
        const population = document.getElementById(entry[3]);
        if (population) row.append(node("small", sourceText(population), "paper-score-grade-context"));
        comparison.append(row);
        count += 1;
      });
      if (!count) comparison.append(node("p", result.complete ? "이 회차·학년의 비교 자료가 아직 없어요." : "답안 입력을 마치면 확인된 학년별 자료를 함께 보여 드려요."));
      host.append(comparison);
    }

    if (["amc8", "amc10", "amc12", "aime", "kangaroo"].includes(context.programId) && !adjustedKangaroo && !context.adjustedScore && (context.result.scoreEstimate || context.forecast && context.forecast.max)) {
      const forecast = context.forecast || { ready: false, count: 0, entries: [] };
      const section = node("section", "", "paper-score-forecast");
      section.id = "paper-score-forecast";
      const heading = node("h4", "여러 회차 기반 예상점수");
      heading.id = "paper-score-forecast-title";
      section.setAttribute("aria-labelledby", heading.id);
      section.append(heading);
      const value = node("p", forecast.ready ? forecast.lower + "–" + forecast.upper + " / " + forecast.max + "점" : "서로 다른 시험지 3회가 필요해요.", "paper-score-forecast-value");
      value.id = "paper-score-forecast-value";
      section.append(value, node("p", "최근 180일 · 같은 대회·학년·배점 · 서로 다른 시험지 최대 8회", "paper-score-note"));
      if (forecast.ready) {
        section.append(node("p", "최근 점수의 최저–최고 범위예요. 시험지 난도는 보정하지 않아 다음 점수는 이 범위를 벗어날 수 있어요.", "paper-score-note"));
      } else {
        section.append(node("p", "응시 날짜를 입력하고 기출 채점 결과를 저장해 주세요. 미완성 답안과 시험지를 확인할 수 없는 기록은 제외해요.", "paper-score-note"));
      }
      section.append(node("p", "같은 시험지를 다시 풀면 가장 이른 응시 날짜의 기록 1회만 사용해요.", "paper-score-note"));
      const details = node("details");
      details.append(node("summary", "계산에 사용한 기록 " + forecast.count + "회"));
      const list = node("ol");
      forecast.entries.forEach(function (entry) {
        list.append(node("li", [entry.examDate, paperIdentity(entry.year, entry.form), entry.points + " / " + entry.max].join(" · ")));
      });
      details.append(list); section.append(details); host.append(section);
    }

    const actions = node("nav", "", "paper-score-actions");
    actions.setAttribute("aria-label", "진단 결과에서 이어가기");
    actions.append(link("오답과 해설 보기", "#report-review-items"));
    const followUp = document.getElementById("report-follow-up");
    const followUpLink = document.getElementById("report-follow-up-link");
    if (followUp && !followUp.hidden && followUpLink.getAttribute("href")) actions.append(link("다음 연습 시작", followUpLink.getAttribute("href")));
    host.append(actions);
  }
  return Object.freeze({ positionFor: positionFor, renderPositionBand: renderPositionBand, syncPositionBandLocale: syncPositionBandLocale, render: render, renderKangarooAwardCounts: renderKangarooAwardCounts });
});
