// 2과정 권 목록(기하 G1~G5 · 대수 A) — 권마다 그림으로 따져 보기·직접 해 보기·권별 테스트를 모은 카드 HTML.
// 2과정 첫 화면(course2.html)과 사고력 문제은행의 「2과정」 탭(similar.html?course=2, 원장 2026-11-15 「문제은행 안에 들어가면 1과정 2과정 3과정」)이 같이 쓴다.
import { COURSE2_TESTS } from "./course2-test-originals/index.js?v=20261124d";
import { COURSE3_TESTS } from "./course3-test-originals/index.js?v=20261124d";
export const COURSE2_BOOKS = [
  { id: "g1", name: "G1", title: "돌리기와 뒤집기" },
  { id: "g2", name: "G2", title: "도형분할과 넓이" },
  { id: "g3", name: "G3", title: "정육면체와 각·넓이" },
  { id: "g4", name: "G4", title: "도형의 복원과 측정" },
  { id: "g5", name: "G5", title: "도형의 넓이와 비" },
];
// 대수: 지금은 권별 테스트만 있다(그림 논증은 기하부터). 제목은 시험지 파일(meta.title)이 있으면 그것을 쓴다.
const ALGEBRA = [{ id: "a1", name: "A1", title: "양팔저울과 규칙찾기" }, { id: "a2", name: "A2", title: "복제수와 님게임" }, { id: "a3", name: "A3", title: "규칙성과 수열" }, { id: "a4", name: "A4", title: "마방진, 복면산과 비" }, { id: "a5", name: "A5", title: "소인수분해와 비" }];
// 3과정(원장 2026-11-15 「다른 과정 권별은 폴더에 있잖아」): 지금은 권별 테스트만
const COURSE3 = [["a1", "A1", "나머지정리와 지렛대의 원리"], ["a2", "A2", "순환소수와 수직선좌표"], ["a3", "A3", "농도와 속력"], ["a4", "A4", "하노이탑과 직선의 방정식"],
  ["g1", "G1", "합동과 닮음"], ["g2", "G2", "원과 사이클로이드"], ["g3", "G3", "정다면체와 피타고라스의 정리"], ["g4", "G4", "넓이분할과 도형의 변환"]].map(([id, name, title]) => ({ id, name, title }));
// 개념 영상(concept-film/, 클릭 없이 흐르는 영상): 논증마다 하나. 작도 셋은 따로 만든 3D 작도 영상, 나머지는 proof-film(논증을 3D 종이 위에 그대로)
const CUSTOM_FILMS = { "g4/construct-sss": "sss", "g4/construct-perpendicular-bisector": "pb", "g4/construct-angle-bisector": "ab" };
const filmHref = (book, id) => (CUSTOM_FILMS[`${book}/${id}`] ? `./concept-film/${CUSTOM_FILMS[`${book}/${id}`]}.html` : `./concept-film/proof-film.html?book=${book}&id=${id}`);
const PROOF_TAG = "20261129b";
const C3_PROOF_TAG = "20261129q";   // proof.js BOOKS c3 꼬리표와 같게
const STUDY_BOOKS = new Set(["g1", "g2", "g3", "g4", "g5", "a1", "a2", "a3", "a4", "a5"]);   // source-data.js COURSE2_CURRICULUM에 본책이 있는 권
const COURSE4 = [["g1", "G1", "삼각형의 성질과 닮음"], ["g2", "G2", "경우의 수와 확률"], ["g3", "G3", "무리수와 삼각비"], ["g4", "G4", "원과 비례"],
  ["a1", "A1", "일차함수와 연립방정식"], ["a2", "A2", "부등식과 방정식의 활용"], ["a3", "A3", "인수분해와 포물선"], ["a4", "A4", "이차방정식과 이차함수"]].map(([id, name, title]) => ({ id, name, title }));   // 4과정(원장 2026-12-06)
