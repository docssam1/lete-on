(function () {
  "use strict";

  // Korean official archive and linked editions checked 2026-12-20. URLs only.
  const archive = "https://www.kmo.or.kr/kmo/sub07.html";
  const copyright = "https://www.kmo.or.kr/board/list.html?code=kmo_notice01&num=26255";
  const announcement = "https://www.kmo.or.kr/board/list.html?code=kmo_notice01&num=26236";
  const kms = "https://www.kms.or.kr";
  const file = (name) => kms + "/file/fileboard/" + name;
  const download = (name, storedName) => kms + "/inc/attach_download.php?" +
    new URLSearchParams({ f_name: name, r_name: storedName });
  const earlier = (name) => "https://www.kmo.or.kr/file/sub07/" + name;
  const byRange = (count, first, last, low) => Array.from({ length: count }, (_, index) =>
    index < first ? low : index >= count - last ? low + 2 : low + 1);
  const short20 = byRange(20, 4, 4, 4);
  const short25 = byRange(25, 7, 7, 3);
  const written8 = Array(8).fill(7);
  const sum = (values) => values.reduce((total, value) => total + value, 0);

  function short(year, periods, count, weights, forms) {
    return { year, round: 1, periods, count, weights, max: 100, forms };
  }
  function written(year, periods, weights, paperUrl, topics) {
    return { year, round: 2, periods, count: weights.length, weights,
      max: sum(weights), forms: [{ id: "written", paperUrl, topics }] };
  }

  const exams = [
    short(2026, [150], 20, short20, [
      { id: "ga", paperUrl: file("3068357271_f523d98d_kmo_2026_ECA491EB93B1A.pdf"), includesKey: true, digits: 3,
        topics: ["algebra", "geometry", "number", "number", "algebra", "number", "counting", "geometry", "counting", "number",
          "algebra", "geometry", "algebra", "number", "geometry", "counting", "counting", "number", "geometry", "counting"] }
    ]),
    { year: 2026, round: 2, periods: [180, 180], noticeUrl: announcement, forms: [] },
    short(2025, [150], 20, short20, [
      { id: "ga", paperUrl: file("3068357271_b609b6c1_2025_KMO1ECB0A8EC8B9CED9798_ECA491EB93B1EBB680.pdf"), includesKey: true, digits: 3 }
    ]),
    written(2025, [180, 180], written8, file("3068357271_2541555b_2025kmo2-m.pdf"),
      ["geometry", "number", "algebra", "counting", "algebra", "counting", "number", "geometry"]),
    short(2024, [150], 20, short20, [
      { id: "na", paperUrl: download("kmo_2024_중등B.pdf", "3068357271_30730795_kmo_2024_ECA491EB93B1B.pdf"), includesKey: true, digits: 3 }
    ]),
    written(2024, [180, 180], written8, download("2024kmo2-m.pdf", "3068357271_e6f112d6_2024kmo2-m.pdf")),
    short(2023, [150], 20, short20, [
      { id: "ga", paperUrl: download("kmo_2023_m가_exam.pdf", "3068357271_26f5aaa7_kmo_2023_mEAB080_exam.pdf"), includesKey: true, digits: 3 }
    ]),
    written(2023, [180, 180], written8, download("2023kmo2-m.pdf", "3068357271_226cd22b_2023kmo2-m.pdf")),
    short(2022, [75, 75], 20, null, [
      { id: "standard", paperUrl: download("1kmo_2022_exam_m with sols.pdf", "3068357271_47edf207_1kmo_2022_exam_m with sols.pdf"), includesKey: true }
    ]),
    written(2022, [180, 180], written8, kms + "/file/2022kmo2_m.pdf"),
    short(2021, [75, 75], 20, null, [
      { id: "standard", paperUrl: earlier("1kmo_2021_mid_with_sol.pdf"), includesKey: true }
    ]),
    written(2021, [120], Array(6).fill(7), download("2021kmo2_m.pdf", "3537553923_8c0fc917_2021kmo2_m.pdf")),
    short(2020, [180], 25, short25, [
      { id: "standard", paperUrl: earlier("1kmo_2020_mid_with_sol.pdf"), includesKey: true }
    ]),
    written(2020, [240], Array(6).fill(7), earlier("2020kmo2_m.pdf"),
      ["number", "geometry", "counting", "geometry", "algebra", "counting"]),
    short(2019, [240], 20, short20, ["ga", "na"].map((id) => ({
      id, paperUrl: kms + "/kms/kmo/year_exam/2019_KMO1_Mid_ga_na%20sdfasd.pdf",
      keyUrl: kms + "/kms/kmo/year_exam/2019kmo1_m_sol%20sdf.pdf", digits: 3
    }))),
    written(2019, [180, 180], written8, kms + "/kms/kmo/year_exam/2019kmo_adg_m.pdf")
  ];

  function integer(value) {
    const normalized = String(value ?? "").trim().replace(/[０-９]/g,
      (digit) => String(digit.charCodeAt(0) - 0xff10));
    return /^\d{1,9}$/.test(normalized) ? Number(normalized) : null;
  }

  function summarize(exam, form, rows) {
    const shortAnswer = exam.round === 1;
    const points = exam.weights || rows.map((row) => integer(row.weight));
    const hasWeights = points.every((point) => [4, 5, 6].includes(point)) && sum(points) === exam.max;
    const items = rows.map((row, index) => {
      const topic = form.topics?.[index] || row.topic || "";
      if (!shortAnswer) {
        const awarded = integer(row.earned);
        return { number: index + 1, topic, max: points[index],
          earned: awarded !== null && awarded <= points[index] ? awarded : null };
      }
      const max = points[index];
      const answer = integer(row.answer);
      const key = integer(row.key);
      const valid = form.digits !== 3 || (answer < 1000 && key < 1000);
      const blank = !String(row.answer ?? "").trim();
      const state = key === null || !valid || (!blank && answer === null) ? "ungraded"
        : blank ? "blank" : answer === key ? "correct" : "incorrect";
      return { number: index + 1, topic, max, state,
        earned: state === "ungraded" || !hasWeights && !exam.weights ? null : state === "correct" ? max : 0 };
    });
    return reportFor(items, !exam.weights && !hasWeights);
  }

  function reportFor(items, missingWeights) {
    const complete = items.every((item) => item.earned !== null);
    const rated = items.filter((item) => item.earned !== null);
    const compared = items.filter((item) => ["correct", "incorrect", "blank"].includes(item.state));
    return { items, complete, rated, compared, total: sum(rated.map((item) => item.earned)),
      ratedMax: sum(rated.map((item) => item.max)), missingWeights };
  }

  function attemptKey(round, year, form) {
    return ["gfield.kmo.v1", round, year, form].join(":");
  }

  const api = { archive, copyright, exams, summarize, reportFor, integer, attemptKey };
  if (typeof module === "object" && module.exports) module.exports = api;
  else window.GFIELDKMO = api;
}());
