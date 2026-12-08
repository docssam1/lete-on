// 그림으로 따져 보기 화면: proof.html?book=g1&id=triangle-sum (덱 안 &embed=1)
// 권마다 논증은 course2-proofs/<권>.js 의 PROOFS(배열). 권을 더하면 아래 BOOKS에 한 줄.
import { mountProof } from "./proof-board.js?v=20261208u";
const BOOKS = {
  g1: { name: "G1", title: "돌리기와 뒤집기", v: "20261207r" },
  g2: { name: "G2", title: "도형분할과 넓이", v: "20261207r" },
  g3: { name: "G3", title: "정육면체와 각·넓이", v: "20261207r" },
  g4: { name: "G4", title: "도형의 복원과 측정", v: "20261207r" },
  g5: { name: "G5", title: "도형의 넓이와 비", v: "20261207r" },
  c3: { name: "3과정", title: "3과정 기하", v: "20261207r" },   // 3과정(N20)에만 있는 성질 — 반원·내접사각형·사다리꼴 대각선·피타고라스
  a1: { name: "A1", title: "양팔저울과 규칙찾기", v: "20261207r" },   // 2과정 대수(원장 2026-12-02 「다 진행해」) — 칸·바둑돌·저울로 따지기
  a2: { name: "A2", title: "복제수와 님게임", v: "20261207r" },
  a3: { name: "A3", title: "규칙성과 수열", v: "20261207r" },
  a4: { name: "A4", title: "마방진, 복면산과 비", v: "20261207r" },
  a5: { name: "A5", title: "소인수분해와 비", v: "20261207r" },
  c4g: { name: "4과정 기하", title: "4과정 기하", v: "20261207r" },   // 4과정(N20·N21) 기하 G1 — 접선 길이·내심 각·사영정리·무게중심
  gp: { name: "지오메트리 Plus", title: "기본 도형", v: "20261208v6" },   // 지오메트리 Plus BASIC — 점·선·면, 선의 종류
  c3a: { name: "3과정 대수", title: "3과정 대수", v: "20261207r" },   // 3과정(N20) 대수 A1~A4 — 지렛대·호제법·약수 표·계단 등
};
const q = new URLSearchParams(location.search);
const book = BOOKS[q.get("book")] ? q.get("book") : "g1";
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
if (q.get("embed") === "1") document.body.classList.add("is-embed");
const { name, title, v } = BOOKS[book];
let proofs = [];
try { proofs = (await import(`./course2-proofs/${book}.js?v=${v}`)).PROOFS || []; } catch { proofs = []; }
const tabs = Object.entries(BOOKS).map(([id, b]) => `<a href="?book=${id}"${id === book ? ' aria-current="page"' : ""}>${b.name}</a>`).join("");
if (!proofs.length) {
  document.getElementById("list").innerHTML = `<div class="pr-books">${tabs}</div>`;
  document.getElementById("board").innerHTML = `<p class="pf-say">${esc(name)} 논증은 아직 준비 중이에요.</p>`;
} else {
  const id = proofs.some((p) => p.id === q.get("id")) ? q.get("id") : proofs[0].id;
  const proof = proofs.find((p) => p.id === id);
  document.title = `${proof.title} · 그림으로 따져 보기`;
  document.getElementById("eyebrow").textContent = `2과정 ${name} · ${title}`;
  document.getElementById("title").textContent = proof.title;
  const units = [...new Set(proofs.map((p) => p.unit))];
  document.getElementById("list").innerHTML = `<div class="pr-books">${tabs}</div>` + units.map((u) => `<div class="pr-group"><span>${esc(u)}</span>${proofs.filter((p) => p.unit === u).map((p) => `<a href="?book=${book}&id=${p.id}"${p.id === id ? ' aria-current="page"' : ""}>${esc(p.title)}</a>`).join("")}</div>`).join("");
  mountProof(document.getElementById("board"), proof);
}
