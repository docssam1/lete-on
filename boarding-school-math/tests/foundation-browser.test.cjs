const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const { chromium } = require("playwright");

const repoRoot = path.resolve(__dirname, "..", "..");
const mime = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json" };
let server;
let browser;
let baseUrl;

test.before(async function () {
  server = http.createServer(function (request, response) {
    const requestPath = new URL(request.url, "http://127.0.0.1").pathname;
    if (requestPath === "/api/grade6-local") {
      response.writeHead(200, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
      response.end(JSON.stringify({ ok: false, message: "Static public test host" }));
      return;
    }
    const relative = requestPath === "/boarding-school-math/" ? "/boarding-school-math/index.html" : requestPath;
    const target = path.resolve(repoRoot, `.${relative}`);
    if (!target.startsWith(repoRoot) || !fs.existsSync(target) || !fs.statSync(target).isFile()) {
      response.writeHead(404).end("Not found");
      return;
    }
    response.writeHead(200, { "content-type": `${mime[path.extname(target)] || "application/octet-stream"}; charset=utf-8` });
    fs.createReadStream(target).pipe(response);
  });
  await new Promise(function (resolve) { server.listen(0, "127.0.0.1", resolve); });
  baseUrl = `http://127.0.0.1:${server.address().port}/boarding-school-math/`;
  const launchOptions = { headless: true };
  if (process.env.GFIELD_CHROME_EXECUTABLE) launchOptions.executablePath = process.env.GFIELD_CHROME_EXECUTABLE;
  browser = await chromium.launch(launchOptions);
});

test.after(async function () {
  if (browser) await browser.close();
  if (server) await new Promise(function (resolve) { server.close(resolve); });
});

function collectErrors(page) {
  const errors = [];
  page.on("console", function (message) { if (message.type() === "error") errors.push(message.text()); });
  page.on("pageerror", function (error) { errors.push(error.message); });
  return errors;
}

test("learning directory connects diagnosis, prescription, concepts, workbooks, and official pathways", async function () {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const errors = collectErrors(page);
  const response = await page.goto(baseUrl, { waitUntil: "networkidle" });
  assert.equal(response.status(), 200);
  assert.equal(await page.locator("h1").count(), 1);
  assert.match(await page.locator("h1").innerText(), /미국 수학 교육과정에 맞춘 계통 학습과 세계 주요 수학 경시대회 진단/);
  assert.equal(await page.locator("#directory-details").evaluate(node => node.open), false);
  await page.locator("#directory-details > summary").click();
  assert.equal(await page.locator("#quick-start-grade").isVisible(), true);
  assert.equal(await page.locator('[data-role-preview="student"]').count(), 1);
  assert.equal(await page.locator('[data-role-preview="teacher"]').count(), 1);
  assert.equal(await page.locator('[data-role-preview="parent"], [data-role="parent"]').count(), 0);
  assert.equal(await page.locator("#quick-start-grade").inputValue(), "6");
  assert.equal(await page.locator("#quick-plan").getAttribute("href"), "./learning-plan.html?goal=school-g6");
  assert.equal(await page.locator("#quick-assessment").getAttribute("href"), "./boarding-roadmap.html?grade=6");
  assert.match(await page.locator("#quick-assessment").innerText(), /지필드 학습 자료 보기/);
  await page.locator("#quick-start-grade").selectOption("7");
  assert.equal(await page.locator("#quick-assessment").getAttribute("href"), "./grade7-ns-a-mock-exam.html");
  assert.match(await page.locator("#quick-assessment").innerText(), /지필드 모의고사 풀기/);
  assert.equal(await page.locator("#quick-sasmo").getAttribute("href"), "./sasmo.html?grade=7#past-papers");

  await page.locator("#quick-start-grade").selectOption("1");
  assert.equal(await page.locator("#quick-sasmo").getAttribute("href"), "./sasmo.html?grade=1#past-papers");
  assert.match(await page.locator("#quick-sasmo small").textContent(), /Grade 1 준비 범위/);
  await page.locator("#quick-start-grade").selectOption("11");
  assert.equal(await page.locator("#quick-sasmo").getAttribute("href"), "./sasmo.html?grade=11#past-papers");
  assert.match(await page.locator("#quick-sasmo strong").textContent(), /공식 자료 보기/);
  assert.equal(await page.locator("#quick-plan").getAttribute("href"), "./catalog.html?role=student&grade=11");
  await page.locator("#quick-start-grade").selectOption("0");
  assert.equal(await page.locator("#quick-sasmo").getAttribute("href"), "./sasmo.html?grade=K2#past-papers");
  await page.locator("#quick-start-grade").selectOption("6");
  assert.match(await page.locator("#amc-pathway").innerText(), /AMC 8\s*→\s*10\s*→\s*12/);
  await page.locator('[data-role-target="teacher"]').click();
  assert.match(await page.locator("#start-actions-label").innerText(), /강사 수업 설계/);
  assert.equal(await page.locator("#quick-plan").getAttribute("href"), "./learning-plan.html?goal=school-g6&audience=teacher#teacher-pack");
  assert.match(await page.locator("#quick-plan").innerText(), /학생 수업 계획 설계하기[\s\S]*교안 · 워크북 · 숙제/);
  await page.locator('[data-role-target="student"]').click();
  assert.equal(await page.locator("#quick-plan").getAttribute("href"), "./learning-plan.html?goal=school-g6");
  assert.equal(await page.locator("[data-goal]").count(), 5);
  assert.equal(await page.locator("#goal-title").textContent(), "Grade 6 학교 수학");
  assert.equal(await page.locator("#goal-primary").getAttribute("href"), "./concept-learning.html");
  assert.match(await page.locator("#goal-primary").textContent(), /Grade 6 개념·워크북 열기/);
  const schoolCapabilities = await page.locator("#goal-capabilities").innerText();

  await page.locator(".advanced-home-tools summary").click();
  await page.locator('[data-role-preview="teacher"]').click();
  assert.equal(await page.locator("#role-preview").getAttribute("aria-labelledby"), "role-tab-teacher");
  assert.match(await page.locator("#role-title").textContent(), /수업 자료와 검수 상태/);
  assert.equal(await page.locator('[data-entry-study]').getAttribute("href"), "./boarding-roadmap.html?grade=7&locale=ko#my-study");
  await page.locator('[data-role-preview="student"]').click();
  assert.equal(await page.locator('[data-role-preview="student"]').getAttribute("aria-selected"), "true");
  assert.equal((await page.locator("body").innerText()).includes("학부모"), false);

  await page.locator('[data-goal="sasmo"]').click();
  assert.equal(await page.locator('[data-goal="sasmo"]').getAttribute("aria-selected"), "true");
  assert.equal(await page.locator("#goal-title").textContent(), "SASMO · Grade 6 준비");
  assert.equal(await page.locator("#goal-primary").getAttribute("href"), "./sasmo-real-paper.html?audience=student");
  assert.match(await page.locator("#goal-status-note").innerText(), /2019년, 2020년, 2023년 Grade 6 시험지와 채점팩[\s\S]*25문항/);
  assert.match(await page.locator("#goal-route").innerText(), /원본 확인[\s\S]*25문항 풀이·OMR[\s\S]*실제 배점 채점/);
  const original = page.locator("#goal-original");
  assert.equal(await original.getAttribute("href"), "https://form.simcc.org/2019-sasmo-year-paper/");
  assert.equal(await original.getAttribute("target"), "_blank");
  assert.match(await original.getAttribute("rel"), /noopener/);
  assert.match(await original.getAttribute("rel"), /noreferrer/);
  assert.equal(await original.getAttribute("data-original-record-id"), "sasmo-2019-member-portal-g2-12");
  assert.match(await original.textContent(), /Grade 6 공식 원본 접근/);

  await page.locator("#goal-grade-select").selectOption("1");
  assert.equal(await page.locator("#goal-title").textContent(), "SASMO · Grade 1 준비");
  assert.equal(await original.getAttribute("href"), "https://sasmo.simcc.org/courses/sasmo-past-papers-year-2025/");
  assert.equal(await original.getAttribute("data-original-record-id"), "sasmo-2025-official-lms-g1-11");
  await page.locator("#goal-grade-select").selectOption("K2");
  assert.equal(await original.isHidden(), true);
  assert.equal(await original.getAttribute("href"), null);
  assert.equal(await original.getAttribute("target"), null);
  assert.equal(await original.getAttribute("rel"), null);
  assert.match(await page.locator("#goal-status-note").innerText(), /잠금/);

  await page.locator('[data-goal="kangaroo"]').click();
  assert.equal(await page.locator('[data-goal="kangaroo"]').getAttribute("aria-selected"), "true");
  assert.match(await page.locator("#goal-format").innerText(), /75분/);
  assert.equal(await original.isHidden(), true);

  await page.locator('[data-goal="amc"]').click();
  await page.locator("#goal-grade-select").selectOption("9");
  assert.equal(await page.locator("#goal-title").textContent(), "AMC 10 · Grade 9 권장 경로");
  assert.match(await page.locator("#goal-format").innerText(), /75분 · 25문항/);
  await page.locator("#goal-grade-select").selectOption("11");
  assert.equal(await page.locator("#goal-title").textContent(), "AMC 12 · Grade 11 권장 경로");
  assert.match(await page.locator("#goal-eligibility").innerText(), /G12 이하/);

  await page.locator('[data-goal="school"]').click();
  await page.locator("#goal-grade-select").selectOption("7");
  assert.match(await page.locator("#goal-status-note").innerText(), /비와 비례 관계, 유리수 연산, 확률 워크북[\s\S]*정식 진단은 검수 중/);
  await page.locator("#goal-grade-select").selectOption("5");
  assert.equal(await page.locator("#goal-primary").getAttribute("href"), "./catalog.html?role=student&grade=5");
  await page.locator('[data-goal="singapore"]').click();
  await page.locator("#goal-grade-select").selectOption("6");
  assert.equal(await page.locator("#goal-primary").getAttribute("href"), "./concept-learning.html");
  await page.locator("#goal-grade-select").selectOption("7");
  assert.match(await page.locator("#goal-status-note").innerText(), /비와 비례 관계, 유리수 연산, 확률 워크북[\s\S]*정식 진단은 검수 중/);

  await page.locator('[data-goal="kangaroo"]').focus();
  await page.keyboard.press("ArrowDown");
  assert.equal(await page.locator('[data-goal="sasmo"]').getAttribute("aria-selected"), "true");
  assert.equal(await page.locator('[data-goal="sasmo"]').getAttribute("tabindex"), "0");

  await page.locator("#learning-search").fill("SASMO");
  assert.match(await page.locator("#search-summary").innerText(), /결과/);
  assert.equal(await page.locator('#search-results [data-search-goal="sasmo"]').count(), 1);
  assert.match(await page.locator("#search-results").innerText(), /경로 보기/);
  await page.locator("#learning-search").fill("Grade 6 비와 비율");
  assert.match(await page.locator("#search-results").innerText(), /비와 비율[\s\S]*개념 공개/);
  await page.locator("#learning-search").fill("7.NS.A");
  assert.match(await page.locator("#search-results").innerText(), /유리수 연산[\s\S]*워크북 공개/);
  assert.match(await page.locator("#search-results .search-result").first().getAttribute("href"), /unit-workbook\.html\?cluster=7.NS.A/);

  await page.locator('[data-grade-tab="8"]').click();
  assert.equal(await page.locator("#boarding-roadmap-link").getAttribute("href"), "./boarding-roadmap.html?grade=8");
  assert.equal(await page.locator("#selected-grade").textContent(), "G8");
  assert.equal(await page.locator("#skill-map-panel").getAttribute("aria-labelledby"), "grade-tab-8");
  assert.equal(await page.locator("#skill-rows .domain-directory-row").count(), 5);
  assert.match(await page.locator("#map-footnote").innerText(), /5개 영역[\s\S]*10개 클러스터/);
  assert.equal(await page.locator("#grade-reasoning-lanes article").count(), 3);
  assert.match(await page.locator("#grade-reasoning-lanes").innerText(), /학교 수학[\s\S]*사고력 연습[\s\S]*경시 문제[\s\S]*AMC 8 → AMC 10 가교/);
  assert.equal(await page.locator("#skill-rows .unit-reasoning").count(), 10);
  await page.locator('[data-grade-tab="7"]').click();
  assert.equal(await page.locator("#grade-title").innerText(), "7학년 · 공개 워크북 3개");
  assert.match(await page.locator("#map-footnote").innerText(), /공개 워크북 3개 · 정식 진단은 검수 중/);
  const gradeSevenNs = page.locator("#skill-rows .unit-row").filter({ hasText: "7.NS.A" });
  assert.equal(await gradeSevenNs.locator(".search-result-status").textContent(), "워크북 공개");
  assert.match(await gradeSevenNs.locator(".unit-action").getAttribute("href"), /unit-workbook\.html\?cluster=7.NS.A/);
  assert.equal(await page.locator('#skill-rows .search-result-status.public').count(), 3);
  await page.locator('[data-role-target="teacher"]').click();
  assert.match(await page.locator("#skill-rows .unit-row").filter({ hasText: "7.NS.A" }).locator(".unit-action").getAttribute("href"), /audience=teacher/);
  await page.locator('[data-role-target="student"]').click();
  await page.locator('[data-grade-tab="6"]').click();
  assert.match(await page.locator("#grade-title").innerText(), /개념 10개 · 공개 워크북 6개/);
  assert.match(await page.locator("#map-footnote").innerText(), /공개 단원 워크북 6개 · 진단은 검수 중/);
  assert.match(await page.locator("#grade-reasoning-lanes").innerText(), /10개 클리닉 공개/);
  await page.locator('[data-grade-tab="4"]').click();
  assert.equal(await page.locator("#grade-reasoning-lanes").isHidden(), true);
  assert.equal(await page.locator("#skill-rows .unit-reasoning").count(), 0);
  await page.locator('[data-grade-tab="8"]').click();

  await page.locator('[data-map-view="domain"]').click();
  assert.equal(await page.locator("#domain-directory").isVisible(), true);
  assert.match(await page.locator('[data-domain-grade="7"][data-domain-code="NS"]').innerText(), /워크북 공개/);
  assert.match(await page.locator('[data-domain-grade="7"][data-domain-code="RP"]').innerText(), /워크북 공개/);
  const gradeEightDomain = page.locator('[data-domain-grade="8"]').first();
  const selectedDomain = await gradeEightDomain.getAttribute("data-domain-code");
  await gradeEightDomain.click();
  assert.equal(await page.locator('[data-map-view="grade"]').getAttribute("aria-selected"), "true");
  assert.equal(await page.locator("#selected-grade").textContent(), "G8");
  assert.equal(await page.locator(`.domain-directory-row[data-domain-code="${selectedDomain}"]`).evaluate(function (row) { return row.open; }), true);
  assert.equal(await page.locator(`.domain-directory-row[data-domain-code="${selectedDomain}"] > summary`).evaluate(function (summary) { return document.activeElement === summary; }), true);

  await page.locator('[data-map-view="course"]').click();
  assert.equal(await page.locator("#course-directory").isVisible(), true);
  await page.locator('[data-course-id="pre-algebra"]').click();
  assert.equal(await page.locator('[data-course-id="pre-algebra"]').getAttribute("aria-selected"), "true");
  assert.match(await page.locator("#course-map-panel").innerText(), /Pre-Algebra[\s\S]*Algebra 1[\s\S]*개념 수업 10개·검수 워크북 8종 연결/);
  assert.equal(await page.locator("#course-map-panel a").first().getAttribute("href"), "./prealgebra-path.html");
  await page.locator('[data-course-id="algebra-2"]').click();
  assert.match(await page.locator("#course-map-panel").innerText(), /Algebra 2[\s\S]*Precalculus/);
  assert.equal(await page.locator("#course-map-panel .course-unit-map article").count(), 5);
  assert.match(await page.locator("#course-map-panel .course-unit-map").innerText(), /COURSE MAP · 5 CONNECTED AREAS[\s\S]*Polynomial structure & operations[\s\S]*Sequences & optional extensions/);
  assert.equal(await page.locator("#course-map-panel a").first().getAttribute("href"), "./algebra2-workbook.html");
  assert.match(await page.locator("#course-sequence-note").innerText(), /학교가 설정/);

  assert.equal(await page.locator("#goal-capabilities li").count(), 6);
  assert.match(schoolCapabilities, /진단[\s\S]*분석[\s\S]*클리닉[\s\S]*개념 학습[\s\S]*워크북[\s\S]*재확인/);
  assert.match(schoolCapabilities, /현재 공개[\s\S]*현재 공개/);

  const missingHashTargets = await page.locator('a[href^="#"]').evaluateAll(function (anchors) {
    return anchors.map(function (anchor) { return anchor.getAttribute("href"); }).filter(function (href) {
      return !href || href === "#" || !document.querySelector(href);
    });
  });
  assert.deepEqual(missingHashTargets, []);
  assert.deepEqual(errors, []);
  await page.close();
});

test("SASMO full archive exposes year-grade source files and a K2-G12 preparation program", async function () {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const errors = collectErrors(page);
  const response = await page.goto(`${baseUrl}sasmo.html#past-papers`, { waitUntil: "networkidle" });
  assert.equal(response.status(), 200);
  assert.match(await page.locator("h1").innerText(), /GFIELD SASMO\s*준비 프로그램/);
  assert.equal(await page.locator("[data-level]").count(), 13);
  assert.equal(await page.locator("[data-goal]").count(), 4);
  assert.equal(await page.locator("#domain-grid .domain-card").count(), 6);
  assert.equal(await page.locator("[data-role]").count(), 2);
  assert.equal(await page.locator("[data-role-jump]").count(), 2);
  assert.equal(await page.locator(".experience-proof > div").count(), 3);
  assert.equal(await page.locator('[data-level="G6"]').getAttribute("aria-selected"), "true");
  assert.equal(await page.locator("#role-primary-link").getAttribute("href"), "./sasmo-real-paper.html?audience=student");
  assert.match(await page.locator("#role-availability").innerText(), /원본 PDF·검증팩/);
  assert.equal(await page.locator("#mini-experience").count(), 0);
  assert.equal(await page.locator("#source-first .source-first-grid article").count(), 3);
  assert.equal(await page.locator(".original-contract li").count(), 3);
  assert.equal(await page.locator('script[src*="sasmo-showcase"],script[src*="grade6-competition-type-bank"],script[src*="gmap-local-question-coach"]').count(), 0);
  assert.match(await page.locator("#workbook-preview").innerText(), /공개 사용 중단[\s\S]*SASMO 합성 10유형 문제집[\s\S]*36문항 워크북과 8문항 재확인[\s\S]*진단별 자동 처방 팩/);
  assert.equal(await page.locator('.workbook-actions a[href*="competition-practice"]').count(), 0);
  assert.equal(await page.locator('.workbook-actions a[href="./sasmo-real-paper.html"]').count(), 1);
  assert.equal(await page.locator(".workbook-course-link").getAttribute("href"), "./unit-workbook.html?audience=student&mode=workbook&locale=ko&paper=A4&cluster=6.G.A");
  assert.equal(await page.locator("#k12-record-count").textContent(), "88");
  assert.equal(await page.locator("#k12-asset-count").textContent(), "144");
  assert.equal(await page.locator("#edugain-topic-count").textContent(), "158");
  await page.locator('#archive-year-list[data-ready="true"]').waitFor();
  assert.equal(await page.locator("#archive-grade-filter").inputValue(), "6");
  assert.equal(await page.locator("#archive-year-list .archive-year-card").count(), 13);
  assert.equal(await page.locator("#archive-year-list .archive-record-row").count(), 18);
  assert.equal(await page.locator("#archive-year-list .archive-file-link").count(), 26);
  const englishPaper = page.locator('[data-archive-record="sasmo-ica-2025-g6"] .archive-file-print-paper');
  assert.equal(await englishPaper.getAttribute("aria-label"), "2025 Grade 6 영어 시험지 열기, 20쪽, A4 인쇄");
  assert.match(await englishPaper.getAttribute("href"), /^https:\/\/www\.ica\.net\.pk\/.+\.pdf$/);
  const gradeSixProblem = page.locator('a[href="https://files.k12mathcontests.com/sasmo_2024_primary6.pdf"]');
  assert.equal(await gradeSixProblem.count(), 1);
  assert.equal(await gradeSixProblem.textContent(), "문제");
  assert.equal(await gradeSixProblem.getAttribute("target"), "_blank");
  assert.match(await gradeSixProblem.getAttribute("rel"), /noopener/);
  assert.match(await gradeSixProblem.getAttribute("rel"), /noreferrer/);
  const partnerPapers = [
    { year: 2024, pages: 11, id: "1Fe8dx_ke79VjU-ZfPwhnxeYQaUkfORYR" },
    { year: 2025, pages: 17, id: "1PsRB263qRRgnjdwGfy6_4tPw6qwXlwPi" },
    { year: 2026, pages: 16, id: "1Ohl1kQdugxTS0rDWNkpq8gJ2z4f05SEk" }
  ];
  for (const paper of partnerPapers) {
    const link = page.locator(`a[href="https://drive.google.com/file/d/${paper.id}/view"]`);
    assert.equal(await link.count(), 1);
    assert.equal(await link.textContent(), "시험지 열기");
    assert.equal(await link.getAttribute("aria-label"), `${paper.year} Grade 6 브라질판 · 영어·포르투갈어 시험지 열기, ${paper.pages}쪽, A4 인쇄`);
    assert.equal(await link.getAttribute("target"), "_blank");
    assert.match(await link.getAttribute("rel"), /noopener/);
    assert.match(await link.getAttribute("rel"), /noreferrer/);
  }
  assert.match(await page.locator(".official-format-grid").innerText(), /K2[\s\S]*15문항 · 60분[\s\S]*G1–G12[\s\S]*25문항 · 90분/);
  assert.equal(await page.locator("#journey-list li").count(), 6);
  assert.match(await page.locator("#journey-list").innerText(), /진단[\s\S]*영역·문항 분석[\s\S]*약점 클리닉[\s\S]*개념 학습[\s\S]*맞춤 워크북[\s\S]*재확인/);
  assert.match(await page.locator(".journey-heading").innerText(), /프로그램 설계[\s\S]*독립 검수/);
  assert.equal(await page.evaluate(function () {
    return window.GFIELDSASMOProgramArchitecture.validateArchitecture().valid
      && window.GFIELDSASMOProgramArchitecture.validatePublicSafety().valid
      && window.GFIELDSASMOSourceInventory.validatePublicInventory().valid
      && window.GFIELDSASMODiagnosticFoundation.validateFoundation().valid;
  }), true);
  assert.equal(await page.locator("#diagnostic-year").inputValue(), "2019");
  assert.equal(await page.locator("#diagnostic-workflow li").count(), 5);
  assert.match(await page.locator("#diagnostic-readiness-title").innerText(), /2019[\s\S]*G6[\s\S]*원본 진단 사용 가능/);
  assert.match(await page.locator("#diagnostic-readiness").innerText(), /25문항을 그대로 표시[\s\S]*실제 배점/);
  assert.equal(await page.locator("#diagnostic-source-link").getAttribute("href"), "https://form.simcc.org/2019-sasmo-year-paper/");
  assert.equal(await page.locator("#diagnostic-source-link").getAttribute("target"), "_blank");
  assert.match(await page.locator("#diagnostic-source-link").getAttribute("rel"), /noopener/);
  assert.match(await page.locator(".evidence-rules").innerText(), /독립된 2회 풀이/);

  await page.locator('[data-role-jump="teacher"]').click();
  assert.equal(await page.locator('[data-role="teacher"]').getAttribute("aria-selected"), "true");
  assert.match(await page.locator("#role-title").textContent(), /원본 답안 근거/);
  assert.equal(await page.locator("#role-primary-link").getAttribute("href"), "./sasmo-real-paper.html?audience=teacher");
  assert.match(await page.locator("#role-availability").textContent(), /원본 PDF·검증팩[\s\S]*이 기기/);
  assert.equal(await page.locator("#role-features li").count(), 4);

  await page.locator('[data-level="K2"]').click();
  assert.match(await page.locator("#diagnostic-readiness-title").innerText(), /K2[\s\S]*잠금/);
  assert.equal(await page.locator("#role-primary-link").getAttribute("href"), "#past-papers");
  assert.match(await page.locator("#role-availability").textContent(), /K2 직접 체험 문항은 검수 중/);

  await page.locator('[data-level="K2"]').focus();
  await page.keyboard.press("ArrowRight");
  assert.equal(await page.locator('[data-level="G1"]').getAttribute("aria-selected"), "true");
  assert.match(await page.locator("#level-help").textContent(), /G1/);
  assert.equal(await page.locator("#official-sasmo-link").getAttribute("href"), "https://sasmo.simcc.org/courses/sasmo-past-papers-year-2025/");
  await page.locator('[data-goal="amc-bridge"]').click();
  assert.match(await page.locator("#goal-title").textContent(), /AMC 연결/);
  await page.locator('[data-role="teacher"]').focus();
  await page.keyboard.press("ArrowLeft");
  assert.equal(await page.locator('[data-role="student"]').getAttribute("aria-selected"), "true");
  assert.match(await page.locator("#role-title").textContent(), /실제 시험지를 그대로/);
  assert.equal((await page.locator("body").innerText()).includes("학부모"), false);
  await page.locator("#archive-grade-filter").selectOption("1");
  for (const paper of partnerPapers) {
    assert.equal(await page.locator(`a[href="https://drive.google.com/file/d/${paper.id}/view"]`).count(), 0);
  }
  assert.equal(await page.locator("#archive-year-list .archive-year-card").count(), 4);
  assert.equal(await page.locator("#archive-year-list .archive-record-row").count(), 7);
  assert.equal(await page.locator("#archive-year-list .archive-file-link").count(), 8);
  assert.equal(await page.locator("#archive-summary").textContent(), "Grade 1 · 4개 연도·학년 묶음 · 연결 자료 8개");
  await page.locator("#archive-grade-filter").selectOption("11");
  assert.equal(await page.locator("#archive-year-list .archive-year-card").count(), 3);
  assert.equal(await page.locator("#archive-year-list .archive-record-row").count(), 4);
  assert.equal(await page.locator("#archive-year-list .archive-file-official-lms").count(), 3);
  assert.equal(await page.locator('a[href="https://sasmo.simcc.org/courses/sasmo-2025-grade-11/"]').count(), 1);
  const sharedPaper = page.locator('[data-archive-record^="sasmo-ica-2025-"] .archive-file-print-paper');
  const jointUrl = await sharedPaper.getAttribute("href");
  await page.locator("#archive-grade-filter").selectOption("12");
  assert.equal(await sharedPaper.getAttribute("href"), jointUrl);
  assert.equal(await page.locator("#archive-summary").textContent(), "Grade 12 · 1개 연도·학년 묶음 · 연결 자료 1개");
  assert.match(await sharedPaper.getAttribute("aria-label"), /Grades 11–12/);
  await page.locator("#archive-grade-filter").selectOption("all");
  assert.equal(await page.locator("#archive-year-list .archive-year-card").count(), 13);
  assert.equal(await page.locator("#archive-year-list .archive-record-row").count(), 135);
  assert.equal(await page.locator("#archive-year-list .archive-file-link").count(), 191);
  assert.equal(await page.locator('[data-archive-year="2025"] header span').textContent(), "12개 학년");
  const duplicateIds = await page.locator("[id]").evaluateAll(function (elements) {
    const counts = elements.reduce(function (result, element) {
      result[element.id] = (result[element.id] || 0) + 1;
      return result;
    }, {});
    return Object.keys(counts).filter(function (id) { return counts[id] > 1; });
  });
  assert.deepEqual(duplicateIds, []);
  const missingHashTargets = await page.locator('a[href^="#"]').evaluateAll(function (anchors) {
    return anchors.map(function (anchor) { return anchor.getAttribute("href"); }).filter(function (href) {
      return !href || href === "#" || !document.querySelector(href);
    });
  });
  assert.deepEqual(missingHashTargets, []);
  const unsafeExternalLinks = await page.locator('a[target="_blank"]').evaluateAll(function (anchors) {
    return anchors.filter(function (anchor) {
      const rel = new Set((anchor.getAttribute("rel") || "").split(/\s+/));
      return !rel.has("noopener") || !rel.has("noreferrer");
    }).map(function (anchor) { return anchor.getAttribute("href"); });
  });
  assert.deepEqual(unsafeExternalLinks, []);
  assert.deepEqual(errors, []);
  await page.close();
});

test("SASMO full archive stays usable at mobile and tablet widths", async function () {
  for (const width of [320, 390, 768]) {
    const page = await browser.newPage({ viewport: { width, height: 844 }, isMobile: width < 600 });
    const errors = collectErrors(page);
    await page.goto(`${baseUrl}sasmo.html#past-papers`, { waitUntil: "networkidle" });
    const dimensions = await page.evaluate(function () {
      return { scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth };
    });
    assert.equal(dimensions.scroll, dimensions.client, `SASMO overflow at ${width}px`);
    const allLevelsVisible = await page.locator("#level-selector").evaluate(function (selector) {
      const selectorRect = selector.getBoundingClientRect();
      return Array.from(selector.querySelectorAll("button")).every(function (button) {
        const rect = button.getBoundingClientRect();
        return rect.left >= selectorRect.left && rect.right <= selectorRect.right
          && rect.top >= selectorRect.top && rect.bottom <= selectorRect.bottom;
      });
    });
    assert.equal(allLevelsVisible, true, `not all K2-G12 controls visible at ${width}px`);
    assert.equal(await page.locator('[data-level="G12"]').isVisible(), true);
    const targetSizes = await page.locator("[data-level], [data-goal], [data-role], [data-role-jump], .role-primary-link, .primary-link, .hero-secondary-link, .outline-link, #archive-grade-filter, #diagnostic-year, .evidence-source-link, .archive-file-link, .archive-record-source, .brand, .site-footer a, .showcase-tab, .showcase-choice, .showcase-next, .showcase-primary, .showcase-workbook-link, .showcase-reset, .workbook-secondary, .workbook-course-link, .gmap-ai-launch").evaluateAll(function (controls) {
      return controls.map(function (control) {
        const rect = control.getBoundingClientRect();
        return { width: rect.width, height: rect.height };
      });
    });
    targetSizes.forEach(function (size) {
      assert.ok(size.width >= 44, `SASMO touch width ${size.width} at ${width}px`);
      assert.ok(size.height >= 44, `SASMO touch height ${size.height} at ${width}px`);
    });
    if (width < 620) {
      const mobileStart = await page.locator(".hero-mobile-start").boundingBox();
      assert.ok(mobileStart.width >= 44 && mobileStart.height >= 44, `SASMO mobile start target at ${width}px`);
    }
    const containedVisuals = await page.locator("#hero-demo-visual svg, .showcase-question-visual svg, #workbook-demo-visual svg").evaluateAll(function (visuals) {
      return visuals.every(function (visual) {
        const parent = visual.parentElement.getBoundingClientRect();
        const box = visual.getBoundingClientRect();
        return box.left >= parent.left - 1 && box.right <= parent.right + 1 && box.top >= parent.top - 1 && box.bottom <= parent.bottom + 1;
      });
    });
    assert.equal(containedVisuals, true, `SASMO visual clipping at ${width}px`);
    assert.deepEqual(errors, []);
    await page.close();
  }
});

test("legacy curriculum foundation remains available without feature regression", async function () {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const errors = collectErrors(page);
  const response = await page.goto(`${baseUrl}catalog.html`, { waitUntil: "networkidle" });
  assert.equal(response.status(), 200);
  assert.equal(await page.evaluate(function () { return typeof window.GFIELDGrade6RoadmapProjection; }), "object");
  assert.equal(await page.locator(".program-card").count(), 1);
  assert.equal(await page.locator(".scope-strip").getByText("K–8 Curriculum Map", { exact: true }).count(), 1);
  assert.equal((await page.locator(".scope-strip").innerText()).includes("K–8 Implemented"), false);
  assert.equal(await page.locator("#resource-list li").count(), 6);
  assert.equal(await page.locator("#unit-list .unit-item").count(), 9);

  await page.locator('[data-grade="8"]').click();
  assert.equal(await page.locator(".program-card").count(), 5);
  assert.equal(await page.locator(".domain-item").count(), 5);
  assert.equal(await page.locator("#unit-list .unit-item").count(), 10);

  await page.locator('[data-grade="7"]').click();
  assert.equal(await page.locator("#unit-list .unit-item").count(), 10);
  assert.equal(await page.locator('#unit-list .unit-item small').filter({ hasText: "공개 워크북" }).count(), 2);
  assert.match(await page.locator('[data-unit-id="ccss-7-rp-a"]').innerText(), /공개 워크북/);
  assert.match(await page.locator('[data-unit-id="ccss-7-ns-a"]').innerText(), /공개 워크북/);
  await page.locator('[data-unit-id="ccss-7-ns-a"]').click();
  assert.equal(await page.locator("#resource-state a").getAttribute("href"), "./unit-workbook.html?cluster=7.NS.A&mode=workbook&audience=student&locale=ko&paper=A4");
  assert.equal(await page.locator("#resource-state a").textContent(), "7.NS.A 학생용 단원 워크북 열기");
  assert.ok((await page.locator("#resource-state a").boundingBox()).height >= 44);
  assert.match(await page.locator("#resource-state").innerText(), /36문항 단원 워크북과 8문항 재확인/);
  assert.equal(await page.locator("#resource-state [data-flow-stage]").count(), 6);
  assert.match(await page.locator('#resource-state [data-flow-stage="1"]').innerText(), /진단[\s\S]*18문항 독립 검수 대기[\s\S]*준비 중/);
  assert.equal(await page.locator('#resource-state [data-flow-stage="1"]').getAttribute("data-state"), "locked");
  assert.match(await page.locator('#resource-state [data-flow-stage="3"]').innerText(), /처방·로드맵[\s\S]*약점·기간·일일 학습량[\s\S]*교사 확정[\s\S]*준비 중/);
  assert.equal(await page.locator('#resource-state [data-flow-stage="3"]').getAttribute("data-state"), "locked");
  assert.match(await page.locator('#resource-state [data-flow-stage="5"]').innerText(), /단원 워크북[\s\S]*36문항 학습[\s\S]*지금 가능/);
  assert.equal(await page.locator('#resource-state [data-flow-stage="5"]').getAttribute("data-state"), "available");
  assert.match(await page.locator('#resource-state [data-flow-stage="6"]').innerText(), /재확인[\s\S]*8문항[\s\S]*완료 후/);
  assert.equal(await page.locator('#resource-state [data-flow-stage="6"]').getAttribute("data-state"), "conditional");
  assert.equal(await page.locator('#resource-state [data-flow-stage="1"] a, #resource-state [data-flow-stage="2"] a, #resource-state [data-flow-stage="3"] a').count(), 0);
  await page.locator('[data-role="teacher"]').click();
  assert.equal(await page.locator("#resource-state a").getAttribute("href"), "./unit-workbook.html?cluster=7.NS.A&mode=workbook&audience=teacher&locale=ko&paper=A4");
  assert.equal(await page.locator("#resource-state a").textContent(), "7.NS.A 교사용 지도서 열기");
  await page.locator('[data-locale="en"]').click();
  assert.equal(await page.locator("#resource-state a").getAttribute("href"), "./unit-workbook.html?cluster=7.NS.A&mode=workbook&audience=teacher&locale=en&paper=A4");
  assert.equal(await page.locator("#resource-state a").textContent(), "Open 7.NS.A teacher guide");
  assert.match(await page.locator('#resource-state [data-flow-stage="1"]').innerText(), /Diagnostic[\s\S]*18 items awaiting independent review[\s\S]*Planned/);
  assert.match(await page.locator('#resource-state [data-flow-stage="3"]').innerText(), /Prescription & roadmap[\s\S]*Weakness targets, schedule, and daily load[\s\S]*teacher approval/);
  await page.locator('[data-locale="zh-Hans"]').click();
  assert.equal(await page.locator("#resource-state a").getAttribute("href"), "./unit-workbook.html?cluster=7.NS.A&mode=workbook&audience=teacher&locale=zh-Hans&paper=A4");
  assert.equal(await page.locator("#resource-state a").textContent(), "打开 7.NS.A 教师教学指南");
  assert.match(await page.locator('#resource-state [data-flow-stage="1"]').innerText(), /诊断[\s\S]*18题待独立审核[\s\S]*准备中/);
  assert.match(await page.locator('#resource-state [data-flow-stage="3"]').innerText(), /处方与学习路线[\s\S]*教师确认[\s\S]*薄弱点、学习周期与每日学习量/);
  await page.locator('[data-locale="ko"]').click();

  await page.locator('[data-grade="8"]').click();
  await page.locator('[data-role="teacher"]').click();
  assert.deepEqual(await page.locator("#resource-list li b").allTextContents(), ["수업 교안", "정답지", "해설지", "평가 루브릭", "과제 생성기", "교사용 분석"]);

  await page.locator('[data-grade="6"]').click();
  assert.equal(await page.locator('[data-unit-id="ccss-6-rp-a"]').getAttribute("aria-pressed"), "true");
  assert.equal(await page.locator("#cadence-summary").getByText("선택 단원: 비와 비율 · 6.RP.A", { exact: true }).count(), 1);

  await page.locator('[data-role="student"]').click();
  assert.equal(await page.locator("#resource-list").getByText("정답지", { exact: true }).count(), 0);
  assert.equal(await page.locator("#resource-list").getByText("개념 워크북", { exact: true }).count(), 1);
  assert.equal(await page.locator("#evidence-flow span").count(), 6);
  assert.match(await page.locator("#evidence-flow").innerText(), /진단[\s\S]*영역·문항 분석[\s\S]*약점 클리닉[\s\S]*개념 학습[\s\S]*맞춤 워크북[\s\S]*재확인/);

  await page.locator('[data-locale="en"]').click();
  assert.equal(await page.locator("html").getAttribute("lang"), "en");
  assert.equal(await page.locator("h1").textContent(), "A K–12 pathway with a verified K–8 foundation");
  assert.deepEqual(errors, []);
  await page.close();

  const linkedPage = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true });
  const linkedErrors = collectErrors(linkedPage);
  await linkedPage.goto(`${baseUrl}catalog.html?role=teacher&grade=8`, { waitUntil: "networkidle" });
  assert.equal(await linkedPage.locator('[data-role="teacher"]').getAttribute("aria-pressed"), "true");
  assert.equal(await linkedPage.locator('[data-grade="8"]').getAttribute("aria-pressed"), "true");
  assert.equal(await linkedPage.locator(".program-card").count(), 5);
  assert.match(await linkedPage.locator("#resource-list").innerText(), /교사용 분석/);
  assert.deepEqual(linkedErrors, []);
  await linkedPage.close();

  const deepLinkedPage = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true });
  const deepLinkedErrors = collectErrors(deepLinkedPage);
  await deepLinkedPage.goto(`${baseUrl}catalog.html?cluster=7.NS.A&role=teacher&locale=zh-Hans`, { waitUntil: "networkidle" });
  assert.equal(await deepLinkedPage.locator('[data-grade="7"]').getAttribute("aria-pressed"), "true");
  assert.equal(await deepLinkedPage.locator('[data-unit-id="ccss-7-ns-a"]').getAttribute("aria-pressed"), "true");
  assert.equal(await deepLinkedPage.locator('[data-role="teacher"]').getAttribute("aria-pressed"), "true");
  assert.equal(await deepLinkedPage.locator('[data-locale="zh-Hans"]').getAttribute("aria-pressed"), "true");
  assert.equal(await deepLinkedPage.locator("#resource-state a").getAttribute("href"), "./unit-workbook.html?cluster=7.NS.A&mode=workbook&audience=teacher&locale=zh-Hans&paper=A4");
  await deepLinkedPage.locator('[data-role="student"]').click();
  let currentSearch = new URL(deepLinkedPage.url()).searchParams;
  assert.equal(currentSearch.get("grade"), "7");
  assert.equal(currentSearch.get("cluster"), "7.NS.A");
  assert.equal(currentSearch.get("role"), "student");
  assert.equal(currentSearch.get("locale"), "zh-Hans");
  await deepLinkedPage.locator('[data-unit-id="ccss-7-rp-a"]').click();
  currentSearch = new URL(deepLinkedPage.url()).searchParams;
  assert.equal(currentSearch.get("cluster"), "7.RP.A");
  await deepLinkedPage.reload({ waitUntil: "networkidle" });
  assert.equal(await deepLinkedPage.locator('[data-unit-id="ccss-7-rp-a"]').getAttribute("aria-pressed"), "true");
  assert.equal(await deepLinkedPage.locator("#resource-state a").getAttribute("href"), "./unit-workbook.html?cluster=7.RP.A&mode=workbook&audience=student&locale=zh-Hans&paper=A4");
  assert.deepEqual(deepLinkedErrors, []);
  await deepLinkedPage.close();
});

