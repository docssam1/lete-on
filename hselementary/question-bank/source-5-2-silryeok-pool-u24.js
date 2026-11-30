// 2026-11-29: 5-2 실력 교재 검증 3문항(묶음 u24: 2단원 분수의 곱셈 + 4단원 소수의 곱셈). 키는 실력 원문 id(5-2s-…). pool[0]은 원문(황소수학 초등 실력 5-2), pool[1]·[2]는 같은 구조·다른 수.
// 형식: { key, resultContract, answerVisualRequired, pool: [{ prompt, answer, solution, answerVisual? } ×3] } — source-4-1-silryeok.js가 고정 3문항으로 낸다.
// 생성: scratchpad poolwork-u24/build.py(그림은 수치로 계산해 그린 SVG), 답 검증: verify.py(분수·소수 직접 계산).
(function (root) {
  "use strict";
  const POOLS = {
 "5-2s-u2-e1-mission-6": {
  "key": "silryeok52U2E1Mission6",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>진분수 <span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 5\"><span>5</span><span>㉠</span></span>에 231을 곱하였더니 두 자리 자연수가 되었습니다. ㉠에 알맞은 자연수를 모두 구하세요.</p>",
    "answer": "15, 21, 33, 35, 55, 77, 105",
    "solution": "<ol><li><span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 5\"><span>5</span><span>㉠</span></span> × 231 = <span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 1155\"><span>1155</span><span>㉠</span></span>이므로 1155÷㉠이 두 자리 자연수가 되어야 합니다.</li><li>1155 = 3×5×7×11이므로 1155의 약수는 1, 3, 5, 7, 11, 15, 21, 33, 35, 55, 77, 105, 165, 231, 385, 1155입니다.</li><li>1155÷㉠이 10 이상 99 이하가 되는 약수를 고르고, <span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 5\"><span>5</span><span>㉠</span></span>가 진분수이므로 ㉠은 5보다 커야 합니다.</li><li>1155÷15 = 77, 1155÷21 = 55, 1155÷33 = 35, 1155÷35 = 33, 1155÷55 = 21, 1155÷77 = 15, 1155÷105 = 11이므로 ㉠에 알맞은 자연수는 15, 21, 33, 35, 55, 77, 105입니다.</li></ol>"
   },
   {
    "prompt": "<p>진분수 <span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 3\"><span>3</span><span>㉠</span></span>에 175를 곱하였더니 두 자리 자연수가 되었습니다. ㉠에 알맞은 자연수를 모두 구하세요.</p>",
    "answer": "7, 15, 21, 25, 35",
    "solution": "<ol><li><span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 3\"><span>3</span><span>㉠</span></span> × 175 = <span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 525\"><span>525</span><span>㉠</span></span>이므로 525÷㉠이 두 자리 자연수가 되어야 합니다.</li><li>525 = 3×5×5×7이므로 525의 약수는 1, 3, 5, 7, 15, 21, 25, 35, 75, 105, 175, 525입니다.</li><li>525÷㉠이 10 이상 99 이하가 되는 약수를 고르고, <span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 3\"><span>3</span><span>㉠</span></span>가 진분수이므로 ㉠은 3보다 커야 합니다.</li><li>525÷7 = 75, 525÷15 = 35, 525÷21 = 25, 525÷25 = 21, 525÷35 = 15이므로 ㉠에 알맞은 자연수는 7, 15, 21, 25, 35입니다.</li></ol>"
   },
   {
    "prompt": "<p>진분수 <span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 4\"><span>4</span><span>㉠</span></span>에 187을 곱하였더니 두 자리 자연수가 되었습니다. ㉠에 알맞은 자연수를 모두 구하세요.</p>",
    "answer": "11, 17, 22, 34, 44, 68",
    "solution": "<ol><li><span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 4\"><span>4</span><span>㉠</span></span> × 187 = <span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 748\"><span>748</span><span>㉠</span></span>이므로 748÷㉠이 두 자리 자연수가 되어야 합니다.</li><li>748 = 2×2×11×17이므로 748의 약수는 1, 2, 4, 11, 17, 22, 34, 44, 68, 187, 374, 748입니다.</li><li>748÷㉠이 10 이상 99 이하가 되는 약수를 고르고, <span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 4\"><span>4</span><span>㉠</span></span>가 진분수이므로 ㉠은 4보다 커야 합니다.</li><li>748÷11 = 68, 748÷17 = 44, 748÷22 = 34, 748÷34 = 22, 748÷44 = 17, 748÷68 = 11이므로 ㉠에 알맞은 자연수는 11, 17, 22, 34, 44, 68입니다.</li></ol>"
   }
  ]
 },
 "5-2s-u2-e2-example-2-2": {
  "key": "silryeok52U2E2Example22",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>태임이네 학교 전체 학생의 <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 4\"><span>4</span><span>9</span></span>가 여학생입니다. 남학생의 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>는 안경을 썼고, 그중 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span>는 초등학교에 입학한 후부터 안경을 썼다고 합니다. 초등학교에 입학한 후부터 안경을 쓴 남학생은 전체의 몇 분의 몇인지 구하세요.</p>",
    "answer": "5/36",
    "solution": "<ol><li>남학생은 전체의 1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 4\"><span>4</span><span>9</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 5\"><span>5</span><span>9</span></span>입니다.</li><li>안경을 쓴 남학생은 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 5\"><span>5</span><span>9</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 2\"><span>2</span><span>9</span></span>입니다.</li><li>그중 초등학교에 입학한 후부터 안경을 쓴 남학생은 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 2\"><span>2</span><span>9</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"36분의 5\"><span>5</span><span>36</span></span>입니다.</li></ol>"
   },
   {
    "prompt": "<p>서윤이네 학교 전체 학생의 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span>이 여학생입니다. 남학생의 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span>은 안경을 썼고, 그중 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>는 초등학교에 입학한 후부터 안경을 썼다고 합니다. 초등학교에 입학한 후부터 안경을 쓴 남학생은 전체의 몇 분의 몇인지 구하세요.</p>",
    "answer": "1/7",
    "solution": "<ol><li>남학생은 전체의 1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 4\"><span>4</span><span>7</span></span>입니다.</li><li>안경을 쓴 남학생은 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 4\"><span>4</span><span>7</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"14분의 3\"><span>3</span><span>14</span></span>입니다.</li><li>그중 초등학교에 입학한 후부터 안경을 쓴 남학생은 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"14분의 3\"><span>3</span><span>14</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 1\"><span>1</span><span>7</span></span>입니다.</li></ol>"
   },
   {
    "prompt": "<p>민재네 학교 전체 학생의 <span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 5\"><span>5</span><span>11</span></span>가 여학생입니다. 남학생의 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>은 안경을 썼고, 그중 <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 4\"><span>4</span><span>9</span></span>는 초등학교에 입학한 후부터 안경을 썼다고 합니다. 초등학교에 입학한 후부터 안경을 쓴 남학생은 전체의 몇 분의 몇인지 구하세요.</p>",
    "answer": "2/11",
    "solution": "<ol><li>남학생은 전체의 1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 5\"><span>5</span><span>11</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 6\"><span>6</span><span>11</span></span>입니다.</li><li>안경을 쓴 남학생은 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 6\"><span>6</span><span>11</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"22분의 9\"><span>9</span><span>22</span></span>입니다.</li><li>그중 초등학교에 입학한 후부터 안경을 쓴 남학생은 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"22분의 9\"><span>9</span><span>22</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 4\"><span>4</span><span>9</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 2\"><span>2</span><span>11</span></span>입니다.</li></ol>"
   }
  ]
 },
 "5-2s-u2-e2-mission-2": {
  "key": "silryeok52U2E2Mission2",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>태극기의 세로는 가로의 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>입니다. 태극기의 가로가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 7분의 4\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 4\"><span>4</span><span>7</span></span></span> m일 때 태극기의 넓이는 몇 m²인지 구하세요.</p>",
    "answer": "4 20/49 m²",
    "solution": "<ol><li>세로는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 7분의 4\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 4\"><span>4</span><span>7</span></span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 18\"><span>18</span><span>7</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 7분의 5\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 5\"><span>5</span><span>7</span></span></span> (m)입니다.</li><li>넓이는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 7분의 4\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 4\"><span>4</span><span>7</span></span></span> × <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 7분의 5\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 5\"><span>5</span><span>7</span></span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 18\"><span>18</span><span>7</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 12\"><span>12</span><span>7</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 49분의 20\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"49분의 20\"><span>20</span><span>49</span></span></span> (m²)입니다.</li></ol>"
   },
   {
    "prompt": "<p>태극기의 세로는 가로의 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>입니다. 태극기의 가로가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 5분의 3\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span></span> m일 때 태극기의 넓이는 몇 m²인지 구하세요.</p>",
    "answer": "8 16/25 m²",
    "solution": "<ol><li>세로는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 5분의 3\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 18\"><span>18</span><span>5</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 5분의 2\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span> (m)입니다.</li><li>넓이는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 5분의 3\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span></span> × <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 5분의 2\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 18\"><span>18</span><span>5</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 12\"><span>12</span><span>5</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"8과 25분의 16\"><span>8</span><span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 16\"><span>16</span><span>25</span></span></span> (m²)입니다.</li></ol>"
   },
   {
    "prompt": "<p>태극기의 세로는 가로의 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>입니다. 태극기의 가로가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 8분의 7\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 7\"><span>7</span><span>8</span></span></span> m일 때 태극기의 넓이는 몇 m²인지 구하세요.</p>",
    "answer": "2 11/32 m²",
    "solution": "<ol><li>세로는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 8분의 7\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 7\"><span>7</span><span>8</span></span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 15\"><span>15</span><span>8</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 4분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span> (m)입니다.</li><li>넓이는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 8분의 7\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 7\"><span>7</span><span>8</span></span></span> × <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 4분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 15\"><span>15</span><span>8</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 5\"><span>5</span><span>4</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 32분의 11\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"32분의 11\"><span>11</span><span>32</span></span></span> (m²)입니다.</li></ol>"
   }
  ]
 },
 "5-2s-u2-e2-mission-3": {
  "key": "silryeok52U2E2Mission3",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음을 계산하세요.</p><p>(1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>) × (1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>) × (1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 3\"><span>3</span><span>6</span></span>) × … × (1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"49분의 3\"><span>3</span><span>49</span></span>) × (1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"50분의 3\"><span>3</span><span>50</span></span>)</p>",
    "answer": "1/19600",
    "solution": "<ol><li>괄호 안을 각각 계산하면 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 3\"><span>3</span><span>6</span></span> × … × <span class=\"math-fraction\" role=\"img\" aria-label=\"49분의 46\"><span>46</span><span>49</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"50분의 47\"><span>47</span><span>50</span></span>입니다.</li><li>분자는 1부터 47까지, 분모는 4부터 50까지 1씩 커지므로 분자와 분모에 함께 있는 4부터 47까지의 수가 모두 약분됩니다.</li><li>남는 것은 분자의 1×2×3과 분모의 48×49×50이므로 계산 결과는 <span class=\"math-fraction\" role=\"img\" aria-label=\"117600분의 6\"><span>6</span><span>117600</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"19600분의 1\"><span>1</span><span>19600</span></span>입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음을 계산하세요.</p><p>(1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>) × (1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 2\"><span>2</span><span>4</span></span>) × (1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>) × … × (1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"39분의 2\"><span>2</span><span>39</span></span>) × (1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"40분의 2\"><span>2</span><span>40</span></span>)</p>",
    "answer": "1/780",
    "solution": "<ol><li>괄호 안을 각각 계산하면 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 2\"><span>2</span><span>4</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span> × … × <span class=\"math-fraction\" role=\"img\" aria-label=\"39분의 37\"><span>37</span><span>39</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"40분의 38\"><span>38</span><span>40</span></span>입니다.</li><li>분자는 1부터 38까지, 분모는 3부터 40까지 1씩 커지므로 분자와 분모에 함께 있는 3부터 38까지의 수가 모두 약분됩니다.</li><li>남는 것은 분자의 1×2와 분모의 39×40이므로 계산 결과는 <span class=\"math-fraction\" role=\"img\" aria-label=\"1560분의 2\"><span>2</span><span>1560</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"780분의 1\"><span>1</span><span>780</span></span>입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음을 계산하세요.</p><p>(1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span>) × (1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 4\"><span>4</span><span>6</span></span>) × (1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 4\"><span>4</span><span>7</span></span>) × … × (1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"23분의 4\"><span>4</span><span>23</span></span>) × (1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"24분의 4\"><span>4</span><span>24</span></span>)</p>",
    "answer": "1/10626",
    "solution": "<ol><li>괄호 안을 각각 계산하면 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 2\"><span>2</span><span>6</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span> × … × <span class=\"math-fraction\" role=\"img\" aria-label=\"23분의 19\"><span>19</span><span>23</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"24분의 20\"><span>20</span><span>24</span></span>입니다.</li><li>분자는 1부터 20까지, 분모는 5부터 24까지 1씩 커지므로 분자와 분모에 함께 있는 5부터 20까지의 수가 모두 약분됩니다.</li><li>남는 것은 분자의 1×2×3×4와 분모의 21×22×23×24이므로 계산 결과는 <span class=\"math-fraction\" role=\"img\" aria-label=\"255024분의 24\"><span>24</span><span>255024</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"10626분의 1\"><span>1</span><span>10626</span></span>입니다.</li></ol>"
   }
  ]
 },
 "5-2s-u2-e2-mission-4": {
  "key": "silryeok52U2E2Mission4",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음은 대각선이 각각 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 7분의 1\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 1\"><span>1</span><span>7</span></span></span> cm인 정사각형을 겹쳐 놓은 것입니다. 전체 도형의 넓이를 구하세요.</p><svg viewBox=\"0 0 265 190\" style=\"width:100%;max-width:265px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"대각선을 가로와 세로로 놓은 크기가 같은 두 정사각형이 한 정사각형의 꼭짓점이 다른 정사각형의 대각선의 교점에 오도록 겹쳐 있는 그림\"><g fill=\"none\" stroke=\"#222\" stroke-linejoin=\"round\"><polygon points=\"20,95 95,20 170,95 95,170\" stroke-width=\"1.6\"/><polygon points=\"95,95 170,20 245,95 170,170\" stroke-width=\"1.6\"/><g stroke-width=\"1.1\" stroke-dasharray=\"2.5 2.5\"><line x1=\"20\" y1=\"95\" x2=\"95\" y2=\"95\"/><line x1=\"95\" y1=\"20\" x2=\"95\" y2=\"170\"/><line x1=\"170\" y1=\"95\" x2=\"245\" y2=\"95\"/><line x1=\"170\" y1=\"20\" x2=\"170\" y2=\"170\"/></g><line x1=\"95\" y1=\"95\" x2=\"170\" y2=\"95\" stroke-width=\"1.6\"/></g></svg>",
    "answer": "23 1/7 cm²",
    "solution": "<ol><li>정사각형 한 개의 넓이는 (대각선) × (대각선) ÷ 2 = <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 36\"><span>36</span><span>7</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 36\"><span>36</span><span>7</span></span> ÷ 2 = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"13과 49분의 11\"><span>13</span><span class=\"math-fraction\" role=\"img\" aria-label=\"49분의 11\"><span>11</span><span>49</span></span></span> (cm²)입니다.</li><li>한 정사각형의 꼭짓점이 다른 정사각형의 대각선의 교점에 있으므로, 겹친 부분은 대각선의 길이가 정사각형 대각선의 절반인 정사각형입니다. 따라서 겹친 부분의 넓이는 한 정사각형 넓이의 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>인 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"13과 49분의 11\"><span>13</span><span class=\"math-fraction\" role=\"img\" aria-label=\"49분의 11\"><span>11</span><span>49</span></span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 49분의 15\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"49분의 15\"><span>15</span><span>49</span></span></span> (cm²)입니다.</li><li>전체 도형의 넓이는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"13과 49분의 11\"><span>13</span><span class=\"math-fraction\" role=\"img\" aria-label=\"49분의 11\"><span>11</span><span>49</span></span></span> × 2 − <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 49분의 15\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"49분의 15\"><span>15</span><span>49</span></span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"23과 7분의 1\"><span>23</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 1\"><span>1</span><span>7</span></span></span> (cm²)입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음은 대각선이 각각 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 7분의 3\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span></span> cm인 정사각형을 겹쳐 놓은 것입니다. 전체 도형의 넓이를 구하세요.</p><svg viewBox=\"0 0 265 190\" style=\"width:100%;max-width:265px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"대각선을 가로와 세로로 놓은 크기가 같은 두 정사각형이 한 정사각형의 꼭짓점이 다른 정사각형의 대각선의 교점에 오도록 겹쳐 있는 그림\"><g fill=\"none\" stroke=\"#222\" stroke-linejoin=\"round\"><polygon points=\"20,95 95,20 170,95 95,170\" stroke-width=\"1.6\"/><polygon points=\"95,95 170,20 245,95 170,170\" stroke-width=\"1.6\"/><g stroke-width=\"1.1\" stroke-dasharray=\"2.5 2.5\"><line x1=\"20\" y1=\"95\" x2=\"95\" y2=\"95\"/><line x1=\"95\" y1=\"20\" x2=\"95\" y2=\"170\"/><line x1=\"170\" y1=\"95\" x2=\"245\" y2=\"95\"/><line x1=\"170\" y1=\"20\" x2=\"170\" y2=\"170\"/></g><line x1=\"95\" y1=\"95\" x2=\"170\" y2=\"95\" stroke-width=\"1.6\"/></g></svg>",
    "answer": "10 2/7 cm²",
    "solution": "<ol><li>정사각형 한 개의 넓이는 (대각선) × (대각선) ÷ 2 = <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 24\"><span>24</span><span>7</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 24\"><span>24</span><span>7</span></span> ÷ 2 = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 49분의 43\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"49분의 43\"><span>43</span><span>49</span></span></span> (cm²)입니다.</li><li>한 정사각형의 꼭짓점이 다른 정사각형의 대각선의 교점에 있으므로, 겹친 부분은 대각선의 길이가 정사각형 대각선의 절반인 정사각형입니다. 따라서 겹친 부분의 넓이는 한 정사각형 넓이의 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>인 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 49분의 43\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"49분의 43\"><span>43</span><span>49</span></span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 49분의 23\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"49분의 23\"><span>23</span><span>49</span></span></span> (cm²)입니다.</li><li>전체 도형의 넓이는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 49분의 43\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"49분의 43\"><span>43</span><span>49</span></span></span> × 2 − <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 49분의 23\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"49분의 23\"><span>23</span><span>49</span></span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"10과 7분의 2\"><span>10</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 2\"><span>2</span><span>7</span></span></span> (cm²)입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음은 대각선이 각각 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"6과 3분의 2\"><span>6</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span> cm인 정사각형을 겹쳐 놓은 것입니다. 전체 도형의 넓이를 구하세요.</p><svg viewBox=\"0 0 265 190\" style=\"width:100%;max-width:265px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"대각선을 가로와 세로로 놓은 크기가 같은 두 정사각형이 한 정사각형의 꼭짓점이 다른 정사각형의 대각선의 교점에 오도록 겹쳐 있는 그림\"><g fill=\"none\" stroke=\"#222\" stroke-linejoin=\"round\"><polygon points=\"20,95 95,20 170,95 95,170\" stroke-width=\"1.6\"/><polygon points=\"95,95 170,20 245,95 170,170\" stroke-width=\"1.6\"/><g stroke-width=\"1.1\" stroke-dasharray=\"2.5 2.5\"><line x1=\"20\" y1=\"95\" x2=\"95\" y2=\"95\"/><line x1=\"95\" y1=\"20\" x2=\"95\" y2=\"170\"/><line x1=\"170\" y1=\"95\" x2=\"245\" y2=\"95\"/><line x1=\"170\" y1=\"20\" x2=\"170\" y2=\"170\"/></g><line x1=\"95\" y1=\"95\" x2=\"170\" y2=\"95\" stroke-width=\"1.6\"/></g></svg>",
    "answer": "38 8/9 cm²",
    "solution": "<ol><li>정사각형 한 개의 넓이는 (대각선) × (대각선) ÷ 2 = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 20\"><span>20</span><span>3</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 20\"><span>20</span><span>3</span></span> ÷ 2 = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"22와 9분의 2\"><span>22</span><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 2\"><span>2</span><span>9</span></span></span> (cm²)입니다.</li><li>한 정사각형의 꼭짓점이 다른 정사각형의 대각선의 교점에 있으므로, 겹친 부분은 대각선의 길이가 정사각형 대각선의 절반인 정사각형입니다. 따라서 겹친 부분의 넓이는 한 정사각형 넓이의 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>인 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"22와 9분의 2\"><span>22</span><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 2\"><span>2</span><span>9</span></span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 9분의 5\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 5\"><span>5</span><span>9</span></span></span> (cm²)입니다.</li><li>전체 도형의 넓이는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"22와 9분의 2\"><span>22</span><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 2\"><span>2</span><span>9</span></span></span> × 2 − <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 9분의 5\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 5\"><span>5</span><span>9</span></span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"38과 9분의 8\"><span>38</span><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 8\"><span>8</span><span>9</span></span></span> (cm²)입니다.</li></ol>"
   }
  ]
 },
 "5-2s-u2-e2-mission-6": {
  "key": "silryeok52U2E2Mission6",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>지구 전체 넓이의 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 7\"><span>7</span><span>10</span></span>은 바다이고, 바다의 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 4\"><span>4</span><span>7</span></span>는 남반구에 있습니다. 북반구의 육지 넓이는 지구 전체 넓이의 몇 분의 몇인가요? (지구를 반으로 나누었을 때 북쪽을 북반구, 남쪽을 남반구라 합니다.)</p>",
    "answer": "1/5",
    "solution": "<ol><li>남반구에 있는 바다는 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 7\"><span>7</span><span>10</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 4\"><span>4</span><span>7</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>입니다.</li><li>북반구에 있는 바다는 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 7\"><span>7</span><span>10</span></span> − <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 3\"><span>3</span><span>10</span></span>입니다.</li><li>북반구는 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span>이므로 북반구의 육지 넓이는 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span> − <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 3\"><span>3</span><span>10</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span>입니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 공원 전체 넓이의 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span>는 잔디밭이고, 잔디밭의 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>은 동쪽에 있습니다. 서쪽의 잔디밭이 아닌 부분의 넓이는 공원 전체 넓이의 몇 분의 몇인가요? (공원을 반으로 나누었을 때 동쪽 절반을 동쪽, 서쪽 절반을 서쪽이라 합니다.)</p>",
    "answer": "1/4",
    "solution": "<ol><li>동쪽에 있는 잔디밭은 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span>입니다.</li><li>서쪽에 있는 잔디밭은 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span> − <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>입니다.</li><li>서쪽은 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span>이므로 서쪽의 잔디밭이 아닌 부분의 넓이는 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span> − <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>입니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 농장 전체 넓이의 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>은 밭이고, 밭의 <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 4\"><span>4</span><span>9</span></span>는 북쪽에 있습니다. 남쪽의 밭이 아닌 부분의 넓이는 농장 전체 넓이의 몇 분의 몇인가요? (농장을 반으로 나누었을 때 북쪽 절반을 북쪽, 남쪽 절반을 남쪽이라 합니다.)</p>",
    "answer": "1/12",
    "solution": "<ol><li>북쪽에 있는 밭은 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 4\"><span>4</span><span>9</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span>입니다.</li><li>남쪽에 있는 밭은 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span> − <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 5\"><span>5</span><span>12</span></span>입니다.</li><li>남쪽은 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span>이므로 남쪽의 밭이 아닌 부분의 넓이는 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span> − <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 5\"><span>5</span><span>12</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 1\"><span>1</span><span>12</span></span>입니다.</li></ol>"
   }
  ]
 },
 "5-2s-u2-e3-mission-2": {
  "key": "silryeok52U2E3Mission2",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>하엘이는 음료수 한 병의 <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 5\"><span>5</span><span>12</span></span>만큼을 마셨고, 다엘이는 하엘이가 먹고 난 나머지의 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span>만큼을 먹었습니다. 다엘이가 마시고 남은 음료수의 양이 120mL일 때 하엘이가 마신 음료수의 양은 몇 mL였는지 구하세요.</p>",
    "answer": "150mL",
    "solution": "<ol><li>하엘이가 마시고 남은 양은 전체의 1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 5\"><span>5</span><span>12</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 7\"><span>7</span><span>12</span></span>입니다.</li><li>다엘이가 마시고 남은 양은 그 나머지의 1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 4\"><span>4</span><span>7</span></span>이므로 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 7\"><span>7</span><span>12</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 4\"><span>4</span><span>7</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span>입니다.</li><li>전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span>이 120mL이므로 음료수 한 병은 120 × 3 = 360(mL)입니다.</li><li>하엘이가 마신 양은 360 × <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 5\"><span>5</span><span>12</span></span> = 150(mL)입니다.</li></ol>"
   },
   {
    "prompt": "<p>서준이는 음료수 한 병의 <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 2\"><span>2</span><span>9</span></span>만큼을 마셨고, 민준이는 서준이가 마시고 난 나머지의 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 4\"><span>4</span><span>7</span></span>만큼을 마셨습니다. 민준이가 마시고 남은 음료수의 양이 180mL일 때 서준이가 마신 음료수의 양은 몇 mL였는지 구하세요.</p>",
    "answer": "120mL",
    "solution": "<ol><li>서준이가 마시고 남은 양은 전체의 1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 2\"><span>2</span><span>9</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 7\"><span>7</span><span>9</span></span>입니다.</li><li>민준이가 마시고 남은 양은 그 나머지의 1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 4\"><span>4</span><span>7</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span>이므로 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 7\"><span>7</span><span>9</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span>입니다.</li><li>전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span>이 180mL이므로 음료수 한 병은 180 × 3 = 540(mL)입니다.</li><li>서준이가 마신 양은 540 × <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 2\"><span>2</span><span>9</span></span> = 120(mL)입니다.</li></ol>"
   },
   {
    "prompt": "<p>지안이는 음료수 한 병의 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 3\"><span>3</span><span>10</span></span>만큼을 마셨고, 다인이는 지안이가 마시고 난 나머지의 <span class=\"math-fraction\" role=\"img\" aria-label=\"14분의 5\"><span>5</span><span>14</span></span>만큼을 마셨습니다. 다인이가 마시고 남은 음료수의 양이 270mL일 때 지안이가 마신 음료수의 양은 몇 mL였는지 구하세요.</p>",
    "answer": "180mL",
    "solution": "<ol><li>지안이가 마시고 남은 양은 전체의 1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 3\"><span>3</span><span>10</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 7\"><span>7</span><span>10</span></span>입니다.</li><li>다인이가 마시고 남은 양은 그 나머지의 1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"14분의 5\"><span>5</span><span>14</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"14분의 9\"><span>9</span><span>14</span></span>이므로 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 7\"><span>7</span><span>10</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"14분의 9\"><span>9</span><span>14</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 9\"><span>9</span><span>20</span></span>입니다.</li><li>전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 9\"><span>9</span><span>20</span></span>이 270mL이므로 음료수 한 병은 270 ÷ 9 × 20 = 600(mL)입니다.</li><li>지안이가 마신 양은 600 × <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 3\"><span>3</span><span>10</span></span> = 180(mL)입니다.</li></ol>"
   }
  ]
 },
 "5-2s-u4-e1-example-1-1": {
  "key": "silryeok52U4E1Example11",
  "resultContract": "multi-part",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음을 계산하세요.</p><ol class=\"source-subquestions\"><li>7 × 0.25 − 3 × 0.25 + 0.75 × 4</li><li>37.5 × 2 × 3.65 + 12.5 × 2 × 3.65</li><li>0.54 × 19 − 0.72 × 9 + 0.18 × 39 − 0.36 × 29</li></ol>",
    "answer": "(1) 4 / (2) 365 / (3) 0.36",
    "solution": "<ol><li>(1) 0.75 × 4 = 0.25 × 3 × 4 = 0.25 × 12이므로 (7 − 3 + 12) × 0.25 = 16 × 0.25 = 4입니다.</li><li>(2) 2 × 3.65가 공통이므로 (37.5 + 12.5) × 2 × 3.65 = 50 × 2 × 3.65 = 365입니다.</li><li>(3) 모두 0.18을 써서 나타내면 0.54 × 19 = 0.18 × 57, 0.72 × 9 = 0.18 × 36, 0.18 × 39 = 0.18 × 39, 0.36 × 29 = 0.18 × 58이므로 0.18 × (57 − 36 + 39 − 58) = 0.18 × 2 = 0.36입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음을 계산하세요.</p><ol class=\"source-subquestions\"><li>9 × 0.35 − 4 × 0.35 + 1.05 × 5</li><li>26.5 × 4 × 1.25 + 13.5 × 4 × 1.25</li><li>0.42 × 17 − 0.56 × 8 + 0.14 × 35 − 0.28 × 22</li></ol>",
    "answer": "(1) 7 / (2) 200 / (3) 1.4",
    "solution": "<ol><li>(1) 1.05 × 5 = 0.35 × 3 × 5 = 0.35 × 15이므로 (9 − 4 + 15) × 0.35 = 20 × 0.35 = 7입니다.</li><li>(2) 4 × 1.25가 공통이므로 (26.5 + 13.5) × 4 × 1.25 = 40 × 4 × 1.25 = 200입니다.</li><li>(3) 모두 0.14를 써서 나타내면 0.42 × 17 = 0.14 × 51, 0.56 × 8 = 0.14 × 32, 0.14 × 35 = 0.14 × 35, 0.28 × 22 = 0.14 × 44이므로 0.14 × (51 − 32 + 35 − 44) = 0.14 × 10 = 1.4입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음을 계산하세요.</p><ol class=\"source-subquestions\"><li>8 × 0.15 − 2 × 0.15 + 0.45 × 6</li><li>62.5 × 3 × 2.4 + 37.5 × 3 × 2.4</li><li>0.48 × 21 − 0.64 × 11 + 0.16 × 45 − 0.32 × 30</li></ol>",
    "answer": "(1) 3.6 / (2) 720 / (3) 0.64",
    "solution": "<ol><li>(1) 0.45 × 6 = 0.15 × 3 × 6 = 0.15 × 18이므로 (8 − 2 + 18) × 0.15 = 24 × 0.15 = 3.6입니다.</li><li>(2) 3 × 2.4가 공통이므로 (62.5 + 37.5) × 3 × 2.4 = 100 × 3 × 2.4 = 720입니다.</li><li>(3) 모두 0.16을 써서 나타내면 0.48 × 21 = 0.16 × 63, 0.64 × 11 = 0.16 × 44, 0.16 × 45 = 0.16 × 45, 0.32 × 30 = 0.16 × 60이므로 0.16 × (63 − 44 + 45 − 60) = 0.16 × 4 = 0.64입니다.</li></ol>"
   }
  ]
 },
 "5-2s-u4-e1-mission-3": {
  "key": "silryeok52U4E1Mission3",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>한 모서리가 3.65cm인 정육면체 모양의 상자를 그림과 같이 끈으로 묶었습니다. 매듭에 사용된 끈의 길이가 8.8cm일 때, 사용된 끈의 길이는 몇 cm인가요?</p><svg viewBox=\"0 0 250 160\" style=\"width:100%;max-width:250px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"한 모서리가 3.65 cm인 정육면체 상자를 윗면에서 십자 모양이 되도록 끈으로 두 방향으로 한 바퀴씩 감아 묶고 윗면 가운데에 매듭을 지은 그림\"><g stroke=\"#222\" stroke-width=\"1.4\" stroke-linejoin=\"round\"><polygon points=\"40,60 130,60 130,150 40,150\" fill=\"#e6e6e6\"/><polygon points=\"40,60 75,30 165,30 130,60\" fill=\"#f4f4f4\"/><polygon points=\"130,60 165,30 165,120 130,150\" fill=\"#c8c8c8\"/></g><g fill=\"#555\" stroke=\"none\"><polygon points=\"81.5,60 88.5,60 88.5,150 81.5,150\"/><polygon points=\"81.5,60 88.5,60 123.5,30 116.5,30\"/><polygon points=\"55.75,48 145.75,48 149.25,42 59.25,42\"/><polygon points=\"145.75,48 149.25,42 149.25,132 145.75,138\"/></g><g stroke=\"#333\" stroke-width=\"2\" fill=\"#777\"><ellipse cx=\"91\" cy=\"37\" rx=\"10\" ry=\"6\"/><ellipse cx=\"114\" cy=\"37\" rx=\"10\" ry=\"6\"/><circle cx=\"102.5\" cy=\"45\" r=\"5\"/></g><path d=\"M171,31 Q180,75 171,119\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><text x=\"181\" y=\"80\" font-size=\"13\" fill=\"#222\" style=\"font-family:inherit\">3.65 cm</text></svg>",
    "answer": "38cm",
    "solution": "<ol><li>끈은 윗면에서 십자 모양으로 만나도록 두 방향으로 상자를 한 바퀴씩 감았습니다. 한 바퀴는 상자의 모서리 4개의 길이와 같습니다.</li><li>두 바퀴에 사용된 끈은 모서리 8개의 길이이므로 3.65 × 8 = 29.2(cm)입니다.</li><li>매듭에 사용된 끈을 더하면 29.2 + 8.8 = 38(cm)입니다.</li></ol>"
   },
   {
    "prompt": "<p>한 모서리가 4.25cm인 정육면체 모양의 상자를 그림과 같이 끈으로 묶었습니다. 매듭에 사용된 끈의 길이가 9.6cm일 때, 사용된 끈의 길이는 몇 cm인가요?</p><svg viewBox=\"0 0 250 160\" style=\"width:100%;max-width:250px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"한 모서리가 4.25 cm인 정육면체 상자를 윗면에서 십자 모양이 되도록 끈으로 두 방향으로 한 바퀴씩 감아 묶고 윗면 가운데에 매듭을 지은 그림\"><g stroke=\"#222\" stroke-width=\"1.4\" stroke-linejoin=\"round\"><polygon points=\"40,60 130,60 130,150 40,150\" fill=\"#e6e6e6\"/><polygon points=\"40,60 75,30 165,30 130,60\" fill=\"#f4f4f4\"/><polygon points=\"130,60 165,30 165,120 130,150\" fill=\"#c8c8c8\"/></g><g fill=\"#555\" stroke=\"none\"><polygon points=\"81.5,60 88.5,60 88.5,150 81.5,150\"/><polygon points=\"81.5,60 88.5,60 123.5,30 116.5,30\"/><polygon points=\"55.75,48 145.75,48 149.25,42 59.25,42\"/><polygon points=\"145.75,48 149.25,42 149.25,132 145.75,138\"/></g><g stroke=\"#333\" stroke-width=\"2\" fill=\"#777\"><ellipse cx=\"91\" cy=\"37\" rx=\"10\" ry=\"6\"/><ellipse cx=\"114\" cy=\"37\" rx=\"10\" ry=\"6\"/><circle cx=\"102.5\" cy=\"45\" r=\"5\"/></g><path d=\"M171,31 Q180,75 171,119\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><text x=\"181\" y=\"80\" font-size=\"13\" fill=\"#222\" style=\"font-family:inherit\">4.25 cm</text></svg>",
    "answer": "43.6cm",
    "solution": "<ol><li>끈은 윗면에서 십자 모양으로 만나도록 두 방향으로 상자를 한 바퀴씩 감았습니다. 한 바퀴는 상자의 모서리 4개의 길이와 같습니다.</li><li>두 바퀴에 사용된 끈은 모서리 8개의 길이이므로 4.25 × 8 = 34(cm)입니다.</li><li>매듭에 사용된 끈을 더하면 34 + 9.6 = 43.6(cm)입니다.</li></ol>"
   },
   {
    "prompt": "<p>한 모서리가 2.85cm인 정육면체 모양의 상자를 그림과 같이 끈으로 묶었습니다. 매듭에 사용된 끈의 길이가 7.5cm일 때, 사용된 끈의 길이는 몇 cm인가요?</p><svg viewBox=\"0 0 250 160\" style=\"width:100%;max-width:250px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"한 모서리가 2.85 cm인 정육면체 상자를 윗면에서 십자 모양이 되도록 끈으로 두 방향으로 한 바퀴씩 감아 묶고 윗면 가운데에 매듭을 지은 그림\"><g stroke=\"#222\" stroke-width=\"1.4\" stroke-linejoin=\"round\"><polygon points=\"40,60 130,60 130,150 40,150\" fill=\"#e6e6e6\"/><polygon points=\"40,60 75,30 165,30 130,60\" fill=\"#f4f4f4\"/><polygon points=\"130,60 165,30 165,120 130,150\" fill=\"#c8c8c8\"/></g><g fill=\"#555\" stroke=\"none\"><polygon points=\"81.5,60 88.5,60 88.5,150 81.5,150\"/><polygon points=\"81.5,60 88.5,60 123.5,30 116.5,30\"/><polygon points=\"55.75,48 145.75,48 149.25,42 59.25,42\"/><polygon points=\"145.75,48 149.25,42 149.25,132 145.75,138\"/></g><g stroke=\"#333\" stroke-width=\"2\" fill=\"#777\"><ellipse cx=\"91\" cy=\"37\" rx=\"10\" ry=\"6\"/><ellipse cx=\"114\" cy=\"37\" rx=\"10\" ry=\"6\"/><circle cx=\"102.5\" cy=\"45\" r=\"5\"/></g><path d=\"M171,31 Q180,75 171,119\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><text x=\"181\" y=\"80\" font-size=\"13\" fill=\"#222\" style=\"font-family:inherit\">2.85 cm</text></svg>",
    "answer": "30.3cm",
    "solution": "<ol><li>끈은 윗면에서 십자 모양으로 만나도록 두 방향으로 상자를 한 바퀴씩 감았습니다. 한 바퀴는 상자의 모서리 4개의 길이와 같습니다.</li><li>두 바퀴에 사용된 끈은 모서리 8개의 길이이므로 2.85 × 8 = 22.8(cm)입니다.</li><li>매듭에 사용된 끈을 더하면 22.8 + 7.5 = 30.3(cm)입니다.</li></ol>"
   }
  ]
 },
 "5-2s-u4-e2-exploration": {
  "key": "silryeok52U4E2Exploration",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>1분에 3.5L의 물이 나오는 ㉮ 수도꼭지와 10분에 46.5L의 물이 나오는 ㉯ 수도꼭지가 있습니다. 구멍이 뚫려 15초에 0.6L씩 새는 비어 있는 물통에 15분 12초 동안 두 수도꼭지를 모두 틀어서 물을 받으면, 물통에는 물이 몇 L 남나요?</p>",
    "answer": "87.4L",
    "solution": "<ol><li>㉯ 수도꼭지에서는 1분에 46.5 ÷ 10 = 4.65(L)의 물이 나옵니다.</li><li>1분은 15초의 4배이므로 1분에 0.6 × 4 = 2.4(L)씩 샙니다.</li><li>따라서 1분에 물통에 남는 물은 3.5 + 4.65 − 2.4 = 5.75(L)입니다.</li><li>15분 12초 = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"15와 60분의 12\"><span>15</span><span class=\"math-fraction\" role=\"img\" aria-label=\"60분의 12\"><span>12</span><span>60</span></span></span>분 = 15.2분이므로 남는 물은 5.75 × 15.2 = 87.4(L)입니다.</li></ol>"
   },
   {
    "prompt": "<p>1분에 2.8L의 물이 나오는 ㉮ 수도꼭지와 10분에 35.5L의 물이 나오는 ㉯ 수도꼭지가 있습니다. 구멍이 뚫려 20초에 0.5L씩 새는 비어 있는 물통에 12분 24초 동안 두 수도꼭지를 모두 틀어서 물을 받으면, 물통에는 물이 몇 L 남나요?</p>",
    "answer": "60.14L",
    "solution": "<ol><li>㉯ 수도꼭지에서는 1분에 35.5 ÷ 10 = 3.55(L)의 물이 나옵니다.</li><li>1분은 20초의 3배이므로 1분에 0.5 × 3 = 1.5(L)씩 샙니다.</li><li>따라서 1분에 물통에 남는 물은 2.8 + 3.55 − 1.5 = 4.85(L)입니다.</li><li>12분 24초 = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"12와 60분의 24\"><span>12</span><span class=\"math-fraction\" role=\"img\" aria-label=\"60분의 24\"><span>24</span><span>60</span></span></span>분 = 12.4분이므로 남는 물은 4.85 × 12.4 = 60.14(L)입니다.</li></ol>"
   },
   {
    "prompt": "<p>1분에 4.2L의 물이 나오는 ㉮ 수도꼭지와 10분에 28.5L의 물이 나오는 ㉯ 수도꼭지가 있습니다. 구멍이 뚫려 12초에 0.3L씩 새는 비어 있는 물통에 10분 18초 동안 두 수도꼭지를 모두 틀어서 물을 받으면, 물통에는 물이 몇 L 남나요?</p>",
    "answer": "57.165L",
    "solution": "<ol><li>㉯ 수도꼭지에서는 1분에 28.5 ÷ 10 = 2.85(L)의 물이 나옵니다.</li><li>1분은 12초의 5배이므로 1분에 0.3 × 5 = 1.5(L)씩 샙니다.</li><li>따라서 1분에 물통에 남는 물은 4.2 + 2.85 − 1.5 = 5.55(L)입니다.</li><li>10분 18초 = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"10과 60분의 18\"><span>10</span><span class=\"math-fraction\" role=\"img\" aria-label=\"60분의 18\"><span>18</span><span>60</span></span></span>분 = 10.3분이므로 남는 물은 5.55 × 10.3 = 57.165(L)입니다.</li></ol>"
   }
  ]
 },
 "5-2s-u4-e2-mission-1": {
  "key": "silryeok52U4E2Mission1",
  "resultContract": "multi-part",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음을 계산하세요.</p><ol class=\"source-subquestions\"><li>6.8 × 1.5 × 3.2</li><li>4 × 0.82 × 1.25</li><li>2.38 × 3.14 − 1.28 × 3.14</li><li>(45 − 28) × 9.5 + 2.1 × 9.5</li><li>(3.78 × 6.1 − 3.78 × 3.7) × 0.3</li><li>2.8 × 1.9 + 1.7 × 3.8 − 5.7 × 1.4</li></ol>",
    "answer": "(1) 32.64 / (2) 4.1 / (3) 3.454 / (4) 181.45 / (5) 2.7216 / (6) 3.8",
    "solution": "<ol><li>(1) 6.8 × 1.5 = 10.2이고, 10.2 × 3.2 = 32.64입니다.</li><li>(2) 곱하는 순서를 바꾸어 4 × 1.25 = 5를 먼저 계산하면 5 × 0.82 = 4.1입니다.</li><li>(3) 3.14가 공통이므로 (2.38 − 1.28) × 3.14 = 1.1 × 3.14 = 3.454입니다.</li><li>(4) 9.5가 공통이므로 (45 − 28 + 2.1) × 9.5 = 19.1 × 9.5 = 181.45입니다.</li><li>(5) 3.78이 공통이므로 3.78 × (6.1 − 3.7) × 0.3 = 3.78 × 2.4 × 0.3 = 2.7216입니다.</li><li>(6) 3.8 = 1.9 × 2, 5.7 = 1.9 × 3이므로 1.7 × 3.8 = 3.4 × 1.9, 5.7 × 1.4 = 4.2 × 1.9입니다. 따라서 (2.8 + 3.4 − 4.2) × 1.9 = 2 × 1.9 = 3.8입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음을 계산하세요.</p><ol class=\"source-subquestions\"><li>4.6 × 2.5 × 1.8</li><li>8 × 0.37 × 1.25</li><li>4.57 × 2.6 − 2.37 × 2.6</li><li>(52 − 37) × 6.5 + 3.4 × 6.5</li><li>(2.46 × 7.3 − 2.46 × 4.8) × 0.4</li><li>3.6 × 2.3 + 1.5 × 4.6 − 6.9 × 1.2</li></ol>",
    "answer": "(1) 20.7 / (2) 3.7 / (3) 5.72 / (4) 119.6 / (5) 2.46 / (6) 6.9",
    "solution": "<ol><li>(1) 4.6 × 2.5 = 11.5이고, 11.5 × 1.8 = 20.7입니다.</li><li>(2) 곱하는 순서를 바꾸어 8 × 1.25 = 10을 먼저 계산하면 10 × 0.37 = 3.7입니다.</li><li>(3) 2.6이 공통이므로 (4.57 − 2.37) × 2.6 = 2.2 × 2.6 = 5.72입니다.</li><li>(4) 6.5가 공통이므로 (52 − 37 + 3.4) × 6.5 = 18.4 × 6.5 = 119.6입니다.</li><li>(5) 2.46이 공통이므로 2.46 × (7.3 − 4.8) × 0.4 = 2.46 × 2.5 × 0.4 = 2.46입니다.</li><li>(6) 4.6 = 2.3 × 2, 6.9 = 2.3 × 3이므로 1.5 × 4.6 = 3 × 2.3, 6.9 × 1.2 = 3.6 × 2.3입니다. 따라서 (3.6 + 3 − 3.6) × 2.3 = 3 × 2.3 = 6.9입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음을 계산하세요.</p><ol class=\"source-subquestions\"><li>5.4 × 1.5 × 2.6</li><li>4 × 0.96 × 2.5</li><li>3.86 × 1.75 − 1.46 × 1.75</li><li>(63 − 49) × 4.5 + 1.8 × 4.5</li><li>(1.85 × 8.2 − 1.85 × 5.6) × 0.5</li><li>4.2 × 1.7 + 2.5 × 3.4 − 5.1 × 2.6</li></ol>",
    "answer": "(1) 21.06 / (2) 9.6 / (3) 4.2 / (4) 71.1 / (5) 2.405 / (6) 2.38",
    "solution": "<ol><li>(1) 5.4 × 1.5 = 8.1이고, 8.1 × 2.6 = 21.06입니다.</li><li>(2) 곱하는 순서를 바꾸어 4 × 2.5 = 10을 먼저 계산하면 10 × 0.96 = 9.6입니다.</li><li>(3) 1.75가 공통이므로 (3.86 − 1.46) × 1.75 = 2.4 × 1.75 = 4.2입니다.</li><li>(4) 4.5가 공통이므로 (63 − 49 + 1.8) × 4.5 = 15.8 × 4.5 = 71.1입니다.</li><li>(5) 1.85가 공통이므로 1.85 × (8.2 − 5.6) × 0.5 = 1.85 × 2.6 × 0.5 = 2.405입니다.</li><li>(6) 3.4 = 1.7 × 2, 5.1 = 1.7 × 3이므로 2.5 × 3.4 = 5 × 1.7, 5.1 × 2.6 = 7.8 × 1.7입니다. 따라서 (4.2 + 5 − 7.8) × 1.7 = 1.4 × 1.7 = 2.38입니다.</li></ol>"
   }
  ]
 },
 "5-2s-u4-e2-mission-3": {
  "key": "silryeok52U4E2Mission3",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>아래 직사각형에서 색칠한 부분의 넓이는 몇 cm²인가요?</p><svg viewBox=\"0 0 331 268\" style=\"width:100%;max-width:331px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"직사각형 ㄱㄴㄷㄹ과 대각선 ㄱㄷ, 대각선 위의 한 점을 지나는 가로선과 세로선. 윗변은 ㄱ에서 세로선까지 6.28 cm, 세로선에서 ㄹ까지 15.8 cm, 오른쪽 변은 가로선에서 ㄷ까지 17.45 cm. 오른쪽 위 작은 직사각형이 색칠되어 있음\"><rect x=\"121.5\" y=\"40\" width=\"129.6\" height=\"56.9\" fill=\"#bdbdbd\"/><g stroke=\"#222\" fill=\"none\"><rect x=\"70\" y=\"40\" width=\"181.1\" height=\"200.0\" stroke-width=\"1.6\"/><line x1=\"70\" y1=\"40\" x2=\"251.1\" y2=\"240.0\" stroke-width=\"1.3\"/><line x1=\"121.5\" y1=\"40\" x2=\"121.5\" y2=\"240.0\" stroke-width=\"1.1\"/><line x1=\"70\" y1=\"96.9\" x2=\"251.1\" y2=\"96.9\" stroke-width=\"1.1\"/></g><g stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" fill=\"none\"><path d=\"M70,36 Q95.75,26 121.5,36\"/><path d=\"M121.5,36 Q186.3,26 251.1,36\"/><path d=\"M255.1,96.9 Q265.1,168.45 255.1,240.0\"/></g><text x=\"95.75\" y=\"24\" font-size=\"13\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\">6.28 cm</text><text x=\"186.3\" y=\"24\" font-size=\"13\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\">15.8 cm</text><text x=\"269.1\" y=\"173.45\" font-size=\"13\" fill=\"#222\" text-anchor=\"start\" style=\"font-family:inherit\">17.45 cm</text><text x=\"60\" y=\"44\" font-size=\"13\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\">ㄱ</text><text x=\"60\" y=\"254.0\" font-size=\"13\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\">ㄴ</text><text x=\"261.1\" y=\"254.0\" font-size=\"13\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\">ㄷ</text><text x=\"261.1\" y=\"44\" font-size=\"13\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\">ㄹ</text></svg>",
    "answer": "109.586cm²",
    "solution": "<ol><li>대각선 ㄱㄷ은 직사각형을 넓이가 같은 두 삼각형으로 나눕니다. 대각선 위의 한 점을 지나는 가로선과 세로선이 만든 작은 직사각형 중 대각선이 지나는 두 직사각형도 각각 대각선에 의해 넓이가 같은 두 삼각형으로 나뉩니다.</li><li>큰 삼각형에서 대각선이 지나는 두 직사각형의 반쪽씩을 빼면, 대각선 위쪽에 남는 색칠한 직사각형(오른쪽 위)과 대각선 아래쪽에 남는 왼쪽 아래 직사각형의 넓이가 같습니다.</li><li>왼쪽 아래 직사각형은 가로가 6.28cm, 세로가 17.45cm이므로 색칠한 부분의 넓이는 6.28 × 17.45 = 109.586(cm²)입니다.</li></ol>"
   },
   {
    "prompt": "<p>아래 직사각형에서 색칠한 부분의 넓이는 몇 cm²인가요?</p><svg viewBox=\"0 0 324 268\" style=\"width:100%;max-width:324px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"직사각형 ㄱㄴㄷㄹ과 대각선 ㄱㄷ, 대각선 위의 한 점을 지나는 가로선과 세로선. 윗변은 ㄱ에서 세로선까지 5.36 cm, 세로선에서 ㄹ까지 12.4 cm, 오른쪽 변은 가로선에서 ㄷ까지 14.25 cm. 오른쪽 위 작은 직사각형이 색칠되어 있음\"><rect x=\"122.5\" y=\"40\" width=\"121.5\" height=\"60.4\" fill=\"#bdbdbd\"/><g stroke=\"#222\" fill=\"none\"><rect x=\"70\" y=\"40\" width=\"174.0\" height=\"200.0\" stroke-width=\"1.6\"/><line x1=\"70\" y1=\"40\" x2=\"244.0\" y2=\"240.0\" stroke-width=\"1.3\"/><line x1=\"122.5\" y1=\"40\" x2=\"122.5\" y2=\"240.0\" stroke-width=\"1.1\"/><line x1=\"70\" y1=\"100.4\" x2=\"244.0\" y2=\"100.4\" stroke-width=\"1.1\"/></g><g stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" fill=\"none\"><path d=\"M70,36 Q96.25,26 122.5,36\"/><path d=\"M122.5,36 Q183.25,26 244.0,36\"/><path d=\"M248.0,100.4 Q258.0,170.2 248.0,240.0\"/></g><text x=\"96.25\" y=\"24\" font-size=\"13\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\">5.36 cm</text><text x=\"183.25\" y=\"24\" font-size=\"13\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\">12.4 cm</text><text x=\"262.0\" y=\"175.2\" font-size=\"13\" fill=\"#222\" text-anchor=\"start\" style=\"font-family:inherit\">14.25 cm</text><text x=\"60\" y=\"44\" font-size=\"13\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\">ㄱ</text><text x=\"60\" y=\"254.0\" font-size=\"13\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\">ㄴ</text><text x=\"254.0\" y=\"254.0\" font-size=\"13\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\">ㄷ</text><text x=\"254.0\" y=\"44\" font-size=\"13\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\">ㄹ</text></svg>",
    "answer": "76.38cm²",
    "solution": "<ol><li>대각선 ㄱㄷ은 직사각형을 넓이가 같은 두 삼각형으로 나눕니다. 대각선 위의 한 점을 지나는 가로선과 세로선이 만든 작은 직사각형 중 대각선이 지나는 두 직사각형도 각각 대각선에 의해 넓이가 같은 두 삼각형으로 나뉩니다.</li><li>큰 삼각형에서 대각선이 지나는 두 직사각형의 반쪽씩을 빼면, 대각선 위쪽에 남는 색칠한 직사각형(오른쪽 위)과 대각선 아래쪽에 남는 왼쪽 아래 직사각형의 넓이가 같습니다.</li><li>왼쪽 아래 직사각형은 가로가 5.36cm, 세로가 14.25cm이므로 색칠한 부분의 넓이는 5.36 × 14.25 = 76.38(cm²)입니다.</li></ol>"
   },
   {
    "prompt": "<p>아래 직사각형에서 색칠한 부분의 넓이는 몇 cm²인가요?</p><svg viewBox=\"0 0 315 268\" style=\"width:100%;max-width:315px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"직사각형 ㄱㄴㄷㄹ과 대각선 ㄱㄷ, 대각선 위의 한 점을 지나는 가로선과 세로선. 윗변은 ㄱ에서 세로선까지 4.85 cm, 세로선에서 ㄹ까지 11.2 cm, 오른쪽 변은 가로선에서 ㄷ까지 13.6 cm. 오른쪽 위 작은 직사각형이 색칠되어 있음\"><rect x=\"119.8\" y=\"40\" width=\"114.9\" height=\"60.4\" fill=\"#bdbdbd\"/><g stroke=\"#222\" fill=\"none\"><rect x=\"70\" y=\"40\" width=\"164.7\" height=\"200.0\" stroke-width=\"1.6\"/><line x1=\"70\" y1=\"40\" x2=\"234.7\" y2=\"240.0\" stroke-width=\"1.3\"/><line x1=\"119.8\" y1=\"40\" x2=\"119.8\" y2=\"240.0\" stroke-width=\"1.1\"/><line x1=\"70\" y1=\"100.4\" x2=\"234.7\" y2=\"100.4\" stroke-width=\"1.1\"/></g><g stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" fill=\"none\"><path d=\"M70,36 Q94.9,26 119.8,36\"/><path d=\"M119.8,36 Q177.25,26 234.7,36\"/><path d=\"M238.7,100.4 Q248.7,170.2 238.7,240.0\"/></g><text x=\"94.9\" y=\"24\" font-size=\"13\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\">4.85 cm</text><text x=\"177.25\" y=\"24\" font-size=\"13\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\">11.2 cm</text><text x=\"252.7\" y=\"175.2\" font-size=\"13\" fill=\"#222\" text-anchor=\"start\" style=\"font-family:inherit\">13.6 cm</text><text x=\"60\" y=\"44\" font-size=\"13\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\">ㄱ</text><text x=\"60\" y=\"254.0\" font-size=\"13\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\">ㄴ</text><text x=\"244.7\" y=\"254.0\" font-size=\"13\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\">ㄷ</text><text x=\"244.7\" y=\"44\" font-size=\"13\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\">ㄹ</text></svg>",
    "answer": "65.96cm²",
    "solution": "<ol><li>대각선 ㄱㄷ은 직사각형을 넓이가 같은 두 삼각형으로 나눕니다. 대각선 위의 한 점을 지나는 가로선과 세로선이 만든 작은 직사각형 중 대각선이 지나는 두 직사각형도 각각 대각선에 의해 넓이가 같은 두 삼각형으로 나뉩니다.</li><li>큰 삼각형에서 대각선이 지나는 두 직사각형의 반쪽씩을 빼면, 대각선 위쪽에 남는 색칠한 직사각형(오른쪽 위)과 대각선 아래쪽에 남는 왼쪽 아래 직사각형의 넓이가 같습니다.</li><li>왼쪽 아래 직사각형은 가로가 4.85cm, 세로가 13.6cm이므로 색칠한 부분의 넓이는 4.85 × 13.6 = 65.96(cm²)입니다.</li></ol>"
   }
  ]
 },
 "5-2s-u4-e2-mission-5": {
  "key": "silryeok52U4E2Mission5",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<div style=\"display:flex;gap:10px;align-items:flex-start\"><p style=\"flex:1;margin:0\">오른쪽 그림과 같은 물탱크에 물이 50L 들어 있습니다. ㉮ 수도에서는 1분에 22.4L의 물이 나오고 ㉯ 수도로는 1분에 11.8L의 물이 빠져나갑니다. ㉮ 수도와 ㉯ 수도를 동시에 틀었다가 1분 12초 후에 ㉮ 수도를 먼저 잠그고 다시 30초 후에 ㉯ 수도를 잠갔다면 물탱크에 들어 있는 물은 몇 L가 되나요?</p><svg viewBox=\"0 0 150 175\" style=\"width:120px;max-width:40%;height:auto;flex:none\" role=\"img\" aria-label=\"위쪽에 ㉮ 수도, 아래쪽 옆면에 ㉯ 수도가 달린 원통 모양 물탱크에 물이 일부 들어 있는 그림\"><path d=\"M25,98 L25,150 A45,9 0 0 0 115,150 L115,98 A45,9 0 0 1 25,98 Z\" fill=\"#9a9a9a\"/><ellipse cx=\"70\" cy=\"98\" rx=\"45\" ry=\"9\" fill=\"#b8b8b8\" stroke=\"#222\" stroke-width=\"1\"/><g fill=\"none\" stroke=\"#222\" stroke-width=\"1.6\"><ellipse cx=\"70\" cy=\"45\" rx=\"45\" ry=\"9\"/><path d=\"M25,45 L25,150 A45,9 0 0 0 115,150 L115,45\"/></g><g fill=\"#ddd\" stroke=\"#222\" stroke-width=\"1.3\"><rect x=\"20\" y=\"14\" width=\"34\" height=\"8\"/><rect x=\"46\" y=\"22\" width=\"8\" height=\"10\"/><rect x=\"30\" y=\"8\" width=\"6\" height=\"6\"/><rect x=\"115\" y=\"138\" width=\"18\" height=\"8\"/><rect x=\"127\" y=\"146\" width=\"7\" height=\"10\"/><rect x=\"121\" y=\"132\" width=\"5\" height=\"6\"/></g><g font-size=\"16\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\"><text x=\"11\" y=\"22\">㉮</text><text x=\"139\" y=\"128\">㉯</text></g></svg></div>",
    "answer": "56.82L",
    "solution": "<ol><li>두 수도를 함께 틀면 1분에 22.4 − 11.8 = 10.6(L)씩 물이 늘어납니다.</li><li>1분 12초 = 1.2분이므로 그동안 늘어난 물은 10.6 × 1.2 = 12.72(L)입니다.</li><li>30초 = 0.5분 동안 ㉯ 수도로 빠져나간 물은 11.8 × 0.5 = 5.9(L)입니다.</li><li>따라서 물탱크의 물은 50 + 12.72 − 5.9 = 56.82(L)입니다.</li></ol>"
   },
   {
    "prompt": "<div style=\"display:flex;gap:10px;align-items:flex-start\"><p style=\"flex:1;margin:0\">오른쪽 그림과 같은 물탱크에 물이 40L 들어 있습니다. ㉮ 수도에서는 1분에 18.6L의 물이 나오고 ㉯ 수도로는 1분에 9.5L의 물이 빠져나갑니다. ㉮ 수도와 ㉯ 수도를 동시에 틀었다가 1분 24초 후에 ㉮ 수도를 먼저 잠그고 다시 36초 후에 ㉯ 수도를 잠갔다면 물탱크에 들어 있는 물은 몇 L가 되나요?</p><svg viewBox=\"0 0 150 175\" style=\"width:120px;max-width:40%;height:auto;flex:none\" role=\"img\" aria-label=\"위쪽에 ㉮ 수도, 아래쪽 옆면에 ㉯ 수도가 달린 원통 모양 물탱크에 물이 일부 들어 있는 그림\"><path d=\"M25,98 L25,150 A45,9 0 0 0 115,150 L115,98 A45,9 0 0 1 25,98 Z\" fill=\"#9a9a9a\"/><ellipse cx=\"70\" cy=\"98\" rx=\"45\" ry=\"9\" fill=\"#b8b8b8\" stroke=\"#222\" stroke-width=\"1\"/><g fill=\"none\" stroke=\"#222\" stroke-width=\"1.6\"><ellipse cx=\"70\" cy=\"45\" rx=\"45\" ry=\"9\"/><path d=\"M25,45 L25,150 A45,9 0 0 0 115,150 L115,45\"/></g><g fill=\"#ddd\" stroke=\"#222\" stroke-width=\"1.3\"><rect x=\"20\" y=\"14\" width=\"34\" height=\"8\"/><rect x=\"46\" y=\"22\" width=\"8\" height=\"10\"/><rect x=\"30\" y=\"8\" width=\"6\" height=\"6\"/><rect x=\"115\" y=\"138\" width=\"18\" height=\"8\"/><rect x=\"127\" y=\"146\" width=\"7\" height=\"10\"/><rect x=\"121\" y=\"132\" width=\"5\" height=\"6\"/></g><g font-size=\"16\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\"><text x=\"11\" y=\"22\">㉮</text><text x=\"139\" y=\"128\">㉯</text></g></svg></div>",
    "answer": "47.04L",
    "solution": "<ol><li>두 수도를 함께 틀면 1분에 18.6 − 9.5 = 9.1(L)씩 물이 늘어납니다.</li><li>1분 24초 = 1.4분이므로 그동안 늘어난 물은 9.1 × 1.4 = 12.74(L)입니다.</li><li>36초 = 0.6분 동안 ㉯ 수도로 빠져나간 물은 9.5 × 0.6 = 5.7(L)입니다.</li><li>따라서 물탱크의 물은 40 + 12.74 − 5.7 = 47.04(L)입니다.</li></ol>"
   },
   {
    "prompt": "<div style=\"display:flex;gap:10px;align-items:flex-start\"><p style=\"flex:1;margin:0\">오른쪽 그림과 같은 물탱크에 물이 65L 들어 있습니다. ㉮ 수도에서는 1분에 25.5L의 물이 나오고 ㉯ 수도로는 1분에 14.2L의 물이 빠져나갑니다. ㉮ 수도와 ㉯ 수도를 동시에 틀었다가 2분 6초 후에 ㉮ 수도를 먼저 잠그고 다시 48초 후에 ㉯ 수도를 잠갔다면 물탱크에 들어 있는 물은 몇 L가 되나요?</p><svg viewBox=\"0 0 150 175\" style=\"width:120px;max-width:40%;height:auto;flex:none\" role=\"img\" aria-label=\"위쪽에 ㉮ 수도, 아래쪽 옆면에 ㉯ 수도가 달린 원통 모양 물탱크에 물이 일부 들어 있는 그림\"><path d=\"M25,98 L25,150 A45,9 0 0 0 115,150 L115,98 A45,9 0 0 1 25,98 Z\" fill=\"#9a9a9a\"/><ellipse cx=\"70\" cy=\"98\" rx=\"45\" ry=\"9\" fill=\"#b8b8b8\" stroke=\"#222\" stroke-width=\"1\"/><g fill=\"none\" stroke=\"#222\" stroke-width=\"1.6\"><ellipse cx=\"70\" cy=\"45\" rx=\"45\" ry=\"9\"/><path d=\"M25,45 L25,150 A45,9 0 0 0 115,150 L115,45\"/></g><g fill=\"#ddd\" stroke=\"#222\" stroke-width=\"1.3\"><rect x=\"20\" y=\"14\" width=\"34\" height=\"8\"/><rect x=\"46\" y=\"22\" width=\"8\" height=\"10\"/><rect x=\"30\" y=\"8\" width=\"6\" height=\"6\"/><rect x=\"115\" y=\"138\" width=\"18\" height=\"8\"/><rect x=\"127\" y=\"146\" width=\"7\" height=\"10\"/><rect x=\"121\" y=\"132\" width=\"5\" height=\"6\"/></g><g font-size=\"16\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\"><text x=\"11\" y=\"22\">㉮</text><text x=\"139\" y=\"128\">㉯</text></g></svg></div>",
    "answer": "77.37L",
    "solution": "<ol><li>두 수도를 함께 틀면 1분에 25.5 − 14.2 = 11.3(L)씩 물이 늘어납니다.</li><li>2분 6초 = 2.1분이므로 그동안 늘어난 물은 11.3 × 2.1 = 23.73(L)입니다.</li><li>48초 = 0.8분 동안 ㉯ 수도로 빠져나간 물은 14.2 × 0.8 = 11.36(L)입니다.</li><li>따라서 물탱크의 물은 65 + 23.73 − 11.36 = 77.37(L)입니다.</li></ol>"
   }
  ]
 },
 "5-2s-u4-e2-mission-6": {
  "key": "silryeok52U4E2Mission6",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>어떤 정사각형의 가로를 1.6cm 늘이고 세로를 1.6cm 줄여서 직사각형을 만들었더니 직사각형의 넓이가 처음 정사각형의 넓이의 <span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 24\"><span>24</span><span>25</span></span>가 되었습니다. 처음 정사각형의 넓이를 구하세요.</p>",
    "answer": "64cm²",
    "solution": "<ol><li>처음 정사각형의 한 변을 □cm라 하면, 세로를 1.6cm 줄이면 넓이가 1.6 × □만큼 줄고, 가로를 1.6cm 늘이면 (□ − 1.6) × 1.6만큼 늘어납니다.</li><li>줄어든 넓이에서 늘어난 넓이를 빼면 1.6 × □ − (□ − 1.6) × 1.6 = 1.6 × 1.6 = 2.56(cm²)이므로, 직사각형은 처음 정사각형보다 넓이가 2.56cm² 작습니다.</li><li>이 2.56cm²가 처음 넓이의 1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 24\"><span>24</span><span>25</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 1\"><span>1</span><span>25</span></span>이므로 처음 정사각형의 넓이는 2.56 × 25 = 64(cm²)입니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 정사각형의 가로를 1.5cm 늘이고 세로를 1.5cm 줄여서 직사각형을 만들었더니 직사각형의 넓이가 처음 정사각형의 넓이의 <span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 15\"><span>15</span><span>16</span></span>가 되었습니다. 처음 정사각형의 넓이를 구하세요.</p>",
    "answer": "36cm²",
    "solution": "<ol><li>처음 정사각형의 한 변을 □cm라 하면, 세로를 1.5cm 줄이면 넓이가 1.5 × □만큼 줄고, 가로를 1.5cm 늘이면 (□ − 1.5) × 1.5만큼 늘어납니다.</li><li>줄어든 넓이에서 늘어난 넓이를 빼면 1.5 × □ − (□ − 1.5) × 1.5 = 1.5 × 1.5 = 2.25(cm²)이므로, 직사각형은 처음 정사각형보다 넓이가 2.25cm² 작습니다.</li><li>이 2.25cm²가 처음 넓이의 1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 15\"><span>15</span><span>16</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 1\"><span>1</span><span>16</span></span>이므로 처음 정사각형의 넓이는 2.25 × 16 = 36(cm²)입니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 정사각형의 가로를 1.2cm 늘이고 세로를 1.2cm 줄여서 직사각형을 만들었더니 직사각형의 넓이가 처음 정사각형의 넓이의 <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 8\"><span>8</span><span>9</span></span>이 되었습니다. 처음 정사각형의 넓이를 구하세요.</p>",
    "answer": "12.96cm²",
    "solution": "<ol><li>처음 정사각형의 한 변을 □cm라 하면, 세로를 1.2cm 줄이면 넓이가 1.2 × □만큼 줄고, 가로를 1.2cm 늘이면 (□ − 1.2) × 1.2만큼 늘어납니다.</li><li>줄어든 넓이에서 늘어난 넓이를 빼면 1.2 × □ − (□ − 1.2) × 1.2 = 1.2 × 1.2 = 1.44(cm²)이므로, 직사각형은 처음 정사각형보다 넓이가 1.44cm² 작습니다.</li><li>이 1.44cm²가 처음 넓이의 1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 8\"><span>8</span><span>9</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 1\"><span>1</span><span>9</span></span>이므로 처음 정사각형의 넓이는 1.44 × 9 = 12.96(cm²)입니다.</li></ol>"
   }
  ]
 }
};
  root.HSE_SILRYEOK_POOLS = Object.assign(root.HSE_SILRYEOK_POOLS || {}, POOLS);
})(typeof window !== "undefined" ? window : globalThis);
