const test = require("node:test");
const assert = require("node:assert/strict");

delete global.HIGHSELECT_PUBLIC_PROFILES;
require("../data/public-exam-profiles.js");
const data = global.HIGHSELECT_PUBLIC_PROFILES;

test("advertising profiles cover all six isolated program codes", () => {
  assert.deepEqual(data.profiles.map(profile => profile.code), ["SH", "DP", "WM", "ED", "DG", "SM"]);
  assert.equal(new Set(data.profiles.map(profile => profile.publicName)).size, 6);
});

test("every advertising fact exposes its evidence state and source ids", () => {
  const states = new Set(["verified", "observed", "confirmed", "needs-review"]);
  data.profiles.forEach(profile => {
    assert.ok(profile.summary);
    assert.ok(profile.style);
    assert.ok(profile.caveat);
    assert.ok(profile.cutline);
    assert.ok(states.has(profile.cutline.state));
    assert.ok(profile.cutline.display);
    assert.ok(profile.cutline.context);
    assert.ok(Array.isArray(profile.cutline.sourceIds));
    profile.cutline.sourceIds.forEach(id => assert.ok(data.sources[id], `missing cutoff source ${id}`));
    if (profile.cutline.state === "verified") {
      assert.ok(profile.cutline.branch, `${profile.code} verified cutoff needs a branch`);
      assert.ok(profile.cutline.course, `${profile.code} verified cutoff needs a course`);
      assert.ok(profile.cutline.round, `${profile.code} verified cutoff needs a round`);
      assert.ok(profile.cutline.sourceIds.length, `${profile.code} verified cutoff needs a public source`);
    }
    assert.ok(profile.facts.length >= 3);
    profile.facts.forEach(fact => {
      assert.ok(fact.label);
      assert.ok(fact.value);
      assert.ok(states.has(fact.state));
      assert.ok(Array.isArray(fact.sourceIds));
      fact.sourceIds.forEach(id => assert.ok(data.sources[id], `missing source ${id}`));
      if (fact.state === "verified") assert.ok(fact.sourceIds.length, `${profile.code} verified fact needs a public source`);
      if (fact.state === "confirmed") assert.equal(fact.sourceIds.length, 0, `${profile.code} product confirmation must not cite an external source`);
    });
  });
});

test("cutoffs are scoped records and never a global academy number", () => {
  assert.equal(Object.prototype.hasOwnProperty.call(data, "cutline"), false);
  data.profiles.forEach(profile => {
    if (profile.cutline.state === "verified") {
      assert.equal(typeof profile.cutline.branch, "string");
      assert.equal(typeof profile.cutline.course, "string");
      assert.equal(typeof profile.cutline.round, "string");
    } else {
      assert.match(profile.cutline.display, /확인 필요|발표 대기|성적순 선발/);
    }
  });
});

test("the academy overview renders every course-round cutoff instead of one academy-wide value", () => {
  const fs = require("node:fs");
  const promo = fs.readFileSync(require.resolve("../promo/index.html"), "utf8");
  const wm = data.profiles.find(profile => profile.code === "WM");
  const visibleRounds = wm.roundProfiles.filter(round => ["verified", "superseded"].includes(round.state));
  assert.equal(visibleRounds.length, 9);
  assert.match(promo, /profile\.roundProfiles\|\|\[\]/);
  assert.match(promo, /round\.round/);
  assert.match(promo, /round\.course/);
  assert.match(promo, /round\.minimum/);
  assert.match(promo, /이전 공지 기준/);
  assert.match(promo, /공개 회차 커트라인/);
  assert.equal(visibleRounds.some(round => round.id === "WM-CM1-BASIC-ENTRY-2026-12"), true);
  assert.equal(visibleRounds.some(round => round.id === "WM-M22-BASIC-TRANSFER-2026-09"), true);
});

test("WM advertising uses the current middle2-1 cutoff and preserves round changes", () => {
  const wm = data.profiles.find(profile => profile.code === "WM");
  const middleFact = wm.facts.find(fact => fact.label === "중2-1 기본반 현행 구조");
  assert.equal(middleFact.value, "중1 대수 25 + 중1 기하 25 · 각 70분 · 통계 제외");
  assert.deepEqual(middleFact.sourceIds, ["WM-M21-JAN-2027-OFFICIAL"]);
  assert.equal(wm.cutline.course, "중2-1 기본반 신입");
  assert.equal(wm.cutline.round, "2027-01");
  assert.equal(wm.cutline.display.startsWith("35 / 50문항"), true);
  assert.deepEqual(wm.roundProfiles.map(round => [round.id, round.questionCount, round.minimum]), [
    ["WM-M21-BASIC-ENTRY-2027-01", 50, 35],
    ["WM-M21-BASIC-ENTRY-2026-10", 50, 35],
    ["WM-CM1-BASIC-ENTRY-2026-12", 50, 35],
    ["WM-CM1-BASIC-ENTRY-2025-09", 50, 35],
    ["WM-M21-BASIC-ENTRY-2026-07", 40, 28],
    ["WM-M22-BASIC-TRANSFER-2026-05", 45, 32],
    ["WM-M22-BASIC-TRANSFER-2026-09", 50, 35],
    ["WM-M31-BASIC-TRANSFER-2026-07", 50, 35],
    ["WM-M32-BASIC-TRANSFER-2026-06", 50, 35]
  ]);
  assert.equal(wm.roundProfiles.at(-1).state, "superseded");
  assert.equal(wm.roundProfiles.find(round => round.id === "WM-M21-BASIC-ENTRY-2026-07").state, "superseded");
  assert.equal(wm.caveat.includes("중등 심화듀얼과 고등 실력공수 듀얼을 섞지 않고"), true);
});

