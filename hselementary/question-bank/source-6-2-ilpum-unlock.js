/* 일품 6-2: 잠겨 있던 문항 10개를 원본을 확대해 다시 읽고 연다. 앞 파일이 만든 같은 키를 덮어쓴다(단원·쪽·이름표는 그대로 쓴다). */
(function () {
  "use strict";
  const R = window.HSE_ILPUM62 = window.HSE_ILPUM62 || {};
  const INK = "#222", GRAY = "#d4d4d4";
  const f = n => Math.round(n * 100) / 100;
  const p = s => `<p>${s}</p>`;
  const fr = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const mx = (w, n, d) => `<span class="math-mixed-number" role="img" aria-label="${w}과 ${d}분의 ${n}"><span>${w}</span>${fr(n, d)}</span>`;
  const sv = (w, h, label, body, max) => `<svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:${max || w}px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="${INK}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const T = (x, y, s, fs = 13, anchor = "middle") => `<text x="${f(x)}" y="${f(y)}" font-size="${fs}" text-anchor="${anchor}" fill="#111" stroke="none" font-weight="400">${s}</text>`;
  const path = (d, o = "") => `<path d="${d}"${o ? " " + o : ""}/>`;
  const dash = 'stroke-width="0.9" stroke-dasharray="3 2.4"';
  const dot = (x, y, r = 2.6) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${INK}" stroke="none"/>`;
  const white = (x, y, w, h) => `<rect x="${f(x)}" y="${f(y)}" width="${w}" height="${h}" fill="#fff" stroke="none"/>`;
  // 그림 안의 대분수·분수(왼쪽 끝 x, 분수선 높이 y). 반환 뒤 단위까지 쓴다
  const fracText = (x, y, whole, n, d, unit) => {
    let b = "", at = x;
    if (whole) { b += T(at, y + 4.6, whole, 13.5, "start"); at += 8.5; }
    const w = String(d).length * 7 + 4;
    b += T(at + w / 2, y - 3.4, n, 12) + path(`M${f(at)} ${y}H${f(at + w)}`, 'stroke-width="0.9"') + T(at + w / 2, y + 11.6, d, 12);
    return b + T(at + w + 3, y + 4.6, unit, 13, "start");
  };
  const open = (id, data) => {
    if (!R[id]) { console.warn("잠금 해제 대상 없음", id); return; }
    const { hold, holdReason, ...rest } = R[id];
    R[id] = Object.assign(rest, data);
  };

  /* ---------- 1단원 ---------- */
  open("6-2i-u1-p93-practice-36", {
    prompt: p("등산로를 따라 걸은 거리가 아래의 그림과 같을 때, 산의 정상까지 올라가는 데 걸은 거리는 정상에서 내려가는 데 걸은 거리의 몇 배인가요?")
      + sv(330, 172, "정상까지 올라간 길과 정상에서 내려온 길의 거리를 나타낸 그림",
        path("M34 148L198 46L245 148") + path("M34 148H245", 'stroke-width="1.1" stroke-dasharray="7 4"')
        + path("M34 148Q78 38 198 46", dash) + path("M198 46Q254 62 238 133", dash)
        + white(56, 56, 62, 32) + fracText(60, 72, "2", "5", "8", "km") + white(232, 62, 72, 32) + fracText(234, 78, "1", "5", "24", "km")
        + dot(238, 133, 1.8) + dot(245, 148, 1.8) + dot(34, 148, 1.8) + path("M243 134H262", 'stroke-width="0.9"') + fracText(266, 134, "", "1", "4", "km")
        + T(198, 38, "정상", 13) + T(108, 141, "올라간 길", 12) + path("M106 124L134 107M127.5 107.4L134 107L131 112.6", 'stroke-width="1.2"')
        + T(186, 90, "내려온", 12) + T(192, 105, "길", 12) + path("M206 104L216 126M210.4 122.4L216 126L217 119.4", 'stroke-width="1.2"'), 380),
    answer: `${mx(1, 4, 5)}배`,
    solution: p(`내려가는 데 걸은 거리는 ${mx(1, 5, 24)} + ${fr(1, 4)} = ${mx(1, 5, 24)} + ${fr(6, 24)} = ${mx(1, 11, 24)} (km)입니다.`)
      + p(`올라가는 데 걸은 거리는 ${mx(2, 5, 8)} km이므로 ${mx(2, 5, 8)} ÷ ${mx(1, 11, 24)} = ${fr(21, 8)} ÷ ${fr(35, 24)} = ${fr(21, 8)} × ${fr(24, 35)} = ${fr(9, 5)} = ${mx(1, 4, 5)} (배)입니다.`),
    similarOf: "6-2-u1-e1-mission-4"
  });
  open("6-2i-u1-p100-practice-83", {
    prompt: p(`세빈이는 가지고 있던 돈의 ${fr(3, 4)}으로 준비물을 사고, 남은 돈의 ${fr(2, 7)}를 저금하였습니다. 또, 저금하고 남은 돈의 ${fr(2, 5)}로 도화지를 샀더니 600원이 남았습니다. 세빈이가 처음에 가지고 있던 돈은 얼마인가요?`),
    answer: "5600원",
    solution: p(`준비물을 사고 남은 돈은 처음 돈의 1 − ${fr(3, 4)} = ${fr(1, 4)}입니다.`)
      + p(`저금하고 남은 돈은 처음 돈의 ${fr(1, 4)} × (1 − ${fr(2, 7)}) = ${fr(1, 4)} × ${fr(5, 7)} = ${fr(5, 28)}입니다.`)
      + p(`도화지를 사고 남은 돈은 처음 돈의 ${fr(5, 28)} × (1 − ${fr(2, 5)}) = ${fr(5, 28)} × ${fr(3, 5)} = ${fr(3, 28)}입니다.`)
      + p(`처음 돈의 ${fr(3, 28)}이 600원이므로 처음에 가지고 있던 돈은 600 ÷ ${fr(3, 28)} = 600 × ${fr(28, 3)} = 5600(원)입니다.`),
    similarOf: "6-2-u1-e5-mission-3"
  });

  /* ---------- 3단원 29쪽 개념탐구 1 ---------- */
  {
    // 행은 뒷줄부터 앞줄, 열은 왼쪽부터. 원본 그림에 등각 격자를 겹쳐 모서리가 모두 맞는 것을 확인했다.
    const seen = [[0, 3, 0], [0, 2, 1], [0, 0, 1], [2, 1, 2]], total = H => H.flat().reduce((a, b) => a + b, 0);
    const most = [[2, 0, 0], [1, 3, 0], [0, 2, 1], [0, 1, 1], [2, 1, 2]];
    if (total(seen) !== 12 || total(most) !== 16) throw new Error("p29 개념탐구 1 계산 불일치");
    const u = 30, P = (r, c, z) => [16 + (c + (4 - r)) * u * 0.866, 130 + (c - (4 - r)) * u * 0.42 - z * u];
    const cubes = [];
    seen.forEach((row, r) => row.forEach((h, c) => { for (let z = 0; z < h; z++) cubes.push([r, c, z]); }));
    cubes.sort((a, b) => (a[0] + a[1] + a[2]) - (b[0] + b[1] + b[2]));
    const face = (pts, fill) => path("M" + pts.map(q => { const s = P(...q); return f(s[0]) + " " + f(s[1]); }).join("L") + "Z", `fill="${fill}" stroke-width="1.1"`);
    const body = cubes.map(([r, c, z]) => face([[r + 1, c, z], [r + 1, c + 1, z], [r + 1, c + 1, z + 1], [r + 1, c, z + 1]], "#e4e4e4")
      + face([[r, c + 1, z], [r + 1, c + 1, z], [r + 1, c + 1, z + 1], [r, c + 1, z + 1]], "#b0b0b0")
      + face([[r, c, z + 1], [r + 1, c, z + 1], [r + 1, c + 1, z + 1], [r, c + 1, z + 1]], "#ffffff")).join("");
    const table = H => `<div style="display:flex;justify-content:center;margin:6px 0"><table style="border-collapse:collapse;font-size:15px">${H.map(row => `<tr>${row.map(v => `<td style="border:${v ? "1px solid #333" : "0"};width:28px;height:28px;text-align:center">${v || ""}</td>`).join("")}</tr>`).join("")}</table></div>`;
    open("6-2i-u3-p29-exploration-1", {
      prompt: p("오른쪽 그림은 쌓기나무를 쌓아서 만든 모양을 한 방향에서 본 것입니다. 사용된 쌓기나무의 개수는 몇 개인가요?")
        + sv(190, 178, "쌓기나무로 쌓은 모양을 한 방향에서 본 그림", body, 230),
      answer: "하나로 정할 수 없습니다. 가장 적을 때 12개, 가장 많을 때 16개",
      solution: p("보이는 기둥마다 쌓은 개수를 위에서 본 칸에 쓰면 다음과 같습니다(위쪽이 뒷줄).") + table(seen)
        + p("위층 쌓기나무 아래에는 반드시 쌓기나무가 있으므로 3 + 2 + 1 + 1 + 2 + 1 + 2 = 12(개)는 꼭 필요합니다.")
        + p("앞의 쌓기나무에 완전히 가려진 자리에는 쌓기나무가 더 있어도 이 방향에서는 보이지 않습니다. 가운데 빈 칸에 1개, 뒤쪽 왼쪽 자리에 1개와 2개까지 더 놓을 수 있습니다.") + table(most)
        + p("따라서 가장 적을 때 12개, 가장 많을 때 12 + 1 + 1 + 2 = 16(개)이고, 한 방향에서 본 그림만으로는 개수를 하나로 정할 수 없습니다. 위, 앞, 옆에서 본 모양을 함께 알아야 합니다."),
      similarOf: "6-2s-u3-t21"
    });
  }

  /* ---------- 5단원 ---------- */
  {
    // 91: 한 변 12 cm 정사각형 안의 바람개비. 큰 사분원(반지름 6)과 작은 반원(반지름 3)
    const k = 13, cx = 92, cy = 92, X = v => f(cx + v * k), Y = v => f(cy + v * k), r6 = 6 * k, r3 = 3 * k;
    const arm = s => `M${X(-6 * s)} ${cy}A${r6} ${r6} 0 0 1 ${cx} ${Y(-6 * s)}A${r3} ${r3} 0 0 1 ${cx} ${cy}A${r3} ${r3} 0 0 0 ${X(-6 * s)} ${cy}Z`;
    const sq = (x, y, dx, dy) => path(`M${f(x + dx * 10)} ${f(y)}V${f(y + dy * 10)}H${f(x)}`, 'stroke-width="0.9"');
    open("6-2i-u5-p162-practice-91", {
      name: "바람개비 모양에서 색칠한 부분의 넓이",
      prompt: p("오른쪽 그림에서 색칠한 부분의 넓이를 구하세요. (원주율: 3.14)")
        + sv(236, 206, "한 변이 12 cm인 정사각형 안의 바람개비 모양",
          path(arm(1), `fill="${GRAY}"`) + path(arm(-1), `fill="${GRAY}"`)
          + `<rect x="${X(-6)}" y="${Y(-6)}" width="${12 * k}" height="${12 * k}"/>` + path(`M${X(-6)} ${cy}H${X(6)}M${cx} ${Y(-6)}V${Y(6)}`, 'stroke-width="1.2"')
          + dot(X(-3), cy) + dot(X(3), cy) + dot(cx, Y(-3)) + dot(cx, Y(3))
          + sq(X(-6), Y(-6), 1, 1) + sq(X(6), Y(-6), -1, 1) + sq(X(-6), Y(6), 1, -1) + sq(X(6), Y(6), -1, -1)
          + path(`M${X(6) + 3} ${Y(-6)}Q${X(6) + 32} ${cy} ${X(6) + 3} ${Y(6)}`, dash) + white(X(6) + 4, cy - 9, 42, 18) + T(X(6) + 25, cy + 4.6, "12 cm")
          + path(`M${X(-6)} ${Y(6) + 3}Q${cx} ${Y(6) + 32} ${X(6)} ${Y(6) + 3}`, dash) + white(cx - 22, Y(6) + 8, 44, 17) + T(cx, Y(6) + 21.5, "12 cm"), 260),
      answer: "56.52 cm<sup>2</sup>",
      solution: p("색칠한 두 부분은 모양과 크기가 같으므로 위쪽 한 부분의 넓이를 구해 2배 합니다.")
        + p("위쪽 색칠한 부분은 반지름이 12÷2 = 6 (cm)인 사분원에서 반지름이 6÷2 = 3 (cm)인 반원을 빼고, 오른쪽으로 나온 반지름 3 cm인 반원을 더한 것입니다. 뺀 반원과 더한 반원의 넓이가 같으므로 옮겨 붙이면 사분원의 넓이와 같습니다.")
        + p("따라서 색칠한 부분의 넓이는 반지름이 6 cm인 사분원 2개의 넓이와 같은 6×6×3.14÷4×2 = 56.52 (cm²)입니다."),
      similarOf: "6-2-u5-e4-mission-4"
    });
  }
  {
    const cx = 86, cy = 78, r = 62, w = 3 * r;
    open("6-2i-u5-p163-practice-104", {
      name: "원과 직사각형의 넓이가 같을 때 변 ㄴㄷ의 길이",
      prompt: p("다음 그림에서 원의 넓이와 직사각형 ㄱㄴㄷㄹ의 넓이가 같을 때 변 ㄴㄷ의 길이를 구하세요. (원주율: 3)")
        + sv(300, 164, "원의 중심을 한 꼭짓점으로 하는 직사각형과 원",
          `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${GRAY}"/><rect x="${cx}" y="${cy}" width="${w}" height="${r}" fill="${GRAY}"/><circle cx="${cx}" cy="${cy}" r="${r}"/>`
          + dot(cx, cy) + T(cx - 10, cy + 4, "ㄱ") + T(cx, cy + r + 16, "ㄴ") + T(cx + w + 4, cy + r + 16, "ㄷ") + T(cx + w + 4, cy - 6, "ㄹ") + T(cx + r / 2, cy - 7, "10 cm"), 340),
      answer: "30 cm",
      solution: p("원의 반지름이 10 cm이므로 원의 넓이는 10×10×3 = 300 (cm²)이고, 직사각형 ㄱㄴㄷㄹ의 넓이도 300 cm²입니다.")
        + p("점 ㄱ이 원의 중심이고 점 ㄴ이 원 위에 있으므로 (변 ㄱㄴ) = (원의 반지름) = 10 cm입니다.")
        + p("따라서 (변 ㄴㄷ) = 300÷10 = 30 (cm)입니다."),
      similarOf: "6-2s-u5-t56"
    });
  }
  open("6-2i-u5-p169-practice-139", {
    name: "원형 로봇청소기가 닿지 않는 부분의 넓이",
    prompt: p("다음 그림과 같은 방을 반지름의 길이가 20 cm인 원형 로봇청소기로 청소할 때, 청소기가 닿지 않는 부분의 넓이를 구하세요. (단, 방과 가구는 모두 직사각형이고 탁자, 책장, 책상 밑에는 청소기가 들어갈 수 없습니다. 원주율: 3)")
      + sv(320, 184, "탁자, 책장, 책상이 있는 직사각형 모양의 방과 원형 로봇청소기",
        `<rect x="10" y="10" width="300" height="164"/><rect x="186" y="10" width="124" height="28" fill="${GRAY}"/><rect x="188" y="124" width="122" height="50" fill="${GRAY}"/><rect x="58" y="70" width="78" height="52" fill="${GRAY}"/><circle cx="218" cy="84" r="14" fill="${GRAY}"/>`
        + T(248, 28.6, "책장") + T(249, 153.6, "책상") + T(97, 100.6, "탁자") + T(218, 64, "청소기"), 380),
    answer: "600 cm<sup>2</sup>",
    solution: p("청소기는 벽과 가구의 곧은 변에는 모두 닿지만, 두 변이 안쪽으로 직각을 이루며 만나는 구석에는 닿지 않는 부분이 생깁니다.")
      + p("구석 하나에서 닿지 않는 부분은 한 변이 20 cm인 정사각형에서 반지름이 20 cm인 사분원을 뺀 것이므로 20×20 − 20×20×3÷4 = 400 − 300 = 100 (cm²)입니다.")
      + p("이런 구석은 방의 왼쪽 위와 왼쪽 아래에 2개, 책장이 벽과 만나는 곳에 2개, 책상이 벽과 만나는 곳에 2개로 모두 6개입니다. 탁자의 네 모퉁이와 책장, 책상의 튀어나온 모퉁이는 청소기가 돌아가며 닿습니다.")
      + p("따라서 닿지 않는 부분의 넓이는 100×6 = 600 (cm²)입니다."),
    similarOf: "6-2s-u5-practice-88-original"
  });

  /* ---------- 6단원 ---------- */
  open("6-2i-u6-p85-mission-6", {
    prompt: p(`밑면의 모양이 오른쪽과 같고 높이가 14cm인 기둥 모양의 입체도형이 있습니다. 이 입체도형의 두 밑면이 서로 평행하고 합동일 때 겉넓이를 구하세요. (원주율: ${fr(22, 7)})`)
      + sv(170, 142, "반지름이 5 cm인 원에서 직각인 부채꼴을 잘라낸 모양의 밑면",
        path("M85 74L130.25 119.25A64 64 0 1 0 39.75 119.25Z", `fill="${GRAY}"`) + path("M92 81L85 88L78 81", 'stroke-width="1"') + T(47, 84, "5 cm") + T(123, 84, "5 cm"), 200),
    answer: `${mx(587, 6, 7)} cm²`,
    solution: p(`밑면은 반지름이 5cm인 원의 ${fr(3, 4)}입니다.`)
      + p(`① 밑면 2개: 5 × 5 × ${fr(22, 7)} × ${fr(3, 4)} × 2 = ${fr(825, 7)} = ${mx(117, 6, 7)} (cm²)`)
      + p(`② 굽은 옆면: 원의 둘레의 ${fr(3, 4)}이 가로이므로 5 × 2 × ${fr(22, 7)} × ${fr(3, 4)} × 14 = 330 (cm²)`)
      + p("③ 평평한 옆면 2개: 5 × 14 × 2 = 140 (cm²)")
      + p(`④ 겉넓이: ${mx(117, 6, 7)} + 330 + 140 = ${mx(587, 6, 7)} (cm²)`),
    similarOf: "6-2-u6-e4-mission-2"
  });
  {
    const half = (cx, cy, rx, ry, up, o = "") => path(`M${f(cx - rx)} ${f(cy)}A${rx} ${ry} 0 0 ${up ? 1 : 0} ${f(cx + rx)} ${f(cy)}`, o);
    const hid = 'stroke-width="1" stroke-dasharray="3 3"';
    const arrow = path("M306 132H330M323 126L330 132L323 138", 'stroke-width="1.6"');
    const frame = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#fff" stroke-width="1.2"/>`;
    // 46: 구멍이 위쪽은 곧고 아래쪽은 바닥 끝까지 넓어지는 원기둥
    const axisBox = extra => frame(6, 14, 150, 156) + extra + path("M81 22V162", 'stroke-width="1.2"')
      + path("M72 32A9 3.6 0 1 0 90 32", 'stroke-width="1"') + path("M86.4 29L90 32L91.6 27.6", 'stroke-width="1"');
    const X = 292, solid = `<path d="M${X - 62} 44V140A62 13 0 0 0 ${X + 62} 140V44Z" fill="#f2f2f2" stroke="none"/><ellipse cx="${X}" cy="44" rx="62" ry="13" fill="#e2e2e2"/><ellipse cx="${X}" cy="44" rx="25" ry="5.6" fill="#fff"/>`
      + path(`M${X - 62} 44V140M${X + 62} 44V140`) + half(X, 140, 62, 13, false) + half(X, 140, 62, 13, true, hid)
      + path(`M${X - 25} 44V99L${X - 62} 140M${X + 25} 44V99L${X + 62} 140`, hid) + half(X, 99, 25, 5.6, false, hid) + half(X, 99, 25, 5.6, true, hid);
    const go = path("M176 92H198V86L208 95L198 104V98H176Z", 'fill="#fff" stroke-width="1.1"');
    open("6-2i-u6-p175-practice-46", {
      prompt: p("아래 오른쪽 회전체는 어떤 평면도형을 한 직선을 축으로 하여 한 번 돌려 얻은 것입니다. 왼쪽에 돌리기 전의 평면도형을 그려 보세요.")
        + sv(366, 184, "회전축이 그려진 빈칸과 가운데가 뚫린 회전체", axisBox("") + go + solid, 420),
      answer: "회전축과 떨어져 있는 사다리꼴(정답 그림 참고)",
      answerVisual: sv(162, 184, "돌리기 전의 평면도형", axisBox(path("M106 44H143V140L106 99Z", `fill="${GRAY}"`)), 200),
      solution: p("회전체를 회전축을 품은 평면으로 자르면 회전축 양쪽에 똑같은 모양이 생기고, 그중 한쪽이 돌리기 전의 평면도형입니다.")
        + p("바깥쪽은 원기둥이므로 바깥쪽 변은 회전축과 나란한 곧은 선분입니다.")
        + p("가운데 구멍은 위쪽이 원기둥 모양이므로 안쪽 변은 위에서 가운데까지 회전축과 나란하고, 그 아래는 바닥으로 갈수록 넓어지므로 바깥쪽 아래 끝까지 비스듬한 선분입니다.")
        + p("따라서 회전축과 떨어져 있는 사다리꼴을 그립니다. 회전축의 왼쪽에 뒤집어 그려도 됩니다."),
      similarOf: "6-2s-u6-t28"
    });
    // 48: 가운데에 원기둥 모양 구멍이 뚫린, 위가 넓은 원뿔대
    const cup = `<path d="M22 46L52 146A32 8 0 0 0 116 146L146 46Z" fill="#f2f2f2" stroke="none"/><ellipse cx="84" cy="46" rx="62" ry="15" fill="#e2e2e2"/><ellipse cx="84" cy="46" rx="13" ry="4" fill="#fff"/>`
      + path("M22 46L52 146M146 46L116 146") + half(84, 146, 32, 8, false) + half(84, 146, 32, 8, true, hid)
      + path("M71 46V146M97 46V146", hid) + half(84, 146, 13, 3.6, false, hid) + half(84, 146, 13, 3.6, true, hid);
    const to = path("M166 96H188M181 90L188 96L181 102", 'stroke-width="1.8"');
    const cut = path("M224 46H273V146H254ZM299 46H348L318 146H299Z", `fill="${GRAY}"`);
    open("6-2i-u6-p175-practice-48", {
      prompt: p("다음 회전체를 회전축을 품은 평면으로 자른 단면을 그려 보세요.") + sv(376, 172, "가운데에 구멍이 뚫린 회전체와 단면을 그릴 빈칸", cup + to + frame(208, 20, 160, 144), 430),
      answer: "마주 보는 두 사다리꼴(정답 그림 참고)",
      answerVisual: sv(176, 160, "회전축을 품은 평면으로 자른 단면", `<g transform="translate(-200 -12)">${frame(208, 20, 160, 144)}${cut}</g>`, 210),
      solution: p("회전체의 바깥쪽은 위가 넓고 아래가 좁은 원뿔대이므로, 회전축을 품은 평면으로 자르면 바깥 모양은 위가 긴 사다리꼴입니다.")
        + p("가운데에는 원기둥 모양의 구멍이 위에서 아래까지 뚫려 있으므로 가운데 직사각형 부분은 비어 있습니다.")
        + p("따라서 단면은 한쪽 변이 곧은 똑같은 사다리꼴 2개가 가운데를 비우고 마주 보는 선대칭도형입니다."),
      similarOf: "6-2-u6-e3-exploration-2"
    });
  }
  {
    // 49: 구. 중심을 지나는 30 cm, 중심을 지나지 않는 24 cm·27 cm
    const cx = 128, cy = 86, r = 74, a = 105 * Math.PI / 180, on = t => [f(cx + r * Math.cos(t)), f(cy + r * Math.sin(t))];
    const deg = d => on(d * Math.PI / 180), v = 0.6 * r, h24 = 0.8 * r;
    const A = deg(-70), B = deg(110), nx = -0.593, ny = 0.805, m = Math.sqrt(1 - 0.81) * r, M = [cx + nx * m, cy + ny * m], l = 0.9 * r;
    const C1 = [f(M[0] - ny * l), f(M[1] + nx * l)], C2 = [f(M[0] + ny * l), f(M[1] - nx * l)];
    open("6-2i-u6-p176-practice-49", {
      prompt: p("다음 구를 앞에서 본 모양의 둘레는 몇 cm이고, 넓이는 몇 cm²인지 각각 구하세요. (원주율: 3)")
        + sv(264, 172, "중심을 지나는 길이 30 cm와 중심을 지나지 않는 길이 24 cm, 27 cm가 표시된 구",
          `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ededed"/>`
          + path(`M${cx - r} ${cy}A${r} 19 0 0 0 ${cx + r} ${cy}`, 'stroke-width="1.2"') + path(`M${cx - r} ${cy}A${r} 19 0 0 1 ${cx + r} ${cy}`, 'stroke-width="1" stroke-dasharray="3 3"')
          + path(`M${A[0]} ${A[1]}L${B[0]} ${B[1]}`, 'stroke-width="1.1" stroke-dasharray="5 3"') + dot(cx, cy)
          + path(`M${f(cx + v)} ${f(cy - h24)}V${f(cy + h24)}`, 'stroke-width="1.1" stroke-dasharray="5 3"') + path(`M${C1[0]} ${C1[1]}L${C2[0]} ${C2[1]}`, 'stroke-width="1.1" stroke-dasharray="5 3"')
          + T(107, 52, "30 cm") + T(224, 36, "24 cm") + path(`M208 42Q198 60 ${f(cx + v + 2)} 60`, 'stroke-width="0.9"')
          + T(25, 119, "27 cm") + path(`M44 121Q62 130 ${f(C1[0] + 26)} ${f(C1[1] + 21)}`, 'stroke-width="0.9"'), 300),
      answer: "둘레: 90 cm, 넓이: 675 cm²",
      solution: p("구를 앞에서 본 모양은 원이고, 이 원의 지름은 구의 지름과 같습니다.")
        + p("구의 중심을 지나는 30cm가 구의 지름입니다. 24cm와 27cm는 구의 중심을 지나지 않으므로 지름이 아닙니다.")
        + p("둘레: 30 × 3 = 90 (cm)") + p("넓이: 반지름이 30 ÷ 2 = 15 (cm)이므로 15 × 15 × 3 = 675 (cm²)"),
      similarOf: "6-2s-u6-practice-40-original"
    });
  }
})();