const STUDY4_BOOKS = new Set(["g1", "a1", "g2", "a2", "g3", "a3", "g4", "a4"]);   // source-data.js COURSE4_CURRICULUM에 본책(N20·N21)이 있는 권
const testsOf = (course) => (course === 4 ? {} : course === 3 ? COURSE3_TESTS : COURSE2_TESTS);   // 4과정은 권별 테스트가 아직 없다
const studyOf = (course) => (course === 4 ? STUDY4_BOOKS : course === 3 ? STUDY3_BOOKS : STUDY_BOOKS);
const STUDY3_BOOKS = new Set(["g1", "g2", "g3", "g4", "a1", "a2", "a3", "a4"]);   // source-data.js COURSE3_CURRICULUM에 본책(N20)이 있는 권(원장 2026-11-29 「3과정도 만들어」)
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const testLink = (id, course = 2) => (testsOf(course)[id] ? `<a class="c2-test" href="./course2-test-paper.html?${course === 3 ? "course=3&" : ""}book=${id}">권별 테스트 풀기</a>` : `<span class="c2-test is-off">권별 테스트 준비 중</span>`);
// 시험지 파일의 meta.title(본책 제목) — 등록된 권만 읽는다
async function testTitle(id, course = 2) {
  const tag = testsOf(course)[id];
  if (!tag) return "";
  try { return (await import(`./course${course}-test-originals/${id}.js?v=${tag}`)).meta?.title || ""; } catch { return ""; }
}
// 체험 모아 보기(원장 2026-11-30 「문제은행 3과정 탭에도 체험 바로가기 붙여」 → 「2과정 사고력 문제은행에도」): 개념 꾸러미의 「해 보기」에 든 체험을 권마다 모은다.
// 목록을 따로 적지 않고 꾸러미(course2-concepts/packs.js의 PACK_BOOKS)에서 읽어, 덱에 넣은 체험과 늘 같다.
// ["lab", 도구, 이름]: c3- 도구는 c3-lab.html, 나머지(각·시계·점판·컴퍼스)는 c2-lab.html · ["geo", 주소, 이름]: 지오메트리 게임 화면 그대로
const labHref = (tool) => `./${String(tool).startsWith("c3-") ? "c3" : "c2"}-lab.html?tool=${encodeURIComponent(tool)}`;
let packBooks = null;
async function labsGather(bookId) {
  try { packBooks ??= (await import("./course2-concepts/packs.js?v=20261207i")).PACK_BOOKS; } catch { return ""; }
  const packs = packBooks?.[bookId] || {};
  const units = new Map();   // 단원 번호 → [주소, 이름, 꾸러미 제목]
  const seen = new Set();
  for (const [key, list] of Object.entries(packs)) {
    const unit = Number(key.split("/")[0]) + 1;
    for (const pack of list) for (const [kind, tool, title] of pack.explore || []) {
      if ((kind !== "lab" && kind !== "geo") || seen.has(tool)) continue;
      seen.add(tool);
      if (!units.has(unit)) units.set(unit, []);
      units.get(unit).push([kind === "geo" ? tool : labHref(tool), title, pack.title]);
    }
  }
  if (!seen.size) return "";
  const rows = [...units.keys()].sort((a, b) => a - b).map((u) => `<li><span class="c2-unit">${u}단원</span><div class="c2-chips">${units.get(u).map(([href, title, from]) => `<a class="c2-chip is-lab" href="${esc(href)}" title="${esc(from)}">직접 해 보기 · ${esc(title)}</a>`).join("")}</div></li>`).join("");
  return `<details class="c2-gather"><summary>체험 모아 보기 · 직접 해 보기 ${seen.size}개</summary><ol class="c2-units">${rows}</ol></details>`;
}
// 개념 모아 보기(대수 권, 원장 2026-11-30 「진행」): 꾸러미 「해 보기」의 판서·연습 게임을 단원별로 모은다 — 체험 모아 보기와 같은 꾸러미에서 읽는다.
// ["board", "book-NN/열쇠"] → board.html(판서 하나만) · ["drill", 열쇠, 이름] → drill.html(이 권의 연습 게임, &back=과정)
async function conceptsGather(bookId, course) {
  try { packBooks ??= (await import("./course2-concepts/packs.js?v=20261207i")).PACK_BOOKS; } catch { return ""; }
  const packs = packBooks?.[bookId] || {};
  const units = new Map();
  const seen = new Set();
  const short = bookId.replace(/^course-0\d-/u, "");
  for (const [key, list] of Object.entries(packs)) {
    const unit = Number(key.split("/")[0]) + 1;
    // 그림으로 따져 보기(대수 논증, 원장 2026-12-02 「다 진행해」) — 판서 화면 + 개념 영상. 다른 권 논증을 빌린 것은 「a3/odd-squares」
    for (const pack of list) for (const [pid, ptitle] of pack.proofs || []) {
      const [pb, id] = pid.includes("/") ? pid.split("/") : [short, pid];
      if (seen.has(`proof:${pb}/${id}`) || (/^course-0[34]-/u.test(bookId) && !pid.includes("/"))) continue;   // 3과정은 「c3a/…」처럼 책 열쇠를 적은 것만
      seen.add(`proof:${pb}/${id}`);
      if (!units.has(unit)) units.set(unit, []);
      units.get(unit).push([`./proof.html?book=${pb}&id=${encodeURIComponent(id)}`, `따져 보기 · ${ptitle}`, "is-proof"], [filmHref(pb, id), "▶ 영상", "is-film"]);
    }
    for (const pack of list) for (const [kind, id, title] of pack.explore || []) {
      if ((kind !== "board" && kind !== "drill") || seen.has(`${kind}:${id}`)) continue;
      seen.add(`${kind}:${id}`);
      if (!units.has(unit)) units.set(unit, []);
      units.get(unit).push(kind === "board"
        ? [`./board.html?id=${encodeURIComponent(id)}&course=${course}`, `판서 · ${pack.title}`, "is-board"]
        : [`./drill.html?book=${encodeURIComponent(bookId)}&lesson=${encodeURIComponent(id)}&back=${course}`, `연습 게임 · ${title || pack.title}`, "is-drill"]);
    }
  }
  if (!seen.size) return "";
  const rows = [...units.keys()].sort((a, b) => a - b).map((u) => `<li><span class="c2-unit">${u}단원</span><div class="c2-chips">${units.get(u).map(([href, label, cls]) => `<a class="c2-chip ${cls}" href="${esc(href)}">${esc(label)}</a>`).join("")}</div></li>`).join("");
  const nb = [...seen].filter((k) => k.startsWith("board:")).length, np = [...seen].filter((k) => k.startsWith("proof:")).length, nd = seen.size - nb - np;
  const what = [np ? `그림으로 따져 보기 ${np}개` : "", nb ? `판서 ${nb}개` : "", nd ? `연습 게임 ${nd}개` : ""].filter(Boolean).join(" · ");
  return `<details class="c2-gather"><summary>개념 모아 보기 · ${what}</summary><ol class="c2-units">${rows}</ol></details>`;
}
const testCard = async (b, course, alg) => {
  const title = (await testTitle(b.id, course)) || b.title;
  // 2과정 대수 A1~A5도 본책을 옮겼다(2026-11-22) — 예전엔 3과정만 봐서 2과정 대수 카드에 차시 공부가 없고 「권별 테스트부터 열었어요」가 남아 있었다
  const study = studyOf(course).has(b.id) ? `<a class="c2-test is-study" href="./start.html?course=${course}&book=course-0${course}-${b.id}">차시 공부</a>` : "";
  const note = study ? "" : `<p class="c2-empty">${course >= 3 ? "이 권은" : "대수 권은"} 권별 테스트부터 열었어요.</p>`;
  const labs = await labsGather(`course-0${course}-${b.id}`);
  const concepts = alg ? await conceptsGather(`course-0${course}-${b.id}`, course) : "";
  return `<section class="c2-book"><header><span class="c2-name${alg ? " is-alg" : ""}">${b.name}</span><h2>${esc(title)}</h2>${study}${testLink(b.id, course)}</header>${note}${concepts}${labs}</section>`;
};
export async function course4Html() {
  const cards = await Promise.all(COURSE4.map((b) => testCard(b, 4, b.id[0] === "a")));
  return `<h3 class="c2-group">기하 · G</h3>${cards.slice(0, 4).join("")}<h3 class="c2-group">대수 · A</h3>${cards.slice(4).join("")}`;
}
export async function course3Html() {
  const cards = await Promise.all(COURSE3.map((b) => testCard(b, 3, b.id[0] === "a")));
  // 3과정에만 있는 그림 논증(course2-proofs/c3.js) — 차시 덱 안에도 들어가 있어 여기서는 복습용으로 접어 둔다
  let proofs = [];
  try { proofs = (await import(`./course2-proofs/c3.js?v=${C3_PROOF_TAG}`)).PROOFS || []; } catch { proofs = []; }
  const rows = [...new Set(proofs.map((p) => p.unit))].map((u) => `<li><span class="c2-unit">${esc(u)}</span><div class="c2-chips">${proofs.filter((p) => p.unit === u).map((p) => `<a class="c2-chip is-proof" href="./proof.html?book=c3&id=${p.id}">${esc(p.title)}</a><a class="c2-chip is-film" href="${filmHref("c3", p.id)}" aria-label="${esc(p.title)} 개념 영상">▶ 영상</a>`).join("")}</div></li>`).join("");
  const gather = rows ? `<section class="c2-book"><header><span class="c2-name">G</span><h2>3과정 그림으로 따져 보기</h2></header><details class="c2-gather"><summary>개념 모아 보기 · 그림으로 따져 보기 ${proofs.length}개</summary><ol class="c2-units">${rows}</ol></details></section>` : "";
  return `<h3 class="c2-group">기하 · G</h3>${cards.slice(4).join("")}${gather}<h3 class="c2-group">대수 · A</h3>${cards.slice(0, 4).join("")}`;
}

