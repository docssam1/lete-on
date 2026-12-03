// Reuse the existing worksheet SVG builders and the game's authored puzzles.
import "../worksheet/render.js";

// The shared SVGs put their outer strokes on the exact viewport edge.
// Leave space for the whole stroke when the browser embeds them in a PDF.
function printSvg(svg) {
  return svg.replace(/viewBox="0 0 ([\d.]+) ([\d.]+)"/, (_, width, height) =>
    `viewBox="-1 -1 ${Number(width) + 2} ${Number(height) + 2}"`);
}

export function minmaxMarkup(problem, index, answers = false) {
  const { renderViewGrid, renderSolveTable } = globalThis.GW_RENDER;
  const [width, depth] = problem.board;
  const range = problem.mode === "range";
  const modes = range ? ["max", "min"] : ["count"];
  const labels = { count: "전체 개수", max: "최대", min: "최소" };
  const views = [["위", problem.views.top], ["앞", problem.views.front], ["오른쪽 옆", problem.views.side]];
  const tables = modes.map((mode) => {
    const map = mode === "min" ? problem.solutions.minMap : problem.solutions.maxMap;
    const options = answers ? { numbers: map, colMax: problem.colMax, rowMax: problem.rowMax } : {};
    const sum = answers ? map.flat().filter(Boolean).join(" + ") : "";
    return `<figure class="mm-table"><figcaption>${labels[mode]}${answers ? " 모양의 한 가지 예" : mode === "count" ? "를 구해 보세요" : "가 되도록 수를 써 보세요"}</figcaption>${printSvg(renderSolveTable(problem.footprint, width, depth, options))}<p class="mm-result">${labels[mode]} <b>${answers ? problem.answer[mode] : ""}</b> 개</p>${answers ? `<p class="mm-equation">${sum} = ${problem.answer[mode]}</p>` : ""}</figure>`;
  }).join("");
  return `<article class="mm-problem" data-problem-id="${problem.id}"><h2>${index + 1}. <small>레벨 ${problem.level} · ${range ? "최대·최소 찾기" : "전체 개수 찾기"}</small></h2><div class="mm-given">${views.map(([label, grid]) => `<figure><figcaption>${label}</figcaption>${printSvg(renderViewGrid(grid))}</figure>`).join("")}</div><div class="mm-tables">${tables}</div>${answers ? `<p class="mm-explanation">${range ? "세 방향 모양은 그대로 두고 기둥 높이를 바꿉니다. 최대는 각 칸을 가능한 높게, 최소는 앞·옆의 가장 높은 기둥을 남기며 낮춥니다. 표 모양이 달라도 세 방향과 합계가 맞으면 됩니다." : "위의 칸마다 한 기둥이 있습니다. 앞·옆의 가장 높은 층수를 맞춘 뒤 기둥 수를 모두 더합니다."}</p>` : "<p class=\"mm-method\">아래 도움 칸은 앞에서, 오른쪽 도움 칸은 오른쪽 옆에서 읽어 써 보세요.</p>"}</article>`;
}

export function renderMinmaxPages(problems, root, { answers = false, quick = false } = {}) {
  root.replaceChildren();
  const perPage = quick ? 20 : 2;
  const pages = Math.ceil(problems.length / perPage);
  for (let page = 0; page < pages; page += 1) {
    const sheet = document.createElement("section");
    sheet.className = "sheet mm-sheet";
    const title = quick ? "빠른 정답" : answers ? "답안과 풀이" : "세 방향으로 찾는 최대·최소";
    const chunk = problems.slice(page * perPage, (page + 1) * perPage);
    sheet.innerHTML = `<header class="sheet-header"><div><span>GFIELD CUBE TOWN</span><h1>${title}</h1></div><span>${page + 1} / ${pages}</span></header>${quick ? `<ol class="mm-quick">${chunk.map((p, offset) => `<li><b>${page * perPage + offset + 1}.</b> ${p.mode === "range" ? `최대 ${p.answer.max}개 · 최소 ${p.answer.min}개` : `${p.answer.count}개`}</li>`).join("")}</ol>` : `<div class="mm-page-grid">${chunk.map((p, offset) => minmaxMarkup(p, page * perPage + offset, answers)).join("")}</div>`}<footer class="mm-page-footer">GFIELD · DOCSSAM'S MATH LAB</footer>`;
    root.append(sheet);
  }
}