test("SH historical textbook evidence remains superseded by the current course model", () => {
  const sh = data.profiles.find(profile => profile.code === "SH");
  assert.equal(sh.facts.find(fact => fact.label === "현재 과정").value, "기본정석 Light · 기본정석 Plus · 실력정석");
  assert.equal(sh.facts.find(fact => fact.label === "개편 전 퀵테스트 후기").state, "observed");
  assert.match(sh.caveat, /2026년 교재 개편 전 자료/);
});

test("private scorecards enrich observed formats without replacing scoped public cutoffs", () => {
  const dp = data.profiles.find(profile => profile.code === "DP");
  const wm = data.profiles.find(profile => profile.code === "WM");
  assert.equal(dp.facts.find(fact => fact.label === "예비중1 성적표 사례").value, "공통수학1 기본 · 30문항 · 60점 컷");
  assert.equal(dp.cutline.state, "needs-review");
  assert.match(dp.cutline.display, /2026년 12월.*발표 대기/);
  assert.match(dp.cutline.context, /커트라인 추후 발표/);
  assert.equal(wm.facts.find(fact => fact.label === "공수1 결과분석 사례").value, "중등대수 30 + 중등 기하·종합 30 · 문항별 유형표");
  assert.equal(wm.cutline.course, "중2-1 기본반 신입");
  assert.equal(wm.cutline.round, "2027-01");
});

test("ED testimonial assessment is not promoted to an admission cutoff", () => {
  const ed = data.profiles.find(profile => profile.code === "ED");
  const reviewRule = ed.facts.find(fact => fact.label === "재원 총괄평가 후기 기준");
  assert.equal(reviewRule.value, "총 42점 이상 + 최소 2회 14점 이상");
  assert.equal(reviewRule.state, "observed");
  assert.deepEqual(reviewRule.sourceIds, ["ED-HIGH-REVIEW-YT"]);
  assert.equal(ed.cutline.state, "verified");
  assert.equal(ed.cutline.course, "공통수학1 기본반");
  assert.match(ed.cutline.display, /21 \/ 30문항/);
  assert.match(ed.cutline.context, /자동 합격 판정하지 않음/);
  assert.match(ed.caveat, /입학 커트라인이나 현행 공식 규정으로 사용하지 않습니다/);
});

test("SM common1 entry keeps current public format separate from legacy reference difficulty", () => {
  const sm = data.profiles.find(profile => profile.code === "SM");
  assert.equal(sm.facts.find(fact => fact.label === "모의고사 범위").value, "중2-2 · 중3-1 · 중3-2");
  assert.equal(sm.facts.find(fact => fact.label === "모의고사 구성").value, "30문항 · 180분");
  for (const label of ["모의고사 범위", "모의고사 구성"]) { const fact = sm.facts.find(f => f.label === label); assert.equal(fact.state, "confirmed"); assert.deepEqual(fact.sourceIds, []); }
  assert.match(sm.cutline.display, /고정 점수선 없음.*성적순 선발/);
  assert.equal(sm.roundProfiles[0].selectionMethod, "rank");
  assert.match(sm.roundProfiles[0].selectionDisplay, /성적순 선발/);
  assert.deepEqual(sm.cutline.sourceIds, ["SM-CM1-JAN-2027-MIRROR"]);
  assert.equal(sm.facts.find(fact => fact.label === "현행 난도 보정").state, "confirmed");
  assert.match(sm.facts.find(fact => fact.label === "현행 난도 보정").value, /사용자 관찰/);
  assert.match(sm.facts.find(fact => fact.label === "구판 참고지 감사").value, /후보 분류/);
  assert.match(sm.caveat, /구판 모의 참고지는 현행 공식 기출이 아닙니다/);
  assert.match(sm.caveat, /생수형 공통수학1 입반 대비 추정 구성/);
});

test("public sources are dated HTTPS pages and do not expose private assets", () => {
  Object.values(data.sources).forEach(source => {
    assert.match(source.url, /^https:\/\//);
    assert.match(source.checkedAt, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(["A", "B", "C"].includes(source.grade));
  });
  const serialized = JSON.stringify(data);
  ["G:\\\\", "C:\\\\Users", "sourceAssetId", "sourcePath", ".pdf", "approvalCode"].forEach(term => {
    assert.equal(serialized.includes(term), false, `must not leak ${term}`);
  });
});


test("ED middle1 cutoff keeps separate grade percentage minimums without invented question splits", () => {
  const ed = data.profiles.find(profile => profile.code === "ED");
  const round = ed.roundProfiles.find(item => item.id === "ED-M11-ENTRY-2026-12");
  assert.equal(round.questionCount, 30);
  assert.equal(round.minimum, 21);
  assert.deepEqual(round.sectionMinimumPercentages, [
    { label: "초5 과정", minimum: 70 },
    { label: "초6 과정", minimum: 70 }
  ]);
});

test("SH middle-entry distribution is not treated as the high-school selection cutoff", () => {
  const sh = data.profiles.find(profile => profile.code === "SH");
  assert.equal(sh.cutline.state, "needs-review");
  assert.match(sh.caveat, /중등 시작반.*고등 선발과 다른 전형/);
});