export async function course2Html({ algebra = true } = {}) {
  const cards = await Promise.all(COURSE2_BOOKS.map(async (b) => {
    let proofs = [];
    try { proofs = (await import(`./course2-proofs/${b.id}.js?v=${PROOF_TAG}`)).PROOFS || []; } catch { proofs = []; }
    const units = [...new Set(proofs.map((p) => p.unit))];
    const rows = units.map((u) => {
      const ps = proofs.filter((p) => p.unit === u);
      return `<li><span class="c2-unit">${esc(u)}</span><div class="c2-chips">${ps.map((p) => `<a class="c2-chip is-proof" href="./proof.html?book=${b.id}&id=${p.id}">${esc(p.title)}</a><a class="c2-chip is-film" href="${filmHref(b.id, p.id)}" aria-label="${esc(p.title)} 개념 영상">▶ 영상</a>`).join("")}</div></li>`;
    }).join("");
    // 본책을 1과정처럼 옮긴 권(원장 2026-11-16, G1 시범): 차시 공부(시작 화면 → 차시 덱 · 차시 교재 인쇄)로 가는 길
    const study = STUDY_BOOKS.has(b.id) ? `<a class="c2-test is-study" href="./start.html?course=2&book=course-02-${b.id}">차시 공부</a>` : "";
    // 그림 논증·체험은 차시 덱 안에 들어가 있으므로 여기서는 복습용으로 접어 둔다(DESIGN-COURSE2.md 7절 「개념 모아 보기」)
    const gather = rows ? `<details class="c2-gather"><summary>개념 모아 보기 · 그림으로 따져 보기 ${proofs.length}개</summary><ol class="c2-units">${rows}</ol></details>` : "";
    const labs = await labsGather(`course-02-${b.id}`);
    return `<section class="c2-book"><header><span class="c2-name">${b.name}</span><h2>${esc(b.title)}</h2>${study}${testLink(b.id)}</header>${gather}${labs}</section>`;
  }));
  const alg = algebra ? (await Promise.all(ALGEBRA.map((b) => testCard(b, 2, true)))).join("") : "";
  return `<h3 class="c2-group">기하 · G</h3>${cards.join("")}${alg ? `<h3 class="c2-group">대수 · A</h3>${alg}` : ""}`;
}
