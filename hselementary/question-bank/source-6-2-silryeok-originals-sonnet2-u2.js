// 2026-12-14 (Sonnet): 6-2 실력 2단원 확인학습 원문(재검수로 연 문항). 실력 PDF의 지문·필기 답과 독립 계산이 일치한 문항만 싣는다.
(function (root) {
  "use strict";
  const P = body => `<p>${body}</p>`;
  const originals = {
    "6-2s-u2-practice-3-original": {
      prompt: "<p>다음 식의 계산 결과가 모두 같을 때, ㉠, ㉡, ㉢, ㉣을 큰 것부터 차례로 나열하여라.</p><p>㉠ × 40 ÷ 1.6　㉡ × 42 ÷ 1.75<br>㉢ × 52 ÷ 3.25　㉣ × 16 ÷ 0.8</p>",
      answer: "㉢ → ㉣ → ㉡ → ㉠",
      solution: "<p>㉠의 식 = ㉠×(40÷1.6) = ㉠×25, ㉡의 식 = ㉡×(42÷1.75) = ㉡×24<br>㉢의 식 = ㉢×(52÷3.25) = ㉢×16, ㉣의 식 = ㉣×(16÷0.8) = ㉣×20<br>같은 결과 = ㉠×25 = ㉡×24 = ㉢×16 = ㉣×20<br>큰 것부터 = ㉢(×16), ㉣(×20), ㉡(×24), ㉠(×25)</p>",
      resultContract: "ordered-set"
    },
    "6-2s-u2-practice-7-original": {
      prompt: "<p>다음 식을 만족하는 ㉮는 ㉯의 몇 배인가?</p><p>39.8 = 1683.54 ÷ ㉮　㉯ = 16.8354 ÷ 3.98</p>",
      answer: "10배",
      solution: "<p>㉮ = 1683.54 ÷ 39.8 = 42.3<br>㉯ = 16.8354 ÷ 3.98 = 4.23<br>㉮ ÷ ㉯ = 42.3 ÷ 4.23 = 10배</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-9-original": {
      prompt: "<p>다음 □ 안에 들어갈 수 있는 숫자들은 모두 몇 개인가?</p><p>33.48 ÷ 5.4 &lt; 6.□ &lt; 26.13 ÷ 3.9</p>",
      answer: "4개",
      solution: "<p>왼쪽 = 33.48 ÷ 5.4 = 6.2<br>오른쪽 = 26.13 ÷ 3.9 = 6.7<br>6.□ = 6.3, 6.4, 6.5, 6.6, □에 들어갈 숫자 = 3, 4, 5, 6 (4개)</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-10-original": {
      prompt: "<p>□ 안에 들어갈 수 있는 자연수들의 합을 구하여라.</p><p>12.67 ÷ 1.81 &lt; □ &lt; 24 ÷ 1.6</p>",
      answer: "77",
      solution: "<p>왼쪽 = 12.67 ÷ 1.81 = 7<br>오른쪽 = 24 ÷ 1.6 = 15<br>자연수 = 8, 9, 10, 11, 12, 13, 14<br>합 = 8+9+10+11+12+13+14 = 77</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-11-original": {
      prompt: "<p>㉠△㉡ = (㉠+㉡) ÷ (㉠−㉡)으로 약속할 때, 다음을 계산하여라.</p><p>(1.7△1.5)△15.5</p>",
      answer: "63",
      solution: "<p>1.7△1.5 = (1.7+1.5) ÷ (1.7−1.5) = 3.2 ÷ 0.2 = 16<br>16△15.5 = (16+15.5) ÷ (16−15.5)<br>16△15.5 = 31.5 ÷ 0.5 = 63</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-12-original": {
      prompt: "<p>다음을 만족하는 ㉠과 ㉡에 대하여 ㉠+㉡의 값을 구하여라.</p><p>5.92 ÷ ㉠ = 1.6　2.7 × ㉡ = 9.18</p>",
      answer: "7.1",
      solution: "<p>㉠ = 5.92 ÷ 1.6 = 3.7<br>㉡ = 9.18 ÷ 2.7 = 3.4<br>㉠+㉡ = 3.7+3.4 = 7.1</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-17-original": {
      prompt: "<p>다음 식을 만족하는 ㉠이 소수 한 자리 수라고 할 때, ㉠이 될 수 있는 소수는 모두 몇 개인가?</p><p>30.1 ÷ 1.4 &lt; ㉠ × 3.7 &lt; 24.05</p>",
      answer: "5개",
      solution: "<p>왼쪽 = 30.1 ÷ 1.4 = 21.5<br>21.5÷3.7 = 5.8… < ㉠, ㉠ < 24.05÷3.7 = 6.5<br>㉠ = 5.9, 6.1, 6.2, 6.3, 6.4 (5개)</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-19-original": {
      prompt: "<p>어떤 수에 3.8을 곱해야 할 것을 잘못하여 5.4를 곱했더니 19.44가 되었다. 잘못 계산했을 때의 값과 바르게 계산했을 때의 값의 차를 구하여라.</p>",
      answer: "5.76",
      solution: "<p>어떤 수 = 19.44 ÷ 5.4 = 3.6<br>바르게 계산한 값 = 3.6 × 3.8 = 13.68<br>차 = 19.44 − 13.68 = 5.76</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-20-original": {
      prompt: "<p>서로 다른 세 자연수 ㉮, ㉯, ㉰를 각각 0.31배 한 다음 올림하여 일의 자리까지 나타내면 모두 16이 된다. 세 자연수 ㉮, ㉯, ㉰의 합을 구하여라.</p>",
      answer: "150",
      solution: "<p>15 < 어떤 수×0.31 ≤ 16<br>15÷0.31 = 48.3… < 어떤 수, 어떤 수 ≤ 16÷0.31 = 51.6…<br>세 자연수 = 49, 50, 51<br>합 = 49+50+51 = 150</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-21-original": {
      prompt: "<p>길이가 31.6cm인 양초가 있다. 이 양초는 1분에 0.3cm씩 타들어 간다고 한다. 양초의 길이가 12.4cm가 되는 때는 불을 붙이고 몇 분이 지났을 때인가?</p>",
      answer: "64분",
      solution: "<p>탄 길이 = 31.6−12.4 = 19.2cm<br>걸린 시간 = 19.2÷0.3 = 64분</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-22-original": {
      prompt: "<p>54.6cm의 철사로 한 변의 길이가 1.95cm인 정사각형을 만들려고 한다. 정사각형은 모두 몇 개 만들 수 있는가?</p>",
      answer: "7개",
      solution: "<p>정사각형 한 개의 둘레 = 1.95×4 = 7.8cm<br>만들 수 있는 개수 = 54.6÷7.8 = 7개</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-23-original": {
      prompt: "<p>형의 멀리뛰기 기록은 동생의 멀리뛰기 기록의 1.2배이고, 동생의 멀리뛰기 기록은 누나의 멀리뛰기 기록의 1.6배이다. 형의 멀리뛰기 기록이 1.8m일 때, 누나의 멀리뛰기 기록은 몇 m인가?</p>",
      answer: "0.9375m",
      solution: "<p>동생의 기록 = 1.8÷1.2 = 1.5m<br>누나의 기록 = 1.5÷1.6 = 0.9375m</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-24-original": {
      prompt: "<p>들이가 453.6L인 물통에 1분에 3.6L의 물이 들어오고, 1분에 0.45L씩 물이 빠져나가는 구멍이 있다. 물통에 물을 받기 시작하여 물이 가득 찰 때까지 걸리는 시간은 몇 시간 몇 분인가?</p>",
      answer: "2시간 24분",
      solution: "<p>1분에 늘어나는 물 = 3.6−0.45 = 3.15L<br>걸리는 시간 = 453.6÷3.15 = 144분<br>144분 = 120분+24분 = 2시간 24분</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-25-original": {
      prompt: "<p>길이가 116.64m인 직선 도로의 양쪽에 처음부터 끝까지 깃발을 세웠다. 도로의 한쪽은 4.86m 간격으로 세웠고, 다른 한쪽은 3.24m 간격으로 세웠다. 직선 도로의 양쪽에 세운 깃발은 모두 몇 개인가? (단, 깃발의 두께는 생각하지 않는다.)</p>",
      answer: "62개",
      solution: "<p>간격 수 = 116.64÷4.86 = 24, 한쪽 깃발 = 24+1 = 25개<br>간격 수 = 116.64÷3.24 = 36, 다른 쪽 깃발 = 36+1 = 37개<br>깃발 모두 = 25+37 = 62개</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-26-original": {
      prompt: "<p>길이가 9.84m인 통나무를 0.82m씩 자르려고 한다. 모두 몇 번 잘라야 하는가?</p>",
      answer: "11번",
      solution: "<p>도막 수 = 9.84÷0.82 = 12도막<br>자른 횟수 = 12−1 = 11번</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-27-original": {
      prompt: "<p>가로가 6.2cm, 세로가 5.4cm인 직사각형이 있다. 이 직사각형의 가로를 0.155cm 줄이고, 세로를 1.8cm 늘여 새로운 직사각형을 만들었을 때, 새로 만든 직사각형의 넓이는 처음 직사각형의 넓이의 몇 배가 되는가?</p>",
      answer: "1.3배",
      solution: "<p>처음 넓이 = 6.2×5.4 = 33.48cm²<br>새 가로 = 6.2−0.155 = 6.045cm, 새 세로 = 5.4+1.8 = 7.2cm<br>새 넓이 = 6.045×7.2 = 43.524cm²<br>몇 배 = 43.524÷33.48 = 1.3배</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-37-original": {
      prompt: "<p>어떤 자전거는 바퀴가 한 바퀴 돌 때 144cm씩 가고, 페달을 한 번 돌릴 때마다 바퀴는 2.5바퀴씩 돈다고 한다. 이 자전거로 46.8m를 가려면 페달을 몇 번 돌려야 하는가?</p>",
      answer: "13번",
      solution: "<p>페달 한 번에 가는 거리 = 144×2.5 = 360cm<br>46.8m = 4680cm<br>페달 횟수 = 4680÷360 = 13번</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-38-original": {
      prompt: "<p>어느 여객기에 남자 승객 140명이 탑승했다. 그중 0.8은 한국인이고, 이 인원은 한국인 여자 승객의 0.7이다. 이 여객기에 탑승한 한국인은 모두 몇 명인가?</p>",
      answer: "272명",
      solution: "<p>한국인 남자 = 140×0.8 = 112명<br>한국인 여자 = 112÷0.7 = 160명<br>한국인 모두 = 112+160 = 272명</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-39-original": {
      prompt: "<p>정아는 어제까지 소설책을 전체의 0.25만큼 읽었고 오늘은 어제까지 읽고 남은 부분의 0.2만큼 읽었더니 156쪽이 남았다. 정아가 읽고 있는 소설책은 모두 몇 쪽인가?</p>",
      answer: "260쪽",
      solution: "<p>어제 읽고 남은 부분 = 1−0.25 = 0.75<br>오늘 읽은 뒤 남은 부분 = 0.75×(1−0.2) = 0.6<br>전체 쪽수 = 156÷0.6 = 260쪽</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-42-original": {
      prompt: "<p>몫을 반올림하여 소수 첫째 자리까지 구했을 때와 소수 둘째 자리까지 구했을 때의 차를 구하여라.</p><p>4.28 ÷ 1.9</p>",
      answer: "0.05",
      solution: "<p>4.28÷1.9 = 2.252…<br>소수 첫째 자리까지 = 2.3<br>소수 둘째 자리까지 = 2.25<br>차 = 2.3−2.25 = 0.05</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-45-original": {
      prompt: "<p>두 수 ㉮, ㉯가 있다. ㉮는 51 이상 61 이하인 수이고 ㉯는 2.97 이상 5.86 이하인 수이다. ㉮÷㉯의 몫 중 가장 큰 수를 반올림하여 소수 둘째 자리까지 나타내어라.</p>",
      answer: "20.54",
      solution: "<p>㉮ = 61, ㉯ = 2.97<br>가장 큰 몫 = 61÷2.97 = 20.538…<br>20.538… → 20.54</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-46-original": {
      prompt: "<p>[ ], &lt; &gt;의 규칙을 찾아 [15.84 ÷ 4.8] × &lt;14.04 ÷ 2.7&gt;을 계산하여라.</p><p>[1.32] = 2　[0.85] = 1　[12.96] = 13<br>&lt;1.32&gt; = 1　&lt;0.85&gt; = 0　&lt;12.96&gt; = 12</p>",
      answer: "20",
      solution: "<p>[ ] = 일의 자리까지 올림, < > = 일의 자리까지 버림<br>15.84÷4.8 = 3.3 → [3.3] = 4<br>14.04÷2.7 = 5.2 → <5.2> = 5<br>4×5 = 20</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-47-original": {
      prompt: "<p>다음 나눗셈의 몫을 반올림하여 소수 둘째 자리까지 나타내면 0.61이다. 1부터 9까지의 숫자 중에서 □ 안에 들어갈 수 있는 숫자를 구하여라.</p><p>2.52□3 ÷ 4.1</p>",
      answer: "1",
      solution: "<p>0.605 이상 0.615 미만<br>0.605×4.1 = 2.4805, 0.615×4.1 = 2.5215, 2.4805 ≤ 2.52□3 < 2.5215<br>2.5213 → 알맞다, 2.5223 → 2.5215보다 커서 안 된다<br>□ = 1</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-48-original": {
      prompt: "<p>어떤 수를 3.8로 나눈 몫을 반올림하여 소수 첫째 자리까지 나타내면 0.7이 된다고 한다. 어떤 수 중에서 가장 작은 수를 구하여라.</p>",
      answer: "2.47",
      solution: "<p>0.65 이상 0.75 미만<br>가장 작은 어떤 수 = 0.65×3.8 = 2.47</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-49-original": {
      prompt: "<p>어떤 수를 1.9로 나눈 몫을 반올림하여 일의 자리까지 나타내면 10이다. 어떤 수가 소수 한 자리 수일 때 어떤 수는 모두 몇 개인가?</p>",
      answer: "18개",
      solution: "<p>9.5 이상 10.5 미만<br>9.5×1.9 = 18.05 ≤ 어떤 수, 어떤 수 < 10.5×1.9 = 19.95<br>18.1~18.9 → 9개, 19.1~19.9 → 9개<br>어떤 수 = 9+9 = 18개</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-51-original": {
      prompt: "<p>78.25를 어떤 소수 두 자리 수로 나눈 몫을 반올림하여 소수 첫째 자리까지 구하면 18.3이다. 어떤 소수 두 자리 수를 모두 더한 값을 구하여라.</p>",
      answer: "8.55",
      solution: "<p>18.25 이상 18.35 미만<br>78.25÷18.35 = 4.26… < 어떤 수, 어떤 수 ≤ 78.25÷18.25 = 4.28…<br>어떤 수 = 4.27, 4.28<br>합 = 4.27+4.28 = 8.55</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-52-original": {
      prompt: "<p>합이 20.76, 차가 7.92인 두 수가 있다. 이 두 수 중에서 큰 수를 작은 수로 나눈 몫을 반올림하여 소수 첫째 자리까지 나타내어라.</p>",
      answer: "2.2",
      solution: "<p>큰 수 = (20.76+7.92)÷2 = 14.34<br>작은 수 = 20.76−14.34 = 6.42<br>14.34÷6.42 = 2.23… → 2.2</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-53-original": {
      prompt: "<p>러시아의 이신바예바 선수가 세운 여자 장대높이뛰기 세계신기록은 5m 6cm이고, 이신바예바 선수의 키는 1m 74cm이다. 이신바예바 선수의 기록은 자신의 키의 약 몇 배인지 반올림하여 소수 둘째 자리까지 구하여라.</p>",
      answer: "2.91배",
      solution: "<p>기록 = 5m 6cm = 506cm, 키 = 1m 74cm = 174cm<br>506÷174 = 2.908…<br>2.908… → 2.91배</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-54-original": {
      prompt: "<p>노란색 페인트 32.36L와 빨간색 페인트 23.44L를 섞어서 주황색 페인트를 만들었다. 이 페인트를 한 통에 1.8L씩 담아서 5000원씩 받고 모두 팔았다면 페인트를 팔아 벌 수 있는 금액은 얼마인가?</p>",
      answer: "155000원",
      solution: "<p>주황색 페인트 = 32.36+23.44 = 55.8L<br>통 수 = 55.8÷1.8 = 31통<br>금액 = 5000×31 = 155000원</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-55-original": {
      prompt: "<p>둘레가 74.8cm인 직사각형의 가로가 세로보다 5cm 더 길다고 한다. 이 직사각형의 가로는 세로의 몇 배인지 반올림하여 소수 둘째 자리까지 나타내어라.</p>",
      answer: "1.31배",
      solution: "<p>가로+세로 = 74.8÷2 = 37.4cm<br>세로 = (37.4−5)÷2 = 16.2cm, 가로 = 16.2+5 = 21.2cm<br>21.2÷16.2 = 1.308… → 1.31배</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-57-original": {
      prompt: "<p>20g짜리 금괴를 녹여 한 개의 무게가 3.75g인 금반지를 만들었다. 금반지 1개를 만들 때마다 0.02g의 금이 사라진다고 할 때, 만들 수 있는 금반지는 모두 몇 개인가?</p>",
      answer: "5개",
      solution: "<p>한 개에 드는 금 = 3.75+0.02 = 3.77g<br>20÷3.77 = 5.3…<br>만들 수 있는 반지 = 5개</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-58-original": {
      prompt: "<p>넓이가 72.4cm²인 직사각형 모양의 종이가 있다. 세로가 9.7cm일 때 가로는 약 몇 cm인지 반올림하여 소수 둘째 자리까지 나타내어라.</p>",
      answer: "7.46cm",
      solution: "<p>가로 = 72.4÷9.7 = 7.463…<br>7.463… → 7.46cm</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-59-original": {
      prompt: "<p>대수는 한 번에 45.25kg의 쌀을 옮길 수 있다. 논에 있는 쌀 345.75kg을 대수네 집에 있는 창고로 모두 옮기려고 한다. 최소한 몇 번을 옮겨야 하는가?</p>",
      answer: "8번",
      solution: "<p>345.75÷45.25 = 7.64…<br>7번 옮기고 남은 쌀을 1번 더 옮겨요, 옮겨야 하는 횟수 = 7+1 = 8번</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-60-original": {
      prompt: "<p>밀가루 2t을 20kg들이 85자루에 담고 남은 밀가루는 9.5kg까지 넣을 수 있는 봉투에 똑같이 담으려고 한다. 봉투를 가장 적게 사용했을 때 한 봉투에는 몇 kg의 밀가루를 담아야 하겠는가?</p>",
      answer: "9.375kg",
      solution: "<p>자루에 담은 양 = 20×85 = 1700kg<br>남은 밀가루 = 2000−1700 = 300kg<br>300÷9.5 = 31.5…, 봉투 수 = 32개<br>한 봉투 = 300÷32 = 9.375kg</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-61-original": {
      prompt: "<p>지나갈 수 있는 최대 무게가 16t인 다리가 있다. 무게가 2.5t인 트럭이 이 다리를 지나가려면 트럭에는 한 개의 무게가 0.12t인 상자를 몇 개까지 실을 수 있는가?</p>",
      answer: "112개",
      solution: "<p>실을 수 있는 무게 = 16−2.5 = 13.5t<br>13.5÷0.12 = 112.5<br>실을 수 있는 상자 = 112개</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-63-original": {
      prompt: "<p>어느 가게에서 사탕 한 개를 만드는 데 설탕은 26.7g과 물엿은 11.4g이 필요하다. 이 가게에서 설탕 520.8g을 사용하여 가능한 많은 사탕을 만든다고 할 때, 필요한 물엿의 양은 몇 g인가?</p>",
      answer: "216.6g",
      solution: "<p>520.8÷26.7 = 19.5…, 만들 수 있는 사탕 = 19개<br>물엿 = 11.4×19 = 216.6g</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-64-original": {
      prompt: "<p>어느 빵집에서 크림빵 한 개를 만드는 데 밀가루 35.2g과 크림 46.5g이 필요하다. 현재 이 빵집에는 크림 909.7g과 밀가루 1255.5g이 남아 있다. 남은 재료로 만들 수 있는 크림빵은 최대 몇 개인가?</p>",
      answer: "19개",
      solution: "<p>1255.5÷35.2 = 35.6…, 밀가루로 = 35개<br>909.7÷46.5 = 19.5…, 크림으로 = 19개<br>만들 수 있는 크림빵 = 19개</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-67-original": {
      prompt: "<p>나눗셈의 몫을 지영이는 자연수 부분까지 구했고, 희수는 소수 첫째 자리까지 구했다. 지영이와 희수가 구한 나머지의 차는 얼마인가?</p><p>6.84 ÷ 1.6</p>",
      answer: "0.32",
      solution: "<p>6.84÷1.6 = 4…0.44, (1.6×4 = 6.4, 6.84−6.4 = 0.44)<br>6.84÷1.6 = 4.2…0.12, (1.6×4.2 = 6.72, 6.84−6.72 = 0.12)<br>차 = 0.44−0.12 = 0.32</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-69-original": {
      prompt: "<p>어떤 수를 2.9로 나누어 몫을 자연수 부분까지 구하면 몫은 5고 나머지는 2.8이다. 어떤 수를 4.2로 나누어 몫을 자연수 부분까지 구하면 나머지는 얼마인가?</p>",
      answer: "0.5",
      solution: "<p>어떤 수 = 2.9×5+2.8 = 17.3<br>17.3÷4.2 = 4…0.5, (4.2×4 = 16.8)<br>나머지 = 17.3−16.8 = 0.5</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-70-original": {
      prompt: "<p>어떤 수를 4.6으로 나눈 몫은 7.38이고 나머지는 0.042이다. 어떤 수를 7.8로 나눈 몫을 반올림하여 소수 둘째 자리까지 구하여라.</p>",
      answer: "4.36",
      solution: "<p>어떤 수 = 4.6×7.38+0.042, 4.6×7.38 = 33.948<br>어떤 수 = 33.948+0.042 = 33.99<br>33.99÷7.8 = 4.357… → 4.36</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-72-original": {
      prompt: "<p>4.83kg의 설탕이 있다. 한 명에게 0.52kg씩 나누어 주고 남는 설탕은 맨 마지막 사람에게 더 주기로 했다. 맨 마지막 사람이 받는 설탕은 몇 kg인가?</p>",
      answer: "0.67kg",
      solution: "<p>4.83÷0.52 = 9…0.15, (0.52×9 = 4.68, 4.83−4.68 = 0.15)<br>마지막 사람 = 0.52+0.15 = 0.67kg</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-81-original": {
      prompt: "<p>어느 과수원의 넓이는 293.6m²이고, 가격은 2억 2020만 원이다. 이 과수원 1m²의 가격은 얼마인가?</p>",
      answer: "75만 원",
      solution: "<p>2억 2020만 원 = 22020만 원<br>1m²의 가격 = 22020만÷293.6 = 75만 원</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-83-original": {
      prompt: "<p>굵기가 일정한 철근 8.5m의 무게가 63.75kg이다. 이 철근 3m는 몇 kg인가?</p>",
      answer: "22.5kg",
      solution: "<p>1m의 무게 = 63.75÷8.5 = 7.5kg<br>3m의 무게 = 7.5×3 = 22.5kg</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-84-original": {
      prompt: "<p>보라네 가족은 자동차를 타고 집에서 187.96km 떨어진 캠핑장으로 여행을 가려고 한다. 보라네 자동차가 48분 동안 62km를 가는 빠르기로 보라네 집에서 출발하여 2시간 6분 동안 갔을 때 캠핑장까지 남은 거리는 몇 km인가?</p>",
      answer: "25.21km",
      solution: "<p>2시간 6분 = 126분<br>1분에 가는 거리 = 62÷48 = 1.291…km, 126분 동안 = 62×126÷48 = 162.75km<br>남은 거리 = 187.96−162.75 = 25.21km</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-85-original": {
      prompt: "<p>1시간 12분 동안 273.6km를 가는 고속철도가 오전 8시에 출발하여 일정한 빠르기로 475km를 쉬지 않고 달려 도착한 시각은 오전 몇 시 몇 분인가?</p>",
      answer: "오전 10시 5분",
      solution: "<p>1시간 12분 = 1.2시간, 1시간에 가는 거리 = 273.6÷1.2 = 228km<br>475÷228 = 2…19 → 2시간과 19/228시간, 19km를 가는 시간 = 19÷228×60 = 5분<br>8시+2시간 5분 = 오전 10시 5분</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-86-original": {
      prompt: "<p>23.02L의 휘발유로 460.4km를 달리는 자동차가 있다. 이 자동차에 휘발유가 2.5L가 들어 있다면 65km를 달리려면 몇 L의 휘발유가 더 필요한가?</p>",
      answer: "0.75L",
      solution: "<p>1L로 가는 거리 = 460.4÷23.02 = 20km<br>2.5L로 가는 거리 = 20×2.5 = 50km<br>더 달릴 거리 = 65−50 = 15km<br>더 필요한 휘발유 = 15÷20 = 0.75L</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-87-original": {
      prompt: "<p>가로가 3.2m, 세로가 2.8m인 직사각형 모양의 벽을 칠하는데 5.6L의 페인트가 필요하다. 같은 방법으로 넓이가 244m²인 벽을 모두 칠하는 데에는 22L가 들어있는 페인트가 적어도 몇 통 필요한가?</p>",
      answer: "7통",
      solution: "<p>벽의 넓이 = 3.2×2.8 = 8.96m²<br>1m²에 드는 페인트 = 5.6÷8.96 = 0.625L<br>필요한 페인트 = 0.625×244 = 152.5L<br>152.5÷22 = 6.9…, 필요한 통 수 = 7통</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-89-original": {
      prompt: "<p>길이가 76m인 기차가 길이가 81.2m인 다리를 완전히 지나가는 데 12초가 걸렸다. 이 기차가 같은 빠르기로 길이가 700m인 터널을 완전히 통과하는 데 약 몇 초가 걸리겠는가? 반올림하여 소수 둘째 자리까지 구하여라.</p>",
      answer: "59.24초",
      solution: "<p>달린 거리 = 76+81.2 = 157.2m<br>1초에 가는 거리 = 157.2÷12 = 13.1m<br>달리는 거리 = 700+76 = 776m<br>776÷13.1 = 59.236… → 59.24초</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-90-original": {
      prompt: "<p>휘발유 1.5L로 15.9km를 갈 수 있는 자동차가 있다. 휘발유 1L가 2100원이라면, 이 자동차로 530km를 가는 데 필요한 휘발유의 값은 얼마인가?</p>",
      answer: "105000원",
      solution: "<p>1L로 가는 거리 = 15.9÷1.5 = 10.6km<br>필요한 휘발유 = 530÷10.6 = 50L<br>휘발유의 값 = 2100×50 = 105000원</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-91-original": {
      prompt: "<p>3분 30초 동안 65.8L의 물이 나오는 ㉮ 수도와 4분 15초 동안 73.95L의 물이 나오는 ㉯ 수도가 있다. ㉮ 수도와 ㉯ 수도에서 1분 동안 나오는 물의 양이 각각 일정할 때, 두 수도를 동시에 틀어서 235.3L의 물을 받으려면 몇 분 몇 초가 걸리겠는가?</p>",
      answer: "6분 30초",
      solution: "<p>3분 30초 = 3.5분, ㉮ 1분 = 65.8÷3.5 = 18.8L<br>4분 15초 = 4.25분, ㉯ 1분 = 73.95÷4.25 = 17.4L<br>함께 1분 = 18.8+17.4 = 36.2L<br>235.3÷36.2 = 6.5분 = 6분 30초</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-92-original": {
      prompt: "<p>물이 6분에 10.52L씩 나오는 수도꼭지가 있다. 물이 조금 담겨 있는 욕조에 이 수도꼭지를 이용하여 1시간 동안 물을 채웠더니, 욕조에 있는 물의 양은 처음에 있던 물의 양의 3.63배가 되었다. 욕조에 처음에 있던 물의 양은 몇 L인가?</p>",
      answer: "40L",
      solution: "<p>1시간 = 60분 = 6분×10, 채운 물 = 10.52×10 = 105.2L<br>늘어난 양 = 처음의 3.63−1 = 2.63배<br>처음 물의 양 = 105.2÷2.63 = 40L</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-93-original": {
      prompt: "<p>어떤 버스가 287.64km를 달리는 데 3시간 24분이 걸렸다. 이 버스는 1km를 달리는 데 0.24L의 경유가 필요하다. 이 버스가 50.76L의 경유를 사용하였다면, 몇 시간 동안 달린 셈인가?</p>",
      answer: "2.5시간",
      solution: "<p>3시간 24분 = 3.4시간, 1시간에 달리는 거리 = 287.64÷3.4 = 84.6km<br>달린 거리 = 50.76÷0.24 = 211.5km<br>달린 시간 = 211.5÷84.6 = 2.5시간</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-94-original": {
      prompt: "<p>8L의 주스가 들어있는 병의 무게는 15.9kg이다. 이 병에서 2.5L의 주스를 마시고 무게를 재어 보니 12.9kg이었다. 빈 병만의 무게는 몇 kg인가?</p>",
      answer: "6.3kg",
      solution: "<p>2.5L의 무게 = 15.9−12.9 = 3kg<br>1L의 무게 = 3÷2.5 = 1.2kg<br>8L의 무게 = 1.2×8 = 9.6kg<br>빈 병 = 15.9−9.6 = 6.3kg</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-95-original": {
      prompt: "<p>길이가 25.4cm인 양초가 있다. 이 양초에 불을 붙여 0.24cm가 타는 데 30분이 걸렸다면, 양초의 길이가 8.6cm가 되는 때는 처음 불을 붙이고 나서 몇 시간 후인가?</p>",
      answer: "35시간 후",
      solution: "<p>탄 길이 = 25.4−8.6 = 16.8cm<br>16.8÷0.24 = 70번<br>걸린 시간 = 30×70 = 2100분<br>2100분 = 2100÷60 = 35시간</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-96-original": {
      prompt: "<p>감 세 개의 무게는 51.81g이고, 귤 네 개의 무게는 66.68g이다. 같은 개수의 감과 귤을 무게가 같은 바구니에 담아 무게를 재었더니 43.2g의 차이가 생겼을 때, 한 바구니에 담았던 과일의 개수를 구하여라.</p>",
      answer: "72개",
      solution: "<p>감 한 개 = 51.81÷3 = 17.27g<br>귤 한 개 = 66.68÷4 = 16.67g<br>한 개당 차 = 17.27−16.67 = 0.6g<br>과일의 개수 = 43.2÷0.6 = 72개</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-100-original": {
      prompt: "<p>준호가 가진 용돈은 형이 가진 용돈의 0.75배이고, 누나가 가진 용돈은 형이 가진 용돈의 1.6배이다. 세 사람이 가진 용돈의 합이 16750원일 때, 형이 가진 용돈은 얼마인지 구하여라.</p>",
      answer: "5000원",
      solution: "<p>준호 0.75, 형 1, 누나 1.6, 세 사람의 합 = 0.75+1+1.6 = 3.35배<br>형의 용돈 = 16750÷3.35 = 5000원</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-101-original": {
      prompt: "<p>수진이의 몸무게는 연주의 몸무게의 80%이고, 연주의 몸무게는 민호의 몸무게의 70%이다. 수진이와 연주의 몸무게의 합이 69.3kg일 때, 민호의 몸무게는 몇 kg인가?</p>",
      answer: "55kg",
      solution: "<p>연주 = 민호×0.7 = 0.7<br>수진 = 연주×0.8 = 0.7×0.8 = 0.56<br>수진+연주 = 0.56+0.7 = 1.26배<br>민호의 몸무게 = 69.3÷1.26 = 55kg</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-103-original": {
      prompt: "<p>어느 학교의 작년 6학년 학생은 385명이고, 남학생 수는 여학생 수의 1.2배였다. 작년보다 올해 남학생 수는 0.3배만큼 줄었고, 여학생 수는 0.4배만큼 늘었다고 한다. 올해 6학년 전체 학생 수는 몇 명인가?</p>",
      answer: "392명",
      solution: "<p>여학생 1, 남학생 1.2 → 합 2.2배, 작년 여학생 = 385÷2.2 = 175명<br>작년 남학생 = 385−175 = 210명<br>올해 남학생 = 210×(1−0.3) = 147명, 올해 여학생 = 175×(1+0.4) = 245명<br>올해 전체 = 147+245 = 392명</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-104-original": {
      prompt: "<p>어떤 가방을 원가의 0.25만큼 이익을 붙여 정가를 매겼다. 이 가방을 정가의 0.1만큼 할인하여 팔았을 때의 이익금이 1500원이라면 이 가방의 원가는 얼마인가?</p>",
      answer: "12000원",
      solution: "<p>정가 = 1+0.25 = 1.25<br>판매 가격 = 1.25×(1−0.1) = 1.125<br>이익 = 1.125−1 = 0.125<br>원가 = 1500÷0.125 = 12000원</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-13-original": {
      prompt: "<p>수 카드 7, 0, 6, 2, 8을 한 번씩만 사용하여 몫이 가장 크게 되도록 (소수 두 자리 수)÷(소수 한 자리 수)의 나눗셈식을 만들었을 때, 그 몫을 구하여라.</p>",
      answer: "43.8",
      solution: "<p>나누는 수 = 0.2 (카드 0, 2)<br>나누어지는 수 = 8.76<br>몫 = 8.76÷0.2 = 87.6÷2 = 43.8</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-18-original": {
      prompt: "<p>다음 나눗셈식에서 자리 숫자 ㉠이 같은 수일 때, ㉠은 얼마인가?</p><p>2㉠.4 ÷ 0.3 = ㉠8</p>",
      answer: "9",
      solution: "<p>2㉠.4÷0.3 = 2㉠4÷3 = ㉠8<br>㉠8 × 3 = 2㉠4<br>십의 자리 = ㉠×3+2 = 20+㉠, ㉠ = 9<br>98×3 = 294 → 29.4÷0.3 = 98</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-50-original": {
      prompt: "<p>23.5÷㉠의 몫을 버림하여 소수 첫째 자리까지 나타내면 3.1이 된다. ㉠이 소수 두 자리 수라고 할 때, ㉠이 될 수 있는 수는 모두 몇 개인가?</p>",
      answer: "22개",
      solution: "<p>몫 = 3.1 이상 3.2 미만<br>23.5÷3.2 = 7.34…, 23.5÷3.1 = 7.58…<br>7.35, 7.36, …, 7.58 → 58−35+1 = 24개<br>㉠이 될 수 있는 수 = 24−2 = 22개</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-65-original": {
      prompt: "<p>나눗셈의 몫을 소수 첫째 자리까지 구했을 때, 나머지가 큰 것부터 차례로 기호를 써라.</p><p>㉠ 46.2 ÷ 1.56　㉡ 66.01 ÷ 3.3<br>㉢ 100.4 ÷ 28.1　㉣ 73 ÷ 12.9</p>",
      answer: "㉢ → ㉣ → ㉠ → ㉡",
      solution: "<p>㉠의 몫 = 29.6, ㉠의 나머지 = 46.2−1.56×29.6 = 0.024<br>㉡의 몫 = 20.0, ㉡의 나머지 = 66.01−3.3×20 = 0.01<br>㉢의 몫 = 3.5, ㉢의 나머지 = 100.4−28.1×3.5 = 2.05<br>㉣의 몫 = 5.6, ㉣의 나머지 = 73−12.9×5.6 = 0.76<br>2.05 > 0.76 > 0.024 > 0.01, 큰 것부터 = ㉢, ㉣, ㉠, ㉡</p>",
      resultContract: "ordered-set"
    },
    "6-2s-u2-practice-68-original": {
      prompt: "<p>27.031을 어떤 수로 나누어 몫을 소수 둘째 자리까지 구하였더니 몫이 10.39이고 나머지가 0.017이었다. 어떤 수는 얼마인가?</p>",
      answer: "2.6",
      solution: "<p>어떤 수로 나누어떨어지는 수 = 27.031−0.017 = 27.014<br>어떤 수 = 27.014÷10.39<br>어떤 수 = 27014÷10390 = 2.6</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-73-original": {
      prompt: "<p>다음 나눗셈에서 나누어지는 수에 얼마를 더하여 몫을 소수 둘째 자리에서 나누어떨어지게 하려고 한다. 더해야 하는 가장 작은 수를 구하여라.</p><p>16.32 ÷ 7.6</p>",
      answer: "0.02",
      solution: "<p>16.32÷7.6 = 2.147…<br>새 몫 = 2.15<br>새 나누어지는 수 = 7.6×2.15 = 16.34<br>더할 수 = 16.34−16.32 = 0.02</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-74-original": {
      prompt: "<p>26.32÷3.6의 몫이 소수 첫째 자리에서 나누어떨어지도록 나누어지는 수에서 가능한 작은 수를 빼려고 한다. 얼마를 빼야 하는가?</p>",
      answer: "0.04",
      solution: "<p>26.32÷3.6 = 7.31…<br>새 몫 = 7.3<br>새 나누어지는 수 = 3.6×7.3 = 26.28<br>뺄 수 = 26.32−26.28 = 0.04</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-75-original": {
      prompt: "<p>수 카드 2, 3, 4, 7, 8, 9를 모두 사용하여 몫이 가장 큰 수가 되도록 (소수 세 자리 수)÷(소수 한 자리 수)의 나눗셈식을 만들었을 때, 이 나눗셈식의 몫을 소수 둘째 자리까지 구하였을 때의 나머지를 구하여라.</p>",
      answer: "0.007",
      solution: "<p>나누는 수 = 2.3 (카드 2, 3)<br>나누어지는 수 = 9.874 (카드 9, 8, 7, 4)<br>몫 = 9.874÷2.3 = 4.29<br>나머지 = 9.874−2.3×4.29 = 9.874−9.867 = 0.007</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-76-original": {
      prompt: "<p>48.2를 어떤 수로 나누어야 할 것을 잘못하여 어떤 수를 4.82로 나누어 몫을 자연수 부분까지 구했더니 몫이 2가 되고 나머지가 2.86이 되었다. 바르게 계산하였을 때의 몫을 구하여라.</p>",
      answer: "3.856",
      solution: "<p>어떤 수 = 4.82×2+2.86 = 9.64+2.86 = 12.5<br>바른 몫 = 48.2÷12.5 = 3.856</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-77-original": {
      prompt: "<p>어떤 수를 4.9로 나누어야 할 것을 잘못하여 9.4로 나누어 몫을 자연수 부분까지 구하였더니 몫이 7이고, 나머지가 0.2였다. 바르게 계산하였을 때의 몫을 반올림하여 소수 첫째 자리까지 나타내어라.</p>",
      answer: "13.5",
      solution: "<p>어떤 수 = 9.4×7+0.2 = 65.8+0.2 = 66<br>바른 몫 = 66÷4.9 = 13.46…<br>반올림 = 13.5</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-78-original": {
      prompt: "<p>어떤 수를 2.4로 나누어 몫을 소수 첫째 자리까지 구했을 때 몫의 자연수 부분은 3이고, 나머지는 0.04였다. 어떤 수 중 가장 큰 수를 구하여라.</p>",
      answer: "9.4",
      solution: "<p>가장 큰 몫 = 3.9<br>어떤 수 = 2.4×3.9+0.04 = 9.36+0.04 = 9.4</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-97-original": {
      prompt: "<p>승민이네 밭에 배추와 무를 심었다. 밭 전체의 0.28에는 배추를 심고 나머지의 0.55에는 무를 심었다. 아무것도 심지 않은 밭의 넓이가 2.43m²라면 배추를 심은 넓이는 얼마인가?</p>",
      answer: "2.1m²",
      solution: "<p>배추 심고 남은 밭 = 1−0.28 = 0.72<br>안 심은 밭 = 0.72×(1−0.55) = 0.72×0.45 = 0.324<br>밭 전체 = 2.43÷0.324 = 7.5m²<br>배추 넓이 = 7.5×0.28 = 2.1m²</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-105-original": {
      prompt: "<p>형과 동생이 가진 돈을 합하면 5000원이다. 형은 500원을 사용하고, 동생은 600원을 사용하고 난 후, 형이 가진 돈은 동생이 가진 돈의 1.6배가 되었다. 처음에 형은 동생보다 얼마나 더 가지고 있었는가?</p>",
      answer: "800원",
      solution: "<p>처음 형 = 5000−□<br>형 = 5000−□−500 = 4500−□, 동생 = □−600<br>4500−□ = (□−600)×1.6 = □×1.6−960<br>5460 = □×2.6, 처음 동생 = 5460÷2.6 = 2100원<br>처음 형 = 5000−2100 = 2900원, 차 = 2900−2100 = 800원</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-106-original": {
      prompt: "<p>떨어뜨린 높이의 0.8만큼 튀어 오르는 공 ㉮와 떨어뜨린 높이의 0.6만큼 튀어 오르는 공 ㉯가 있다. 공 ㉮와 ㉯를 같은 높이에서 동시에 떨어뜨렸더니 두 번째로 튀어 오른 공의 높이의 차가 1.75m였다. 처음 두 공을 떨어뜨린 높이를 구하여라.</p>",
      answer: "6.25m",
      solution: "<p>㉮의 두 번째 높이 = □×0.8×0.8 = □×0.64<br>㉯의 두 번째 높이 = □×0.6×0.6 = □×0.36<br>□×0.64−□×0.36 = □×0.28 = 1.75<br>처음 높이 = 1.75÷0.28 = 6.25m</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-107-original": {
      prompt: "<p>떨어뜨린 높이의 0.4만큼 튀어 오르는 공이 있다. 세 번째로 튀어 오른 공의 높이가 1.44m였다면 세 번째 튀어 오를 때까지 공이 움직인 거리는 몇 m인가?</p>",
      answer: "49.14m",
      solution: "<p>□×0.4×0.4×0.4 = □×0.064 = 1.44, 처음 높이 = 1.44÷0.064 = 22.5m<br>첫 번째 = 22.5×0.4 = 9m, 두 번째 = 9×0.4 = 3.6m, 세 번째 = 1.44m<br>거리 = 22.5+(9+9)+(3.6+3.6)+1.44 = 49.14m</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-108-original": {
      prompt: "<p>똑같은 크기의 정사각형 5개와 똑같은 크기의 정삼각형 3개가 있다. 정사각형 한 개의 둘레는 정삼각형 한 개의 둘레의 1.2배이고 모든 도형의 둘레의 합은 229.5cm이다. 이때 정사각형 한 변의 길이는 정삼각형 한 변의 길이의 몇 배인가?</p>",
      answer: "0.9배",
      solution: "<p>□×3+□×1.2×5 = □×9 = 229.5<br>삼각형 한 개의 둘레 = 229.5÷9 = 25.5cm<br>삼각형 한 변 = 25.5÷3 = 8.5cm, 정사각형 둘레 = 25.5×1.2 = 30.6cm, 정사각형 한 변 = 30.6÷4 = 7.65cm<br>7.65÷8.5 = 0.9배</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-109-original": {
      prompt: "<p>공기 중에서 기온이 0℃일 때 소리는 1초에 331.5m를 이동하고 온도가 1℃씩 높아지면 1초에 0.61m씩 더 많이 이동한다. 공기 중에서 소리가 4초 동안 이동한 거리가 1384.56m라면 기온은 몇 ℃인가?</p>",
      answer: "24℃",
      solution: "<p>1초 이동 거리 = 1384.56÷4 = 346.14m<br>더 이동한 거리 = 346.14−331.5 = 14.64m<br>기온 = 14.64÷0.61 = 24℃</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-110-original": {
      prompt: "<p>정원이네는 밭을 가지고 있다. 이 밭의 0.55보다 23.7m² 더 많게 콩을 심고 나머지의 0.65보다 1.2m² 적게 팥을 심었다. 아무것도 심지 않은 밭의 넓이가 186m²일 때, 콩을 심은 밭의 넓이는 몇 m²인가?</p>",
      answer: "698m²",
      solution: "<p>팥 = A×0.65−1.2, 안 심은 밭 = A−(A×0.65−1.2) = A×0.35+1.2 = 186<br>A×0.35 = 184.8, A = 184.8÷0.35 = 528m²<br>밭×0.45−23.7 = 528, 밭 전체 = (528+23.7)÷0.45 = 1226m²<br>콩 = 1226×0.55+23.7 = 674.3+23.7 = 698m²</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-111-original": {
      prompt: "<p>들이의 0.3만큼 물이 들어있는 물통이 있다. 이 물통에 비어 있는 부분의 7분의 4만큼 물을 채운 후 3.2L의 물을 더 넣었더니 아직 물이 채워지지 않은 부분이 전체의 0.1이 되었다. 이 물통의 들이는 몇 L인가?</p>",
      answer: "16L",
      solution: "<p>처음 빈 부분 = □×(1−0.3) = □×0.7<br>채운 물 = □×0.7×4/7 = □×0.4<br>들어 있는 물 = □×0.3+□×0.4+3.2, 빈 부분 = □×0.1<br>□×0.7+3.2 = □×0.9, 3.2 = □×0.2, 들이 = 3.2÷0.2 = 16L</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-113-original": {
      prompt: "<p>A 수도에서는 3분 9초 동안 77.49L의 물이 나오고 B 수도에서는 5분 24초 동안 159.3L의 물이 나온다. 들이가 1495.71L인 물탱크에 물을 가득 채우기 위해 A 수도를 10분 동안 틀다가 B 수도를 중간에 함께 틀어서 물을 가득 채웠다. B 수도를 튼 시간은 몇 분 몇 초인지 구하여라.</p>",
      answer: "23분 6초",
      solution: "<p>A 1분 = 77.49÷3.15 = 24.6L<br>B 1분 = 159.3÷5.4 = 29.5L<br>A만 10분 = 24.6×10 = 246L, 남은 물 = 1495.71−246 = 1249.71L<br>함께 1분 = 24.6+29.5 = 54.1L, 함께 튼 시간 = 1249.71÷54.1 = 23.1분<br>23.1분 = 23분 6초</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-114-original": {
      prompt: "<p>세 막대가 있다. 두 개씩 짝을 지은 막대 길이의 평균이 각각 148.6cm, 147.5cm, 141.6cm이다. 가장 긴 막대는 가장 짧은 막대의 길이의 몇 배가 되는지 반올림하여 소수 첫째 자리까지 나타내어라.</p>",
      answer: "1.1배",
      solution: "<p>세 쌍의 합 = 297.2, 295, 283.2<br>세 막대의 합 = (297.2+295+283.2)÷2 = 437.7cm<br>가장 긴 막대 = 437.7−283.2 = 154.5cm<br>가장 짧은 막대 = 437.7−297.2 = 140.5cm<br>154.5÷140.5 = 1.099…, 반올림 = 1.1배</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-14-original": {
      prompt: "<p>수 카드 8, 1, 4, 5, 7을 한 번씩 모두 사용하여 다음과 같은 나눗셈을 만들려고 한다. 몫이 가장 작을 때의 몫을 구하여라.</p><p><span style=\"display:inline-block;font-size:1.15em;margin:4px 0\">□.□□)<span style=\"border-top:1.5px solid currentColor;padding:0 3px\">0.□□</span></span></p>",
      answer: "0.016",
      solution: "<p>나누는 수 □.□□ = 8.75 (카드 8, 7, 5)<br>나누어지는 수 0.□□ = 0.14<br>몫 = 0.14÷8.75 = 14÷875 = 0.016</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-115-original": {
      prompt: "<p>선주와 민준이의 몸무게의 합은 95.6kg, 민준이와 진형이의 몸무게의 합은 84.8kg, 진형이와 선주의 몸무게의 합은 75.4kg이다. 민준이의 몸무게는 선주의 몸무게의 약 몇 배인지 반올림하여 소수 둘째 자리까지 나타내어라.</p>",
      answer: "1.22배",
      solution: "<p>95.6+84.8+75.4 = 255.8, 세 사람의 합 = 255.8÷2 = 127.9kg<br>민준 = 127.9−75.4 = 52.5kg<br>선주 = 127.9−84.8 = 43.1kg<br>52.5÷43.1 = 1.218…, 반올림 = 1.22배</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-116-original": {
      prompt: "<p>조한이네 집과 영철이네 집 사이의 거리는 18km이다. 오전 10시 정각에 조한이가 영철이네 집 쪽으로 10분에 1.2km의 빠르기로 걸어가고, 영철이는 조한이가 출발한 지 20분 뒤에 10분에 0.75km의 빠르기로 조한이네 집 쪽으로 쉬지 않고 걸었다면 두 사람이 만나게 되는 시각은 오전 몇 시 몇 분인가?</p>",
      answer: "오전 11시 40분",
      solution: "<p>조한 = 1.2÷10 = 0.12km, 영철 = 0.75÷10 = 0.075km<br>20분 동안 간 거리 = 0.12×20 = 2.4km, 남은 거리 = 18−2.4 = 15.6km<br>1분에 가까워지는 거리 = 0.12+0.075 = 0.195km<br>만날 때까지 = 15.6÷0.195 = 80분<br>20+80 = 100분 = 1시간 40분, 만나는 시각 = 오전 11시 40분</p>",
      resultContract: "date-time"
    },
    "6-2s-u2-practice-118-original": {
      prompt: "<p>다음은 소희네 집에 있는 나무들의 높이에 대한 설명이다. 은행나무의 높이는 몇 m인가?</p><p>• 소희네 집에 있는 나무들 중 소나무, 감나무, 벚나무, 은행나무의 높이의 합은 9.91m이다.<br>• 소나무의 높이는 감나무의 높이의 2.4배이다.<br>• 감나무의 높이는 벚나무의 높이의 1.6배보다 0.14m 더 높다.<br>• 소나무의 높이는 3.6m이다.</p>",
      answer: "3.96m",
      solution: "<p>감나무 = 3.6÷2.4 = 1.5m<br>벚나무×1.6 = 1.5−0.14 = 1.36m, 벚나무 = 1.36÷1.6 = 0.85m<br>세 나무의 합 = 3.6+1.5+0.85 = 5.95m<br>은행나무 = 9.91−5.95 = 3.96m</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-119-original": {
      prompt: "<p>그림과 같이 길이가 같은 3개의 막대로 A, B, C 세 곳에서 연못의 깊이를 재었다. C에서는 막대의 85%가, A에서는 막대의 60%가 물 속에 잠겼고, A와 C에서 수면 위로 나온 막대의 길이의 차는 50cm였다. B에서의 연못의 깊이는 몇 cm인가?</p><p><svg viewBox=\"0 0 420 250\" role=\"img\" aria-label=\"길이가 같은 막대 세 개를 연못 A, B, C 세 곳에 세운 그림\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;max-width:420px;height:auto;display:block;margin:10px auto\">\n      <path d=\"M30 110H395\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/>\n      <path d=\"M22 176 Q60 174 100 182 L120 184 Q160 190 198 196 L222 198 Q270 204 296 212 L330 214 L398 214\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/>\n      <path d=\"M22 238H398\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.2\"/>\n      <rect x=\"104\" y=\"62\" width=\"12\" height=\"120\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.6\"/>\n      <rect x=\"204\" y=\"76\" width=\"12\" height=\"120\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.6\"/>\n      <rect x=\"304\" y=\"92\" width=\"12\" height=\"120\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.6\"/>\n      <text x=\"104\" y=\"54\" fill=\"#111\" font-family=\"inherit\" font-size=\"15\">A</text>\n      <text x=\"204\" y=\"68\" fill=\"#111\" font-family=\"inherit\" font-size=\"15\">B</text>\n      <text x=\"304\" y=\"84\" fill=\"#111\" font-family=\"inherit\" font-size=\"15\">C</text>\n      <path d=\"M116 76H204M216 92H304\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.2\" stroke-dasharray=\"2 3\"/>\n      <text x=\"120\" y=\"72\" fill=\"#111\" font-family=\"inherit\" font-size=\"13\">23 cm</text>\n      <text x=\"222\" y=\"88\" fill=\"#111\" font-family=\"inherit\" font-size=\"13\">27 cm</text>\n      <path d=\"M124 110 Q142 146 118 182M324 110 Q346 160 320 212\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.2\" stroke-dasharray=\"2 3\"/>\n      <text x=\"128\" y=\"150\" fill=\"#111\" font-family=\"inherit\" font-size=\"14\">60 %</text>\n      <text x=\"338\" y=\"166\" fill=\"#111\" font-family=\"inherit\" font-size=\"14\">85 %</text>\n      <path d=\"M52 128h10 M70 148h8 M150 124h9 M170 150h10 M232 128h9 M250 152h10 M270 176h9 M356 128h9 M368 190h10 M60 162h9\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\"/>\n    </svg></p>",
      answer: "143cm",
      solution: "<p>A에서 나온 부분 = 막대의 100−60 = 40%, C에서 나온 부분 = 막대의 100−85 = 15%, 차 = 막대의 25% = 50cm<br>막대 = 50÷0.25 = 200cm<br>A의 깊이 = 200×0.6 = 120cm<br>B의 깊이 = 120+23 = 143cm</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-8-original": {
      prompt: "<p>다음 직사각형과 삼각형의 넓이가 같다. 삼각형의 밑변의 길이가 7.5cm일 때, 삼각형의 밑변의 길이는 높이보다 몇 cm 더 긴지 구하여라.</p><p><svg viewBox=\"0 0 300 160\" role=\"img\" aria-label=\"직사각형(세로 4.6cm, 가로 6cm)과 삼각형(밑변 7.5cm)\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;max-width:300px;height:auto;display:block;margin:10px auto\">\n      <rect x=\"15\" y=\"50\" width=\"78\" height=\"60\" fill=\"#bdbdbd\" stroke=\"#111\" stroke-width=\"1.6\"/>\n      <path d=\"M93 52 Q104 80 93 108\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\"/>\n      <text x=\"104\" y=\"84\" fill=\"#111\" font-family=\"inherit\" font-size=\"13\">4.6cm</text>\n      <path d=\"M17 112 Q54 124 91 112\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\"/>\n      <text x=\"40\" y=\"134\" fill=\"#111\" font-family=\"inherit\" font-size=\"13\">6cm</text>\n      <path d=\"M199 14L175 110H272Z\" fill=\"#bdbdbd\" stroke=\"#111\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n      <path d=\"M177 112 Q224 126 270 112\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\"/>\n      <text x=\"205\" y=\"134\" fill=\"#111\" font-family=\"inherit\" font-size=\"13\">7.5cm</text>\n    </svg></p>",
      answer: "0.14cm",
      solution: "<p>직사각형 = 4.6×6 = 27.6cm²<br>밑변×높이 = 27.6×2 = 55.2<br>높이 = 55.2÷7.5 = 7.36cm<br>밑변−높이 = 7.5−7.36 = 0.14cm</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-40-original": {
      prompt: "<p>시계가 12시 정각을 가리키고 있다. 앞으로 몇 분 후에 이 시계의 시침과 분침이 처음으로 143°를 이루겠는가?</p>",
      answer: "26분 후",
      solution: "<p>1분에 벌어지는 각 = 6−0.5 = 5.5°<br>143÷5.5 = 26분<br>분침 6°×26 = 156°, 시침 0.5°×26 = 13°, 156−13 = 143°</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-62-original": {
      prompt: "<p>가로가 8.25m, 세로가 20.5m, 높이가 4.6m인 창고가 있다. 이 창고에 한 모서리의 길이가 1.24m인 정육면체 모양의 상자를 넣으려고 한다. 넣을 수 있는 상자는 모두 몇 개인가? 단, 상자의 두께는 생각하지 않는다.</p>",
      answer: "288개",
      solution: "<p>8.25÷1.24 = 6.6… → 6개<br>20.5÷1.24 = 16.5… → 16개<br>4.6÷1.24 = 3.7… → 3개<br>6×16×3 = 96×3 = 288개</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-99-original": {
      prompt: "<p>어느 백화점의 상품권은 둘레가 44.2cm이고, 가로가 세로의 2.4배인 직사각형 모양이다. 이 백화점의 상품권의 넓이는 몇 cm²인지 구하여라.</p>",
      answer: "101.4cm²",
      solution: "<p>가로+세로 = 44.2÷2 = 22.1cm<br>□+□×2.4 = □×3.4 = 22.1, 세로 = 22.1÷3.4 = 6.5cm<br>가로 = 6.5×2.4 = 15.6cm<br>넓이 = 6.5×15.6 = 101.4cm²</p>",
      resultContract: "single-value"
    }
  };
  // 본책(예제) 잠금 해제 문항: 지문은 기존 원문 등록분(HSE_TEXTBOOK_ORIGINALS)을 그대로 쓴다.
  const base = id => {
    const found = root.HSE_TEXTBOOK_ORIGINALS && root.HSE_TEXTBOOK_ORIGINALS[id];
    if (!found || !found.prompt) throw new Error(`본책 원문 지문을 찾지 못했습니다: ${id}`);
    return found.prompt;
  };
  Object.assign(originals, {
    "6-2s-u2-e3-example-3": {
      prompt: base("6-2s-u2-e3-example-3"),
      answer: "3.18배",
      solution: "<p>□가 같을 때 나누는 수가 작을수록 몫이 크다. 가장 큰 몫 = □ ÷ 1.76, 가장 작은 몫 = □ ÷ 5.6<br>(□ ÷ 1.76) ÷ (□ ÷ 5.6) = 5.6 ÷ 1.76 = 3.181…<br>반올림하여 소수 둘째 자리까지 나타내면 3.18배이다.</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-e3-example-4": {
      prompt: base("6-2s-u2-e3-example-4"),
      answer: "4.175kg",
      solution: "<p>100.2 ÷ 4.22 = 23.7…이므로 봉지는 적어도 24개가 필요하다. (23개는 23 × 4.22 = 97.06kg만 담을 수 있다.)<br>한 봉지에 담을 쌀 = 100.2 ÷ 24 = 4.175kg</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-e6-example-1": {
      prompt: base("6-2s-u2-e6-example-1"),
      answer: "16.8L",
      solution: "<p>물통 들이를 1로 보면 채워지지 않은 부분은 1 − 0.2 = 0.8이다.<br>0.8의 5/8만큼 채우면 0.8 × 5/8 = 0.5가 채워지므로 채워진 부분은 0.2 + 0.5 = 0.7이다.<br>채워지지 않은 부분이 15%이면 채워진 부분은 85%이므로 2.52L는 전체의 0.85 − 0.7 = 0.15이다.<br>물통의 들이 = 2.52 ÷ 0.15 = 16.8L</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-e6-example-2": {
      prompt: base("6-2s-u2-e6-example-2"),
      answer: "26℃",
      solution: "<p>1초 동안 이동한 거리 = 1736.8 ÷ 5 = 347.36m<br>0℃일 때보다 더 이동한 거리 = 347.36 − 331.5 = 15.86m<br>오른 온도 = 15.86 ÷ 0.61 = 26℃이므로 기온은 26℃이다.</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-e6-example-4": {
      prompt: base("6-2s-u2-e6-example-4"),
      answer: "180cm",
      solution: "<p>수면 위로 나온 부분은 A에서 막대의 1 − 0.6 = 0.4, B에서 막대의 1 − 0.75 = 0.25이다.<br>차 = 0.4 − 0.25 = 0.15가 45cm이므로 막대의 길이 = 45 ÷ 0.15 = 300cm<br>A 지점의 깊이 = 300 × 0.6 = 180cm</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-41-original": {
      prompt: "<p>다음 나눗셈의 몫을 반올림하여 [ ]안의 지시대로 나타내어라.</p><p>(1) 3.7 ÷ 1.9　[소수 첫째 자리까지]</p><p>(2) 79.2 ÷ 8.7　[소수 둘째 자리까지]</p><p>(3) 47.68 ÷ 3.7　[소수 둘째 자리까지]</p><p>(4) 50.02 ÷ 1.77　[소수 첫째 자리까지]</p>",
      answer: "(1) 1.9, (2) 9.10, (3) 12.89, (4) 28.3",
      solution: "<p>(1) 3.7÷1.9 = 1.94… → 소수 첫째 자리까지 1.9, (2) 79.2÷8.7 = 9.103… → 소수 둘째 자리까지 9.10<br>(3) 47.68÷3.7 = 12.886… → 소수 둘째 자리까지 12.89, (4) 50.02÷1.77 = 28.25… → 소수 첫째 자리까지 28.3</p>",
      resultContract: "multi-part"
    },
    "6-2s-u2-practice-43-original": {
      prompt: "<p>다음 수 카드 3, 2, 0, 8, 6을 한 번씩 모두 사용하여 (소수 두 자리 수)÷(소수 한 자리 수)를 만들려고 한다. 몫이 가장 클 때와 가장 작을 때의 몫을 각각 반올림하여 소수 둘째 자리까지 나타낸 값의 차를 구하여라.</p>",
      answer: "43.12",
      solution: "<p>가장 클 때 = 8.63÷0.2 = 43.15<br>가장 작을 때 = 0.23÷8.6 = 0.026… → 0.03<br>차 = 43.15−0.03 = 43.12</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-56-original": {
      prompt: "<p>㉮☆㉯ = <span class=\"math-fraction\" role=\"img\" aria-label=\"㉮−㉯분의 ㉮÷㉯\"><span>㉮÷㉯</span><span>㉮−㉯</span></span>, ㉮★㉯ = <span class=\"math-fraction\" role=\"img\" aria-label=\"㉮+㉯분의 ㉮÷㉯\"><span>㉮÷㉯</span><span>㉮+㉯</span></span>와 같이 약속할 때, (6☆2)☆(2★8)의 값을 반올림하여 소수 둘째 자리까지 나타내어라.</p>",
      answer: "41.38",
      solution: "<p>6☆2 = (6÷2)÷(6−2) = 3÷4 = 0.75<br>2★8 = (2÷8)÷(2+8) = 0.25÷10 = 0.025<br>0.75☆0.025 = (0.75÷0.025)÷(0.75−0.025) = 30÷0.725<br>30÷0.725 = 41.379… → 41.38</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-66-original": {
      prompt: "<p>□ 안에 알맞은 수를 구하여라.</p><p>(1) □ ÷ 2.45 = 17 … 0.28</p><p>(2) 47.94 ÷ 2.44 = 19 … □</p><p>(3) 146.93 ÷ □ = 86.4 … 0.05</p>",
      answer: "(1) 41.93, (2) 1.58, (3) 1.7",
      solution: "<p>(1) □ = 2.45×17+0.28 = 41.65+0.28 = 41.93<br>(2) 나머지 = 47.94−2.44×19 = 47.94−46.36 = 1.58<br>(3) 나누는 수 = (146.93−0.05)÷86.4 = 146.88÷86.4 = 1.7</p>",
      resultContract: "multi-part"
    },
    "6-2s-u2-practice-71-original": {
      prompt: "<p>125.7mL의 식염수가 있다. 이것을 3.52mL씩 작은 병에 나누어 모두 담으려고 한다. 적어도 몇 개의 작은 병이 필요하겠는가? 또, 가장 적게 들어간 병에는 몇 mL가 들어가겠는가?</p>",
      answer: "36병, 2.5mL",
      solution: "<p>125.7÷3.52 = 35 … 2.5, (3.52×35 = 123.2, 125.7−123.2 = 2.5mL)<br>필요한 병 = 35+1 = 36병<br>가장 적게 든 병 = 2.5mL</p>",
      resultContract: "ordered-pair"
    },
    "6-2s-u2-practice-79-original": {
      prompt: "<p>어떤 소수를 7로 나누었더니 몫이 18.2이고 나머지는 소수 두 자리 수였다. 어떤 소수가 될 수 있는 수 중에서 가장 큰 수는 무엇인가?</p>",
      answer: "128.09",
      solution: "<p>나머지 < 7×0.1 = 0.7<br>가장 큰 나머지 = 0.69<br>어떤 수 = 7×18.2+0.69 = 127.4+0.69 = 128.09</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-80-original": {
      prompt: "<p>어떤 소수를 5.2로 나누어 몫을 소수 둘째 자리까지 구하면 0.83이고 몫을 소수 셋째 자리까지 구하면 0.835이다. 몫을 소수 둘째 자리까지 구할 때 나머지가 될 수 있는 수 중 가장 작은 수를 구하여라.</p>",
      answer: "0.026",
      solution: "<p>가장 작은 어떤 수 = 5.2×0.835 = 4.342<br>5.2×0.83 = 4.316<br>나머지 = 4.342−4.316 = 0.026</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-82-original": {
      prompt: "<p>토끼와 거북이가 경주를 하고 있다. 토끼는 1시간 30분 동안 4.95km를 가고, 거북이는 1시간 15분 동안 3.75km를 간다. 토끼와 거북이 중에서 한 시간 동안 가는 거리는 누가 몇 km 더 먼지 구하여라.</p>",
      answer: "토끼, 0.3km",
      solution: "<p>토끼 1시간 = 4.95÷1.5 = 3.3km<br>거북 1시간 = 3.75÷1.25 = 3km<br>차 = 3.3−3 = 0.3km → 토끼가 더 멀어요</p>",
      resultContract: "ordered-pair"
    },
    "6-2s-u2-practice-88-original": {
      prompt: "<p>싸다마트와 또와마트는 똑같은 포도 음료를 팔고 있다. 포도 음료가 싸다마트에서는 1.25L당 1550원이고, 또와마트에서는 0.96L당 1200원이다. 2L의 포도 음료를 산다면 어느 가게가 얼마나 더 저렴한지 구하여라.</p>",
      answer: "싸다마트, 20원",
      solution: "<p>싸다마트 1L = 1550÷1.25 = 1240원, 싸다마트 2L = 1240×2 = 2480원<br>또와마트 1L = 1200÷0.96 = 1250원, 또와마트 2L = 1250×2 = 2500원<br>차 = 2500−2480 = 20원 → 싸다마트가 더 싸요</p>",
      resultContract: "ordered-pair"
    },
    "6-2s-u2-practice-98-original": {
      prompt: "<p>성규네 밭의 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span>에는 무를 심고, 나머지의 25%에는 상추를 심었다. 또, 무와 상추를 심고 난 나머지의 0.75에는 호박을 심었다. 아무것도 심지 않은 밭의 넓이는 상추를 심은 밭의 넓이의 몇 배인가?</p>",
      answer: "0.75배",
      solution: "<p>무를 심고 남은 밭 = 1−1/5 = 4/5<br>상추 밭 = 4/5×25/100 = 1/5<br>남은 밭 = 4/5−1/5 = 3/5, 호박 밭 = 3/5×0.75 = 9/20, 심지 않은 밭 = 3/5−9/20 = 3/20<br>3/20÷1/5 = 3/4 = 0.75배</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-102-original": {
      prompt: "<p>어느 마을의 남학생 수는 전체 학생 수의 0.6보다 90명 적고, 여학생 수는 전체 학생 수의 0.3보다 270명 많다. 이 마을의 남학생은 몇 명인가?</p>",
      answer: "990명",
      solution: "<p>(□×0.6−90)+(□×0.3+270) = □<br>□×0.9+180 = □, □×0.1 = 180, 전체 학생 수 = 1800명<br>남학생 = 1800×0.6−90 = 990명</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-e3-example-1": {
      prompt: base("6-2s-u2-e3-example-1"),
      answer: "19179.5m",
      solution: "<p>2시간 12분 = 2.2시간, 42.195km = 42195m<br>1시간에 달린 거리 = 42195 ÷ 2.2 = 19179.54…m<br>반올림하여 소수 첫째 자리까지 나타내면 19179.5m이다.</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-e3-example-2": {
      prompt: base("6-2s-u2-e3-example-2"),
      answer: "7개",
      solution: "<p>몫을 반올림하여 소수 둘째 자리까지 5.17이면 몫은 5.165 이상 5.175 미만이다.<br>나누어지는 수는 7.4 × 5.165 = 38.221 이상, 7.4 × 5.175 = 38.295 미만이다.<br>38.2□5가 이 범위에 들려면 □ = 2, 3, 4, 5, 6, 7, 8이므로 모두 7개이다.</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-e4-example-1": {
      prompt: base("6-2s-u2-e4-example-1"),
      answer: "566 … 6, 56 … 4.5, 5 … 4.35",
      solution: "<p>3685 ÷ 6.5 = 566 … 6 (6.5 × 566 = 3679)<br>368.5 ÷ 6.5 = 56 … 4.5 (6.5 × 56 = 364)<br>36.85 ÷ 6.5 = 5 … 4.35 (6.5 × 5 = 32.5)</p>",
      resultContract: "multi-part"
    },
    "6-2s-u2-e4-example-3": {
      prompt: base("6-2s-u2-e4-example-3"),
      answer: "61.1",
      solution: "<p>나누는 수 3.6, 몫 16이므로 3.6 × 16 = 57.6이다.<br>나머지는 나누는 수 3.6보다 작은 소수 한 자리 수이므로 가장 큰 나머지는 3.5이다.<br>어떤 수 중 가장 큰 수 = 57.6 + 3.5 = 61.1</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-e6-example-3": {
      prompt: base("6-2s-u2-e6-example-3"),
      answer: "6cm",
      solution: "<p>처음 한 변을 □cm라 하면 새 직사각형은 (□+2.5) × (□+3.4)이다.<br>(□+2.5)×(□+3.4) − □×□ = □×5.9 + 8.5 = 43.9<br>□ × 5.9 = 35.4, □ = 6cm이다. (확인: 8.5 × 9.4 − 36 = 43.9)</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-29-original": {
      prompt: "<p>그림은 마름모의 각 변의 한가운데 점을 이어 직사각형을 그린 것이다. 색칠한 부분의 넓이가 18.72cm²일 때, □에 알맞은 수를 구하여라.</p><svg viewBox=\"0 0 330 205\" role=\"img\" aria-label=\"마름모와 바깥 직사각형, 안쪽 직사각형\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;max-width:330px;height:auto;display:block;margin:10px auto\"><path d=\"M148.0 22L202.0 59.5L94.0 59.5Z\" fill=\"#bdbdbd\" stroke=\"none\"/><path d=\"M256 97.0L202.0 134.5L202.0 59.5Z\" fill=\"#bdbdbd\" stroke=\"none\"/><path d=\"M148.0 172L94.0 134.5L202.0 134.5Z\" fill=\"#bdbdbd\" stroke=\"none\"/><path d=\"M40 97.0L94.0 59.5L94.0 134.5Z\" fill=\"#bdbdbd\" stroke=\"none\"/><rect x=\"40\" y=\"22\" width=\"216\" height=\"150\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"3 3\"/><path d=\"M148.0 22L256 97.0L148.0 172L40 97.0Z\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><rect x=\"94.0\" y=\"59.5\" width=\"108.0\" height=\"75.0\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><path d=\"M48 22L48 30L40 30\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\"/><path d=\"M248 22L248 30L256 30\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\"/><path d=\"M48 172L48 164L40 164\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\"/><path d=\"M248 172L248 164L256 164\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\"/><path d=\"M258 26Q280 97.0 258 168\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\"/><text x=\"284\" y=\"102.0\" fill=\"#111\" font-family=\"inherit\" font-size=\"13\" text-anchor=\"start\">7.2cm</text><path d=\"M44 175Q148.0 192 252 175\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\"/><rect x=\"140.0\" y=\"186\" width=\"16\" height=\"16\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.2\"/><text x=\"162.0\" y=\"199\" fill=\"#111\" font-family=\"inherit\" font-size=\"13\" text-anchor=\"start\">cm</text></svg>",
      answer: "10.4",
      solution: "<p>색칠한 부분 = 마름모의 1/2, 마름모의 넓이 = 18.72×2 = 37.44cm²<br>바깥 직사각형의 넓이 = 37.44×2 = 74.88cm²<br>가로 □ = 74.88÷7.2 = 10.4</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-34-original": {
      prompt: "<p>다음 그림과 같은 직사각형 모양의 바닥에 한 변이 0.25m인 이등변 삼각형 모양의 타일을 빈틈없이 붙이려고 한다. 타일은 모두 몇 장이 필요한가?</p><svg viewBox=\"0 0 360 175\" role=\"img\" aria-label=\"타일 모양과 직사각형 바닥\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;max-width:360px;height:auto;display:block;margin:10px auto\"><path d=\"M22 72L22 112L62 112Z\" fill=\"#bdbdbd\" stroke=\"#111\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><path d=\"M22 104L30 104L30 112\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\"/><text x=\"20\" y=\"132\" fill=\"#111\" font-family=\"inherit\" font-size=\"13\" text-anchor=\"start\">0.25 m</text><path d=\"M76 92L100 92M94 87L100 92L94 97\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.3\"/><rect x=\"150\" y=\"30\" width=\"190\" height=\"100\" fill=\"#bdbdbd\" stroke=\"#111\" stroke-width=\"1.6\"/><path d=\"M143 30Q138 80 143 130\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\"/><text x=\"104\" y=\"84\" fill=\"#111\" font-family=\"inherit\" font-size=\"13\" text-anchor=\"start\">3 m</text><path d=\"M152 138Q245 150 338 138\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\"/><text x=\"232\" y=\"160\" fill=\"#111\" font-family=\"inherit\" font-size=\"13\" text-anchor=\"start\">4 m</text></svg>",
      answer: "384장",
      solution: "<p>3m = 300cm, 4m = 400cm, 0.25m = 25cm<br>세로로 300÷25 = 12개, 가로로 400÷25 = 16개, 정사각형 = 12×16 = 192개<br>타일 = 192×2 = 384장</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-35-original": {
      prompt: "<p>지름이 15.4cm인 원을 2.5cm씩 겹치게 한 줄로 길게 그렸더니 전체 길이가 196cm가 되었다. 그린 원은 모두 몇 개인지 구하여라.</p><svg viewBox=\"0 0 400 160\" role=\"img\" aria-label=\"겹쳐 그린 원들\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;max-width:400px;height:auto;display:block;margin:10px auto\"><circle cx=\"60\" cy=\"58\" r=\"45\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/><circle cx=\"135.4\" cy=\"58\" r=\"45\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/><circle cx=\"335\" cy=\"58\" r=\"45\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/><text x=\"190\" y=\"62\" fill=\"#111\" font-family=\"inherit\" font-size=\"13\" text-anchor=\"start\">……</text><path d=\"M15 58L105 58\" stroke=\"#111\" stroke-width=\"1\" fill=\"none\"/><text x=\"22\" y=\"50\" fill=\"#111\" font-family=\"inherit\" font-size=\"12\" text-anchor=\"start\">15.4cm</text><path d=\"M90.4 112L105 112\" stroke=\"#111\" stroke-width=\"1\" fill=\"none\"/><text x=\"98\" y=\"106\" fill=\"#111\" font-family=\"inherit\" font-size=\"12\" text-anchor=\"start\">2.5cm</text><path d=\"M15 138L380 138M15 132L15 144M380 132L380 144\" stroke=\"#111\" stroke-width=\"1\" fill=\"none\"/><text x=\"197\" y=\"154\" fill=\"#111\" font-family=\"inherit\" font-size=\"13\" text-anchor=\"middle\">196 cm</text></svg>",
      answer: "15개",
      solution: "<p>전체 길이 = 15.4×□ − 2.5×(□−1) = 196<br>12.9×□ + 2.5 = 196, 12.9×□ = 193.5<br>원의 수 □ = 193.5÷12.9 = 15개</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-36-original": {
      prompt: "<p>오른쪽 그림과 같이 직사각형 안에 세로로 선을 6개 그어서 합동인 직사각형 7개로 나누었다. 가로로 선을 몇 개 더 그어서 합동인 작은 직사각형을 만들었더니 직사각형 한 개의 넓이가 89.25cm²가 되었다. 가로로 그은 선은 모두 몇 개인가?</p><svg viewBox=\"0 0 330 190\" role=\"img\" aria-label=\"세로선 6개로 7등분한 직사각형\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;max-width:330px;height:auto;display:block;margin:10px auto\"><rect x=\"40\" y=\"42\" width=\"196\" height=\"113\" fill=\"#bdbdbd\" stroke=\"#111\" stroke-width=\"1.6\"/><path d=\"M68.0 42L68.0 155\" stroke=\"#111\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M96.0 42L96.0 155\" stroke=\"#111\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M124.0 42L124.0 155\" stroke=\"#111\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M152.0 42L152.0 155\" stroke=\"#111\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M180.0 42L180.0 155\" stroke=\"#111\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M208.0 42L208.0 155\" stroke=\"#111\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M42 36Q138.0 24 234 36\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\"/><text x=\"138.0\" y=\"20\" fill=\"#111\" font-family=\"inherit\" font-size=\"13\" text-anchor=\"middle\">73.5cm</text><path d=\"M242 44Q254 98.5 242 153\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\"/><text x=\"258\" y=\"103.5\" fill=\"#111\" font-family=\"inherit\" font-size=\"13\" text-anchor=\"start\">42.5cm</text></svg>",
      answer: "4개",
      solution: "<p>가로 = 73.5÷7 = 10.5cm<br>세로 = 89.25÷10.5 = 8.5cm<br>42.5÷8.5 = 5칸<br>가로로 그은 선 = 5−1 = 4개</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-117-original": {
      prompt: "<p>다음 그림에서 변 ㄱㄹ의 길이는 변 ㅅㅇ의 길이의 1.7배이고, 전체 도형의 넓이가 34.11cm²일 때, 선분 ㅁㄷ의 길이는 몇 cm인가?</p><svg viewBox=\"0 0 400 340\" role=\"img\" aria-label=\"겹쳐진 두 직사각형\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;max-width:380px;height:auto;display:block;margin:10px auto\"><path d=\"M60.0 40.0L258.9 40.0L258.9 223.3L60.0 223.3Z\" fill=\"#bdbdbd\" stroke=\"#111\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M258.9 129.7L386.8 225.6L316.6 319.2L188.7 223.3Z\" fill=\"#bdbdbd\" stroke=\"#111\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M67.0 40.0L67.0 47.0L60.0 47.0\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\"/><path d=\"M251.9 40.0L251.9 47.0L258.9 47.0\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\"/><path d=\"M67.0 223.3L67.0 216.3L60.0 216.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\"/><path d=\"M258.9 129.7L258.9 223.3L188.7 223.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\"/><text x=\"48\" y=\"36\" fill=\"#111\" font-family=\"inherit\" font-size=\"12\" text-anchor=\"start\">ㄱ</text><text x=\"262.9\" y=\"36\" fill=\"#111\" font-family=\"inherit\" font-size=\"12\" text-anchor=\"start\">ㄹ</text><text x=\"46\" y=\"235.3\" fill=\"#111\" font-family=\"inherit\" font-size=\"12\" text-anchor=\"start\">ㄴ</text><text x=\"261.9\" y=\"236.3\" fill=\"#111\" font-family=\"inherit\" font-size=\"12\" text-anchor=\"start\">ㄷ</text><text x=\"262.9\" y=\"126.70000000000002\" fill=\"#111\" font-family=\"inherit\" font-size=\"12\" text-anchor=\"start\">ㅁ</text><text x=\"174.7\" y=\"237.3\" fill=\"#111\" font-family=\"inherit\" font-size=\"12\" text-anchor=\"start\">ㅂ</text><text x=\"391.81999999999994\" y=\"229.64\" fill=\"#111\" font-family=\"inherit\" font-size=\"12\" text-anchor=\"start\">ㅇ</text><text x=\"313.61999999999995\" y=\"333.24\" fill=\"#111\" font-family=\"inherit\" font-size=\"12\" text-anchor=\"start\">ㅅ</text><path d=\"M62 34Q159.45 24 256.9 34\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\"/><text x=\"159.45\" y=\"22\" fill=\"#111\" font-family=\"inherit\" font-size=\"12\" text-anchor=\"middle\">5.1 cm</text><path d=\"M54 42Q44 131.65 54 221.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\"/><text x=\"40\" y=\"135.65\" fill=\"#111\" font-family=\"inherit\" font-size=\"12\" text-anchor=\"end\">4.7 cm</text><path d=\"M263.9 127.7Q336.9 163.7 390.8 220.6\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\"/><text x=\"336.85999999999996\" y=\"163.67000000000002\" fill=\"#111\" font-family=\"inherit\" font-size=\"12\" text-anchor=\"start\">4.1 cm</text><path d=\"M223.8 226.3Q198.7 249.3 178.7 253.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\"/><text x=\"136.7\" y=\"265.3\" fill=\"#111\" font-family=\"inherit\" font-size=\"12\" text-anchor=\"start\">1.8 cm</text></svg>",
      answer: "2.4cm",
      solution: "<p>변 ㅅㅇ = 5.1÷1.7 = 3cm<br>큰 직사각형 = 5.1×4.7 = 23.97cm², 기울어진 직사각형 = 3×4.1 = 12.3cm²<br>전체 = 23.97+12.3−(1.8×□)÷2 = 34.11, (1.8×□)÷2 = 36.27−34.11 = 2.16<br>1.8×□ = 2.16×2 = 4.32, 선분 ㅁㄷ = 4.32÷1.8 = 2.4cm</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-44-original": {
      prompt: "<p>수 카드 <span style=\"display:inline-block;border:1px solid #111;padding:0 5px;margin-right:5px\">9</span><span style=\"display:inline-block;border:1px solid #111;padding:0 5px;margin-right:5px\">4</span><span style=\"display:inline-block;border:1px solid #111;padding:0 5px;margin-right:5px\">8</span><span style=\"display:inline-block;border:1px solid #111;padding:0 5px;margin-right:5px\">3</span><span style=\"display:inline-block;border:1px solid #111;padding:0 5px;margin-right:5px\">6</span><span style=\"display:inline-block;border:1px solid #111;padding:0 5px;margin-right:5px\">1</span>을 □ 안에 한 번씩만 써넣어 몫이 가장 크게 되는 나눗셈식을 만들었을 때, 몫을 반올림하여 소수 둘째 자리까지 나타내어라.</p><p>□.□□ ÷ □.□□</p>",
      answer: "7.36",
      solution: "<p>몫이 가장 크려면 나누어지는 수는 가장 크게, 나누는 수는 가장 작게<br>나누어지는 수 = 9.86, 나누는 수 = 1.34<br>9.86÷1.34 = 7.358…이므로 반올림하여 소수 둘째 자리까지 = 7.36</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-112-original": {
      prompt: "<p>욕조에 물이 들어있다. 물 전체의 0.25만큼은 꽃밭에 물을 주는 데 사용하고, 전체의 0.5만큼은 빨래하는 데 사용하였다. 이때 남은 물의 0.8만큼은 운동화를 빠는 데 사용하였고 남은 물을 모두 사용하여 손을 씻었다. 손을 씻는 데 사용한 물의 양이 0.908L라고 할 때, 처음에 욕조에 들어있던 물의 양은 몇 L인가?</p>",
      answer: "18.16L",
      solution: "<p>꽃밭과 빨래에 쓰고 남은 물 = 1−0.25−0.5 = 0.25 (전체의)<br>운동화를 빨고 남은 물 = 0.25×(1−0.8) = 0.05 (전체의)<br>손을 씻는 데 쓴 물 = 전체의 0.05 = 0.908L<br>처음 물의 양 = 0.908÷0.05 = 18.16L</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-28-original": {
      prompt: "<p>아래 그림의 마름모 넓이가 32.94cm²일 때, □ 안에 알맞은 수를 구하여라.</p><svg viewBox=\"0 0 340 220\" role=\"img\" aria-label=\"마름모\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;max-width:320px;height:auto;display:block;margin:10px auto\"><path d=\"M170 59L310 125L170 191L30 125Z\" fill=\"#bdbdbd\" stroke=\"#111\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M30 125L310 125\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\"/><path d=\"M170 59L170 191\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\"/><text x=\"100\" y=\"123\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"middle\">6.1 cm</text><path d=\"M172 59Q196 125 172 191\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\"/><rect x=\"240\" y=\"22\" width=\"36\" height=\"32\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.2\"/><text x=\"282\" y=\"44\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"start\">cm</text><path d=\"M262 54Q262 92 190 99\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\"/><path d=\"M184 99L193 94L193 104Z\" fill=\"#111\"/></svg>",
      answer: "5.4",
      solution: "<p>한 대각선 = 6.1×2 = 12.2cm<br>마름모의 넓이 = (한 대각선)×(다른 대각선)÷2 이므로 (12.2×□)÷2 = 32.94<br>12.2×□ = 32.94×2 = 65.88<br>□ = 65.88÷12.2 = 5.4</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-30-original": {
      prompt: "<p>오른쪽 그림과 같은 사다리꼴의 넓이가 10.656m²일 때, 선분 ㄱㄴ의 길이를 구하여라.</p><svg viewBox=\"0 0 420 260\" role=\"img\" aria-label=\"사다리꼴\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;max-width:340px;height:auto;display:block;margin:10px auto\"><path d=\"M100 50L222 50L301 210L100 210Z\" fill=\"#bdbdbd\" stroke=\"#111\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M222 50L301 50L301 210\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\" stroke-dasharray=\"3 3\"/><path d=\"M108 210L108 202L100 202\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\"/><path d=\"M293 50L293 58L301 58\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\"/><text x=\"162\" y=\"136\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"middle\">10.656 m²</text><text x=\"211\" y=\"44\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"end\">ㄱ</text><text x=\"306\" y=\"44\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"start\">ㄴ</text><path d=\"M226 42Q262 30 298 42\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\"/><path d=\"M102 44Q160 34 220 44\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\"/><text x=\"160\" y=\"28\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"middle\">2.52 m</text><path d=\"M94 52Q84 130 94 208\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\"/><text x=\"76\" y=\"134\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"end\">3.2 m</text><path d=\"M102 218Q200 230 299 218\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\"/><rect x=\"187\" y=\"226\" width=\"26\" height=\"22\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.2\"/></svg>",
      answer: "1.62m",
      solution: "<p>(윗변+아랫변)×높이÷2 = 넓이이므로 (2.52+□)×3.2÷2 = 10.656<br>(2.52+□)×1.6 = 10.656, 2.52+□ = 10.656÷1.6 = 6.66<br>아랫변 □ = 6.66−2.52 = 4.14m<br>선분 ㄱㄴ = 아랫변−윗변 = 4.14−2.52 = 1.62m</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-e2-mission-6": {
      prompt: "<p>시계가 6시 정각을 가리키고 있다. 앞으로 몇 분 후에 이 시계의 시침과 분침이 처음으로 26°를 이루겠는가?</p>",
      answer: "28분 후",
      solution: "<p>6시 정각에 두 바늘 사이의 각 = 180°<br>1분 동안 시침 0.5°, 분침 6° 움직이므로 1분마다 두 바늘 사이는 6−0.5 = 5.5° 좁아짐<br>줄어들어야 하는 각 = 180−26 = 154°<br>걸리는 시간 = 154÷5.5 = 28분 후</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-31-original": {
      prompt: "<p>다음 그림에서 각 ㄱㄴㄷ이 직각이다. 사다리꼴 ㄱㄴㄷㄹ의 넓이가 36.45cm²일 때, 색칠된 삼각형의 넓이는 몇 cm²인가?</p><svg viewBox=\"-30 0 490 275\" role=\"img\" aria-label=\"사다리꼴과 삼각형\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;max-width:400px;height:auto;display:block;margin:10px auto\"><path d=\"M40 40L300 40L340 229Z\" fill=\"#bdbdbd\" stroke=\"none\"/><path d=\"M40 40L300 40L424 229L40 229Z\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M40 40L340 229\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><path d=\"M300 40L340 229\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/><path d=\"M300 40L306 229\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/><path d=\"M48 229L48 221L40 221\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\" stroke-linejoin=\"round\"/><path d=\"M298 229L298 221L306 221\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\" stroke-linejoin=\"round\"/><text x=\"30\" y=\"34\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"end\">ㄱ</text><text x=\"306\" y=\"34\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"start\">ㄹ</text><text x=\"24\" y=\"245\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"end\">ㄴ</text><text x=\"430\" y=\"245\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"start\">ㄷ</text><path d=\"M44 33Q170 22 296 33\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\" stroke-linejoin=\"round\"/><rect x=\"159\" y=\"4\" width=\"22\" height=\"18\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.2\"/><path d=\"M34 44Q24 135 34 226\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\" stroke-linejoin=\"round\"/><text x=\"20\" y=\"140\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"end\">4.5 cm</text><path d=\"M44 238Q232 254 420 238\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\" stroke-linejoin=\"round\"/><text x=\"232\" y=\"267\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"middle\">9.8 cm</text></svg>",
      answer: "14.4cm²",
      solution: "<p>(□+9.8)×4.5÷2 = 36.45, (□+9.8)×4.5 = 72.9<br>□+9.8 = 72.9÷4.5 = 16.2, □ = 16.2−9.8 = 6.4cm<br>색칠된 삼각형 = 6.4×4.5÷2 = 14.4cm²</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-32-original": {
      prompt: "<p>다음 그림에서 삼각형 ㄱㄴㄷ의 넓이는 삼각형 ㄹㅁㄷ의 넓이의 1.35배이다. 삼각형 ㄱㄴㄷ의 넓이가 21.87cm²라면, 변 ㅁㄷ의 길이는 몇 cm인가?</p><svg viewBox=\"0 0 340 260\" role=\"img\" aria-label=\"직사각형과 삼각형\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;max-width:320px;height:auto;display:block;margin:10px auto\"><path d=\"M60 40L60 195L280 195Z\" fill=\"#bdbdbd\" stroke=\"none\"/><path d=\"M280 40L123 195L280 195Z\" fill=\"#bdbdbd\" stroke=\"none\"/><path d=\"M60 40L280 40\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\" stroke-dasharray=\"2 3\" stroke-linejoin=\"round\"/><path d=\"M60 40L60 195L280 195L280 40\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M60 40L280 195\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><path d=\"M280 40L123 195\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><path d=\"M60 48L68 48L68 40\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\" stroke-linejoin=\"round\"/><path d=\"M60 187L68 187L68 195\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\" stroke-linejoin=\"round\"/><path d=\"M272 40L272 48L280 48\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\" stroke-linejoin=\"round\"/><path d=\"M272 195L272 187L280 187\" fill=\"none\" stroke=\"#111\" stroke-width=\"1\" stroke-linejoin=\"round\"/><text x=\"52\" y=\"36\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"end\">ㄱ</text><text x=\"286\" y=\"36\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"start\">ㄹ</text><text x=\"52\" y=\"210\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"end\">ㄴ</text><text x=\"123\" y=\"210\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"middle\">ㅁ</text><text x=\"286\" y=\"210\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"start\">ㄷ</text><path d=\"M52 44Q42 118 52 192\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\" stroke-linejoin=\"round\"/><text x=\"38\" y=\"122\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"end\">5.4 cm</text><path d=\"M127 203Q205 216 278 203\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\" stroke-linejoin=\"round\"/><rect x=\"191\" y=\"214\" width=\"22\" height=\"18\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.2\"/></svg>",
      answer: "6cm",
      solution: "<p>삼각형 ㄹㅁㄷ = 21.87÷1.35 = 16.2cm²<br>ㅁㄷ×5.4÷2 = 16.2, ㅁㄷ×5.4 = 32.4<br>변 ㅁㄷ = 32.4÷5.4 = 6cm</p>",
      resultContract: "single-value"
    },
    "6-2s-u2-practice-33-original": {
      prompt: "<p>사다리꼴 ㄱㄴㄷㄹ의 넓이는 106.6cm²이다. 선분 ㄴㅁ과 선분 ㅁㄹ의 길이가 같을 때 삼각형 ㄱㅁㄷ의 넓이는 몇 cm²인지 구하여라.</p><svg viewBox=\"-10 0 330 310\" role=\"img\" aria-label=\"사다리꼴과 대각선\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;max-width:340px;height:auto;display:block;margin:10px auto\"><path d=\"M110 40L280 40L280 275L20 275Z\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M20 275L280 40\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M110 40L280 275\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M150 157.5L280 275\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M110 40L150 157.5\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><text x=\"102\" y=\"34\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"end\">ㄱ</text><text x=\"288\" y=\"34\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"start\">ㄹ</text><text x=\"12\" y=\"291\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"end\">ㄴ</text><text x=\"288\" y=\"291\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"start\">ㄷ</text><text x=\"138\" y=\"152\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"end\">ㅁ</text><path d=\"M114 33Q195 22 276 33\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\"/><text x=\"195\" y=\"18\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"middle\">8.2 cm</text><path d=\"M24 284Q150 298 276 284\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"2 3\"/><text x=\"150\" y=\"308\" font-family=\"inherit\" font-size=\"12\" fill=\"#111\" text-anchor=\"middle\">12.3 cm</text></svg>",
      answer: "10.66cm²",
      solution: "<p>사다리꼴의 높이 = 106.6×2÷(8.2+12.3) = 213.2÷20.5 = 10.4cm<br>삼각형 ㄱㄴㄷ = 12.3×10.4÷2 = 63.96cm², 삼각형 ㄱㄹㄷ = 8.2×10.4÷2 = 42.64cm²<br>ㅁ은 ㄴㄹ의 가운데 점이므로 삼각형 ㄱㅁㄷ = (63.96−42.64)÷2 = 10.66cm²</p>",
      resultContract: "single-value"
    }
  });
  /* 2026-12-16 5차: 확인학습 15·16번 칸 채우기 세로셈(인쇄된 수와 빈칸 □를 원본대로 구분). 빈칸 표기는 소넷 1차 파일의 box 관례와 같다. */
  (function () {
    const box = `<span style="display:inline-block;width:1.15em;height:1.25em;border:1.4px solid #222;vertical-align:middle">&nbsp;</span>`;
    const wideBox = `<span style="display:inline-block;width:3.1em;height:1.25em;border:1.4px solid #222;vertical-align:middle">&nbsp;</span>`;
    const rule = "border-top:1.5px solid #222;";
    // rows: 각 행은 {열번호: 내용} 객체. cols는 전체 열 수. ruleFrom: 위쪽에 가로선을 그을 열 범위.
    function table(label, cols, rows, firstDigit, narrow = []) {
      const body = rows.map(row => {
        const tds = [];
        for (let c = 0; c < cols; c += 1) {
          if (row.skip && row.skip.includes(c)) continue;
          const content = row.cells[c] ?? "";
          let style = narrow.includes(c) ? "padding:2px 1px;min-width:.5em;text-align:center;" : "padding:2px 6px;min-width:1.2em;text-align:center;";
          if (row.rule && c >= firstDigit && c <= (row.ruleTo ?? cols - 1)) style += rule;
          if (c === 3) style += "padding-left:1px;padding-right:2px;";
          const span = row.span && row.span[c] ? ` colspan="${row.span[c]}"` : "";
          tds.push(`<td${span} style="${style}">${content}</td>`);
        }
        return `<tr>${tds.join("")}</tr>`;
      }).join("");
      return `<table class="source62-long-division" role="img" aria-label="${label}" style="border-collapse:collapse;margin:10px auto;font-size:20px;text-align:center"><tbody>${body}</tbody></table>`;
    }
    // 15번: 나누는 수 □.□, 나누어지는 수 7.□4, 몫 □.8
    const t15 = table("세로셈 칸 채우기: 몫은 빈칸과 .8, 나누는 수는 빈칸 두 개를 소수점으로 나눈 수, 나누어지는 수는 7.(빈칸)4, 아래로 6 5, 빈칸 두 자리와 4, 1 0 4, 0", 9, [
      { cells: { 6: box, 7: ".", 8: "8" } },
      { cells: { 0: box, 1: ".", 2: box, 3: ")", 4: "7", 5: ".", 6: box, 8: "4" }, rule: true, parenCol: true },
      { cells: { 4: "6", 6: "5" } },
      { cells: { 4: wideBox, 8: "4" }, rule: true, span: { 4: 3 }, skip: [5, 6] },
      { cells: { 4: "1", 6: "0", 8: "4" } },
      { cells: { 8: "0" }, rule: true }
    ], 4, [1, 5, 7]);
    originals["6-2s-u2-practice-15-original"] = {
      prompt: `<p>□ 안에 알맞은 수를 써넣어라.</p>${t15}`,
      answer: "5, 1, 3, 5, 10",
      solution: "<p>7.54÷1.3의 세로셈이다. 나누는 수와 나누어지는 수의 소수점을 한 자리씩 옮기면 75.4÷13이다.<br>몫의 소수점 앞 수 = 65÷13 = 5, 나누는 수 = 1.3, 나누어지는 수의 □ = 5(75.4)<br>75−65 = 10, 10에 4를 내려 쓴 104÷13 = 8, 13×8 = 104이므로 몫은 5.8이다. 칸에 들어갈 수를 순서대로 쓰면 5, 1, 3, 5, 10이다.</p>",
      resultContract: "ordered-list"
    };
    // 16번: 원본의 나누는 수는 「가.나」로 인쇄되어 있고(학생이 4를 필기), 몫 □□□.□
    const t16 = table("세로셈 칸 채우기: 나누는 수 가.나, 나누어지는 수 325.69, 몫과 계산 과정의 일부가 빈칸", 11, [
      { cells: { 5: box, 6: box, 8: box, 9: ".", 10: box } },
      { cells: { 0: "가", 1: ".", 2: "나", 3: ")", 4: "3", 5: "2", 6: "5", 7: ".", 8: "6", 10: "9" }, rule: true, parenCol: true },
      { cells: { 4: box, 5: box } },
      { cells: { 5: box, 6: "5" }, rule: true },
      { cells: { 5: box, 6: box } },
      { cells: { 5: "1", 6: "3", 8: "6" }, rule: true },
      { cells: { 5: box, 6: box, 8: box } },
      { cells: { 6: "1", 8: "6", 10: "9" }, rule: true },
      { cells: { 6: box, 8: box, 10: box } },
      { cells: { 10: "1" }, rule: true }
    ], 4, [1, 7, 9]);
    originals["6-2s-u2-practice-16-original"] = {
      prompt: `<p>다음 나눗셈에서 몫을 구하여라.</p>${t16}`,
      answer: "135.7",
      solution: "<p>325.69÷2.4에서 나누는 수와 나누어지는 수의 소수점을 한 자리씩 옮기면 3256.9÷24이다.<br>32÷24 = 1(24), 85÷24 = 3(72), 136÷24 = 5(120), 169÷24 = 7(168)이므로 몫은 135.7이고 나머지는 옮긴 수에서 1, 원래 나눗셈에서는 0.01이다.</p>",
      resultContract: "single-value"
    };
  })();
  root.HSE_SILRYEOK_SONNET2_U2_ORIGINALS = originals;
})(typeof window !== "undefined" ? window : globalThis);
