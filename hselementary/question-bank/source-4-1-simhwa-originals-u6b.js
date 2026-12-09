// 4-1 심화 6단원 두 번째 배치(인쇄 64~65쪽, PDF 68~69쪽) 원문.
// 숫자·기호·순서는 300dpi 원본 렌더와 대조했다. 계산 답은 별도 감사 코드로 검산한다.
(function (root) {
  "use strict";

  const P = text => `<p style="margin:0 0 8px;line-height:1.65;word-break:keep-all">${text}</p>`;
  const steps = (...lines) => lines.join("<br>");
  const mission = (number, text) => P(`<span data-u6b-mission="${number}" aria-label="Mission ${number}" style="display:inline-flex;width:1.25em;height:1.25em;align-items:center;justify-content:center;margin-right:.35em;border-radius:50%;background:#555;color:#fff;font-size:.9em;font-weight:700;line-height:1;vertical-align:-.12em">${number}</span>${text}`);
  const svgText = (x, y, value, size = 16, anchor = "middle", attrs = "") => `<text x="${x}" y="${y}" text-anchor="${anchor}" dominant-baseline="central" style="font-size:${size}px;font-family:inherit;fill:#222" ${attrs}>${value}</text>`;
  const figure = (viewBox, aria, body, maxWidth = 520, kind = "") => `<svg class="u6b-figure" viewBox="${viewBox}" style="display:block;width:100%;max-width:${maxWidth}px;height:auto;margin:8px auto" role="img" aria-label="${aria}" data-board-target="" data-u6b-kind="${kind}">${body}</svg>`;
  const frac = (a, b) => `<span class="math-fraction" role="img" aria-label="${b}분의 ${a}"><span>${a}</span><span>${b}</span></span>`;

  function conceptTable() {
    const data = [
      [1, 2, 5, 10, 17, 26],
      [4, 3, 6, 11, 18, 27],
      [9, 8, 7, 12, 19, 28],
      [16, 15, 14, 13, 20, 29],
      [25, 24, 23, 22, 21, 30],
      [36, 35, 34, 33, 32, 31]
    ];
    const x0 = 78, y0 = 42, cw = 41, ch = 31;
    let body = "";
    for (let col = 0; col < 6; col += 1) {
      body += svgText(x0 + cw * (col + .5), 17, `${col + 1}열`, 13, "middle", `data-u6b-col="${col + 1}"`);
    }
    for (let row = 0; row < 6; row += 1) {
      body += svgText(36, y0 + ch * (row + .5), `${row + 1}행`, 13, "middle", `data-u6b-row-label="${row + 1}"`);
      for (let col = 0; col < 6; col += 1) {
        const x = x0 + cw * col, y = y0 + ch * row;
        body += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="#fff" stroke="#444" stroke-width=".75"/>`;
        body += svgText(x + cw / 2, y + ch / 2, data[row][col], 15, "middle", `data-u6b-cell="${row + 1},${col + 1}"`);
      }
      body += svgText(x0 + cw * 6 + 12, y0 + ch * (row + .5), "…", 17, "middle", `data-u6b-row-dots="${row + 1}"`);
    }
    for (let col = 0; col < 6; col += 1) body += svgText(x0 + cw * (col + .5), y0 + ch * 6 + 13, "⋮", 17, "middle", `data-u6b-col-dots="${col + 1}"`);
    return figure("0 0 390 265", "1행부터 6행과 1열부터 6열까지의 표. 행별 수는 1 2 5 10 17 26; 4 3 6 11 18 27; 9 8 7 12 19 28; 16 15 14 13 20 29; 25 24 23 22 21 30; 36 35 34 33 32 31", body, 390, "concept-table");
  }

  function diagonalArray() {
    const rows = [
      ["1", "2", "4", "7", "11", "…"],
      ["3", "5", "8", "12", "…"],
      ["6", "9", "13", "…"],
      ["10", "14", "…"],
      ["15", "…"]
    ];
    const x0 = 142, dx = 46, y0 = 28, dy = 39;
    let body = `<defs><marker id="u6b-arrow" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M0 0L5 2.5L0 5Z" fill="#333"/></marker></defs>`;
    for (let row = 0; row < rows.length; row += 1) {
      const y = y0 + row * dy;
      body += svgText(8, y, ["첫째 줄", "둘째 줄", "셋째 줄", "넷째 줄", "다섯째 줄"][row], 14, "start", `data-u6b-row-label="${row + 1}"`);
      body += `<line x1="92" y1="${y}" x2="126" y2="${y}" stroke="#333" stroke-width=".8" marker-end="url(#u6b-arrow)"/>`;
      rows[row].forEach((value, col) => {
        const x = x0 + col * dx;
        body += svgText(x, y, value, 16, "middle", `data-u6b-array="${row + 1},${col + 1}"`);
      });
    }
    // 원문에서 같은 대각선의 다음 수를 가리키는 가는 화살표.
    for (let diagonal = 2; diagonal <= 5; diagonal += 1) {
      const count = diagonal - 1;
      for (let step = 0; step < count; step += 1) {
        const fromRow = step, fromCol = diagonal - step - 1;
        const toRow = step + 1, toCol = diagonal - step - 2;
        if (fromRow >= rows.length || toRow >= rows.length || !rows[fromRow][fromCol] || !rows[toRow][toCol]) continue;
        const x1 = x0 + fromCol * dx - 5, y1 = y0 + fromRow * dy + 10;
        const x2 = x0 + toCol * dx + 5, y2 = y0 + toRow * dy - 10;
        body += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#555" stroke-width=".75" marker-end="url(#u6b-arrow)"/>`;
      }
    }
    body += svgText(142, y0 + dy * 5, "⋮", 17, "middle", `data-u6b-continuation=""`);
    return figure("0 0 405 240", "자연수 배열: 첫째 줄 1 2 4 7 11, 둘째 줄 3 5 8 12, 셋째 줄 6 9 13, 넷째 줄 10 14, 다섯째 줄 15. 대각선 화살표와 이어짐 표시", body, 405, "diagonal-array");
  }

  function pascalTriangle() {
    const rows = [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1]];
    const xCenter = 250, y0 = 20, dy = 35, dx = 38;
    let body = "";
    rows.forEach((row, rowIndex) => {
      const y = y0 + rowIndex * dy;
      body += svgText(5, y, ["첫 번째 행", "두 번째 행", "세 번째 행", "네 번째 행", ""][rowIndex], 13, "start", `data-u6b-row-label="${rowIndex + 1}"`);
      const start = xCenter - ((row.length - 1) * dx) / 2;
      row.forEach((value, col) => {
        const x = start + col * dx;
        body += svgText(x, y, value, 17, "middle", `data-u6b-pascal="${rowIndex + 1},${col + 1}"`);
      });
    });
    body += svgText(14, y0 + dy * 4, "⋮", 18, "middle");
    body += svgText(xCenter, y0 + dy * 5, "⋮", 20, "middle", `data-u6b-pascal-continuation=""`);
    return figure("0 0 315 205", "수 배열: 첫 번째 행 1, 두 번째 행 1 1, 세 번째 행 1 2 1, 네 번째 행 1 3 3 1, 다음 행 1 4 6 4 1, 아래로 이어짐", body, 315, "pascal-triangle");
  }

  function spiralThirty() {
    const rows = [
      ["1", "4", "9", "16", "", ""],
      ["2", "3", "8", "15", "", ""],
      ["5", "6", "7", "14", "", ""],
      ["10", "11", "12", "13", "", ""],
      ["17", "18", "19", "…", "", ""],
      ["", "", "", "", "", ""]
    ];
    const x0 = 22, y0 = 18, cw = 34, ch = 31;
    let body = `<defs><marker id="u6b-arrow-small" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M0 0L5 2.5L0 5Z" fill="#333"/></marker></defs>`;
    for (let r = 0; r < 6; r += 1) {
      for (let c = 0; c < 6; c += 1) {
        const x = x0 + cw * c, y = y0 + ch * r;
        body += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="#fff" stroke="#555" stroke-width=".8"/>`;
        if (rows[r][c]) body += svgText(x + cw / 2, y + ch / 2, rows[r][c], 13, "middle", `data-u6b-grid="${r + 1},${c + 1}"`);
      }
    }
    body += svgText(x0 + cw * 6 + 17, y0 + ch * 2.5, "…", 17, "middle");
    for (let c = 0; c < 6; c += 1) body += svgText(x0 + cw * (c + .5), y0 + ch * 6 + 12, "⋮", 15, "middle");
    body += svgText(x0 + cw * 6 + 17, y0 + ch * 5.6, "⋮", 15, "middle");
    // 오른쪽 30칸과 아래 30칸은 원문처럼 끝부분만 그려 생략을 표시한다.
    const sideX = x0 + cw * 6 + 24, sideY = y0 + 4, stripW = 29, stripH = 22;
    for (let i = 0; i < 3; i += 1) body += `<rect x="${sideX}" y="${sideY + i * stripH}" width="${stripW}" height="${stripH}" fill="#fff" stroke="#555" stroke-width=".8"/>`;
    body += svgText(sideX + stripW / 2, sideY + stripH * 3 + 6, "⋮", 16, "middle");
    const sideBottom = sideY + stripH * 3 + 35;
    for (let i = 0; i < 3; i += 1) body += `<rect x="${sideX}" y="${sideBottom + i * stripH}" width="${stripW}" height="${stripH}" fill="#fff" stroke="#555" stroke-width=".8"/>`;
    body += `<path d="M${sideX + 36} ${sideY}h6v${sideBottom + stripH * 3 - sideY}h-6" fill="none" stroke="#555" stroke-width=".9"/>`;
    body += svgText(sideX + 65, sideY + 75, "30칸", 13, "start");
    const bottomY = y0 + ch * 6 + 22, bottomX = x0;
    for (let i = 0; i < 3; i += 1) body += `<rect x="${bottomX + i * cw}" y="${bottomY}" width="${cw}" height="27" fill="#fff" stroke="#555" stroke-width=".8"/>`;
    body += svgText(bottomX + cw * 3 + 17, bottomY + 14, "…", 17, "middle");
    const lastStart = bottomX + cw * 4 + 18;
    for (let i = 0; i < 3; i += 1) body += `<rect x="${lastStart + i * cw}" y="${bottomY}" width="${cw}" height="27" fill="#fff" stroke="#555" stroke-width=".8"/>`;
    body += svgText(bottomX + cw * 2.8, bottomY + 48, "30칸", 13, "middle");
    body += `<circle cx="${lastStart + cw * 2 + cw / 2}" cy="${bottomY + 13.5}" r="9" fill="#fff" stroke="#333" stroke-width=".8" data-u6b-end-circle=""/>`;
    body += svgText(lastStart + cw * 2 + cw / 2, bottomY + 13.5, "㉠", 12, "middle", `data-u6b-end=""`);
    return figure("0 0 405 325", "30칸씩인 정사각 표의 시작 부분과 마지막 행·열의 일부. 1 4 9 16, 2 3 8 15, 5 6 7 14, 10 11 12 13, 17 18 19, 오른쪽 끝과 아래 끝은 30칸이며 맨 끝 칸은 ㉠", body, 405, "spiral-thirty");
  }

  function hands() {
    const rightX = [384, 427, 470, 513, 556];
    const leftX = [284, 241, 198, 155, 112];
    const tips = [184, 132, 108, 128, 169];
    let body = "";
    const drawHand = (xs, name) => {
      const stroke = 'fill="none" stroke="#444" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"';
      const c = xs.reduce((sum, x) => sum + x, 0) / xs.length;
      const order = xs.map((x, i) => ({ x: c + (x - c) * 0.74, i })).sort((a, b) => a.x - b.x); // 숫자는 넓게, 손가락은 모아서
      const hw = 7.5; // 손가락 반 너비
      // 손가락: 가늘고 둥근 끝, 손가락 사이는 낮은 U자로 이어 손 모양을 만든다.
      order.forEach(({ x, i }, k) => {
        const top = tips[i];
        body += `<path d="M${x - hw} 258 V${top + hw} Q${x - hw} ${top} ${x} ${top} Q${x + hw} ${top} ${x + hw} ${top + hw} V258" ${stroke}/>`;
        if (k < order.length - 1) {
          const nx = order[k + 1].x;
          body += `<path d="M${x + hw} 258 Q${(x + nx) / 2} 268 ${nx - hw} 258" ${stroke}/>`;
        }
        body += `<circle cx="${x}" cy="${top + 15}" r="6.5" fill="#fff" stroke="#444" stroke-width=".9"/>`;
        body += svgText(x, top + 15.5, i + 1, 9.5, "middle");
      });
      const lo = order[0].x - hw, hi = order[order.length - 1].x + hw;
      // 손바닥 바깥 윤곽과 손목
      body += `<path d="M${lo} 258 C${lo - 8} 298 ${lo - 2} 332 ${lo + 14} 354 M${hi} 258 C${hi + 8} 298 ${hi + 2} 332 ${hi - 14} 354" ${stroke}/>`;
    };
    drawHand(leftX, "left"); drawHand(rightX, "right");
    body += svgText(198, 372, "왼손", 14, "middle", `data-u6b-hand="left"`);
    body += svgText(470, 372, "오른손", 14, "middle", `data-u6b-hand="right"`);
    const fingers = ["엄지", "검지", "가운데", "약지", "새끼"];
    const label = (x, y, n, finger, hand) => svgText(x, y, n, 12, "middle", `data-u6b-finger="${hand}-${finger}-${n}"`);
    // 각 손은 엄지에서 새끼손가락까지 갔다가 되돌아온다.
    const rightFirst = [[1, 9], [2, 8], [3, 7], [4, 6], [5]];
    const rightSecond = [[19, 27], [20, 26], [21, 25], [22, 24], [23]];
    const leftFirst = [[10, 18], [11, 17], [12, 16], [13, 15], [14]];
    const leftSecond = [[28, 36], [29, 35], [30, 34], [31, 33], [32]];
    for (let i = 0; i < 5; i += 1) {
      const top = tips[i];
      const [a, b] = rightFirst[i];
      body += label(rightX[i], top - 11, a, fingers[i], "right");
      if (b) body += label(rightX[i] + 10, top - 37, b, fingers[i], "right");
      const [c, d] = rightSecond[i];
      body += label(rightX[i] + 3, top - 78, c, fingers[i], "right");
      if (d) body += label(rightX[i] + 18, top - 104, d, fingers[i], "right");
      const [e, f] = leftFirst[i];
      body += label(leftX[i], top - 11, e, fingers[i], "left");
      if (f) body += label(leftX[i] - 10, top - 37, f, fingers[i], "left");
      const [g, h] = leftSecond[i];
      body += label(leftX[i] - 3, top - 78, g, fingers[i], "left");
      if (h) body += label(leftX[i] - 18, top - 104, h, fingers[i], "left");
    }
    return figure("0 0 650 385", "두 손의 손가락에 1부터 36까지를 차례대로 표시했다. 오른손 1부터 9, 왼손 10부터 18, 오른손 19부터 27, 왼손 28부터 36이며 각 손에서 엄지에서 새끼손가락까지 갔다가 되돌아온다", body, 650, "hands");
  }

  function mission1Triangle() {
    const rows = [
      ["1", "1"],
      ["1", "2", "1"],
      ["1", "4", "4", "1"],
      ["1", null, null, "6", "1"],
      ["1", "8", null, "20", "8", "1"],
      ["1", null, null, "50", "㉠", "10", "1"]
    ];
    const cx = 270, y0 = 25, dy = 43, dx = 44;
    let body = "";
    rows.forEach((row, rowIndex) => {
      const y = y0 + rowIndex * dy, start = cx - (row.length - 1) * dx / 2;
      row.forEach((value, col) => {
        const x = start + col * dx;
        if (value === null || value === "㉠") {
          body += `<rect x="${x - 19}" y="${y - 17}" width="38" height="34" fill="#fff" stroke="#222" stroke-width="1" data-u6b-triangle-slot="${rowIndex + 1},${col + 1}"/>`;
          if (value) body += svgText(x, y, value, 16, "middle", `data-u6b-target-symbol="㉠"`);
        } else body += svgText(x, y, value, 17, "middle", `data-u6b-triangle="${rowIndex + 1},${col + 1}"`);
      });
    });
    return figure("0 0 540 300", "삼각형 수 배열: 1 1; 1 2 1; 1 4 4 1; 1 빈칸 빈칸 6 1; 1 8 빈칸 20 8 1; 1 빈칸 빈칸 50 ㉠ 10 1", body, 540, "mission1-triangle");
  }

  function weekdays() {
    const days = ["일", "월", "화", "수", "목", "금", "토"];
    const rows = [
      [[1, 0], [2, 2], [3, 4], [4, 6]],
      [[7, 1], [6, 3], [5, 5]],
      [[8, 0], [9, 2], [10, 4], [11, 6]],
      [[14, 1], [13, 3], [12, 5]],
      [[15, 0], [16, 2], ["…", 4]]
    ];
    const x0 = 44, dx = 47, y0 = 34, dy = 39;
    let body = "";
    days.forEach((day, col) => {
      const x = x0 + dx * col;
      body += svgText(x, 15, day, 15, "middle", `data-u6b-weekday="${day}"`);
      body += `<line x1="${x - 12}" y1="24" x2="${x + 12}" y2="24" stroke="#333" stroke-width=".8"/>`;
    });
    rows.forEach((row, rowIndex) => row.forEach(([value, col]) => {
      body += svgText(x0 + dx * col, y0 + dy * rowIndex, value, 16, "middle", `data-u6b-day-entry="${rowIndex + 1},${col + 1}"`);
    }));
    return figure("0 0 395 235", "요일 머리글 일 월 화 수 목 금 토. 1은 일요일, 2 화요일, 3 목요일, 4 토요일, 7 월요일, 이어서 15 일요일, 16 화요일", body, 395, "weekdays");
  }

  function squareSpiral() {
    const grid = [
      [1, 2, 5, 10, 17, 26],
      [4, 3, 6, 11, 18, 27],
      [9, 8, 7, 12, 19, 28],
      [16, 15, 14, 13, 20, 29],
      [25, 24, 23, 22, 21, 30],
      [36, 35, 34, 33, 32, 31]
    ];
    const x0 = 55, y0 = 24, dx = 58, dy = 38;
    let body = "";
    // 원문처럼 세로 진행선과 각 아랫변의 왼쪽 진행선을 짧게 잇는다.
    for (let col = 2; col <= 6; col += 1) {
      for (let row = 1; row < col; row += 1) {
        const x = x0 + dx * (col - 1);
        body += `<line x1="${x}" y1="${y0 + dy * (row - 1) + 11}" x2="${x}" y2="${y0 + dy * row - 11}" stroke="#333" stroke-width=".65"/>`;
      }
    }
    for (let row = 2; row <= 6; row += 1) {
      for (let col = 1; col < row; col += 1) {
        const y = y0 + dy * (row - 1) + 11;
        body += `<line x1="${x0 + dx * (col - 1) + 10}" y1="${y}" x2="${x0 + dx * col - 10}" y2="${y}" stroke="#333" stroke-width=".65"/>`;
      }
    }
    for (let r = 0; r < 6; r += 1) {
      for (let c = 0; c < 6; c += 1) body += svgText(x0 + dx * c, y0 + dy * r, grid[r][c], 15, "middle", `data-u6b-square-cell="${r + 1},${c + 1}"`);
    }
    return figure("0 0 430 280", "6행 6열 정사각 나선 수 배열: 1 2 5 10 17 26; 4 3 6 11 18 27; 9 8 7 12 19 28; 16 15 14 13 20 29; 25 24 23 22 21 30; 36 35 34 33 32 31", body, 430, "square-spiral");
  }

  function triangularRows() {
    const rows = [[1], [2, 3], [4, 5, 6], [7, 8, 9, 10], [11, 12, 13, 14, 15]];
    const cx = 235, dx = 39, y0 = 28, dy = 38;
    let body = `<defs><marker id="u6b-row-arrow" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M0 0L5 2.5L0 5Z" fill="#333"/></marker></defs>`;
    rows.forEach((row, rowIndex) => {
      const y = y0 + rowIndex * dy, start = cx - (row.length - 1) * dx / 2;
      row.forEach((value, col) => body += svgText(start + dx * col, y, value, 17, "middle", `data-u6b-triangular-row="${rowIndex + 1},${col + 1}"`));
      body += `<line x1="${cx + 107}" y1="${y}" x2="${cx + 87}" y2="${y}" stroke="#333" stroke-width=".75" marker-end="url(#u6b-row-arrow)"/>`;
      body += svgText(352, y, ["첫번째 줄", "두 번째 줄", "세 번째 줄", "네 번째 줄", "다섯 번째 줄"][rowIndex], 13, "start", `data-u6b-row-label="${rowIndex + 1}" font-weight="700"`);
    });
    body += svgText(cx, y0 + dy * 5 + 3, "⋮", 18, "middle");
    return figure("0 0 445 235", "삼각형 배열: 첫째 줄 1, 둘째 줄 2 3, 셋째 줄 4 5 6, 넷째 줄 7 8 9 10, 다섯째 줄 11 12 13 14 15", body, 445, "triangular-rows");
  }

  function diagonalNaturalArray() {
    const rows = [
      [1, 2, 4, 7, 11, 16, "…"],
      [3, 5, 8, 12, 17, "…"],
      [6, 9, 13, 18, "…"],
      [10, 14, 19, "…"],
      [15, 20, "…"],
      [21, "…"]
    ];
    const cx = 270, dx = 45, y0 = 24, dy = 36;
    let body = "";
    rows.forEach((row, rowIndex) => {
      const start = 175;
      row.forEach((value, col) => body += svgText(start + dx * col, y0 + dy * rowIndex, value, 17, "middle", `data-u6b-diagonal="${rowIndex + 1},${col + 1}" font-weight="700"`));
    });
    body += svgText(175, y0 + dy * 6, "⋮", 18, "middle");
    return figure("0 0 540 255", "삼각 배열: 1 2 4 7 11 16; 3 5 8 12 17; 6 9 13 18; 10 14 19; 15 20; 21; 이어짐", body, 540, "diagonal-natural-array");
  }

  function xylophone() {
    const notes = ["낮은 도", "레", "미", "파", "솔", "라", "시", "높은 도"];
    const x0 = 20, y0 = 24, w = 54, h = 92, skew = 18;
    let body = "";
    for (let i = 0; i < 8; i += 1) {
      const x = x0 + i * 53;
      body += `<polygon points="${x + skew},${y0} ${x + w + skew},${y0 + 5} ${x + w},${y0 + h} ${x},${y0 + h - 5}" fill="#fff" stroke="#444" stroke-width=".85" data-u6b-key="${i + 1}"/>`;
      body += `<ellipse cx="${x + 37}" cy="${y0 + 13}" rx="4.2" ry="2.5" fill="#fff" stroke="#444" stroke-width=".7"/>`;
      body += `<ellipse cx="${x + 28}" cy="${y0 + h - 14}" rx="4.2" ry="2.5" fill="#fff" stroke="#444" stroke-width=".7"/>`;
      const parts = notes[i].split(" ");
      if (parts.length === 2) {
        body += svgText(x + 28, y0 + 56, parts[0], 10, "middle", `data-u6b-note="${i + 1}"`);
        body += svgText(x + 28, y0 + 68, parts[1], 11, "middle", `data-u6b-note="${i + 1}"`);
      } else body += svgText(x + 28, y0 + 63, notes[i], 12, "middle", `data-u6b-note="${i + 1}"`);
    }
    // 원문의 채와 둥근 머리.
    body += `<line x1="225" y1="68" x2="350" y2="4" stroke="#444" stroke-width="3"/><circle cx="217" cy="72" r="15" fill="#ddd" stroke="#444" stroke-width="1"/>`;
    const routeRows = [
      ["도", "→", "레", "→", "미", "→", "파", "→", "솔", "→", "라", "→", "시", "→", "도"],
      ["도", "←", "레", "←", "미", "←", "파", "←", "솔", "←", "라", "←", "시", "↙"],
      ["↘", "레", "→", "미", "→", "파", "→", "솔", "→", "라", "→", "시", "→", "도"]
    ];
    routeRows.forEach((row, index) => {
      const y = 148 + index * 24;
      body += svgText(12, y, row.join(" "), 12, "start", `data-u6b-route="${index + 1}"`);
    });
    body += svgText(365, 222, "… ↙", 14, "middle", `data-u6b-route-end=""`);
    return figure("0 0 465 245", "낮은 도, 레, 미, 파, 솔, 라, 시, 높은 도의 8개 건반. 아래에는 도에서 높은 도까지 오른쪽으로, 되돌아 왼쪽으로, 다시 오른쪽으로 이어지는 화살표가 있다", body, 465, "xylophone");
  }

  const out = {};
  const put = (suffix, item) => {
    item.prompt = `<div class="simhwa-u6b-original">${item.prompt}</div>`;
    out[`4-1-u6-${suffix}`] = item;
  };

  // 개념탐구 2: [행, 열]로 나타낸 사각 나선 표.
  put("t2", {
    prompt: `<div style="max-width:780px;margin:4px auto;border:1px solid #555"><div style="display:grid;grid-template-columns:130px 1fr;border-bottom:1px solid #777"><b style="padding:4px 7px;background:#e6e6e6">개념탐구 2</b><b style="padding:4px 7px">여러 가지 배열에서 수들의 규칙</b></div><div style="padding:8px 10px"><div class="u6b-concept-layout"><div>${P("다음 표는 어떤 규칙에 따라 수를 나열한 것이다. 이 표에서 3행 4열의 수는 12이고, [3, 4]=12와 같이 나타내기로 할 때, 다음 물음에 답하여라.")}${P("(1) [10, 10]을 구하여라.")}${P("(2) [4, 9]와 [9, 4]의 차를 구하여라.")}${P("(3) 150의 위치를 기호로 나타내어라.")}</div>${conceptTable()}</div></div></div>`,
    answer: "91, 10, [6, 13]",
    solution: steps(
      "행과 열 가운데 큰 수를 n이라고 하면, n번째 사각 테두리는 (n−1)²+1부터 n²까지예요.",
      "행이 열보다 크지 않으면 [r, c]=(c−1)²+r이고, 행이 열보다 크면 [r, c]=r²−c+1이에요.",
      "[10, 10]=9²+10=91이에요.",
      "[4, 9]=8²+4=68, [9, 4]=9²−4+1=78이므로 차는 78−68=10이에요.",
      "12²=144<150≤169=13²이고 150−144=6이므로 150의 위치는 [6, 13]이에요."
    )
  });

  // 예제 2-1: 오른쪽 삼각 배열의 8번째 줄, 5번째 수.
  put("t2-2", {
    prompt: P("일정한 규칙에 따라 오른쪽과 같이 수들을 나열할 때, 위에서부터 8번째 줄 5번째 수를 구하여라.") + diagonalArray(),
    answer: "74",
    solution: steps(
      "대각선으로 내려가는 수는 1, 2, 3, 4, …씩 차례로 놓여요.",
      "8번째 줄 5번째 수는 8+5−1=12번째 대각선에 있어요.",
      "앞의 11개 대각선에는 1+2+…+11=66개가 있어요.",
      "12번째 대각선에서 8번째에 놓인 수는 66+8=74예요."
    )
  });

  // 예제 2-2: 파스칼 삼각형의 2000번째 줄 왼쪽 세 번째 수.
  put("t2-3", {
    prompt: P("오른쪽 그림에서 일정한 규칙을 따라 수를 배열하였다. 위에서 2000번째 행의 왼쪽에서부터 세 번째 수는 무엇인가?") + pascalTriangle(),
    answer: "1997001",
    solution: steps(
      "각 줄의 수는 바로 위 두 수를 더해 만들어요.",
      "왼쪽에서 세 번째 수는 셋째 줄에서 1, 넷째 줄에서 3, 다섯째 줄에서 6으로 늘어요.",
      "2000번째 줄의 세 번째 수는 1+2+…+1998이에요.",
      "1998×1999÷2=1,997,001이므로 답은 1,997,001이에요."
    )
  });

  // 예제 2-3: 30×30 사각 나선 표의 마지막 줄 오른쪽 끝.
  put("t2-4", {
    prompt: P("가로 30칸, 세로 30칸으로 그려진 표에 오른쪽과 같이 이 수를 차례로 써넣으려고 한다. 오른쪽 끝 맨 마지막 줄인 ㉠에 알맞은 수를 구하여라.") + spiralThirty(),
    answer: "871",
    solution: steps(
      "한 바깥 테두리가 끝날 때마다 테두리 한 변의 길이만큼인 수가 늘어나요.",
      "30×30 표의 마지막 테두리는 29²+1부터 30²까지예요.",
      "마지막 줄의 오른쪽 끝은 오른쪽 아래 모서리이므로 30²−30+1=871이에요.",
      "따라서 ㉠에 알맞은 수는 871이에요."
    )
  });

  // 예제 2-4: 양손 손가락에 수를 차례로 놓는다.
  put("t2-5", {
    prompt: P("오른쪽 그림과 같이 손가락으로 수를 세고 있다. 103은 어느 손 몇 번 손가락으로 세어지는가?") + hands(),
    answer: "왼손 4번째 손가락(약지)",
    solution: steps(
      "오른손 손가락을 왕복하며 1부터 9까지 세고, 이어서 왼손 손가락을 왕복하며 10부터 18까지 세어요.",
      "두 손을 한 번씩 세면 18개 수가 한 묶음이에요.",
      "103=18×5+13이므로 왼손 순서에서 13번째예요.",
      "왼손은 엄지부터 세어 10, 11, 12, 13이므로 네 번째 손가락인 약지예요."
    )
  });

  // Mission 1: 삼각형 배열의 빈칸과 ㉠.
  put("t2-6", {
    prompt: mission(1, "다음 그림은 어떤 규칙에 따라 수를 삼각형 모양으로 나열한 것이다. ㉠에 알맞은 수를 구하여라.") + mission1Triangle(),
    answer: "34",
    solution: steps(
      "각 수는 바로 위 왼쪽 수와 바로 위 오른쪽 수, 두 줄 위의 왼쪽 수를 더해 만들어요.",
      "넷째 줄은 1, 6, 10, 6, 1이고 다섯째 줄은 1, 8, 20, 20, 8, 1이에요.",
      "㉠은 다섯째 줄의 20과 8, 두 줄 위 넷째 줄의 6을 더한 수예요.",
      "20+8+6=34이므로 ㉠=34예요."
    )
  });

  // Mission 2: 일요일부터 시작하는 7요일 배열.
  put("t2-7", {
    prompt: mission(2, "다음과 같이 규칙적으로 수를 써나갈 때, 300은 어느 요일 아래에 쓰이는가?") + weekdays(),
    answer: "수요일",
    solution: steps(
      "수는 1부터 7개씩 한 묶음으로 요일 아래에 놓이고, 다음 묶음은 다시 일요일부터 시작해요.",
      "300을 7로 나누면 42묶음 뒤에 6개가 남아요.",
      "일요일부터 세어 여섯째 요일은 수요일이에요."
    )
  });

  // Mission 3: 사각 나선 표에서 10번째 줄 왼쪽 13번째 수.
  put("t2-8", {
    prompt: mission(3, "자연수를 다음 표와 같이 일정한 규칙으로 배열하였다. 위에서 시작하여 10번째, 왼쪽에서부터 13번째 수는 얼마인가?") + squareSpiral(),
    answer: "154",
    solution: steps(
      "13번째 열이 10번째 행보다 크므로 그 칸은 13번째 사각 테두리의 위쪽 변에 있어요.",
      "앞의 12개 테두리에는 12²=144개가 있어요.",
      "그 테두리의 위에서 10번째 칸은 144+10=154예요."
    )
  });

  // Mission 4: 삼각형으로 수를 늘어놓은 12번째 줄의 오른쪽 끝.
  put("t2-9", {
    prompt: mission(4, "아래와 같이 수를 늘어놓았을 때, 12번째 줄의 가장 오른쪽에 있는 수는 얼마인가?") + triangularRows(),
    answer: "78",
    solution: steps(
      "첫째 줄에 1개, 둘째 줄에 2개처럼 줄마다 하나씩 더 놓아요.",
      "12번째 줄의 가장 오른쪽 수까지는 1+2+…+12개의 수가 놓여요.",
      "1+2+…+12=12×13÷2=78이므로 답은 78이에요."
    )
  });

  // Mission 5: 삼각 대각 배열에서 200의 줄과 위치.
  put("t2-10", {
    prompt: mission(5, "자연수를 다음과 같이 배열하였다. 9는 3번째 줄에 2번째 위치에 배열되었다. 200은 몇 번째 줄 몇 번째 위치에 배열되는가?") + diagonalNaturalArray(),
    answer: "10번째 줄 11번째 위치",
    solution: steps(
      "대각선마다 들어 있는 수의 개수는 1개, 2개, 3개, …로 늘어요.",
      "처음 19개 대각선에는 1+2+…+19=190개가 있어요.",
      "200−190=10이므로 200은 20번째 대각선의 10번째 수예요.",
      "20번째 대각선에서 10번째 수는 10번째 줄 11번째 위치예요."
    )
  });

  // Mission 6: 8개 건반을 왕복하며 500번째 계명을 찾는다.
  put("t2-11", {
    prompt: mission(6, "8개의 건반으로 된 실로폰을 다음과 같은 방법으로 치려고 한다. 이와 같은 방법으로 실로폰을 계속 친다면 500번째로 치게 되는 건반의 계명을 써라.") + xylophone(),
    answer: "라",
    solution: steps(
      "낮은 도에서 높은 도까지 8개 건반을 친 뒤, 끝 건반은 다시 치지 않고 되돌아가요.",
      "도에서 높은 도까지 8번, 높은 도에서 낮은 도 직전까지 6번 치면 14번마다 같은 흐름이 반복돼요.",
      "500=14×35+10이므로 500번째는 한 묶음의 열 번째 건반이에요.",
      "열 번째는 라이므로 답은 라예요."
    )
  });

  const target = root.HSE_SIMHWA41_ORIGINALS = root.HSE_SIMHWA41_ORIGINALS || {};
  for (const [key, value] of Object.entries(out)) {
    Object.defineProperty(target, key, {
      configurable: true,
      enumerable: true,
      value
    });
  }
})(window);
