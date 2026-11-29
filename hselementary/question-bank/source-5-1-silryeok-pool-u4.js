// 2026-11-29: 5-1 실력 교재 검증 3문항(4단원). 키는 실력 원문 id(5-1s-…). pool[0]은 원문(실력 5-1), pool[1]·[2]는 같은 구조·다른 수.
// 형식: { key, resultContract, answerVisualRequired, pool: [{ prompt, answer, solution, answerVisual? } ×3] } — source-4-1-silryeok.js가 고정 3문항으로 낸다.
// u4(약분과 통분) 20항목. 답은 scratchpad poolwork-u4/verify.py로 완전 탐색·직접 계산해 대조했다. 약분 문제의 분수는 원문대로 약분하지 않고 보인다.
(function (root) {
  "use strict";
  const POOLS = {
 "5-1s-u4-e1-example-1-1": {
  "key": "silryeok51U4E1Example11",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"17분의 13\"><span>13</span><span>17</span></span>의 분모에 102를 더하여 만든 분수가 있다. 이 분수가 처음의 분수와 크기가 같아지려면 분자에 얼마를 더해야 하나요?</p>",
    "answer": "78",
    "solution": "<ol><li>새 분모는 17 + 102 = 119이고, 119 = 17 × 7이므로 분모를 7배 한 것입니다.</li><li>크기가 같은 분수가 되려면 분자도 7배 하여 13 × 7 = 91이 되어야 합니다.</li><li>따라서 분자에 91 − 13 = 78을 더해야 합니다.</li></ol>"
   },
   {
    "prompt": "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 11\"><span>11</span><span>15</span></span>의 분모에 75를 더하여 만든 분수가 있다. 이 분수가 처음의 분수와 크기가 같아지려면 분자에 얼마를 더해야 하나요?</p>",
    "answer": "55",
    "solution": "<ol><li>새 분모는 15 + 75 = 90이고, 90 = 15 × 6이므로 분모를 6배 한 것입니다.</li><li>크기가 같은 분수가 되려면 분자도 6배 하여 11 × 6 = 66이 되어야 합니다.</li><li>따라서 분자에 66 − 11 = 55를 더해야 합니다.</li></ol>"
   },
   {
    "prompt": "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 9\"><span>9</span><span>16</span></span>의 분모에 112를 더하여 만든 분수가 있다. 이 분수가 처음의 분수와 크기가 같아지려면 분자에 얼마를 더해야 하나요?</p>",
    "answer": "63",
    "solution": "<ol><li>새 분모는 16 + 112 = 128이고, 128 = 16 × 8이므로 분모를 8배 한 것입니다.</li><li>크기가 같은 분수가 되려면 분자도 8배 하여 9 × 8 = 72가 되어야 합니다.</li><li>따라서 분자에 72 − 9 = 63을 더해야 합니다.</li></ol>"
   }
  ]
 },
 "5-1s-u4-e1-example-1-3": {
  "key": "silryeok51U4E1Example13",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"50분의 26\"><span>26</span><span>50</span></span>의 분모에서는 ㉮를 빼고, 분자에는 ㉮를 더했더니 <span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 8\"><span>8</span><span>11</span></span>과 크기가 같은 분수가 되었다. ㉮를 구하세요.</p>",
    "answer": "6",
    "solution": "<ol><li>분모에서 뺀 수만큼 분자에 더했으므로 분모와 분자의 합은 26 + 50 = 76으로 일정합니다.</li><li><span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 8\"><span>8</span><span>11</span></span>의 분모와 분자의 합은 19이고, 76 ÷ 19 = 4이므로 새 분수는 <span class=\"math-fraction\" role=\"img\" aria-label=\"44분의 32\"><span>32</span><span>44</span></span>입니다.</li><li>분자가 26에서 32로 커졌으므로 ㉮ = 32 − 26 = 6입니다.</li></ol>"
   },
   {
    "prompt": "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"39분의 21\"><span>21</span><span>39</span></span>의 분모에서는 ㉮를 빼고, 분자에는 ㉮를 더했더니 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 5\"><span>5</span><span>7</span></span>와 크기가 같은 분수가 되었다. ㉮를 구하세요.</p>",
    "answer": "4",
    "solution": "<ol><li>분모에서 뺀 수만큼 분자에 더했으므로 분모와 분자의 합은 21 + 39 = 60으로 일정합니다.</li><li><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 5\"><span>5</span><span>7</span></span>의 분모와 분자의 합은 12이고, 60 ÷ 12 = 5이므로 새 분수는 <span class=\"math-fraction\" role=\"img\" aria-label=\"35분의 25\"><span>25</span><span>35</span></span>입니다.</li><li>분자가 21에서 25로 커졌으므로 ㉮ = 25 − 21 = 4입니다.</li></ol>"
   },
   {
    "prompt": "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"66분의 30\"><span>30</span><span>66</span></span>의 분모에서는 ㉮를 빼고, 분자에는 ㉮를 더했더니 <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 7\"><span>7</span><span>9</span></span>과 크기가 같은 분수가 되었다. ㉮를 구하세요.</p>",
    "answer": "12",
    "solution": "<ol><li>분모에서 뺀 수만큼 분자에 더했으므로 분모와 분자의 합은 30 + 66 = 96으로 일정합니다.</li><li><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 7\"><span>7</span><span>9</span></span>의 분모와 분자의 합은 16이고, 96 ÷ 16 = 6이므로 새 분수는 <span class=\"math-fraction\" role=\"img\" aria-label=\"54분의 42\"><span>42</span><span>54</span></span>입니다.</li><li>분자가 30에서 42로 커졌으므로 ㉮ = 42 − 30 = 12입니다.</li></ol>"
   }
  ]
 },
 "5-1s-u4-e1-example-1-4": {
  "key": "silryeok51U4E1Example14",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음과 같은 규칙으로 분수들을 나열할 때, <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 4\"><span>4</span><span>7</span></span>와 크기가 같은 분수는 몇 번째인가요?</p><div class=\"equation\"><span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 7\"><span>7</span><span>25</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"26분의 8\"><span>8</span><span>26</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"27분의 9\"><span>9</span><span>27</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"28분의 10\"><span>10</span><span>28</span></span>, …</div>",
    "answer": "18번째",
    "solution": "<ol><li>분모와 분자가 각각 1씩 커지므로 분모와 분자의 차는 항상 25 − 7 = 18입니다.</li><li><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 4\"><span>4</span><span>7</span></span>의 분모와 분자의 차는 3이고, 18 ÷ 3 = 6이므로 구하는 분수는 <span class=\"math-fraction\" role=\"img\" aria-label=\"42분의 24\"><span>24</span><span>42</span></span>입니다.</li><li>첫째 분수의 분자가 7이므로 분자가 24인 분수는 24 − 7 + 1 = 18(번째)입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음과 같은 규칙으로 분수들을 나열할 때, <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>과 크기가 같은 분수는 몇 번째인가요?</p><div class=\"equation\"><span class=\"math-fraction\" role=\"img\" aria-label=\"21분의 5\"><span>5</span><span>21</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"22분의 6\"><span>6</span><span>22</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"23분의 7\"><span>7</span><span>23</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"24분의 8\"><span>8</span><span>24</span></span>, …</div>",
    "answer": "20번째",
    "solution": "<ol><li>분모와 분자가 각각 1씩 커지므로 분모와 분자의 차는 항상 21 − 5 = 16입니다.</li><li><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>의 분모와 분자의 차는 2이고, 16 ÷ 2 = 8이므로 구하는 분수는 <span class=\"math-fraction\" role=\"img\" aria-label=\"40분의 24\"><span>24</span><span>40</span></span>입니다.</li><li>첫째 분수의 분자가 5이므로 분자가 24인 분수는 24 − 5 + 1 = 20(번째)입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음과 같은 규칙으로 분수들을 나열할 때, <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span>와 크기가 같은 분수는 몇 번째인가요?</p><div class=\"equation\"><span class=\"math-fraction\" role=\"img\" aria-label=\"30분의 3\"><span>3</span><span>30</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"31분의 4\"><span>4</span><span>31</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"32분의 5\"><span>5</span><span>32</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"33분의 6\"><span>6</span><span>33</span></span>, …</div>",
    "answer": "43번째",
    "solution": "<ol><li>분모와 분자가 각각 1씩 커지므로 분모와 분자의 차는 항상 30 − 3 = 27입니다.</li><li><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span>의 분모와 분자의 차는 3이고, 27 ÷ 3 = 9이므로 구하는 분수는 <span class=\"math-fraction\" role=\"img\" aria-label=\"72분의 45\"><span>45</span><span>72</span></span>입니다.</li><li>첫째 분수의 분자가 3이므로 분자가 45인 분수는 45 − 3 + 1 = 43(번째)입니다.</li></ol>"
   }
  ]
 },
 "5-1s-u4-e1-mission-1": {
  "key": "silryeok51U4E1Mission1",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"13분의 9\"><span>9</span><span>13</span></span>와 크기가 같은 분수 중에서 분모와 분자의 차가 32인 분수를 구하세요.</p>",
    "answer": "72/104",
    "solution": "<ol><li><span class=\"math-fraction\" role=\"img\" aria-label=\"13분의 9\"><span>9</span><span>13</span></span>의 분모와 분자의 차는 13 − 9 = 4입니다.</li><li>차가 32가 되려면 32 ÷ 4 = 8이므로 분모와 분자에 각각 8을 곱합니다.</li><li>구하는 분수는 <span class=\"math-fraction\" role=\"img\" aria-label=\"104분의 72\"><span>72</span><span>104</span></span>입니다.</li></ol>"
   },
   {
    "prompt": "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 7\"><span>7</span><span>12</span></span>과 크기가 같은 분수 중에서 분모와 분자의 차가 35인 분수를 구하세요.</p>",
    "answer": "49/84",
    "solution": "<ol><li><span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 7\"><span>7</span><span>12</span></span>의 분모와 분자의 차는 12 − 7 = 5입니다.</li><li>차가 35가 되려면 35 ÷ 5 = 7이므로 분모와 분자에 각각 7을 곱합니다.</li><li>구하는 분수는 <span class=\"math-fraction\" role=\"img\" aria-label=\"84분의 49\"><span>49</span><span>84</span></span>입니다.</li></ol>"
   },
   {
    "prompt": "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 11\"><span>11</span><span>15</span></span>과 크기가 같은 분수 중에서 분모와 분자의 차가 36인 분수를 구하세요.</p>",
    "answer": "99/135",
    "solution": "<ol><li><span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 11\"><span>11</span><span>15</span></span>의 분모와 분자의 차는 15 − 11 = 4입니다.</li><li>차가 36이 되려면 36 ÷ 4 = 9이므로 분모와 분자에 각각 9를 곱합니다.</li><li>구하는 분수는 <span class=\"math-fraction\" role=\"img\" aria-label=\"135분의 99\"><span>99</span><span>135</span></span>입니다.</li></ol>"
   }
  ]
 },
 "5-1s-u4-e1-mission-2": {
  "key": "silryeok51U4E1Mission2",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"18분의 13\"><span>13</span><span>18</span></span>과 크기가 같은 분수 중에서 분모와 분자가 모두 세 자리 수인 분수는 몇 개인가요?</p>",
    "answer": "48개",
    "solution": "<ol><li><span class=\"math-fraction\" role=\"img\" aria-label=\"18분의 13\"><span>13</span><span>18</span></span>과 크기가 같은 분수는 분모와 분자에 같은 수 □를 곱한 <span class=\"math-fraction\" role=\"img\" aria-label=\"18 × □분의 13 × □\"><span>13 × □</span><span>18 × □</span></span> 꼴입니다.</li><li>분자 13 × □가 100 이상이 되려면 □는 8 이상이어야 합니다(13 × 7 = 91, 13 × 8 = 104).</li><li>분모 18 × □가 999 이하가 되려면 □는 55 이하여야 합니다(18 × 55 = 990, 18 × 56 = 1008).</li><li>□는 8부터 55까지이므로 모두 55 − 8 + 1 = 48(개)입니다.</li></ol>"
   },
   {
    "prompt": "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 11\"><span>11</span><span>16</span></span>과 크기가 같은 분수 중에서 분모와 분자가 모두 세 자리 수인 분수는 몇 개인가요?</p>",
    "answer": "53개",
    "solution": "<ol><li><span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 11\"><span>11</span><span>16</span></span>과 크기가 같은 분수는 분모와 분자에 같은 수 □를 곱한 <span class=\"math-fraction\" role=\"img\" aria-label=\"16 × □분의 11 × □\"><span>11 × □</span><span>16 × □</span></span> 꼴입니다.</li><li>분자 11 × □가 100 이상이 되려면 □는 10 이상이어야 합니다(11 × 9 = 99, 11 × 10 = 110).</li><li>분모 16 × □가 999 이하가 되려면 □는 62 이하여야 합니다(16 × 62 = 992, 16 × 63 = 1008).</li><li>□는 10부터 62까지이므로 모두 62 − 10 + 1 = 53(개)입니다.</li></ol>"
   },
   {
    "prompt": "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"23분의 17\"><span>17</span><span>23</span></span>과 크기가 같은 분수 중에서 분모와 분자가 모두 세 자리 수인 분수는 몇 개인가요?</p>",
    "answer": "38개",
    "solution": "<ol><li><span class=\"math-fraction\" role=\"img\" aria-label=\"23분의 17\"><span>17</span><span>23</span></span>과 크기가 같은 분수는 분모와 분자에 같은 수 □를 곱한 <span class=\"math-fraction\" role=\"img\" aria-label=\"23 × □분의 17 × □\"><span>17 × □</span><span>23 × □</span></span> 꼴입니다.</li><li>분자 17 × □가 100 이상이 되려면 □는 6 이상이어야 합니다(17 × 5 = 85, 17 × 6 = 102).</li><li>분모 23 × □가 999 이하가 되려면 □는 43 이하여야 합니다(23 × 43 = 989, 23 × 44 = 1012).</li><li>□는 6부터 43까지이므로 모두 43 − 6 + 1 = 38(개)입니다.</li></ol>"
   }
  ]
 },
 "5-1s-u4-e1-mission-3": {
  "key": "silryeok51U4E1Mission3",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"19분의 17\"><span>17</span><span>19</span></span>과 크기가 같은 분수 중에서 분모와 분자의 합이 100보다 크고 200보다 작은 분수는 모두 몇 개인가요?</p>",
    "answer": "3개",
    "solution": "<ol><li><span class=\"math-fraction\" role=\"img\" aria-label=\"19분의 17\"><span>17</span><span>19</span></span>의 분모와 분자의 합은 17 + 19 = 36이므로 크기가 같은 분수의 분모와 분자의 합은 36의 배수입니다.</li><li>100보다 크고 200보다 작은 36의 배수는 108, 144, 180입니다.</li><li>따라서 <span class=\"math-fraction\" role=\"img\" aria-label=\"57분의 51\"><span>51</span><span>57</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"76분의 68\"><span>68</span><span>76</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"95분의 85\"><span>85</span><span>95</span></span>로 모두 3개입니다.</li></ol>"
   },
   {
    "prompt": "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"13분의 11\"><span>11</span><span>13</span></span>과 크기가 같은 분수 중에서 분모와 분자의 합이 100보다 크고 200보다 작은 분수는 모두 몇 개인가요?</p>",
    "answer": "4개",
    "solution": "<ol><li><span class=\"math-fraction\" role=\"img\" aria-label=\"13분의 11\"><span>11</span><span>13</span></span>의 분모와 분자의 합은 11 + 13 = 24이므로 크기가 같은 분수의 분모와 분자의 합은 24의 배수입니다.</li><li>100보다 크고 200보다 작은 24의 배수는 120, 144, 168, 192입니다.</li><li>따라서 <span class=\"math-fraction\" role=\"img\" aria-label=\"65분의 55\"><span>55</span><span>65</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"78분의 66\"><span>66</span><span>78</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"91분의 77\"><span>77</span><span>91</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"104분의 88\"><span>88</span><span>104</span></span>로 모두 4개입니다.</li></ol>"
   },
   {
    "prompt": "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 13\"><span>13</span><span>16</span></span>과 크기가 같은 분수 중에서 분모와 분자의 합이 200보다 크고 400보다 작은 분수는 모두 몇 개인가요?</p>",
    "answer": "7개",
    "solution": "<ol><li><span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 13\"><span>13</span><span>16</span></span>의 분모와 분자의 합은 13 + 16 = 29이므로 크기가 같은 분수의 분모와 분자의 합은 29의 배수입니다.</li><li>200보다 크고 400보다 작은 29의 배수는 203, 232, 261, 290, 319, 348, 377입니다.</li><li>따라서 <span class=\"math-fraction\" role=\"img\" aria-label=\"112분의 91\"><span>91</span><span>112</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"128분의 104\"><span>104</span><span>128</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"144분의 117\"><span>117</span><span>144</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"160분의 130\"><span>130</span><span>160</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"176분의 143\"><span>143</span><span>176</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"192분의 156\"><span>156</span><span>192</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"208분의 169\"><span>169</span><span>208</span></span>로 모두 7개입니다.</li></ol>"
   }
  ]
 },
 "5-1s-u4-e1-mission-4": {
  "key": "silryeok51U4E1Mission4",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>분수 <span class=\"math-fraction\" role=\"img\" aria-label=\"173분의 116\"><span>116</span><span>173</span></span>의 분모에서 어떤 수를 뺐더니 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span>와 크기가 같은 분수가 되었다. 어떤 수를 구하세요.</p>",
    "answer": "28",
    "solution": "<ol><li>분자는 그대로 116이고 116 = 4 × 29이므로 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span>의 분모와 분자에 29를 곱한 <span class=\"math-fraction\" role=\"img\" aria-label=\"145분의 116\"><span>116</span><span>145</span></span>이 되었습니다.</li><li>분모가 173에서 145가 되었으므로 어떤 수는 173 − 145 = 28입니다.</li></ol>"
   },
   {
    "prompt": "<p>분수 <span class=\"math-fraction\" role=\"img\" aria-label=\"151분의 102\"><span>102</span><span>151</span></span>의 분모에서 어떤 수를 뺐더니 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 6\"><span>6</span><span>7</span></span>과 크기가 같은 분수가 되었다. 어떤 수를 구하세요.</p>",
    "answer": "32",
    "solution": "<ol><li>분자는 그대로 102이고 102 = 6 × 17이므로 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 6\"><span>6</span><span>7</span></span>의 분모와 분자에 17을 곱한 <span class=\"math-fraction\" role=\"img\" aria-label=\"119분의 102\"><span>102</span><span>119</span></span>가 되었습니다.</li><li>분모가 151에서 119가 되었으므로 어떤 수는 151 − 119 = 32입니다.</li></ol>"
   },
   {
    "prompt": "<p>분수 <span class=\"math-fraction\" role=\"img\" aria-label=\"199분의 135\"><span>135</span><span>199</span></span>의 분모에서 어떤 수를 뺐더니 <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span>와 크기가 같은 분수가 되었다. 어떤 수를 구하세요.</p>",
    "answer": "37",
    "solution": "<ol><li>분자는 그대로 135이고 135 = 5 × 27이므로 <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span>의 분모와 분자에 27을 곱한 <span class=\"math-fraction\" role=\"img\" aria-label=\"162분의 135\"><span>135</span><span>162</span></span>가 되었습니다.</li><li>분모가 199에서 162가 되었으므로 어떤 수는 199 − 162 = 37입니다.</li></ol>"
   }
  ]
 },
 "5-1s-u4-e2-example-2-2": {
  "key": "silryeok51U4E2Example22",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>분모와 분자의 최소공배수가 72이고, 기약분수로 나타내면 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>이 되는 분수를 구하세요.</p>",
    "answer": "18/24",
    "solution": "<ol><li>기약분수로 나타내면 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>이 되므로 구하는 분수는 <span class=\"math-fraction\" role=\"img\" aria-label=\"4 × □분의 3 × □\"><span>3 × □</span><span>4 × □</span></span> 꼴입니다.</li><li>3과 4의 공약수는 1뿐이므로 분모와 분자의 최소공배수는 3 × 4 × □ = 12 × □입니다.</li><li>12 × □ = 72에서 □ = 72 ÷ 12 = 6입니다.</li><li>구하는 분수는 <span class=\"math-fraction\" role=\"img\" aria-label=\"24분의 18\"><span>18</span><span>24</span></span>입니다.</li></ol>"
   },
   {
    "prompt": "<p>분모와 분자의 최소공배수가 90이고, 기약분수로 나타내면 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>가 되는 분수를 구하세요.</p>",
    "answer": "18/45",
    "solution": "<ol><li>기약분수로 나타내면 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>가 되므로 구하는 분수는 <span class=\"math-fraction\" role=\"img\" aria-label=\"5 × □분의 2 × □\"><span>2 × □</span><span>5 × □</span></span> 꼴입니다.</li><li>2와 5의 공약수는 1뿐이므로 분모와 분자의 최소공배수는 2 × 5 × □ = 10 × □입니다.</li><li>10 × □ = 90에서 □ = 90 ÷ 10 = 9입니다.</li><li>구하는 분수는 <span class=\"math-fraction\" role=\"img\" aria-label=\"45분의 18\"><span>18</span><span>45</span></span>입니다.</li></ol>"
   },
   {
    "prompt": "<p>분모와 분자의 최소공배수가 84이고, 기약분수로 나타내면 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 4\"><span>4</span><span>7</span></span>가 되는 분수를 구하세요.</p>",
    "answer": "12/21",
    "solution": "<ol><li>기약분수로 나타내면 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 4\"><span>4</span><span>7</span></span>가 되므로 구하는 분수는 <span class=\"math-fraction\" role=\"img\" aria-label=\"7 × □분의 4 × □\"><span>4 × □</span><span>7 × □</span></span> 꼴입니다.</li><li>4와 7의 공약수는 1뿐이므로 분모와 분자의 최소공배수는 4 × 7 × □ = 28 × □입니다.</li><li>28 × □ = 84에서 □ = 84 ÷ 28 = 3입니다.</li><li>구하는 분수는 <span class=\"math-fraction\" role=\"img\" aria-label=\"21분의 12\"><span>12</span><span>21</span></span>입니다.</li></ol>"
   }
  ]
 },
 "5-1s-u4-e2-mission-1": {
  "key": "silryeok51U4E2Mission1",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"91분의 21\"><span>21</span><span>91</span></span>과 크기가 같은 분수 중에서 분모가 세 자리 자연수인 분수는 모두 몇 개인가요?</p>",
    "answer": "69개",
    "solution": "<ol><li><span class=\"math-fraction\" role=\"img\" aria-label=\"91분의 21\"><span>21</span><span>91</span></span>을 기약분수로 나타내면 <span class=\"math-fraction\" role=\"img\" aria-label=\"13분의 3\"><span>3</span><span>13</span></span>이므로 크기가 같은 분수의 분모는 13의 배수입니다.</li><li>세 자리 수인 13의 배수는 13 × 8 = 104부터 13 × 76 = 988까지입니다.</li><li>따라서 모두 76 − 8 + 1 = 69(개)입니다.</li></ol>"
   },
   {
    "prompt": "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"85분의 15\"><span>15</span><span>85</span></span>와 크기가 같은 분수 중에서 분모가 세 자리 자연수인 분수는 모두 몇 개인가요?</p>",
    "answer": "53개",
    "solution": "<ol><li><span class=\"math-fraction\" role=\"img\" aria-label=\"85분의 15\"><span>15</span><span>85</span></span>를 기약분수로 나타내면 <span class=\"math-fraction\" role=\"img\" aria-label=\"17분의 3\"><span>3</span><span>17</span></span>이므로 크기가 같은 분수의 분모는 17의 배수입니다.</li><li>세 자리 수인 17의 배수는 17 × 6 = 102부터 17 × 58 = 986까지입니다.</li><li>따라서 모두 58 − 6 + 1 = 53(개)입니다.</li></ol>"
   },
   {
    "prompt": "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"57분의 33\"><span>33</span><span>57</span></span>과 크기가 같은 분수 중에서 분모가 세 자리 자연수인 분수는 모두 몇 개인가요?</p>",
    "answer": "47개",
    "solution": "<ol><li><span class=\"math-fraction\" role=\"img\" aria-label=\"57분의 33\"><span>33</span><span>57</span></span>을 기약분수로 나타내면 <span class=\"math-fraction\" role=\"img\" aria-label=\"19분의 11\"><span>11</span><span>19</span></span>이므로 크기가 같은 분수의 분모는 19의 배수입니다.</li><li>세 자리 수인 19의 배수는 19 × 6 = 114부터 19 × 52 = 988까지입니다.</li><li>따라서 모두 52 − 6 + 1 = 47(개)입니다.</li></ol>"
   }
  ]
 },
 "5-1s-u4-e2-mission-2": {
  "key": "silryeok51U4E2Mission2",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>어떤 분수의 분모에는 3배를 한 후 2를 더하고, 분자에는 2배를 한 후 6을 빼었더니 분모와 분자의 합이 184이고 약분하였더니 <span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 7\"><span>7</span><span>16</span></span>이 되었다. 어떤 분수를 구하세요.</p>",
    "answer": "31/42",
    "solution": "<ol><li>약분하여 <span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 7\"><span>7</span><span>16</span></span>이 되었으므로 바뀐 분수의 분모와 분자의 합은 23의 배수이고, 184 ÷ 23 = 8이므로 바뀐 분수는 <span class=\"math-fraction\" role=\"img\" aria-label=\"128분의 56\"><span>56</span><span>128</span></span>입니다.</li><li>분자: (어떤 분수의 분자) × 2 − 6 = 56이므로 분자는 (56 + 6) ÷ 2 = 31입니다.</li><li>분모: (어떤 분수의 분모) × 3 + 2 = 128이므로 분모는 (128 − 2) ÷ 3 = 42입니다.</li><li>어떤 분수는 <span class=\"math-fraction\" role=\"img\" aria-label=\"42분의 31\"><span>31</span><span>42</span></span>입니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 분수의 분모에는 2배를 한 후 5를 더하고, 분자에는 3배를 한 후 4를 빼었더니 분모와 분자의 합이 140이고 약분하였더니 <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 13\"><span>13</span><span>15</span></span>이 되었다. 어떤 분수를 구하세요.</p>",
    "answer": "23/35",
    "solution": "<ol><li>약분하여 <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 13\"><span>13</span><span>15</span></span>이 되었으므로 바뀐 분수의 분모와 분자의 합은 28의 배수이고, 140 ÷ 28 = 5이므로 바뀐 분수는 <span class=\"math-fraction\" role=\"img\" aria-label=\"75분의 65\"><span>65</span><span>75</span></span>입니다.</li><li>분자: (어떤 분수의 분자) × 3 − 4 = 65이므로 분자는 (65 + 4) ÷ 3 = 23입니다.</li><li>분모: (어떤 분수의 분모) × 2 + 5 = 75이므로 분모는 (75 − 5) ÷ 2 = 35입니다.</li><li>어떤 분수는 <span class=\"math-fraction\" role=\"img\" aria-label=\"35분의 23\"><span>23</span><span>35</span></span>입니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 분수의 분모에는 2배를 한 후 6을 더하고, 분자에는 3배를 한 후 12를 빼었더니 분모와 분자의 합이 105이고 약분하였더니 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>이 되었다. 어떤 분수를 구하세요.</p>",
    "answer": "19/27",
    "solution": "<ol><li>약분하여 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>이 되었으므로 바뀐 분수의 분모와 분자의 합은 7의 배수이고, 105 ÷ 7 = 15이므로 바뀐 분수는 <span class=\"math-fraction\" role=\"img\" aria-label=\"60분의 45\"><span>45</span><span>60</span></span>입니다.</li><li>분자: (어떤 분수의 분자) × 3 − 12 = 45이므로 분자는 (45 + 12) ÷ 3 = 19입니다.</li><li>분모: (어떤 분수의 분모) × 2 + 6 = 60이므로 분모는 (60 − 6) ÷ 2 = 27입니다.</li><li>어떤 분수는 <span class=\"math-fraction\" role=\"img\" aria-label=\"27분의 19\"><span>19</span><span>27</span></span>입니다.</li></ol>"
   }
  ]
 },
 "5-1s-u4-e2-mission-5": {
  "key": "silryeok51U4E2Mission5",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>아래와 같은 200개의 분수들 중에서 약분 할 수 없는 분수는 모두 몇 개인가요?</p><div class=\"equation\"><span class=\"math-fraction\" role=\"img\" aria-label=\"56분의 1\"><span>1</span><span>56</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"56분의 2\"><span>2</span><span>56</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"56분의 3\"><span>3</span><span>56</span></span>, …, <span class=\"math-fraction\" role=\"img\" aria-label=\"56분의 199\"><span>199</span><span>56</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"56분의 200\"><span>200</span><span>56</span></span></div>",
    "answer": "86개",
    "solution": "<ol><li>56 = 2 × 2 × 2 × 7이므로 분자가 2의 배수이거나 7의 배수이면 약분할 수 있습니다.</li><li>1부터 200까지 2의 배수는 100개, 7의 배수는 28개이고, 두 번 센 14의 배수는 14개입니다.</li><li>약분할 수 있는 분수는 100 + 28 − 14 = 114(개)입니다.</li><li>약분할 수 없는 분수는 200 − 114 = 86(개)입니다.</li></ol>"
   },
   {
    "prompt": "<p>아래와 같은 150개의 분수들 중에서 약분 할 수 없는 분수는 모두 몇 개인가요?</p><div class=\"equation\"><span class=\"math-fraction\" role=\"img\" aria-label=\"45분의 1\"><span>1</span><span>45</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"45분의 2\"><span>2</span><span>45</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"45분의 3\"><span>3</span><span>45</span></span>, …, <span class=\"math-fraction\" role=\"img\" aria-label=\"45분의 149\"><span>149</span><span>45</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"45분의 150\"><span>150</span><span>45</span></span></div>",
    "answer": "80개",
    "solution": "<ol><li>45 = 3 × 3 × 5이므로 분자가 3의 배수이거나 5의 배수이면 약분할 수 있습니다.</li><li>1부터 150까지 3의 배수는 50개, 5의 배수는 30개이고, 두 번 센 15의 배수는 10개입니다.</li><li>약분할 수 있는 분수는 50 + 30 − 10 = 70(개)입니다.</li><li>약분할 수 없는 분수는 150 − 70 = 80(개)입니다.</li></ol>"
   },
   {
    "prompt": "<p>아래와 같은 210개의 분수들 중에서 약분 할 수 없는 분수는 모두 몇 개인가요?</p><div class=\"equation\"><span class=\"math-fraction\" role=\"img\" aria-label=\"63분의 1\"><span>1</span><span>63</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"63분의 2\"><span>2</span><span>63</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"63분의 3\"><span>3</span><span>63</span></span>, …, <span class=\"math-fraction\" role=\"img\" aria-label=\"63분의 209\"><span>209</span><span>63</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"63분의 210\"><span>210</span><span>63</span></span></div>",
    "answer": "120개",
    "solution": "<ol><li>63 = 3 × 3 × 7이므로 분자가 3의 배수이거나 7의 배수이면 약분할 수 있습니다.</li><li>1부터 210까지 3의 배수는 70개, 7의 배수는 30개이고, 두 번 센 21의 배수는 10개입니다.</li><li>약분할 수 있는 분수는 70 + 30 − 10 = 90(개)입니다.</li><li>약분할 수 없는 분수는 210 − 90 = 120(개)입니다.</li></ol>"
   }
  ]
 },
 "5-1s-u4-e3-example-3-1": {
  "key": "silryeok51U4E3Example31",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 두 분수를 통분하려고 한다. 통분한 두 분수의 분자의 차가 가장 작을 때의 공통분모를 구하세요.</p><div class=\"equation\"><span class=\"math-fraction\" role=\"img\" aria-label=\"42분의 5\"><span>5</span><span>42</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"72분의 11\"><span>11</span><span>72</span></span></div>",
    "answer": "504",
    "solution": "<ol><li>공통분모가 클수록 통분한 분자도 같은 배수만큼 커지므로 분자의 차도 커집니다.</li><li>따라서 공통분모가 가장 작을 때, 즉 42와 72의 최소공배수일 때 분자의 차가 가장 작습니다.</li><li>42와 72의 최소공배수는 504이고, <span class=\"math-fraction\" role=\"img\" aria-label=\"42분의 5\"><span>5</span><span>42</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"504분의 60\"><span>60</span><span>504</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"72분의 11\"><span>11</span><span>72</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"504분의 77\"><span>77</span><span>504</span></span>로 분자의 차는 17입니다.</li><li>구하는 공통분모는 504입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 두 분수를 통분하려고 한다. 통분한 두 분수의 분자의 차가 가장 작을 때의 공통분모를 구하세요.</p><div class=\"equation\"><span class=\"math-fraction\" role=\"img\" aria-label=\"36분의 7\"><span>7</span><span>36</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"48분의 5\"><span>5</span><span>48</span></span></div>",
    "answer": "144",
    "solution": "<ol><li>공통분모가 클수록 통분한 분자도 같은 배수만큼 커지므로 분자의 차도 커집니다.</li><li>따라서 공통분모가 가장 작을 때, 즉 36과 48의 최소공배수일 때 분자의 차가 가장 작습니다.</li><li>36과 48의 최소공배수는 144이고, <span class=\"math-fraction\" role=\"img\" aria-label=\"36분의 7\"><span>7</span><span>36</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"144분의 28\"><span>28</span><span>144</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"48분의 5\"><span>5</span><span>48</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"144분의 15\"><span>15</span><span>144</span></span>로 분자의 차는 13입니다.</li><li>구하는 공통분모는 144입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 두 분수를 통분하려고 한다. 통분한 두 분수의 분자의 차가 가장 작을 때의 공통분모를 구하세요.</p><div class=\"equation\"><span class=\"math-fraction\" role=\"img\" aria-label=\"60분의 11\"><span>11</span><span>60</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"84분의 13\"><span>13</span><span>84</span></span></div>",
    "answer": "420",
    "solution": "<ol><li>공통분모가 클수록 통분한 분자도 같은 배수만큼 커지므로 분자의 차도 커집니다.</li><li>따라서 공통분모가 가장 작을 때, 즉 60과 84의 최소공배수일 때 분자의 차가 가장 작습니다.</li><li>60과 84의 최소공배수는 420이고, <span class=\"math-fraction\" role=\"img\" aria-label=\"60분의 11\"><span>11</span><span>60</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"420분의 77\"><span>77</span><span>420</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"84분의 13\"><span>13</span><span>84</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"420분의 65\"><span>65</span><span>420</span></span>로 분자의 차는 12입니다.</li><li>구하는 공통분모는 420입니다.</li></ol>"
   }
  ]
 },
 "5-1s-u4-e3-mission-1": {
  "key": "silryeok51U4E3Mission1",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>어떤 두 기약분수를 통분하면 통분한 두 분수의 분모의 합은 96이 된다. 통분한 두 분수의 분자의 합이 55이고 차가 1이 될 때, 두 기약분수를 구하세요.</p>",
    "answer": "7/12, 9/16",
    "solution": "<ol><li>통분한 두 분수의 분모는 같으므로 공통분모는 96 ÷ 2 = 48입니다.</li><li>분자의 합이 55, 차가 1이므로 큰 분자는 (55 + 1) ÷ 2 = 28, 작은 분자는 28 − 1 = 27입니다.</li><li><span class=\"math-fraction\" role=\"img\" aria-label=\"48분의 28\"><span>28</span><span>48</span></span>을 기약분수로 나타내면 <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 7\"><span>7</span><span>12</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"48분의 27\"><span>27</span><span>48</span></span>을 기약분수로 나타내면 <span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 9\"><span>9</span><span>16</span></span>입니다.</li><li>두 기약분수는 <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 7\"><span>7</span><span>12</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 9\"><span>9</span><span>16</span></span>입니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 두 기약분수를 통분하면 통분한 두 분수의 분모의 합은 120이 된다. 통분한 두 분수의 분자의 합이 89이고 차가 1이 될 때, 두 기약분수를 구하세요.</p>",
    "answer": "3/4, 11/15",
    "solution": "<ol><li>통분한 두 분수의 분모는 같으므로 공통분모는 120 ÷ 2 = 60입니다.</li><li>분자의 합이 89, 차가 1이므로 큰 분자는 (89 + 1) ÷ 2 = 45, 작은 분자는 45 − 1 = 44입니다.</li><li><span class=\"math-fraction\" role=\"img\" aria-label=\"60분의 45\"><span>45</span><span>60</span></span>를 기약분수로 나타내면 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"60분의 44\"><span>44</span><span>60</span></span>를 기약분수로 나타내면 <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 11\"><span>11</span><span>15</span></span>입니다.</li><li>두 기약분수는 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 11\"><span>11</span><span>15</span></span>입니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 두 기약분수를 통분하면 통분한 두 분수의 분모의 합은 72가 된다. 통분한 두 분수의 분자의 합이 41이고 차가 1이 될 때, 두 기약분수를 구하세요.</p>",
    "answer": "5/9, 7/12",
    "solution": "<ol><li>통분한 두 분수의 분모는 같으므로 공통분모는 72 ÷ 2 = 36입니다.</li><li>분자의 합이 41, 차가 1이므로 큰 분자는 (41 + 1) ÷ 2 = 21, 작은 분자는 21 − 1 = 20입니다.</li><li><span class=\"math-fraction\" role=\"img\" aria-label=\"36분의 21\"><span>21</span><span>36</span></span>을 기약분수로 나타내면 <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 7\"><span>7</span><span>12</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"36분의 20\"><span>20</span><span>36</span></span>을 기약분수로 나타내면 <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 5\"><span>5</span><span>9</span></span>입니다.</li><li>두 기약분수는 <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 5\"><span>5</span><span>9</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 7\"><span>7</span><span>12</span></span>입니다.</li></ol>"
   }
  ]
 },
 "5-1s-u4-e3-mission-4": {
  "key": "silryeok51U4E3Mission4",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 분수들의 크기를 비교하여 큰 수부터 차례로 기호를 쓰세요.</p><div class=\"equation\">㉠ <span class=\"math-fraction\" role=\"img\" aria-label=\"121분의 120\"><span>120</span><span>121</span></span>&nbsp; ㉡ <span class=\"math-fraction\" role=\"img\" aria-label=\"110분의 109\"><span>109</span><span>110</span></span>&nbsp; ㉢ <span class=\"math-fraction\" role=\"img\" aria-label=\"135분의 134\"><span>134</span><span>135</span></span><br>㉣ <span class=\"math-fraction\" role=\"img\" aria-label=\"80분의 79\"><span>79</span><span>80</span></span>&nbsp; ㉤ <span class=\"math-fraction\" role=\"img\" aria-label=\"154분의 153\"><span>153</span><span>154</span></span></div>",
    "answer": "㉤, ㉢, ㉠, ㉡, ㉣",
    "solution": "<ol><li>다섯 분수는 모두 분자가 분모보다 1 작은 분수이므로 1에서 각각 <span class=\"math-fraction\" role=\"img\" aria-label=\"121분의 1\"><span>1</span><span>121</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"110분의 1\"><span>1</span><span>110</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"135분의 1\"><span>1</span><span>135</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"80분의 1\"><span>1</span><span>80</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"154분의 1\"><span>1</span><span>154</span></span>만큼 작습니다.</li><li>1에서 빼는 단위분수가 작을수록 큰 수이고, 단위분수는 분모가 클수록 작습니다.</li><li>따라서 분모가 큰 분수일수록 크므로 큰 수부터 차례로 쓰면 ㉤, ㉢, ㉠, ㉡, ㉣입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 분수들의 크기를 비교하여 큰 수부터 차례로 기호를 쓰세요.</p><div class=\"equation\">㉠ <span class=\"math-fraction\" role=\"img\" aria-label=\"89분의 88\"><span>88</span><span>89</span></span>&nbsp; ㉡ <span class=\"math-fraction\" role=\"img\" aria-label=\"142분의 141\"><span>141</span><span>142</span></span>&nbsp; ㉢ <span class=\"math-fraction\" role=\"img\" aria-label=\"64분의 63\"><span>63</span><span>64</span></span><br>㉣ <span class=\"math-fraction\" role=\"img\" aria-label=\"113분의 112\"><span>112</span><span>113</span></span>&nbsp; ㉤ <span class=\"math-fraction\" role=\"img\" aria-label=\"98분의 97\"><span>97</span><span>98</span></span></div>",
    "answer": "㉡, ㉣, ㉤, ㉠, ㉢",
    "solution": "<ol><li>다섯 분수는 모두 분자가 분모보다 1 작은 분수이므로 1에서 각각 <span class=\"math-fraction\" role=\"img\" aria-label=\"89분의 1\"><span>1</span><span>89</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"142분의 1\"><span>1</span><span>142</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"64분의 1\"><span>1</span><span>64</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"113분의 1\"><span>1</span><span>113</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"98분의 1\"><span>1</span><span>98</span></span>만큼 작습니다.</li><li>1에서 빼는 단위분수가 작을수록 큰 수이고, 단위분수는 분모가 클수록 작습니다.</li><li>따라서 분모가 큰 분수일수록 크므로 큰 수부터 차례로 쓰면 ㉡, ㉣, ㉤, ㉠, ㉢입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 분수들의 크기를 비교하여 큰 수부터 차례로 기호를 쓰세요.</p><div class=\"equation\">㉠ <span class=\"math-fraction\" role=\"img\" aria-label=\"157분의 156\"><span>156</span><span>157</span></span>&nbsp; ㉡ <span class=\"math-fraction\" role=\"img\" aria-label=\"74분의 73\"><span>73</span><span>74</span></span>&nbsp; ㉢ <span class=\"math-fraction\" role=\"img\" aria-label=\"130분의 129\"><span>129</span><span>130</span></span><br>㉣ <span class=\"math-fraction\" role=\"img\" aria-label=\"206분의 205\"><span>205</span><span>206</span></span>&nbsp; ㉤ <span class=\"math-fraction\" role=\"img\" aria-label=\"102분의 101\"><span>101</span><span>102</span></span></div>",
    "answer": "㉣, ㉠, ㉢, ㉤, ㉡",
    "solution": "<ol><li>다섯 분수는 모두 분자가 분모보다 1 작은 분수이므로 1에서 각각 <span class=\"math-fraction\" role=\"img\" aria-label=\"157분의 1\"><span>1</span><span>157</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"74분의 1\"><span>1</span><span>74</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"130분의 1\"><span>1</span><span>130</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"206분의 1\"><span>1</span><span>206</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"102분의 1\"><span>1</span><span>102</span></span>만큼 작습니다.</li><li>1에서 빼는 단위분수가 작을수록 큰 수이고, 단위분수는 분모가 클수록 작습니다.</li><li>따라서 분모가 큰 분수일수록 크므로 큰 수부터 차례로 쓰면 ㉣, ㉠, ㉢, ㉤, ㉡입니다.</li></ol>"
   }
  ]
 },
 "5-1s-u4-e3-mission-6": {
  "key": "silryeok51U4E3Mission6",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 5\"><span>5</span><span>9</span></span>보다 크고 <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span>보다 작은 분수 중에서 분자가 ㉮인 분수는 모두 56개이다. ㉮는 얼마인가요? (단, ㉮는 5의 배수이다.)</p>",
    "answer": "95",
    "solution": "<ol><li>㉮ = 5 × □라 하면 <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 5\"><span>5</span><span>9</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"9 × □분의 5 × □\"><span>5 × □</span><span>9 × □</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"6 × □분의 5 × □\"><span>5 × □</span><span>6 × □</span></span>입니다.</li><li>분자가 같을 때 분모가 작을수록 큰 분수이므로, 분모는 6 × □보다 크고 9 × □보다 작은 수입니다.</li><li>이런 분모는 9 × □ − 6 × □ − 1 = 3 × □ − 1(개)이므로 3 × □ − 1 = 56, □ = 57 ÷ 3 = 19입니다.</li><li>㉮ = 5 × 19 = 95입니다.</li></ol>"
   },
   {
    "prompt": "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span>보다 크고 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>보다 작은 분수 중에서 분자가 ㉮인 분수는 모두 41개이다. ㉮는 얼마인가요? (단, ㉮는 3의 배수이다.)</p>",
    "answer": "63",
    "solution": "<ol><li>㉮ = 3 × □라 하면 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"7 × □분의 3 × □\"><span>3 × □</span><span>7 × □</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5 × □분의 3 × □\"><span>3 × □</span><span>5 × □</span></span>입니다.</li><li>분자가 같을 때 분모가 작을수록 큰 분수이므로, 분모는 5 × □보다 크고 7 × □보다 작은 수입니다.</li><li>이런 분모는 7 × □ − 5 × □ − 1 = 2 × □ − 1(개)이므로 2 × □ − 1 = 41, □ = 42 ÷ 2 = 21입니다.</li><li>㉮ = 3 × 21 = 63입니다.</li></ol>"
   },
   {
    "prompt": "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 7\"><span>7</span><span>12</span></span>보다 크고 <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 7\"><span>7</span><span>9</span></span>보다 작은 분수 중에서 분자가 ㉮인 분수는 모두 59개이다. ㉮는 얼마인가요? (단, ㉮는 7의 배수이다.)</p>",
    "answer": "140",
    "solution": "<ol><li>㉮ = 7 × □라 하면 <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 7\"><span>7</span><span>12</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"12 × □분의 7 × □\"><span>7 × □</span><span>12 × □</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 7\"><span>7</span><span>9</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"9 × □분의 7 × □\"><span>7 × □</span><span>9 × □</span></span>입니다.</li><li>분자가 같을 때 분모가 작을수록 큰 분수이므로, 분모는 9 × □보다 크고 12 × □보다 작은 수입니다.</li><li>이런 분모는 12 × □ − 9 × □ − 1 = 3 × □ − 1(개)이므로 3 × □ − 1 = 59, □ = 60 ÷ 3 = 20입니다.</li><li>㉮ = 7 × 20 = 140입니다.</li></ol>"
   }
  ]
 },
 "5-1s-u4-e4-example-4-4": {
  "key": "silryeok51U4E4Example44",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음을 모두 만족하는 진분수 <span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 ㉡\"><span>㉡</span><span>㉠</span></span>을 기약분수로 나타내세요.</p><ul class=\"source41-condition-list\"><li>㉠과 ㉡은 짝수이고 7의 배수이다.</li><li>㉠과 ㉡은 30보다 크고 80보다 작다.</li><li>진분수 <span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 ㉡\"><span>㉡</span><span>㉠</span></span>을 기약분수로 나타내면 분모와 분자의 합이 9이다.</li></ul>",
    "answer": "4/5",
    "solution": "<ol><li>㉠과 ㉡은 짝수이고 7의 배수이므로 14의 배수입니다. 30보다 크고 80보다 작은 14의 배수는 42, 56, 70입니다.</li><li>이 수로 만들 수 있는 진분수를 기약분수로 나타내면 <span class=\"math-fraction\" role=\"img\" aria-label=\"56분의 42\"><span>42</span><span>56</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>(합 7), <span class=\"math-fraction\" role=\"img\" aria-label=\"70분의 42\"><span>42</span><span>70</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>(합 8), <span class=\"math-fraction\" role=\"img\" aria-label=\"70분의 56\"><span>56</span><span>70</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span>(합 9)입니다.</li><li>분모와 분자의 합이 9인 것은 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span>입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음을 모두 만족하는 진분수 <span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 ㉡\"><span>㉡</span><span>㉠</span></span>을 기약분수로 나타내세요.</p><ul class=\"source41-condition-list\"><li>㉠과 ㉡은 짝수이고 5의 배수이다.</li><li>㉠과 ㉡은 20보다 크고 70보다 작다.</li><li>진분수 <span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 ㉡\"><span>㉡</span><span>㉠</span></span>을 기약분수로 나타내면 분모와 분자의 합이 11이다.</li></ul>",
    "answer": "5/6",
    "solution": "<ol><li>㉠과 ㉡은 짝수이고 5의 배수이므로 10의 배수입니다. 20보다 크고 70보다 작은 10의 배수는 30, 40, 50, 60입니다.</li><li>이 수로 만들 수 있는 진분수를 기약분수로 나타내면 <span class=\"math-fraction\" role=\"img\" aria-label=\"40분의 30\"><span>30</span><span>40</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>(합 7), <span class=\"math-fraction\" role=\"img\" aria-label=\"50분의 30\"><span>30</span><span>50</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>(합 8), <span class=\"math-fraction\" role=\"img\" aria-label=\"60분의 30\"><span>30</span><span>60</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span>(합 3), <span class=\"math-fraction\" role=\"img\" aria-label=\"50분의 40\"><span>40</span><span>50</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span>(합 9), <span class=\"math-fraction\" role=\"img\" aria-label=\"60분의 40\"><span>40</span><span>60</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>(합 5), <span class=\"math-fraction\" role=\"img\" aria-label=\"60분의 50\"><span>50</span><span>60</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span>(합 11)입니다.</li><li>분모와 분자의 합이 11인 것은 <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span>입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음을 모두 만족하는 진분수 <span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 ㉡\"><span>㉡</span><span>㉠</span></span>을 기약분수로 나타내세요.</p><ul class=\"source41-condition-list\"><li>㉠과 ㉡은 짝수이고 9의 배수이다.</li><li>㉠과 ㉡은 30보다 크고 100보다 작다.</li><li>진분수 <span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 ㉡\"><span>㉡</span><span>㉠</span></span>을 기약분수로 나타내면 분모와 분자의 합이 8이다.</li></ul>",
    "answer": "3/5",
    "solution": "<ol><li>㉠과 ㉡은 짝수이고 9의 배수이므로 18의 배수입니다. 30보다 크고 100보다 작은 18의 배수는 36, 54, 72, 90입니다.</li><li>이 수로 만들 수 있는 진분수를 기약분수로 나타내면 <span class=\"math-fraction\" role=\"img\" aria-label=\"54분의 36\"><span>36</span><span>54</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>(합 5), <span class=\"math-fraction\" role=\"img\" aria-label=\"72분의 36\"><span>36</span><span>72</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span>(합 3), <span class=\"math-fraction\" role=\"img\" aria-label=\"90분의 36\"><span>36</span><span>90</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>(합 7), <span class=\"math-fraction\" role=\"img\" aria-label=\"72분의 54\"><span>54</span><span>72</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>(합 7), <span class=\"math-fraction\" role=\"img\" aria-label=\"90분의 54\"><span>54</span><span>90</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>(합 8), <span class=\"math-fraction\" role=\"img\" aria-label=\"90분의 72\"><span>72</span><span>90</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span>(합 9)입니다.</li><li>분모와 분자의 합이 8인 것은 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>입니다.</li></ol>"
   }
  ]
 },
 "5-1s-u4-e4-mission-3": {
  "key": "silryeok51U4E4Mission3",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span>보다 크고 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>보다 작은 분수 중에서 분자가 15인 분수는 모두 몇 개인가요?</p>",
    "answer": "12개",
    "solution": "<ol><li><span class=\"math-fraction\" role=\"img\" aria-label=\"□분의 15\"><span>15</span><span>□</span></span>가 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span>보다 크려면 통분하여 분자를 비교할 때 3 × □ &lt; 15 × 7 = 105이어야 하므로 □는 34 이하입니다.</li><li><span class=\"math-fraction\" role=\"img\" aria-label=\"□분의 15\"><span>15</span><span>□</span></span>가 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>보다 작으려면 2 × □ &gt; 15 × 3 = 45이어야 하므로 □는 23 이상입니다.</li><li>□는 23부터 34까지이므로 분자가 15인 분수는 모두 34 − 23 + 1 = 12(개)입니다.</li></ol>"
   },
   {
    "prompt": "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>보다 크고 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>보다 작은 분수 중에서 분자가 12인 분수는 모두 몇 개인가요?</p>",
    "answer": "13개",
    "solution": "<ol><li><span class=\"math-fraction\" role=\"img\" aria-label=\"□분의 12\"><span>12</span><span>□</span></span>가 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>보다 크려면 통분하여 분자를 비교할 때 2 × □ &lt; 12 × 5 = 60이어야 하므로 □는 29 이하입니다.</li><li><span class=\"math-fraction\" role=\"img\" aria-label=\"□분의 12\"><span>12</span><span>□</span></span>가 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>보다 작으려면 3 × □ &gt; 12 × 4 = 48이어야 하므로 □는 17 이상입니다.</li><li>□는 17부터 29까지이므로 분자가 12인 분수는 모두 29 − 17 + 1 = 13(개)입니다.</li></ol>"
   },
   {
    "prompt": "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 4\"><span>4</span><span>9</span></span>보다 크고 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 5\"><span>5</span><span>7</span></span>보다 작은 분수 중에서 분자가 20인 분수는 모두 몇 개인가요?</p>",
    "answer": "16개",
    "solution": "<ol><li><span class=\"math-fraction\" role=\"img\" aria-label=\"□분의 20\"><span>20</span><span>□</span></span>이 <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 4\"><span>4</span><span>9</span></span>보다 크려면 통분하여 분자를 비교할 때 4 × □ &lt; 20 × 9 = 180이어야 하므로 □는 44 이하입니다.</li><li><span class=\"math-fraction\" role=\"img\" aria-label=\"□분의 20\"><span>20</span><span>□</span></span>이 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 5\"><span>5</span><span>7</span></span>보다 작으려면 5 × □ &gt; 20 × 7 = 140이어야 하므로 □는 29 이상입니다.</li><li>□는 29부터 44까지이므로 분자가 20인 분수는 모두 44 − 29 + 1 = 16(개)입니다.</li></ol>"
   }
  ]
 },
 "5-1s-u4-e4-mission-4": {
  "key": "silryeok51U4E4Mission4",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 1\"><span>1</span><span>8</span></span>과 <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 7\"><span>7</span><span>12</span></span> 사이에 있는 분수 중에서 분모가 72인 기약분수는 모두 몇 개인가요?</p>",
    "answer": "11개",
    "solution": "<ol><li>분모를 72로 통분하면 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 1\"><span>1</span><span>8</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"72분의 9\"><span>9</span><span>72</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 7\"><span>7</span><span>12</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"72분의 42\"><span>42</span><span>72</span></span>입니다.</li><li>분자는 10부터 41까지의 수이고, 기약분수가 되려면 분자가 2, 3의 배수가 아니어야 합니다.</li><li>이런 분자는 11, 13, 17, 19, 23, 25, 29, 31, 35, 37, 41로 모두 11개입니다.</li></ol>"
   },
   {
    "prompt": "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span>과 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span> 사이에 있는 분수 중에서 분모가 48인 기약분수는 모두 몇 개인가요?</p>",
    "answer": "7개",
    "solution": "<ol><li>분모를 48로 통분하면 <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"48분의 8\"><span>8</span><span>48</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"48분의 30\"><span>30</span><span>48</span></span>입니다.</li><li>분자는 9부터 29까지의 수이고, 기약분수가 되려면 분자가 2, 3의 배수가 아니어야 합니다.</li><li>이런 분자는 11, 13, 17, 19, 23, 25, 29로 모두 7개입니다.</li></ol>"
   },
   {
    "prompt": "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span>과 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span> 사이에 있는 분수 중에서 분모가 40인 기약분수는 모두 몇 개인가요?</p>",
    "answer": "9개",
    "solution": "<ol><li>분모를 40으로 통분하면 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"40분의 8\"><span>8</span><span>40</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"40분의 30\"><span>30</span><span>40</span></span>입니다.</li><li>분자는 9부터 29까지의 수이고, 기약분수가 되려면 분자가 2, 5의 배수가 아니어야 합니다.</li><li>이런 분자는 9, 11, 13, 17, 19, 21, 23, 27, 29로 모두 9개입니다.</li></ol>"
   }
  ]
 },
 "5-1s-u4-e4-mission-5": {
  "key": "silryeok51U4E4Mission5",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"14분의 11\"><span>11</span><span>14</span></span>과 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 21분의 20\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"21분의 20\"><span>20</span><span>21</span></span></span> 사이에 있는 분수 중에서 분모가 7인 분수는 모두 몇 개인가요? (단, 자연수가 되는 분수는 생각하지 않는다.)</p>",
    "answer": "31개",
    "solution": "<ol><li>분모가 7인 분수 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 □\"><span>□</span><span>7</span></span>에서 <span class=\"math-fraction\" role=\"img\" aria-label=\"14분의 11\"><span>11</span><span>14</span></span> &lt; <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 □\"><span>□</span><span>7</span></span>이려면 □ × 14 &gt; 11 × 7 = 77이므로 □는 6 이상입니다.</li><li><span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 21분의 20\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"21분의 20\"><span>20</span><span>21</span></span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"21분의 125\"><span>125</span><span>21</span></span>이고 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 □\"><span>□</span><span>7</span></span> &lt; <span class=\"math-fraction\" role=\"img\" aria-label=\"21분의 125\"><span>125</span><span>21</span></span>이려면 □ × 21 &lt; 125 × 7 = 875이므로 □는 41 이하입니다.</li><li>□는 6부터 41까지 36개이고, 이 중 자연수가 되는 7, 14, 21, 28, 35의 5개를 빼면 36 − 5 = 31(개)입니다.</li></ol>"
   },
   {
    "prompt": "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span>와 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 9분의 7\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 7\"><span>7</span><span>9</span></span></span> 사이에 있는 분수 중에서 분모가 5인 분수는 모두 몇 개인가요? (단, 자연수가 되는 분수는 생각하지 않는다.)</p>",
    "answer": "15개",
    "solution": "<ol><li>분모가 5인 분수 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 □\"><span>□</span><span>5</span></span>에서 <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span> &lt; <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 □\"><span>□</span><span>5</span></span>이려면 □ × 6 &gt; 5 × 5 = 25이므로 □는 5 이상입니다.</li><li><span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 9분의 7\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 7\"><span>7</span><span>9</span></span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 43\"><span>43</span><span>9</span></span>이고 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 □\"><span>□</span><span>5</span></span> &lt; <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 43\"><span>43</span><span>9</span></span>이려면 □ × 9 &lt; 43 × 5 = 215이므로 □는 23 이하입니다.</li><li>□는 5부터 23까지 19개이고, 이 중 자연수가 되는 5, 10, 15, 20의 4개를 빼면 19 − 4 = 15(개)입니다.</li></ol>"
   },
   {
    "prompt": "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 7\"><span>7</span><span>10</span></span>과 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"6과 15분의 11\"><span>6</span><span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 11\"><span>11</span><span>15</span></span></span> 사이에 있는 분수 중에서 분모가 11인 분수는 모두 몇 개인가요? (단, 자연수가 되는 분수는 생각하지 않는다.)</p>",
    "answer": "61개",
    "solution": "<ol><li>분모가 11인 분수 <span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 □\"><span>□</span><span>11</span></span>에서 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 7\"><span>7</span><span>10</span></span> &lt; <span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 □\"><span>□</span><span>11</span></span>이려면 □ × 10 &gt; 7 × 11 = 77이므로 □는 8 이상입니다.</li><li><span class=\"math-mixed-number\" role=\"img\" aria-label=\"6과 15분의 11\"><span>6</span><span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 11\"><span>11</span><span>15</span></span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 101\"><span>101</span><span>15</span></span>이고 <span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 □\"><span>□</span><span>11</span></span> &lt; <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 101\"><span>101</span><span>15</span></span>이려면 □ × 15 &lt; 101 × 11 = 1111이므로 □는 74 이하입니다.</li><li>□는 8부터 74까지 67개이고, 이 중 자연수가 되는 11, 22, 33, 44, 55, 66의 6개를 빼면 67 − 6 = 61(개)입니다.</li></ol>"
   }
  ]
 },
 "5-1s-u4-e4-mission-6": {
  "key": "silryeok51U4E4Mission6",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 조건을 모두 만족하는 진분수 <span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 ㉡\"><span>㉡</span><span>㉠</span></span>을 구하세요.</p><ul class=\"source41-condition-list\"><li>㉠과 ㉡은 홀수이고 9의 배수이다.</li><li>㉠과 ㉡은 30보다 크고 81보다 작다.</li></ul>",
    "answer": "45/63",
    "solution": "<ol><li>30보다 크고 81보다 작은 9의 배수는 36, 45, 54, 63, 72입니다.</li><li>이 중 홀수는 45와 63입니다.</li><li>진분수는 분자가 분모보다 작으므로 ㉡ = 45, ㉠ = 63이고, 구하는 진분수는 <span class=\"math-fraction\" role=\"img\" aria-label=\"63분의 45\"><span>45</span><span>63</span></span>입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 조건을 모두 만족하는 진분수 <span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 ㉡\"><span>㉡</span><span>㉠</span></span>을 구하세요.</p><ul class=\"source41-condition-list\"><li>㉠과 ㉡은 홀수이고 7의 배수이다.</li><li>㉠과 ㉡은 30보다 크고 60보다 작다.</li></ul>",
    "answer": "35/49",
    "solution": "<ol><li>30보다 크고 60보다 작은 7의 배수는 35, 42, 49, 56입니다.</li><li>이 중 홀수는 35와 49입니다.</li><li>진분수는 분자가 분모보다 작으므로 ㉡ = 35, ㉠ = 49이고, 구하는 진분수는 <span class=\"math-fraction\" role=\"img\" aria-label=\"49분의 35\"><span>35</span><span>49</span></span>입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 조건을 모두 만족하는 진분수 <span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 ㉡\"><span>㉡</span><span>㉠</span></span>을 구하세요.</p><ul class=\"source41-condition-list\"><li>㉠과 ㉡은 홀수이고 11의 배수이다.</li><li>㉠과 ㉡은 40보다 크고 90보다 작다.</li></ul>",
    "answer": "55/77",
    "solution": "<ol><li>40보다 크고 90보다 작은 11의 배수는 44, 55, 66, 77, 88입니다.</li><li>이 중 홀수는 55와 77입니다.</li><li>진분수는 분자가 분모보다 작으므로 ㉡ = 55, ㉠ = 77이고, 구하는 진분수는 <span class=\"math-fraction\" role=\"img\" aria-label=\"77분의 55\"><span>55</span><span>77</span></span>입니다.</li></ol>"
   }
  ]
 }
};
  root.HSE_SILRYEOK_POOLS = Object.assign(root.HSE_SILRYEOK_POOLS || {}, POOLS);
})(typeof window !== "undefined" ? window : globalThis);
