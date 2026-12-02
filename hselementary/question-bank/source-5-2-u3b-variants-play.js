// 2026-12-02 5-2 심화 3단원 뒤쪽 유형 변형 문항(pool 1·2) — 돌놀이(8단원 예제 8-4)와 점대칭 숫자(Mission 5).
// 돌놀이: 말판의 빈칸 수로 이기는 방법이 정해지는 놀이(가장 왼쪽 돌 ㉠ 왼쪽의 빈칸과 ㉡·㉢ 사이 빈칸을 같게 만든다). 모든 시작 자리에서 이기는 첫 수가 하나뿐임을 전수 탐색으로 확인했다.
// 숫자: 반 바퀴 돌려도 숫자가 되는 0·1·8, 서로 바뀌는 6·9(원문과 같은 약속).
(function (root) {
  "use strict";
  const registry = root.HSE_U3B_VARIANTS;
  if (!registry) return;
  // ---- 예제 8-4 돌놀이
  const cells = 20, labels = ["㉠", "㉡", "㉢"];
  function stoneFigure(p, moved, name, kan) {
    const s = 24, ox = 20, y = 32;
    return `<svg viewBox="0 0 520 104" role="img" aria-label="왼쪽부터 20칸인 말판, 바둑돌 ㉠ ㉡ ㉢${moved ? `, ${name}을 왼쪽으로 ${kan}칸 옮긴 상태` : ""}" style="display:block;width:100%;max-width:520px;height:auto;margin:8px auto" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="#191511" stroke-width="1.4">${Array.from({ length: cells }, (_, i) => `<rect x="${ox + i * s}" y="${y}" width="${s}" height="${s}"/>`).join("")}<path d="M470 18 H400 m0 0 l9 -5 m-9 5 l9 5"/></g>${p.map((n, i) => `<circle cx="${ox + (n + .5) * s}" cy="${y + s / 2}" r="7" fill="#191511"/><text x="${ox + (n + .5) * s}" y="88" text-anchor="middle" font-family="sans-serif" font-size="19">${labels[i]}</text><path d="M${ox + (n + .5) * s} 72 V61 m0 0 l-4 6 m4 -6 l4 6" stroke="#191511" stroke-width="1.3" fill="none"/>`).join("")}</svg>`;
  }
  const stonePrompt = f => `<p>말판에 바둑돌 세 개가 놓여 있습니다. 두 사람이 번갈아 돌 하나를 원하는 만큼 왼쪽으로 옮깁니다. 다른 돌을 뛰어넘을 수 없으며, 더 이상 움직이지 못하는 사람이 집니다.</p><p>반드시 이길 수 있는 사람은 누구이며, 처음에 어떤 돌을 왼쪽으로 몇 칸 옮겨야 하나요?</p>${f}<p>(　　　) 하는 사람,　(　　　)을 왼쪽으로 (　　　)칸</p>`;
  function stone(start, idx, kan) {
    const after = start.slice(); after[idx] -= kan;
    const g1 = start[0], g3 = start[2] - start[1] - 1, target = idx === 2 ? g1 : g3, name = labels[idx];
    return {
      prompt: stonePrompt(stoneFigure(start, false)),
      solution: `<ol><li>㉠ 왼쪽에는 빈칸 ${g1}개, ㉡과 ㉢ 사이에는 빈칸 ${g3}개가 있습니다. 먼저 하는 사람이 <b>${name}을 왼쪽으로 ${kan}칸</b> 옮기면 두 곳의 빈칸이 각각 ${target}개가 됩니다.</li><li>이후 상대가 ㉠ 또는 ㉡을 왼쪽으로 k칸 옮기면 ㉢을 왼쪽으로 k칸 옮깁니다. 상대가 ㉢을 k칸 옮기면 ㉠을 왼쪽으로 k칸 옮깁니다. 그러면 두 곳의 빈칸 수가 다시 같아집니다.</li><li>이 대응을 계속하면 상대에게 더 이상 돌을 옮길 수 없는 차례가 오므로 <b>먼저 하는 사람</b>이 이깁니다.</li></ol>`,
      answer: `먼저 하는 사람, ${name}, ${kan}칸`, answerVisual: stoneFigure(after, true, name, kan)
    };
  }
  registry.add("5-2-u3-e8-example-8-4-original", [stone([4, 7, 17], 2, 5), stone([9, 13, 16], 0, 7)]);
  // ---- Mission 5 점대칭 숫자
  const rotation = { "0": "0", "1": "1", "6": "9", "8": "8", "9": "6" };
  const six = '<path d="M30 3 C12 -1 7 17 8 30 C9 47 29 49 32 35 C35 21 16 19 8 29"/>';
  const glyphs = { "0": '<ellipse cx="20" cy="23" rx="14" ry="21"/>', "1": '<path d="M20 2 V44"/>', "2": '<path d="M5 11 C5 -1 30 -1 31 11 C31 21 19 26 6 43 H32"/>', "3": '<path d="M6 6 C16 -1 31 2 31 13 C31 19 26 23 19 23 C27 23 33 27 32 34 C31 46 15 49 5 40"/>', "4": '<path d="M26 44 V2 L5 30 H34"/>', "5": '<path d="M31 3 H8 V21 C17 16 32 20 32 33 C32 47 15 49 5 40"/>', "6": six, "7": '<path d="M5 3 H33 L13 44"/>', "8": '<ellipse cx="20" cy="12.5" rx="12" ry="10.5"/><ellipse cx="20" cy="33.5" rx="12" ry="10.5"/>', "9": `<g transform="rotate(180 20 23)">${six}</g>` };
  function digitFigure(example) {
    const n = example.length, w = Math.max(200, n * 38 + 48), x0 = 179 - w / 2, draw = (d, x, y, scale) => `<g transform="translate(${x} ${y}) scale(${scale})">${glyphs[d]}</g>`;
    return `<svg viewBox="0 0 360 190" role="img" aria-label="보기 ${example}과 숫자 0부터 9까지의 모양" style="display:block;width:100%;max-width:360px;height:auto;margin:8px auto" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="#191511" stroke-width="1.3"><rect x="${x0}" y="5" width="${w}" height="45" rx="4"/><rect x="15" y="68" width="330" height="112" rx="4"/></g><g font-family="sans-serif" font-size="13" fill="#191511"><text x="24" y="32">보기</text></g><g fill="none" stroke="#191511" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${[...example].map((d, i) => draw(d, 179 - n * 19 + i * 38, 11, .68)).join("")}${[..."0123456789"].map((d, i) => draw(d, 36 + (i % 5) * 59, 77 + Math.floor(i / 5) * 49, .72)).join("")}</g></svg>`;
  }
  const digitPrompt = (word, ex) => `<p>다음 숫자로 보기와 같이 점대칭이 되는 ${word} 자리 수를 만들면 모두 몇 개인가요?</p>${digitFigure(ex)}`;
  const three = [];
  for (const a of ["1", "6", "8", "9"]) for (const b of ["0", "1", "8"]) three.push(a + b + rotation[a]);
  registry.add("5-2-u3-e8-mission-5-original", [
    { prompt: digitPrompt("세", "689"), solution: `<ol><li>숫자를 반 바퀴 돌리면 위쪽과 아래쪽, 왼쪽과 오른쪽이 모두 바뀝니다. 그림의 숫자에서 반 바퀴 돌려도 같은 것은 0, 1, 8이고 6과 9는 서로 바뀝니다. 보기 689에서처럼 같은 숫자는 다시 쓸 수 있습니다.</li><li>백의 자리는 0이 될 수 없으므로 1, 6, 8, 9의 4가지이고, 가운데 자리는 반 바퀴 돌려도 같은 0, 1, 8의 3가지입니다. 일의 자리는 백의 자리와 회전하여 대응하도록 정해집니다.</li><li>따라서 4×3=<b>12개</b>입니다.</li></ol><p>${three.join(" · ")}</p>`, answer: "12개" },
    { prompt: digitPrompt("여섯", "169691"), solution: "<ol><li>숫자를 반 바퀴 돌리면 위쪽과 아래쪽, 왼쪽과 오른쪽이 모두 바뀝니다. 그림의 숫자에서 반 바퀴 돌려도 같은 것은 0, 1, 8이고 6과 9는 서로 바뀝니다. 보기 169691에서처럼 같은 숫자는 다시 쓸 수 있습니다.</li><li>첫째 자리는 0이 될 수 없으므로 1, 6, 8, 9의 4가지이고 둘째 자리와 셋째 자리는 각각 0, 1, 6, 8, 9의 5가지입니다. 뒤의 세 자리는 앞의 세 자리와 회전하여 대응하도록 정해집니다.</li><li>따라서 4×5×5=<b>100개</b>입니다.</li></ol>", answer: "100개" }
  ]);
})(typeof window !== "undefined" ? window : globalThis);
