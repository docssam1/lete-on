// 2026-12-13: 6-2 실력 4단원 원문 검수 묶음 1. 확정되지 않은 답은 비워 두고 잠근다.
(function (root) {
  "use strict";
  const F = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const P = body => `<p>${body}</p>`;
  const L = body => `<div style="text-align:center">${body}</div>`;
  const rectangleArrange = `<svg viewBox="0 0 240 240" role="img" aria-label="합동인 직사각형 네 개를 붙여 만든 정사각형과 가운데의 색칠되지 않은 정사각형" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:240px;height:auto;display:block;margin:8px auto"><rect x="10" y="10" width="146" height="73" fill="#ddd" stroke="#222" stroke-width="1.5"/><rect x="156" y="10" width="73" height="146" fill="#ddd" stroke="#222" stroke-width="1.5"/><rect x="83" y="156" width="146" height="73" fill="#ddd" stroke="#222" stroke-width="1.5"/><rect x="10" y="83" width="73" height="146" fill="#ddd" stroke="#222" stroke-width="1.5"/><rect x="83" y="83" width="73" height="73" fill="white" stroke="#222" stroke-width="1.5"/></svg>`;
  const trapezoid = `<svg viewBox="0 0 230 190" role="img" aria-label="윗변 ㉮, 아랫변 ㉯, 오른쪽 높이 ㉰가 표시된 사다리꼴" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:230px;height:auto;display:block;margin:8px auto"><path d="M70 28L170 28L170 160L20 160Z" fill="#eee" stroke="#222" stroke-width="2"/><line x1="170" y1="28" x2="170" y2="160" stroke="#222" stroke-width="2"/><text x="120" y="20" text-anchor="middle" font-size="20">㉮</text><text x="95" y="184" text-anchor="middle" font-size="20">㉯</text><text x="194" y="100" text-anchor="middle" font-size="20">㉰</text></svg>`;
  const overlap = `<svg viewBox="0 0 250 220" role="img" aria-label="점무늬 직각삼각형 ㉮와 정사각형 ㉯가 겹치고 공통 부분은 짙은 점무늬로 표시된 그림" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:250px;height:auto;display:block;margin:8px auto"><defs><pattern id="source62u4baseDots" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".65" fill="#555"/></pattern><pattern id="source62u4dots" width="2" height="2" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".95" fill="#222"/></pattern></defs><path d="M34 18L34 194L174 194Z" fill="url(#source62u4baseDots)" stroke="#222" stroke-width="2"/><rect x="92" y="112" width="82" height="82" fill="url(#source62u4baseDots)" stroke="#222" stroke-width="2"/><path d="M92 112L108.75 112L174 194L92 194Z" fill="url(#source62u4dots)" stroke="#222" stroke-width="1"/><path d="M34 184H44V194" fill="none" stroke="#222" stroke-width="1.2"/><text x="73" y="142" font-size="20">㉮</text><text x="143" y="154" font-size="20">㉯</text></svg>`;
  const originals = {
    "6-2s-u4-e1-example-1": {
      prompt: P(`비율이 ${F(3, 4)}인 자연수의 비 중에서 전항과 후항의 합이 30보다 크고 100보다 작은 비는 모두 몇 개인가?`),
      answer: "10개",
      solution: P(`비율이 ${F(3, 4)}인 자연수의 비는 3:4의 배수이다. 전항과 후항의 합이 30보다 크고 100보다 작은 경우를 세면 10개이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e1-example-2": {
      prompt: P(`형의 키는 어머니의 키의 ${F(6, 7)}이고, 동생의 키는 형의 키의 ${F(11, 12)}이다. 어머니와 동생의 키의 비를 간단한 자연수의 비로 나타내어라.`),
      answer: "14:11",
      solution: P(`동생의 키는 어머니 키의 ${F(6, 7)}×${F(11, 12)}=${F(11, 14)}이므로 어머니와 동생의 키의 비는 14:11이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e1-example-3": {
      prompt: P(`들이가 96L인 물통은 가 수도에서 물을 받았고, 들이가 114L인 물통은 나 수도에서 물을 받았다. 두 물통에 각각 가득 받는 데 걸린 시간이 같았다면 1분에 가 수도와 나 수도에서 나오는 물의 양의 비를 간단한 자연수의 비로 나타내어라.`),
      answer: "16:19",
      solution: P(`같은 시간 동안 받은 물의 양의 비와 1분 동안 나오는 물의 양의 비는 같다. 96:114를 간단히 하면 16:19이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e1-example-4": {
      prompt: P(`오른쪽 그림은 합동인 직사각형 4개를 겹치지 않게 붙여 만든 정사각형이다. 직사각형 한 개의 넓이는 405cm²이고, 직사각형으로 둘러싸인 부분(색칠되지 않은 부분)의 넓이는 144cm²이다. 세로가 가로보다 길 때, 가로와 세로의 길이의 비를 간단한 자연수의 비로 나타내어라.`) + rectangleArrange,
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    "6-2s-u4-e1-mission-1": {
      prompt: P(`48:40과 비율이 같은 비를 구하려고 한다. 전항과 후항이 자연수로 이루어진 비 중에서 후항이 10보다 크고 30보다 작은 비는 모두 몇 개인가?`),
      answer: "3개",
      solution: P(`48:40을 간단히 하면 6:5이다. 후항이 10보다 크고 30보다 작은 자연수인 경우를 세면 3개이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e1-mission-2": {
      prompt: P(`같은 수학 문제집을 한 권 푸는데 윤서는 45일이 걸렸고, 라나는 55일 걸렸다. 윤서와 라나가 한 달에 문제집을 푼 양을 간단한 자연수의 비로 나타내어라. (단, 매일 문제집을 푼 양은 각자 같다.)`),
      answer: "11:9",
      solution: P(`하루에 푼 양의 비는 ${F(1, 45)}:${F(1, 55)}=55:45=11:9이다. 한 달 동안 푼 양의 비도 11:9이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e1-mission-3": {
      prompt: P(`재현이의 몸무게는 준범이 몸무게의 ${F(5, 8)}이고, 현우의 몸무게는 재현이 몸무게의 1${F(2, 5)}배이다. 준범이와 현우의 몸무게의 비를 간단한 자연수의 비로 나타내어라.`),
      answer: "8:7",
      solution: P(`재현이와 준범이의 몸무게의 비는 5:8이고, 현우는 재현이의 ${F(7, 5)}배이다. 준범이와 현우의 몸무게의 비를 간단히 하면 8:7이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e1-mission-4": {
      prompt: P(`7600원을 형과 동생이 나누어 가지려고 한다. 형이 동생보다 2400원 더 많이 가진다면, 형과 동생이 가지게 되는 돈의 비를 간단한 자연수의 비로 나타내어라.`),
      answer: "25:13",
      solution: P(`동생은 2600원, 형은 5000원을 가지므로 형과 동생이 가지는 돈의 비는 5000:2600=25:13이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e1-mission-5": {
      prompt: P(`겉넓이가 각각 5400cm², 3750cm²인 정육면체 ㉮와 ㉯가 있다. 두 정육면체 ㉮와 ㉯의 모든 모서리의 합의 비를 간단한 자연수의 비로 나타내어라.`),
      answer: "6:5",
      solution: P(`정육면체의 한 모서리의 길이는 각각 30cm, 25cm이므로 모든 모서리 길이의 비도 30:25=6:5이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e2-example-1": {
      prompt: P(`다음은 ㉮, ㉯, ㉰ 세 그릇의 들이의 비를 나타낸 것이다. ㉮ 그릇의 들이가 20L일 때, ㉰ 그릇의 들이는 몇 L인가?`) + L(`㉮:㉯ = ${F(1, 5)}:${F(1, 4)}　　㉯:㉰ = 4:7`),
      answer: "43 3/4L",
      solution: P(`㉮:㉯=${F(4, 5)}이고 ㉯:㉰=4:7이므로 ㉮:㉯:㉰=16:20:35이다. ㉮가 20L일 때 ㉰는 43${F(3, 4)}L이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e2-example-2": {
      prompt: P(`두 상품 ㉮와 ㉯가 있다. ㉮의 정가에 정가의 35%를 더 붙인 금액과 ㉯의 정가에서 10% 할인한 금액이 같다고 한다. 두 상품 ㉮와 ㉯의 정가의 비를 간단한 자연수의 비로 나타내어라.`),
      answer: "2:3",
      solution: P(`㉮의 정가를 a, ㉯의 정가를 b라 하면 1.35a=0.9b이므로 a:b=2:3이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e2-example-3": {
      prompt: P(`운수는 가지고 있던 철사의 ${F(5, 8)}을 사용하고, 석재는 가지고 있던 철사의 ${F(7, 12)}을 사용하였더니 운수와 석재에게 남은 철사의 비가 5:7이었다. 운수와 석재가 처음에 가지고 있던 철사의 비를 간단한 자연수의 비로 나타내어라.`),
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    "6-2s-u4-e2-example-4": {
      prompt: P(`크기가 다른 병 ㉮와 ㉯가 있다. 병 ㉮에는 주스가 전체의 ${F(2, 3)}만큼, 병 ㉯에는 주스가 전체의 40%만큼 들어있다. 이 두 개의 병에서 같은 양의 주스를 마셨더니 병 ㉮에는 전체의 ${F(1, 6)}, 병 ㉯에는 전체의 ${F(1, 5)}만큼 남았다. 병 ㉮와 병 ㉯의 들이의 비를 간단한 자연수의 비로 나타내어라.`),
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    "6-2s-u4-e2-mission-2": {
      prompt: P(`다음 사다리꼴에서 ㉮와 ㉯의 길이의 비는 3:5이고, ㉯와 ㉰의 길이의 비는 8:9이다. ㉮의 길이가 7.2cm일 때 사다리꼴의 넓이는 몇 cm²인가? 소수로 나타내어라.`) + trapezoid,
      answer: "129.6cm²",
      solution: P(`㉯의 길이는 12cm, 높이 ㉰의 길이는 13.5cm이다. 사다리꼴의 넓이는 (7.2+12)×13.5÷2=129.6cm²이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e2-mission-3": {
      prompt: P(`과일 가게에서 수박 한 통을 정가에서 16% 할인하여 판매한 금액은 파인애플 한 개를 정가에서 ${F(1, 5)}만큼 할인하여 판매한 금액의 2배이다. 수박 한 통과 파인애플 한 개의 정가의 비를 간단한 자연수의 비로 나타내어라.`),
      answer: "40:21",
      solution: P(`수박의 판매가는 정가의 84%, 파인애플의 판매가는 정가의 80%이다. 84%×수박 정가=2×80%×파인애플 정가이므로 정가의 비는 40:21이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e2-mission-4": {
      prompt: P(`직각삼각형 ㉮와 정사각형 ㉯의 넓이의 비는 8:3이다. 두 도형의 겹쳐진 부분의 넓이는 ㉮의 넓이의 ${F(6, 25)}일 때, 겹쳐진 부분의 넓이는 ㉯의 넓이의 몇 %인가?`) + overlap,
      answer: "64%",
      solution: P(`겹쳐진 부분의 넓이와 ㉯의 넓이의 비는 ${F(6, 25)}×${F(8, 3)}=64/100이므로 64%이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e2-mission-5": {
      prompt: P(`1분 동안 8.4L의 물이 나오는 수도로 구멍이 난 넓은 욕조에 물을 받으려고 한다. 1분 동안 수도에서 나오는 물의 양과 구멍으로 새는 물의 양의 비율은 8:1이다. 20분 후 이 욕조에 들어 있는 물은 몇 L인지 구하여라. (단, 수도에서 나오는 물의 양은 일정하다.)`),
      answer: "147L",
      solution: P(`1분 동안 빠져나가는 물은 8.4÷8=1.05L이다. 1분 동안 욕조에 더해지는 물은 8.4−1.05=7.35L이므로 20분 후에는 147L이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e2-mission-6": {
      prompt: P(`신영이는 가지고 있던 돈의 ${F(3, 5)}을 쓰고, 지현이는 가지고 있던 돈의 ${F(2, 5)}를 썼더니 신영이와 지현이에게 남은 돈의 비가 7:3이었다. 신영이와 지현이가 처음에 가지고 있던 돈의 비를 간단한 자연수의 비로 나타내어라.`),
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    "6-2s-u4-e3-exploration": {
      prompt: P(`철호와 병식이가 지난주에 가지고 있던 용돈의 비는 3:2였다. 이번 주에는 철호는 900원을 더 받았고, 병식이는 500원을 사용하여 철호와 병식이가 가지고 있는 용돈의 비가 5:3이 되었다. 현재 병식이가 가지고 있는 용돈은 얼마인가?`),
      answer: "9900원",
      solution: P(`처음 용돈을 각각 3x원, 2x원이라 하면 (3x+900):(2x−500)=5:3이다. 이를 풀면 x=5200이고, 현재 병식이의 용돈은 2×5200−500=9900원이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e3-example-1": {
      prompt: P(`갑, 을, 병 세 명이 500m 달리기를 한다. 갑이 결승점을 지날 때 을은 450m 지점을 지나고 병은 480m 지점을 지났다. 을과 병이 일정한 빠르기로 계속 달린다면 병이 결승점을 지날 때 을은 몇 m 지점을 지나겠는가?`),
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    "6-2s-u4-e3-example-2": {
      prompt: P(`1시간에 3분씩 빨리 가는 시계가 있다. 이 시계는 오후 (　)시 (　)분에 1시 30분을 가리키고 있었고, 그날 오후 5시에는 정확한 시각을 가리키고 있었다. (　) 안을 알맞게 채우시오.`),
      answer: "",
      solution: "",
      resultContract: "single-value"
    }
  };

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const [sourceItemId, item] of Object.entries(originals)) {
    const review = root.HSE_SILRYEOK_BATCH25?.items.find(candidate => candidate.sourceItemId === sourceItemId);
    root.HSE_TEXTBOOK_ORIGINALS[sourceItemId] = {
      ...item,
      sourceItemId,
      sourceStructurePreserved: true,
      sourceExact: true,
      independentAnswerCalculated: review?.independent === true,
      handwrittenAnswerMatches: review?.handwriting === "match",
      publisherAnswerVerified: false,
      officialAnswerVerified: false,
      automaticGrading: false
    };
  }
})(typeof window !== "undefined" ? window : globalThis);
