// 2026-11-29: 6-1 실력 교재 검증 3문항(묶음 u13b). 키는 실력 원문 id(6-1s-…). pool[0]은 원문(황소수학 초등 실력 6-1), pool[1]·[2]는 같은 구조·다른 수.
// 형식: { key, resultContract, answerVisualRequired, pool: [{ prompt, answer, solution, answerVisual? } ×3] } — source-4-1-silryeok.js가 고정 3문항으로 낸다.
// 그림은 인라인 SVG. 생성·검산: scratchpad poolwork-u13b/build.py, verify.py.
(function (root) {
  "use strict";
  const POOLS = {
 "6-1s-u3-e2-example-2-4": {
  "key": "silryeok61U3E2Example24",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>그림과 같이 점 ㅇ이 점 ㄱ을 출발하여 직사각형의 둘레를 따라 화살표 방향으로 1분에 15cm씩 움직입니다. 사다리꼴 ㄱㄴㅇㄹ의 넓이가 처음으로 직사각형 넓이의 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>이 되는 때는 점 ㅇ이 점 ㄱ을 출발한 지 몇 분 몇 초일 때인가요?</p><svg viewBox=\"0.0 0.0 340.0 157.0\" style=\"width:100%;max-width:390px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"직사각형 ㄱㄴㄷㄹ, 가로 217.8cm, 세로 105.6cm, 변 ㄱㄴ 위의 점 ㅇ과 점 ㄹ을 이은 선분\"><rect x=\"40\" y=\"18\" width=\"220\" height=\"107\" style=\"fill:#cfcfcf;stroke:#222;stroke-width:1.5px\"/><line x1=\"40\" y1=\"84.3\" x2=\"260\" y2=\"18\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><circle cx=\"40\" cy=\"84.3\" r=\"2.6\" style=\"fill:#222\"/><line x1=\"31\" y1=\"21\" x2=\"31\" y2=\"70.3\" style=\"fill:none;stroke:#222;stroke-width:1.2px\"/><polygon points=\"31.0,75.3 28.3,69.3 33.7,69.3\" style=\"fill:#222\"/><text x=\"30.0\" y=\"10.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">ㄱ</text><text x=\"30.0\" y=\"133.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">ㄴ</text><text x=\"268.0\" y=\"133.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">ㄷ</text><text x=\"268.0\" y=\"10.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">ㄹ</text><text x=\"20.0\" y=\"84.3\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">ㅇ</text><path d=\"M40 128 Q150.0 151 260 128\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><text x=\"150.0\" y=\"140.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222;paint-order:stroke;stroke:#fff;stroke-width:5px\">217.8cm</text><path d=\"M263 18 Q286 71.5 263 125\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><text x=\"278.0\" y=\"71.5\" text-anchor=\"start\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222;paint-order:stroke;stroke:#fff;stroke-width:5px\">105.6cm</text></svg>",
    "answer": "14분 18초",
    "solution": "<ol><li>점 ㅇ이 변 ㄱㄴ 위에 있을 때는 사다리꼴이 생기지 않습니다. 점 ㅇ이 변 ㄴㄷ 위에 있을 때 사다리꼴 ㄱㄴㅇㄹ이 생기고, 점 ㅇ이 점 ㄷ 쪽으로 갈수록 넓이가 커지므로 이때 처음으로 조건을 만족합니다.</li><li>직사각형의 넓이는 217.8×105.6=22999.68(cm²)이고, 그 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>은 17249.76cm²입니다.</li><li>사다리꼴 ㄱㄴㅇㄹ의 넓이는 (217.8+선분 ㄴㅇ)×105.6÷2이므로 217.8+선분 ㄴㅇ=17249.76×2÷105.6=326.7, 선분 ㄴㅇ=108.9cm입니다.</li><li>점 ㅇ이 움직인 거리는 105.6+108.9=214.5(cm)이므로 걸린 시간은 214.5÷15=14.3(분)입니다.</li><li>14.3분은 14분 18초이므로 답은 14분 18초입니다.</li></ol>"
   },
   {
    "prompt": "<p>그림과 같이 점 ㅇ이 점 ㄱ을 출발하여 직사각형의 둘레를 따라 화살표 방향으로 1분에 12cm씩 움직입니다. 사다리꼴 ㄱㄴㅇㄹ의 넓이가 처음으로 직사각형 넓이의 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>이 되는 때는 점 ㅇ이 점 ㄱ을 출발한 지 몇 분 몇 초일 때인가요?</p><svg viewBox=\"0.0 0.0 326.0 158.0\" style=\"width:100%;max-width:374px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"직사각형 ㄱㄴㄷㄹ, 가로 183.6cm, 세로 96.6cm, 변 ㄱㄴ 위의 점 ㅇ과 점 ㄹ을 이은 선분\"><rect x=\"40\" y=\"18\" width=\"206\" height=\"108\" style=\"fill:#cfcfcf;stroke:#222;stroke-width:1.5px\"/><line x1=\"40\" y1=\"85.0\" x2=\"246\" y2=\"18\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><circle cx=\"40\" cy=\"85.0\" r=\"2.6\" style=\"fill:#222\"/><line x1=\"31\" y1=\"21\" x2=\"31\" y2=\"71.0\" style=\"fill:none;stroke:#222;stroke-width:1.2px\"/><polygon points=\"31.0,76.0 28.3,70.0 33.7,70.0\" style=\"fill:#222\"/><text x=\"30.0\" y=\"10.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">ㄱ</text><text x=\"30.0\" y=\"134.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">ㄴ</text><text x=\"254.0\" y=\"134.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">ㄷ</text><text x=\"254.0\" y=\"10.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">ㄹ</text><text x=\"20.0\" y=\"85.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">ㅇ</text><path d=\"M40 129 Q143.0 152 246 129\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><text x=\"143.0\" y=\"141.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222;paint-order:stroke;stroke:#fff;stroke-width:5px\">183.6cm</text><path d=\"M249 18 Q272 72.0 249 126\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><text x=\"264.0\" y=\"72.0\" text-anchor=\"start\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222;paint-order:stroke;stroke:#fff;stroke-width:5px\">96.6cm</text></svg>",
    "answer": "15분 42초",
    "solution": "<ol><li>점 ㅇ이 변 ㄱㄴ 위에 있을 때는 사다리꼴이 생기지 않습니다. 점 ㅇ이 변 ㄴㄷ 위에 있을 때 사다리꼴 ㄱㄴㅇㄹ이 생기고, 점 ㅇ이 점 ㄷ 쪽으로 갈수록 넓이가 커지므로 이때 처음으로 조건을 만족합니다.</li><li>직사각형의 넓이는 183.6×96.6=17735.76(cm²)이고, 그 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>은 13301.82cm²입니다.</li><li>사다리꼴 ㄱㄴㅇㄹ의 넓이는 (183.6+선분 ㄴㅇ)×96.6÷2이므로 183.6+선분 ㄴㅇ=13301.82×2÷96.6=275.4, 선분 ㄴㅇ=91.8cm입니다.</li><li>점 ㅇ이 움직인 거리는 96.6+91.8=188.4(cm)이므로 걸린 시간은 188.4÷12=15.7(분)입니다.</li><li>15.7분은 15분 42초이므로 답은 15분 42초입니다.</li></ol>"
   },
   {
    "prompt": "<p>그림과 같이 점 ㅇ이 점 ㄱ을 출발하여 직사각형의 둘레를 따라 화살표 방향으로 1분에 14cm씩 움직입니다. 사다리꼴 ㄱㄴㅇㄹ의 넓이가 처음으로 직사각형 넓이의 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span>이 되는 때는 점 ㅇ이 점 ㄱ을 출발한 지 몇 분 몇 초일 때인가요?</p><svg viewBox=\"0.0 0.0 342.0 158.0\" style=\"width:100%;max-width:393px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"직사각형 ㄱㄴㄷㄹ, 가로 230.4cm, 세로 112.5cm, 변 ㄱㄴ 위의 점 ㅇ과 점 ㄹ을 이은 선분\"><rect x=\"40\" y=\"18\" width=\"222\" height=\"108\" style=\"fill:#cfcfcf;stroke:#222;stroke-width:1.5px\"/><line x1=\"40\" y1=\"85.0\" x2=\"262\" y2=\"18\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><circle cx=\"40\" cy=\"85.0\" r=\"2.6\" style=\"fill:#222\"/><line x1=\"31\" y1=\"21\" x2=\"31\" y2=\"71.0\" style=\"fill:none;stroke:#222;stroke-width:1.2px\"/><polygon points=\"31.0,76.0 28.3,70.0 33.7,70.0\" style=\"fill:#222\"/><text x=\"30.0\" y=\"10.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">ㄱ</text><text x=\"30.0\" y=\"134.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">ㄴ</text><text x=\"270.0\" y=\"134.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">ㄷ</text><text x=\"270.0\" y=\"10.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">ㄹ</text><text x=\"20.0\" y=\"85.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">ㅇ</text><path d=\"M40 129 Q151.0 152 262 129\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><text x=\"151.0\" y=\"141.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222;paint-order:stroke;stroke:#fff;stroke-width:5px\">230.4cm</text><path d=\"M265 18 Q288 72.0 265 126\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><text x=\"280.0\" y=\"72.0\" text-anchor=\"start\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222;paint-order:stroke;stroke:#fff;stroke-width:5px\">112.5cm</text></svg>",
    "answer": "12분 9초",
    "solution": "<ol><li>점 ㅇ이 변 ㄱㄴ 위에 있을 때는 사다리꼴이 생기지 않습니다. 점 ㅇ이 변 ㄴㄷ 위에 있을 때 사다리꼴 ㄱㄴㅇㄹ이 생기고, 점 ㅇ이 점 ㄷ 쪽으로 갈수록 넓이가 커지므로 이때 처음으로 조건을 만족합니다.</li><li>직사각형의 넓이는 230.4×112.5=25920(cm²)이고, 그 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span>은 16200cm²입니다.</li><li>사다리꼴 ㄱㄴㅇㄹ의 넓이는 (230.4+선분 ㄴㅇ)×112.5÷2이므로 230.4+선분 ㄴㅇ=16200×2÷112.5=288, 선분 ㄴㅇ=57.6cm입니다.</li><li>점 ㅇ이 움직인 거리는 112.5+57.6=170.1(cm)이므로 걸린 시간은 170.1÷14=12.15(분)입니다.</li><li>12.15분은 12분 9초이므로 답은 12분 9초입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e2-mission-1": {
  "key": "silryeok61U3E2Mission1",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>들이가 1.7532L인 병에 가득 채워진 포도 주스를 들이가 150mL인 작은 병에 옮겨 담으려면 작은 병은 적어도 몇 개가 필요한가요?</p>",
    "answer": "12개",
    "solution": "<ol><li>1.7532L=1753.2mL입니다.</li><li>1753.2÷150=11.688이므로 작은 병 11개에 가득 담고도 포도 주스가 남습니다.</li><li>남은 포도 주스도 담아야 하므로 작은 병은 적어도 12개가 필요합니다.</li></ol>"
   },
   {
    "prompt": "<p>들이가 2.4135L인 병에 가득 채워진 사과 주스를 들이가 180mL인 작은 병에 옮겨 담으려면 작은 병은 적어도 몇 개가 필요한가요?</p>",
    "answer": "14개",
    "solution": "<ol><li>2.4135L=2413.5mL입니다.</li><li>2413.5÷180=13.40833333333333333333333333이므로 작은 병 13개에 가득 담고도 사과 주스가 남습니다.</li><li>남은 사과 주스도 담아야 하므로 작은 병은 적어도 14개가 필요합니다.</li></ol>"
   },
   {
    "prompt": "<p>들이가 1.3896L인 병에 가득 채워진 우유를 들이가 125mL인 작은 병에 옮겨 담으려면 작은 병은 적어도 몇 개가 필요한가요?</p>",
    "answer": "12개",
    "solution": "<ol><li>1.3896L=1389.6mL입니다.</li><li>1389.6÷125=11.1168이므로 작은 병 11개에 가득 담고도 우유가 남습니다.</li><li>남은 우유도 담아야 하므로 작은 병은 적어도 12개가 필요합니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e2-mission-2": {
  "key": "silryeok61U3E2Mission2",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 도형은 크기가 같은 정사각형 8개를 겹쳐 놓은 것입니다. 도형의 둘레가 141.6cm일 때, 도형의 넓이는 몇 cm²인가요? (단, 정사각형 2개가 겹쳐진 부분의 넓이는 모두 같습니다.)</p><svg viewBox=\"0.0 0.0 216.0 148.0\" style=\"width:100%;max-width:230px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"크기가 같은 정사각형 8개를 비스듬히 겹쳐 놓은 도형, 그중 2개는 점선\"><polygon points=\"40.0,40.0 74.0,74.0 108.0,40.0 74.0,6.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linejoin:miter\"/><polygon points=\"108.0,40.0 142.0,74.0 176.0,40.0 142.0,6.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linejoin:miter\"/><polygon points=\"6.0,74.0 40.0,108.0 74.0,74.0 40.0,40.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linejoin:miter\"/><polygon points=\"142.0,74.0 176.0,108.0 210.0,74.0 176.0,40.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linejoin:miter\"/><polygon points=\"74.0,74.0 108.0,108.0 142.0,74.0 108.0,40.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linejoin:miter\"/><line x1=\"40.0\" y1=\"74.0\" x2=\"48.5\" y2=\"82.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"48.5\" y1=\"82.5\" x2=\"57.0\" y2=\"91.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"57.0\" y1=\"91.0\" x2=\"65.5\" y2=\"99.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"65.5\" y1=\"99.5\" x2=\"74.0\" y2=\"108.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"74.0\" y1=\"108.0\" x2=\"82.5\" y2=\"99.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"82.5\" y1=\"99.5\" x2=\"91.0\" y2=\"91.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"91.0\" y1=\"91.0\" x2=\"99.5\" y2=\"82.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"99.5\" y1=\"82.5\" x2=\"108.0\" y2=\"74.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"108.0\" y1=\"74.0\" x2=\"99.5\" y2=\"65.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"99.5\" y1=\"65.5\" x2=\"91.0\" y2=\"57.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"91.0\" y1=\"57.0\" x2=\"82.5\" y2=\"48.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"82.5\" y1=\"48.5\" x2=\"74.0\" y2=\"40.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"74.0\" y1=\"40.0\" x2=\"65.5\" y2=\"48.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"65.5\" y1=\"48.5\" x2=\"57.0\" y2=\"57.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"57.0\" y1=\"57.0\" x2=\"48.5\" y2=\"65.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"48.5\" y1=\"65.5\" x2=\"40.0\" y2=\"74.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"108.0\" y1=\"74.0\" x2=\"116.5\" y2=\"82.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"116.5\" y1=\"82.5\" x2=\"125.0\" y2=\"91.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"125.0\" y1=\"91.0\" x2=\"133.5\" y2=\"99.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"133.5\" y1=\"99.5\" x2=\"142.0\" y2=\"108.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"142.0\" y1=\"108.0\" x2=\"150.5\" y2=\"99.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"150.5\" y1=\"99.5\" x2=\"159.0\" y2=\"91.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"159.0\" y1=\"91.0\" x2=\"167.5\" y2=\"82.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"167.5\" y1=\"82.5\" x2=\"176.0\" y2=\"74.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"176.0\" y1=\"74.0\" x2=\"167.5\" y2=\"65.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"167.5\" y1=\"65.5\" x2=\"159.0\" y2=\"57.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"159.0\" y1=\"57.0\" x2=\"150.5\" y2=\"48.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"150.5\" y1=\"48.5\" x2=\"142.0\" y2=\"40.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"142.0\" y1=\"40.0\" x2=\"133.5\" y2=\"48.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"133.5\" y1=\"48.5\" x2=\"125.0\" y2=\"57.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"125.0\" y1=\"57.0\" x2=\"116.5\" y2=\"65.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"116.5\" y1=\"65.5\" x2=\"108.0\" y2=\"74.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"74.0\" y1=\"108.0\" x2=\"82.5\" y2=\"116.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"82.5\" y1=\"116.5\" x2=\"91.0\" y2=\"125.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"91.0\" y1=\"125.0\" x2=\"99.5\" y2=\"133.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"99.5\" y1=\"133.5\" x2=\"108.0\" y2=\"142.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"108.0\" y1=\"142.0\" x2=\"116.5\" y2=\"133.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"116.5\" y1=\"133.5\" x2=\"125.0\" y2=\"125.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"125.0\" y1=\"125.0\" x2=\"133.5\" y2=\"116.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"133.5\" y1=\"116.5\" x2=\"142.0\" y2=\"108.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"142.0\" y1=\"108.0\" x2=\"133.5\" y2=\"99.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"133.5\" y1=\"99.5\" x2=\"125.0\" y2=\"91.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"125.0\" y1=\"91.0\" x2=\"116.5\" y2=\"82.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"116.5\" y1=\"82.5\" x2=\"108.0\" y2=\"74.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"108.0\" y1=\"74.0\" x2=\"99.5\" y2=\"82.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"99.5\" y1=\"82.5\" x2=\"91.0\" y2=\"91.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"91.0\" y1=\"91.0\" x2=\"82.5\" y2=\"99.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"82.5\" y1=\"99.5\" x2=\"74.0\" y2=\"108.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/></svg>",
    "answer": "870.25cm²",
    "solution": "<ol><li>정사각형 2개가 겹쳐진 부분은 한 변이 정사각형 한 변의 절반인 작은 정사각형입니다. 따라서 정사각형 1개는 이 작은 정사각형 4개로 나눌 수 있습니다.</li><li>도형 전체를 작은 정사각형으로 나누어 세면 작은 정사각형 25개로 이루어져 있고, 도형의 둘레는 작은 정사각형의 변 24개의 길이와 같습니다.</li><li>작은 정사각형의 한 변은 141.6÷24=5.9(cm)입니다.</li><li>도형의 넓이는 5.9×5.9×25=870.25(cm²)입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 도형은 크기가 같은 정사각형 8개를 겹쳐 놓은 것입니다. 도형의 둘레가 103.2cm일 때, 도형의 넓이는 몇 cm²인가요? (단, 정사각형 2개가 겹쳐진 부분의 넓이는 모두 같습니다.)</p><svg viewBox=\"0.0 0.0 216.0 148.0\" style=\"width:100%;max-width:230px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"크기가 같은 정사각형 8개를 비스듬히 겹쳐 놓은 도형, 그중 2개는 점선\"><polygon points=\"40.0,40.0 74.0,74.0 108.0,40.0 74.0,6.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linejoin:miter\"/><polygon points=\"108.0,40.0 142.0,74.0 176.0,40.0 142.0,6.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linejoin:miter\"/><polygon points=\"6.0,74.0 40.0,108.0 74.0,74.0 40.0,40.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linejoin:miter\"/><polygon points=\"142.0,74.0 176.0,108.0 210.0,74.0 176.0,40.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linejoin:miter\"/><polygon points=\"74.0,74.0 108.0,108.0 142.0,74.0 108.0,40.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linejoin:miter\"/><line x1=\"40.0\" y1=\"74.0\" x2=\"48.5\" y2=\"82.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"48.5\" y1=\"82.5\" x2=\"57.0\" y2=\"91.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"57.0\" y1=\"91.0\" x2=\"65.5\" y2=\"99.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"65.5\" y1=\"99.5\" x2=\"74.0\" y2=\"108.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"74.0\" y1=\"108.0\" x2=\"82.5\" y2=\"99.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"82.5\" y1=\"99.5\" x2=\"91.0\" y2=\"91.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"91.0\" y1=\"91.0\" x2=\"99.5\" y2=\"82.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"99.5\" y1=\"82.5\" x2=\"108.0\" y2=\"74.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"108.0\" y1=\"74.0\" x2=\"99.5\" y2=\"65.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"99.5\" y1=\"65.5\" x2=\"91.0\" y2=\"57.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"91.0\" y1=\"57.0\" x2=\"82.5\" y2=\"48.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"82.5\" y1=\"48.5\" x2=\"74.0\" y2=\"40.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"74.0\" y1=\"40.0\" x2=\"65.5\" y2=\"48.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"65.5\" y1=\"48.5\" x2=\"57.0\" y2=\"57.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"57.0\" y1=\"57.0\" x2=\"48.5\" y2=\"65.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"48.5\" y1=\"65.5\" x2=\"40.0\" y2=\"74.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"108.0\" y1=\"74.0\" x2=\"116.5\" y2=\"82.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"116.5\" y1=\"82.5\" x2=\"125.0\" y2=\"91.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"125.0\" y1=\"91.0\" x2=\"133.5\" y2=\"99.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"133.5\" y1=\"99.5\" x2=\"142.0\" y2=\"108.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"142.0\" y1=\"108.0\" x2=\"150.5\" y2=\"99.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"150.5\" y1=\"99.5\" x2=\"159.0\" y2=\"91.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"159.0\" y1=\"91.0\" x2=\"167.5\" y2=\"82.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"167.5\" y1=\"82.5\" x2=\"176.0\" y2=\"74.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"176.0\" y1=\"74.0\" x2=\"167.5\" y2=\"65.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"167.5\" y1=\"65.5\" x2=\"159.0\" y2=\"57.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"159.0\" y1=\"57.0\" x2=\"150.5\" y2=\"48.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"150.5\" y1=\"48.5\" x2=\"142.0\" y2=\"40.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"142.0\" y1=\"40.0\" x2=\"133.5\" y2=\"48.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"133.5\" y1=\"48.5\" x2=\"125.0\" y2=\"57.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"125.0\" y1=\"57.0\" x2=\"116.5\" y2=\"65.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"116.5\" y1=\"65.5\" x2=\"108.0\" y2=\"74.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"74.0\" y1=\"108.0\" x2=\"82.5\" y2=\"116.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"82.5\" y1=\"116.5\" x2=\"91.0\" y2=\"125.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"91.0\" y1=\"125.0\" x2=\"99.5\" y2=\"133.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"99.5\" y1=\"133.5\" x2=\"108.0\" y2=\"142.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"108.0\" y1=\"142.0\" x2=\"116.5\" y2=\"133.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"116.5\" y1=\"133.5\" x2=\"125.0\" y2=\"125.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"125.0\" y1=\"125.0\" x2=\"133.5\" y2=\"116.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"133.5\" y1=\"116.5\" x2=\"142.0\" y2=\"108.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"142.0\" y1=\"108.0\" x2=\"133.5\" y2=\"99.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"133.5\" y1=\"99.5\" x2=\"125.0\" y2=\"91.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"125.0\" y1=\"91.0\" x2=\"116.5\" y2=\"82.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"116.5\" y1=\"82.5\" x2=\"108.0\" y2=\"74.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"108.0\" y1=\"74.0\" x2=\"99.5\" y2=\"82.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"99.5\" y1=\"82.5\" x2=\"91.0\" y2=\"91.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"91.0\" y1=\"91.0\" x2=\"82.5\" y2=\"99.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"82.5\" y1=\"99.5\" x2=\"74.0\" y2=\"108.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/></svg>",
    "answer": "462.25cm²",
    "solution": "<ol><li>정사각형 2개가 겹쳐진 부분은 한 변이 정사각형 한 변의 절반인 작은 정사각형입니다. 따라서 정사각형 1개는 이 작은 정사각형 4개로 나눌 수 있습니다.</li><li>도형 전체를 작은 정사각형으로 나누어 세면 작은 정사각형 25개로 이루어져 있고, 도형의 둘레는 작은 정사각형의 변 24개의 길이와 같습니다.</li><li>작은 정사각형의 한 변은 103.2÷24=4.3(cm)입니다.</li><li>도형의 넓이는 4.3×4.3×25=462.25(cm²)입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 도형은 크기가 같은 정사각형 8개를 겹쳐 놓은 것입니다. 도형의 둘레가 153.6cm일 때, 도형의 넓이는 몇 cm²인가요? (단, 정사각형 2개가 겹쳐진 부분의 넓이는 모두 같습니다.)</p><svg viewBox=\"0.0 0.0 216.0 148.0\" style=\"width:100%;max-width:230px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"크기가 같은 정사각형 8개를 비스듬히 겹쳐 놓은 도형, 그중 2개는 점선\"><polygon points=\"40.0,40.0 74.0,74.0 108.0,40.0 74.0,6.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linejoin:miter\"/><polygon points=\"108.0,40.0 142.0,74.0 176.0,40.0 142.0,6.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linejoin:miter\"/><polygon points=\"6.0,74.0 40.0,108.0 74.0,74.0 40.0,40.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linejoin:miter\"/><polygon points=\"142.0,74.0 176.0,108.0 210.0,74.0 176.0,40.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linejoin:miter\"/><polygon points=\"74.0,74.0 108.0,108.0 142.0,74.0 108.0,40.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linejoin:miter\"/><line x1=\"40.0\" y1=\"74.0\" x2=\"48.5\" y2=\"82.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"48.5\" y1=\"82.5\" x2=\"57.0\" y2=\"91.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"57.0\" y1=\"91.0\" x2=\"65.5\" y2=\"99.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"65.5\" y1=\"99.5\" x2=\"74.0\" y2=\"108.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"74.0\" y1=\"108.0\" x2=\"82.5\" y2=\"99.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"82.5\" y1=\"99.5\" x2=\"91.0\" y2=\"91.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"91.0\" y1=\"91.0\" x2=\"99.5\" y2=\"82.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"99.5\" y1=\"82.5\" x2=\"108.0\" y2=\"74.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"108.0\" y1=\"74.0\" x2=\"99.5\" y2=\"65.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"99.5\" y1=\"65.5\" x2=\"91.0\" y2=\"57.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"91.0\" y1=\"57.0\" x2=\"82.5\" y2=\"48.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"82.5\" y1=\"48.5\" x2=\"74.0\" y2=\"40.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"74.0\" y1=\"40.0\" x2=\"65.5\" y2=\"48.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"65.5\" y1=\"48.5\" x2=\"57.0\" y2=\"57.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"57.0\" y1=\"57.0\" x2=\"48.5\" y2=\"65.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"48.5\" y1=\"65.5\" x2=\"40.0\" y2=\"74.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"108.0\" y1=\"74.0\" x2=\"116.5\" y2=\"82.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"116.5\" y1=\"82.5\" x2=\"125.0\" y2=\"91.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"125.0\" y1=\"91.0\" x2=\"133.5\" y2=\"99.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"133.5\" y1=\"99.5\" x2=\"142.0\" y2=\"108.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"142.0\" y1=\"108.0\" x2=\"150.5\" y2=\"99.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"150.5\" y1=\"99.5\" x2=\"159.0\" y2=\"91.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"159.0\" y1=\"91.0\" x2=\"167.5\" y2=\"82.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"167.5\" y1=\"82.5\" x2=\"176.0\" y2=\"74.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"176.0\" y1=\"74.0\" x2=\"167.5\" y2=\"65.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"167.5\" y1=\"65.5\" x2=\"159.0\" y2=\"57.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"159.0\" y1=\"57.0\" x2=\"150.5\" y2=\"48.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"150.5\" y1=\"48.5\" x2=\"142.0\" y2=\"40.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"142.0\" y1=\"40.0\" x2=\"133.5\" y2=\"48.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"133.5\" y1=\"48.5\" x2=\"125.0\" y2=\"57.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"125.0\" y1=\"57.0\" x2=\"116.5\" y2=\"65.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"116.5\" y1=\"65.5\" x2=\"108.0\" y2=\"74.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"74.0\" y1=\"108.0\" x2=\"82.5\" y2=\"116.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"82.5\" y1=\"116.5\" x2=\"91.0\" y2=\"125.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"91.0\" y1=\"125.0\" x2=\"99.5\" y2=\"133.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"99.5\" y1=\"133.5\" x2=\"108.0\" y2=\"142.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"108.0\" y1=\"142.0\" x2=\"116.5\" y2=\"133.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"116.5\" y1=\"133.5\" x2=\"125.0\" y2=\"125.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"125.0\" y1=\"125.0\" x2=\"133.5\" y2=\"116.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"133.5\" y1=\"116.5\" x2=\"142.0\" y2=\"108.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"142.0\" y1=\"108.0\" x2=\"133.5\" y2=\"99.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"133.5\" y1=\"99.5\" x2=\"125.0\" y2=\"91.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"125.0\" y1=\"91.0\" x2=\"116.5\" y2=\"82.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"116.5\" y1=\"82.5\" x2=\"108.0\" y2=\"74.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"108.0\" y1=\"74.0\" x2=\"99.5\" y2=\"82.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"99.5\" y1=\"82.5\" x2=\"91.0\" y2=\"91.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"91.0\" y1=\"91.0\" x2=\"82.5\" y2=\"99.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"82.5\" y1=\"99.5\" x2=\"74.0\" y2=\"108.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/></svg>",
    "answer": "1024cm²",
    "solution": "<ol><li>정사각형 2개가 겹쳐진 부분은 한 변이 정사각형 한 변의 절반인 작은 정사각형입니다. 따라서 정사각형 1개는 이 작은 정사각형 4개로 나눌 수 있습니다.</li><li>도형 전체를 작은 정사각형으로 나누어 세면 작은 정사각형 25개로 이루어져 있고, 도형의 둘레는 작은 정사각형의 변 24개의 길이와 같습니다.</li><li>작은 정사각형의 한 변은 153.6÷24=6.4(cm)입니다.</li><li>도형의 넓이는 6.4×6.4×25=1024(cm²)입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e2-mission-4": {
  "key": "silryeok61U3E2Mission4",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>휘발유 4L로 88km를 달릴 수 있는 자동차가 있습니다. 휘발유 1L의 값이 1600원일 때 이 자동차로 331.1km를 달리는 데 필요한 휘발유의 값은 얼마인지 구하세요.</p>",
    "answer": "24080원",
    "solution": "<ol><li>휘발유 1L로 88÷4=22(km)를 달릴 수 있습니다.</li><li>331.1km를 달리는 데 필요한 휘발유는 331.1÷22=15.05(L)입니다.</li><li>휘발유의 값은 15.05×1600=24080(원)입니다.</li></ol>"
   },
   {
    "prompt": "<p>휘발유 3L로 54km를 달릴 수 있는 자동차가 있습니다. 휘발유 1L의 값이 1800원일 때 이 자동차로 311.4km를 달리는 데 필요한 휘발유의 값은 얼마인지 구하세요.</p>",
    "answer": "31140원",
    "solution": "<ol><li>휘발유 1L로 54÷3=18(km)를 달릴 수 있습니다.</li><li>311.4km를 달리는 데 필요한 휘발유는 311.4÷18=17.3(L)입니다.</li><li>휘발유의 값은 17.3×1800=31140(원)입니다.</li></ol>"
   },
   {
    "prompt": "<p>휘발유 6L로 93km를 달릴 수 있는 자동차가 있습니다. 휘발유 1L의 값이 1700원일 때 이 자동차로 395.25km를 달리는 데 필요한 휘발유의 값은 얼마인지 구하세요.</p>",
    "answer": "43350원",
    "solution": "<ol><li>휘발유 1L로 93÷6=15.5(km)를 달릴 수 있습니다.</li><li>395.25km를 달리는 데 필요한 휘발유는 395.25÷15.5=25.5(L)입니다.</li><li>휘발유의 값은 25.5×1700=43350(원)입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e2-mission-5": {
  "key": "silryeok61U3E2Mission5",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>어떤 소수 두 자리 수를 7로 나눈 몫을 반올림하여 소수 둘째 자리까지 나타내었더니 0.73이 되었습니다. 어떤 소수 두 자리 수 중에서 가장 작은 수와 가장 큰 수의 차이를 구하세요.</p>",
    "answer": "0.06",
    "solution": "<ol><li>반올림하여 소수 둘째 자리까지 나타낸 몫이 0.73이므로 몫은 0.725 이상 0.735 미만입니다.</li><li>어떤 수는 0.725×7=5.075 이상 0.735×7=5.145 미만입니다.</li><li>이 범위의 소수 두 자리 수 중 가장 작은 수는 5.08, 가장 큰 수는 5.14입니다.</li><li>차이는 5.14-5.08=0.06입니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 소수 두 자리 수를 9로 나눈 몫을 반올림하여 소수 둘째 자리까지 나타내었더니 0.57이 되었습니다. 어떤 소수 두 자리 수 중에서 가장 작은 수와 가장 큰 수의 차이를 구하세요.</p>",
    "answer": "0.08",
    "solution": "<ol><li>반올림하여 소수 둘째 자리까지 나타낸 몫이 0.57이므로 몫은 0.565 이상 0.575 미만입니다.</li><li>어떤 수는 0.565×9=5.085 이상 0.575×9=5.175 미만입니다.</li><li>이 범위의 소수 두 자리 수 중 가장 작은 수는 5.09, 가장 큰 수는 5.17입니다.</li><li>차이는 5.17-5.09=0.08입니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 소수 두 자리 수를 8로 나눈 몫을 반올림하여 소수 둘째 자리까지 나타내었더니 0.46이 되었습니다. 어떤 소수 두 자리 수 중에서 가장 작은 수와 가장 큰 수의 차이를 구하세요.</p>",
    "answer": "0.07",
    "solution": "<ol><li>반올림하여 소수 둘째 자리까지 나타낸 몫이 0.46이므로 몫은 0.455 이상 0.465 미만입니다.</li><li>어떤 수는 0.455×8=3.64 이상 0.465×8=3.72 미만입니다.</li><li>이 범위의 소수 두 자리 수 중 가장 작은 수는 3.64, 가장 큰 수는 3.71입니다.</li><li>차이는 3.71-3.64=0.07입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e3-example-3-2": {
  "key": "silryeok61U3E3Example32",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>어떤 자연수를 9로 나누어 그 몫을 반올림하여 일의 자리까지 나타내었더니 5가 되었습니다. 또, 7로 나누어 그 몫을 반올림하여 일의 자리까지 나타내었더니 6이 되었습니다. 이 조건을 만족하는 자연수는 모두 몇 개인가요?</p>",
    "answer": "5개",
    "solution": "<ol><li>9로 나눈 몫이 반올림하여 5가 되려면 몫은 4.5 이상 5.5 미만이므로 어떤 수는 40.5 이상 49.5 미만입니다.</li><li>7로 나눈 몫이 반올림하여 6이 되려면 몫은 5.5 이상 6.5 미만이므로 어떤 수는 38.5 이상 45.5 미만입니다.</li><li>두 범위에 모두 들어가는 자연수는 41부터 45까지이므로 모두 5개입니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 자연수를 8로 나누어 그 몫을 반올림하여 일의 자리까지 나타내었더니 6이 되었습니다. 또, 6로 나누어 그 몫을 반올림하여 일의 자리까지 나타내었더니 8이 되었습니다. 이 조건을 만족하는 자연수는 모두 몇 개인가요?</p>",
    "answer": "6개",
    "solution": "<ol><li>8로 나눈 몫이 반올림하여 6이 되려면 몫은 5.5 이상 6.5 미만이므로 어떤 수는 44 이상 52 미만입니다.</li><li>6로 나눈 몫이 반올림하여 8이 되려면 몫은 7.5 이상 8.5 미만이므로 어떤 수는 45 이상 51 미만입니다.</li><li>두 범위에 모두 들어가는 자연수는 45부터 50까지이므로 모두 6개입니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 자연수를 7로 나누어 그 몫을 반올림하여 일의 자리까지 나타내었더니 9가 되었습니다. 또, 9로 나누어 그 몫을 반올림하여 일의 자리까지 나타내었더니 7이 되었습니다. 이 조건을 만족하는 자연수는 모두 몇 개인가요?</p>",
    "answer": "7개",
    "solution": "<ol><li>7로 나눈 몫이 반올림하여 9가 되려면 몫은 8.5 이상 9.5 미만이므로 어떤 수는 59.5 이상 66.5 미만입니다.</li><li>9로 나눈 몫이 반올림하여 7이 되려면 몫은 6.5 이상 7.5 미만이므로 어떤 수는 58.5 이상 67.5 미만입니다.</li><li>두 범위에 모두 들어가는 자연수는 60부터 66까지이므로 모두 7개입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e3-mission-5": {
  "key": "silryeok61U3E3Mission5",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>어떤 자연수를 9로 나눈 몫을 반올림하여 일의 자리까지 나타내면 15가 되고 7로 나눈 몫을 반올림하여 일의 자리까지 나타내면 19가 됩니다. 이와 같은 자연수들을 모두 더한 값을 구하세요.</p>",
    "answer": "801",
    "solution": "<ol><li>9로 나눈 몫이 반올림하여 15가 되려면 몫은 14.5 이상 15.5 미만이므로 어떤 수는 130.5 이상 139.5 미만입니다.</li><li>7로 나눈 몫이 반올림하여 19가 되려면 몫은 18.5 이상 19.5 미만이므로 어떤 수는 129.5 이상 136.5 미만입니다.</li><li>조건을 만족하는 자연수는 131부터 136까지이므로 모두 더하면 131+132+133+134+135+136=801입니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 자연수를 8로 나눈 몫을 반올림하여 일의 자리까지 나타내면 12가 되고 6로 나눈 몫을 반올림하여 일의 자리까지 나타내면 16이 됩니다. 이와 같은 자연수들을 모두 더한 값을 구하세요.</p>",
    "answer": "573",
    "solution": "<ol><li>8로 나눈 몫이 반올림하여 12가 되려면 몫은 11.5 이상 12.5 미만이므로 어떤 수는 92 이상 100 미만입니다.</li><li>6로 나눈 몫이 반올림하여 16이 되려면 몫은 15.5 이상 16.5 미만이므로 어떤 수는 93 이상 99 미만입니다.</li><li>조건을 만족하는 자연수는 93부터 98까지이므로 모두 더하면 93+94+95+96+97+98=573입니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 자연수를 7로 나눈 몫을 반올림하여 일의 자리까지 나타내면 13이 되고 5로 나눈 몫을 반올림하여 일의 자리까지 나타내면 18이 됩니다. 이와 같은 자연수들을 모두 더한 값을 구하세요.</p>",
    "answer": "450",
    "solution": "<ol><li>7로 나눈 몫이 반올림하여 13이 되려면 몫은 12.5 이상 13.5 미만이므로 어떤 수는 87.5 이상 94.5 미만입니다.</li><li>5로 나눈 몫이 반올림하여 18이 되려면 몫은 17.5 이상 18.5 미만이므로 어떤 수는 87.5 이상 92.5 미만입니다.</li><li>조건을 만족하는 자연수는 88부터 92까지이므로 모두 더하면 88+89+90+91+92=450입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e3-example-3-3": {
  "key": "silryeok61U3E3Example33",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>윤건이는 어떤 자연수를 7로 나눈 몫을 버림하여 소수 둘째 자리까지 나타내는 문제를 풀었는데 소수 둘째 자리의 숫자를 잘못 구하여 답이 13.51로 나왔습니다. 윤건이가 푼 문제의 바른 답은 무엇이었을까요?</p>",
    "answer": "13.57",
    "solution": "<ol><li>소수 둘째 자리의 숫자만 잘못 구했으므로 몫은 13.5 이상 13.6 미만입니다.</li><li>어떤 자연수는 13.5×7=94.5 이상 13.6×7=95.2 미만이므로 95입니다.</li><li>95÷7=13.5714…이므로 버림하여 소수 둘째 자리까지 나타내면 13.57입니다.</li></ol>"
   },
   {
    "prompt": "<p>지민이는 어떤 자연수를 9로 나눈 몫을 버림하여 소수 둘째 자리까지 나타내는 문제를 풀었는데 소수 둘째 자리의 숫자를 잘못 구하여 답이 24.36으로 나왔습니다. 지민이가 푼 문제의 바른 답은 무엇이었을까요?</p>",
    "answer": "24.33",
    "solution": "<ol><li>소수 둘째 자리의 숫자만 잘못 구했으므로 몫은 24.3 이상 24.4 미만입니다.</li><li>어떤 자연수는 24.3×9=218.7 이상 24.4×9=219.6 미만이므로 219입니다.</li><li>219÷9=24.3333…이므로 버림하여 소수 둘째 자리까지 나타내면 24.33입니다.</li></ol>"
   },
   {
    "prompt": "<p>서준이는 어떤 자연수를 8로 나눈 몫을 버림하여 소수 둘째 자리까지 나타내는 문제를 풀었는데 소수 둘째 자리의 숫자를 잘못 구하여 답이 17.28로 나왔습니다. 서준이가 푼 문제의 바른 답은 무엇이었을까요?</p>",
    "answer": "17.25",
    "solution": "<ol><li>소수 둘째 자리의 숫자만 잘못 구했으므로 몫은 17.2 이상 17.3 미만입니다.</li><li>어떤 자연수는 17.2×8=137.6 이상 17.3×8=138.4 미만이므로 138입니다.</li><li>138÷8=17.25…이므로 버림하여 소수 둘째 자리까지 나타내면 17.25입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e3-example-3-4": {
  "key": "silryeok61U3E3Example34",
  "resultContract": "multi-part",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>분자와 분모의 합이 49인 기약분수 중에서 소수로 나타내었을 때 소수 한 자리 수가 되는 분수를 구하여 소수로 나타내세요.</p>",
    "answer": "47/2=23.5, 44/5=8.8, 39/10=3.9",
    "solution": "<ol><li>기약분수를 소수로 나타내었을 때 소수 한 자리 수가 되려면 분모를 10으로 고칠 수 있어야 하므로 분모가 10의 약수 중 1이 아닌 2, 5, 10이어야 합니다.</li><li>분모가 2, 5, 10일 때 분자는 각각 47, 44, 39이고, <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 47\"><span>47</span><span>2</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 44\"><span>44</span><span>5</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 39\"><span>39</span><span>10</span></span>은 모두 기약분수입니다.</li><li>소수로 나타내면 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 47\"><span>47</span><span>2</span></span>=23.5, <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 44\"><span>44</span><span>5</span></span>=8.8, <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 39\"><span>39</span><span>10</span></span>=3.9입니다.</li></ol>"
   },
   {
    "prompt": "<p>분자와 분모의 합이 37인 기약분수 중에서 소수로 나타내었을 때 소수 한 자리 수가 되는 분수를 구하여 소수로 나타내세요.</p>",
    "answer": "35/2=17.5, 32/5=6.4, 27/10=2.7",
    "solution": "<ol><li>기약분수를 소수로 나타내었을 때 소수 한 자리 수가 되려면 분모를 10으로 고칠 수 있어야 하므로 분모가 10의 약수 중 1이 아닌 2, 5, 10이어야 합니다.</li><li>분모가 2, 5, 10일 때 분자는 각각 35, 32, 27이고, <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 35\"><span>35</span><span>2</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 32\"><span>32</span><span>5</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 27\"><span>27</span><span>10</span></span>은 모두 기약분수입니다.</li><li>소수로 나타내면 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 35\"><span>35</span><span>2</span></span>=17.5, <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 32\"><span>32</span><span>5</span></span>=6.4, <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 27\"><span>27</span><span>10</span></span>=2.7입니다.</li></ol>"
   },
   {
    "prompt": "<p>분자와 분모의 합이 51인 기약분수 중에서 소수로 나타내었을 때 소수 한 자리 수가 되는 분수를 구하여 소수로 나타내세요.</p>",
    "answer": "49/2=24.5, 46/5=9.2, 41/10=4.1",
    "solution": "<ol><li>기약분수를 소수로 나타내었을 때 소수 한 자리 수가 되려면 분모를 10으로 고칠 수 있어야 하므로 분모가 10의 약수 중 1이 아닌 2, 5, 10이어야 합니다.</li><li>분모가 2, 5, 10일 때 분자는 각각 49, 46, 41이고, <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 49\"><span>49</span><span>2</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 46\"><span>46</span><span>5</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 41\"><span>41</span><span>10</span></span>은 모두 기약분수입니다.</li><li>소수로 나타내면 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 49\"><span>49</span><span>2</span></span>=24.5, <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 46\"><span>46</span><span>5</span></span>=9.2, <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 41\"><span>41</span><span>10</span></span>=4.1입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e3-mission-1": {
  "key": "silryeok61U3E3Mission1",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "answerAssumption": "3.20처럼 소수 둘째 자리 숫자가 0인 수는 소수 한 자리 수(3.2)로 보아 소수 두 자리 수로 세지 않는다.",
  "pool": [
   {
    "prompt": "<p><span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 13분의 2\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"13분의 2\"><span>2</span><span>13</span></span></span>와 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 13분의 5\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"13분의 5\"><span>5</span><span>13</span></span></span> 사이에 있는 소수 두 자리 수는 모두 몇 개인가요?</p>",
    "answer": "21개",
    "solution": "<ol><li><span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 13분의 2\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"13분의 2\"><span>2</span><span>13</span></span></span>=3.1538…, <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 13분의 5\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"13분의 5\"><span>5</span><span>13</span></span></span>=3.3846…입니다.</li><li>두 수 사이에 있는 수 중 소수 둘째 자리까지 나타낸 수는 3.16부터 3.38까지 23개입니다.</li><li>이 중 3.20, 3.30은 소수 한 자리 수 3.2, 3.3과 같으므로 소수 두 자리 수가 아닙니다.</li><li>따라서 소수 두 자리 수는 23-2=21(개)입니다.</li></ol>"
   },
   {
    "prompt": "<p><span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 11분의 3\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 3\"><span>3</span><span>11</span></span></span>과 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 11분의 6\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 6\"><span>6</span><span>11</span></span></span> 사이에 있는 소수 두 자리 수는 모두 몇 개인가요?</p>",
    "answer": "24개",
    "solution": "<ol><li><span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 11분의 3\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 3\"><span>3</span><span>11</span></span></span>=4.2727…, <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 11분의 6\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 6\"><span>6</span><span>11</span></span></span>=4.5454…입니다.</li><li>두 수 사이에 있는 수 중 소수 둘째 자리까지 나타낸 수는 4.28부터 4.54까지 27개입니다.</li><li>이 중 4.30, 4.40, 4.50은 소수 한 자리 수 4.3, 4.4, 4.5와 같으므로 소수 두 자리 수가 아닙니다.</li><li>따라서 소수 두 자리 수는 27-3=24(개)입니다.</li></ol>"
   },
   {
    "prompt": "<p><span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 7분의 1\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 1\"><span>1</span><span>7</span></span></span>과 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 7분의 3\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span></span> 사이에 있는 소수 두 자리 수는 모두 몇 개인가요?</p>",
    "answer": "25개",
    "solution": "<ol><li><span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 7분의 1\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 1\"><span>1</span><span>7</span></span></span>=2.1428…, <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 7분의 3\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span></span>=2.4285…입니다.</li><li>두 수 사이에 있는 수 중 소수 둘째 자리까지 나타낸 수는 2.15부터 2.42까지 28개입니다.</li><li>이 중 2.20, 2.30, 2.40은 소수 한 자리 수 2.2, 2.3, 2.4와 같으므로 소수 두 자리 수가 아닙니다.</li><li>따라서 소수 두 자리 수는 28-3=25(개)입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e3-mission-2": {
  "key": "silryeok61U3E3Mission2",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>아래의 두 조건을 만족하는 자연수 ㉠, ㉡에 대하여 ㉠÷㉡의 몫을 반올림하여 소수 둘째 자리까지 구할 때, 가장 큰 값과 가장 작은 값의 차를 구하세요.</p><div class=\"equation\">86 &lt; ㉠ &lt; 94</div><div class=\"equation\">19 &lt; ㉡ &lt; 26</div>",
    "answer": "1.17",
    "solution": "<ol><li>㉠은 87부터 93까지, ㉡은 20부터 25까지의 자연수입니다.</li><li>몫이 가장 크려면 ㉠은 가장 크고 ㉡은 가장 작아야 하므로 93÷20=4.65…, 반올림하면 4.65입니다.</li><li>몫이 가장 작으려면 ㉠은 가장 작고 ㉡은 가장 커야 하므로 87÷25=3.48…, 반올림하면 3.48입니다.</li><li>차는 4.65-3.48=1.17입니다.</li></ol>"
   },
   {
    "prompt": "<p>아래의 두 조건을 만족하는 자연수 ㉠, ㉡에 대하여 ㉠÷㉡의 몫을 반올림하여 소수 둘째 자리까지 구할 때, 가장 큰 값과 가장 작은 값의 차를 구하세요.</p><div class=\"equation\">72 &lt; ㉠ &lt; 80</div><div class=\"equation\">14 &lt; ㉡ &lt; 19</div>",
    "answer": "1.21",
    "solution": "<ol><li>㉠은 73부터 79까지, ㉡은 15부터 18까지의 자연수입니다.</li><li>몫이 가장 크려면 ㉠은 가장 크고 ㉡은 가장 작아야 하므로 79÷15=5.2666…, 반올림하면 5.27입니다.</li><li>몫이 가장 작으려면 ㉠은 가장 작고 ㉡은 가장 커야 하므로 73÷18=4.0555…, 반올림하면 4.06입니다.</li><li>차는 5.27-4.06=1.21입니다.</li></ol>"
   },
   {
    "prompt": "<p>아래의 두 조건을 만족하는 자연수 ㉠, ㉡에 대하여 ㉠÷㉡의 몫을 반올림하여 소수 둘째 자리까지 구할 때, 가장 큰 값과 가장 작은 값의 차를 구하세요.</p><div class=\"equation\">105 &lt; ㉠ &lt; 113</div><div class=\"equation\">23 &lt; ㉡ &lt; 29</div>",
    "answer": "0.88",
    "solution": "<ol><li>㉠은 106부터 112까지, ㉡은 24부터 28까지의 자연수입니다.</li><li>몫이 가장 크려면 ㉠은 가장 크고 ㉡은 가장 작아야 하므로 112÷24=4.6666…, 반올림하면 4.67입니다.</li><li>몫이 가장 작으려면 ㉠은 가장 작고 ㉡은 가장 커야 하므로 106÷28=3.7857…, 반올림하면 3.79입니다.</li><li>차는 4.67-3.79=0.88입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e3-mission-6": {
  "key": "silryeok61U3E3Mission6",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>한 자리 자연수끼리 나눌 때, 몫이 소수 두 자리 수인 나눗셈 식은 모두 몇 개인가요?</p>",
    "answer": "7개",
    "solution": "<ol><li>몫이 소수 두 자리 수가 되려면 분모를 100으로 고칠 수 있어야 하므로 나누는 수는 4 또는 8이어야 합니다(2, 5로 나누면 몫은 소수 한 자리 수 이하입니다).</li><li>나누는 수가 4일 때: 1÷4=0.25, 3÷4=0.75, 5÷4=1.25, 7÷4=1.75, 9÷4=2.25</li><li>나누는 수가 8일 때: 2÷8=0.25, 6÷8=0.75</li><li>따라서 모두 7개입니다.</li></ol>"
   },
   {
    "prompt": "<p>한 자리 자연수끼리 나눌 때, 몫이 소수 세 자리 수인 나눗셈 식은 모두 몇 개인가요?</p>",
    "answer": "5개",
    "solution": "<ol><li>몫이 소수 세 자리 수가 되려면 분모를 1000으로 고칠 수 있어야 하는데, 한 자리 수 중 소수 세 자리 수가 나오는 나누는 수는 8뿐입니다.</li><li>나누는 수가 8일 때: 1÷8=0.125, 3÷8=0.375, 5÷8=0.625, 7÷8=0.875, 9÷8=1.125</li><li>따라서 모두 5개입니다.</li></ol>"
   },
   {
    "prompt": "<p>한 자리 자연수끼리 나눌 때, 몫이 소수 한 자리 수인 나눗셈 식은 모두 몇 개인가요?</p>",
    "answer": "18개",
    "solution": "<ol><li>몫이 소수 한 자리 수가 되려면 분모를 10으로 고칠 수 있어야 하므로 나누는 수를 2, 4, 5, 6, 8 중에서 살펴봅니다(1, 3, 7, 9로 나누면 자연수가 되거나 나누어떨어지지 않습니다).</li><li>나누는 수가 2일 때: 1÷2=0.5, 3÷2=1.5, 5÷2=2.5, 7÷2=3.5, 9÷2=4.5</li><li>나누는 수가 4일 때: 2÷4=0.5, 6÷4=1.5</li><li>나누는 수가 5일 때: 1÷5=0.2, 2÷5=0.4, 3÷5=0.6, 4÷5=0.8, 6÷5=1.2, 7÷5=1.4, 8÷5=1.6, 9÷5=1.8</li><li>나누는 수가 6일 때: 3÷6=0.5, 9÷6=1.5</li><li>나누는 수가 8일 때: 4÷8=0.5</li><li>따라서 모두 18개입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e4-exploration": {
  "key": "silryeok61U3E4Exploration",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>예훈이네 세 식구의 몸무게의 합은 160.8kg입니다. 아버지의 몸무게가 예훈이의 몸무게보다 36.1kg 더 무겁고, 아버지와 예훈이의 몸무게의 합은 어머니의 몸무게의 3배보다 51.6kg 가볍습니다. 예훈이의 몸무게는 몇 kg인가요?</p>",
    "answer": "35.8kg",
    "solution": "<ol><li>어머니의 몸무게를 □kg이라 하면 아버지와 예훈이의 몸무게의 합은 (160.8-□)kg이고, 이것이 □×3-51.6와 같습니다.</li><li>160.8-□=□×3-51.6에서 □×4=160.8+51.6=212.4, □=53.1입니다.</li><li>아버지와 예훈이의 몸무게의 합은 160.8-53.1=107.7(kg)입니다.</li><li>예훈이의 몸무게는 (107.7-36.1)÷2=35.8(kg)입니다.</li></ol>"
   },
   {
    "prompt": "<p>지우네 세 식구의 몸무게의 합은 158.9kg입니다. 아버지의 몸무게가 지우의 몸무게보다 39.4kg 더 무겁고, 아버지와 지우의 몸무게의 합은 어머니의 몸무게의 3배보다 47.9kg 가볍습니다. 지우의 몸무게는 몇 kg인가요?</p>",
    "answer": "33.9kg",
    "solution": "<ol><li>어머니의 몸무게를 □kg이라 하면 아버지와 지우의 몸무게의 합은 (158.9-□)kg이고, 이것이 □×3-47.9와 같습니다.</li><li>158.9-□=□×3-47.9에서 □×4=158.9+47.9=206.8, □=51.7입니다.</li><li>아버지와 지우의 몸무게의 합은 158.9-51.7=107.2(kg)입니다.</li><li>지우의 몸무게는 (107.2-39.4)÷2=33.9(kg)입니다.</li></ol>"
   },
   {
    "prompt": "<p>서윤이네 세 식구의 몸무게의 합은 141.4kg입니다. 아버지의 몸무게가 서윤이의 몸무게보다 35.8kg 더 무겁고, 아버지와 서윤이의 몸무게의 합은 어머니의 몸무게의 4배보다 71.6kg 가볍습니다. 서윤이의 몸무게는 몇 kg인가요?</p>",
    "answer": "31.5kg",
    "solution": "<ol><li>어머니의 몸무게를 □kg이라 하면 아버지와 서윤이의 몸무게의 합은 (141.4-□)kg이고, 이것이 □×4-71.6와 같습니다.</li><li>141.4-□=□×4-71.6에서 □×5=141.4+71.6=213, □=42.6입니다.</li><li>아버지와 서윤이의 몸무게의 합은 141.4-42.6=98.8(kg)입니다.</li><li>서윤이의 몸무게는 (98.8-35.8)÷2=31.5(kg)입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e4-example-4-2": {
  "key": "silryeok61U3E4Example42",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>운동장에 가로가 16.5m이고, 세로가 12m인 직사각형을 그렸습니다. 세로를 4m 줄여서 그리면, 가로를 몇 m 늘여서 그려야 처음에 그린 직사각형의 넓이와 같아지나요?</p>",
    "answer": "8.25m",
    "solution": "<ol><li>처음 직사각형의 넓이는 16.5×12=198(m²)입니다.</li><li>세로를 4m 줄이면 세로는 8m이므로 넓이가 같으려면 가로는 198÷8=24.75(m)여야 합니다.</li><li>가로를 24.75-16.5=8.25(m) 늘여서 그려야 합니다.</li></ol>"
   },
   {
    "prompt": "<p>운동장에 가로가 13.5m이고, 세로가 15m인 직사각형을 그렸습니다. 세로를 5m 줄여서 그리면, 가로를 몇 m 늘여서 그려야 처음에 그린 직사각형의 넓이와 같아지나요?</p>",
    "answer": "6.75m",
    "solution": "<ol><li>처음 직사각형의 넓이는 13.5×15=202.5(m²)입니다.</li><li>세로를 5m 줄이면 세로는 10m이므로 넓이가 같으려면 가로는 202.5÷10=20.25(m)여야 합니다.</li><li>가로를 20.25-13.5=6.75(m) 늘여서 그려야 합니다.</li></ol>"
   },
   {
    "prompt": "<p>운동장에 가로가 18.6m이고, 세로가 10m인 직사각형을 그렸습니다. 세로를 2m 줄여서 그리면, 가로를 몇 m 늘여서 그려야 처음에 그린 직사각형의 넓이와 같아지나요?</p>",
    "answer": "4.65m",
    "solution": "<ol><li>처음 직사각형의 넓이는 18.6×10=186(m²)입니다.</li><li>세로를 2m 줄이면 세로는 8m이므로 넓이가 같으려면 가로는 186÷8=23.25(m)여야 합니다.</li><li>가로를 23.25-18.6=4.65(m) 늘여서 그려야 합니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e4-example-4-3": {
  "key": "silryeok61U3E4Example43",
  "resultContract": "multi-part",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 조건을 만족하는 두 수 가와 나를 각각 구하세요.</p><div class=\"equation\">가+나=51.3</div><div class=\"equation\">가÷나=8</div>",
    "answer": "가=45.6, 나=5.7",
    "solution": "<ol><li>가÷나=8이므로 가=나×8입니다.</li><li>가+나=나×8+나=나×9=51.3이므로 나=51.3÷9=5.7입니다.</li><li>가=5.7×8=45.6입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 조건을 만족하는 두 수 가와 나를 각각 구하세요.</p><div class=\"equation\">가+나=62.4</div><div class=\"equation\">가÷나=7</div>",
    "answer": "가=54.6, 나=7.8",
    "solution": "<ol><li>가÷나=7이므로 가=나×7입니다.</li><li>가+나=나×7+나=나×8=62.4이므로 나=62.4÷8=7.8입니다.</li><li>가=7.8×7=54.6입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 조건을 만족하는 두 수 가와 나를 각각 구하세요.</p><div class=\"equation\">가+나=38.5</div><div class=\"equation\">가÷나=6</div>",
    "answer": "가=33, 나=5.5",
    "solution": "<ol><li>가÷나=6이므로 가=나×6입니다.</li><li>가+나=나×6+나=나×7=38.5이므로 나=38.5÷7=5.5입니다.</li><li>가=5.5×6=33입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e4-example-4-4": {
  "key": "silryeok61U3E4Example44",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>두 요트 기쁨호와 축복호는 각각 가, 나 항구에서 서로 마주 보고 동시에 출발하였습니다. 기쁨호는 가 항구에서 출발하여 11시간이 걸려 나 항구에 도착하고, 축복호는 나 항구에서 출발하여 14시간이 걸려 가 항구에 도착했습니다. 두 항구 사이의 거리가 308km일 때, 두 요트가 중간에 만난 곳은 나 항구로부터 몇 km 떨어진 곳인가요?</p>",
    "answer": "135.52km",
    "solution": "<ol><li>기쁨호는 한 시간에 308÷11=28(km), 축복호는 한 시간에 308÷14=22(km)를 갑니다.</li><li>두 요트는 한 시간에 28+22=50(km)씩 가까워지므로 308÷50=6.16(시간) 후에 만납니다.</li><li>만난 곳은 축복호가 6.16시간 동안 간 곳이므로 나 항구로부터 22×6.16=135.52(km) 떨어진 곳입니다.</li></ol>"
   },
   {
    "prompt": "<p>두 요트 희망호와 사랑호는 각각 가, 나 항구에서 서로 마주 보고 동시에 출발하였습니다. 희망호는 가 항구에서 출발하여 7시간이 걸려 나 항구에 도착하고, 사랑호는 나 항구에서 출발하여 13시간이 걸려 가 항구에 도착했습니다. 두 항구 사이의 거리가 273km일 때, 두 요트가 중간에 만난 곳은 나 항구로부터 몇 km 떨어진 곳인가요?</p>",
    "answer": "95.55km",
    "solution": "<ol><li>희망호는 한 시간에 273÷7=39(km), 사랑호는 한 시간에 273÷13=21(km)를 갑니다.</li><li>두 요트는 한 시간에 39+21=60(km)씩 가까워지므로 273÷60=4.55(시간) 후에 만납니다.</li><li>만난 곳은 사랑호가 4.55시간 동안 간 곳이므로 나 항구로부터 21×4.55=95.55(km) 떨어진 곳입니다.</li></ol>"
   },
   {
    "prompt": "<p>두 요트 바다호와 하늘호는 각각 가, 나 항구에서 서로 마주 보고 동시에 출발하였습니다. 바다호는 가 항구에서 출발하여 9시간이 걸려 나 항구에 도착하고, 하늘호는 나 항구에서 출발하여 16시간이 걸려 가 항구에 도착했습니다. 두 항구 사이의 거리가 288km일 때, 두 요트가 중간에 만난 곳은 나 항구로부터 몇 km 떨어진 곳인가요?</p>",
    "answer": "103.68km",
    "solution": "<ol><li>바다호는 한 시간에 288÷9=32(km), 하늘호는 한 시간에 288÷16=18(km)를 갑니다.</li><li>두 요트는 한 시간에 32+18=50(km)씩 가까워지므로 288÷50=5.76(시간) 후에 만납니다.</li><li>만난 곳은 하늘호가 5.76시간 동안 간 곳이므로 나 항구로부터 18×5.76=103.68(km) 떨어진 곳입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e4-mission-1": {
  "key": "silryeok61U3E4Mission1",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 그림은 정사각형을 합동인 8개의 작은 직사각형으로 나눈 것입니다. 직사각형 한 개의 둘레의 길이가 13.5cm라면, 처음 정사각형의 넓이는 몇 cm²인가요?</p><svg viewBox=\"0.0 0.0 128.0 128.0\" style=\"width:100%;max-width:140px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"정사각형을 세로로 2칸, 가로로 4줄 나눈 합동인 작은 직사각형 8개\"><rect x=\"4\" y=\"4\" width=\"120\" height=\"120\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><line x1=\"64.0\" y1=\"4\" x2=\"64.0\" y2=\"124\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><line x1=\"4\" y1=\"34.0\" x2=\"124\" y2=\"34.0\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><line x1=\"4\" y1=\"64.0\" x2=\"124\" y2=\"64.0\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><line x1=\"4\" y1=\"94.0\" x2=\"124\" y2=\"94.0\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/></svg>",
    "answer": "81cm²",
    "solution": "<ol><li>처음 정사각형의 한 변을 □cm라 하면 작은 직사각형의 가로는 □÷2, 세로는 □÷4입니다.</li><li>작은 직사각형의 둘레는 (□÷2+□÷4)×2=□×1.5이므로 □×1.5=13.5, □=9입니다.</li><li>처음 정사각형의 넓이는 9×9=81(cm²)입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 그림은 정사각형을 합동인 8개의 작은 직사각형으로 나눈 것입니다. 직사각형 한 개의 둘레의 길이가 16.5cm라면, 처음 정사각형의 넓이는 몇 cm²인가요?</p><svg viewBox=\"0.0 0.0 128.0 128.0\" style=\"width:100%;max-width:140px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"정사각형을 세로로 2칸, 가로로 4줄 나눈 합동인 작은 직사각형 8개\"><rect x=\"4\" y=\"4\" width=\"120\" height=\"120\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><line x1=\"64.0\" y1=\"4\" x2=\"64.0\" y2=\"124\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><line x1=\"4\" y1=\"34.0\" x2=\"124\" y2=\"34.0\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><line x1=\"4\" y1=\"64.0\" x2=\"124\" y2=\"64.0\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><line x1=\"4\" y1=\"94.0\" x2=\"124\" y2=\"94.0\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/></svg>",
    "answer": "121cm²",
    "solution": "<ol><li>처음 정사각형의 한 변을 □cm라 하면 작은 직사각형의 가로는 □÷2, 세로는 □÷4입니다.</li><li>작은 직사각형의 둘레는 (□÷2+□÷4)×2=□×1.5이므로 □×1.5=16.5, □=11입니다.</li><li>처음 정사각형의 넓이는 11×11=121(cm²)입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 그림은 정사각형을 합동인 8개의 작은 직사각형으로 나눈 것입니다. 직사각형 한 개의 둘레의 길이가 10.2cm라면, 처음 정사각형의 넓이는 몇 cm²인가요?</p><svg viewBox=\"0.0 0.0 128.0 128.0\" style=\"width:100%;max-width:140px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"정사각형을 세로로 2칸, 가로로 4줄 나눈 합동인 작은 직사각형 8개\"><rect x=\"4\" y=\"4\" width=\"120\" height=\"120\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><line x1=\"64.0\" y1=\"4\" x2=\"64.0\" y2=\"124\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><line x1=\"4\" y1=\"34.0\" x2=\"124\" y2=\"34.0\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><line x1=\"4\" y1=\"64.0\" x2=\"124\" y2=\"64.0\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><line x1=\"4\" y1=\"94.0\" x2=\"124\" y2=\"94.0\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/></svg>",
    "answer": "46.24cm²",
    "solution": "<ol><li>처음 정사각형의 한 변을 □cm라 하면 작은 직사각형의 가로는 □÷2, 세로는 □÷4입니다.</li><li>작은 직사각형의 둘레는 (□÷2+□÷4)×2=□×1.5이므로 □×1.5=10.2, □=6.8입니다.</li><li>처음 정사각형의 넓이는 6.8×6.8=46.24(cm²)입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e4-mission-2": {
  "key": "silryeok61U3E4Mission2",
  "resultContract": "multi-part",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 조건을 만족하는 두 수 가, 나의 차가 108.8일 때 두 수 가, 나를 각각 구하세요.</p><div class=\"equation\">가÷2.5=나×3.6</div>",
    "answer": "가=122.4, 나=13.6",
    "solution": "<ol><li>가÷2.5=나×3.6이므로 가=나×3.6×2.5=나×9입니다.</li><li>가가 나보다 크므로 가-나=나×9-나=나×8=108.8, 나=108.8÷8=13.6입니다.</li><li>가=13.6×9=122.4입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 조건을 만족하는 두 수 가, 나의 차가 74.5일 때 두 수 가, 나를 각각 구하세요.</p><div class=\"equation\">가÷2.4=나×2.5</div>",
    "answer": "가=89.4, 나=14.9",
    "solution": "<ol><li>가÷2.4=나×2.5이므로 가=나×2.5×2.4=나×6입니다.</li><li>가가 나보다 크므로 가-나=나×6-나=나×5=74.5, 나=74.5÷5=14.9입니다.</li><li>가=14.9×6=89.4입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 조건을 만족하는 두 수 가, 나의 차가 80.6일 때 두 수 가, 나를 각각 구하세요.</p><div class=\"equation\">가÷1.6=나×4.5</div>",
    "answer": "가=93.6, 나=13",
    "solution": "<ol><li>가÷1.6=나×4.5이므로 가=나×4.5×1.6=나×7.2입니다.</li><li>가가 나보다 크므로 가-나=나×7.2-나=나×6.2=80.6, 나=80.6÷6.2=13입니다.</li><li>가=13×7.2=93.6입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e4-mission-3": {
  "key": "silryeok61U3E4Mission3",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 그림과 같은 직사각형 모양의 밭이 있습니다. 이 밭의 가로의 길이는 세로의 길이의 3배이고 밭의 둘레에 그림과 같이 폭이 3m인 길을 만들었더니 길의 넓이가 650.4m²가 되었습니다. 이 밭의 세로의 길이는 몇 m인지 구하세요.</p><svg viewBox=\"0.0 0.0 246.0 98.0\" style=\"width:100%;max-width:270px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"직사각형 모양의 밭과 그 둘레의 폭 3m인 길\"><rect x=\"46\" y=\"6\" width=\"194\" height=\"86\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><rect x=\"62\" y=\"22\" width=\"162\" height=\"54\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><text x=\"143.0\" y=\"49.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">밭</text><line x1=\"143.0\" y1=\"7.0\" x2=\"143.0\" y2=\"21.0\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polygon points=\"143.0,21.0 141.0,16.5 145.0,16.5\" style=\"fill:#222\"/><polygon points=\"143.0,7.0 145.0,11.5 141.0,11.5\" style=\"fill:#222\"/><line x1=\"143.0\" y1=\"77.0\" x2=\"143.0\" y2=\"91.0\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polygon points=\"143.0,91.0 141.0,86.5 145.0,86.5\" style=\"fill:#222\"/><polygon points=\"143.0,77.0 145.0,81.5 141.0,81.5\" style=\"fill:#222\"/><line x1=\"225.0\" y1=\"49.0\" x2=\"239.0\" y2=\"49.0\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polygon points=\"239.0,49.0 234.5,51.0 234.5,47.0\" style=\"fill:#222\"/><polygon points=\"225.0,49.0 229.5,47.0 229.5,51.0\" style=\"fill:#222\"/><line x1=\"47.0\" y1=\"32.0\" x2=\"61.0\" y2=\"32.0\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polygon points=\"61.0,32.0 56.5,34.0 56.5,30.0\" style=\"fill:#222\"/><polygon points=\"47.0,32.0 51.5,30.0 51.5,34.0\" style=\"fill:#222\"/><line x1=\"40\" y1=\"12\" x2=\"54.0\" y2=\"31\" style=\"fill:none;stroke:#222;stroke-width:0.8px\"/><text x=\"38.0\" y=\"10.0\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">3m</text></svg>",
    "answer": "25.6m",
    "solution": "<ol><li>밭의 세로를 □m라 하면 가로는 □×3m이고, 길을 포함한 큰 직사각형의 가로는 (□×3+6)m, 세로는 (□+6)m입니다.</li><li>길의 넓이는 큰 직사각형의 넓이에서 밭의 넓이를 뺀 것이므로 (□×3+6)×(□+6)-□×3×□=□×18+□×6+36=□×24+36입니다.</li><li>□×24+36=650.4에서 □×24=614.4, □=25.6입니다.</li><li>따라서 밭의 세로의 길이는 25.6m입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 그림과 같은 직사각형 모양의 밭이 있습니다. 이 밭의 가로의 길이는 세로의 길이의 2배이고 밭의 둘레에 그림과 같이 폭이 2m인 길을 만들었더니 길의 넓이가 240.4m²가 되었습니다. 이 밭의 세로의 길이는 몇 m인지 구하세요.</p><svg viewBox=\"0.0 0.0 216.0 110.0\" style=\"width:100%;max-width:237px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"직사각형 모양의 밭과 그 둘레의 폭 2m인 길\"><rect x=\"46\" y=\"6\" width=\"164\" height=\"98\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><rect x=\"62\" y=\"22\" width=\"132\" height=\"66\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><text x=\"128.0\" y=\"55.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">밭</text><line x1=\"128.0\" y1=\"7.0\" x2=\"128.0\" y2=\"21.0\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polygon points=\"128.0,21.0 126.0,16.5 130.0,16.5\" style=\"fill:#222\"/><polygon points=\"128.0,7.0 130.0,11.5 126.0,11.5\" style=\"fill:#222\"/><line x1=\"128.0\" y1=\"89.0\" x2=\"128.0\" y2=\"103.0\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polygon points=\"128.0,103.0 126.0,98.5 130.0,98.5\" style=\"fill:#222\"/><polygon points=\"128.0,89.0 130.0,93.5 126.0,93.5\" style=\"fill:#222\"/><line x1=\"195.0\" y1=\"55.0\" x2=\"209.0\" y2=\"55.0\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polygon points=\"209.0,55.0 204.5,57.0 204.5,53.0\" style=\"fill:#222\"/><polygon points=\"195.0,55.0 199.5,53.0 199.5,57.0\" style=\"fill:#222\"/><line x1=\"47.0\" y1=\"32.0\" x2=\"61.0\" y2=\"32.0\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polygon points=\"61.0,32.0 56.5,34.0 56.5,30.0\" style=\"fill:#222\"/><polygon points=\"47.0,32.0 51.5,30.0 51.5,34.0\" style=\"fill:#222\"/><line x1=\"40\" y1=\"12\" x2=\"54.0\" y2=\"31\" style=\"fill:none;stroke:#222;stroke-width:0.8px\"/><text x=\"38.0\" y=\"10.0\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">2m</text></svg>",
    "answer": "18.7m",
    "solution": "<ol><li>밭의 세로를 □m라 하면 가로는 □×2m이고, 길을 포함한 큰 직사각형의 가로는 (□×2+4)m, 세로는 (□+4)m입니다.</li><li>길의 넓이는 큰 직사각형의 넓이에서 밭의 넓이를 뺀 것이므로 (□×2+4)×(□+4)-□×2×□=□×8+□×4+16=□×12+16입니다.</li><li>□×12+16=240.4에서 □×12=224.4, □=18.7입니다.</li><li>따라서 밭의 세로의 길이는 18.7m입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 그림과 같은 직사각형 모양의 밭이 있습니다. 이 밭의 가로의 길이는 세로의 길이의 4배이고 밭의 둘레에 그림과 같이 폭이 4m인 길을 만들었더니 길의 넓이가 688m²가 되었습니다. 이 밭의 세로의 길이는 몇 m인지 구하세요.</p><svg viewBox=\"0.0 0.0 260.0 88.0\" style=\"width:100%;max-width:286px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"직사각형 모양의 밭과 그 둘레의 폭 4m인 길\"><rect x=\"46\" y=\"6\" width=\"208\" height=\"76\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><rect x=\"62\" y=\"22\" width=\"176\" height=\"44\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><text x=\"150.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">밭</text><line x1=\"150.0\" y1=\"7.0\" x2=\"150.0\" y2=\"21.0\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polygon points=\"150.0,21.0 148.0,16.5 152.0,16.5\" style=\"fill:#222\"/><polygon points=\"150.0,7.0 152.0,11.5 148.0,11.5\" style=\"fill:#222\"/><line x1=\"150.0\" y1=\"67.0\" x2=\"150.0\" y2=\"81.0\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polygon points=\"150.0,81.0 148.0,76.5 152.0,76.5\" style=\"fill:#222\"/><polygon points=\"150.0,67.0 152.0,71.5 148.0,71.5\" style=\"fill:#222\"/><line x1=\"239.0\" y1=\"44.0\" x2=\"253.0\" y2=\"44.0\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polygon points=\"253.0,44.0 248.5,46.0 248.5,42.0\" style=\"fill:#222\"/><polygon points=\"239.0,44.0 243.5,42.0 243.5,46.0\" style=\"fill:#222\"/><line x1=\"47.0\" y1=\"32.0\" x2=\"61.0\" y2=\"32.0\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polygon points=\"61.0,32.0 56.5,34.0 56.5,30.0\" style=\"fill:#222\"/><polygon points=\"47.0,32.0 51.5,30.0 51.5,34.0\" style=\"fill:#222\"/><line x1=\"40\" y1=\"12\" x2=\"54.0\" y2=\"31\" style=\"fill:none;stroke:#222;stroke-width:0.8px\"/><text x=\"38.0\" y=\"10.0\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">4m</text></svg>",
    "answer": "15.6m",
    "solution": "<ol><li>밭의 세로를 □m라 하면 가로는 □×4m이고, 길을 포함한 큰 직사각형의 가로는 (□×4+8)m, 세로는 (□+8)m입니다.</li><li>길의 넓이는 큰 직사각형의 넓이에서 밭의 넓이를 뺀 것이므로 (□×4+8)×(□+8)-□×4×□=□×32+□×8+64=□×40+64입니다.</li><li>□×40+64=688에서 □×40=624, □=15.6입니다.</li><li>따라서 밭의 세로의 길이는 15.6m입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e4-mission-5": {
  "key": "silryeok61U3E4Mission5",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>일직선 위에 다섯 개의 점 ㄱ, ㄴ, ㄷ, ㄹ, ㅁ이 순서대로 있습니다. 선분 ㄱㄷ의 길이는 74.4cm, 선분 ㄴㄹ의 길이는 85.1cm, 선분 ㄱㅁ의 길이는 170.6cm이고, 선분 ㄹㅁ의 길이는 선분 ㄱㄴ의 길이보다 21.1cm가 더 깁니다. 이때 선분 ㄷㄹ의 길이는 몇 cm인지 구하세요.</p>",
    "answer": "42.9cm",
    "solution": "<ol><li>선분 ㄱㅁ=선분 ㄱㄴ+선분 ㄴㄹ+선분 ㄹㅁ이고, 선분 ㄹㅁ=선분 ㄱㄴ+21.1이므로 선분 ㄱㄴ×2+21.1+85.1=170.6입니다.</li><li>선분 ㄱㄴ×2=170.6-85.1-21.1=64.4이므로 선분 ㄱㄴ=32.2cm입니다.</li><li>선분 ㄴㄷ=선분 ㄱㄷ-선분 ㄱㄴ=74.4-32.2=42.2(cm)입니다.</li><li>선분 ㄷㄹ=선분 ㄴㄹ-선분 ㄴㄷ=85.1-42.2=42.9(cm)입니다.</li></ol>"
   },
   {
    "prompt": "<p>일직선 위에 다섯 개의 점 ㄱ, ㄴ, ㄷ, ㄹ, ㅁ이 순서대로 있습니다. 선분 ㄱㄷ의 길이는 62.1cm, 선분 ㄴㄹ의 길이는 85.2cm, 선분 ㄱㅁ의 길이는 153.6cm이고, 선분 ㄹㅁ의 길이는 선분 ㄱㄴ의 길이보다 17.6cm가 더 깁니다. 이때 선분 ㄷㄹ의 길이는 몇 cm인지 구하세요.</p>",
    "answer": "48.5cm",
    "solution": "<ol><li>선분 ㄱㅁ=선분 ㄱㄴ+선분 ㄴㄹ+선분 ㄹㅁ이고, 선분 ㄹㅁ=선분 ㄱㄴ+17.6이므로 선분 ㄱㄴ×2+17.6+85.2=153.6입니다.</li><li>선분 ㄱㄴ×2=153.6-85.2-17.6=50.8이므로 선분 ㄱㄴ=25.4cm입니다.</li><li>선분 ㄴㄷ=선분 ㄱㄷ-선분 ㄱㄴ=62.1-25.4=36.7(cm)입니다.</li><li>선분 ㄷㄹ=선분 ㄴㄹ-선분 ㄴㄷ=85.2-36.7=48.5(cm)입니다.</li></ol>"
   },
   {
    "prompt": "<p>일직선 위에 다섯 개의 점 ㄱ, ㄴ, ㄷ, ㄹ, ㅁ이 순서대로 있습니다. 선분 ㄱㄷ의 길이는 61.4cm, 선분 ㄴㄹ의 길이는 67.2cm, 선분 ㄱㅁ의 길이는 144.9cm이고, 선분 ㄹㅁ의 길이는 선분 ㄱㄴ의 길이보다 14.5cm가 더 깁니다. 이때 선분 ㄷㄹ의 길이는 몇 cm인지 구하세요.</p>",
    "answer": "37.4cm",
    "solution": "<ol><li>선분 ㄱㅁ=선분 ㄱㄴ+선분 ㄴㄹ+선분 ㄹㅁ이고, 선분 ㄹㅁ=선분 ㄱㄴ+14.5이므로 선분 ㄱㄴ×2+14.5+67.2=144.9입니다.</li><li>선분 ㄱㄴ×2=144.9-67.2-14.5=63.2이므로 선분 ㄱㄴ=31.6cm입니다.</li><li>선분 ㄴㄷ=선분 ㄱㄷ-선분 ㄱㄴ=61.4-31.6=29.8(cm)입니다.</li><li>선분 ㄷㄹ=선분 ㄴㄹ-선분 ㄴㄷ=67.2-29.8=37.4(cm)입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e4-mission-6": {
  "key": "silryeok61U3E4Mission6",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>14분 동안 25.76km를 가는 ㉮ 자동차가 출발한 지 5분 후에 ㉯ 자동차가 같은 지점에서 출발하여 ㉮ 자동차를 따라갑니다. ㉯ 자동차가 20분 후에 ㉮ 자동차를 따라잡았다면, ㉯ 자동차가 1분 동안 가는 거리는 얼마인가요?</p>",
    "answer": "2.3km",
    "solution": "<ol><li>㉮ 자동차는 1분 동안 25.76÷14=1.84(km)를 갑니다.</li><li>㉯ 자동차가 따라잡을 때까지 ㉮ 자동차는 5+20=25(분) 동안 1.84×25=46(km)를 갔습니다.</li><li>㉯ 자동차는 20분 동안 46km를 갔으므로 1분 동안 46÷20=2.3(km)를 갑니다.</li></ol>"
   },
   {
    "prompt": "<p>9분 동안 12.96km를 가는 ㉮ 자동차가 출발한 지 6분 후에 ㉯ 자동차가 같은 지점에서 출발하여 ㉮ 자동차를 따라갑니다. ㉯ 자동차가 18분 후에 ㉮ 자동차를 따라잡았다면, ㉯ 자동차가 1분 동안 가는 거리는 얼마인가요?</p>",
    "answer": "1.92km",
    "solution": "<ol><li>㉮ 자동차는 1분 동안 12.96÷9=1.44(km)를 갑니다.</li><li>㉯ 자동차가 따라잡을 때까지 ㉮ 자동차는 6+18=24(분) 동안 1.44×24=34.56(km)를 갔습니다.</li><li>㉯ 자동차는 18분 동안 34.56km를 갔으므로 1분 동안 34.56÷18=1.92(km)를 갑니다.</li></ol>"
   },
   {
    "prompt": "<p>11분 동안 18.15km를 가는 ㉮ 자동차가 출발한 지 3분 후에 ㉯ 자동차가 같은 지점에서 출발하여 ㉮ 자동차를 따라갑니다. ㉯ 자동차가 15분 후에 ㉮ 자동차를 따라잡았다면, ㉯ 자동차가 1분 동안 가는 거리는 얼마인가요?</p>",
    "answer": "1.98km",
    "solution": "<ol><li>㉮ 자동차는 1분 동안 18.15÷11=1.65(km)를 갑니다.</li><li>㉯ 자동차가 따라잡을 때까지 ㉮ 자동차는 3+15=18(분) 동안 1.65×18=29.7(km)를 갔습니다.</li><li>㉯ 자동차는 15분 동안 29.7km를 갔으므로 1분 동안 29.7÷15=1.98(km)를 갑니다.</li></ol>"
   }
  ]
 }
};
  root.HSE_SILRYEOK_POOLS = Object.assign(root.HSE_SILRYEOK_POOLS || {}, POOLS);
})(typeof window !== "undefined" ? window : globalThis);
