// 2026-12-02 5-2 심화 3단원 뒤쪽 유형 변형 문항(pool 1·2) — 넓이를 반으로 나누는 직선 그리기(8단원 개념탐구 8, Mission 2).
// 두 직사각형(평행사변형)의 중심을 지나는 직선은 각 도형의 넓이를 반으로 나누므로 전체도 반으로 나뉜다. 원문과 같은 그림 양식에서 치수만 바꾼다.
(function (root) {
  "use strict";
  const registry = root.HSE_U3B_VARIANTS;
  if (!registry) return;
  const xy = ([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`;
  const center = pts => [pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length];
  const lineAtX = (a, b, x) => [x, a[1] + (b[1] - a[1]) / (b[0] - a[0]) * (x - a[0])];
  const lineAtY = (a, b, y) => [a[0] + (b[0] - a[0]) / (b[1] - a[1]) * (y - a[1]), y];
  // 개념탐구 8: 계단 모양 = 왼쪽 직사각형 + 오른쪽 직사각형(오른쪽이 더 높다)
  function stair(stepX, stepY) {
    const outline = [[20, stepY], [stepX, stepY], [stepX, 20], [452, 20], [452, 356], [20, 356]];
    const centers = [center([[20, stepY], [stepX, stepY], [stepX, 356], [20, 356]]), center([[stepX, 20], [452, 20], [452, 356], [stepX, 356]])];
    const cut = [lineAtX(centers[0], centers[1], 20), lineAtX(centers[0], centers[1], 452)];
    return { outline, centers, cut, stepX };
  }
  function stairFigure(m, solved) {
    return `<svg viewBox="0 0 472 376" role="img" aria-label="모든 각이 직각인 계단 모양 도형${solved ? ', 두 직사각형의 중심을 잇는 넓이 이등분선' : ''}" style="display:block;width:100%;max-width:472px;height:auto;margin:8px auto" xmlns="http://www.w3.org/2000/svg"><polygon points="${m.outline.map(xy).join(' ')}" fill="#fff" stroke="#191511" stroke-width="3" stroke-linejoin="round"/>${solved ? `<path d="M${m.stepX} ${m.outline[0][1]} V356" stroke="#777" stroke-width="1.5" stroke-dasharray="5 5" fill="none"/><line data-bisector="true" x1="${m.cut[0][0]}" y1="${m.cut[0][1]}" x2="${m.cut[1][0]}" y2="${m.cut[1][1]}" stroke="#191511" stroke-width="3"/>${m.centers.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#191511"/>`).join('')}` : ''}</svg>`;
  }
  const stairPrompt = f => `<p>다음 그림은 모든 각이 직각인 도형입니다. 이 도형의 넓이를 정확히 반으로 나누는 하나의 직선을 그어 보세요. 나누어진 모양은 달라도 괜찮습니다.</p>${f}`;
  const stairSolution = "<ol><li>계단의 안쪽 꼭짓점에서 아래로 선을 그어 도형을 두 직사각형으로 나눕니다. 이 보조선은 풀이 그림의 점선입니다.</li><li>두 직사각형의 대각선을 각각 그어 중심을 찾고, 두 중심을 지나는 하나의 직선을 긋습니다.</li><li>직사각형의 중심을 지나는 직선은 그 직사각형의 넓이를 반으로 나눕니다. 따라서 두 직사각형의 넓이를 합친 전체 도형도 정확히 반으로 나뉩니다. 그림은 가능한 답의 한 가지입니다.</li></ol>";
  const stairs = [stair(200, 100), stair(300, 200)];
  registry.add("5-2-u3-e8-exploration-8-original", stairs.map(m => ({ prompt: stairPrompt(stairFigure(m, false)), solution: stairSolution, answer: "풀이 그림 참고", answerVisual: stairFigure(m, true) })));
  // Mission 2: 평행사변형(위) + 직사각형(아래)
  function composite(x0, x1, yb, skew) {
    const outline = [[x0 + skew, 20], [x1 + skew, 20], [x1, yb], [x1, 400], [x0, 400], [x0, yb]];
    const centers = [center([[x0 + skew, 20], [x1 + skew, 20], [x1, yb], [x0, yb]]), center([[x0, yb], [x1, yb], [x1, 400], [x0, 400]])];
    const cut = [lineAtY(centers[0], centers[1], 20), lineAtY(centers[0], centers[1], 400)];
    return { outline, centers, cut, x0, x1, yb };
  }
  function compositeFigure(m, solved) {
    return `<svg viewBox="0 0 540 420" role="img" aria-label="평행사변형과 직사각형을 붙여 만든 도형${solved ? ', 두 도형의 중심을 지나는 넓이 이등분선' : ''}" style="display:block;width:100%;max-width:380px;height:auto;margin:8px auto" xmlns="http://www.w3.org/2000/svg"><polygon points="${m.outline.map(xy).join(' ')}" fill="#fff" stroke="#191511" stroke-width="3" stroke-linejoin="round"/><path d="M${m.x0} ${m.yb} H${m.x1}" stroke="#191511" stroke-width="2" fill="none"/>${solved ? `<line data-bisector="true" x1="${m.cut[0][0]}" y1="${m.cut[0][1]}" x2="${m.cut[1][0]}" y2="${m.cut[1][1]}" stroke="#191511" stroke-width="3"/>${m.centers.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#191511"/>`).join('')}` : ''}</svg>`;
  }
  const compPrompt = f => `<p>다음은 평행사변형과 직사각형을 붙여서 만든 도형입니다. 하나의 직선을 그어 이 도형을 넓이가 같은 두 개의 도형으로 나누어 보세요.</p>${f}`;
  const compSolution = "<ol><li>두 도형이 만나는 곳에 보조선을 긋고, 평행사변형과 직사각형의 대각선 교점을 각각 찾습니다.</li><li>두 교점을 지나는 하나의 직선을 긋습니다. 풀이 그림의 점선은 보조선이고 실선이 넓이를 나누는 선입니다.</li><li>각 도형은 중심을 지나는 직선에 의해 넓이가 반으로 나뉘므로, 두 도형을 합친 전체의 넓이도 반으로 나뉩니다. 그림은 가능한 답의 한 가지입니다.</li></ol>";
  const comps = [composite(20, 360, 160, 100), composite(140, 480, 200, -120)];
  registry.add("5-2-u3-e8-mission-2-original", comps.map(m => ({ prompt: compPrompt(compositeFigure(m, false)), solution: compSolution, answer: "풀이 그림 참고", answerVisual: compositeFigure(m, true) })));
})(typeof window !== "undefined" ? window : globalThis);
