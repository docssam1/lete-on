// 2026-11-29: 6-1 실력 교재 검증 3문항(묶음 u4a). 키는 실력 원문 id(6-1s-…). pool[0]은 원문(황소수학 초등 실력 6-1), pool[1]·[2]는 같은 구조·다른 수.
// 형식: { key, resultContract, answerVisualRequired, pool: [{ prompt, answer, solution, answerVisual? } ×3] } — source-4-1-silryeok.js가 고정 3문항으로 낸다.
// u4a(비와 비율 앞부분): scratchpad poolwork-u4a/build.py로 만들고 poolwork-u4a/verify.py로 답을 독립 계산했다.
// 원문 오타 바로잡음: 예제 1-1 '파일 상자/파일 143개' → '과일', Mission 3(가격과 진하기) '20개의 들이' → '20개들이'.
(function (root) {
  "use strict";
  const POOLS = {
 "6-1s-u4-e1-example-1-1": {
  "key": "silryeok61U4E1Example11",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>과일 상자 안에 과일 143개가 들어 있습니다. 전체 과일 중 <span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 3\"><span>3</span><span>11</span></span>은 사과이고, <span class=\"math-fraction\" role=\"img\" aria-label=\"13분의 8\"><span>8</span><span>13</span></span>은 귤입니다. 상자 안에 든 귤 개수에 대한 사과 개수의 비를 구하세요.</p>",
    "answer": "39 : 88",
    "solution": "<ol><li>사과는 143×<span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 3\"><span>3</span><span>11</span></span>=39(개)입니다.</li><li>귤은 143×<span class=\"math-fraction\" role=\"img\" aria-label=\"13분의 8\"><span>8</span><span>13</span></span>=88(개)입니다.</li><li>귤 개수에 대한 사과 개수의 비는 (사과 개수) : (귤 개수)이므로 39 : 88입니다.</li></ol>"
   },
   {
    "prompt": "<p>과일 상자 안에 과일 91개가 들어 있습니다. 전체 과일 중 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 2\"><span>2</span><span>7</span></span>는 사과이고, <span class=\"math-fraction\" role=\"img\" aria-label=\"13분의 9\"><span>9</span><span>13</span></span>은 귤입니다. 상자 안에 든 귤 개수에 대한 사과 개수의 비를 구하세요.</p>",
    "answer": "26 : 63",
    "solution": "<ol><li>사과는 91×<span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 2\"><span>2</span><span>7</span></span>=26(개)입니다.</li><li>귤은 91×<span class=\"math-fraction\" role=\"img\" aria-label=\"13분의 9\"><span>9</span><span>13</span></span>=63(개)입니다.</li><li>귤 개수에 대한 사과 개수의 비는 (사과 개수) : (귤 개수)이므로 26 : 63입니다.</li></ol>"
   },
   {
    "prompt": "<p>과일 상자 안에 과일 165개가 들어 있습니다. 전체 과일 중 <span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 4\"><span>4</span><span>11</span></span>는 사과이고, <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 7\"><span>7</span><span>15</span></span>은 귤입니다. 상자 안에 든 귤 개수에 대한 사과 개수의 비를 구하세요.</p>",
    "answer": "60 : 77",
    "solution": "<ol><li>사과는 165×<span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 4\"><span>4</span><span>11</span></span>=60(개)입니다.</li><li>귤은 165×<span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 7\"><span>7</span><span>15</span></span>=77(개)입니다.</li><li>귤 개수에 대한 사과 개수의 비는 (사과 개수) : (귤 개수)이므로 60 : 77입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u4-e1-example-1-2": {
  "key": "silryeok61U4E1Example12",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>㉮에 대한 ㉯의 비율은 0.55이고, ㉯와 ㉰의 비율은 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 11\"><span>11</span><span>5</span></span>입니다. ㉰의 ㉮에 대한 비율을 분수로 나타내세요.</p>",
    "answer": "1/4",
    "solution": "<ol><li>㉮에 대한 ㉯의 비율이 0.55=<span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 11\"><span>11</span><span>20</span></span>이므로 ㉯=㉮×<span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 11\"><span>11</span><span>20</span></span>입니다.</li><li>㉯와 ㉰의 비율이 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 11\"><span>11</span><span>5</span></span>이므로 ㉯=㉰×<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 11\"><span>11</span><span>5</span></span>입니다.</li><li>㉰=㉯÷<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 11\"><span>11</span><span>5</span></span>=㉮×<span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 11\"><span>11</span><span>20</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 5\"><span>5</span><span>11</span></span>=㉮×<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>입니다.</li><li>따라서 ㉰의 ㉮에 대한 비율은 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>입니다.</li></ol>"
   },
   {
    "prompt": "<p>㉮에 대한 ㉯의 비율은 0.36이고, ㉯와 ㉰의 비율은 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 9\"><span>9</span><span>4</span></span>입니다. ㉰의 ㉮에 대한 비율을 분수로 나타내세요.</p>",
    "answer": "4/25",
    "solution": "<ol><li>㉮에 대한 ㉯의 비율이 0.36=<span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 9\"><span>9</span><span>25</span></span>이므로 ㉯=㉮×<span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 9\"><span>9</span><span>25</span></span>입니다.</li><li>㉯와 ㉰의 비율이 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 9\"><span>9</span><span>4</span></span>이므로 ㉯=㉰×<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 9\"><span>9</span><span>4</span></span>입니다.</li><li>㉰=㉯÷<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 9\"><span>9</span><span>4</span></span>=㉮×<span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 9\"><span>9</span><span>25</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 4\"><span>4</span><span>9</span></span>=㉮×<span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 4\"><span>4</span><span>25</span></span>입니다.</li><li>따라서 ㉰의 ㉮에 대한 비율은 <span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 4\"><span>4</span><span>25</span></span>입니다.</li></ol>"
   },
   {
    "prompt": "<p>㉮에 대한 ㉯의 비율은 0.48이고, ㉯와 ㉰의 비율은 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 8\"><span>8</span><span>5</span></span>입니다. ㉰의 ㉮에 대한 비율을 분수로 나타내세요.</p>",
    "answer": "3/10",
    "solution": "<ol><li>㉮에 대한 ㉯의 비율이 0.48=<span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 12\"><span>12</span><span>25</span></span>이므로 ㉯=㉮×<span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 12\"><span>12</span><span>25</span></span>입니다.</li><li>㉯와 ㉰의 비율이 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 8\"><span>8</span><span>5</span></span>이므로 ㉯=㉰×<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 8\"><span>8</span><span>5</span></span>입니다.</li><li>㉰=㉯÷<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 8\"><span>8</span><span>5</span></span>=㉮×<span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 12\"><span>12</span><span>25</span></span>×<span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span>=㉮×<span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 3\"><span>3</span><span>10</span></span>입니다.</li><li>따라서 ㉰의 ㉮에 대한 비율은 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 3\"><span>3</span><span>10</span></span>입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u4-e1-mission-1": {
  "key": "silryeok61U4E1Mission1",
  "resultContract": "multi-part",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음을 비로 나타내고, 비율을 분수와 소수로 각각 나타내세요.</p><ol class=\"source-subquestions\"><li>7과 5의 비</li><li>4에 대한 3의 비</li><li>6의 5에 대한 비</li></ol>",
    "answer": "(1) 7 : 5, 7/5(=1 2/5), 1.4 / (2) 3 : 4, 3/4, 0.75 / (3) 6 : 5, 6/5(=1 1/5), 1.2",
    "solution": "<ol><li>비 ■ : ▲에서 ■는 비교하는 양, ▲는 기준량이고, 비율은 (비교하는 양)÷(기준량)입니다.</li><li>(1) 7과 5의 비에서 비교하는 양은 7, 기준량은 5이므로 비는 7 : 5입니다. 비율은 7÷5=<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 7\"><span>7</span><span>5</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 5분의 2\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span>=1.4입니다.</li><li>(2) 4에 대한 3의 비에서 비교하는 양은 3, 기준량은 4이므로 비는 3 : 4입니다. 비율은 3÷4=<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>=0.75입니다.</li><li>(3) 6의 5에 대한 비에서 비교하는 양은 6, 기준량은 5이므로 비는 6 : 5입니다. 비율은 6÷5=<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 6\"><span>6</span><span>5</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 5분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span>=1.2입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음을 비로 나타내고, 비율을 분수와 소수로 각각 나타내세요.</p><ol class=\"source-subquestions\"><li>9와 4의 비</li><li>8에 대한 5의 비</li><li>7의 4에 대한 비</li></ol>",
    "answer": "(1) 9 : 4, 9/4(=2 1/4), 2.25 / (2) 5 : 8, 5/8, 0.625 / (3) 7 : 4, 7/4(=1 3/4), 1.75",
    "solution": "<ol><li>비 ■ : ▲에서 ■는 비교하는 양, ▲는 기준량이고, 비율은 (비교하는 양)÷(기준량)입니다.</li><li>(1) 9와 4의 비에서 비교하는 양은 9, 기준량은 4이므로 비는 9 : 4입니다. 비율은 9÷4=<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 9\"><span>9</span><span>4</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 4분의 1\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span>=2.25입니다.</li><li>(2) 8에 대한 5의 비에서 비교하는 양은 5, 기준량은 8이므로 비는 5 : 8입니다. 비율은 5÷8=<span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span>=0.625입니다.</li><li>(3) 7의 4에 대한 비에서 비교하는 양은 7, 기준량은 4이므로 비는 7 : 4입니다. 비율은 7÷4=<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 7\"><span>7</span><span>4</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 4분의 3\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span>=1.75입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음을 비로 나타내고, 비율을 분수와 소수로 각각 나타내세요.</p><ol class=\"source-subquestions\"><li>3과 8의 비</li><li>5에 대한 9의 비</li><li>11의 20에 대한 비</li></ol>",
    "answer": "(1) 3 : 8, 3/8, 0.375 / (2) 9 : 5, 9/5(=1 4/5), 1.8 / (3) 11 : 20, 11/20, 0.55",
    "solution": "<ol><li>비 ■ : ▲에서 ■는 비교하는 양, ▲는 기준량이고, 비율은 (비교하는 양)÷(기준량)입니다.</li><li>(1) 3과 8의 비에서 비교하는 양은 3, 기준량은 8이므로 비는 3 : 8입니다. 비율은 3÷8=<span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span>=0.375입니다.</li><li>(2) 5에 대한 9의 비에서 비교하는 양은 9, 기준량은 5이므로 비는 9 : 5입니다. 비율은 9÷5=<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 9\"><span>9</span><span>5</span></span>=<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1와 5분의 4\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span></span>=1.8입니다.</li><li>(3) 11의 20에 대한 비에서 비교하는 양은 11, 기준량은 20이므로 비는 11 : 20입니다. 비율은 11÷20=<span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 11\"><span>11</span><span>20</span></span>=0.55입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u4-e1-mission-4": {
  "key": "silryeok61U4E1Mission4",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>직사각형 ㄱㄴㄷㄹ의 넓이는 80cm²입니다. 이 직사각형을 선분 ㄹㅁ으로 나누면 ㉮와 ㉯의 넓이의 비율은 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 13\"><span>13</span><span>7</span></span>이 됩니다. 선분 ㅁㄷ의 길이는 몇 cm인지 구하세요.</p><svg viewBox=\"0 0 236 168\" style=\"width:100%;max-width:271px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"직사각형 ㄱㄴㄷㄹ을 선분 ㄹㅁ으로 ㉮와 ㉯로 나눈 그림, 세로 8cm\"><g style=\"font-family:inherit;fill:#222\"><rect x=\"62\" y=\"22\" width=\"150\" height=\"120.0\" style=\"fill:#d4d4d4;stroke:#222;stroke-width:1.4px\"/><line x1=\"212\" y1=\"22\" x2=\"107.0\" y2=\"142.0\" style=\"stroke:#222;stroke-width:1.3px\"/><path d=\"M 58 22 Q 36 82.0 58 142.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2.5\"/><text x=\"44\" y=\"87.0\" style=\"font-size:14px;text-anchor:end\">8cm</text><text x=\"55\" y=\"16\" style=\"font-size:14px;text-anchor:middle\">ㄱ</text><text x=\"221\" y=\"16\" style=\"font-size:14px;text-anchor:middle\">ㄹ</text><text x=\"55\" y=\"160.0\" style=\"font-size:14px;text-anchor:middle\">ㄴ</text><text x=\"221\" y=\"160.0\" style=\"font-size:14px;text-anchor:middle\">ㄷ</text><text x=\"107.0\" y=\"160.0\" style=\"font-size:14px;text-anchor:middle\">ㅁ</text><text x=\"115.5\" y=\"76.2\" style=\"font-size:14px;text-anchor:middle\">㉮</text><text x=\"177.0\" y=\"107.0\" style=\"font-size:14px;text-anchor:middle\">㉯</text></g></svg>",
    "answer": "7cm",
    "solution": "<ol><li>㉮와 ㉯의 넓이의 비율이 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 13\"><span>13</span><span>7</span></span>이므로 ㉮와 ㉯의 넓이의 비는 13 : 7입니다.</li><li>㉯의 넓이는 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 7\"><span>7</span><span>20</span></span>이므로 80×<span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 7\"><span>7</span><span>20</span></span>=28(cm²)입니다.</li><li>㉯는 밑변이 선분 ㅁㄷ, 높이가 8cm인 삼각형이므로 (선분 ㅁㄷ)×8÷2=28입니다.</li><li>따라서 선분 ㅁㄷ의 길이는 28×2÷8=7(cm)입니다.</li></ol>"
   },
   {
    "prompt": "<p>직사각형 ㄱㄴㄷㄹ의 넓이는 96cm²입니다. 이 직사각형을 선분 ㄹㅁ으로 나누면 ㉮와 ㉯의 넓이의 비율은 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 7\"><span>7</span><span>5</span></span>이 됩니다. 선분 ㅁㄷ의 길이는 몇 cm인지 구하세요.</p><svg viewBox=\"0 0 236 148\" style=\"width:100%;max-width:271px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"직사각형 ㄱㄴㄷㄹ을 선분 ㄹㅁ으로 ㉮와 ㉯로 나눈 그림, 세로 8cm\"><g style=\"font-family:inherit;fill:#222\"><rect x=\"62\" y=\"22\" width=\"150\" height=\"100.0\" style=\"fill:#d4d4d4;stroke:#222;stroke-width:1.4px\"/><line x1=\"212\" y1=\"22\" x2=\"87.0\" y2=\"122.0\" style=\"stroke:#222;stroke-width:1.3px\"/><path d=\"M 58 22 Q 36 72.0 58 122.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2.5\"/><text x=\"44\" y=\"77.0\" style=\"font-size:14px;text-anchor:end\">8cm</text><text x=\"55\" y=\"16\" style=\"font-size:14px;text-anchor:middle\">ㄱ</text><text x=\"221\" y=\"16\" style=\"font-size:14px;text-anchor:middle\">ㄹ</text><text x=\"55\" y=\"140.0\" style=\"font-size:14px;text-anchor:middle\">ㄴ</text><text x=\"221\" y=\"140.0\" style=\"font-size:14px;text-anchor:middle\">ㄷ</text><text x=\"87.0\" y=\"140.0\" style=\"font-size:14px;text-anchor:middle\">ㅁ</text><text x=\"113.2\" y=\"65.1\" style=\"font-size:14px;text-anchor:middle\">㉮</text><text x=\"170.3\" y=\"93.7\" style=\"font-size:14px;text-anchor:middle\">㉯</text></g></svg>",
    "answer": "10cm",
    "solution": "<ol><li>㉮와 ㉯의 넓이의 비율이 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 7\"><span>7</span><span>5</span></span>이므로 ㉮와 ㉯의 넓이의 비는 7 : 5입니다.</li><li>㉯의 넓이는 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 5\"><span>5</span><span>12</span></span>이므로 96×<span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 5\"><span>5</span><span>12</span></span>=40(cm²)입니다.</li><li>㉯는 밑변이 선분 ㅁㄷ, 높이가 8cm인 삼각형이므로 (선분 ㅁㄷ)×8÷2=40입니다.</li><li>따라서 선분 ㅁㄷ의 길이는 40×2÷8=10(cm)입니다.</li></ol>"
   },
   {
    "prompt": "<p>직사각형 ㄱㄴㄷㄹ의 넓이는 72cm²입니다. 이 직사각형을 선분 ㄹㅁ으로 나누면 ㉮와 ㉯의 넓이의 비율은 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 5\"><span>5</span><span>3</span></span>가 됩니다. 선분 ㅁㄷ의 길이는 몇 cm인지 구하세요.</p><svg viewBox=\"0 0 236 123\" style=\"width:100%;max-width:271px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"직사각형 ㄱㄴㄷㄹ을 선분 ㄹㅁ으로 ㉮와 ㉯로 나눈 그림, 세로 6cm\"><g style=\"font-family:inherit;fill:#222\"><rect x=\"62\" y=\"22\" width=\"150\" height=\"75.0\" style=\"fill:#d4d4d4;stroke:#222;stroke-width:1.4px\"/><line x1=\"212\" y1=\"22\" x2=\"99.5\" y2=\"97.0\" style=\"stroke:#222;stroke-width:1.3px\"/><path d=\"M 58 22 Q 36 59.5 58 97.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2.5\"/><text x=\"44\" y=\"64.5\" style=\"font-size:14px;text-anchor:end\">6cm</text><text x=\"55\" y=\"16\" style=\"font-size:14px;text-anchor:middle\">ㄱ</text><text x=\"221\" y=\"16\" style=\"font-size:14px;text-anchor:middle\">ㄹ</text><text x=\"55\" y=\"115.0\" style=\"font-size:14px;text-anchor:middle\">ㄴ</text><text x=\"221\" y=\"115.0\" style=\"font-size:14px;text-anchor:middle\">ㄷ</text><text x=\"99.5\" y=\"115.0\" style=\"font-size:14px;text-anchor:middle\">ㅁ</text><text x=\"114.5\" y=\"57.0\" style=\"font-size:14px;text-anchor:middle\">㉮</text><text x=\"174.5\" y=\"77.0\" style=\"font-size:14px;text-anchor:middle\">㉯</text></g></svg>",
    "answer": "9cm",
    "solution": "<ol><li>㉮와 ㉯의 넓이의 비율이 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 5\"><span>5</span><span>3</span></span>이므로 ㉮와 ㉯의 넓이의 비는 5 : 3입니다.</li><li>㉯의 넓이는 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span>이므로 72×<span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span>=27(cm²)입니다.</li><li>㉯는 밑변이 선분 ㅁㄷ, 높이가 6cm인 삼각형이므로 (선분 ㅁㄷ)×6÷2=27입니다.</li><li>따라서 선분 ㅁㄷ의 길이는 27×2÷6=9(cm)입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u4-e1-mission-5": {
  "key": "silryeok61U4E1Mission5",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 조건을 모두 만족하는 ㉰를 구하세요.</p><div style=\"border:1px solid #222;border-radius:8px;padding:6px 12px;margin:6px auto;max-width:330px\"><div>▸ ㉯에 대한 ㉮의 비율은 1.8입니다.</div><div>▸ ㉯는 ㉰의 0.45입니다.</div><div>▸ ㉮와 ㉰의 차는 38입니다.</div></div>",
    "answer": "200",
    "solution": "<ol><li>㉮=㉯×1.8, ㉯=㉰×0.45이므로 ㉮=㉰×0.45×1.8=㉰×0.81입니다.</li><li>㉮는 ㉰보다 작으므로 ㉰−㉮=㉰×(1−0.81)=㉰×0.19=38입니다.</li><li>따라서 ㉰=38÷0.19=200입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 조건을 모두 만족하는 ㉰를 구하세요.</p><div style=\"border:1px solid #222;border-radius:8px;padding:6px 12px;margin:6px auto;max-width:330px\"><div>▸ ㉯에 대한 ㉮의 비율은 1.5입니다.</div><div>▸ ㉯는 ㉰의 0.6입니다.</div><div>▸ ㉮와 ㉰의 차는 25입니다.</div></div>",
    "answer": "250",
    "solution": "<ol><li>㉮=㉯×1.5, ㉯=㉰×0.6이므로 ㉮=㉰×0.6×1.5=㉰×0.9입니다.</li><li>㉮는 ㉰보다 작으므로 ㉰−㉮=㉰×(1−0.9)=㉰×0.1=25입니다.</li><li>따라서 ㉰=25÷0.1=250입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 조건을 모두 만족하는 ㉰를 구하세요.</p><div style=\"border:1px solid #222;border-radius:8px;padding:6px 12px;margin:6px auto;max-width:330px\"><div>▸ ㉯에 대한 ㉮의 비율은 2.4입니다.</div><div>▸ ㉯는 ㉰의 0.25입니다.</div><div>▸ ㉮와 ㉰의 차는 56입니다.</div></div>",
    "answer": "140",
    "solution": "<ol><li>㉮=㉯×2.4, ㉯=㉰×0.25이므로 ㉮=㉰×0.25×2.4=㉰×0.6입니다.</li><li>㉮는 ㉰보다 작으므로 ㉰−㉮=㉰×(1−0.6)=㉰×0.4=56입니다.</li><li>따라서 ㉰=56÷0.4=140입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u4-e1-mission-6": {
  "key": "silryeok61U4E1Mission6",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>30명의 학생이 가위바위보를 합니다. 바위를 낸 학생이 7명이고 펼친 손가락 개수의 합은 모두 85개라고 합니다. 가위를 낸 학생 수에 대한 보를 낸 학생 수의 비율을 소수로 나타내세요.</p>",
    "answer": "1.3",
    "solution": "<ol><li>바위는 펼친 손가락이 0개, 가위는 2개, 보는 5개입니다.</li><li>가위나 보를 낸 학생은 30−7=23(명)입니다.</li><li>23명이 모두 가위를 냈다면 펼친 손가락은 23×2=46(개)입니다. 실제로는 85개이므로 85−46=39(개)가 더 많습니다.</li><li>가위를 보로 1명 바꿀 때마다 손가락이 3개씩 늘어나므로 보를 낸 학생은 39÷3=13(명), 가위를 낸 학생은 23−13=10(명)입니다.</li><li>따라서 가위를 낸 학생 수에 대한 보를 낸 학생 수의 비율은 13÷10=1.3입니다.</li></ol>"
   },
   {
    "prompt": "<p>25명의 학생이 가위바위보를 합니다. 바위를 낸 학생이 5명이고 펼친 손가락 개수의 합은 모두 76개라고 합니다. 가위를 낸 학생 수에 대한 보를 낸 학생 수의 비율을 소수로 나타내세요.</p>",
    "answer": "1.5",
    "solution": "<ol><li>바위는 펼친 손가락이 0개, 가위는 2개, 보는 5개입니다.</li><li>가위나 보를 낸 학생은 25−5=20(명)입니다.</li><li>20명이 모두 가위를 냈다면 펼친 손가락은 20×2=40(개)입니다. 실제로는 76개이므로 76−40=36(개)가 더 많습니다.</li><li>가위를 보로 1명 바꿀 때마다 손가락이 3개씩 늘어나므로 보를 낸 학생은 36÷3=12(명), 가위를 낸 학생은 20−12=8(명)입니다.</li><li>따라서 가위를 낸 학생 수에 대한 보를 낸 학생 수의 비율은 12÷8=1.5입니다.</li></ol>"
   },
   {
    "prompt": "<p>36명의 학생이 가위바위보를 합니다. 바위를 낸 학생이 11명이고 펼친 손가락 개수의 합은 모두 65개라고 합니다. 가위를 낸 학생 수에 대한 보를 낸 학생 수의 비율을 소수로 나타내세요.</p>",
    "answer": "0.25",
    "solution": "<ol><li>바위는 펼친 손가락이 0개, 가위는 2개, 보는 5개입니다.</li><li>가위나 보를 낸 학생은 36−11=25(명)입니다.</li><li>25명이 모두 가위를 냈다면 펼친 손가락은 25×2=50(개)입니다. 실제로는 65개이므로 65−50=15(개)가 더 많습니다.</li><li>가위를 보로 1명 바꿀 때마다 손가락이 3개씩 늘어나므로 보를 낸 학생은 15÷3=5(명), 가위를 낸 학생은 25−5=20(명)입니다.</li><li>따라서 가위를 낸 학생 수에 대한 보를 낸 학생 수의 비율은 5÷20=0.25입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u4-e2-example-2-1": {
  "key": "silryeok61U4E2Example21",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>넓이가 450m²인 밭에 채소를 심었습니다. 이 밭의 36%에는 콩을 심고, 나머지의 25%에는 고구마를 심었습니다. 콩도 고구마도 심지 않은 밭의 넓이는 몇 m²인가요?</p>",
    "answer": "216m²",
    "solution": "<ol><li>콩을 심은 밭은 450×0.36=162(m²)입니다.</li><li>나머지 밭은 450−162=288(m²)입니다.</li><li>고구마를 심은 밭은 나머지의 25%이므로 288×0.25=72(m²)입니다.</li><li>따라서 콩도 고구마도 심지 않은 밭은 288−72=216(m²)입니다.</li></ol>"
   },
   {
    "prompt": "<p>넓이가 600m²인 밭에 채소를 심었습니다. 이 밭의 45%에는 콩을 심고, 나머지의 40%에는 고구마를 심었습니다. 콩도 고구마도 심지 않은 밭의 넓이는 몇 m²인가요?</p>",
    "answer": "198m²",
    "solution": "<ol><li>콩을 심은 밭은 600×0.45=270(m²)입니다.</li><li>나머지 밭은 600−270=330(m²)입니다.</li><li>고구마를 심은 밭은 나머지의 40%이므로 330×0.4=132(m²)입니다.</li><li>따라서 콩도 고구마도 심지 않은 밭은 330−132=198(m²)입니다.</li></ol>"
   },
   {
    "prompt": "<p>넓이가 800m²인 밭에 채소를 심었습니다. 이 밭의 35%에는 콩을 심고, 나머지의 20%에는 고구마를 심었습니다. 콩도 고구마도 심지 않은 밭의 넓이는 몇 m²인가요?</p>",
    "answer": "416m²",
    "solution": "<ol><li>콩을 심은 밭은 800×0.35=280(m²)입니다.</li><li>나머지 밭은 800−280=520(m²)입니다.</li><li>고구마를 심은 밭은 나머지의 20%이므로 520×0.2=104(m²)입니다.</li><li>따라서 콩도 고구마도 심지 않은 밭은 520−104=416(m²)입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u4-e2-mission-4": {
  "key": "silryeok61U4E2Mission4",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>일기예보에서 눈이 온다고 예보한 날에 실제로 눈이 오는 비율은 75%이고 눈이 오지 않는다고 예보한 날에 눈이 오는 비율은 4%라고 합니다. 12월, 1월 두 달 동안 일기예보에서 눈이 온다고 예보한 날이 12일이라고 하면 실제로 눈이 온 날은 며칠인지 구하세요.</p>",
    "answer": "11일",
    "solution": "<ol><li>12월은 31일, 1월은 31일이므로 두 달은 31+31=62(일)입니다.</li><li>눈이 온다고 예보한 12일 중 실제로 눈이 온 날은 12×0.75=9(일)입니다.</li><li>눈이 오지 않는다고 예보한 날은 62−12=50(일)이고, 그중 눈이 온 날은 50×0.04=2(일)입니다.</li><li>따라서 실제로 눈이 온 날은 9+2=11(일)입니다.</li></ol>"
   },
   {
    "prompt": "<p>일기예보에서 눈이 온다고 예보한 날에 실제로 눈이 오는 비율은 75%이고 눈이 오지 않는다고 예보한 날에 눈이 오는 비율은 8%라고 합니다. 11월, 12월 두 달 동안 일기예보에서 눈이 온다고 예보한 날이 36일이라고 하면 실제로 눈이 온 날은 며칠인지 구하세요.</p>",
    "answer": "29일",
    "solution": "<ol><li>11월은 30일, 12월은 31일이므로 두 달은 30+31=61(일)입니다.</li><li>눈이 온다고 예보한 36일 중 실제로 눈이 온 날은 36×0.75=27(일)입니다.</li><li>눈이 오지 않는다고 예보한 날은 61−36=25(일)이고, 그중 눈이 온 날은 25×0.08=2(일)입니다.</li><li>따라서 실제로 눈이 온 날은 27+2=29(일)입니다.</li></ol>"
   },
   {
    "prompt": "<p>일기예보에서 눈이 온다고 예보한 날에 실제로 눈이 오는 비율은 75%이고 눈이 오지 않는다고 예보한 날에 눈이 오는 비율은 10%라고 합니다. 12월, 1월 두 달 동안 일기예보에서 눈이 온다고 예보한 날이 32일이라고 하면 실제로 눈이 온 날은 며칠인지 구하세요.</p>",
    "answer": "27일",
    "solution": "<ol><li>12월은 31일, 1월은 31일이므로 두 달은 31+31=62(일)입니다.</li><li>눈이 온다고 예보한 32일 중 실제로 눈이 온 날은 32×0.75=24(일)입니다.</li><li>눈이 오지 않는다고 예보한 날은 62−32=30(일)이고, 그중 눈이 온 날은 30×0.1=3(일)입니다.</li><li>따라서 실제로 눈이 온 날은 24+3=27(일)입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u4-e3-example-3-2": {
  "key": "silryeok61U4E3Example32",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>정기예금은 일정한 기간에 일정한 금액을 은행에 맡기고 이자를 받는 예금입니다. 가 은행과 나 은행에 예금한 돈과 예금한 기간, 받는 금액이 다음 표와 같다면 어느 은행의 월이율이 몇 % 더 높은가요? (단, 이자는 매달 일정합니다.)</p><table class=\"problem-table\"><thead><tr><th>은행</th><th>예금한 돈</th><th>예금한 기간</th><th>받는 금액</th></tr></thead><tbody><tr><th>가</th><td>90000원</td><td>5개월</td><td>91035원</td></tr><tr><th>나</th><td>60000원</td><td>1년</td><td>61512원</td></tr></tbody></table>",
    "answer": "가 은행, 0.02%",
    "solution": "<ol><li>가 은행: 이자는 91035−90000=1035(원)이고, 예금한 기간이 5개월이므로 한 달 이자는 1035÷5=207(원)입니다. 월이율은 207÷90000×100=0.23(%)입니다.</li><li>나 은행: 이자는 61512−60000=1512(원)이고, 예금한 기간이 1년=12개월이므로 한 달 이자는 1512÷12=126(원)입니다. 월이율은 126÷60000×100=0.21(%)입니다.</li><li>따라서 가 은행의 월이율이 0.23−0.21=0.02(%) 더 높습니다.</li></ol>"
   },
   {
    "prompt": "<p>정기예금은 일정한 기간에 일정한 금액을 은행에 맡기고 이자를 받는 예금입니다. 가 은행과 나 은행에 예금한 돈과 예금한 기간, 받는 금액이 다음 표와 같다면 어느 은행의 월이율이 몇 % 더 높은가요? (단, 이자는 매달 일정합니다.)</p><table class=\"problem-table\"><thead><tr><th>은행</th><th>예금한 돈</th><th>예금한 기간</th><th>받는 금액</th></tr></thead><tbody><tr><th>가</th><td>80000원</td><td>4개월</td><td>80800원</td></tr><tr><th>나</th><td>50000원</td><td>1년</td><td>51680원</td></tr></tbody></table>",
    "answer": "나 은행, 0.03%",
    "solution": "<ol><li>가 은행: 이자는 80800−80000=800(원)이고, 예금한 기간이 4개월이므로 한 달 이자는 800÷4=200(원)입니다. 월이율은 200÷80000×100=0.25(%)입니다.</li><li>나 은행: 이자는 51680−50000=1680(원)이고, 예금한 기간이 1년=12개월이므로 한 달 이자는 1680÷12=140(원)입니다. 월이율은 140÷50000×100=0.28(%)입니다.</li><li>따라서 나 은행의 월이율이 0.28−0.25=0.03(%) 더 높습니다.</li></ol>"
   },
   {
    "prompt": "<p>정기예금은 일정한 기간에 일정한 금액을 은행에 맡기고 이자를 받는 예금입니다. 가 은행과 나 은행에 예금한 돈과 예금한 기간, 받는 금액이 다음 표와 같다면 어느 은행의 월이율이 몇 % 더 높은가요? (단, 이자는 매달 일정합니다.)</p><table class=\"problem-table\"><thead><tr><th>은행</th><th>예금한 돈</th><th>예금한 기간</th><th>받는 금액</th></tr></thead><tbody><tr><th>가</th><td>120000원</td><td>6개월</td><td>122736원</td></tr><tr><th>나</th><td>70000원</td><td>1년 6개월</td><td>74410원</td></tr></tbody></table>",
    "answer": "가 은행, 0.03%",
    "solution": "<ol><li>가 은행: 이자는 122736−120000=2736(원)이고, 예금한 기간이 6개월이므로 한 달 이자는 2736÷6=456(원)입니다. 월이율은 456÷120000×100=0.38(%)입니다.</li><li>나 은행: 이자는 74410−70000=4410(원)이고, 예금한 기간이 1년 6개월=18개월이므로 한 달 이자는 4410÷18=245(원)입니다. 월이율은 245÷70000×100=0.35(%)입니다.</li><li>따라서 가 은행의 월이율이 0.38−0.35=0.03(%) 더 높습니다.</li></ol>"
   }
  ]
 },
 "6-1s-u4-e3-example-3-4": {
  "key": "silryeok61U4E3Example34",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>어느 공장에서 생산한 제품 한 개를 팔아서 얻는 이익금은 550원이고 불량품이 생겼을 경우에는 한 개당 450원의 손해가 발생한다고 합니다. 이 공장에서는 하루에 1500개의 제품을 생산하고 불량률이 5%라면 제품을 팔아서 얻는 이익금은 하루에 얼마인가요?</p>",
    "answer": "750000원",
    "solution": "<ol><li>불량품은 1500×0.05=75(개)이고, 팔 수 있는 제품은 1500−75=1425(개)입니다.</li><li>제품을 팔아서 얻는 이익금은 1425×550=783750(원)입니다.</li><li>불량품 때문에 생기는 손해는 75×450=33750(원)입니다.</li><li>따라서 하루 이익금은 783750−33750=750000(원)입니다.</li></ol>"
   },
   {
    "prompt": "<p>어느 공장에서 생산한 제품 한 개를 팔아서 얻는 이익금은 700원이고 불량품이 생겼을 경우에는 한 개당 300원의 손해가 발생한다고 합니다. 이 공장에서는 하루에 2000개의 제품을 생산하고 불량률이 4%라면 제품을 팔아서 얻는 이익금은 하루에 얼마인가요?</p>",
    "answer": "1320000원",
    "solution": "<ol><li>불량품은 2000×0.04=80(개)이고, 팔 수 있는 제품은 2000−80=1920(개)입니다.</li><li>제품을 팔아서 얻는 이익금은 1920×700=1344000(원)입니다.</li><li>불량품 때문에 생기는 손해는 80×300=24000(원)입니다.</li><li>따라서 하루 이익금은 1344000−24000=1320000(원)입니다.</li></ol>"
   },
   {
    "prompt": "<p>어느 공장에서 생산한 제품 한 개를 팔아서 얻는 이익금은 480원이고 불량품이 생겼을 경우에는 한 개당 520원의 손해가 발생한다고 합니다. 이 공장에서는 하루에 2500개의 제품을 생산하고 불량률이 8%라면 제품을 팔아서 얻는 이익금은 하루에 얼마인가요?</p>",
    "answer": "1000000원",
    "solution": "<ol><li>불량품은 2500×0.08=200(개)이고, 팔 수 있는 제품은 2500−200=2300(개)입니다.</li><li>제품을 팔아서 얻는 이익금은 2300×480=1104000(원)입니다.</li><li>불량품 때문에 생기는 손해는 200×520=104000(원)입니다.</li><li>따라서 하루 이익금은 1104000−104000=1000000(원)입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u4-e3-mission-5": {
  "key": "silryeok61U4E3Mission5",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>100만 원을 예금하고 6개월이 지났더니 원금과 이자의 합계가 109만 원이 되었습니다. 같은 이자율로 350만 원을 예금하고 몇 개월이 지났더니 원금과 이자의 합계가 4287500원이 되었다면 예금한 기간은 몇 개월인가요? (단, 매달 붙는 이자는 같습니다.)</p>",
    "answer": "15개월",
    "solution": "<ol><li>100만 원을 6개월 예금한 이자는 109만−100만=90000(원)이므로 한 달 이자는 90000÷6=15000(원)입니다.</li><li>월이율은 15000÷1000000×100=1.5(%)입니다.</li><li>350만 원을 예금하면 한 달 이자는 3500000×0.015=52500(원)입니다.</li><li>받은 이자는 4287500−3500000=787500(원)이므로 예금한 기간은 787500÷52500=15(개월)입니다.</li></ol>"
   },
   {
    "prompt": "<p>200만 원을 예금하고 5개월이 지났더니 원금과 이자의 합계가 212만 원이 되었습니다. 같은 이자율로 450만 원을 예금하고 몇 개월이 지났더니 원금과 이자의 합계가 4986000원이 되었다면 예금한 기간은 몇 개월인가요? (단, 매달 붙는 이자는 같습니다.)</p>",
    "answer": "9개월",
    "solution": "<ol><li>200만 원을 5개월 예금한 이자는 212만−200만=120000(원)이므로 한 달 이자는 120000÷5=24000(원)입니다.</li><li>월이율은 24000÷2000000×100=1.2(%)입니다.</li><li>450만 원을 예금하면 한 달 이자는 4500000×0.012=54000(원)입니다.</li><li>받은 이자는 4986000−4500000=486000(원)이므로 예금한 기간은 486000÷54000=9(개월)입니다.</li></ol>"
   },
   {
    "prompt": "<p>300만 원을 예금하고 4개월이 지났더니 원금과 이자의 합계가 306만 원이 되었습니다. 같은 이자율로 640만 원을 예금하고 몇 개월이 지났더니 원금과 이자의 합계가 6848000원이 되었다면 예금한 기간은 몇 개월인가요? (단, 매달 붙는 이자는 같습니다.)</p>",
    "answer": "14개월",
    "solution": "<ol><li>300만 원을 4개월 예금한 이자는 306만−300만=60000(원)이므로 한 달 이자는 60000÷4=15000(원)입니다.</li><li>월이율은 15000÷3000000×100=0.5(%)입니다.</li><li>640만 원을 예금하면 한 달 이자는 6400000×0.005=32000(원)입니다.</li><li>받은 이자는 6848000−6400000=448000(원)이므로 예금한 기간은 448000÷32000=14(개월)입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u4-e3-mission-6": {
  "key": "silryeok61U4E3Mission6",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>대호네 수학 학원에서는 수업 시간에 4문제짜리 쪽지시험을 봅니다. 지금까지 대호가 12번 본 시험의 정답률은 62.5%라고 합니다. 대호의 목표는 정답률 70% 이상입니다. 이번 학기 마지막까지 쪽지시험은 8번 남았는데 목표를 달성하려면 남은 32문제 중에서 틀린 문제는 몇 개 이하여야 하나요?</p>",
    "answer": "6개 이하",
    "solution": "<ol><li>지금까지 푼 문제는 4×12=48(문제)이고, 맞힌 문제는 48×0.625=30(개)입니다.</li><li>전체 문제는 48+32=80(문제)이므로 정답률 70% 이상이 되려면 80×0.7=56(개) 이상 맞혀야 합니다.</li><li>남은 32문제 중에서 56−30=26(개) 이상 맞혀야 합니다.</li><li>따라서 틀린 문제는 32−26=6(개) 이하여야 합니다.</li></ol>"
   },
   {
    "prompt": "<p>대호네 수학 학원에서는 수업 시간에 5문제짜리 쪽지시험을 봅니다. 지금까지 대호가 10번 본 시험의 정답률은 68%라고 합니다. 대호의 목표는 정답률 75% 이상입니다. 이번 학기 마지막까지 쪽지시험은 6번 남았는데 목표를 달성하려면 남은 30문제 중에서 틀린 문제는 몇 개 이하여야 하나요?</p>",
    "answer": "4개 이하",
    "solution": "<ol><li>지금까지 푼 문제는 5×10=50(문제)이고, 맞힌 문제는 50×0.68=34(개)입니다.</li><li>전체 문제는 50+30=80(문제)이므로 정답률 75% 이상이 되려면 80×0.75=60(개) 이상 맞혀야 합니다.</li><li>남은 30문제 중에서 60−34=26(개) 이상 맞혀야 합니다.</li><li>따라서 틀린 문제는 30−26=4(개) 이하여야 합니다.</li></ol>"
   },
   {
    "prompt": "<p>대호네 수학 학원에서는 수업 시간에 10문제짜리 쪽지시험을 봅니다. 지금까지 대호가 15번 본 시험의 정답률은 60%라고 합니다. 대호의 목표는 정답률 65% 이상입니다. 이번 학기 마지막까지 쪽지시험은 5번 남았는데 목표를 달성하려면 남은 50문제 중에서 틀린 문제는 몇 개 이하여야 하나요?</p>",
    "answer": "10개 이하",
    "solution": "<ol><li>지금까지 푼 문제는 10×15=150(문제)이고, 맞힌 문제는 150×0.6=90(개)입니다.</li><li>전체 문제는 150+50=200(문제)이므로 정답률 65% 이상이 되려면 200×0.65=130(개) 이상 맞혀야 합니다.</li><li>남은 50문제 중에서 130−90=40(개) 이상 맞혀야 합니다.</li><li>따라서 틀린 문제는 50−40=10(개) 이하여야 합니다.</li></ol>"
   }
  ]
 },
 "6-1s-u4-e4-exploration": {
  "key": "silryeok61U4E4Exploration",
  "resultContract": "multi-part",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<ol class=\"source-subquestions\"><li>어느 신발 가게에서 신발 한 켤레를 30000원에 사서 30%의 이익을 붙인 가격을 정가로 정하여 팔다가 정가의 10%를 할인하여 팔았습니다. 할인된 신발 한 켤레를 팔아서 얻은 이익금은 얼마인지 구하세요.</li><li>진하기가 20%인 소금물 200g과 10%인 소금물 300g을 섞은 후 이 중에서 소금물 150g을 사용했습니다. 사용한 소금물에 들어 있는 소금의 양은 몇 g인지 구하세요.</li></ol>",
    "answer": "(1) 5100원 / (2) 21g",
    "solution": "<ol><li>(1) 정가는 30000×1.3=39000(원)이고, 할인하여 판 가격은 39000×0.9=35100(원)입니다.</li><li>(1) 이익금은 35100−30000=5100(원)입니다.</li><li>(2) 소금의 양은 200×0.2=40(g), 300×0.1=30(g)이므로 섞은 소금물 500g에 소금이 70g 들어 있습니다.</li><li>(2) 섞은 소금물의 진하기는 70÷500×100=14(%)입니다.</li><li>(2) 사용한 소금물 150g에 들어 있는 소금은 150×0.14=21(g)입니다.</li></ol>"
   },
   {
    "prompt": "<ol class=\"source-subquestions\"><li>어느 신발 가게에서 신발 한 켤레를 40000원에 사서 25%의 이익을 붙인 가격을 정가로 정하여 팔다가 정가의 15%를 할인하여 팔았습니다. 할인된 신발 한 켤레를 팔아서 얻은 이익금은 얼마인지 구하세요.</li><li>진하기가 15%인 소금물 300g과 5%인 소금물 200g을 섞은 후 이 중에서 소금물 200g을 사용했습니다. 사용한 소금물에 들어 있는 소금의 양은 몇 g인지 구하세요.</li></ol>",
    "answer": "(1) 2500원 / (2) 22g",
    "solution": "<ol><li>(1) 정가는 40000×1.25=50000(원)이고, 할인하여 판 가격은 50000×0.85=42500(원)입니다.</li><li>(1) 이익금은 42500−40000=2500(원)입니다.</li><li>(2) 소금의 양은 300×0.15=45(g), 200×0.05=10(g)이므로 섞은 소금물 500g에 소금이 55g 들어 있습니다.</li><li>(2) 섞은 소금물의 진하기는 55÷500×100=11(%)입니다.</li><li>(2) 사용한 소금물 200g에 들어 있는 소금은 200×0.11=22(g)입니다.</li></ol>"
   },
   {
    "prompt": "<ol class=\"source-subquestions\"><li>어느 신발 가게에서 신발 한 켤레를 25000원에 사서 40%의 이익을 붙인 가격을 정가로 정하여 팔다가 정가의 20%를 할인하여 팔았습니다. 할인된 신발 한 켤레를 팔아서 얻은 이익금은 얼마인지 구하세요.</li><li>진하기가 12%인 소금물 250g과 6%인 소금물 350g을 섞은 후 이 중에서 소금물 200g을 사용했습니다. 사용한 소금물에 들어 있는 소금의 양은 몇 g인지 구하세요.</li></ol>",
    "answer": "(1) 3000원 / (2) 17g",
    "solution": "<ol><li>(1) 정가는 25000×1.4=35000(원)이고, 할인하여 판 가격은 35000×0.8=28000(원)입니다.</li><li>(1) 이익금은 28000−25000=3000(원)입니다.</li><li>(2) 소금의 양은 250×0.12=30(g), 350×0.06=21(g)이므로 섞은 소금물 600g에 소금이 51g 들어 있습니다.</li><li>(2) 섞은 소금물의 진하기는 51÷600×100=8.5(%)입니다.</li><li>(2) 사용한 소금물 200g에 들어 있는 소금은 200×0.085=17(g)입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u4-e4-example-4-1": {
  "key": "silryeok61U4E4Example41",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>어느 가게에서 20000원짜리 가방 150개를 사 왔습니다. 가방에 20%의 이익을 붙여 정가를 정하여 70개를 판매한 뒤 나머지 가방은 정가의 20%를 할인하여 모두 판매하였습니다. 이 가게에서 가방을 팔아서 얻은 이익금은 모두 얼마인가요?</p>",
    "answer": "216000원",
    "solution": "<ol><li>정가는 20000×1.2=24000(원)이므로 정가로 판 70개에서 얻은 이익금은 (24000−20000)×70=280000(원)입니다.</li><li>할인한 가격은 24000×0.8=19200(원)입니다.</li><li>할인하여 판 80개는 한 개에 20000−19200=800(원)씩 손해이므로 손해는 800×80=64000(원)입니다.</li><li>따라서 이익금은 모두 280000−64000=216000(원)입니다.</li></ol>"
   },
   {
    "prompt": "<p>어느 가게에서 30000원짜리 가방 120개를 사 왔습니다. 가방에 25%의 이익을 붙여 정가를 정하여 80개를 판매한 뒤 나머지 가방은 정가의 30%를 할인하여 모두 판매하였습니다. 이 가게에서 가방을 팔아서 얻은 이익금은 모두 얼마인가요?</p>",
    "answer": "450000원",
    "solution": "<ol><li>정가는 30000×1.25=37500(원)이므로 정가로 판 80개에서 얻은 이익금은 (37500−30000)×80=600000(원)입니다.</li><li>할인한 가격은 37500×0.7=26250(원)입니다.</li><li>할인하여 판 40개는 한 개에 30000−26250=3750(원)씩 손해이므로 손해는 3750×40=150000(원)입니다.</li><li>따라서 이익금은 모두 600000−150000=450000(원)입니다.</li></ol>"
   },
   {
    "prompt": "<p>어느 가게에서 12000원짜리 모자 200개를 사 왔습니다. 모자에 30%의 이익을 붙여 정가를 정하여 150개를 판매한 뒤 나머지 모자는 정가의 25%를 할인하여 모두 판매하였습니다. 이 가게에서 모자를 팔아서 얻은 이익금은 모두 얼마인가요?</p>",
    "answer": "525000원",
    "solution": "<ol><li>정가는 12000×1.3=15600(원)이므로 정가로 판 150개에서 얻은 이익금은 (15600−12000)×150=540000(원)입니다.</li><li>할인한 가격은 15600×0.75=11700(원)입니다.</li><li>할인하여 판 50개는 한 개에 12000−11700=300(원)씩 손해이므로 손해는 300×50=15000(원)입니다.</li><li>따라서 이익금은 모두 540000−15000=525000(원)입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u4-e4-mission-3": {
  "key": "silryeok61U4E4Mission3",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>20개들이 망고 한 상자의 원가는 20000원입니다. 15상자는 50%의 이익을 붙여서 모두 판매하였고, 5개의 상자에 들어 있던 망고는 한 개에 1800원씩 판매하고 있었으나 망고의 신선도가 떨어져 30개는 판매가의 40%를 할인하여 모두 판매하였습니다. 이 과일 가게에서 망고를 팔아 얻은 이익은 얼마인가요?</p>",
    "answer": "208400원",
    "solution": "<ol><li>사 온 망고는 15+5=20(상자)이므로 원가는 20000×20=400000(원)입니다.</li><li>15상자는 한 상자에 20000×1.5=30000(원)에 팔았으므로 450000원을 받았습니다.</li><li>5상자에는 망고가 20×5=100(개) 들어 있습니다. 70개는 1800원씩 받아 126000원, 할인한 30개는 1800×0.6=1080(원)씩 받아 32400원입니다.</li><li>판매한 금액은 모두 450000+126000+32400=608400(원)입니다.</li><li>따라서 이익은 608400−400000=208400(원)입니다.</li></ol>"
   },
   {
    "prompt": "<p>25개들이 사과 한 상자의 원가는 30000원입니다. 12상자는 40%의 이익을 붙여서 모두 판매하였고, 4개의 상자에 들어 있던 사과는 한 개에 1500원씩 판매하고 있었으나 사과의 신선도가 떨어져 40개는 판매가의 30%를 할인하여 모두 판매하였습니다. 이 과일 가게에서 사과를 팔아 얻은 이익은 얼마인가요?</p>",
    "answer": "156000원",
    "solution": "<ol><li>사 온 사과는 12+4=16(상자)이므로 원가는 30000×16=480000(원)입니다.</li><li>12상자는 한 상자에 30000×1.4=42000(원)에 팔았으므로 504000원을 받았습니다.</li><li>4상자에는 사과가 25×4=100(개) 들어 있습니다. 60개는 1500원씩 받아 90000원, 할인한 40개는 1500×0.7=1050(원)씩 받아 42000원입니다.</li><li>판매한 금액은 모두 504000+90000+42000=636000(원)입니다.</li><li>따라서 이익은 636000−480000=156000(원)입니다.</li></ol>"
   },
   {
    "prompt": "<p>15개들이 배 한 상자의 원가는 24000원입니다. 10상자는 25%의 이익을 붙여서 모두 판매하였고, 6개의 상자에 들어 있던 배는 한 개에 2000원씩 판매하고 있었으나 배의 신선도가 떨어져 25개는 판매가의 20%를 할인하여 모두 판매하였습니다. 이 과일 가게에서 배를 팔아 얻은 이익은 얼마인가요?</p>",
    "answer": "86000원",
    "solution": "<ol><li>사 온 배는 10+6=16(상자)이므로 원가는 24000×16=384000(원)입니다.</li><li>10상자는 한 상자에 24000×1.25=30000(원)에 팔았으므로 300000원을 받았습니다.</li><li>6상자에는 배가 15×6=90(개) 들어 있습니다. 65개는 2000원씩 받아 130000원, 할인한 25개는 2000×0.8=1600(원)씩 받아 40000원입니다.</li><li>판매한 금액은 모두 300000+130000+40000=470000(원)입니다.</li><li>따라서 이익은 470000−384000=86000(원)입니다.</li></ol>"
   }
  ]
 }
};
  root.HSE_SILRYEOK_POOLS = Object.assign(root.HSE_SILRYEOK_POOLS || {}, POOLS);
})(typeof window !== "undefined" ? window : globalThis);