test("Grade 6 diagnostic page explains the real flow while public hosting keeps assessment content locked", async function () {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const errors = collectErrors(page);
  let publicRuntimeRequests = 0;
  page.on("request", function (request) {
    if (request.url().includes("/api/grade6-local")) publicRuntimeRequests += 1;
  });
  const response = await page.goto(`${baseUrl}diagnostic.html`, { waitUntil: "networkidle" });
  assert.equal(response.status(), 200);
  assert.match(await page.locator("h1").innerText(), /42문항을 풀고,\s*5개 영역을 분석하고, 다음 학습을 처방합니다/);
  assert.equal(await page.locator("#item-count").textContent(), "42");
  assert.equal(await page.locator("#cluster-count").textContent(), "10");
  assert.equal(await page.locator("#domain-count").textContent(), "5");
  assert.match(await page.locator(".status-chip").innerText(), /진단 · 분석 · 처방 v1/);
  assert.match(await page.locator(".hero-meta").innerText(), /42\s*비공개 QA 문항[\s\S]*32\+10\s*자동채점 \+ 교사검토/);
  assert.match(await page.locator(".release-note").innerText(), /42문항은 모두 독립 검수 대기[\s\S]*실제 학생 운영은 잠겨/);
  assert.match(await page.locator(".release-note").innerText(), /10개 자체 제작 개념 레슨/);
  assert.match(await page.locator(".release-note").innerText(), /진단[\s\S]*영역·문항 분석[\s\S]*약점 클리닉[\s\S]*개념 학습[\s\S]*맞춤 워크북[\s\S]*재확인/);
  assert.equal(await page.locator('.hero-actions [data-workspace-role="student"]').textContent(), "비공개 QA 화면 보기");
  assert.equal(publicRuntimeRequests, 0);
  assert.equal(await page.locator(".gates li").count(), 6);
  assert.match(await page.locator(".gates").innerText(), /진단[\s\S]*영역·문항 분석[\s\S]*약점 클리닉[\s\S]*개념 학습[\s\S]*맞춤 워크북[\s\S]*재확인/);
  assert.equal(await page.locator('a[href="./concept-learning.html"]').count() >= 1, true);
  assert.equal(await page.locator(".cluster-card").count(), 10);
  assert.equal(await page.locator("#runtime-status-title").textContent(), "공개 안내 모드");
  assert.equal(await page.locator("#student-start").isDisabled(), true);
  assert.equal(await page.locator("#teacher-open").isDisabled(), true);
  assert.equal(await page.locator("#student-start").textContent(), "공개 주소에서는 실행할 수 없음");
  assert.equal(await page.locator("#teacher-open").textContent(), "공개 주소에서는 열 수 없음");
  assert.equal(await page.locator("#student-workspace").isVisible(), true);
  assert.equal(await page.locator("#teacher-workspace").isHidden(), true);
  assert.equal(await page.locator('[data-role="student"]').getAttribute("aria-selected"), "true");
  assert.match(await page.locator("#role-panel").innerText(), /학생은 42문항을 풀고 자신의 강점과 다음 연습을 확인합니다/);
  assert.equal(await page.locator("#role-panel .role-link").getAttribute("href"), "./catalog.html?role=student&grade=6");
  assert.equal(await page.evaluate(function () {
    return window.GFIELDGrade6PlacementPlan.plan.slots.every(function (slot) {
      return slot.itemId === null && slot.itemVersion === null && slot.releaseState === "locked-awaiting-reviewed-item";
    });
  }), true);
  const publicHtml = await page.content();
  ["qst-bnk-", "private-authoring", "privateDraft", "solutionByLocale", "rubricDraft", "scoringSpec"].forEach(function (token) {
    assert.equal(publicHtml.includes(token), false, `diagnostic leaked ${token}`);
  });
  assert.equal(await page.locator("#teacher-entry-form").count(), 1);
  assert.equal(await page.locator("#student-question").innerText(), "");

  await page.locator('[data-workspace-role="teacher"][role="tab"]').click();
  assert.equal(await page.locator("#workspace-tab-teacher").getAttribute("aria-selected"), "true");
  assert.equal(await page.locator("#teacher-workspace").isVisible(), true);
  assert.equal(await page.locator("#student-workspace").isHidden(), true);

  await page.locator('[data-role="teacher"]').click();
  assert.equal(await page.locator('[data-role="teacher"]').getAttribute("aria-selected"), "true");
  assert.match(await page.locator("#role-panel").innerText(), /교사는 10개 서술 응답을 확인하고 처방 후보를 학교 검토로 넘깁니다/);
  assert.equal(await page.locator("#role-panel .role-link").getAttribute("href"), "./catalog.html?role=teacher&grade=6");
  await page.locator('[data-role="teacher"]').focus();
  await page.keyboard.press("ArrowRight");
  assert.equal(await page.locator('[data-role="student"]').getAttribute("aria-selected"), "true");
  assert.deepEqual(errors, []);
  await page.close();
});

