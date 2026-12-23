// 2026-12-21: 일품 6-2 · 확인학습 묶음 pr2 — 교재 PDF 104~116쪽(인쇄 110~122쪽) 2단원 소수의 나눗셈 확인학습 1~102번.
// 틀은 source-6-2-ilpum.js 가 만든다(이 파일이 먼저 실행되어 window.HSE_ILPUM62 에 항목을 넣는다).
// 키: 6-2i-u2-p{교재 PDF 쪽}-practice-{번호}. 출판사 답지가 없어 답·풀이는 직접 풀고 다른 방법(역산·대입·계산)으로 다시 확인했다.
(() => {
  "use strict";
  const R = window.HSE_ILPUM62 = window.HSE_ILPUM62 || {};
  Object.assign(R, {
    "6-2i-u2-p104-practice-1": {
      unit: 2, pdfPage: 104, printedPage: 110, label: "확인학습 1", section: "practice", group: "확인학습", name: "소수의 나눗셈 계산하기",
      prompt: "<p>다음을 계산하세요.</p><p>(1) 179.2 ÷ 6.4</p><p>(2) 7.52 ÷ 1.6</p><p>(3) 13.11 ÷ 5.7</p><p>(4) 71.78 ÷ 1.94</p><p>(5) 28.56 ÷ 2.8</p><p>(6) 3.103 ÷ 1.07</p>",
      answer: "(1) 28 (2) 4.7 (3) 2.3 (4) 37 (5) 10.2 (6) 2.9",
      solution: "<p>나누는 수가 자연수가 되도록 나누어지는 수와 나누는 수에 같은 수를 곱한 뒤 계산합니다.</p><p>(1) 179.2 ÷ 6.4 = 1792 ÷ 64 = 28</p><p>(2) 7.52 ÷ 1.6 = 752 ÷ 160 = 4.7</p><p>(3) 13.11 ÷ 5.7 = 1311 ÷ 570 = 2.3</p><p>(4) 71.78 ÷ 1.94 = 7178 ÷ 194 = 37</p><p>(5) 28.56 ÷ 2.8 = 2856 ÷ 280 = 10.2</p><p>(6) 3.103 ÷ 1.07 = 3103 ÷ 1070 = 2.9</p>",
      similarOf: "6-2-u2-e1-exploration-2"
    },
    "6-2i-u2-p104-practice-2": {
      unit: 2, pdfPage: 104, printedPage: 110, label: "확인학습 2", section: "practice", group: "확인학습", name: "몫의 크기 비교하기",
      prompt: "<p>몫이 큰 것부터 차례로 기호를 쓰세요.</p><div style=\"display:grid;grid-template-columns:repeat(2,auto);gap:6px 40px;width:fit-content;max-width:100%;margin:8px auto;text-align:left;border:1px solid #222;border-radius:6px;padding:8px 22px\"><span>㉠ 15.6 ÷ 1.2</span><span>㉡ 21.6 ÷ 2.4</span><span>㉢ 7.7 ÷ 0.7</span><span>㉣ 44.8 ÷ 6.4</span></div>",
      answer: "㉠, ㉢, ㉡, ㉣",
      solution: "<p>㉠ 15.6 ÷ 1.2 = 156 ÷ 12 = 13</p><p>㉡ 21.6 ÷ 2.4 = 216 ÷ 24 = 9</p><p>㉢ 7.7 ÷ 0.7 = 77 ÷ 7 = 11</p><p>㉣ 44.8 ÷ 6.4 = 448 ÷ 64 = 7</p><p>몫을 비교하면 13 > 11 > 9 > 7 이므로 ㉠, ㉢, ㉡, ㉣ 입니다.</p>",
      similarOf: "6-2s-u2-practice-2-original"
    },
    "6-2i-u2-p104-practice-3": {
      unit: 2, pdfPage: 104, printedPage: 110, label: "확인학습 3", section: "practice", group: "확인학습", name: "두 수 사이의 몫 찾기",
      prompt: "<p>□ 안에 들어갈 수 있는 식을 찾아 기호를 쓰세요.</p><div style=\"text-align:center;margin:8px auto\">2.1 &lt; □ &lt; 2.5</div><div style=\"display:grid;grid-template-columns:repeat(2,auto);gap:6px 40px;width:fit-content;max-width:100%;margin:8px auto;text-align:left;border:1px solid #222;border-radius:6px;padding:8px 22px\"><span>㉠ 9.36 ÷ 3.6</span><span>㉡ 1.036 ÷ 0.37</span><span>㉢ 6.38 ÷ 2.9</span><span>㉣ 5.75 ÷ 2.3</span></div>",
      answer: "㉢",
      solution: "<p>㉠ 9.36 ÷ 3.6 = 936 ÷ 360 = 2.6</p><p>㉡ 1.036 ÷ 0.37 = 1036 ÷ 370 = 2.8</p><p>㉢ 6.38 ÷ 2.9 = 638 ÷ 290 = 2.2</p><p>㉣ 5.75 ÷ 2.3 = 575 ÷ 230 = 2.5</p><p>2.1보다 크고 2.5보다 작은 몫은 2.2인 ㉢ 입니다. (㉣의 몫 2.5는 2.5보다 작지 않습니다.)</p>",
      similarOf: "6-2-u2-e1-mission-1"
    },
    "6-2i-u2-p104-practice-4": {
      unit: 2, pdfPage: 104, printedPage: 110, label: "확인학습 4", section: "practice", group: "확인학습", name: "가장 무거운 몸무게는 가장 가벼운 몸무게의 몇 배",
      prompt: "<p>다음 표에서 몸무게가 가장 무거운 학생의 몸무게는 가장 가벼운 학생 몸무게의 몇 배인가요?</p><table style=\"border-collapse:collapse;margin:8px auto\"><tr><td style=\"border:1px solid #222;padding:4px 12px;text-align:center\">재민</td><td style=\"border:1px solid #222;padding:4px 12px;text-align:center\">현지</td><td style=\"border:1px solid #222;padding:4px 12px;text-align:center\">회수</td><td style=\"border:1px solid #222;padding:4px 12px;text-align:center\">진혁</td></tr><tr><td style=\"border:1px solid #222;padding:4px 12px;text-align:center\">53.1 kg</td><td style=\"border:1px solid #222;padding:4px 12px;text-align:center\">56.64 kg</td><td style=\"border:1px solid #222;padding:4px 12px;text-align:center\">35.4 kg</td><td style=\"border:1px solid #222;padding:4px 12px;text-align:center\">42.6 kg</td></tr></table>",
      answer: "1.6배",
      solution: "<p>가장 무거운 학생은 현지(56.64 kg), 가장 가벼운 학생은 회수(35.4 kg) 입니다.</p><p>(가장 무거운 학생의 몸무게) ÷ (가장 가벼운 학생의 몸무게) = 56.64 ÷ 35.4 = 5664 ÷ 3540 = 1.6(배)</p>"
    },
    "6-2i-u2-p104-practice-5": {
      unit: 2, pdfPage: 104, printedPage: 110, label: "확인학습 5", section: "practice", group: "확인학습", name: "몫이 같은 나눗셈 고르기",
      prompt: "<p>10.08 ÷ 8.4와 몫이 같은 나눗셈을 모두 고르세요.</p><div style=\"display:grid;grid-template-columns:repeat(2,auto);gap:6px 40px;width:fit-content;max-width:100%;margin:8px auto;text-align:left\"><span>① 100.8 ÷ 84</span><span>② 1008 ÷ 0.084</span><span>③ 1.008 ÷ 0.84</span><span>④ 10080 ÷ 840</span></div>",
      answer: "①, ③",
      solution: "<p>10.08 ÷ 8.4 = 1.2 입니다.</p><p>① 100.8 ÷ 84: 10.08 ÷ 8.4의 나누어지는 수와 나누는 수에 각각 10을 곱한 것이므로 몫이 같습니다.</p><p>② 1008 ÷ 0.084: 10.08 ÷ 8.4에서 나누어지는 수는 100배가 되고 나누는 수는 0.01배가 되어 몫이 10000배(12000)가 됩니다.</p><p>③ 1.008 ÷ 0.84: 10.08 ÷ 8.4의 나누어지는 수와 나누는 수를 각각 10으로 나눈 것이므로 몫이 같습니다.</p><p>④ 10080 ÷ 840 = 12 로 몫이 다릅니다.</p><p>따라서 몫이 같은 것은 ①, ③ 입니다.</p>",
      similarOf: "6-2s-u2-practice-5-original"
    },
    "6-2i-u2-p104-practice-6": {
      unit: 2, pdfPage: 104, printedPage: 110, label: "확인학습 6", section: "practice", group: "확인학습", name: "식을 만족하는 수 구하여 몇 배인지 구하기",
      copyOf: "6-2s-u2-practice-7-original", similarOf: "6-2-u2-e1-example-2"
    },
    "6-2i-u2-p104-practice-7": {
      unit: 2, pdfPage: 104, printedPage: 110, label: "확인학습 7", section: "practice", group: "확인학습", name: "밀가루로 만들 수 있는 과자 수",
      prompt: "<p>과자 한 개를 만드는데 밀가루가 18.2 g 필요하다. 밀가루 291.2 g으로 만들 수 있는 과자는 몇 개인가요?</p>",
      answer: "16개",
      solution: "<p>(만들 수 있는 과자 수) = (전체 밀가루의 양) ÷ (과자 한 개에 필요한 밀가루의 양)</p><p>291.2 ÷ 18.2 = 2912 ÷ 182 = 16(개)</p>",
      similarOf: "6-2s-u2-t36"
    },
    "6-2i-u2-p105-practice-8": {
      unit: 2, pdfPage: 105, printedPage: 111, label: "확인학습 8", section: "practice", group: "확인학습", name: "몸무게는 몇 배",
      prompt: "<p>근영이의 몸무게는 46.8 kg이고 근영이네 강아지의 무게는 3.6 kg이다. 근영이의 몸무게는 강아지의 무게의 몇 배인가요?</p>",
      answer: "13배",
      solution: "<p>(근영이의 몸무게) ÷ (강아지의 무게) = 46.8 ÷ 3.6 = 468 ÷ 36 = 13(배)</p>"
    },
    "6-2i-u2-p105-practice-9": {
      unit: 2, pdfPage: 105, printedPage: 111, label: "확인학습 9", section: "practice", group: "확인학습", name: "화물차에 실을 수 있는 상자 수",
      prompt: "<p>짐을 2500 kg까지 실을 수 있는 화물차가 있다. 이 화물차에 무게가 37.25 kg인 상자를 몇 개까지 실을 수 있나요?</p>",
      answer: "67개",
      solution: "<p>2500 ÷ 37.25 = 250000 ÷ 3725 = 67.11… 이므로 몫의 자연수 부분은 67입니다.</p><p>37.25 × 67 = 2495.75(kg), 37.25 × 68 = 2533(kg)으로 68개는 2500 kg을 넘습니다. 따라서 67개까지 실을 수 있습니다.</p>",
      similarOf: "6-2-u2-t3-4"
    },
    "6-2i-u2-p105-practice-10": {
      unit: 2, pdfPage: 105, printedPage: 111, label: "확인학습 10", section: "practice", group: "확인학습", name: "원 둘레에 일정한 간격으로 세울 수 있는 학생 수",
      prompt: "<p>운동장에 원을 그리고 원 위에 9.87 m 간격으로 학생들을 세우려고 한다. 원의 둘레가 177.66 m일 때, 학생을 몇 명 세울 수 있나요?</p>",
      answer: "18명",
      solution: "<p>원 위에 일정한 간격으로 세우면 학생 수와 간격의 수가 같습니다.</p><p>(학생 수) = (원의 둘레) ÷ (간격) = 177.66 ÷ 9.87 = 17766 ÷ 987 = 18(명)</p>"
    },
    "6-2i-u2-p105-practice-11": {
      unit: 2, pdfPage: 105, printedPage: 111, label: "확인학습 11", section: "practice", group: "확인학습", name: "몫보다 큰 수가 되는 □ 안의 숫자의 합",
      prompt: "<p>□ 안에 들어갈 수 있는 숫자들의 합을 구하세요.</p><div style=\"text-align:center;margin:8px auto\">18.473 ÷ 3.5 &lt; 5.2□9</div>",
      answer: "24",
      solution: "<p>18.473 ÷ 3.5 = 18473 ÷ 3500 = 5.278 입니다.</p><p>5.278 < 5.2□9 에서 □가 7이면 5.279로 5.278보다 크고, □가 6이면 5.269로 5.278보다 작습니다.</p><p>따라서 □ 안에 들어갈 수 있는 숫자는 7, 8, 9 이고, 합은 7 + 8 + 9 = 24 입니다.</p>",
      similarOf: "6-2-u2-practice-3"
    },
    "6-2i-u2-p105-practice-12": {
      unit: 2, pdfPage: 105, printedPage: 111, label: "확인학습 12", section: "practice", group: "확인학습", name: "두 몫 사이에 들어갈 수 있는 숫자의 합",
      prompt: "<p>1부터 9까지의 숫자 중 □ 안에 들어갈 수 있는 숫자들의 합을 구하세요.</p><div style=\"text-align:center;margin:8px auto\">33.48 ÷ 5.4 &lt; 6.□ &lt; 26.13 ÷ 3.9</div>",
      answer: "18",
      solution: "<p>33.48 ÷ 5.4 = 6.2, 26.13 ÷ 3.9 = 6.7 입니다.</p><p>6.2 < 6.□ < 6.7 이므로 □ 안에 들어갈 수 있는 숫자는 3, 4, 5, 6 입니다.</p><p>따라서 합은 3 + 4 + 5 + 6 = 18 입니다.</p>",
      similarOf: "6-2s-u2-practice-9-original"
    },
    "6-2i-u2-p105-practice-13": {
      unit: 2, pdfPage: 105, printedPage: 111, label: "확인학습 13", section: "practice", group: "확인학습", name: "식을 만족하는 소수 한 자리 수의 개수",
      copyOf: "6-2s-u2-practice-17-original", similarOf: "6-2-u2-e1-mission-3"
    },
    "6-2i-u2-p105-practice-14": {
      unit: 2, pdfPage: 105, printedPage: 111, label: "확인학습 14", section: "practice", group: "확인학습", name: "몸무게가 몇 배인지 알 때 몸무게 구하기",
      prompt: "<p>호야네 가족이 몸무게를 쟀다. 아버지의 몸무게는 어머니의 몸무게의 1.2배이고, 어머니의 몸무게는 호야의 몸무게의 1.4배이다. 아버지의 몸무게가 63.84 kg일 때, 호야의 몸무게는 몇 kg인가요?</p>",
      answer: "38 kg",
      solution: "<p>(어머니의 몸무게) = (아버지의 몸무게) ÷ 1.2 = 63.84 ÷ 1.2 = 53.2(kg)</p><p>(호야의 몸무게) = (어머니의 몸무게) ÷ 1.4 = 53.2 ÷ 1.4 = 38(kg)</p><p>(확인: 38 × 1.4 = 53.2, 53.2 × 1.2 = 63.84)</p>",
      similarOf: "6-2-u2-practice-93"
    },
    "6-2i-u2-p105-practice-15": {
      unit: 2, pdfPage: 105, printedPage: 111, label: "확인학습 15", section: "practice", group: "확인학습", name: "나눗셈 세로식의 빈 칸 채우기",
      copyOf: "6-2s-u2-practice-15-original", similarOf: "6-2-u2-t1-4"
    },
    "6-2i-u2-p106-practice-16": {
      unit: 2, pdfPage: 106, printedPage: 112, label: "확인학습 16", section: "practice", group: "확인학습", name: "몫을 소수 둘째 자리까지 반올림하기",
      prompt: "<p>다음 나눗셈의 몫을 반올림하여 소수 둘째 자리까지 구하세요.</p><p>(1) 27.04 ÷ 3.9</p><p>(2) 90.6 ÷ 15.3</p><p>(3) 13.69 ÷ 4.15</p><p>(4) 48.37 ÷ 8.87</p><p>(5) 102.4 ÷ 11.9</p><p>(6) 43.15 ÷ 9.4</p>",
      answer: "(1) 6.93 (2) 5.92 (3) 3.30 (4) 5.45 (5) 8.61 (6) 4.59",
      solution: "<p>몫을 소수 셋째 자리까지 구하고 소수 셋째 자리에서 반올림합니다.</p><p>(1) 27.04 ÷ 3.9 = 6.9333…, 소수 셋째 자리 숫자가 3이므로 버림하여 6.93</p><p>(2) 90.6 ÷ 15.3 = 5.9215…, 소수 셋째 자리 숫자가 1이므로 버림하여 5.92</p><p>(3) 13.69 ÷ 4.15 = 3.2987…, 소수 셋째 자리 숫자가 8이므로 올림하여 3.30</p><p>(4) 48.37 ÷ 8.87 = 5.4532…, 소수 셋째 자리 숫자가 3이므로 버림하여 5.45</p><p>(5) 102.4 ÷ 11.9 = 8.6050…, 소수 셋째 자리 숫자가 5이므로 올림하여 8.61</p><p>(6) 43.15 ÷ 9.4 = 4.5904…, 소수 셋째 자리 숫자가 0이므로 버림하여 4.59</p>",
      similarOf: "6-2-u2-e3-exploration-1"
    },
    "6-2i-u2-p106-practice-17": {
      unit: 2, pdfPage: 106, printedPage: 112, label: "확인학습 17", section: "practice", group: "확인학습", name: "몇 배인지 반올림하여 소수 둘째 자리까지",
      prompt: "<p>큰 추의 무게는 158 g이고, 작은 추의 무게는 24 g이다. 큰 추는 작은 추의 무게의 약 몇 배인지 반올림하여 소수 둘째 자리까지 나타내세요.</p>",
      answer: "6.58배",
      solution: "<p>(큰 추의 무게) ÷ (작은 추의 무게) = 158 ÷ 24 = 6.5833…, 소수 셋째 자리 숫자가 3이므로 버림하여 6.58(배)</p>",
      similarOf: "6-2-u2-e3-example-3"
    },
    "6-2i-u2-p106-practice-18": {
      unit: 2, pdfPage: 106, printedPage: 112, label: "확인학습 18", section: "practice", group: "확인학습", name: "한 시간에 달린 거리를 반올림하여 소수 첫째 자리까지",
      prompt: "<p>고속버스가 1시간 24분 동안 145 km를 달렸다. 이 고속버스는 한 시간에 약 몇 km를 달린 셈인지 반올림하여 소수 첫째 자리까지 나타내세요.</p>",
      answer: "103.6 km",
      solution: "<p>24분 = 24 ÷ 60 = 0.4시간 이므로 1시간 24분 = 1.4시간 입니다.</p><p>(한 시간 동안 달린 거리) = 145 ÷ 1.4 = 103.571…, 소수 둘째 자리 숫자가 7이므로 올림하여 103.6(km)</p>",
      similarOf: "6-2s-u2-t26"
    },
    "6-2i-u2-p106-practice-19": {
      unit: 2, pdfPage: 106, printedPage: 112, label: "확인학습 19", section: "practice", group: "확인학습", name: "강아지가 먹는 양은 고양이의 약 몇 배",
      prompt: "<p>은미네 집에서 기르는 강아지는 하루에 먹이를 128.7 g 먹고 고양이는 57.3 g 먹는다. 강아지는 고양이의 약 몇 배를 먹는지 반올림하여 소수 첫째 자리까지 구하세요.</p>",
      answer: "2.2배",
      solution: "<p>(강아지가 먹는 양) ÷ (고양이가 먹는 양) = 128.7 ÷ 57.3 = 2.246…, 소수 둘째 자리 숫자가 4이므로 버림하여 2.2(배)</p>",
      similarOf: "6-2s-u2-t33"
    },
    "6-2i-u2-p106-practice-20": {
      unit: 2, pdfPage: 106, printedPage: 112, label: "확인학습 20", section: "practice", group: "확인학습", name: "직사각형의 가로를 반올림하여 소수 둘째 자리까지",
      prompt: "<p>넓이가 72.4 cm<sup>2</sup>인 직사각형 모양의 종이가 있다. 세로가 9.7 cm일 때 종이의 가로는 약 몇 cm인지 반올림하여 소수 둘째 자리까지 나타내세요.</p>",
      answer: "7.46 cm",
      solution: "<p>(직사각형의 넓이) = (가로) × (세로) 이므로 (가로) = (넓이) ÷ (세로) 입니다.</p><p>(가로) = 72.4 ÷ 9.7 = 7.4639…, 소수 셋째 자리 숫자가 3이므로 버림하여 7.46(cm)</p>",
      similarOf: "6-2s-u2-practice-58-original"
    },
    "6-2i-u2-p106-practice-21": {
      unit: 2, pdfPage: 106, printedPage: 112, label: "확인학습 21", section: "practice", group: "확인학습", name: "큰 못은 작은 못의 약 몇 배",
      prompt: "<p>큰 못의 무게는 26.1 g이고, 작은 못의 무게는 4.9 g이다. 큰 못의 무게는 작은 못의 무게의 약 몇 배인지 반올림하여 소수 둘째 자리까지 구하세요.</p>",
      answer: "5.33배",
      solution: "<p>(큰 못의 무게) ÷ (작은 못의 무게) = 26.1 ÷ 4.9 = 5.3265…, 소수 셋째 자리 숫자가 6이므로 올림하여 5.33(배)</p>",
      similarOf: "6-2s-u2-t33"
    },
    "6-2i-u2-p106-practice-22": {
      unit: 2, pdfPage: 106, printedPage: 112, label: "확인학습 22", section: "practice", group: "확인학습", name: "에베레스트산의 높이는 한라산의 약 몇 배",
      prompt: "<p>우리나라에서 가장 높은 한라산의 높이는 1.95 km이고, 세계에서 가장 높은 산인 에베레스트산의 높이는 한라산보다 6.898 km 더 높다고 한다. 에베레스트산의 높이는 한라산 높이의 몇 배인지 반올림하여 소수 둘째 자리까지 나타내세요.</p>",
      answer: "4.54배",
      solution: "<p>(에베레스트산의 높이) = 1.95 + 6.898 = 8.848(km)</p><p>(에베레스트산의 높이) ÷ (한라산의 높이) = 8.848 ÷ 1.95 = 4.5374…, 소수 셋째 자리 숫자가 7이므로 올림하여 4.54(배)</p>",
      similarOf: "6-2-u2-e3-example-3"
    },
    "6-2i-u2-p107-practice-23": {
      unit: 2, pdfPage: 107, printedPage: 113, label: "확인학습 23", section: "practice", group: "확인학습", name: "직사각형의 가로는 세로의 몇 배",
      copyOf: "6-2s-u2-practice-55-original", similarOf: "6-2-u2-e3-example-3"
    },
    "6-2i-u2-p107-practice-24": {
      unit: 2, pdfPage: 107, printedPage: 113, label: "확인학습 24", section: "practice", group: "확인학습", name: "기차가 다리를 완전히 통과하는 데 걸리는 시간",
      prompt: "<p>길이가 136 m인 기차가 한 시간에 204 km를 달린다. 이 기차가 같은 빠르기로 길이가 0.7 km인 다리를 완전히 통과하는데 걸리는 시간은 몇 분인지 반올림하여 소수 첫째 자리까지 나타내세요.</p>",
      answer: "0.2분",
      solution: "<p>기차가 다리를 완전히 통과하려면 (기차의 길이) + (다리의 길이)만큼 달려야 합니다.</p><p>136 m = 0.136 km 이므로 달려야 하는 거리는 0.136 + 0.7 = 0.836(km) 입니다.</p><p>한 시간(60분)에 204 km를 가므로 1분에 204 ÷ 60 = 3.4(km)를 갑니다.</p><p>걸리는 시간은 0.836 ÷ 3.4 = 0.2458…(분) 이고 소수 둘째 자리 숫자가 4이므로 버림하여 0.2분입니다.</p>",
      similarOf: "6-2s-u2-t57"
    },
    "6-2i-u2-p107-practice-25": {
      unit: 2, pdfPage: 107, printedPage: 113, label: "확인학습 25", section: "practice", group: "확인학습", name: "수 카드로 몫이 가장 작은 나눗셈식 만들기",
      prompt: "<p><span style=\"display:inline-block;min-width:24px;padding:3px 7px;margin:0 4px;border:1px solid #222;border-radius:3px;text-align:center;line-height:1.3\">6</span><span style=\"display:inline-block;min-width:24px;padding:3px 7px;margin:0 4px;border:1px solid #222;border-radius:3px;text-align:center;line-height:1.3\">3</span><span style=\"display:inline-block;min-width:24px;padding:3px 7px;margin:0 4px;border:1px solid #222;border-radius:3px;text-align:center;line-height:1.3\">1</span><span style=\"display:inline-block;min-width:24px;padding:3px 7px;margin:0 4px;border:1px solid #222;border-radius:3px;text-align:center;line-height:1.3\">4</span><span style=\"display:inline-block;min-width:24px;padding:3px 7px;margin:0 4px;border:1px solid #222;border-radius:3px;text-align:center;line-height:1.3\">7</span> 5장의 수 카드를 □ 안에 한 번씩 써넣어 몫이 가장 작은 나눗셈식을 만들고 그때의 몫을 반올림하여 소수 둘째 자리까지 구하세요.</p><div style=\"text-align:center;margin:8px auto\">□.□□ ÷ □.□</div>",
      answer: "0.18 (1.34 ÷ 7.6)",
      solution: "<p>몫이 가장 작으려면 나누어지는 수는 가장 작게, 나누는 수는 가장 크게 만들어야 합니다.</p><p>나누어지는 수 □.□□ 는 작은 수부터 1, 3, 4를 차례로 써서 1.34, 나누는 수 □.□ 는 남은 7, 6으로 큰 수부터 써서 7.6 입니다.</p><p>1.34 ÷ 7.6 = 0.1763… 이고 소수 셋째 자리 숫자가 6이므로 올림하여 0.18 입니다.</p><p>(확인: 5장의 카드를 쓰는 모든 경우를 따져 보아도 몫이 가장 작은 경우는 1.34 ÷ 7.6 입니다.)</p>",
      similarOf: "6-2s-u2-practice-43-original"
    },
    "6-2i-u2-p107-practice-26": {
      unit: 2, pdfPage: 107, printedPage: 113, label: "확인학습 26", section: "practice", group: "확인학습", name: "수 카드로 몫이 가장 작은 나눗셈식 만들기(소수 두 자리 수)",
      prompt: "<p>다음의 수 카드를 한 번씩 모두 사용하여 (소수 두 자리 수) ÷ (소수 두 자리 수)의 나눗셈식을 만들려고 한다. 몫이 가장 작게 되는 나눗셈식의 몫을 반올림하여 소수 둘째 자리까지 구하세요.</p><div style=\"text-align:center;margin:8px auto\"><span style=\"display:inline-block;min-width:24px;padding:3px 7px;margin:0 4px;border:1px solid #222;border-radius:3px;text-align:center;line-height:1.3\">6</span><span style=\"display:inline-block;min-width:24px;padding:3px 7px;margin:0 4px;border:1px solid #222;border-radius:3px;text-align:center;line-height:1.3\">4</span><span style=\"display:inline-block;min-width:24px;padding:3px 7px;margin:0 4px;border:1px solid #222;border-radius:3px;text-align:center;line-height:1.3\">8</span><span style=\"display:inline-block;min-width:24px;padding:3px 7px;margin:0 4px;border:1px solid #222;border-radius:3px;text-align:center;line-height:1.3\">3</span><span style=\"display:inline-block;min-width:24px;padding:3px 7px;margin:0 4px;border:1px solid #222;border-radius:3px;text-align:center;line-height:1.3\">9</span><span style=\"display:inline-block;min-width:24px;padding:3px 7px;margin:0 4px;border:1px solid #222;border-radius:3px;text-align:center;line-height:1.3\">1</span></div>",
      answer: "0.14 (1.34 ÷ 9.86)",
      solution: "<p>몫이 가장 작으려면 나누어지는 수는 가장 작게, 나누는 수는 가장 크게 만들어야 합니다.</p><p>소수 두 자리 수는 □.□□ 꼴이므로 카드 6장을 3장씩 나눕니다. 나누어지는 수는 가장 작은 카드 1, 3, 4로 1.34, 나누는 수는 남은 카드 6, 8, 9로 가장 큰 수 9.86을 만듭니다.</p><p>1.34 ÷ 9.86 = 0.1359… 이고 소수 셋째 자리 숫자가 5이므로 올림하여 0.14 입니다.</p><p>(확인: 카드를 쓰는 모든 경우를 따져 보아도 몫이 가장 작은 경우는 1.34 ÷ 9.86 입니다.)</p>",
      similarOf: "6-2-u2-e3-mission-2"
    },
    "6-2i-u2-p107-practice-27": {
      unit: 2, pdfPage: 107, printedPage: 113, label: "확인학습 27", section: "practice", group: "확인학습", name: "가장 적은 횟수로 똑같이 나누어 옮기기",
      prompt: "<p>민수는 최대 85.3 kg까지 실을 수 있는 손수레로 쌀을 똑같이 나누어 옮기려고 한다. 가장 적은 횟수로 논에 있는 쌀 345.75 kg을 민수네 집에 있는 창고로 모두 옮기려면 한 번에 몇 kg씩 옮겨야 하는가요?</p>",
      answer: "69.15 kg",
      solution: "<p>345.75 ÷ 85.3 = 4.05… 이므로 4번으로는 모두 옮길 수 없고, 가장 적은 횟수는 5번입니다. (4번이면 한 번에 345.75 ÷ 4 = 86.4375(kg)이 되어 85.3 kg을 넘습니다.)</p><p>5번에 똑같이 나누어 옮기므로 한 번에 345.75 ÷ 5 = 69.15(kg)씩 옮깁니다.</p>",
      similarOf: "6-2s-u2-practice-59-original"
    },
    "6-2i-u2-p107-practice-28": {
      unit: 2, pdfPage: 107, printedPage: 113, label: "확인학습 28", section: "practice", group: "확인학습", name: "상자를 가장 적게 사용하여 똑같이 나누어 담기",
      prompt: "<p>밀가루 121.98 kg을 최대 6.5 kg까지 들어가는 상자에 똑같이 나누어 담으려고 한다. 상자를 가장 적게 사용했을 때 한 상자에 담기는 밀가루는 몇 kg인가요?</p>",
      answer: "6.42 kg",
      solution: "<p>121.98 ÷ 6.5 = 18.76… 이므로 18개로는 모두 담을 수 없고(18개이면 한 상자에 121.98 ÷ 18 = 6.77(kg)이 되어 6.5 kg을 넘습니다), 가장 적게 사용하는 상자는 19개입니다.</p><p>한 상자에 담기는 밀가루는 121.98 ÷ 19 = 6.42(kg) 입니다.</p>",
      similarOf: "6-2-u2-e3-example-4"
    },
    "6-2i-u2-p107-practice-29": {
      unit: 2, pdfPage: 107, printedPage: 113, label: "확인학습 29", section: "practice", group: "확인학습", name: "반올림한 몫이 정해질 때 □ 안에 들어갈 수 있는 숫자 찾기(자연수)",
      prompt: "<p>다음 나눗셈의 몫을 소수 첫째 자리에서 반올림하여 나타내면 5이다. 1부터 9까지의 숫자 중에서 □ 안에 들어갈 수 있는 숫자를 모두 구하세요.</p><div style=\"text-align:center;margin:8px auto\">□.4 ÷ 1.6</div>",
      answer: "7, 8",
      solution: "<p>몫을 소수 첫째 자리에서 반올림하여 5가 되려면 몫이 4.5 이상 5.5 미만이어야 합니다.</p><p>□.4 가 1.6 × 4.5 = 7.2 이상 1.6 × 5.5 = 8.8 미만이어야 하므로 □.4 는 7.4 또는 8.4 입니다.</p><p>(확인: 7.4 ÷ 1.6 = 4.625 → 5, 8.4 ÷ 1.6 = 5.25 → 5, 6.4 ÷ 1.6 = 4 → 4, 9.4 ÷ 1.6 = 5.875 → 6) 따라서 □ 안에 들어갈 수 있는 숫자는 7, 8 입니다.</p>",
      similarOf: "6-2-u2-e3-example-2"
    },
    "6-2i-u2-p107-practice-30": {
      unit: 2, pdfPage: 107, printedPage: 113, label: "확인학습 30", section: "practice", group: "확인학습", name: "반올림한 몫이 정해질 때 □ 안에 들어갈 수 있는 숫자 찾기(소수 첫째 자리)",
      prompt: "<p>다음 나눗셈의 몫을 반올림하여 소수 첫째 자리까지 나타내면 5.4이다. 1부터 9까지의 숫자 중에서 □ 안에 들어갈 수 있는 숫자를 모두 구하세요.</p><div style=\"text-align:center;margin:8px auto\">15.□ ÷ 2.9</div>",
      answer: "6, 7, 8",
      solution: "<p>몫을 반올림하여 소수 첫째 자리까지 나타내서 5.4가 되려면 몫이 5.35 이상 5.45 미만이어야 합니다.</p><p>15.□ 가 2.9 × 5.35 = 15.515 이상 2.9 × 5.45 = 15.805 미만이어야 하므로 15.□ 는 15.6, 15.7, 15.8 입니다.</p><p>(확인: 15.6 ÷ 2.9 = 5.37…, 15.8 ÷ 2.9 = 5.44…, 15.5 ÷ 2.9 = 5.34…, 15.9 ÷ 2.9 = 5.48…) 따라서 □ 안에 들어갈 수 있는 숫자는 6, 7, 8 입니다.</p>",
      similarOf: "6-2s-u2-t27"
    },
    "6-2i-u2-p108-practice-31": {
      unit: 2, pdfPage: 108, printedPage: 114, label: "확인학습 31", section: "practice", group: "확인학습", name: "반올림한 몫이 정해질 때 □ 안에 들어갈 수 있는 숫자 수(소수 둘째 자리)",
      prompt: "<p>다음 나눗셈의 몫을 반올림하여 소수 둘째 자리까지 나타내면 0.82이다. 1부터 9까지의 숫자 중에서 □ 안에 들어갈 수 있는 숫자는 모두 몇 개인가요?</p><div style=\"text-align:center;margin:8px auto\">6.7□ ÷ 8.2</div>",
      answer: "6개",
      solution: "<p>몫이 0.815 이상 0.825 미만이어야 합니다.</p><p>6.7□ 는 8.2 × 0.815 = 6.683 이상 8.2 × 0.825 = 6.765 미만이어야 하므로 6.71, 6.72, 6.73, 6.74, 6.75, 6.76 입니다.</p><p>(확인: 6.76 ÷ 8.2 = 0.8243… → 0.82, 6.77 ÷ 8.2 = 0.8256… → 0.83) 따라서 □ 안에 들어갈 수 있는 숫자는 1, 2, 3, 4, 5, 6 으로 모두 6개입니다.</p>",
      similarOf: "6-2-u2-practice-46"
    },
    "6-2i-u2-p108-practice-32": {
      unit: 2, pdfPage: 108, printedPage: 114, label: "확인학습 32", section: "practice", group: "확인학습", name: "반올림한 몫이 정해질 때 □ 안에 들어갈 수 있는 숫자 찾기(소수 셋째 자리가 있는 수)",
      prompt: "<p>다음 나눗셈의 몫을 반올림하여 소수 둘째 자리까지 나타내면 0.61이다. 1부터 9까지의 숫자 중에서 □ 안에 들어갈 수 있는 숫자를 모두 구하세요.</p><div style=\"text-align:center;margin:8px auto\">2.52□3 ÷ 4.1</div>",
      answer: "1",
      solution: "<p>몫이 0.605 이상 0.615 미만이어야 합니다.</p><p>2.52□3 은 4.1 × 0.605 = 2.4805 이상 4.1 × 0.615 = 2.5215 미만이어야 합니다.</p><p>□ 가 1이면 2.5213으로 2.5215보다 작고, □ 가 2이면 2.5223으로 2.5215보다 큽니다. 따라서 □ 안에 들어갈 수 있는 숫자는 1 뿐입니다.</p><p>(확인: 2.5213 ÷ 4.1 = 0.6149… → 0.61, 2.5223 ÷ 4.1 = 0.6152… → 0.62)</p>",
      similarOf: "6-2s-u2-practice-47-original"
    },
    "6-2i-u2-p108-practice-33": {
      unit: 2, pdfPage: 108, printedPage: 114, label: "확인학습 33", section: "practice", group: "확인학습", name: "반올림한 몫이 정해질 때 가장 작은 수",
      prompt: "<p>어떤 수를 3.8로 나눈 몫을 반올림하여 소수 첫째 자리까지 나타내면 0.7이 된다. 어떤 수 중에서 가장 작은 수를 구하세요.</p>",
      answer: "2.47",
      solution: "<p>몫을 반올림하여 소수 첫째 자리까지 나타내면 0.7이 되는 몫은 0.65 이상 0.75 미만입니다.</p><p>어떤 수가 가장 작을 때는 몫이 가장 작은 0.65일 때이므로 (어떤 수) = 0.65 × 3.8 = 2.47 입니다.</p><p>(확인: 2.47 ÷ 3.8 = 0.65 → 0.7)</p>",
      similarOf: "6-2s-u2-practice-48-original"
    },
    "6-2i-u2-p108-practice-34": {
      unit: 2, pdfPage: 108, printedPage: 114, label: "확인학습 34", section: "practice", group: "확인학습", name: "반올림한 몫이 정해질 때 나누는 수가 될 수 있는 수의 개수",
      prompt: "<p>15.88 ÷ ㉠의 몫을 반올림하여 소수 첫째 자리까지 나타내면 4.2가 된다. ㉠이 소수 두 자리 수라고 할 때, ㉠이 될 수 있는 수는 모두 몇 개인가요?</p>",
      answer: "8개",
      solution: "<p>풀이 기준: 3.80은 3.8과 같으므로 소수 두 자리 수로 세지 않습니다.</p><p>몫을 반올림하여 4.2가 되려면 몫이 4.15 이상 4.25 미만이어야 합니다.</p><p>몫이 클수록 나누는 수는 작으므로 15.88 ÷ ㉠ < 4.25 에서 ㉠ > 15.88 ÷ 4.25 = 3.736…, 15.88 ÷ ㉠ ≥ 4.15 에서 ㉠ ≤ 15.88 ÷ 4.15 = 3.826… 입니다.</p><p>3.736… < ㉠ ≤ 3.826… 인 소수 두 자리 수는 3.74, 3.75, 3.76, 3.77, 3.78, 3.79, 3.80, 3.81, 3.82 이고, 이 중 3.80을 빼면 모두 8개입니다.</p><p>(확인: 15.88 ÷ 3.74 = 4.246… → 4.2, 15.88 ÷ 3.82 = 4.157… → 4.2, 15.88 ÷ 3.73 = 4.257… → 4.3, 15.88 ÷ 3.83 = 4.146… → 4.1)</p>",
      similarOf: "6-2-u2-e3-mission-5"
    },
    "6-2i-u2-p108-practice-35": {
      unit: 2, pdfPage: 108, printedPage: 114, label: "확인학습 35", section: "practice", group: "확인학습", name: "나눗셈식에서 □ 안의 수 구하기(나머지가 있는 식)",
      copyOf: "6-2s-u2-practice-66-original", similarOf: "6-2-u2-e4-example-4"
    },
    "6-2i-u2-p108-practice-36": {
      unit: 2, pdfPage: 108, printedPage: 114, label: "확인학습 36", section: "practice", group: "확인학습", name: "나머지가 없는 나눗셈 찾기",
      prompt: "<p>나눗셈의 몫을 소수 첫째 자리까지 구했을 때 나머지가 없는 것을 찾아 기호를 쓰세요.</p><div style=\"display:grid;grid-template-columns:repeat(2,auto);gap:6px 40px;width:fit-content;max-width:100%;margin:8px auto;text-align:left\"><span>㉠ 3.7 ÷ 2.1</span><span>㉡ 52 ÷ 7.3</span><span>㉢ 27 ÷ 22.5</span><span>㉣ 96.5 ÷ 4.6</span></div>",
      answer: "㉢",
      solution: "<p>㉠ 3.7 ÷ 2.1 의 몫을 소수 첫째 자리까지 구하면 1.7이고, 나머지는 3.7 − 2.1 × 1.7 = 3.7 − 3.57 = 0.13 입니다.</p><p>㉡ 52 ÷ 7.3 의 몫을 소수 첫째 자리까지 구하면 7.1이고, 나머지는 52 − 7.3 × 7.1 = 52 − 51.83 = 0.17 입니다.</p><p>㉢ 27 ÷ 22.5 의 몫을 소수 첫째 자리까지 구하면 1.2이고, 나머지는 27 − 22.5 × 1.2 = 27 − 27 = 0 입니다.</p><p>㉣ 96.5 ÷ 4.6 의 몫을 소수 첫째 자리까지 구하면 20.9이고, 나머지는 96.5 − 4.6 × 20.9 = 96.5 − 96.14 = 0.36 입니다.</p><p>나머지가 0인 것은 ㉢ 입니다.</p>",
      similarOf: "6-2-u2-e4-mission-1"
    },
    "6-2i-u2-p108-practice-37": {
      unit: 2, pdfPage: 108, printedPage: 114, label: "확인학습 37", section: "practice", group: "확인학습", name: "나머지가 큰 것부터 차례로 쓰기",
      prompt: "<p>나눗셈의 몫을 소수 첫째 자리까지 구했을 때 나머지가 가장 큰 것부터 차례로 기호를 쓰세요.</p><div style=\"display:grid;grid-template-columns:repeat(2,auto);gap:6px 40px;width:fit-content;max-width:100%;margin:8px auto;text-align:left\"><span>㉠ 46.2 ÷ 1.56</span><span>㉡ 66.01 ÷ 3.3</span><span>㉢ 100.4 ÷ 28.1</span><span>㉣ 73 ÷ 12.9</span></div>",
      answer: "㉢, ㉣, ㉠, ㉡",
      solution: "<p>㉠ 46.2 ÷ 1.56 의 몫을 소수 첫째 자리까지 구하면 29.6이고, 나머지는 46.2 − 1.56 × 29.6 = 46.2 − 46.176 = 0.024 입니다.</p><p>㉡ 66.01 ÷ 3.3 의 몫을 소수 첫째 자리까지 구하면 20.0이고, 나머지는 66.01 − 3.3 × 20.0 = 66.01 − 66 = 0.01 입니다.</p><p>㉢ 100.4 ÷ 28.1 의 몫을 소수 첫째 자리까지 구하면 3.5이고, 나머지는 100.4 − 28.1 × 3.5 = 100.4 − 98.35 = 2.05 입니다.</p><p>㉣ 73 ÷ 12.9 의 몫을 소수 첫째 자리까지 구하면 5.6이고, 나머지는 73 − 12.9 × 5.6 = 73 − 72.24 = 0.76 입니다.</p><p>나머지를 비교하면 2.05 > 0.76 > 0.024 > 0.01 이므로 ㉢, ㉣, ㉠, ㉡ 입니다.</p>",
      similarOf: "6-2s-u2-practice-65-original"
    },
    "6-2i-u2-p108-practice-38": {
      unit: 2, pdfPage: 108, printedPage: 114, label: "확인학습 38", section: "practice", group: "확인학습", name: "두 나눗셈의 나머지의 합",
      prompt: "<p>나눗셈의 몫을 자연수 부분까지 구했을 때 ㉠의 나머지와 ㉡의 나머지의 합을 구하세요.</p><div style=\"display:grid;grid-template-columns:repeat(2,auto);gap:6px 40px;width:fit-content;max-width:100%;margin:8px auto;text-align:left\"><span>㉠ 8.4 ÷ 2.3</span><span>㉡ 9.24 ÷ 3.2</span></div>",
      answer: "4.34",
      solution: "<p>㉠ 8.4 ÷ 2.3 의 몫을 자연수 부분까지 구하면 3이고, 나머지는 8.4 − 2.3 × 3 = 8.4 − 6.9 = 1.5 입니다.</p><p>㉡ 9.24 ÷ 3.2 의 몫을 자연수 부분까지 구하면 2이고, 나머지는 9.24 − 3.2 × 2 = 9.24 − 6.4 = 2.84 입니다.</p><p>나머지의 합은 1.5 + 2.84 = 4.34 입니다.</p>",
      similarOf: "6-2-u2-e4-example-1"
    },
    "6-2i-u2-p109-practice-39": {
      unit: 2, pdfPage: 109, printedPage: 115, label: "확인학습 39", section: "practice", group: "확인학습", name: "몫과 나머지의 차(자연수 부분까지)",
      prompt: "<p>다음 나눗셈의 몫을 자연수 부분까지 구했을 때의 몫과 나머지의 차를 구하세요.</p><div style=\"text-align:center;margin:8px auto\">21.9 ÷ 3.6</div>",
      answer: "5.7",
      solution: "<p>21.9 ÷ 3.6 의 몫을 자연수 부분까지 구하면 6이고, 나머지는 21.9 − 3.6 × 6 = 21.9 − 21.6 = 0.3 입니다.</p><p>몫과 나머지의 차는 6 − 0.3 = 5.7 입니다.</p>",
      similarOf: "6-2-u2-e4-example-1"
    },
    "6-2i-u2-p109-practice-40": {
      unit: 2, pdfPage: 109, printedPage: 115, label: "확인학습 40", section: "practice", group: "확인학습", name: "두 방법으로 구한 나머지의 차",
      prompt: "<p>다음 나눗셈의 몫을 자연수 부분까지 구할 때와 소수 첫째 자리까지 구할 때의 나머지의 차는 얼마인가요?</p><div style=\"text-align:center;margin:8px auto\">48.75 ÷ 3.8</div>",
      answer: "3.04",
      solution: "<p>48.75 ÷ 3.8 의 몫을 자연수 부분까지 구하면 12이고, 나머지는 48.75 − 3.8 × 12 = 48.75 − 45.6 = 3.15 입니다.</p><p>48.75 ÷ 3.8 의 몫을 소수 첫째 자리까지 구하면 12.8이고, 나머지는 48.75 − 3.8 × 12.8 = 48.75 − 48.64 = 0.11 입니다.</p><p>나머지의 차는 3.15 − 0.11 = 3.04 입니다.</p>",
      similarOf: "6-2s-u2-practice-67-original"
    },
    "6-2i-u2-p109-practice-41": {
      unit: 2, pdfPage: 109, printedPage: 115, label: "확인학습 41", section: "practice", group: "확인학습", name: "두 나눗셈의 나머지의 합",
      copyOf: "6-2-u2-practice-64", similarOf: "6-2-u2-e4-mission-3"
    },
    "6-2i-u2-p109-practice-42": {
      unit: 2, pdfPage: 109, printedPage: 115, label: "확인학습 42", section: "practice", group: "확인학습", name: "두 방법으로 구한 나머지의 차",
      prompt: "<p>다음 나눗셈의 몫을 자연수 부분까지 구할 때의 나머지와 소수 첫째 자리까지 구할 때의 나머지의 차를 구하세요.</p><div style=\"text-align:center;margin:8px auto\">45.64 ÷ 9.89</div>",
      answer: "5.934",
      solution: "<p>45.64 ÷ 9.89 의 몫을 자연수 부분까지 구하면 4이고, 나머지는 45.64 − 9.89 × 4 = 45.64 − 39.56 = 6.08 입니다.</p><p>45.64 ÷ 9.89 의 몫을 소수 첫째 자리까지 구하면 4.6이고, 나머지는 45.64 − 9.89 × 4.6 = 45.64 − 45.494 = 0.146 입니다.</p><p>나머지의 차는 6.08 − 0.146 = 5.934 입니다.</p>",
      similarOf: "6-2-u2-practice-61"
    },
    "6-2i-u2-p109-practice-43": {
      unit: 2, pdfPage: 109, printedPage: 115, label: "확인학습 43", section: "practice", group: "확인학습", name: "만들 수 있는 개수와 남는 양(철사)",
      prompt: "<p>자동차 모양 한 개를 만드는데 철사가 0.8 m 필요하다. 15 m로는 자동차 모양을 몇 개 만들 수 있고, 남는 철사는 몇 m인가요?</p>",
      answer: "18개, 0.6 m",
      solution: "<p>15 ÷ 0.8 = 18.75 이므로 자동차 모양은 18개까지 만들 수 있습니다.</p><p>남는 철사는 15 − 0.8 × 18 = 15 − 14.4 = 0.6(m) 입니다.</p>",
      similarOf: "6-2-u2-e4-exploration-1"
    },
    "6-2i-u2-p109-practice-44": {
      unit: 2, pdfPage: 109, printedPage: 115, label: "확인학습 44", section: "practice", group: "확인학습", name: "담을 수 있는 바구니 수와 남는 양(토마토)",
      prompt: "<p>토마토 45 kg을 한 바구니에 2.4 kg씩 담으려고 한다. 토마토는 몇 바구니가 되고, 남는 토마토는 몇 kg인가요?</p>",
      answer: "18바구니, 1.8 kg",
      solution: "<p>45 ÷ 2.4 = 18.75 이므로 18바구니에 담을 수 있습니다.</p><p>남는 토마토는 45 − 2.4 × 18 = 45 − 43.2 = 1.8(kg) 입니다.</p>",
      similarOf: "6-2-u2-e4-exploration-1"
    },
    "6-2i-u2-p109-practice-45": {
      unit: 2, pdfPage: 109, printedPage: 115, label: "확인학습 45", section: "practice", group: "확인학습", name: "병에 담은 양과 남은 양으로 처음 양 구하기",
      prompt: "<p>항아리 안에 수정과가 들어있다. 1.5 L들이의 병 8개에 수정과를 가득 담았더니 항아리 안에 0.23 L의 수정과가 남았다. 처음 항아리 안에 들어있던 수정과는 모두 몇 L인가요?</p>",
      answer: "12.23 L",
      solution: "<p>병에 담은 수정과는 1.5 × 8 = 12(L) 입니다.</p><p>처음 수정과의 양은 12 + 0.23 = 12.23(L) 입니다.</p>"
    },
    "6-2i-u2-p109-practice-46": {
      unit: 2, pdfPage: 109, printedPage: 115, label: "확인학습 46", section: "practice", group: "확인학습", name: "실을 수 있는 상자 수와 더 실을 수 있는 무게",
      prompt: "<p>짐을 1105 kg까지 실을 수 있는 트럭이 있다. 이 트럭에 무게가 32500 g인 상자를 몇 개까지 실을 수 있고, 더 실을 수 있는 무게는 최대 몇 kg인가요?</p>",
      answer: "34개, 0 kg",
      solution: "<p>32500 g = 32.5 kg 입니다.</p><p>1105 ÷ 32.5 = 34 이므로 상자를 34개까지 실을 수 있습니다.</p><p>실은 무게는 32.5 × 34 = 1105(kg)으로 트럭에 실을 수 있는 무게와 같으므로 더 실을 수 있는 무게는 0 kg 입니다.</p>",
      similarOf: "6-2-u2-e3-mission-4"
    },
    "6-2i-u2-p110-practice-47": {
      unit: 2, pdfPage: 110, printedPage: 116, label: "확인학습 47", section: "practice", group: "확인학습", name: "묶을 수 있는 개수와 남는 끈의 길이",
      prompt: "<p>선물상자 하나를 묶는데 1.6 m의 끈이 필요하다. 119.3 m의 끈으로 선물상자를 몇 개까지 묶을 수 있고 남는 끈의 길이는 몇 m인가요?</p>",
      answer: "74개, 0.9 m",
      solution: "<p>119.3 ÷ 1.6 = 74.56… 이므로 선물상자를 74개까지 묶을 수 있습니다.</p><p>남는 끈의 길이는 119.3 − 1.6 × 74 = 119.3 − 118.4 = 0.9(m) 입니다.</p>",
      similarOf: "6-2-u2-e4-exploration-1"
    },
    "6-2i-u2-p110-practice-48": {
      unit: 2, pdfPage: 110, printedPage: 116, label: "확인학습 48", section: "practice", group: "확인학습", name: "남은 밀가루로 더 빚을 수 있는 만두 수",
      prompt: "<p>한 봉지에 들어있는 밀가루는 450 g이고 만두 하나를 빚는데 필요한 밀가루는 10.8 g이다. 밀가루 한 봉지로 25개의 만두를 빚었다면 남은 밀가루로는 만두를 최대 몇 개까지 빚을 수 있겠는가요?</p>",
      answer: "16개",
      solution: "<p>25개를 빚는 데 쓴 밀가루는 10.8 × 25 = 270(g) 이므로 남은 밀가루는 450 − 270 = 180(g) 입니다.</p><p>180 ÷ 10.8 = 16.66… 이므로 만두를 최대 16개까지 더 빚을 수 있습니다.</p>"
    },
    "6-2i-u2-p110-practice-49": {
      unit: 2, pdfPage: 110, printedPage: 116, label: "확인학습 49", section: "practice", group: "확인학습", name: "컵에 나누어 담고 남은 음료수의 양",
      prompt: "<p>1.5 L짜리 음료수가 15병 있다. 운동하는 학생들을 위해서 음료수를 가능한 많은 컵에 0.4 L씩 나누어 담았다. 남은 음료수는 몇 L인가요?</p>",
      answer: "0.1 L",
      solution: "<p>전체 음료수는 1.5 × 15 = 22.5(L) 입니다.</p><p>22.5 ÷ 0.4 = 56.25 이므로 56컵에 담을 수 있습니다.</p><p>남은 음료수는 22.5 − 0.4 × 56 = 22.5 − 22.4 = 0.1(L) 입니다.</p>"
    },
    "6-2i-u2-p110-practice-50": {
      unit: 2, pdfPage: 110, printedPage: 116, label: "확인학습 50", section: "practice", group: "확인학습", name: "필요한 병의 수와 가장 적게 들어간 병의 양",
      prompt: "<p>125.7 mL의 식염수가 있다. 이것을 3.52 mL씩 작은 병에 나누어 담으려고 한다. 몇 개의 작은 병이 필요하겠는가요? 또, 가장 적게 들어간 병에는 몇 mL가 들어가겠는가요?</p>",
      answer: "36개, 2.5 mL",
      solution: "<p>125.7 ÷ 3.52 = 35.71… 이므로 3.52 mL씩 가득 담은 병이 35개이고 식염수가 조금 남습니다.</p><p>남는 양은 125.7 − 3.52 × 35 = 125.7 − 123.2 = 2.5(mL) 입니다. 이 식염수도 병에 담아야 하므로 작은 병은 35 + 1 = 36(개) 필요하고, 가장 적게 들어간 병에는 2.5 mL가 들어갑니다.</p>",
      similarOf: "6-2-u2-e4-exploration-1"
    },
    "6-2i-u2-p110-practice-51": {
      unit: 2, pdfPage: 110, printedPage: 116, label: "확인학습 51", section: "practice", group: "확인학습", name: "심을 수 있는 채소 수와 남는 땅",
      prompt: "<p>재환이네 집에는 넓이가 152.7 m<sup>2</sup>인 밭이 있다. 이 밭을 35 m<sup>2</sup>씩 나누어 채소를 한 가지씩 심으려고 한다. 재환이네 밭에는 몇 가지 채소를 심을 수 있는가요? 그리고 남는 땅은 몇 m<sup>2</sup>인가요?</p>",
      answer: "4가지, 12.7 m²",
      solution: "<p>152.7 ÷ 35 = 4.36… 이므로 채소를 4가지 심을 수 있습니다.</p><p>남는 땅은 152.7 − 35 × 4 = 152.7 − 140 = 12.7(m<sup>2</sup>) 입니다.</p>",
      similarOf: "6-2-u2-e4-exploration-1"
    },
    "6-2i-u2-p110-practice-52": {
      unit: 2, pdfPage: 110, printedPage: 116, label: "확인학습 52", section: "practice", group: "확인학습", name: "몫이 자연수가 되도록 나누어지는 수에 더할 수",
      prompt: "<p>다음 나눗셈의 몫이 자연수가 되게 하려고 한다. 나누어지는 수에 얼마를 더하면 나눗셈의 몫이 자연수가 되는지 더할 수 있는 수 중 가장 작은 수를 구하세요.</p><div style=\"text-align:center;margin:8px auto\">251 ÷ 3.6</div>",
      answer: "1",
      solution: "<p>251 ÷ 3.6 = 69.72… 이므로 몫이 자연수가 되려면 나누어지는 수가 3.6의 배수가 되어야 합니다.</p><p>251보다 큰 3.6의 배수 중 가장 작은 수는 3.6 × 70 = 252 입니다.</p><p>따라서 나누어지는 수에 252 − 251 = 1 을 더하면 됩니다. (252 ÷ 3.6 = 70)</p>",
      similarOf: "6-2-u2-t4-4"
    },
    "6-2i-u2-p110-practice-53": {
      unit: 2, pdfPage: 110, printedPage: 116, label: "확인학습 53", section: "practice", group: "확인학습", name: "몫이 소수 둘째 자리에서 나누어떨어지도록 더할 수",
      prompt: "<p>다음 나눗셈의 몫이 소수 둘째 자리에서 나누어떨어지도록 하려면 나누어지는 수에 적어도 얼마를 더해야 하는가요?</p><div style=\"text-align:center;margin:8px auto\">16.32 ÷ 7.6</div>",
      answer: "0.02",
      solution: "<p>풀이 기준: 몫이 소수 둘째 자리까지만 있는 수(소수 두 자리 수)가 되도록 합니다.</p><p>몫이 소수 두 자리 수가 되려면 (나누어지는 수) ÷ 7.6 = (몫) 에서 (나누어지는 수) = 7.6 × (소수 두 자리 수) 이므로 나누어지는 수는 7.6 × 0.01 = 0.076 의 배수여야 합니다.</p><p>16.32 ÷ 0.076 = 214.73… 이므로 16.32보다 큰 0.076의 배수 중 가장 작은 수는 0.076 × 215 = 16.34 입니다.</p><p>따라서 적어도 16.34 − 16.32 = 0.02 를 더해야 합니다. (16.34 ÷ 7.6 = 2.15)</p>",
      similarOf: "6-2s-u2-t45"
    },
    "6-2i-u2-p110-practice-54": {
      unit: 2, pdfPage: 110, printedPage: 116, label: "확인학습 54", section: "practice", group: "확인학습", name: "몫과 나머지가 정해질 때 가장 큰 소수 구하기",
      copyOf: "6-2s-u2-practice-79-original", similarOf: "6-2-u2-e4-example-3"
    },
    "6-2i-u2-p111-practice-55": {
      unit: 2, pdfPage: 111, printedPage: 117, label: "확인학습 55", section: "practice", group: "확인학습", name: "몫과 나머지로 어떤 수를 구해 다른 수로 나눈 나머지 구하기",
      copyOf: "6-2-u2-practice-65", similarOf: "6-2-u2-e4-mission-3"
    },
    "6-2i-u2-p111-practice-56": {
      unit: 2, pdfPage: 111, printedPage: 117, label: "확인학습 56", section: "practice", group: "확인학습", name: "몫의 자연수 부분과 나머지로 가장 큰 수 구하기",
      copyOf: "6-2s-u2-practice-78-original", similarOf: "6-2-u2-e4-example-3"
    },
    "6-2i-u2-p111-practice-57": {
      unit: 2, pdfPage: 111, printedPage: 117, label: "확인학습 57", section: "practice", group: "확인학습", name: "몫과 나머지로 어떤 수를 구해 반올림한 몫 구하기",
      copyOf: "6-2-u2-practice-66", similarOf: "6-2-u2-e4-example-4"
    },
    "6-2i-u2-p111-practice-58": {
      unit: 2, pdfPage: 111, printedPage: 117, label: "확인학습 58", section: "practice", group: "확인학습", name: "몫과 나머지로 나누는 수를 구해 다른 수를 나눈 나머지 구하기",
      prompt: "<p>7.4를 어떤 수로 나누었더니 몫이 4이고 나머지가 0.6이었다. 16.9를 어떤 수로 나눈 몫을 자연수 부분까지 구하였을 때의 나머지를 쓰세요.</p>",
      answer: "1.6",
      solution: "<p>7.4 = (어떤 수) × 4 + 0.6 이므로 (어떤 수) × 4 = 7.4 − 0.6 = 6.8, (어떤 수) = 6.8 ÷ 4 = 1.7 입니다.</p><p>16.9 ÷ 1.7 의 몫을 자연수 부분까지 구하면 9이고, 나머지는 16.9 − 1.7 × 9 = 16.9 − 15.3 = 1.6 입니다.</p>",
      similarOf: "6-2-u2-practice-65"
    },
    "6-2i-u2-p111-practice-59": {
      unit: 2, pdfPage: 111, printedPage: 117, label: "확인학습 59", section: "practice", group: "확인학습", name: "수 카드로 몫이 가장 작은 나눗셈식 만들고 몫 구하기",
      prompt: "<p><span style=\"display:inline-block;min-width:24px;padding:3px 7px;margin:0 4px;border:1px solid #222;border-radius:3px;text-align:center;line-height:1.3\">8</span><span style=\"display:inline-block;min-width:24px;padding:3px 7px;margin:0 4px;border:1px solid #222;border-radius:3px;text-align:center;line-height:1.3\">5</span><span style=\"display:inline-block;min-width:24px;padding:3px 7px;margin:0 4px;border:1px solid #222;border-radius:3px;text-align:center;line-height:1.3\">4</span><span style=\"display:inline-block;min-width:24px;padding:3px 7px;margin:0 4px;border:1px solid #222;border-radius:3px;text-align:center;line-height:1.3\">0</span><span style=\"display:inline-block;min-width:24px;padding:3px 7px;margin:0 4px;border:1px solid #222;border-radius:3px;text-align:center;line-height:1.3\">2</span>를 한 번씩만 사용하여 몫이 가장 작게 되도록 (소수 한 자리 수) ÷ (소수 한 자리 수)의 나눗셈식을 만들고, 그 몫을 구하세요.</p><div style=\"text-align:center;margin:8px auto\">□□.□ ÷ □.□</div>",
      answer: "2.4 (20.4 ÷ 8.5)",
      solution: "<p>풀이 기준: 맨 앞자리에는 0을 쓸 수 없습니다.</p><p>몫이 가장 작으려면 나누어지는 수는 가장 작게, 나누는 수는 가장 크게 만들어야 합니다.</p><p>나누는 수 □.□ 는 가장 큰 두 수 8, 5로 8.5 입니다.</p><p>나누어지는 수 □□.□ 는 남은 0, 2, 4로 만드는데 맨 앞자리가 0이 될 수 없으므로 가장 작은 수는 20.4 입니다.</p><p>몫은 20.4 ÷ 8.5 = 204 ÷ 85 = 2.4 입니다. (확인: 8.5 × 2.4 = 20.4)</p><p>(카드를 쓰는 모든 경우를 따져 보아도 몫이 가장 작은 경우는 20.4 ÷ 8.5 입니다.)</p>",
      similarOf: "6-2s-u2-practice-13-original"
    },
    "6-2i-u2-p111-practice-60": {
      unit: 2, pdfPage: 111, printedPage: 117, label: "확인학습 60", section: "practice", group: "확인학습", name: "수 카드로 몫이 가장 큰 나눗셈식 만들고 몫 구하기",
      prompt: "<p><span style=\"display:inline-block;min-width:24px;padding:3px 7px;margin:0 4px;border:1px solid #222;border-radius:3px;text-align:center;line-height:1.3\">7</span><span style=\"display:inline-block;min-width:24px;padding:3px 7px;margin:0 4px;border:1px solid #222;border-radius:3px;text-align:center;line-height:1.3\">1</span><span style=\"display:inline-block;min-width:24px;padding:3px 7px;margin:0 4px;border:1px solid #222;border-radius:3px;text-align:center;line-height:1.3\">5</span><span style=\"display:inline-block;min-width:24px;padding:3px 7px;margin:0 4px;border:1px solid #222;border-radius:3px;text-align:center;line-height:1.3\">6</span><span style=\"display:inline-block;min-width:24px;padding:3px 7px;margin:0 4px;border:1px solid #222;border-radius:3px;text-align:center;line-height:1.3\">2</span>를 한 번씩만 사용하여 몫이 가장 크게 되도록 (소수 한 자리 수) ÷ (소수 두 자리 수)의 나눗셈식을 만들고, 그 몫을 구하세요.</p><div style=\"text-align:center;margin:8px auto\">□.□ ÷ □.□□</div>",
      answer: "6.08 (7.6 ÷ 1.25)",
      solution: "<p>몫이 가장 크려면 나누어지는 수는 가장 크게, 나누는 수는 가장 작게 만들어야 합니다.</p><p>나누어지는 수 □.□ 는 가장 큰 두 수 7, 6으로 7.6 입니다.</p><p>나누는 수 □.□□ 는 남은 1, 2, 5로 가장 작은 수 1.25 입니다.</p><p>몫은 7.6 ÷ 1.25 = 760 ÷ 125 = 6.08 입니다. (확인: 1.25 × 6.08 = 7.6)</p><p>(카드를 쓰는 모든 경우를 따져 보아도 몫이 가장 큰 경우는 7.6 ÷ 1.25 입니다.)</p>",
      similarOf: "6-2s-u2-practice-13-original"
    },
    "6-2i-u2-p111-practice-61": {
      unit: 2, pdfPage: 111, printedPage: 117, label: "확인학습 61", section: "practice", group: "확인학습", name: "상자 수로 판 돈 구하기",
      prompt: "<p>밭에서 127.5 kg의 감자를 캐서 한 상자에 3.75 kg씩 담으려고 한다. 한 상자에 8000원을 받고 모두 팔았다면 감자를 팔아서 번 돈은 모두 얼마인가요?</p>",
      answer: "272000원",
      solution: "<p>필요한 상자는 127.5 ÷ 3.75 = 12750 ÷ 375 = 34(상자) 입니다.</p><p>한 상자에 8000원씩 받았으므로 번 돈은 8000 × 34 = 272000(원) 입니다.</p>"
    },
    "6-2i-u2-p111-practice-62": {
      unit: 2, pdfPage: 111, printedPage: 117, label: "확인학습 62", section: "practice", group: "확인학습", name: "철사로 만들 수 있는 정사각형 수",
      copyOf: "6-2s-u2-practice-22-original", similarOf: "6-2-u2-e4-exploration-1"
    },
    "6-2i-u2-p112-practice-63": {
      unit: 2, pdfPage: 112, printedPage: 118, label: "확인학습 63", section: "practice", group: "확인학습", name: "페달을 돌려야 하는 횟수",
      prompt: "<p>어떤 자전거는 바퀴가 한 바퀴 돌 때 120 cm씩 가고 페달을 한 번 돌릴 때마다 바퀴는 3.5바퀴가 돈다. 이 자전거로 109.2 m를 가려면 페달을 적어도 몇 번 돌려야 하는가요?</p>",
      answer: "26번",
      solution: "<p>페달을 한 번 돌리면 바퀴가 3.5바퀴 돌아 120 × 3.5 = 420(cm)를 갑니다.</p><p>109.2 m = 10920 cm 이므로 페달을 10920 ÷ 420 = 26(번) 돌려야 합니다.</p>",
      similarOf: "6-2s-u2-practice-37-original"
    },
    "6-2i-u2-p112-practice-64": {
      unit: 2, pdfPage: 112, printedPage: 118, label: "확인학습 64", section: "practice", group: "확인학습", name: "바닥에 붙이는 타일 수",
      prompt: "<div style=\"display:flex;align-items:center;gap:16px;justify-content:center;flex-wrap:wrap\"><div style=\"flex:1 1 240px\"><p>오른쪽 그림과 같은 욕실 바닥에 한 변이 0.15 m인 정사각형 모양의 타일을 빈틈없이 붙이려고 한다. 타일은 모두 몇 장이 필요한가요?</p></div><div style=\"flex:0 0 190px\"><svg viewBox=\"0 0 190 222\" style=\"width:100%;max-width:190px;height:auto;display:block;margin:8px auto;font-family:inherit\" role=\"img\" aria-label=\"가로 1.8 m, 세로 3.3 m인 직사각형 모양의 욕실 바닥\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"#222\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"70\" y=\"15\" width=\"90\" height=\"165\" fill=\"#b4b4b4\" stroke=\"#222\" stroke-width=\"1.4\"/><path d=\"M66 15Q18 97 66 182\" stroke=\"#222\" stroke-width=\"1.1\" stroke-dasharray=\"3 3\"/><text x=\"20\" y=\"100\" font-size=\"15\" text-anchor=\"middle\" fill=\"#111\" stroke=\"none\" font-weight=\"400\">3.3 m</text><path d=\"M72 186Q115 214 158 186\" stroke=\"#222\" stroke-width=\"1.1\" stroke-dasharray=\"3 3\"/><text x=\"115\" y=\"214\" font-size=\"15\" text-anchor=\"middle\" fill=\"#111\" stroke=\"none\" font-weight=\"400\">1.8 m</text></svg></div></div>",
      answer: "264장",
      solution: "<p>욕실 바닥의 넓이는 3.3 × 1.8 = 5.94(m<sup>2</sup>) 입니다.</p><p>타일 한 장의 넓이는 0.15 × 0.15 = 0.0225(m<sup>2</sup>) 입니다.</p><p>필요한 타일은 5.94 ÷ 0.0225 = 59400 ÷ 225 = 264(장) 입니다.</p><p>(다른 방법: 세로로 3.3 ÷ 0.15 = 22(장), 가로로 1.8 ÷ 0.15 = 12(장) 붙이므로 22 × 12 = 264(장) 입니다.)</p>",
      similarOf: "6-2-u2-practice-36"
    },
    "6-2i-u2-p112-practice-65": {
      unit: 2, pdfPage: 112, printedPage: 118, label: "확인학습 65", section: "practice", group: "확인학습", name: "가로 선을 몇 개 더 그어야 하는지",
      prompt: "<p>다음과 같이 직사각형 안에 세로로 선을 6개 그어서 합동인 직사각형 7개로 나누었다. 가로로 선을 몇 개 더 그어서 만들어진 작은 직사각형 한 개의 넓이가 89.25 cm<sup>2</sup>가 되려면, 가로로 선을 몇 개 그려야 하는가요? (단, 만들어진 작은 직사각형은 서로 합동이다.)</p><svg viewBox=\"0 0 356 176\" style=\"width:100%;max-width:356px;height:auto;display:block;margin:8px auto;font-family:inherit\" role=\"img\" aria-label=\"가로 73.5 cm, 세로 42.5 cm인 직사각형에 세로로 선을 6개 그어 7개로 나눈 그림\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"#222\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"40\" y=\"40\" width=\"210\" height=\"121\" fill=\"#e4e4e4\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"70\" y1=\"40\" x2=\"70\" y2=\"161\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"100\" y1=\"40\" x2=\"100\" y2=\"161\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"130\" y1=\"40\" x2=\"130\" y2=\"161\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"160\" y1=\"40\" x2=\"160\" y2=\"161\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"190\" y1=\"40\" x2=\"190\" y2=\"161\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"220\" y1=\"40\" x2=\"220\" y2=\"161\" stroke=\"#222\" stroke-width=\"1.4\"/><path d=\"M40 36Q145 -6 250 36\" stroke=\"#222\" stroke-width=\"1.1\" stroke-dasharray=\"3 3\"/><rect x=\"108\" y=\"6\" width=\"74\" height=\"20\" fill=\"#fff\" stroke=\"none\"/><text x=\"145\" y=\"22\" font-size=\"15\" text-anchor=\"middle\" fill=\"#111\" stroke=\"none\" font-weight=\"400\">73.5cm</text><path d=\"M254 40Q312 100 254 161\" stroke=\"#222\" stroke-width=\"1.1\" stroke-dasharray=\"3 3\"/><rect x=\"268\" y=\"90\" width=\"80\" height=\"20\" fill=\"#fff\" stroke=\"none\"/><text x=\"308\" y=\"106\" font-size=\"15\" text-anchor=\"middle\" fill=\"#111\" stroke=\"none\" font-weight=\"400\">42.5cm</text></svg>",
      answer: "4개",
      solution: "<p>작은 직사각형의 가로는 73.5 ÷ 7 = 10.5(cm) 입니다.</p><p>작은 직사각형 한 개의 세로를 □ cm 라고 하면 10.5 × □ = 89.25 이므로 □ = 89.25 ÷ 10.5 = 8.5(cm) 입니다.</p><p>전체 세로 42.5 cm를 8.5 cm씩 나누면 42.5 ÷ 8.5 = 5(칸) 이므로 가로로 나누어진 칸은 5개이고, 5칸이 되려면 가로로 선을 5 − 1 = 4(개) 그려야 합니다.</p><p>(확인: 10.5 × 8.5 = 89.25(cm<sup>2</sup>))</p>",
      similarOf: "6-2-u2-practice-35"
    },
    "6-2i-u2-p112-practice-66": {
      unit: 2, pdfPage: 112, printedPage: 118, label: "확인학습 66", section: "practice", group: "확인학습", name: "마주 보고 걸어 만나는 시각",
      copyOf: "6-2s-u2-t21", similarOf: "6-2-u2-e2-mission-5"
    },
    "6-2i-u2-p112-practice-67": {
      unit: 2, pdfPage: 112, printedPage: 118, label: "확인학습 67", section: "practice", group: "확인학습", name: "도로 양쪽에 세운 가로등 수",
      prompt: "<p>길이가 120.98 m인 직선 도로의 양쪽에 처음부터 끝까지 5.26 m 간격으로 가로등을 세웠다. 세운 가로등은 모두 몇 개인가요? (단, 가로등의 두께는 생각하지 않는다.)</p>",
      answer: "48개",
      solution: "<p>도로 한쪽의 간격의 수는 120.98 ÷ 5.26 = 23(군데) 입니다.</p><p>처음부터 끝까지 세우면 가로등은 간격의 수보다 1개 더 많으므로 한쪽에 23 + 1 = 24(개) 입니다.</p><p>양쪽에 세웠으므로 24 × 2 = 48(개) 입니다.</p>",
      similarOf: "6-2-u2-practice-26"
    },
    "6-2i-u2-p112-practice-68": {
      unit: 2, pdfPage: 112, printedPage: 118, label: "확인학습 68", section: "practice", group: "확인학습", name: "도로 양쪽에 심는 나무 수",
      prompt: "<p>길이가 367.2 m인 도로의 양쪽에 나무를 심으려 한다. 도로의 처음부터 끝까지 6.8 m 간격으로 나무를 심는다면 모두 몇 그루의 나무가 필요한가요?</p>",
      answer: "110그루",
      solution: "<p>도로 한쪽의 간격의 수는 367.2 ÷ 6.8 = 54(군데) 입니다.</p><p>처음부터 끝까지 심으면 나무는 간격의 수보다 1그루 더 많으므로 한쪽에 54 + 1 = 55(그루) 입니다.</p><p>양쪽에 심으므로 55 × 2 = 110(그루) 입니다.</p>",
      similarOf: "6-2-u2-practice-26"
    },
    "6-2i-u2-p112-practice-69": {
      unit: 2, pdfPage: 112, printedPage: 118, label: "확인학습 69", section: "practice", group: "확인학습", name: "도로 양쪽에 세운 태극기 수",
      prompt: "<p>길이가 5.46 km인 도로의 양쪽에 처음부터 끝까지 0.13 km의 간격으로 태극기 깃발을 세웠다. 세워놓은 태극기는 모두 몇 개인가요?</p>",
      answer: "86개",
      solution: "<p>도로 한쪽의 간격의 수는 5.46 ÷ 0.13 = 42(군데) 입니다.</p><p>처음부터 끝까지 세우면 태극기는 간격의 수보다 1개 더 많으므로 한쪽에 42 + 1 = 43(개) 입니다.</p><p>양쪽에 세웠으므로 43 × 2 = 86(개) 입니다.</p>",
      similarOf: "6-2-u2-practice-26"
    },
    "6-2i-u2-p112-practice-70": {
      unit: 2, pdfPage: 112, printedPage: 118, label: "확인학습 70", section: "practice", group: "확인학습", name: "시침과 분침이 처음으로 143°를 이루는 시각",
      copyOf: "6-2s-u2-practice-40-original", similarOf: "6-2-u2-e2-example-2"
    },
    "6-2i-u2-p113-practice-71": {
      unit: 2, pdfPage: 113, printedPage: 119, label: "확인학습 71", section: "practice", group: "확인학습", name: "세로가 같고 넓이가 다른 직사각형의 가로",
      prompt: "<p>가로가 44.28 cm이고, 가로가 세로의 1.2배인 직사각형이 있다. 이 직사각형과 세로가 같고 넓이가 166.05 cm<sup>2</sup>인 직사각형의 가로는 몇 cm인가요?</p>",
      answer: "4.5 cm",
      solution: "<p>(처음 직사각형의 세로) = 44.28 ÷ 1.2 = 36.9(cm) 입니다.</p><p>세로가 같은 직사각형의 가로는 (넓이) ÷ (세로) = 166.05 ÷ 36.9 = 4.5(cm) 입니다.</p><p>(확인: 36.9 × 4.5 = 166.05)</p>"
    },
    "6-2i-u2-p113-practice-72": {
      unit: 2, pdfPage: 113, printedPage: 119, label: "확인학습 72", section: "practice", group: "확인학습", name: "삼각형의 넓이와 밑변으로 높이 구하기",
      prompt: "<p>넓이가 9.6 cm<sup>2</sup>인 삼각형이 있다. 이 삼각형의 밑변의 길이가 4.8 cm일 때, 높이는 몇 cm인가요?</p>",
      answer: "4 cm",
      solution: "<p>(삼각형의 넓이) = (밑변의 길이) × (높이) ÷ 2 이므로 (높이) = (넓이) × 2 ÷ (밑변의 길이) 입니다.</p><p>(높이) = 9.6 × 2 ÷ 4.8 = 19.2 ÷ 4.8 = 4(cm) 입니다.</p><p>(확인: 4.8 × 4 ÷ 2 = 9.6)</p>"
    },
    "6-2i-u2-p113-practice-73": {
      unit: 2, pdfPage: 113, printedPage: 119, label: "확인학습 73", section: "practice", group: "확인학습", name: "넓이가 변하지 않도록 가로를 줄일 때 늘려야 하는 세로",
      prompt: "<p>가로가 6.5 m, 세로가 9.3 m인 직사각형 모양의 주차장이 있다. 이 주차장의 넓이가 변하지 않도록 하고 가로 길이의 0.4만큼 줄인다면 세로는 몇 m 늘려야 하겠는가요?</p>",
      answer: "6.2 m",
      solution: "<p>(주차장의 넓이) = 6.5 × 9.3 = 60.45(m<sup>2</sup>) 입니다.</p><p>가로 길이의 0.4만큼 줄이면 줄어드는 길이는 6.5 × 0.4 = 2.6(m) 이므로 새 가로는 6.5 − 2.6 = 3.9(m) 입니다.</p><p>넓이가 같으므로 새 세로는 60.45 ÷ 3.9 = 15.5(m) 입니다.</p><p>따라서 세로를 15.5 − 9.3 = 6.2(m) 늘려야 합니다.</p>",
      similarOf: "6-2-u2-practice-95"
    },
    "6-2i-u2-p113-practice-74": {
      unit: 2, pdfPage: 113, printedPage: 119, label: "확인학습 74", section: "practice", group: "확인학습", name: "직사각형 안의 두 삼각형의 넓이 관계로 선분의 길이 구하기",
      prompt: "<p>다음 그림에서 삼각형 ㄱㄴㄷ의 넓이는 삼각형 ㄹㅁㄷ의 넓이의 1.25배이다. 삼각형 ㄱㄴㄷ의 넓이가 9.36 cm<sup>2</sup>일 때 선분 ㄴㅁ의 길이를 구하세요.</p><svg viewBox=\"-34 0 320 200\" style=\"width:100%;max-width:320px;height:auto;display:block;margin:8px auto;font-family:inherit\" role=\"img\" aria-label=\"직사각형 ㄱㄴㄷㄹ 안에 대각선 ㄱㄷ과 선분 ㄹㅁ을 그은 그림\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"#222\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"60\" y1=\"14\" x2=\"60\" y2=\"170\" stroke=\"#222\" stroke-width=\"1.5\"/><line x1=\"60\" y1=\"170\" x2=\"252\" y2=\"170\" stroke=\"#222\" stroke-width=\"1.5\"/><line x1=\"252\" y1=\"170\" x2=\"252\" y2=\"14\" stroke=\"#222\" stroke-width=\"1.5\"/><line x1=\"60\" y1=\"14\" x2=\"252\" y2=\"14\" stroke=\"#222\" stroke-width=\"1.2\" stroke-dasharray=\"2 3\"/><line x1=\"60\" y1=\"14\" x2=\"252\" y2=\"170\" stroke=\"#222\" stroke-width=\"1.5\"/><line x1=\"252\" y1=\"14\" x2=\"98\" y2=\"170\" stroke=\"#222\" stroke-width=\"1.5\"/><path d=\"M60 161L69 161L69 170\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M243 170L243 161L252 161\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M243 14L243 23L252 23\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M58 14Q12 92.0 58 170\" stroke=\"#222\" stroke-width=\"1.1\" stroke-dasharray=\"3 3\"/><text x=\"38\" y=\"97.0\" font-size=\"14\" text-anchor=\"end\" fill=\"#111\" stroke=\"none\" font-weight=\"400\">3.9 cm</text><text x=\"54\" y=\"10\" font-size=\"15\" text-anchor=\"end\" fill=\"#111\" stroke=\"none\" font-weight=\"400\">ㄱ</text><text x=\"260\" y=\"10\" font-size=\"15\" text-anchor=\"start\" fill=\"#111\" stroke=\"none\" font-weight=\"400\">ㄹ</text><text x=\"56\" y=\"188\" font-size=\"15\" text-anchor=\"end\" fill=\"#111\" stroke=\"none\" font-weight=\"400\">ㄴ</text><text x=\"98\" y=\"188\" font-size=\"15\" text-anchor=\"middle\" fill=\"#111\" stroke=\"none\" font-weight=\"400\">ㅁ</text><text x=\"258\" y=\"188\" font-size=\"15\" text-anchor=\"start\" fill=\"#111\" stroke=\"none\" font-weight=\"400\">ㄷ</text></svg>",
      answer: "0.96 cm",
      solution: "<p>그림에서 ㄴ, ㄷ, ㄹ이 직각이므로 사각형 ㄱㄴㄷㄹ은 직사각형입니다. 따라서 ㄱㄴ과 ㄹㄷ은 길이가 같아 3.9 cm 입니다.</p><p>삼각형 ㄱㄴㄷ의 넓이 = (선분 ㄴㄷ) × 3.9 ÷ 2 = 9.36 이므로 (선분 ㄴㄷ) = 9.36 × 2 ÷ 3.9 = 4.8(cm) 입니다.</p><p>삼각형 ㄹㅁㄷ의 넓이 = 9.36 ÷ 1.25 = 7.488(cm<sup>2</sup>) 입니다.</p><p>삼각형 ㄹㅁㄷ에서 밑변을 선분 ㅁㄷ으로 보면 높이는 ㄹㄷ = 3.9 cm 이므로 (선분 ㅁㄷ) = 7.488 × 2 ÷ 3.9 = 3.84(cm) 입니다.</p><p>(선분 ㄴㅁ) = (선분 ㄴㄷ) − (선분 ㅁㄷ) = 4.8 − 3.84 = 0.96(cm) 입니다.</p>",
      similarOf: "6-2s-u2-t19"
    },
    "6-2i-u2-p113-practice-75": {
      unit: 2, pdfPage: 113, printedPage: 119, label: "확인학습 75", section: "practice", group: "확인학습", name: "남은 밭의 일부를 차례로 심고 남은 밭의 넓이를 비교하기",
      prompt: "<p>진주네 밭의 0.2에는 배추를 심고 나머지의 0.25에는 고추를 심었다. 또 배추와 고추를 심고 난 나머지의 0.75에는 오이를 심었다. 아무것도 심지 않은 밭의 넓이는 고추를 심은 밭의 넓이의 몇 배인가요?</p>",
      answer: "0.75배",
      solution: "<p>전체 밭의 넓이를 1로 봅니다.</p><p>배추를 심고 남은 밭은 1 − 0.2 = 0.8 이고, 고추를 심은 밭은 0.8 × 0.25 = 0.2 입니다.</p><p>배추와 고추를 심고 남은 밭은 0.8 − 0.2 = 0.6 이고, 오이를 심은 밭은 0.6 × 0.75 = 0.45 입니다.</p><p>아무것도 심지 않은 밭은 0.6 − 0.45 = 0.15 입니다.</p><p>따라서 0.15 ÷ 0.2 = 0.75(배) 입니다.</p>",
      similarOf: "6-2s-u2-practice-98-original"
    },
    "6-2i-u2-p113-practice-76": {
      unit: 2, pdfPage: 113, printedPage: 119, label: "확인학습 76", section: "practice", group: "확인학습", name: "몇 배인 관계로 몸무게의 합에서 몸무게 구하기",
      prompt: "<p>수진이의 몸무게는 연주의 몸무게의 0.8배이고, 연주의 몸무게는 민호의 몸무게의 0.7배이다. 수진이의 몸무게와 연주의 몸무게의 합이 69.3 kg일 때, 민호의 몸무게는 몇 kg인가요?</p>",
      answer: "55 kg",
      solution: "<p>연주의 몸무게를 1로 보면 수진이의 몸무게는 0.8이므로 두 사람의 합은 1 + 0.8 = 1.8 입니다.</p><p>연주의 몸무게는 69.3 ÷ 1.8 = 38.5(kg) 입니다.</p><p>연주의 몸무게가 민호의 몸무게의 0.7배이므로 민호의 몸무게는 38.5 ÷ 0.7 = 55(kg) 입니다.</p><p>(확인: 55 × 0.7 = 38.5, 38.5 × 0.8 = 30.8, 38.5 + 30.8 = 69.3)</p>",
      similarOf: "6-2s-u2-practice-101-original"
    },
    "6-2i-u2-p113-practice-77": {
      unit: 2, pdfPage: 113, printedPage: 119, label: "확인학습 77", section: "practice", group: "확인학습", name: "딸기의 양 비교",
      prompt: "<p>슬기와 진우, 천익이는 과수원에서 딸기를 땄다. 슬기가 딴 딸기의 양은 진우가 딴 딸기의 양의 반과 같고, 천익이가 딴 딸기의 0.84만큼과 같다. 진우가 딴 딸기의 양이 21 kg일 때 천익이가 딴 딸기는 몇 kg인지 구하세요.</p>",
      answer: "12.5 kg",
      solution: "<p>슬기가 딴 딸기의 양은 진우가 딴 딸기의 양의 반이므로 21 ÷ 2 = 10.5(kg) 입니다.</p><p>슬기가 딴 딸기의 양이 천익이가 딴 딸기의 0.84만큼이므로 (천익이가 딴 딸기의 양) × 0.84 = 10.5 입니다.</p><p>(천익이가 딴 딸기의 양) = 10.5 ÷ 0.84 = 12.5(kg) 입니다. (확인: 12.5 × 0.84 = 10.5)</p>",
      similarOf: "6-2-u2-practice-100"
    },
    "6-2i-u2-p113-practice-78": {
      unit: 2, pdfPage: 113, printedPage: 119, label: "확인학습 78", section: "practice", group: "확인학습", name: "용돈을 나누어 주고 남은 것으로 전체 구하기",
      prompt: "<p>아버지는 세 형제에게 용돈을 나누어 주셨다. 첫째는 전체의 0.3만큼, 둘째는 나머지의 0.7만큼, 그리고 나머지는 셋째가 가졌다. 이 때 셋째가 가진 돈이 4200원이라면 아버지께서 세 형제에게 나눠 주신 용돈은 모두 얼마인가요?</p>",
      answer: "20000원",
      solution: "<p>전체 용돈을 1로 봅니다.</p><p>첫째가 가진 돈이 0.3이므로 나머지는 1 − 0.3 = 0.7 입니다.</p><p>둘째는 나머지의 0.7만큼을 가졌으므로 0.7 × 0.7 = 0.49 이고, 셋째가 가진 돈은 0.7 − 0.49 = 0.21 입니다.</p><p>전체의 0.21이 4200원이므로 전체 용돈은 4200 ÷ 0.21 = 20000(원) 입니다.</p><p>(확인: 20000 × 0.3 = 6000, 14000 × 0.7 = 9800, 14000 − 9800 = 4200)</p>",
      similarOf: "6-2-u2-practice-99"
    },
    "6-2i-u2-p114-practice-79": {
      unit: 2, pdfPage: 114, printedPage: 120, label: "확인학습 79", section: "practice", group: "확인학습", name: "남학생은 줄고 여학생은 늘 때 올해 학생 수",
      prompt: "<p>어느 학교의 작년 6학년 학생은 385명이고, 남학생 수는 여학생 수의 1.2배였다. 작년보다 올해 남학생 수는 0.3배만큼 줄었고, 여학생 수는 0.4배만큼 늘었다고 한다. 올해 6학년 남학생과 여학생은 각각 몇 명인가요?</p>",
      answer: "남학생 147명, 여학생 245명",
      solution: "<p>작년 여학생 수를 1로 보면 남학생 수는 1.2이므로 전체는 1 + 1.2 = 2.2 입니다.</p><p>작년 여학생은 385 ÷ 2.2 = 175(명), 남학생은 175 × 1.2 = 210(명) 입니다.</p><p>올해 남학생은 작년보다 0.3배만큼 줄었으므로 작년의 1 − 0.3 = 0.7배 이고 210 × 0.7 = 147(명) 입니다.</p><p>올해 여학생은 작년보다 0.4배만큼 늘었으므로 작년의 1 + 0.4 = 1.4배 이고 175 × 1.4 = 245(명) 입니다.</p>",
      similarOf: "6-2-u2-e6-mission-1"
    },
    "6-2i-u2-p114-practice-80": {
      unit: 2, pdfPage: 114, printedPage: 120, label: "확인학습 80", section: "practice", group: "확인학습", name: "전체의 일부보다 많거나 적은 수로 전체 구하기",
      prompt: "<p>어느 학교의 남학생 수는 전체 학생 수의 0.6보다 90명 적고, 여학생 수는 전체 학생 수의 0.3보다 270명이 많다. 이 학교의 남학생 수는 몇 명인가요?</p>",
      answer: "990명",
      solution: "<p>전체 학생 수를 1로 봅니다. (남학생 수) = 0.6 − 90명, (여학생 수) = 0.3 + 270명 입니다.</p><p>(남학생 수) + (여학생 수) = 0.9 + 180명 이고 이것이 전체 학생 수 1과 같습니다.</p><p>따라서 1 − 0.9 = 0.1 이 180명이므로 전체 학생 수는 180 ÷ 0.1 = 1800(명) 입니다.</p><p>남학생 수는 1800 × 0.6 − 90 = 1080 − 90 = 990(명) 입니다. (확인: 여학생 수 = 1800 × 0.3 + 270 = 810, 990 + 810 = 1800)</p>",
      similarOf: "6-2-u2-practice-101"
    },
    "6-2i-u2-p114-practice-81": {
      unit: 2, pdfPage: 114, printedPage: 120, label: "확인학습 81", section: "practice", group: "확인학습", name: "겹치게 이은 색 테이프 한 장의 길이",
      prompt: "<p>길이가 똑같은 색 테이프 19장을 2.5 cm씩 겹치게 이었더니 이은 색 테이프의 전체 길이가 449 cm가 되었다. 색 테이프 한 장의 길이는 몇 cm인가요?</p>",
      answer: "26 cm",
      solution: "<p>색 테이프 19장을 이으면 겹치는 곳은 19 − 1 = 18(군데) 입니다.</p><p>겹친 길이의 합은 2.5 × 18 = 45(cm) 이므로 겹치지 않게 이은 길이는 449 + 45 = 494(cm) 입니다.</p><p>색 테이프 한 장의 길이는 494 ÷ 19 = 26(cm) 입니다.</p><p>(확인: 26 × 19 − 2.5 × 18 = 494 − 45 = 449)</p>",
      similarOf: "6-2-u2-e2-mission-2"
    },
    "6-2i-u2-p114-practice-82": {
      unit: 2, pdfPage: 114, printedPage: 120, label: "확인학습 82", section: "practice", group: "확인학습", name: "겹치게 이은 색 테이프의 장 수",
      prompt: "<p>그림과 같이 한 장의 길이가 18 cm인 색 테이프를 1.5 cm씩 겹치게 이었더니 이은 색 테이프의 전체 길이가 249 cm가 되었다. 이은 색 테이프는 모두 몇 장인가요?</p><svg viewBox=\"0 0 400 108\" style=\"width:100%;max-width:400px;height:auto;display:block;margin:8px auto;font-family:inherit\" role=\"img\" aria-label=\"길이 18 cm인 색 테이프를 1.5 cm씩 겹치게 이은 그림\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"#222\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"18\" y=\"46\" width=\"140\" height=\"22\" fill=\"#c8c8c8\" stroke=\"#222\" stroke-width=\"1.4\"/><rect x=\"146.5\" y=\"46\" width=\"140\" height=\"22\" fill=\"#c8c8c8\" stroke=\"#222\" stroke-width=\"1.4\"/><rect x=\"275.0\" y=\"46\" width=\"60\" height=\"22\" fill=\"#c8c8c8\" stroke=\"#222\" stroke-width=\"1.4\"/><rect x=\"146.5\" y=\"46\" width=\"11.5\" height=\"22\" fill=\"#777\" stroke=\"#222\" stroke-width=\"1.4\"/><rect x=\"275.0\" y=\"46\" width=\"11.5\" height=\"22\" fill=\"#777\" stroke=\"#222\" stroke-width=\"1.4\"/><path d=\"M18 40Q88 6 158 40\" stroke=\"#222\" stroke-width=\"1.1\" stroke-dasharray=\"3 3\"/><rect x=\"66\" y=\"14\" width=\"44\" height=\"18\" fill=\"#fff\" stroke=\"none\"/><text x=\"88\" y=\"28\" font-size=\"14\" text-anchor=\"middle\" fill=\"#111\" stroke=\"none\" font-weight=\"400\">18 cm</text><path d=\"M146.5 40Q216.5 6 286.5 40\" stroke=\"#222\" stroke-width=\"1.1\" stroke-dasharray=\"3 3\"/><rect x=\"194.5\" y=\"14\" width=\"44\" height=\"18\" fill=\"#fff\" stroke=\"none\"/><text x=\"216.5\" y=\"28\" font-size=\"14\" text-anchor=\"middle\" fill=\"#111\" stroke=\"none\" font-weight=\"400\">18 cm</text><line x1=\"152.5\" y1=\"70\" x2=\"142.5\" y2=\"88\" stroke=\"#222\" stroke-width=\"1.0\" stroke-dasharray=\"2 2\"/><text x=\"152.5\" y=\"104\" font-size=\"14\" text-anchor=\"middle\" fill=\"#111\" stroke=\"none\" font-weight=\"400\">1.5 cm</text><line x1=\"281.0\" y1=\"70\" x2=\"271.0\" y2=\"88\" stroke=\"#222\" stroke-width=\"1.0\" stroke-dasharray=\"2 2\"/><text x=\"281.0\" y=\"104\" font-size=\"14\" text-anchor=\"middle\" fill=\"#111\" stroke=\"none\" font-weight=\"400\">1.5 cm</text><text x=\"351.0\" y=\"62\" font-size=\"14\" text-anchor=\"start\" fill=\"#111\" stroke=\"none\" font-weight=\"400\">·····</text></svg>",
      answer: "15장",
      solution: "<p>색 테이프를 한 장 더 이을 때마다 전체 길이는 18 − 1.5 = 16.5(cm) 씩 늘어납니다.</p><p>처음 한 장의 길이는 18 cm 이므로 더 이은 길이는 249 − 18 = 231(cm) 이고, 더 이은 장 수는 231 ÷ 16.5 = 14(장) 입니다.</p><p>따라서 색 테이프는 모두 1 + 14 = 15(장) 입니다. (확인: 18 × 15 − 1.5 × 14 = 270 − 21 = 249)</p>",
      similarOf: "6-2s-u2-t18"
    },
    "6-2i-u2-p114-practice-83": {
      unit: 2, pdfPage: 114, printedPage: 120, label: "확인학습 83", section: "practice", group: "확인학습", name: "물을 차례로 쓰고 남은 양으로 처음 물의 양 구하기",
      prompt: "<p>욕조에 물이 들어있다. 물 전체의 0.25만큼은 꽃밭에 물을 주는 데 사용하고, 전체의 0.5만큼은 빨래할 때 사용하였다. 또, 남은 물의 0.8만큼은 운동화를 빨 때 사용하고 남은 물을 모두 사용하여 손을 씻었다. 손을 씻는데 사용한 물의 양이 0.908 L라고 할 때, 처음에 욕조에 들어있던 물의 양은 몇 L인가요?</p>",
      answer: "18.16 L",
      solution: "<p>처음 물의 양을 1로 봅니다. 꽃밭과 빨래에 쓴 물은 0.25 + 0.5 = 0.75 이므로 남은 물은 1 − 0.75 = 0.25 입니다.</p><p>운동화를 빨 때 쓴 물은 0.25 × 0.8 = 0.2 이므로 손을 씻는 데 쓴 물은 0.25 − 0.2 = 0.05 입니다.</p><p>처음 물의 양의 0.05가 0.908 L 이므로 처음 물의 양은 0.908 ÷ 0.05 = 18.16(L) 입니다.</p><p>(확인: 18.16 × 0.05 = 0.908)</p>",
      similarOf: "6-2s-u2-practice-112-original"
    },
    "6-2i-u2-p114-practice-84": {
      unit: 2, pdfPage: 114, printedPage: 120, label: "확인학습 84", section: "practice", group: "확인학습", name: "튀어 오르는 공이 움직인 거리",
      prompt: "<p>떨어뜨린 높이의 0.5만큼 튀어 오르는 공이 있다. 두 번째로 튀어 오른 공의 높이가 3.75 m였다면 세 번째 튀어 오를 때까지 공이 움직인 거리는 몇 m인가요?</p>",
      answer: "39.375 m",
      solution: "<p>풀이 기준: 처음 떨어뜨린 곳에서 세 번째로 튀어 오른 높이까지 공이 움직인 거리를 구합니다.</p><p>두 번째로 튀어 오른 높이가 3.75 m 이고, 매번 직전 높이의 0.5만큼 튀어 오르므로 첫 번째로 튀어 오른 높이는 3.75 ÷ 0.5 = 7.5(m), 처음 떨어뜨린 높이는 7.5 ÷ 0.5 = 15(m) 입니다.</p><p>세 번째로 튀어 오른 높이는 3.75 × 0.5 = 1.875(m) 입니다.</p><p>공이 움직인 거리는 처음 떨어진 15 m, 첫 번째로 오르고 내려온 7.5 × 2 = 15 m, 두 번째로 오르고 내려온 3.75 × 2 = 7.5 m, 세 번째로 오른 1.875 m 를 모두 더한 15 + 15 + 7.5 + 1.875 = 39.375(m) 입니다.</p>",
      similarOf: "6-2s-u2-practice-107-original"
    },
    "6-2i-u2-p114-practice-85": {
      unit: 2, pdfPage: 114, printedPage: 120, label: "확인학습 85", section: "practice", group: "확인학습", name: "두 번째로 튀어 오른 높이의 합으로 처음 높이 구하기",
      prompt: "<p>떨어뜨린 높이의 0.9만큼 튀어 오르는 공 ㉮와 떨어뜨린 높이의 0.8만큼 튀어 오르는 공 ㉯가 있다. 공 ㉮와 ㉯를 같은 높이에서 동시에 떨어뜨렸더니 두 번째로 튀어 오른 공의 높이의 합이 44.66 m였다. 처음 두 공을 떨어뜨린 높이를 구하세요.</p>",
      answer: "30.8 m",
      solution: "<p>처음 떨어뜨린 높이를 1로 봅니다.</p><p>공 ㉮가 두 번째로 튀어 오른 높이는 0.9 × 0.9 = 0.81, 공 ㉯가 두 번째로 튀어 오른 높이는 0.8 × 0.8 = 0.64 입니다.</p><p>두 높이의 합은 0.81 + 0.64 = 1.45 이므로 처음 높이의 1.45가 44.66 m 입니다.</p><p>처음 떨어뜨린 높이는 44.66 ÷ 1.45 = 30.8(m) 입니다. (확인: 30.8 × 1.45 = 44.66)</p>",
      similarOf: "6-2s-u2-practice-106-original"
    },
    "6-2i-u2-p114-practice-86": {
      unit: 2, pdfPage: 114, printedPage: 120, label: "확인학습 86", section: "practice", group: "확인학습", name: "밭의 일부보다 더 심고 덜 심은 넓이로 콩을 심은 넓이 구하기",
      prompt: "<p>★Jump★ 한솔이네는 밭을 가지고 있다. 이 밭의 0.55보다 23.7 m<sup>2</sup> 더 많게 콩을 심고, 나머지의 0.65보다 1.2 m<sup>2</sup> 적게 팥을 심었다. 아무것도 심지 않은 밭의 넓이가 186 m<sup>2</sup>일 때, 콩을 심은 밭의 넓이는 몇 m<sup>2</sup>인가요?</p>",
      answer: "698 m²",
      solution: "<p>(콩을 심은 밭) = (전체 밭) × 0.55 + 23.7 이므로 콩을 심고 남은 밭은 (전체 밭) − (콩을 심은 밭) = (전체 밭) × 0.45 − 23.7 입니다.</p><p>남은 밭에 심은 팥은 (남은 밭) × 0.65 − 1.2 이므로 아무것도 심지 않은 밭은 (남은 밭) − {(남은 밭) × 0.65 − 1.2} = (남은 밭) × 0.35 + 1.2 = 186(m<sup>2</sup>) 입니다.</p><p>(남은 밭) × 0.35 = 186 − 1.2 = 184.8 이므로 (남은 밭) = 184.8 ÷ 0.35 = 528(m<sup>2</sup>) 입니다.</p><p>(전체 밭) × 0.45 − 23.7 = 528 이므로 (전체 밭) × 0.45 = 528 + 23.7 = 551.7, (전체 밭) = 551.7 ÷ 0.45 = 1226(m<sup>2</sup>) 입니다.</p><p>콩을 심은 밭은 1226 − 528 = 698(m<sup>2</sup>) 입니다.</p><p>(확인: 698 + 528 = 1226, 팥 = 528 × 0.65 − 1.2 = 342, 528 − 342 = 186)</p>",
      similarOf: "6-2s-u2-practice-110-original"
    },
    "6-2i-u2-p115-practice-87": {
      unit: 2, pdfPage: 115, printedPage: 121, label: "확인학습 87", section: "practice", group: "확인학습", name: "한 시간 동안 달리는 거리",
      prompt: "<p>2시간 45분 동안 242 km를 달리는 자동차가 있다. 이 자동차는 한 시간 동안 몇 km를 달리는 것인가요?</p>",
      answer: "88 km",
      solution: "<p>45분 = 45 ÷ 60 = 0.75시간 이므로 2시간 45분 = 2.75시간 입니다.</p><p>(한 시간 동안 달리는 거리) = 242 ÷ 2.75 = 88(km) 입니다.</p>",
      similarOf: "6-2-u2-practice-82"
    },
    "6-2i-u2-p115-practice-88": {
      unit: 2, pdfPage: 115, printedPage: 121, label: "확인학습 88", section: "practice", group: "확인학습", name: "철근 1 m의 무게로 다른 길이의 무게 구하기",
      prompt: "<p>굵기가 일정한 철근 3.8 m의 무게는 33.82 kg이다. 이 철근 5.4 m의 무게는 몇 kg인가요?</p>",
      answer: "48.06 kg",
      solution: "<p>철근 1 m의 무게는 33.82 ÷ 3.8 = 8.9(kg) 입니다.</p><p>철근 5.4 m의 무게는 8.9 × 5.4 = 48.06(kg) 입니다.</p>",
      similarOf: "6-2s-u2-practice-83-original"
    },
    "6-2i-u2-p115-practice-89": {
      unit: 2, pdfPage: 115, printedPage: 121, label: "확인학습 89", section: "practice", group: "확인학습", name: "수도를 틀어 놓은 시간",
      prompt: "<p>36.89 L의 물이 들어있는 욕조가 있다. 이 욕조에 일정하게 8분에 10 L씩 나오는 수도를 틀어 60.64 L의 물이 되었다. 수도는 몇 분 동안 틀어 놓았는가요?</p>",
      answer: "19분",
      solution: "<p>늘어난 물의 양은 60.64 − 36.89 = 23.75(L) 입니다.</p><p>1분에 나오는 물의 양은 10 ÷ 8 = 1.25(L) 입니다.</p><p>수도를 틀어 놓은 시간은 23.75 ÷ 1.25 = 19(분) 입니다.</p>",
      similarOf: "6-2s-u2-practice-92-original"
    },
    "6-2i-u2-p115-practice-90": {
      unit: 2, pdfPage: 115, printedPage: 121, label: "확인학습 90", section: "practice", group: "확인학습", name: "개미가 기어가는 데 걸리는 시간",
      prompt: "<p>15초 동안 34.5 cm를 기어가는 개미가 있다. 이 개미가 124.2 cm를 기어가는데 걸리는 시간은 몇 초인가요?</p>",
      answer: "54초",
      solution: "<p>개미가 1초 동안 기어가는 거리는 34.5 ÷ 15 = 2.3(cm) 입니다.</p><p>124.2 cm를 기어가는 데 걸리는 시간은 124.2 ÷ 2.3 = 54(초) 입니다.</p>"
    },
    "6-2i-u2-p115-practice-91": {
      unit: 2, pdfPage: 115, printedPage: 121, label: "확인학습 91", section: "practice", group: "확인학습", name: "두 수도를 동시에 틀어 물통을 채우는 시간",
      prompt: "<p>1분에 16.7 L씩 물이 나오는 가 수도와 2.5분에 17 L씩 물이 나오는 나 수도가 있다. 가와 나 두 수도를 동시에 틀어 152.75 L들이 빈 물통에 물을 가득 채우려면 몇 분이 걸리겠는가요? (단, 수도에서 물이 나오는 양은 각각 일정하다.)</p>",
      answer: "6.5분",
      solution: "<p>나 수도에서 1분에 나오는 물의 양은 17 ÷ 2.5 = 6.8(L) 입니다.</p><p>두 수도에서 1분에 나오는 물의 양은 16.7 + 6.8 = 23.5(L) 입니다.</p><p>물통을 가득 채우는 데 걸리는 시간은 152.75 ÷ 23.5 = 6.5(분) 입니다.</p>",
      similarOf: "6-2-u2-e5-example-3"
    },
    "6-2i-u2-p115-practice-92": {
      unit: 2, pdfPage: 115, printedPage: 121, label: "확인학습 92", section: "practice", group: "확인학습", name: "같은 빠르기로 달릴 때 간 거리",
      copyOf: "6-2-u2-practice-82", similarOf: "6-2-u2-e5-exploration-1"
    },
    "6-2i-u2-p115-practice-93": {
      unit: 2, pdfPage: 115, printedPage: 121, label: "확인학습 93", section: "practice", group: "확인학습", name: "한 시간 동안 달린 거리의 비교",
      copyOf: "6-2-u2-practice-84", similarOf: "6-2-u2-e5-mission-1"
    },
    "6-2i-u2-p115-practice-94": {
      unit: 2, pdfPage: 115, printedPage: 121, label: "확인학습 94", section: "practice", group: "확인학습", name: "주스의 무게로 빈 병의 무게 구하기",
      copyOf: "6-2s-u2-practice-94-original", similarOf: "6-2-u2-e5-mission-4"
    },
    "6-2i-u2-p116-practice-95": {
      unit: 2, pdfPage: 116, printedPage: 122, label: "확인학습 95", section: "practice", group: "확인학습", name: "양초가 탄 시간",
      prompt: "<p>길이가 18.7 cm인 양초가 있다. 이 양초에 불을 붙이면 10분에 0.36 cm씩 탄다. 양초의 길이가 9.7 cm가 되는 것은 양초에 불을 붙인 지 몇 시간 몇 분 후인가요?</p>",
      answer: "4시간 10분 후",
      solution: "<p>줄어든 양초의 길이는 18.7 − 9.7 = 9(cm) 입니다.</p><p>9 ÷ 0.36 = 25 이므로 10분씩 25번 탄 것이고, 걸린 시간은 10 × 25 = 250(분) 입니다.</p><p>250분 = 240분 + 10분 = 4시간 10분 입니다.</p>",
      similarOf: "6-2-u2-practice-90"
    },
    "6-2i-u2-p116-practice-96": {
      unit: 2, pdfPage: 116, printedPage: 122, label: "확인학습 96", section: "practice", group: "확인학습", name: "두 자동차가 달릴 수 있는 거리의 차",
      prompt: "<p>1.4 L의 휘발유로 15.12 km를 갈 수 있는 자동차와 2.6 L의 경유로 38.22 km를 갈 수 있는 자동차가 있다. 두 자동차에 각각 55 L의 휘발유와 경유가 들어있을 때, 두 자동차가 달릴 수 있는 최대 거리의 차이는 몇 km인가요?</p>",
      answer: "214.5 km",
      solution: "<p>휘발유 1 L로 갈 수 있는 거리는 15.12 ÷ 1.4 = 10.8(km), 경유 1 L로 갈 수 있는 거리는 38.22 ÷ 2.6 = 14.7(km) 입니다.</p><p>55 L로 달릴 수 있는 최대 거리는 휘발유 자동차가 10.8 × 55 = 594(km), 경유 자동차가 14.7 × 55 = 808.5(km) 입니다.</p><p>두 거리의 차는 808.5 − 594 = 214.5(km) 입니다.</p>"
    },
    "6-2i-u2-p116-practice-97": {
      unit: 2, pdfPage: 116, printedPage: 122, label: "확인학습 97", section: "practice", group: "확인학습", name: "감과 귤을 같은 개수로 담았을 때 무게의 차",
      prompt: "<p>감 세 개의 무게는 51.81 g이고, 귤 네 개의 무게는 66.68 g이다. 같은 개수의 감과 귤을 비닐봉지에 담아 각각 무게를 재었더니 43.2 g의 차이가 생겼다. 비닐봉지에 몇 개씩 담았는지 구하세요.</p>",
      answer: "72개",
      solution: "<p>감 한 개의 무게는 51.81 ÷ 3 = 17.27(g), 귤 한 개의 무게는 66.68 ÷ 4 = 16.67(g) 입니다.</p><p>같은 개수를 담으면 한 개마다 17.27 − 16.67 = 0.6(g) 씩 차이가 납니다.</p><p>차이가 43.2 g 이므로 담은 개수는 43.2 ÷ 0.6 = 72(개) 입니다.</p>",
      similarOf: "6-2s-u2-practice-96-original"
    },
    "6-2i-u2-p116-practice-98": {
      unit: 2, pdfPage: 116, printedPage: 122, label: "확인학습 98", section: "practice", group: "확인학습", name: "양초가 타서 짧아지는 시간",
      prompt: "<p>5분에 0.8 mm씩 타는 양초가 있다. 23.5 cm짜리 양초가 타서 16.06 cm가 될 때까지 몇 시간 몇 분이 걸리겠는가요?</p>",
      answer: "7시간 45분",
      solution: "<p>탄 길이는 23.5 − 16.06 = 7.44(cm) 이고, 7.44 cm = 74.4 mm 입니다.</p><p>74.4 ÷ 0.8 = 93 이므로 5분씩 93번 탄 것이고, 걸린 시간은 5 × 93 = 465(분) 입니다.</p><p>465분 = 420분 + 45분 = 7시간 45분 입니다.</p>",
      similarOf: "6-2-u2-e5-example-1"
    },
    "6-2i-u2-p116-practice-99": {
      unit: 2, pdfPage: 116, printedPage: 122, label: "확인학습 99", section: "practice", group: "확인학습", name: "전기자동차를 충전해야 하는 시간",
      prompt: "<p>올해 출시될 전기자동차는 작년 모델보다 성능이 좋아져서 18분 동안 배터리를 충전하면 550.8 km를 달릴 수 있다고 한다. 이 전기자동차로 290.7 km를 가려면 몇 분 동안 충전해야 하는가요?</p>",
      answer: "9.5분",
      solution: "<p>1분 동안 충전하면 달릴 수 있는 거리는 550.8 ÷ 18 = 30.6(km) 입니다.</p><p>290.7 km를 가려면 290.7 ÷ 30.6 = 9.5(분) 동안 충전해야 합니다.</p>"
    },
    "6-2i-u2-p116-practice-100": {
      unit: 2, pdfPage: 116, printedPage: 122, label: "확인학습 100", section: "practice", group: "확인학습", name: "두 수도로 물을 받는 시간",
      prompt: "<p>1분 12초 동안 6.24 L의 물이 일정하게 나오는 ㉮ 수도와 2분 30초 동안 11.5 L의 물이 일정하게 나오는 ㉯ 수도가 있다. 두 수도를 동시에 틀어 88.2 L의 물을 받는데 걸리는 시간은 몇 분인가요?</p>",
      answer: "9분",
      solution: "<p>1분 12초 = 1.2분, 2분 30초 = 2.5분 입니다. (12초 = 12 ÷ 60 = 0.2분, 30초 = 0.5분)</p><p>㉮ 수도에서 1분에 나오는 물은 6.24 ÷ 1.2 = 5.2(L), ㉯ 수도에서 1분에 나오는 물은 11.5 ÷ 2.5 = 4.6(L) 입니다.</p><p>두 수도에서 1분에 나오는 물은 5.2 + 4.6 = 9.8(L) 이므로 걸리는 시간은 88.2 ÷ 9.8 = 9(분) 입니다.</p>",
      similarOf: "6-2-u2-e5-example-3"
    },
    "6-2i-u2-p116-practice-101": {
      unit: 2, pdfPage: 116, printedPage: 122, label: "확인학습 101", section: "practice", group: "확인학습", name: "구멍 난 수조를 수도로 채우는 시간",
      copyOf: "6-2s-u2-t58", similarOf: "6-2-u2-e5-example-3"
    },
    "6-2i-u2-p116-practice-102": {
      unit: 2, pdfPage: 116, printedPage: 122, label: "확인학습 102", section: "practice", group: "확인학습", name: "강을 거슬러 가는 배가 걸리는 시간",
      prompt: "<p>★Jump★ 2시간 48분 동안 12.88 km를 흐르는 강이 있다. 흐르지 않는 물에서 한 시간에 42.9 km를 가는 배가 강이 흐르는 반대 방향으로 거슬러 갈 때, 배가 180.01 km를 가는 데 걸리는 시간은 몇 시간 몇 분인가요? (단, 강과 배가 움직이는 빠르기는 각각 일정하다.)</p>",
      answer: "4시간 42분",
      solution: "<p>2시간 48분 = 2.8시간 입니다. (48분 = 48 ÷ 60 = 0.8시간) 강물은 한 시간에 12.88 ÷ 2.8 = 4.6(km) 흐릅니다.</p><p>강을 거슬러 가면 배의 빠르기에서 강물이 흐르는 빠르기를 뺀 만큼 가므로 한 시간에 42.9 − 4.6 = 38.3(km) 를 갑니다.</p><p>180.01 km를 가는 데 걸리는 시간은 180.01 ÷ 38.3 = 4.7(시간) 입니다. 0.7시간 = 0.7 × 60 = 42(분) 이므로 4시간 42분 입니다.</p>",
      similarOf: "6-2-u2-e5-example-4"
    },
  });
})();
