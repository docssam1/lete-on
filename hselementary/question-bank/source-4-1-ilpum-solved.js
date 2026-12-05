(() => {
  "use strict";

  function figure(name, width, height, body, label) {
    return `<div class="source41-ilpum-solved-figure" data-four-up-balanced><svg data-ilpum-figure="${name}" style="display:block;width:min(100%, 260px);margin:10px auto 0" viewBox="0 0 ${width} ${height}" role="img" aria-label="${label}" font-size="11" fill="#222" stroke-linejoin="round" stroke-linecap="round">${body}</svg></div>`;
  }

  const format = ([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`;
  function point([x, y], angle, radius) {
    const radians = angle * Math.PI / 180;
    return [x + radius * Math.cos(radians), y - radius * Math.sin(radians)];
  }

  const line = (start, end) => `<path d="M${format(start)}L${format(end)}" fill="none" stroke="#222"/>`;
  const polygon = (points, fill = "none") => `<polygon points="${points.map(format).join(" ")}" fill="${fill}" stroke="#222"/>`;
  const text = (position, label) => `<text x="${position[0]}" y="${position[1]}" text-anchor="middle" dominant-baseline="central">${label}</text>`;
  const arc = (center, from, to, radius) =>
    `<path d="M${format(point(center, from, radius))}A${radius},${radius} 0 0 0 ${format(point(center, to, radius))}" fill="none" stroke="#555" stroke-width=".85"/>`;

  function rhombi() {
    const shapes = [34, 60, 90, 146].map((angle, index) => {
      const start = [index * 63 + (index === 3 ? 33 : 10), 53];
      const left = point(start, angle, 29);
      const right = point(left, 0, 29);
      return text([index * 63 + 30, 10], ["①", "②", "③", "④"][index]) +
        polygon([start, point(start, 0, 29), right, left]);
    });
    return figure("equal-side", 254, 61, shapes.join(""), "① 완만한 오른쪽 기울기, ② 가파른 오른쪽 기울기, ③ 정사각형, ④ 완만한 왼쪽 기울기의 사각형");
  }

  function rays(name, angles, names, center, radius, label, details = "") {
    const strokes = angles.map((angle, index) =>
      line(center, point(center, angle, radius)) + text(point(center, angle, radius + 10), names[index]));
    return figure(name, 190, center[1] + (name === "vertical-pairs" ? 86 : 20),
      strokes.join("") + details + text([center[0] + (name === "vertical-pairs" ? 10 : 0), center[1] + 11], name === "vertical-pairs" ? "ㅈ" : "ㅇ"), label);
  }

  function overlappingTriangles() {
    const a = [28, 12], b = [28, 117], c = point(b, 0, 105 * Math.tan(Math.PI / 6));
    const leg = (c[0] - b[0]) / Math.cos(Math.PI / 6);
    const l = point(c, 150, leg), r = point(c, 60, leg);
    const ac = [a[0] - c[0], a[1] - c[1]];
    const slope = Math.tan(Math.PI / 12);
    const along = (l[1] + slope * (l[0] - c[0]) - c[1]) / (ac[1] + slope * ac[0]);
    const cross = [c[0] + along * ac[0], c[1] + along * ac[1]];
    return figure("triangle-overlap", 150, 130,
      polygon([a, b, c], "#f2f2f2") + polygon([l, c, r], "#e2e2e2") + line(a, c) +
      arc(a, 270, 300, 18) + arc(c, 150, 180, 24) + arc(l, 330, 375, 16) + arc(cross, 300, 375, 13) +
      text([40, 53], "30°") + text([56, 108], "30°") + text([53, 85], "45°") +
      text([cross[0] + 23, cross[1] + 7], "㉠"),
      "직각삼각자 두 개가 아랫꼭짓점을 공유한다. 45도 변의 연장선과 30도 삼각자의 빗변 사이 오른쪽 각이 ㉠이다.");
  }

  function rotatedTriangle() {
    const c = [90, 126], a = point(c, 120, 111), b = point(c, 180, 55.5);
    const top = point(c, 70, 111), other = point(c, 130, 55.5);
    const circle = (points) => {
      const [x,y] = points.reduce(([sx,sy], [px,py]) => [sx + px / 3, sy + py / 3], [0,0]);
      return `<circle cx="${x}" cy="${y}" r="7" fill="#fff" stroke="#555"/>`;
    };
    return figure("triangle-turn", 154, 145,
      polygon([a, b, c], "#f2f2f2") + circle([a,b,c]) + polygon([top, other, c], "#ddd") + circle([top,other,c]) +
      `<path d="M${format(a)}L${format(c)}" fill="none" stroke="#555" stroke-dasharray="3 2"/><path d="M37 25Q81 0 123 20" fill="none" stroke="#555" stroke-dasharray="3 2"/><path d="M117 14L123 20L115 21" fill="none" stroke="#555"/>` +
      `<path d="M${b[0]} ${b[1]-8}h8v8" fill="none" stroke="#555"/>` + arc(c, 70, 180, 15) + arc(a, 270, 300, 19) +
      text([a[0] - 7, a[1] - 8], "ㄱ") + text([b[0] - 7, b[1] + 6], "ㄴ") + text([c[0] + 4, c[1] + 10], "ㄷ") +
      text([top[0] + 5, top[1] - 9], "ㄹ") + text([other[0] - 7, other[1] - 5], "ㅁ") + text([43, 67], "30°"),
      "직각삼각자의 꼭짓점 ㄷ은 고정되어 있다. ㄱ이 오른쪽의 ㄹ 방향으로 움직인다.");
  }

  function stamp(answer = false) {
    // Both boxes use the same glyph outlines, reflected horizontally for the engraving.
    const print = '<path d="M12 18H33M16 13H29M36 16V34M36 27H43M12 38H42M26 33V38M59 18l-14 18m14-18l14 18m-14-1v15m-17 0h34" fill="none" stroke="#222" stroke-width="2.2"/>' +
      '<circle cx="22.5" cy="28" r="6" fill="none" stroke="#222" stroke-width="2"/><circle cx="26" cy="49" r="6" fill="none" stroke="#222" stroke-width="2"/>';
    return figure("stamp", 210, 92,
      '<rect x="6" y="8" width="87" height="57" fill="none" stroke="#222"/><rect x="117" y="8" width="87" height="57" fill="none" stroke="#222"/>' +
      `<g transform="translate(117 6)">${print}</g>` + (answer ? `<g data-stamp-answer transform="translate(93 6) scale(-1 1)">${print}</g>` : "") +
      text([49.5, 81], "도장에 새긴 모양") + text([160.5, 81], "찍은 모양"),
      answer ? "왼쪽 칸에 오른쪽의 황소 글자를 통째로 좌우 반사한 모양" : "왼쪽에는 빈 도장 칸, 오른쪽에는 찍힌 황소 글자가 있다.");
  }

  const rows = (...values) => values.map(value => `<div>${value}</div>`).join("");

  window.HSE_ILPUM_41_SOLVED = [
    { page: 6, label: "예제 2-2", name: "정해진 단위의 개수로 큰 수 나타내기",
      prompt: "6,498,200은 1,000,000이 2개, 100,000이 □개, 10,000이 18개, 1,000이 17개, 100이 12개인 수입니다. □에 들어갈 수를 구하세요.",
      answer: "43", solution: "100,000의 개수를 빼고 나머지 부분을 더하면 2,000,000+180,000+17,000+1,200=2,198,200입니다. 6,498,200에서 빼면 4,300,000이 남고, 이것은 100,000이 43개인 수입니다." },
    { page: 10, label: "예제 4-3", name: "서로 다른 표현으로 나타낸 큰 수의 순서",
      prompt: "다음 수를 큰 것부터 기호로 쓰세요." + rows("㉠ 백이십오억 삼천삼십만 구천팔백오십", "㉡ 124000의 10000배", "㉢ 127□□325670", "㉣ 1000000000+35000000+920000+5000"),
      answer: "㉢, ㉠, ㉡, ㉣", solution: "㉠은 12,530,309,850, ㉡은 1,240,000,000, ㉣은 1,035,925,000입니다. ㉢은 두 빈칸을 모두 0으로 놓아도 12,700,325,670이어서 ㉠보다 큽니다. 따라서 ㉢, ㉠, ㉡, ㉣ 순서입니다." },
    { page: 10, label: "예제 4-4", name: "빈칸이 있는 큰 수의 크기 비교",
      prompt: "□에는 0부터 9까지 어느 숫자나 들어갈 수 있습니다. 다음 수를 큰 것부터 기호로 쓰세요." + rows("㉠ 35□1□867768", "㉡ 3561□5531481", "㉢ 3560□6253462"),
      answer: "㉡, ㉢, ㉠", solution: "㉠은 열한 자리, ㉡과 ㉢은 열두 자리입니다. ㉡과 ㉢은 처음 세 자리 356이 같고, 네 번째 자리에서 ㉡의 1이 ㉢의 0보다 큽니다. 빈칸의 숫자가 무엇이든 ㉡, ㉢, ㉠ 순서입니다." },
    { page: 12, label: "예제 5-2", name: "양 끝 사이의 수를 세어 뛰어 센 간격 구하기",
      prompt: "780억부터 830억까지 일정한 간격으로 뛰어 세었더니 두 수 사이에 수가 4개 있었습니다. 얼마씩 뛰어 세었습니까?",
      answer: "10억", solution: "780억과 830억 사이에 수가 4개 있으므로 양 끝까지 포함하면 간격은 5개입니다. 두 끝의 차 830억−780억=50억을 5로 나누면 한 간격은 10억입니다." },
    { page: 18, label: "개념탐구 1", name: "같은 네 변으로 만든 도형의 모양 비교",
      prompt: "다음 도형은 모두 길이가 같은 네 선분으로 만들었습니다. 보기에서 모양이 같은 두 도형을 고르세요." + rhombi(),
      answer: "①, ④", solution: "변의 길이가 모두 같으므로 꼭짓점의 각을 비교합니다. ①을 좌우로 뒤집으면 ④와 겹칩니다. ②는 예각이 더 크고, ③은 네 각이 모두 직각입니다." },
    { page: 18, label: "예제 1-3", name: "예각·직각·둔각 계산에서 항상 옳은 식",
      prompt: "다음 중 항상 옳은 것을 모두 고르세요." + rows("① 예각+예각=둔각", "② 둔각−예각=예각", "③ 예각+둔각>평각", "④ 평각−둔각=예각", "⑤ 직각+예각=둔각", "⑥ 둔각−예각>직각"),
      answer: "④, ⑤", solution: "둔각은 90°보다 크고 180°보다 작으므로 180°에서 빼면 0°보다 크고 90°보다 작습니다. 예각에 90°를 더하면 90°보다 크고 180°보다 작습니다. ①은 20°+20°, ②는 150°−20°, ③은 20°+100°, ⑥은 100°−20°를 대입하면 항상 성립하지 않습니다." },
    { page: 18, label: "예제 1-4", name: "평각을 똑같이 나눈 그림에서 각도 구하기",
      prompt: "그림은 180°를 크기가 같은 여섯 각으로 나눈 것입니다. 각 ㄴㅇㅂ의 크기를 구하세요." +
        rays("six-sectors", [180,150,120,90,60,30,0], ["ㄱ","ㄴ","ㄷ","ㄹ","ㅁ","ㅂ","ㅅ"], [95,82], 70, "한 점 ㅇ에서 평각을 여섯 등분했다. 왼쪽부터 ㄱ, ㄴ, ㄷ, ㄹ, ㅁ, ㅂ, ㅅ 방향의 선이다."),
      answer: "120°", solution: "한 칸은 180°÷6=30°입니다. ㄴ에서 ㅂ까지는 ㄴ–ㄷ, ㄷ–ㄹ, ㄹ–ㅁ, ㅁ–ㅂ의 네 칸입니다. 따라서 30°×4=120°입니다." },
    { page: 22, label: "예제 3-2", name: "직각을 이루는 여러 각의 크기 관계",
      prompt: "그림에서 각 ㄱㅇㄷ은 각 ㄴㅇㄷ의 6배이고, 각 ㄷㅇㅁ은 각 ㄷㅇㄹ의 4배입니다. 각 ㄴㅇㄹ의 크기를 구하세요." +
        rays("right-angle-ratios", [180,90,72,54,0], ["ㄱ","ㄴ","ㄷ","ㄹ","ㅁ"], [95,82], 70, "왼쪽 ㄱ, 위쪽 ㄴ, 오른쪽 위의 ㄷ과 ㄹ, 오른쪽 ㅁ이 점 ㅇ에서 만난다.", '<path d="M84 82V71H95" fill="none" stroke="#555"/>'),
      answer: "36°", solution: "각 ㄱㅇㄷ에서 각 ㄴㅇㄷ을 빼면 직각이므로 각 ㄴㅇㄷ의 5배가 90°입니다. 따라서 각 ㄴㅇㄷ은 18°입니다. 각 ㄷㅇㅁ은 90°−18°=72°이므로 각 ㄷㅇㄹ은 72°÷4=18°입니다. 두 각을 더하면 36°입니다." },
    { page: 22, label: "예제 3-3", name: "네 직선의 맞꼭지각 개수와 각도",
      prompt: "그림에서 각 ㄱㅈㅂ은 132°, 각 ㄹㅈㅅ은 110°, 각 ㄴㅈㄷ은 30°입니다." + rows("(1) 서로 다른 맞꼭지각은 모두 몇 쌍입니까?", "(2) 각 ㄷㅈㄹ의 크기를 구하세요.") +
        rays("vertical-pairs", [0,48,78,148,180,228,258,328], ["ㅁ","ㅂ","ㅅ","ㅇ","ㄱ","ㄴ","ㄷ","ㄹ"], [95,85], 70, "네 직선 ㄱㅁ, ㄴㅂ, ㄷㅅ, ㄹㅇ이 점 ㅈ에서 만난다."),
      answer: "(1) 12쌍, (2) 70°", solution: "네 직선 중 두 개를 고르는 방법은 3+2+1=6가지입니다. 두 직선마다 맞꼭지각이 2쌍씩 생기므로 모두 12쌍입니다. 각 ㄷㅈㄹ과 각 ㄹㅈㅅ은 합쳐서 평각이므로 각 ㄷㅈㄹ은 180°−110°=70°입니다." },
    { page: 32, label: "예제 8-1", name: "겹친 삼각자의 바깥각 구하기",
      prompt: "삼각자 한 쌍을 그림처럼 겹쳐 놓았습니다. 각 ㉠의 크기를 구하세요." + overlappingTriangles(),
      answer: "75°", solution: "겹쳐서 생긴 작은 삼각형의 왼쪽 각은 45°입니다. 두 삼각자가 만나는 아랫꼭짓점에서 두 삼각자 변 사이의 각은 60°−30°=30°입니다. 작은 삼각형의 나머지 안쪽 각은 105°이고, 그 바깥각인 ㉠은 180°−105°=75°입니다." },
    { page: 32, label: "예제 8-2", name: "고정한 꼭짓점에서 삼각자를 돌린 뒤의 각도",
      prompt: "삼각자 한 꼭짓점 ㄷ을 고정한 채 화살표 방향으로 50° 돌렸습니다. 각 ㄴㄷㄹ의 크기를 구하세요." + rotatedTriangle(),
      answer: "110°", solution: "처음 삼각자에서 각 ㄴㄷㄱ은 180°−90°−30°=60°입니다. ㄷ을 중심으로 ㄱ이 ㄹ이 있는 방향까지 50° 움직였으므로 각 ㄴㄷㄹ은 60°+50°=110°입니다." },
    { page: 42, label: "개념탐구 2", name: "열차가 터널을 완전히 지나는 거리",
      prompt: "길이가 18 m인 열차가 1초에 6840 cm씩 달립니다. 열차가 터널을 완전히 통과하는 데 25초가 걸렸다면 터널의 길이는 몇 m입니까?",
      answer: "1692 m", solution: "25초 동안 열차가 간 거리는 6840×25=171000 cm, 즉 1710 m입니다. 열차 앞부분이 터널에 들어간 뒤 끝부분까지 완전히 나오려면 터널 길이에 열차 길이만큼을 더 가야 합니다. 터널은 1710−18=1692 m입니다." },
    { page: 46, label: "개념탐구 4", name: "판매액과 이익으로 버린 배의 개수 구하기",
      prompt: "과일 가게에서 배 600개를 528000원에 사서 한 개에 220원의 이익을 붙여 팔다가 썩은 배를 버렸습니다. 배를 팔고 나서 남은 이익이 108900원이면 몇 개를 버렸습니까?",
      answer: "21개", solution: "배 한 개를 528000÷600=880원에 샀으므로 판매 가격은 880+220=1100원입니다. 판매액은 528000+108900=636900원이고, 636900÷1100=579개를 팔았습니다. 버린 배는 600−579=21개입니다." },
    { page: 46, label: "예제 4-3", name: "한 달 총액으로 가격이 오른 날짜 구하기",
      prompt: "인수는 매일 우유와 요구르트를 한 개씩 먹습니다. 6월 초 가격은 각각 350원, 540원이었고, 같은 날 각각 370원, 580원으로 올랐습니다. 6월에 낸 돈이 28020원이라면 며칠부터 오른 가격을 냈습니까?",
      answer: "6월 9일", solution: "오르기 전 두 값의 합은 890원이고 오른 뒤에는 950원입니다. 옛 가격으로 30일이면 26700원입니다. 실제로는 1320원을 더 냈고 하루에 60원씩 차이가 나므로 오른 가격을 낸 날은 22일입니다. 6월 30일까지 22일이므로 6월 9일부터입니다." },
    { page: 46, label: "예제 4-4", name: "도로 양쪽에 심는 나무의 간격",
      prompt: "897 m 도로 양쪽에 처음부터 끝까지 같은 간격으로 나무 140그루를 심으려고 합니다. 몇 m 간격으로 심어야 합니까?",
      answer: "13 m", solution: "한쪽에 140÷2=70그루를 심습니다. 양 끝에도 나무가 있으므로 한쪽의 간격은 70−1=69개입니다. 따라서 897÷69=13 m씩 띄웁니다." },
    { page: 48, label: "예제 5-4", name: "잘못 계산한 몫과 나머지로 바른 식 계산하기",
      prompt: "48을 어떤 수로 나눈 다음 26을 곱해야 하는데, 48에 그 수를 곱한 뒤 26으로 나누었습니다. 몫이 22, 나머지가 4라면 바르게 계산한 값은 얼마입니까?",
      answer: "104", solution: "잘못한 식에서 26으로 나누기 전 수는 26×22+4=576입니다. 48에 어떤 수를 곱해서 576이 되었으므로 그 수는 576÷48=12입니다. 바르게 계산하면 48÷12×26=104입니다." },
    { page: 50, label: "개념탐구 6", name: "24로 나눈 몫과 나머지의 합이 가장 큰 수",
      prompt: "세 자리 수를 24로 나누었을 때 몫과 나머지의 합이 가장 커지는 세 자리 수를 구하세요.",
      answer: "983", solution: "세 자리 수에서 몫은 최대 41입니다. 몫이 41이면 984부터 999까지 가능하므로 나머지는 최대 15이고 합은 최대 56입니다. 몫이 40이면 나머지 23까지 가능해 합이 63이고, 몫이 39 이하이면 합은 최대 62입니다. 따라서 24×40+23=983입니다." },
    { page: 50, label: "예제 6-1", name: "나눗셈의 나머지로 일의 자리 찾기",
      prompt: "세 자리 수 95□를 46으로 나누었더니 몫이 두 자리 수이고 나머지가 31이었습니다. □에 들어갈 숫자를 구하세요.",
      answer: "1", solution: "950부터 959까지의 수를 46으로 나누면 몫은 모두 20입니다. 나누어지는 수는 46×20+31=951이므로 □는 1입니다." },
    { page: 54, label: "예제 1-4", name: "찍힌 글씨를 보고 도장에 새긴 글자 그리기",
      prompt: "민주가 지우개 도장을 찍었더니 오른쪽과 같은 글자가 나왔습니다. 도장에 새긴 글자 모양을 왼쪽에 그리세요." + stamp(),
      answer: "정답 그림 참고", answerVisual: stamp(true),
      solution: "도장을 찍으면 새겨진 모양의 왼쪽과 오른쪽이 서로 바뀝니다. 오른쪽 칸의 ‘황소’ 전체를 세로 가운데 선을 기준으로 뒤집어 그립니다. 글자 순서와 각 글자의 획 방향이 함께 바뀝니다." },
    { page: 76, label: "예제 2-1", name: "다섯 가지 수 배열의 빈칸 찾기",
      prompt: "다음 수 배열에서 □에 들어갈 수를 각각 구하세요." + rows("(1) 3, 7, 11, 15, □, 23, …", "(2) 1, 3, 9, 27, □, 243, …", "(3) 1, 1, 2, 3, 5, 8, □, 21, …", "(4) 1, 2, 5, 4, 9, 8, 13, □, 17, …", "(5) 3, 5, 9, 15, 23, □, 45, 59, …"),
      answer: "(1) 19, (2) 81, (3) 13, (4) 16, (5) 33", solution: ["(1) 앞 수에 4를 더합니다. 15+4=19입니다.", "(2) 앞 수의 3배입니다. 27×3=81입니다.", "(3) 바로 앞 두 수를 더합니다. 5+8=13입니다.", "(4) 홀수 번째는 4씩 커지고, 짝수 번째는 2, 4, 8, 16처럼 2배씩 커집니다.", "(5) 두 수의 차가 2, 4, 6, 8, 10, …입니다. 23+10=33입니다."].join("<br>") },
    { page: 7, label: "Mission 3", name: "자리값의 개수로 빈칸 구하기",
      prompt: "다음 □ 안에 알맞은 수를 구하여라." + rows("90497000은 10000000이 3개,", "1000000이 58개, 10000이 □개,", "1000이 117개인 수이다."),
      answer: "238", solution: "표시된 자리값의 합은 30000000+58000000+117000=88117000입니다. 90497000까지 남은 값은 90497000−88117000=2380000입니다. 10000이 2380000÷10000=238개이므로 □=238입니다." },
    { page: 86, label: "예제 7-3", name: "새 연산의 규칙으로 세 빈칸의 합 구하기",
      prompt: "3△2=11, 4△1=17, 1△5=6, 2△6=10일 때 같은 규칙을 적용합니다. 5△3=㉠, 3△㉡=15, ㉢△4=20을 만족하는 ㉠, ㉡, ㉢의 합을 구하세요.",
      answer: "38", solution: "앞 수를 그 수 자신과 곱한 다음 뒤 수를 더하는 규칙입니다. ㉠은 5×5+3=28이고, ㉡은 15−3×3=6입니다. ㉢을 두 번 곱한 값은 20−4=16이므로 ㉢은 4입니다. 세 수의 합은 28+6+4=38입니다." },
    { page: 92, label: "예제 10-2", name: "자연수를 이어 붙인 소수의 1999번째 자리",
      prompt: "자연수 1, 2, 3, …을 순서대로 이어 붙인 소수 0.12345678910111213…에서 소수점 아래 1999번째 숫자는 무엇입니까?",
      answer: "7", solution: "한 자리 수는 9자리, 두 자리 수는 90×2=180자리를 차지합니다. 1999번째 숫자는 세 자리 수 부분의 1810번째입니다. 1810=603×3+1이므로 100부터 603개를 지나 만나는 703의 첫 자리입니다. 따라서 7입니다." }
  ];
})();