test("Grade 6 public concept learning provides ten deep-linked, fully solved lessons without graded assessment leakage", async function () {
  const visualEvidence = {
    "6.RP.A": /8권[\s\S]*12달러[\s\S]*14권[\s\S]*21달러/,
    "6.NS.A": /6개/,
    "6.NS.B": /84[\s\S]*60[\s\S]*최대공약수는 12/,
    "6.NS.C": /더 왼쪽/,
    "6.EE.A": /2³[\s\S]*8 \+ 4[\s\S]*31/,
    "6.EE.B": /6x = 42[\s\S]*x = 7/,
    "6.EE.C": /y = 3x \+ 2[\s\S]*23/,
    "6.G.A": /\(0,0\)[\s\S]*\(8,4\)[\s\S]*\(4,6\)/,
    "6.SP.A": /자료 A[\s\S]*자료 B[\s\S]*평균은 8/,
    "6.SP.B": /2, 4, 4, 6, 9[\s\S]*9 − 2 = 7/
  };
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const errors = collectErrors(page);
  const response = await page.goto(`${baseUrl}concept-learning.html?cluster=6.G.A`, { waitUntil: "networkidle" });
  assert.equal(response.status(), 200);
  assert.equal(await page.locator("#concept-list button").count(), 10);
  assert.match(await page.locator(".concept-policy").innerText(), /진단[\s\S]*분석[\s\S]*약점 클리닉[\s\S]*개념 학습[\s\S]*맞춤 워크북[\s\S]*재확인/);
  assert.equal(await page.locator('#concept-list button[data-cluster="6.G.A"]').getAttribute("aria-current"), "page");
  assert.match(await page.locator("#lesson h2").textContent(), /보이는 도형을 분해하고 보완해 넓이 구하기/);
  assert.equal(await page.locator("#lesson .example-method").count(), 2);
  assert.match(await page.locator("#lesson .example-result").innerText(), /40제곱단위[\s\S]*모두 40/);
  assert.match(await page.locator("#lesson .checkpoint-gate").innerText(), /교사 배정 뒤 열립니다[\s\S]*자동 결정하지 않습니다/);
  assert.equal(await page.locator("#lesson input, #lesson textarea, #lesson select").count(), 0);

  for (const button of await page.locator("#concept-list button").all()) {
    await button.click();
    assert.equal(await page.locator("#lesson .example-method").count(), 2);
    assert.equal(await page.locator("#lesson .math-visual").count(), 1);
    assert.ok(await page.locator("#lesson .math-visual table, #lesson .math-visual svg[role=\"img\"], #lesson .math-visual [role=\"img\"]").count() >= 1);
    const activeCluster = await button.getAttribute("data-cluster");
    assert.match(await page.locator("#lesson .math-visual").innerText(), visualEvidence[activeCluster]);
    assert.equal(await page.locator("#lesson .misconception-card").count(), 1);
    assert.equal(await page.locator("#lesson .reflection-prompt").count(), 1);
    assert.match(new URL(page.url()).searchParams.get("cluster"), /^6\.(?:RP|NS|EE|G|SP)\.[A-C]$/);
  }
  await page.goto(`${baseUrl}concept-learning.html?cluster=6.NS.B`, { waitUntil: "networkidle" });
  assert.match(await page.locator("#lesson").innerText(), /84와 60의 최대공약수[\s\S]*최대공약수는 정확히 12/);
  assert.doesNotMatch(await page.locator("#lesson").innerText(), /126|공통 곱 42/);
  await page.goto(`${baseUrl}concept-learning.html?cluster=6.EE.B`, { waitUntil: "networkidle" });
  assert.match(await page.locator("#lesson").innerText(), /6x = 42[\s\S]*x = 7/);
  assert.doesNotMatch(await page.locator("#lesson").innerText(), /4x\s*-\s*7|29/);
  await page.goto(`${baseUrl}concept-learning.html?cluster=6.NS.A`, { waitUntil: "networkidle" });
  assert.ok(await page.locator('math.inline-fraction[data-source-fraction="3/4"] mfrac').count() >= 1);
  assert.ok(await page.locator('math.inline-fraction[data-source-fraction="1/8"] mfrac').count() >= 1);
  assert.doesNotMatch(await page.locator("#lesson").innerText(), /[\u2212-]?\d+\s*\/\s*\d+/);
  await page.goto(`${baseUrl}concept-learning.html?cluster=6.NS.C`, { waitUntil: "networkidle" });
  assert.ok(await page.locator('[data-source-fraction="-7/4"]').count() >= 2);
  assert.doesNotMatch(await page.locator("#lesson").innerText(), /[\u2212-]?\d+\s*\/\s*\d+/);
  const publicHtml = await page.locator("#lesson").innerHTML();
  ["qst-bnk-", "slot-bdg-", "private-authoring", "privateDraft", "scoringSpec", "rubricDraft"].forEach(function (token) {
    assert.equal(publicHtml.includes(token), false, `concept lesson leaked ${token}`);
  });
  assert.deepEqual(errors, []);
  await page.close();

  for (const width of [320, 390, 768]) {
    const mobile = await browser.newPage({ viewport: { width, height: 844 }, isMobile: width < 600 });
    const mobileErrors = collectErrors(mobile);
    await mobile.goto(`${baseUrl}concept-learning.html?cluster=6.RP.A`, { waitUntil: "networkidle" });
    for (const button of await mobile.locator("#concept-list button").all()) {
      await button.click();
      const dimensions = await mobile.evaluate(function () {
        return { scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth };
      });
      const activeCluster = await button.getAttribute("data-cluster");
      assert.equal(dimensions.scroll, dimensions.client, `concept learning ${activeCluster} overflow at ${width}px`);
      const svgLabelAudit = await mobile.locator(".model-svg .svg-label").evaluateAll(function (nodes) {
        const boxes = nodes.map(function (node) {
          const rect = node.getBoundingClientRect();
          return { text: node.textContent, left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom, height: rect.height };
        });
        const overlaps = [];
        for (let left = 0; left < boxes.length; left += 1) {
          for (let right = left + 1; right < boxes.length; right += 1) {
            const a = boxes[left]; const b = boxes[right];
            if (a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top) overlaps.push([a.text, b.text]);
          }
        }
        return { minimumHeight: boxes.length ? Math.min(...boxes.map(function (box) { return box.height; })) : null, overlaps };
      });
      if (svgLabelAudit.minimumHeight != null) assert.ok(svgLabelAudit.minimumHeight >= 12, `${activeCluster} SVG labels unreadable at ${width}px`);
      assert.deepEqual(svgLabelAudit.overlaps, [], `${activeCluster} SVG labels overlap at ${width}px`);
    }
    assert.equal(await mobile.locator(".site-header nav").isVisible(), true, `concept navigation hidden at ${width}px`);
    const controls = await mobile.locator("#concept-list button, .lesson-nav-button, .brand, .site-header nav a, .concept-footer a").evaluateAll(function (nodes) {
      return nodes.filter(function (node) { return !node.disabled; }).map(function (node) {
        const rect = node.getBoundingClientRect();
        return { width: rect.width, height: rect.height };
      });
    });
    controls.forEach(function (size) {
      assert.ok(size.width >= 44, `concept touch width ${size.width} at ${width}px`);
      assert.ok(size.height >= 44, `concept touch height ${size.height} at ${width}px`);
    });
    assert.deepEqual(mobileErrors, []);
    await mobile.close();
  }
});

test("home and curriculum foundation have no mobile horizontal overflow", async function () {
  for (const width of [320, 390, 768]) {
    const page = await browser.newPage({ viewport: { width, height: 844 }, isMobile: width < 600 });
    const errors = collectErrors(page);
    await page.goto(baseUrl, { waitUntil: "networkidle" });
    const dimensions = await page.evaluate(function () {
      return { scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth };
    });
    assert.equal(dimensions.scroll, dimensions.client, `home overflow at ${width}px`);
    const firstScreenControls = await page.locator('[data-program-entry], #quick-start-grade, .hero-actions .button, .start-primary-action').evaluateAll(function (controls) {
      return controls.filter(function (control) {
        const rect = control.getBoundingClientRect();
        return rect.top >= 0 && rect.top < window.innerHeight;
      }).length;
    });
    assert.ok(firstScreenControls >= 1, `no real directory action, search, or role choice visible at ${width}px`);
    await page.locator("#directory-details > summary").click();
    const targetSizes = await page.locator(".goal-button, .grade-tabs button, .role-tabs button, .start-role-choice button, .start-primary-action, .start-secondary-action, .map-view-tabs button, .domain-grade-link, .role-shortcut, .entry-header nav a, .entry-brand, .text-link, .official-link, .site-footer a").evaluateAll(function (controls) {
      return controls.filter(function (control) {
        const rect = control.getBoundingClientRect();
        return !control.disabled && rect.width > 0 && rect.height > 0;
      }).map(function (control) {
        const rect = control.getBoundingClientRect();
        return { width: rect.width, height: rect.height };
      });
    });
    targetSizes.forEach(function (size) {
      assert.ok(size.width >= 44, `touch width ${size.width} at ${width}px`);
      assert.ok(size.height >= 44, `touch height ${size.height} at ${width}px`);
    });
    if (width <= 720) {
      assert.equal(await page.locator(".entry-tools").isVisible(), true);
      const gradeTabLayout = await page.locator("#grade-tabs").evaluate(function (tabs) {
        const bounds = tabs.getBoundingClientRect();
        return Array.from(tabs.querySelectorAll("button")).every(function (button) {
          const rect = button.getBoundingClientRect();
          return rect.left >= bounds.left - 1 && rect.right <= bounds.right + 1;
        });
      });
      assert.equal(gradeTabLayout, true, `grade choice clipped at ${width}px`);
      const quickTargets = await page.locator(".entry-header nav a").evaluateAll(function (controls) {
        return controls.map(function (control) { return control.getBoundingClientRect().height; });
      });
      quickTargets.forEach(function (height) { assert.ok(height >= 44, `quick nav touch height ${height}`); });
    }
    assert.deepEqual(errors, []);
    await page.close();
  }

  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true });
  const errors = collectErrors(page);
  await page.goto(`${baseUrl}catalog.html`, { waitUntil: "networkidle" });
  const dimensions = await page.evaluate(function () {
    return { scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth };
  });
  assert.equal(dimensions.scroll, dimensions.client);
  const catalogTargets = await page.locator(".locale-switch button, .segmented button, .grade-switch button, .brand, .source-note a, footer a").evaluateAll(function (controls) {
    return controls.map(function (control) {
      const rect = control.getBoundingClientRect();
      return { width: rect.width, height: rect.height };
    });
  });
  catalogTargets.forEach(function (size) {
    assert.ok(size.width >= 44, `catalog touch width ${size.width}`);
    assert.ok(size.height >= 44, `catalog touch height ${size.height}`);
  });
  assert.deepEqual(errors, []);
  await page.close();

  for (const width of [320, 390, 768]) {
    const diagnostic = await browser.newPage({ viewport: { width, height: 844 }, isMobile: width < 600 });
    const diagnosticErrors = collectErrors(diagnostic);
    await diagnostic.goto(`${baseUrl}diagnostic.html`, { waitUntil: "networkidle" });
    const diagnosticDimensions = await diagnostic.evaluate(function () {
      return { scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth };
    });
    assert.equal(diagnosticDimensions.scroll, diagnosticDimensions.client, `diagnostic overflow at ${width}px`);
    const roleTargets = await diagnostic.locator("[data-role], .brand, .role-link, .site-footer a").evaluateAll(function (controls) {
      return controls.map(function (control) {
        const rect = control.getBoundingClientRect();
        return { width: rect.width, height: rect.height };
      });
    });
    roleTargets.forEach(function (size) {
      assert.ok(size.width >= 44, `diagnostic touch width ${size.width} at ${width}px`);
      assert.ok(size.height >= 44, `diagnostic touch height ${size.height} at ${width}px`);
    });
    assert.deepEqual(diagnosticErrors, []);
    await diagnostic.close();
  }
});
