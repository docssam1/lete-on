// 2026-11-29: 5-2 실력 교재 검증 3문항(묶음 u6). 키는 실력 원문 id(5-2s-…). pool[0]은 원문(황소수학 초등 실력 5-2), pool[1]·[2]는 같은 구조·다른 수.
// 2026-11-30: 깨끗한 판(실력 5-2 단평1차)으로 pool[0]을 원문과 다시 대조해 고쳤다(그림·문장 차이는 각 생성기 주석 참고).
// 형식: { key, resultContract, answerVisualRequired, pool: [{ prompt, answer, solution, answerVisual? } ×3] } — source-4-1-silryeok.js가 고정 3문항으로 낸다.
// u6(평균과 가능성): 그림은 poolwork-u6/build.py가 만든 인라인 SVG, 답은 poolwork-u6/verify.py로 독립 계산(완전 탐색).
(function (root) {
  "use strict";
  const POOLS = {
 "5-2s-u6-e1-exploration": {
 "key": "silryeok52U6E1Exploration",
 "resultContract": "single-value",
 "answerVisualRequired": true,
 "pool": [
  {
   "prompt": "<p>선미는 통계청에서 1인당 육류 소비량에 대한 자료를 찾아 꺾은선그래프로 나타내었다. 2011년부터 2016년까지의 소비량의 평균이 2012년부터 2015년까지의 소비량의 평균과 같을 때 꺾은선그래프를 완성해 보세요.</p><svg viewBox=\"0 0 318 254\" style=\"width:100%;max-width:340px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"1인당 육류 소비량 꺾은선그래프, 2016년 값 비어 있음\" data-ylo=\"40\" data-cell-h=\"8\" data-gb=\"166\"><g style=\"font-family:inherit;fill:#222\"><text x=\"188\" y=\"12\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-weight:700\">1인당 육류 소비량</text><path d=\"M62 158H314M62 150H314M62 142H314M62 134H314M62 118H314M62 110H314M62 102H314M62 94H314M62 78H314M62 70H314M62 62H314M62 54H314M62 38H314M62 30H314\" style=\"fill:none;stroke:#b8b8b8;stroke-width:0.6px;stroke-dasharray:2 1.5\"/><path d=\"M62 166H314M62 126H314M62 86H314M62 46H314\" style=\"fill:none;stroke:#666;stroke-width:0.8px\"/><path d=\"M62 190H314\" style=\"fill:none;stroke:#666;stroke-width:0.8px\"/><path d=\"M104 26V232M146 26V232M188 26V232M230 26V232M272 26V232\" style=\"fill:none;stroke:#555;stroke-width:0.7px\"/><rect x=\"2\" y=\"167\" width=\"312\" height=\"20\" style=\"fill:#fff;stroke:none\"/><path d=\"M2 172Q8.5 168 15 172T28 172Q34.5 176 41 172T54 172Q60.5 168 67 172T80 172Q86.5 176 93 172T106 172Q112.5 168 119 172T132 172Q138.5 176 145 172T158 172Q164.5 168 171 172T184 172Q190.5 176 197 172T210 172Q216.5 168 223 172T236 172Q242.5 176 249 172T262 172Q268.5 168 275 172T288 172Q294.5 176 301 172T314 172M2 182Q8.5 178 15 182T28 182Q34.5 186 41 182T54 182Q60.5 178 67 182T80 182Q86.5 186 93 182T106 182Q112.5 178 119 182T132 182Q138.5 186 145 182T158 182Q164.5 178 171 182T184 182Q190.5 186 197 182T210 182Q216.5 178 223 182T236 182Q242.5 186 249 182T262 182Q268.5 178 275 182T288 182Q294.5 186 301 182T314 182\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><line x1=\"62\" y1=\"20\" x2=\"62\" y2=\"232\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"2\" y1=\"190\" x2=\"314\" y2=\"190\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"2\" y1=\"212\" x2=\"62\" y2=\"212\" style=\"stroke:#222;stroke-width:0.8px\"/><rect x=\"2\" y=\"20\" width=\"312\" height=\"212\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><line x1=\"2\" y1=\"190\" x2=\"62\" y2=\"232\" style=\"stroke:#222;stroke-width:0.8px\"/><text x=\"8\" y=\"28\" text-anchor=\"start\" dominant-baseline=\"central\" style=\"font-size:10.5px\">(kg)</text><text x=\"57\" y=\"166\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:11px\">40</text><text x=\"57\" y=\"126\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:11px\">45</text><text x=\"57\" y=\"86\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:11px\">50</text><text x=\"57\" y=\"46\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:11px\">55</text><text x=\"57\" y=\"184\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:11px\">0</text><text x=\"6\" y=\"200\" text-anchor=\"start\" dominant-baseline=\"central\" style=\"font-size:10.5px\">소비량</text><text x=\"59\" y=\"223\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:10.5px\">연도</text><text x=\"83\" y=\"201\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">2011</text><text x=\"125\" y=\"201\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">2012</text><text x=\"167\" y=\"201\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">2013</text><text x=\"209\" y=\"201\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">2014</text><text x=\"251\" y=\"201\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">2015</text><text x=\"293\" y=\"201\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">2016</text><text x=\"310\" y=\"222\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:10.5px\">(년)</text><text x=\"314\" y=\"243\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:10px\">[출처: 통계청, 2018년]</text><polyline points=\"83,134 125,118 167,94 209,70 251,62\" style=\"fill:none;stroke:#222;stroke-width:1.6px\" data-pts=\"0:44;1:46;2:49;3:52;4:53\"/><circle cx=\"83\" cy=\"134\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"125\" cy=\"118\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"167\" cy=\"94\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"209\" cy=\"70\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"251\" cy=\"62\" r=\"2.6\" style=\"fill:#222\"/></g></svg>",
   "answer": "2016년: 56kg",
   "solution": "<ol><li>2012년부터 2015년까지의 소비량은 46kg, 49kg, 52kg, 53kg이므로 합은 46 + 49 + 52 + 53 = 200(kg)이고, 평균은 200 ÷ 4 = 50(kg)입니다.</li><li>2011년부터 2016년까지 6년의 평균도 50kg이므로 6년 동안의 합은 50 × 6 = 300(kg)입니다.</li><li>2016년의 소비량은 300 − 44 − 200 = 56(kg)입니다.</li><li>2016년 자리의 56kg 높이에 점을 찍고 2015년의 점과 선분으로 이어 꺾은선그래프를 완성합니다.</li></ol>",
   "answerVisual": "<svg viewBox=\"0 0 318 254\" style=\"width:100%;max-width:340px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"1인당 육류 소비량 꺾은선그래프 완성\" data-ylo=\"40\" data-cell-h=\"8\" data-gb=\"166\"><g style=\"font-family:inherit;fill:#222\"><text x=\"188\" y=\"12\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-weight:700\">1인당 육류 소비량</text><path d=\"M62 158H314M62 150H314M62 142H314M62 134H314M62 118H314M62 110H314M62 102H314M62 94H314M62 78H314M62 70H314M62 62H314M62 54H314M62 38H314M62 30H314\" style=\"fill:none;stroke:#b8b8b8;stroke-width:0.6px;stroke-dasharray:2 1.5\"/><path d=\"M62 166H314M62 126H314M62 86H314M62 46H314\" style=\"fill:none;stroke:#666;stroke-width:0.8px\"/><path d=\"M62 190H314\" style=\"fill:none;stroke:#666;stroke-width:0.8px\"/><path d=\"M104 26V232M146 26V232M188 26V232M230 26V232M272 26V232\" style=\"fill:none;stroke:#555;stroke-width:0.7px\"/><rect x=\"2\" y=\"167\" width=\"312\" height=\"20\" style=\"fill:#fff;stroke:none\"/><path d=\"M2 172Q8.5 168 15 172T28 172Q34.5 176 41 172T54 172Q60.5 168 67 172T80 172Q86.5 176 93 172T106 172Q112.5 168 119 172T132 172Q138.5 176 145 172T158 172Q164.5 168 171 172T184 172Q190.5 176 197 172T210 172Q216.5 168 223 172T236 172Q242.5 176 249 172T262 172Q268.5 168 275 172T288 172Q294.5 176 301 172T314 172M2 182Q8.5 178 15 182T28 182Q34.5 186 41 182T54 182Q60.5 178 67 182T80 182Q86.5 186 93 182T106 182Q112.5 178 119 182T132 182Q138.5 186 145 182T158 182Q164.5 178 171 182T184 182Q190.5 186 197 182T210 182Q216.5 178 223 182T236 182Q242.5 186 249 182T262 182Q268.5 178 275 182T288 182Q294.5 186 301 182T314 182\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><line x1=\"62\" y1=\"20\" x2=\"62\" y2=\"232\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"2\" y1=\"190\" x2=\"314\" y2=\"190\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"2\" y1=\"212\" x2=\"62\" y2=\"212\" style=\"stroke:#222;stroke-width:0.8px\"/><rect x=\"2\" y=\"20\" width=\"312\" height=\"212\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><line x1=\"2\" y1=\"190\" x2=\"62\" y2=\"232\" style=\"stroke:#222;stroke-width:0.8px\"/><text x=\"8\" y=\"28\" text-anchor=\"start\" dominant-baseline=\"central\" style=\"font-size:10.5px\">(kg)</text><text x=\"57\" y=\"166\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:11px\">40</text><text x=\"57\" y=\"126\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:11px\">45</text><text x=\"57\" y=\"86\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:11px\">50</text><text x=\"57\" y=\"46\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:11px\">55</text><text x=\"57\" y=\"184\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:11px\">0</text><text x=\"6\" y=\"200\" text-anchor=\"start\" dominant-baseline=\"central\" style=\"font-size:10.5px\">소비량</text><text x=\"59\" y=\"223\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:10.5px\">연도</text><text x=\"83\" y=\"201\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">2011</text><text x=\"125\" y=\"201\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">2012</text><text x=\"167\" y=\"201\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">2013</text><text x=\"209\" y=\"201\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">2014</text><text x=\"251\" y=\"201\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">2015</text><text x=\"293\" y=\"201\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">2016</text><text x=\"310\" y=\"222\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:10.5px\">(년)</text><text x=\"314\" y=\"243\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:10px\">[출처: 통계청, 2018년]</text><polyline points=\"83,134 125,118 167,94 209,70 251,62\" style=\"fill:none;stroke:#222;stroke-width:1.6px\" data-pts=\"0:44;1:46;2:49;3:52;4:53\"/><circle cx=\"83\" cy=\"134\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"125\" cy=\"118\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"167\" cy=\"94\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"209\" cy=\"70\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"251\" cy=\"62\" r=\"2.6\" style=\"fill:#222\"/><line x1=\"251\" y1=\"62\" x2=\"293\" y2=\"38\" style=\"stroke:#c94a3a;stroke-width:1.8px\" data-pts=\"5:56\"/><circle cx=\"293\" cy=\"38\" r=\"3\" style=\"fill:#c94a3a\"/></g></svg>"
  },
  {
   "prompt": "<p>준호는 어느 과수원의 연도별 사과 생산량을 조사하여 꺾은선그래프로 나타내었다. 2015년부터 2020년까지의 생산량의 평균이 2016년부터 2019년까지의 생산량의 평균과 같을 때 꺾은선그래프를 완성해 보세요.</p><svg viewBox=\"0 0 318 238\" style=\"width:100%;max-width:340px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"과수원의 사과 생산량 꺾은선그래프, 2020년 값 비어 있음\" data-ylo=\"30\" data-cell-h=\"8\" data-gb=\"166\"><g style=\"font-family:inherit;fill:#222\"><text x=\"188\" y=\"12\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-weight:700\">과수원의 사과 생산량</text><path d=\"M62 158H314M62 150H314M62 142H314M62 134H314M62 118H314M62 110H314M62 102H314M62 94H314M62 78H314M62 70H314M62 62H314M62 54H314M62 38H314M62 30H314\" style=\"fill:none;stroke:#b8b8b8;stroke-width:0.6px;stroke-dasharray:2 1.5\"/><path d=\"M62 166H314M62 126H314M62 86H314M62 46H314\" style=\"fill:none;stroke:#666;stroke-width:0.8px\"/><path d=\"M62 190H314\" style=\"fill:none;stroke:#666;stroke-width:0.8px\"/><path d=\"M104 26V232M146 26V232M188 26V232M230 26V232M272 26V232\" style=\"fill:none;stroke:#555;stroke-width:0.7px\"/><rect x=\"2\" y=\"167\" width=\"312\" height=\"20\" style=\"fill:#fff;stroke:none\"/><path d=\"M2 172Q8.5 168 15 172T28 172Q34.5 176 41 172T54 172Q60.5 168 67 172T80 172Q86.5 176 93 172T106 172Q112.5 168 119 172T132 172Q138.5 176 145 172T158 172Q164.5 168 171 172T184 172Q190.5 176 197 172T210 172Q216.5 168 223 172T236 172Q242.5 176 249 172T262 172Q268.5 168 275 172T288 172Q294.5 176 301 172T314 172M2 182Q8.5 178 15 182T28 182Q34.5 186 41 182T54 182Q60.5 178 67 182T80 182Q86.5 186 93 182T106 182Q112.5 178 119 182T132 182Q138.5 186 145 182T158 182Q164.5 178 171 182T184 182Q190.5 186 197 182T210 182Q216.5 178 223 182T236 182Q242.5 186 249 182T262 182Q268.5 178 275 182T288 182Q294.5 186 301 182T314 182\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><line x1=\"62\" y1=\"20\" x2=\"62\" y2=\"232\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"2\" y1=\"190\" x2=\"314\" y2=\"190\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"2\" y1=\"212\" x2=\"62\" y2=\"212\" style=\"stroke:#222;stroke-width:0.8px\"/><rect x=\"2\" y=\"20\" width=\"312\" height=\"212\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><line x1=\"2\" y1=\"190\" x2=\"62\" y2=\"232\" style=\"stroke:#222;stroke-width:0.8px\"/><text x=\"8\" y=\"28\" text-anchor=\"start\" dominant-baseline=\"central\" style=\"font-size:10.5px\">(t)</text><text x=\"57\" y=\"166\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:11px\">30</text><text x=\"57\" y=\"126\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:11px\">35</text><text x=\"57\" y=\"86\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:11px\">40</text><text x=\"57\" y=\"46\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:11px\">45</text><text x=\"57\" y=\"184\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:11px\">0</text><text x=\"6\" y=\"200\" text-anchor=\"start\" dominant-baseline=\"central\" style=\"font-size:10.5px\">생산량</text><text x=\"59\" y=\"223\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:10.5px\">연도</text><text x=\"83\" y=\"201\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">2015</text><text x=\"125\" y=\"201\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">2016</text><text x=\"167\" y=\"201\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">2017</text><text x=\"209\" y=\"201\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">2018</text><text x=\"251\" y=\"201\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">2019</text><text x=\"293\" y=\"201\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">2020</text><text x=\"310\" y=\"222\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:10.5px\">(년)</text><polyline points=\"83,142 125,126 167,110 209,102 251,70\" style=\"fill:none;stroke:#222;stroke-width:1.6px\" data-pts=\"0:33;1:35;2:37;3:38;4:42\"/><circle cx=\"83\" cy=\"142\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"125\" cy=\"126\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"167\" cy=\"110\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"209\" cy=\"102\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"251\" cy=\"70\" r=\"2.6\" style=\"fill:#222\"/></g></svg>",
   "answer": "2020년: 43t",
   "solution": "<ol><li>2016년부터 2019년까지의 생산량은 35t, 37t, 38t, 42t이므로 합은 35 + 37 + 38 + 42 = 152(t)이고, 평균은 152 ÷ 4 = 38(t)입니다.</li><li>2015년부터 2020년까지 6년의 평균도 38t이므로 6년 동안의 합은 38 × 6 = 228(t)입니다.</li><li>2020년의 생산량은 228 − 33 − 152 = 43(t)입니다.</li><li>2020년 자리의 43t 높이에 점을 찍고 2019년의 점과 선분으로 이어 꺾은선그래프를 완성합니다.</li></ol>",
   "answerVisual": "<svg viewBox=\"0 0 318 238\" style=\"width:100%;max-width:340px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"과수원의 사과 생산량 꺾은선그래프 완성\" data-ylo=\"30\" data-cell-h=\"8\" data-gb=\"166\"><g style=\"font-family:inherit;fill:#222\"><text x=\"188\" y=\"12\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-weight:700\">과수원의 사과 생산량</text><path d=\"M62 158H314M62 150H314M62 142H314M62 134H314M62 118H314M62 110H314M62 102H314M62 94H314M62 78H314M62 70H314M62 62H314M62 54H314M62 38H314M62 30H314\" style=\"fill:none;stroke:#b8b8b8;stroke-width:0.6px;stroke-dasharray:2 1.5\"/><path d=\"M62 166H314M62 126H314M62 86H314M62 46H314\" style=\"fill:none;stroke:#666;stroke-width:0.8px\"/><path d=\"M62 190H314\" style=\"fill:none;stroke:#666;stroke-width:0.8px\"/><path d=\"M104 26V232M146 26V232M188 26V232M230 26V232M272 26V232\" style=\"fill:none;stroke:#555;stroke-width:0.7px\"/><rect x=\"2\" y=\"167\" width=\"312\" height=\"20\" style=\"fill:#fff;stroke:none\"/><path d=\"M2 172Q8.5 168 15 172T28 172Q34.5 176 41 172T54 172Q60.5 168 67 172T80 172Q86.5 176 93 172T106 172Q112.5 168 119 172T132 172Q138.5 176 145 172T158 172Q164.5 168 171 172T184 172Q190.5 176 197 172T210 172Q216.5 168 223 172T236 172Q242.5 176 249 172T262 172Q268.5 168 275 172T288 172Q294.5 176 301 172T314 172M2 182Q8.5 178 15 182T28 182Q34.5 186 41 182T54 182Q60.5 178 67 182T80 182Q86.5 186 93 182T106 182Q112.5 178 119 182T132 182Q138.5 186 145 182T158 182Q164.5 178 171 182T184 182Q190.5 186 197 182T210 182Q216.5 178 223 182T236 182Q242.5 186 249 182T262 182Q268.5 178 275 182T288 182Q294.5 186 301 182T314 182\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><line x1=\"62\" y1=\"20\" x2=\"62\" y2=\"232\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"2\" y1=\"190\" x2=\"314\" y2=\"190\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"2\" y1=\"212\" x2=\"62\" y2=\"212\" style=\"stroke:#222;stroke-width:0.8px\"/><rect x=\"2\" y=\"20\" width=\"312\" height=\"212\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><line x1=\"2\" y1=\"190\" x2=\"62\" y2=\"232\" style=\"stroke:#222;stroke-width:0.8px\"/><text x=\"8\" y=\"28\" text-anchor=\"start\" dominant-baseline=\"central\" style=\"font-size:10.5px\">(t)</text><text x=\"57\" y=\"166\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:11px\">30</text><text x=\"57\" y=\"126\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:11px\">35</text><text x=\"57\" y=\"86\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:11px\">40</text><text x=\"57\" y=\"46\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:11px\">45</text><text x=\"57\" y=\"184\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:11px\">0</text><text x=\"6\" y=\"200\" text-anchor=\"start\" dominant-baseline=\"central\" style=\"font-size:10.5px\">생산량</text><text x=\"59\" y=\"223\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:10.5px\">연도</text><text x=\"83\" y=\"201\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">2015</text><text x=\"125\" y=\"201\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">2016</text><text x=\"167\" y=\"201\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">2017</text><text x=\"209\" y=\"201\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">2018</text><text x=\"251\" y=\"201\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">2019</text><text x=\"293\" y=\"201\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">2020</text><text x=\"310\" y=\"222\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:10.5px\">(년)</text><polyline points=\"83,142 125,126 167,110 209,102 251,70\" style=\"fill:none;stroke:#222;stroke-width:1.6px\" data-pts=\"0:33;1:35;2:37;3:38;4:42\"/><circle cx=\"83\" cy=\"142\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"125\" cy=\"126\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"167\" cy=\"110\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"209\" cy=\"102\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"251\" cy=\"70\" r=\"2.6\" style=\"fill:#222\"/><line x1=\"251\" y1=\"70\" x2=\"293\" y2=\"62\" style=\"stroke:#c94a3a;stroke-width:1.8px\" data-pts=\"5:43\"/><circle cx=\"293\" cy=\"62\" r=\"3\" style=\"fill:#c94a3a\"/></g></svg>"
  },
  {
   "prompt": "<p>하린이는 학교의 연도별 5학년 학생 수를 조사하여 꺾은선그래프로 나타내었다. 2018년부터 2023년까지의 학생 수의 평균이 2019년부터 2022년까지의 학생 수의 평균과 같을 때 꺾은선그래프를 완성해 보세요.</p><svg viewBox=\"0 0 318 230\" style=\"width:100%;max-width:340px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"연도별 5학년 학생 수 꺾은선그래프, 2023년 값 비어 있음\" data-ylo=\"55\" data-cell-h=\"8\" data-gb=\"158\"><g style=\"font-family:inherit;fill:#222\"><text x=\"188\" y=\"12\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-weight:700\">연도별 5학년 학생 수</text><path d=\"M62 150H314M62 142H314M62 134H314M62 126H314M62 110H314M62 102H314M62 94H314M62 86H314M62 70H314M62 62H314M62 54H314M62 46H314M62 30H314\" style=\"fill:none;stroke:#b8b8b8;stroke-width:0.6px;stroke-dasharray:2 1.5\"/><path d=\"M62 158H314M62 118H314M62 78H314M62 38H314\" style=\"fill:none;stroke:#666;stroke-width:0.8px\"/><path d=\"M62 182H314\" style=\"fill:none;stroke:#666;stroke-width:0.8px\"/><path d=\"M104 26V224M146 26V224M188 26V224M230 26V224M272 26V224\" style=\"fill:none;stroke:#555;stroke-width:0.7px\"/><rect x=\"2\" y=\"159\" width=\"312\" height=\"20\" style=\"fill:#fff;stroke:none\"/><path d=\"M2 164Q8.5 160 15 164T28 164Q34.5 168 41 164T54 164Q60.5 160 67 164T80 164Q86.5 168 93 164T106 164Q112.5 160 119 164T132 164Q138.5 168 145 164T158 164Q164.5 160 171 164T184 164Q190.5 168 197 164T210 164Q216.5 160 223 164T236 164Q242.5 168 249 164T262 164Q268.5 160 275 164T288 164Q294.5 168 301 164T314 164M2 174Q8.5 170 15 174T28 174Q34.5 178 41 174T54 174Q60.5 170 67 174T80 174Q86.5 178 93 174T106 174Q112.5 170 119 174T132 174Q138.5 178 145 174T158 174Q164.5 170 171 174T184 174Q190.5 178 197 174T210 174Q216.5 170 223 174T236 174Q242.5 178 249 174T262 174Q268.5 170 275 174T288 174Q294.5 178 301 174T314 174\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><line x1=\"62\" y1=\"20\" x2=\"62\" y2=\"224\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"2\" y1=\"182\" x2=\"314\" y2=\"182\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"2\" y1=\"204\" x2=\"62\" y2=\"204\" style=\"stroke:#222;stroke-width:0.8px\"/><rect x=\"2\" y=\"20\" width=\"312\" height=\"204\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><line x1=\"2\" y1=\"182\" x2=\"62\" y2=\"224\" style=\"stroke:#222;stroke-width:0.8px\"/><text x=\"8\" y=\"28\" text-anchor=\"start\" dominant-baseline=\"central\" style=\"font-size:10.5px\">(명)</text><text x=\"57\" y=\"158\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:11px\">55</text><text x=\"57\" y=\"118\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:11px\">60</text><text x=\"57\" y=\"78\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:11px\">65</text><text x=\"57\" y=\"38\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:11px\">70</text><text x=\"57\" y=\"176\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:11px\">0</text><text x=\"6\" y=\"192\" text-anchor=\"start\" dominant-baseline=\"central\" style=\"font-size:10.5px\">학생 수</text><text x=\"59\" y=\"215\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:10.5px\">연도</text><text x=\"83\" y=\"193\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">2018</text><text x=\"125\" y=\"193\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">2019</text><text x=\"167\" y=\"193\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">2020</text><text x=\"209\" y=\"193\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">2021</text><text x=\"251\" y=\"193\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">2022</text><text x=\"293\" y=\"193\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">2023</text><text x=\"310\" y=\"214\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:10.5px\">(년)</text><polyline points=\"83,102 125,118 167,78 209,94 251,54\" style=\"fill:none;stroke:#222;stroke-width:1.6px\" data-pts=\"0:62;1:60;2:65;3:63;4:68\"/><circle cx=\"83\" cy=\"102\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"125\" cy=\"118\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"167\" cy=\"78\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"209\" cy=\"94\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"251\" cy=\"54\" r=\"2.6\" style=\"fill:#222\"/></g></svg>",
   "answer": "2023년: 66명",
   "solution": "<ol><li>2019년부터 2022년까지의 학생 수는 60명, 65명, 63명, 68명이므로 합은 60 + 65 + 63 + 68 = 256(명)이고, 평균은 256 ÷ 4 = 64(명)입니다.</li><li>2018년부터 2023년까지 6년의 평균도 64명이므로 6년 동안의 합은 64 × 6 = 384(명)입니다.</li><li>2023년의 학생 수는 384 − 62 − 256 = 66(명)입니다.</li><li>2023년 자리의 66명 높이에 점을 찍고 2022년의 점과 선분으로 이어 꺾은선그래프를 완성합니다.</li></ol>",
   "answerVisual": "<svg viewBox=\"0 0 318 230\" style=\"width:100%;max-width:340px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"연도별 5학년 학생 수 꺾은선그래프 완성\" data-ylo=\"55\" data-cell-h=\"8\" data-gb=\"158\"><g style=\"font-family:inherit;fill:#222\"><text x=\"188\" y=\"12\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-weight:700\">연도별 5학년 학생 수</text><path d=\"M62 150H314M62 142H314M62 134H314M62 126H314M62 110H314M62 102H314M62 94H314M62 86H314M62 70H314M62 62H314M62 54H314M62 46H314M62 30H314\" style=\"fill:none;stroke:#b8b8b8;stroke-width:0.6px;stroke-dasharray:2 1.5\"/><path d=\"M62 158H314M62 118H314M62 78H314M62 38H314\" style=\"fill:none;stroke:#666;stroke-width:0.8px\"/><path d=\"M62 182H314\" style=\"fill:none;stroke:#666;stroke-width:0.8px\"/><path d=\"M104 26V224M146 26V224M188 26V224M230 26V224M272 26V224\" style=\"fill:none;stroke:#555;stroke-width:0.7px\"/><rect x=\"2\" y=\"159\" width=\"312\" height=\"20\" style=\"fill:#fff;stroke:none\"/><path d=\"M2 164Q8.5 160 15 164T28 164Q34.5 168 41 164T54 164Q60.5 160 67 164T80 164Q86.5 168 93 164T106 164Q112.5 160 119 164T132 164Q138.5 168 145 164T158 164Q164.5 160 171 164T184 164Q190.5 168 197 164T210 164Q216.5 160 223 164T236 164Q242.5 168 249 164T262 164Q268.5 160 275 164T288 164Q294.5 168 301 164T314 164M2 174Q8.5 170 15 174T28 174Q34.5 178 41 174T54 174Q60.5 170 67 174T80 174Q86.5 178 93 174T106 174Q112.5 170 119 174T132 174Q138.5 178 145 174T158 174Q164.5 170 171 174T184 174Q190.5 178 197 174T210 174Q216.5 170 223 174T236 174Q242.5 178 249 174T262 174Q268.5 170 275 174T288 174Q294.5 178 301 174T314 174\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><line x1=\"62\" y1=\"20\" x2=\"62\" y2=\"224\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"2\" y1=\"182\" x2=\"314\" y2=\"182\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"2\" y1=\"204\" x2=\"62\" y2=\"204\" style=\"stroke:#222;stroke-width:0.8px\"/><rect x=\"2\" y=\"20\" width=\"312\" height=\"204\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><line x1=\"2\" y1=\"182\" x2=\"62\" y2=\"224\" style=\"stroke:#222;stroke-width:0.8px\"/><text x=\"8\" y=\"28\" text-anchor=\"start\" dominant-baseline=\"central\" style=\"font-size:10.5px\">(명)</text><text x=\"57\" y=\"158\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:11px\">55</text><text x=\"57\" y=\"118\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:11px\">60</text><text x=\"57\" y=\"78\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:11px\">65</text><text x=\"57\" y=\"38\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:11px\">70</text><text x=\"57\" y=\"176\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:11px\">0</text><text x=\"6\" y=\"192\" text-anchor=\"start\" dominant-baseline=\"central\" style=\"font-size:10.5px\">학생 수</text><text x=\"59\" y=\"215\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:10.5px\">연도</text><text x=\"83\" y=\"193\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">2018</text><text x=\"125\" y=\"193\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">2019</text><text x=\"167\" y=\"193\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">2020</text><text x=\"209\" y=\"193\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">2021</text><text x=\"251\" y=\"193\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">2022</text><text x=\"293\" y=\"193\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">2023</text><text x=\"310\" y=\"214\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:10.5px\">(년)</text><polyline points=\"83,102 125,118 167,78 209,94 251,54\" style=\"fill:none;stroke:#222;stroke-width:1.6px\" data-pts=\"0:62;1:60;2:65;3:63;4:68\"/><circle cx=\"83\" cy=\"102\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"125\" cy=\"118\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"167\" cy=\"78\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"209\" cy=\"94\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"251\" cy=\"54\" r=\"2.6\" style=\"fill:#222\"/><line x1=\"251\" y1=\"54\" x2=\"293\" y2=\"70\" style=\"stroke:#c94a3a;stroke-width:1.8px\" data-pts=\"5:66\"/><circle cx=\"293\" cy=\"70\" r=\"3\" style=\"fill:#c94a3a\"/></g></svg>"
  }
 ]
},
 "5-2s-u6-e1-example-1-2": {
 "key": "silryeok52U6E1Example12",
 "resultContract": "single-value",
 "answerVisualRequired": false,
 "pool": [
  {
   "prompt": "<p>다음은 수민이네 가족이 일주일 동안 마신 우유의 양을 조사하여 나타낸 막대그래프의 일부분이다. 수민이네 가족이 금요일부터 일요일까지 마신 우유의 양은 월요일부터 목요일까지 마신 우유의 양의 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>일 때, 수민이네 가족이 하루에 마신 우유의 양의 평균은 몇 L 몇 mL인가요?</p><svg viewBox=\"0 0 282 170\" style=\"width:100%;max-width:300px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"〈요일별 마신 우유의 양〉 막대그래프\" data-per=\"200\"><g style=\"font-family:inherit;fill:#222\"><text x=\"140\" y=\"12\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12.5px;font-weight:700\">〈요일별 마신 우유의 양〉</text><rect x=\"2\" y=\"26\" width=\"276\" height=\"140\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><line x1=\"2\" y1=\"54\" x2=\"278\" y2=\"54\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"58\" y1=\"26\" x2=\"58\" y2=\"166\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"2\" y1=\"26\" x2=\"58\" y2=\"54\" style=\"stroke:#222;stroke-width:0.8px\"/><text x=\"55\" y=\"34\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:8.5px\">우유의 양</text><text x=\"275\" y=\"34\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:9.5px\">(mL)</text><text x=\"61\" y=\"46\" text-anchor=\"start\" dominant-baseline=\"central\" style=\"font-size:10px\">0</text><text x=\"5\" y=\"47\" text-anchor=\"start\" dominant-baseline=\"central\" style=\"font-size:9.5px\">요일</text><line x1=\"80\" y1=\"54\" x2=\"80\" y2=\"166\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"102\" y1=\"54\" x2=\"102\" y2=\"166\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"124\" y1=\"54\" x2=\"124\" y2=\"166\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"146\" y1=\"54\" x2=\"146\" y2=\"166\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"168\" y1=\"54\" x2=\"168\" y2=\"166\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"190\" y1=\"54\" x2=\"190\" y2=\"166\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"212\" y1=\"54\" x2=\"212\" y2=\"166\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"234\" y1=\"54\" x2=\"234\" y2=\"166\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"256\" y1=\"54\" x2=\"256\" y2=\"166\" style=\"stroke:#555;stroke-width:0.6px\"/><text x=\"168\" y=\"46\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:10px\">1000</text><text x=\"278\" y=\"46\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:10px\">2000</text><text x=\"30\" y=\"68\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">월</text><rect x=\"58\" y=\"61\" width=\"88\" height=\"14\" style=\"fill:#bdbdbd;stroke:#444;stroke-width:0.8px\" data-bar=\"월:800\"/><line x1=\"2\" y1=\"82\" x2=\"278\" y2=\"82\" style=\"stroke:#222;stroke-width:0.8px\"/><text x=\"30\" y=\"96\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">화</text><rect x=\"58\" y=\"89\" width=\"176\" height=\"14\" style=\"fill:#bdbdbd;stroke:#444;stroke-width:0.8px\" data-bar=\"화:1600\"/><line x1=\"2\" y1=\"110\" x2=\"278\" y2=\"110\" style=\"stroke:#222;stroke-width:0.8px\"/><text x=\"30\" y=\"124\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">수</text><rect x=\"58\" y=\"117\" width=\"132\" height=\"14\" style=\"fill:#bdbdbd;stroke:#444;stroke-width:0.8px\" data-bar=\"수:1200\"/><line x1=\"2\" y1=\"138\" x2=\"278\" y2=\"138\" style=\"stroke:#222;stroke-width:0.8px\"/><text x=\"30\" y=\"152\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">목</text><rect x=\"58\" y=\"145\" width=\"198\" height=\"14\" style=\"fill:#bdbdbd;stroke:#444;stroke-width:0.8px\" data-bar=\"목:1800\"/></g></svg>",
   "answer": "1L 350mL",
   "solution": "<ol><li>막대그래프의 머리줄에서 5칸이 1000mL이므로 눈금 한 칸은 200mL입니다.</li><li>월요일부터 목요일까지 마신 우유의 양은 800mL, 1600mL, 1200mL, 1800mL이므로 합은 5400mL입니다.</li><li>금요일부터 일요일까지 마신 양은 5400 × <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span> = 4050(mL)입니다.</li><li>일주일 동안 마신 양은 5400 + 4050 = 9450(mL)이므로 하루 평균은 9450 ÷ 7 = 1350(mL) = 1L 350mL입니다.</li></ol>"
  },
  {
   "prompt": "<p>다음은 지호네 가족이 일주일 동안 마신 우유의 양을 조사하여 나타낸 막대그래프의 일부분이다. 지호네 가족이 금요일부터 일요일까지 마신 우유의 양은 월요일부터 목요일까지 마신 우유의 양의 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>일 때, 지호네 가족이 하루에 마신 우유의 양의 평균은 몇 L 몇 mL인가요?</p><svg viewBox=\"0 0 282 170\" style=\"width:100%;max-width:300px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"〈요일별 마신 우유의 양〉 막대그래프\" data-per=\"200\"><g style=\"font-family:inherit;fill:#222\"><text x=\"140\" y=\"12\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12.5px;font-weight:700\">〈요일별 마신 우유의 양〉</text><rect x=\"2\" y=\"26\" width=\"276\" height=\"140\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><line x1=\"2\" y1=\"54\" x2=\"278\" y2=\"54\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"58\" y1=\"26\" x2=\"58\" y2=\"166\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"2\" y1=\"26\" x2=\"58\" y2=\"54\" style=\"stroke:#222;stroke-width:0.8px\"/><text x=\"55\" y=\"34\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:8.5px\">우유의 양</text><text x=\"275\" y=\"34\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:9.5px\">(mL)</text><text x=\"61\" y=\"46\" text-anchor=\"start\" dominant-baseline=\"central\" style=\"font-size:10px\">0</text><text x=\"5\" y=\"47\" text-anchor=\"start\" dominant-baseline=\"central\" style=\"font-size:9.5px\">요일</text><line x1=\"80\" y1=\"54\" x2=\"80\" y2=\"166\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"102\" y1=\"54\" x2=\"102\" y2=\"166\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"124\" y1=\"54\" x2=\"124\" y2=\"166\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"146\" y1=\"54\" x2=\"146\" y2=\"166\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"168\" y1=\"54\" x2=\"168\" y2=\"166\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"190\" y1=\"54\" x2=\"190\" y2=\"166\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"212\" y1=\"54\" x2=\"212\" y2=\"166\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"234\" y1=\"54\" x2=\"234\" y2=\"166\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"256\" y1=\"54\" x2=\"256\" y2=\"166\" style=\"stroke:#555;stroke-width:0.6px\"/><text x=\"168\" y=\"46\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:10px\">1000</text><text x=\"278\" y=\"46\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:10px\">2000</text><text x=\"30\" y=\"68\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">월</text><rect x=\"58\" y=\"61\" width=\"154\" height=\"14\" style=\"fill:#bdbdbd;stroke:#444;stroke-width:0.8px\" data-bar=\"월:1400\"/><line x1=\"2\" y1=\"82\" x2=\"278\" y2=\"82\" style=\"stroke:#222;stroke-width:0.8px\"/><text x=\"30\" y=\"96\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">화</text><rect x=\"58\" y=\"89\" width=\"110\" height=\"14\" style=\"fill:#bdbdbd;stroke:#444;stroke-width:0.8px\" data-bar=\"화:1000\"/><line x1=\"2\" y1=\"110\" x2=\"278\" y2=\"110\" style=\"stroke:#222;stroke-width:0.8px\"/><text x=\"30\" y=\"124\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">수</text><rect x=\"58\" y=\"117\" width=\"198\" height=\"14\" style=\"fill:#bdbdbd;stroke:#444;stroke-width:0.8px\" data-bar=\"수:1800\"/><line x1=\"2\" y1=\"138\" x2=\"278\" y2=\"138\" style=\"stroke:#222;stroke-width:0.8px\"/><text x=\"30\" y=\"152\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">목</text><rect x=\"58\" y=\"145\" width=\"66\" height=\"14\" style=\"fill:#bdbdbd;stroke:#444;stroke-width:0.8px\" data-bar=\"목:600\"/></g></svg>",
   "answer": "1L 200mL",
   "solution": "<ol><li>막대그래프의 머리줄에서 5칸이 1000mL이므로 눈금 한 칸은 200mL입니다.</li><li>월요일부터 목요일까지 마신 우유의 양은 1400mL, 1000mL, 1800mL, 600mL이므로 합은 4800mL입니다.</li><li>금요일부터 일요일까지 마신 양은 4800 × <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span> = 3600(mL)입니다.</li><li>일주일 동안 마신 양은 4800 + 3600 = 8400(mL)이므로 하루 평균은 8400 ÷ 7 = 1200(mL) = 1L 200mL입니다.</li></ol>"
  },
  {
   "prompt": "<p>다음은 은서네 가족이 일주일 동안 마신 우유의 양을 조사하여 나타낸 막대그래프의 일부분이다. 은서네 가족이 금요일부터 일요일까지 마신 우유의 양은 월요일부터 목요일까지 마신 우유의 양의 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>일 때, 은서네 가족이 하루에 마신 우유의 양의 평균은 몇 L 몇 mL인가요?</p><svg viewBox=\"0 0 282 170\" style=\"width:100%;max-width:300px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"〈요일별 마신 우유의 양〉 막대그래프\" data-per=\"250\"><g style=\"font-family:inherit;fill:#222\"><text x=\"140\" y=\"12\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12.5px;font-weight:700\">〈요일별 마신 우유의 양〉</text><rect x=\"2\" y=\"26\" width=\"276\" height=\"140\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><line x1=\"2\" y1=\"54\" x2=\"278\" y2=\"54\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"58\" y1=\"26\" x2=\"58\" y2=\"166\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"2\" y1=\"26\" x2=\"58\" y2=\"54\" style=\"stroke:#222;stroke-width:0.8px\"/><text x=\"55\" y=\"34\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:8.5px\">우유의 양</text><text x=\"275\" y=\"34\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:9.5px\">(mL)</text><text x=\"61\" y=\"46\" text-anchor=\"start\" dominant-baseline=\"central\" style=\"font-size:10px\">0</text><text x=\"5\" y=\"47\" text-anchor=\"start\" dominant-baseline=\"central\" style=\"font-size:9.5px\">요일</text><line x1=\"80\" y1=\"54\" x2=\"80\" y2=\"166\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"102\" y1=\"54\" x2=\"102\" y2=\"166\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"124\" y1=\"54\" x2=\"124\" y2=\"166\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"146\" y1=\"54\" x2=\"146\" y2=\"166\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"168\" y1=\"54\" x2=\"168\" y2=\"166\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"190\" y1=\"54\" x2=\"190\" y2=\"166\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"212\" y1=\"54\" x2=\"212\" y2=\"166\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"234\" y1=\"54\" x2=\"234\" y2=\"166\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"256\" y1=\"54\" x2=\"256\" y2=\"166\" style=\"stroke:#555;stroke-width:0.6px\"/><text x=\"146\" y=\"46\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:10px\">1000</text><text x=\"234\" y=\"46\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:10px\">2000</text><text x=\"30\" y=\"68\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">월</text><rect x=\"58\" y=\"61\" width=\"132\" height=\"14\" style=\"fill:#bdbdbd;stroke:#444;stroke-width:0.8px\" data-bar=\"월:1500\"/><line x1=\"2\" y1=\"82\" x2=\"278\" y2=\"82\" style=\"stroke:#222;stroke-width:0.8px\"/><text x=\"30\" y=\"96\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">화</text><rect x=\"58\" y=\"89\" width=\"88\" height=\"14\" style=\"fill:#bdbdbd;stroke:#444;stroke-width:0.8px\" data-bar=\"화:1000\"/><line x1=\"2\" y1=\"110\" x2=\"278\" y2=\"110\" style=\"stroke:#222;stroke-width:0.8px\"/><text x=\"30\" y=\"124\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">수</text><rect x=\"58\" y=\"117\" width=\"198\" height=\"14\" style=\"fill:#bdbdbd;stroke:#444;stroke-width:0.8px\" data-bar=\"수:2250\"/><line x1=\"2\" y1=\"138\" x2=\"278\" y2=\"138\" style=\"stroke:#222;stroke-width:0.8px\"/><text x=\"30\" y=\"152\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11.5px\">목</text><rect x=\"58\" y=\"145\" width=\"154\" height=\"14\" style=\"fill:#bdbdbd;stroke:#444;stroke-width:0.8px\" data-bar=\"목:1750\"/></g></svg>",
   "answer": "1L 625mL",
   "solution": "<ol><li>막대그래프의 머리줄에서 4칸이 1000mL이므로 눈금 한 칸은 250mL입니다.</li><li>월요일부터 목요일까지 마신 우유의 양은 1500mL, 1000mL, 2250mL, 1750mL이므로 합은 6500mL입니다.</li><li>금요일부터 일요일까지 마신 양은 6500 × <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span> = 4875(mL)입니다.</li><li>일주일 동안 마신 양은 6500 + 4875 = 11375(mL)이므로 하루 평균은 11375 ÷ 7 = 1625(mL) = 1L 625mL입니다.</li></ol>"
  }
 ]
},
 "5-2s-u6-e1-example-1-4": {
 "key": "silryeok52U6E1Example14",
 "resultContract": "single-value",
 "answerVisualRequired": false,
 "pool": [
  {
   "prompt": "<p>영선, 수민, 현미, 민석, 재혁, 소영 6명의 키의 평균을 알아보려고 한다. 영선, 수민, 현미, 민석의 키의 평균이 154.6cm이고, 민석, 재혁, 소영의 키의 평균은 152.4cm이다. 민석의 키가 151.6cm이면 6명의 키의 평균은 얼마인가요?</p>",
   "answer": "154cm",
   "solution": "<ol><li>영선, 수민, 현미, 민석 4명의 키의 합은 154.6 × 4 = 618.4(cm)입니다.</li><li>민석, 재혁, 소영 3명의 키의 합은 152.4 × 3 = 457.2(cm)입니다.</li><li>두 합에는 민석의 키가 두 번 들어 있으므로 6명의 키의 합은 618.4 + 457.2 − 151.6 = 924(cm)입니다.</li><li>6명의 키의 평균은 924 ÷ 6 = 154(cm)입니다.</li></ol>"
  },
  {
   "prompt": "<p>지우, 하준, 서연, 도윤, 민서, 예준 6명의 키의 평균을 알아보려고 한다. 지우, 하준, 서연, 도윤의 키의 평균이 148.5cm이고, 도윤, 민서, 예준의 키의 평균은 150.2cm이다. 도윤의 키가 146.4cm이면 6명의 키의 평균은 얼마인가요?</p>",
   "answer": "149.7cm",
   "solution": "<ol><li>지우, 하준, 서연, 도윤 4명의 키의 합은 148.5 × 4 = 594(cm)입니다.</li><li>도윤, 민서, 예준 3명의 키의 합은 150.2 × 3 = 450.6(cm)입니다.</li><li>두 합에는 도윤의 키가 두 번 들어 있으므로 6명의 키의 합은 594 + 450.6 − 146.4 = 898.2(cm)입니다.</li><li>6명의 키의 평균은 898.2 ÷ 6 = 149.7(cm)입니다.</li></ol>"
  },
  {
   "prompt": "<p>태호, 가은, 시우, 주원, 나래, 준혁 6명의 키의 평균을 알아보려고 한다. 태호, 가은, 시우, 주원의 키의 평균이 141.3cm이고, 주원, 나래, 준혁의 키의 평균은 143.8cm이다. 주원의 키가 144.6cm이면 6명의 키의 평균은 얼마인가요?</p>",
   "answer": "142cm",
   "solution": "<ol><li>태호, 가은, 시우, 주원 4명의 키의 합은 141.3 × 4 = 565.2(cm)입니다.</li><li>주원, 나래, 준혁 3명의 키의 합은 143.8 × 3 = 431.4(cm)입니다.</li><li>두 합에는 주원의 키가 두 번 들어 있으므로 6명의 키의 합은 565.2 + 431.4 − 144.6 = 852(cm)입니다.</li><li>6명의 키의 평균은 852 ÷ 6 = 142(cm)입니다.</li></ol>"
  }
 ]
},
 "5-2s-u6-e1-mission-3": {
 "key": "silryeok52U6E1Mission3",
 "resultContract": "single-value",
 "answerVisualRequired": false,
 "pool": [
  {
   "prompt": "<p>수민이네 학교에서는 한 학기 동안 5회의 수학 시험을 보았는데 1반과 2반의 각 회별 수학 시험의 평균 점수는 다음과 같았다. 한 학기 수학 시험의 평균 점수가 1반이 85점, 2반이 88점일 때, ㉠과 ㉡의 차를 구하세요.</p><p style=\"text-align:center;margin:6px 0 2px\"><b>수학 시험의 평균 점수</b> <span style=\"font-size:.85em\">(단위: 점)</span></p><table class=\"problem-table\"><tbody><tr><th>반＼회</th><th>1회</th><th>2회</th><th>3회</th><th>4회</th><th>5회</th></tr><tr><th>1반</th><td>85</td><td>90</td><td>80</td><td>㉠</td><td>78</td></tr><tr><th>2반</th><td>㉡</td><td>92</td><td>85</td><td>90</td><td>75</td></tr></tbody></table>",
   "answer": "6",
   "solution": "<ol><li>1반의 5회 점수의 합은 85 × 5 = 425(점)이므로 ㉠ = 425 − (85 + 90 + 80 + 78) = 425 − 333 = 92입니다.</li><li>2반의 5회 점수의 합은 88 × 5 = 440(점)이므로 ㉡ = 440 − (92 + 85 + 90 + 75) = 440 − 342 = 98입니다.</li><li>㉠과 ㉡의 차는 98 − 92 = 6입니다.</li></ol>"
  },
  {
   "prompt": "<p>지아네 학교에서는 한 학기 동안 5회의 수학 시험을 보았는데 1반과 2반의 각 회별 수학 시험의 평균 점수는 다음과 같았다. 한 학기 수학 시험의 평균 점수가 1반이 82점, 2반이 86점일 때, ㉠과 ㉡의 차를 구하세요.</p><p style=\"text-align:center;margin:6px 0 2px\"><b>수학 시험의 평균 점수</b> <span style=\"font-size:.85em\">(단위: 점)</span></p><table class=\"problem-table\"><tbody><tr><th>반＼회</th><th>1회</th><th>2회</th><th>3회</th><th>4회</th><th>5회</th></tr><tr><th>1반</th><td>80</td><td>88</td><td>76</td><td>㉠</td><td>84</td></tr><tr><th>2반</th><td>㉡</td><td>85</td><td>90</td><td>81</td><td>83</td></tr></tbody></table>",
   "answer": "9",
   "solution": "<ol><li>1반의 5회 점수의 합은 82 × 5 = 410(점)이므로 ㉠ = 410 − (80 + 88 + 76 + 84) = 410 − 328 = 82입니다.</li><li>2반의 5회 점수의 합은 86 × 5 = 430(점)이므로 ㉡ = 430 − (85 + 90 + 81 + 83) = 430 − 339 = 91입니다.</li><li>㉠과 ㉡의 차는 91 − 82 = 9입니다.</li></ol>"
  },
  {
   "prompt": "<p>도윤이네 학교에서는 한 학기 동안 5회의 수학 시험을 보았는데 1반과 2반의 각 회별 수학 시험의 평균 점수는 다음과 같았다. 한 학기 수학 시험의 평균 점수가 1반이 90점, 2반이 87점일 때, ㉠과 ㉡의 차를 구하세요.</p><p style=\"text-align:center;margin:6px 0 2px\"><b>수학 시험의 평균 점수</b> <span style=\"font-size:.85em\">(단위: 점)</span></p><table class=\"problem-table\"><tbody><tr><th>반＼회</th><th>1회</th><th>2회</th><th>3회</th><th>4회</th><th>5회</th></tr><tr><th>1반</th><td>92</td><td>88</td><td>95</td><td>㉠</td><td>86</td></tr><tr><th>2반</th><td>㉡</td><td>90</td><td>84</td><td>82</td><td>88</td></tr></tbody></table>",
   "answer": "2",
   "solution": "<ol><li>1반의 5회 점수의 합은 90 × 5 = 450(점)이므로 ㉠ = 450 − (92 + 88 + 95 + 86) = 450 − 361 = 89입니다.</li><li>2반의 5회 점수의 합은 87 × 5 = 435(점)이므로 ㉡ = 435 − (90 + 84 + 82 + 88) = 435 − 344 = 91입니다.</li><li>㉠과 ㉡의 차는 91 − 89 = 2입니다.</li></ol>"
  }
 ]
},
 "5-2s-u6-e2-example-2-3": {
 "key": "silryeok52U6E2Example23",
 "resultContract": "single-value",
 "answerVisualRequired": false,
 "pool": [
  {
   "prompt": "<p>한 개에 1360원 하는 만두를 1인분에 8개씩 판다고 한다. 지민이네 가게에서는 2인분을 시키면 만두 1개를 더 주고, 종진이네 가게에서는 2인분을 시키면 만두 1개 값을 할인해 준다면 2인분을 시킬 때 만두 1개의 가격은 어느 가게를 이용하는 것이 얼마나 이익인가요?</p>",
   "answer": "종진이네 가게, 5원",
   "solution": "<ol><li>2인분은 만두 16개이므로 값은 1360 × 16 = 21760(원)입니다.</li><li>지민이네 가게: 21760원에 17개를 받으므로 1개의 가격은 21760 ÷ 17 = 1280(원)입니다.</li><li>종진이네 가게: 21760 − 1360 = 20400(원)에 16개를 받으므로 1개의 가격은 20400 ÷ 16 = 1275(원)입니다.</li><li>종진이네 가게가 1개에 5원 더 이익입니다.</li></ol>"
  },
  {
   "prompt": "<p>한 개에 936원 하는 찐빵을 1인분에 6개씩 판다고 한다. 하늘이네 가게에서는 2인분을 시키면 찐빵 1개를 더 주고, 바다네 가게에서는 2인분을 시키면 찐빵 1개 값을 할인해 준다면 2인분을 시킬 때 찐빵 1개의 가격은 어느 가게를 이용하는 것이 얼마나 이익인가요?</p>",
   "answer": "바다네 가게, 6원",
   "solution": "<ol><li>2인분은 찐빵 12개이므로 값은 936 × 12 = 11232(원)입니다.</li><li>하늘이네 가게: 11232원에 13개를 받으므로 1개의 가격은 11232 ÷ 13 = 864(원)입니다.</li><li>바다네 가게: 11232 − 936 = 10296(원)에 12개를 받으므로 1개의 가격은 10296 ÷ 12 = 858(원)입니다.</li><li>바다네 가게가 1개에 6원 더 이익입니다.</li></ol>"
  },
  {
   "prompt": "<p>한 개에 1088원 하는 튀김을 1인분에 8개씩 판다고 한다. 별이네 가게에서는 2인분을 시키면 튀김 1개를 더 주고, 달이네 가게에서는 2인분을 시키면 튀김 1개 값을 할인해 준다면 2인분을 시킬 때 튀김 1개의 가격은 어느 가게를 이용하는 것이 얼마나 이익인가요?</p>",
   "answer": "달이네 가게, 4원",
   "solution": "<ol><li>2인분은 튀김 16개이므로 값은 1088 × 16 = 17408(원)입니다.</li><li>별이네 가게: 17408원에 17개를 받으므로 1개의 가격은 17408 ÷ 17 = 1024(원)입니다.</li><li>달이네 가게: 17408 − 1088 = 16320(원)에 16개를 받으므로 1개의 가격은 16320 ÷ 16 = 1020(원)입니다.</li><li>달이네 가게가 1개에 4원 더 이익입니다.</li></ol>"
  }
 ]
},
 "5-2s-u6-e2-example-2-4": {
 "key": "silryeok52U6E2Example24",
 "resultContract": "single-value",
 "answerVisualRequired": false,
 "pool": [
  {
   "prompt": "<p>상민이네 반 학생 50명이 수학 시험을 보았다. 문제의 수는 3개이고 1번은 10점, 2번은 20점, 3번은 30점이다. 이때, 반평균이 34.4점이고 시험 결과를 분석한 것이 다음 표와 같을 때, 3번 문제를 맞힌 학생은 몇 명인가요? (단, 빈 곳은 수가 지워져서 알 수 없다.)</p><div style=\"display:flex;flex-wrap:wrap;gap:4px 18px;justify-content:center;align-items:flex-start\"><div><p style=\"text-align:center;margin:6px 0 2px\"><b>득점별 학생 수</b></p><table class=\"problem-table\"><tbody><tr><th>득점</th><th>60점</th><th>50점</th><th>40점</th><th>30점</th><th>20점</th><th>10점</th><th>0점</th></tr><tr><th>학생 수(명)</th><td>5</td><td>11</td><td></td><td>9</td><td>8</td><td>4</td><td></td></tr></tbody></table></div><div><p style=\"text-align:center;margin:6px 0 2px\"><b>문제별 정답 학생 수</b></p><table class=\"problem-table\"><tbody><tr><th>문제</th><th>1번</th><th>2번</th><th>3번</th></tr><tr><th>학생 수(명)</th><td></td><td>30</td><td></td></tr></tbody></table></div></div>",
   "answer": "29명",
   "solution": "<ol><li>40점인 학생을 □명, 0점인 학생을 △명이라 하면 □ + △ = 50 − 37 = 13입니다.</li><li>점수의 합은 34.4 × 50 = 1720(점)이므로 60 × 5 + 50 × 11 + 30 × 9 + 20 × 8 + 10 × 4 + 40 × □ = 1720, 1320 + 40 × □ = 1720에서 □ = 10, △ = 3입니다.</li><li>60점은 세 문제, 50점은 2번·3번, 40점은 1번·3번, 20점은 2번만 맞힌 학생이고, 30점은 3번만 맞혔거나 1번·2번을 맞힌 학생입니다.</li><li>2번을 맞힌 학생은 60점·50점·20점 24명과 1번·2번을 맞힌 30점 학생이므로 30점 중 1번·2번을 맞힌 학생은 30 − 24 = 6(명), 3번만 맞힌 학생은 9 − 6 = 3(명)입니다.</li><li>3번을 맞힌 학생은 5 + 11 + 10 + 3 = 29(명)입니다.</li></ol>"
  },
  {
   "prompt": "<p>지아네 반 학생 40명이 수학 시험을 보았다. 문제의 수는 3개이고 1번은 10점, 2번은 20점, 3번은 30점이다. 이때, 반평균이 33점이고 시험 결과를 분석한 것이 다음 표와 같을 때, 3번 문제를 맞힌 학생은 몇 명인가요? (단, 빈 곳은 수가 지워져서 알 수 없다.)</p><div style=\"display:flex;flex-wrap:wrap;gap:4px 18px;justify-content:center;align-items:flex-start\"><div><p style=\"text-align:center;margin:6px 0 2px\"><b>득점별 학생 수</b></p><table class=\"problem-table\"><tbody><tr><th>득점</th><th>60점</th><th>50점</th><th>40점</th><th>30점</th><th>20점</th><th>10점</th><th>0점</th></tr><tr><th>학생 수(명)</th><td>4</td><td>8</td><td></td><td>7</td><td>6</td><td>3</td><td></td></tr></tbody></table></div><div><p style=\"text-align:center;margin:6px 0 2px\"><b>문제별 정답 학생 수</b></p><table class=\"problem-table\"><tbody><tr><th>문제</th><th>1번</th><th>2번</th><th>3번</th></tr><tr><th>학생 수(명)</th><td></td><td>21</td><td></td></tr></tbody></table></div></div>",
   "answer": "24명",
   "solution": "<ol><li>40점인 학생을 □명, 0점인 학생을 △명이라 하면 □ + △ = 40 − 28 = 12입니다.</li><li>점수의 합은 33 × 40 = 1320(점)이므로 60 × 4 + 50 × 8 + 30 × 7 + 20 × 6 + 10 × 3 + 40 × □ = 1320, 1000 + 40 × □ = 1320에서 □ = 8, △ = 4입니다.</li><li>60점은 세 문제, 50점은 2번·3번, 40점은 1번·3번, 20점은 2번만 맞힌 학생이고, 30점은 3번만 맞혔거나 1번·2번을 맞힌 학생입니다.</li><li>2번을 맞힌 학생은 60점·50점·20점 18명과 1번·2번을 맞힌 30점 학생이므로 30점 중 1번·2번을 맞힌 학생은 21 − 18 = 3(명), 3번만 맞힌 학생은 7 − 3 = 4(명)입니다.</li><li>3번을 맞힌 학생은 4 + 8 + 8 + 4 = 24(명)입니다.</li></ol>"
  },
  {
   "prompt": "<p>태윤이네 반 학생 25명이 수학 시험을 보았다. 문제의 수는 3개이고 1번은 10점, 2번은 20점, 3번은 30점이다. 이때, 반평균이 34.8점이고 시험 결과를 분석한 것이 다음 표와 같을 때, 3번 문제를 맞힌 학생은 몇 명인가요? (단, 빈 곳은 수가 지워져서 알 수 없다.)</p><div style=\"display:flex;flex-wrap:wrap;gap:4px 18px;justify-content:center;align-items:flex-start\"><div><p style=\"text-align:center;margin:6px 0 2px\"><b>득점별 학생 수</b></p><table class=\"problem-table\"><tbody><tr><th>득점</th><th>60점</th><th>50점</th><th>40점</th><th>30점</th><th>20점</th><th>10점</th><th>0점</th></tr><tr><th>학생 수(명)</th><td>3</td><td>5</td><td></td><td>6</td><td>4</td><td>2</td><td></td></tr></tbody></table></div><div><p style=\"text-align:center;margin:6px 0 2px\"><b>문제별 정답 학생 수</b></p><table class=\"problem-table\"><tbody><tr><th>문제</th><th>1번</th><th>2번</th><th>3번</th></tr><tr><th>학생 수(명)</th><td></td><td>14</td><td></td></tr></tbody></table></div></div>",
   "answer": "16명",
   "solution": "<ol><li>40점인 학생을 □명, 0점인 학생을 △명이라 하면 □ + △ = 25 − 20 = 5입니다.</li><li>점수의 합은 34.8 × 25 = 870(점)이므로 60 × 3 + 50 × 5 + 30 × 6 + 20 × 4 + 10 × 2 + 40 × □ = 870, 710 + 40 × □ = 870에서 □ = 4, △ = 1입니다.</li><li>60점은 세 문제, 50점은 2번·3번, 40점은 1번·3번, 20점은 2번만 맞힌 학생이고, 30점은 3번만 맞혔거나 1번·2번을 맞힌 학생입니다.</li><li>2번을 맞힌 학생은 60점·50점·20점 12명과 1번·2번을 맞힌 30점 학생이므로 30점 중 1번·2번을 맞힌 학생은 14 − 12 = 2(명), 3번만 맞힌 학생은 6 − 2 = 4(명)입니다.</li><li>3번을 맞힌 학생은 3 + 5 + 4 + 4 = 16(명)입니다.</li></ol>"
  }
 ]
},
 "5-2s-u6-e2-mission-2": {
 "key": "silryeok52U6E2Mission2",
 "resultContract": "single-value",
 "answerVisualRequired": false,
 "pool": [
  {
   "prompt": "<p>용준이네 집의 고구마 밭은 넓이가 30000m²이고 고구마 수확량이 평균 10000m²당 2.4t이다. 민정이네 집의 고구마 밭은 용준이네 집보다 넓이가 10000m² 좁지만 고구마 수확량이 평균 10000m²당 0.2t 더 많다고 한다. 두 집의 고구마 수확량은 10000m²당 평균 몇 t인가요? (단, 1t은 1000kg이다.)</p>",
   "answer": "2.48t",
   "solution": "<ol><li>용준이네 밭은 10000m²의 3배이므로 수확량은 2.4 × 3 = 7.2(t)입니다.</li><li>민정이네 밭은 30000 − 10000 = 20000(m²)로 10000m²의 2배이고, 10000m²당 2.4 + 0.2 = 2.6(t)씩 거두므로 수확량은 2.6 × 2 = 5.2(t)입니다.</li><li>두 집의 밭은 모두 10000m²의 5배이고 수확량은 7.2 + 5.2 = 12.4(t)입니다.</li><li>10000m²당 평균 수확량은 12.4 ÷ 5 = 2.48(t)입니다.</li></ol>"
  },
  {
   "prompt": "<p>서준이네 집의 감자 밭은 넓이가 30000m²이고 감자 수확량이 평균 10000m²당 3.1t이다. 하은이네 집의 감자 밭은 서준이네 집보다 넓이가 10000m² 좁지만 감자 수확량이 평균 10000m²당 0.5t 더 많다고 한다. 두 집의 감자 수확량은 10000m²당 평균 몇 t인가요? (단, 1t은 1000kg이다.)</p>",
   "answer": "3.3t",
   "solution": "<ol><li>서준이네 밭은 10000m²의 3배이므로 수확량은 3.1 × 3 = 9.3(t)입니다.</li><li>하은이네 밭은 30000 − 10000 = 20000(m²)로 10000m²의 2배이고, 10000m²당 3.1 + 0.5 = 3.6(t)씩 거두므로 수확량은 3.6 × 2 = 7.2(t)입니다.</li><li>두 집의 밭은 모두 10000m²의 5배이고 수확량은 9.3 + 7.2 = 16.5(t)입니다.</li><li>10000m²당 평균 수확량은 16.5 ÷ 5 = 3.3(t)입니다.</li></ol>"
  },
  {
   "prompt": "<p>태민이네 집의 양파 밭은 넓이가 40000m²이고 양파 수확량이 평균 10000m²당 2.5t이다. 소율이네 집의 양파 밭은 태민이네 집보다 넓이가 10000m² 좁지만 양파 수확량이 평균 10000m²당 0.7t 더 많다고 한다. 두 집의 양파 수확량은 10000m²당 평균 몇 t인가요? (단, 1t은 1000kg이다.)</p>",
   "answer": "2.8t",
   "solution": "<ol><li>태민이네 밭은 10000m²의 4배이므로 수확량은 2.5 × 4 = 10(t)입니다.</li><li>소율이네 밭은 40000 − 10000 = 30000(m²)로 10000m²의 3배이고, 10000m²당 2.5 + 0.7 = 3.2(t)씩 거두므로 수확량은 3.2 × 3 = 9.6(t)입니다.</li><li>두 집의 밭은 모두 10000m²의 7배이고 수확량은 10 + 9.6 = 19.6(t)입니다.</li><li>10000m²당 평균 수확량은 19.6 ÷ 7 = 2.8(t)입니다.</li></ol>"
  }
 ]
},
 "5-2s-u6-e2-mission-4": {
 "key": "silryeok52U6E2Mission4",
 "resultContract": "single-value",
 "answerVisualRequired": false,
 "pool": [
  {
   "prompt": "<p>용희가 집에서 1.2km 떨어진 서점까지 가는데, 처음에는 1분에 40m를 가는 빠르기로 걷다가, 집과 서점의 한가운데 지점부터는 1분에 60m를 가는 빠르기로 걸어서 서점에 도착하였다. 용희가 집에서 서점까지 가는데 1분당 평균 몇 m를 걸었나요?</p>",
   "answer": "48m",
   "solution": "<ol><li>1.2km = 1200m이므로 집과 서점의 한가운데 지점까지는 1200 ÷ 2 = 600(m)입니다.</li><li>앞쪽 600m를 걷는 데 600 ÷ 40 = 15(분), 뒤쪽 600m를 걷는 데 600 ÷ 60 = 10(분)이 걸렸습니다.</li><li>모두 15 + 10 = 25(분) 동안 1200m를 걸었으므로 1분당 평균 1200 ÷ 25 = 48(m)를 걸었습니다.</li></ol>"
  },
  {
   "prompt": "<p>서아가 집에서 1.8km 떨어진 서점까지 가는데, 처음에는 1분에 45m를 가는 빠르기로 걷다가, 집과 서점의 한가운데 지점부터는 1분에 90m를 가는 빠르기로 걸어서 서점에 도착하였다. 서아가 집에서 서점까지 가는데 1분당 평균 몇 m를 걸었나요?</p>",
   "answer": "60m",
   "solution": "<ol><li>1.8km = 1800m이므로 집과 서점의 한가운데 지점까지는 1800 ÷ 2 = 900(m)입니다.</li><li>앞쪽 900m를 걷는 데 900 ÷ 45 = 20(분), 뒤쪽 900m를 걷는 데 900 ÷ 90 = 10(분)이 걸렸습니다.</li><li>모두 20 + 10 = 30(분) 동안 1800m를 걸었으므로 1분당 평균 1800 ÷ 30 = 60(m)를 걸었습니다.</li></ol>"
  },
  {
   "prompt": "<p>준기가 집에서 3km 떨어진 서점까지 가는데, 처음에는 1분에 60m를 가는 빠르기로 걷다가, 집과 서점의 한가운데 지점부터는 1분에 100m를 가는 빠르기로 걸어서 서점에 도착하였다. 준기가 집에서 서점까지 가는데 1분당 평균 몇 m를 걸었나요?</p>",
   "answer": "75m",
   "solution": "<ol><li>3km = 3000m이므로 집과 서점의 한가운데 지점까지는 3000 ÷ 2 = 1500(m)입니다.</li><li>앞쪽 1500m를 걷는 데 1500 ÷ 60 = 25(분), 뒤쪽 1500m를 걷는 데 1500 ÷ 100 = 15(분)이 걸렸습니다.</li><li>모두 25 + 15 = 40(분) 동안 3000m를 걸었으므로 1분당 평균 3000 ÷ 40 = 75(m)를 걸었습니다.</li></ol>"
  }
 ]
},
 "5-2s-u6-e2-mission-5": {
 "key": "silryeok52U6E2Mission5",
 "resultContract": "single-value",
 "answerVisualRequired": false,
 "pool": [
  {
   "prompt": "<p>한 권에 880원 하는 공책을 10권 사면 학교 앞 문구점은 한 권을 더 주고, 집 근처 문구점은 한 권 값만큼을 할인하여 준다. 어느 문구점에서 사는 것이 공책 한 권당 얼마나 더 이익인가요?</p>",
   "answer": "집 근처 문구점, 8원",
   "solution": "<ol><li>공책 10권의 값은 880 × 10 = 8800(원)입니다.</li><li>학교 앞 문구점: 8800원에 11권을 받으므로 한 권당 8800 ÷ 11 = 800(원)입니다.</li><li>집 근처 문구점: 8800 − 880 = 7920(원)에 10권을 받으므로 한 권당 7920 ÷ 10 = 792(원)입니다.</li><li>집 근처 문구점이 한 권당 800 − 792 = 8(원) 더 이익입니다.</li></ol>"
  },
  {
   "prompt": "<p>한 자루에 990원 하는 볼펜을 10자루 사면 학교 앞 문구점은 한 자루를 더 주고, 집 근처 문구점은 한 자루 값만큼을 할인하여 준다. 어느 문구점에서 사는 것이 볼펜 한 자루당 얼마나 더 이익인가요?</p>",
   "answer": "집 근처 문구점, 9원",
   "solution": "<ol><li>볼펜 10자루의 값은 990 × 10 = 9900(원)입니다.</li><li>학교 앞 문구점: 9900원에 11자루를 받으므로 한 자루당 9900 ÷ 11 = 900(원)입니다.</li><li>집 근처 문구점: 9900 − 990 = 8910(원)에 10자루를 받으므로 한 자루당 8910 ÷ 10 = 891(원)입니다.</li><li>집 근처 문구점이 한 자루당 900 − 891 = 9(원) 더 이익입니다.</li></ol>"
  },
  {
   "prompt": "<p>한 권에 770원 하는 스케치북을 10권 사면 학교 앞 문구점은 한 권을 더 주고, 집 근처 문구점은 한 권 값만큼을 할인하여 준다. 어느 문구점에서 사는 것이 스케치북 한 권당 얼마나 더 이익인가요?</p>",
   "answer": "집 근처 문구점, 7원",
   "solution": "<ol><li>스케치북 10권의 값은 770 × 10 = 7700(원)입니다.</li><li>학교 앞 문구점: 7700원에 11권을 받으므로 한 권당 7700 ÷ 11 = 700(원)입니다.</li><li>집 근처 문구점: 7700 − 770 = 6930(원)에 10권을 받으므로 한 권당 6930 ÷ 10 = 693(원)입니다.</li><li>집 근처 문구점이 한 권당 700 − 693 = 7(원) 더 이익입니다.</li></ol>"
  }
 ]
},
 "5-2s-u6-e2-mission-6": {
 "key": "silryeok52U6E2Mission6",
 "resultContract": "single-value",
 "answerVisualRequired": false,
 "pool": [
  {
   "prompt": "<p>어느 학교에서 입학 시험을 실시했는데 전체 지원자의 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>이 합격했다. 합격자와 불합격자의 평균 점수의 차는 38점이고, 전체 평균 점수는 57.5점이다. 최저 합격 점수가 합격자의 평균 점수보다 17.5점이 낮을 때, 최저 합격 점수를 구하세요.</p>",
   "answer": "68.5점",
   "solution": "<ol><li>지원자를 4명이라 하면 합격자는 1명, 불합격자는 3명입니다.</li><li>4명의 점수의 합은 57.5 × 4 = 230(점)입니다. 불합격자 3명의 점수를 38점씩 올려 주면 4명 모두 합격자의 평균 점수와 같아지고, 그때 점수의 합은 230 + 38 × 3 = 344(점)입니다.</li><li>합격자의 평균 점수는 344 ÷ 4 = 86(점)입니다.</li><li>최저 합격 점수는 86 − 17.5 = 68.5(점)입니다.</li></ol>"
  },
  {
   "prompt": "<p>어느 학교에서 입학 시험을 실시했는데 전체 지원자의 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span>이 합격했다. 합격자와 불합격자의 평균 점수의 차는 40점이고, 전체 평균 점수는 60점이다. 최저 합격 점수가 합격자의 평균 점수보다 15.5점이 낮을 때, 최저 합격 점수를 구하세요.</p>",
   "answer": "76.5점",
   "solution": "<ol><li>지원자를 5명이라 하면 합격자는 1명, 불합격자는 4명입니다.</li><li>5명의 점수의 합은 60 × 5 = 300(점)입니다. 불합격자 4명의 점수를 40점씩 올려 주면 5명 모두 합격자의 평균 점수와 같아지고, 그때 점수의 합은 300 + 40 × 4 = 460(점)입니다.</li><li>합격자의 평균 점수는 460 ÷ 5 = 92(점)입니다.</li><li>최저 합격 점수는 92 − 15.5 = 76.5(점)입니다.</li></ol>"
  },
  {
   "prompt": "<p>어느 학교에서 입학 시험을 실시했는데 전체 지원자의 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span>이 합격했다. 합격자와 불합격자의 평균 점수의 차는 36점이고, 전체 평균 점수는 58점이다. 최저 합격 점수가 합격자의 평균 점수보다 12.5점이 낮을 때, 최저 합격 점수를 구하세요.</p>",
   "answer": "69.5점",
   "solution": "<ol><li>지원자를 3명이라 하면 합격자는 1명, 불합격자는 2명입니다.</li><li>3명의 점수의 합은 58 × 3 = 174(점)입니다. 불합격자 2명의 점수를 36점씩 올려 주면 3명 모두 합격자의 평균 점수와 같아지고, 그때 점수의 합은 174 + 36 × 2 = 246(점)입니다.</li><li>합격자의 평균 점수는 246 ÷ 3 = 82(점)입니다.</li><li>최저 합격 점수는 82 − 12.5 = 69.5(점)입니다.</li></ol>"
  }
 ]
},
 "5-2s-u6-e3-exploration": {
 "key": "silryeok52U6E3Exploration",
 "resultContract": "single-value",
 "answerVisualRequired": false,
 "pool": [
  {
   "prompt": "<p>직육면체의 모서리 5개를 지나서 ㄱ 지점에서 ㄴ 지점까지 가는 방법은 모두 몇 가지인가요? (단, 한 번 지난 점을 다시 지날 수 없다.)</p><svg viewBox=\"0 0 230 180\" style=\"width:100%;max-width:240px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"직육면체 겨냥도, ㄱ 꼭짓점 표시, ㄴ 꼭짓점 표시\"><g style=\"font-family:inherit;fill:#222\"><line x1=\"40\" y1=\"160\" x2=\"81.6\" y2=\"126.2\" style=\"stroke:#222;stroke-width:1px;stroke-dasharray:4 3\"/><line x1=\"40\" y1=\"160\" x2=\"40\" y2=\"65\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"40\" y1=\"160\" x2=\"150\" y2=\"160\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"81.6\" y1=\"126.2\" x2=\"81.6\" y2=\"31.2\" style=\"stroke:#222;stroke-width:1px;stroke-dasharray:4 3\"/><line x1=\"81.6\" y1=\"126.2\" x2=\"191.6\" y2=\"126.2\" style=\"stroke:#222;stroke-width:1px;stroke-dasharray:4 3\"/><line x1=\"40\" y1=\"65\" x2=\"81.6\" y2=\"31.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"40\" y1=\"65\" x2=\"150\" y2=\"65\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"81.6\" y1=\"31.2\" x2=\"191.6\" y2=\"31.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"150\" y1=\"160\" x2=\"191.6\" y2=\"126.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"150\" y1=\"160\" x2=\"150\" y2=\"65\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"191.6\" y1=\"126.2\" x2=\"191.6\" y2=\"31.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"150\" y1=\"65\" x2=\"191.6\" y2=\"31.2\" style=\"stroke:#222;stroke-width:1.4px\"/><circle cx=\"81.6\" cy=\"31.2\" r=\"2.6\" style=\"fill:#222\"/><text x=\"75.5027\" y=\"19.7186\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px\">ㄱ</text><circle cx=\"191.6\" cy=\"31.2\" r=\"2.6\" style=\"fill:#222\"/><text x=\"201.5071\" y=\"22.7828\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px\">ㄴ</text></g></svg>",
   "answer": "8가지",
   "solution": "<ol><li>ㄱ과 ㄴ은 한 모서리로 바로 이어진 이웃한 꼭짓점입니다. ㄱ에서 나가는 모서리는 3개인데, ㄴ으로 바로 가면 모서리 1개만 지나므로 나머지 두 방향(아래쪽, 앞쪽)으로 나가는 경우를 셉니다.</li><li>ㄱ에서 아래쪽으로 내려가는 경우: 나머지 모서리 4개를 지나 ㄴ에 도착하는 길을 하나씩 그려 보면 4가지입니다.</li><li>ㄱ에서 앞쪽으로 가는 경우도 같은 방법으로 그려 보면 4가지입니다.</li><li>4 + 4 = 8(가지)입니다.</li><li>따라서 ㄱ 지점에서 ㄴ 지점까지 모서리 5개를 지나서 가는 방법은 모두 8가지입니다.</li></ol>"
  },
  {
   "prompt": "<p>직육면체의 모서리 7개를 지나서 ㄱ 지점에서 ㄴ 지점까지 가는 방법은 모두 몇 가지인가요? (단, 한 번 지난 점을 다시 지날 수 없다.)</p><svg viewBox=\"0 0 230 180\" style=\"width:100%;max-width:240px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"직육면체 겨냥도, ㄱ 꼭짓점 표시, ㄴ 꼭짓점 표시\"><g style=\"font-family:inherit;fill:#222\"><line x1=\"40\" y1=\"160\" x2=\"81.6\" y2=\"126.2\" style=\"stroke:#222;stroke-width:1px;stroke-dasharray:4 3\"/><line x1=\"40\" y1=\"160\" x2=\"40\" y2=\"65\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"40\" y1=\"160\" x2=\"150\" y2=\"160\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"81.6\" y1=\"126.2\" x2=\"81.6\" y2=\"31.2\" style=\"stroke:#222;stroke-width:1px;stroke-dasharray:4 3\"/><line x1=\"81.6\" y1=\"126.2\" x2=\"191.6\" y2=\"126.2\" style=\"stroke:#222;stroke-width:1px;stroke-dasharray:4 3\"/><line x1=\"40\" y1=\"65\" x2=\"81.6\" y2=\"31.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"40\" y1=\"65\" x2=\"150\" y2=\"65\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"81.6\" y1=\"31.2\" x2=\"191.6\" y2=\"31.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"150\" y1=\"160\" x2=\"191.6\" y2=\"126.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"150\" y1=\"160\" x2=\"150\" y2=\"65\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"191.6\" y1=\"126.2\" x2=\"191.6\" y2=\"31.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"150\" y1=\"65\" x2=\"191.6\" y2=\"31.2\" style=\"stroke:#222;stroke-width:1.4px\"/><circle cx=\"150\" cy=\"65\" r=\"2.6\" style=\"fill:#222\"/><text x=\"139\" y=\"77\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px\">ㄱ</text><circle cx=\"150\" cy=\"160\" r=\"2.6\" style=\"fill:#222\"/><text x=\"156.0973\" y=\"171.4814\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px\">ㄴ</text></g></svg>",
   "answer": "4가지",
   "solution": "<ol><li>모서리 7개를 지나면서 같은 점을 다시 지나지 않으려면 직육면체의 꼭짓점 8개를 모두 한 번씩 지나야 합니다.</li><li>ㄱ에서 ㄴ으로 바로 가는 모서리를 쓰면 1개만 지나므로, ㄱ에서는 왼쪽 또는 뒤쪽으로 출발해야 합니다.</li><li>ㄱ에서 왼쪽으로 출발하는 경우 꼭짓점을 모두 지나 ㄴ에 도착하는 길을 그려 보면 2가지, 뒤쪽으로 출발하는 경우도 2가지입니다.</li><li>2 + 2 = 4(가지)입니다.</li><li>따라서 ㄱ 지점에서 ㄴ 지점까지 모서리 7개를 지나서 가는 방법은 모두 4가지입니다.</li></ol>"
  },
  {
   "prompt": "<p>직육면체의 모서리 4개를 지나서 ㄱ 지점에서 ㄴ 지점까지 가는 방법은 모두 몇 가지인가요? (단, 한 번 지난 점을 다시 지날 수 없다.)</p><svg viewBox=\"0 0 230 180\" style=\"width:100%;max-width:240px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"직육면체 겨냥도, ㄱ 꼭짓점 표시, ㄴ 꼭짓점 표시\"><g style=\"font-family:inherit;fill:#222\"><line x1=\"40\" y1=\"160\" x2=\"81.6\" y2=\"126.2\" style=\"stroke:#222;stroke-width:1px;stroke-dasharray:4 3\"/><line x1=\"40\" y1=\"160\" x2=\"40\" y2=\"65\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"40\" y1=\"160\" x2=\"150\" y2=\"160\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"81.6\" y1=\"126.2\" x2=\"81.6\" y2=\"31.2\" style=\"stroke:#222;stroke-width:1px;stroke-dasharray:4 3\"/><line x1=\"81.6\" y1=\"126.2\" x2=\"191.6\" y2=\"126.2\" style=\"stroke:#222;stroke-width:1px;stroke-dasharray:4 3\"/><line x1=\"40\" y1=\"65\" x2=\"81.6\" y2=\"31.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"40\" y1=\"65\" x2=\"150\" y2=\"65\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"81.6\" y1=\"31.2\" x2=\"191.6\" y2=\"31.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"150\" y1=\"160\" x2=\"191.6\" y2=\"126.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"150\" y1=\"160\" x2=\"150\" y2=\"65\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"191.6\" y1=\"126.2\" x2=\"191.6\" y2=\"31.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"150\" y1=\"65\" x2=\"191.6\" y2=\"31.2\" style=\"stroke:#222;stroke-width:1.4px\"/><circle cx=\"40\" cy=\"65\" r=\"2.6\" style=\"fill:#222\"/><text x=\"27.9452\" y=\"60.1336\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px\">ㄱ</text><circle cx=\"150\" cy=\"160\" r=\"2.6\" style=\"fill:#222\"/><text x=\"156.0973\" y=\"171.4814\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px\">ㄴ</text></g></svg>",
   "answer": "6가지",
   "solution": "<ol><li>ㄱ과 ㄴ은 앞면의 마주 보는 꼭짓점입니다. ㄱ에서 나가는 모서리는 오른쪽, 아래쪽, 뒤쪽의 3개입니다.</li><li>오른쪽으로 출발하는 경우: 바로 아래로 내려가면 모서리 2개만 지나므로 뒤쪽으로 돌아 내려와야 하고, 그려 보면 1가지입니다. 아래쪽으로 출발하는 경우도 같은 방법으로 1가지입니다.</li><li>뒤쪽으로 출발하는 경우: 뒤쪽 면을 지나 ㄴ으로 오는 길을 그려 보면 4가지입니다.</li><li>1 + 1 + 4 = 6(가지)입니다.</li><li>따라서 ㄱ 지점에서 ㄴ 지점까지 모서리 4개를 지나서 가는 방법은 모두 6가지입니다.</li></ol>"
  }
 ]
},
 "5-2s-u6-e3-example-3-3": {
 "key": "silryeok52U6E3Example33",
 "resultContract": "single-value",
 "answerVisualRequired": false,
 "pool": [
  {
   "prompt": "<p>여섯 개의 축구팀이 있다. 여섯 개의 팀이 모두 각 팀과 한 번씩 시합을 갖는다면 모두 몇 번의 시합을 치러야 하나요?</p>",
   "answer": "15번",
   "solution": "<ol><li>한 팀은 자기를 뺀 나머지 5개 팀과 한 번씩 시합을 하므로 6개 팀이 하는 시합을 모두 세면 6 × 5 = 30(번)입니다.</li><li>이렇게 세면 한 시합을 두 팀에서 한 번씩, 두 번 센 것이므로 시합 수는 30 ÷ 2 = 15(번)입니다.</li></ol>"
  },
  {
   "prompt": "<p>여덟 개의 농구팀이 있다. 여덟 개의 팀이 모두 각 팀과 한 번씩 시합을 갖는다면 모두 몇 번의 시합을 치러야 하나요?</p>",
   "answer": "28번",
   "solution": "<ol><li>한 팀은 자기를 뺀 나머지 7개 팀과 한 번씩 시합을 하므로 8개 팀이 하는 시합을 모두 세면 8 × 7 = 56(번)입니다.</li><li>이렇게 세면 한 시합을 두 팀에서 한 번씩, 두 번 센 것이므로 시합 수는 56 ÷ 2 = 28(번)입니다.</li></ol>"
  },
  {
   "prompt": "<p>아홉 개의 배구팀이 있다. 아홉 개의 팀이 모두 각 팀과 한 번씩 시합을 갖는다면 모두 몇 번의 시합을 치러야 하나요?</p>",
   "answer": "36번",
   "solution": "<ol><li>한 팀은 자기를 뺀 나머지 8개 팀과 한 번씩 시합을 하므로 9개 팀이 하는 시합을 모두 세면 9 × 8 = 72(번)입니다.</li><li>이렇게 세면 한 시합을 두 팀에서 한 번씩, 두 번 센 것이므로 시합 수는 72 ÷ 2 = 36(번)입니다.</li></ol>"
  }
 ]
},
 "5-2s-u6-e3-example-3-4": {
 "key": "silryeok52U6E3Example34",
 "resultContract": "single-value",
 "answerVisualRequired": false,
 "pool": [
  {
   "prompt": "<p>두 개의 동전과 주사위 1개를 동시에 던질 때, 동전은 서로 다른 면이 나오고, 주사위는 짝수의 눈이 나오는 경우는 모두 몇 가지인가요?</p>",
   "answer": "6가지",
   "solution": "<ol><li>동전이 나오는 경우는 (앞, 뒤), (뒤, 앞)의 2가지입니다.</li><li>주사위의 눈이 짝수인 경우는 2, 4, 6의 3가지입니다.</li><li>동전의 경우마다 주사위의 경우가 3가지씩 있으므로 모두 2 × 3 = 6(가지)입니다.</li></ol>"
  },
  {
   "prompt": "<p>두 개의 동전과 주사위 1개를 동시에 던질 때, 동전은 서로 같은 면이 나오고, 주사위는 3의 배수의 눈이 나오는 경우는 모두 몇 가지인가요?</p>",
   "answer": "4가지",
   "solution": "<ol><li>동전이 나오는 경우는 (앞, 앞), (뒤, 뒤)의 2가지입니다.</li><li>주사위의 눈이 3의 배수인 경우는 3, 6의 2가지입니다.</li><li>동전의 경우마다 주사위의 경우가 2가지씩 있으므로 모두 2 × 2 = 4(가지)입니다.</li></ol>"
  },
  {
   "prompt": "<p>세 개의 동전과 주사위 1개를 동시에 던질 때, 동전은 앞면이 2개만 나오고, 주사위는 6의 약수의 눈이 나오는 경우는 모두 몇 가지인가요?</p>",
   "answer": "12가지",
   "solution": "<ol><li>동전이 나오는 경우는 (앞, 앞, 뒤), (앞, 뒤, 앞), (뒤, 앞, 앞)의 3가지입니다.</li><li>주사위의 눈이 6의 약수인 경우는 1, 2, 3, 6의 4가지입니다.</li><li>동전의 경우마다 주사위의 경우가 4가지씩 있으므로 모두 3 × 4 = 12(가지)입니다.</li></ol>"
  }
 ]
},
 "5-2s-u6-e3-example-3-5": {
 "key": "silryeok52U6E3Example35",
 "resultContract": "multi-part",
 "answerVisualRequired": false,
 "pool": [
  {
   "prompt": "<p>다음 그림과 같이 원 위에 5개의 점이 있다. 다음 물음에 답하세요.</p><svg viewBox=\"0 0 200 190\" style=\"width:100%;max-width:200px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"원 위에 점 5개\"><g style=\"font-family:inherit;fill:#222\"><circle cx=\"100\" cy=\"95\" r=\"70\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><circle cx=\"100\" cy=\"25\" r=\"3.6\" style=\"fill:#222\"/><text x=\"100\" y=\"10\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px\">ㄱ</text><circle cx=\"39.3782\" cy=\"60\" r=\"3.6\" style=\"fill:#222\"/><text x=\"26.3878\" y=\"52.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px\">ㄴ</text><circle cx=\"42.6594\" cy=\"135.1504\" r=\"3.6\" style=\"fill:#222\"/><text x=\"30.3721\" y=\"143.754\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px\">ㄷ</text><circle cx=\"112.1554\" cy=\"163.9365\" r=\"3.6\" style=\"fill:#222\"/><text x=\"114.7601\" y=\"178.7087\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px\">ㄹ</text><circle cx=\"170\" cy=\"95\" r=\"3.6\" style=\"fill:#222\"/><text x=\"185\" y=\"95\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px\">ㅁ</text></g></svg><p>(1) 두 점을 연결해서 만들 수 있는 서로 다른 선분의 개수는 모두 몇 개인가요?</p><p>(2) 세 점을 연결해서 만들 수 있는 서로 다른 삼각형의 개수는 모두 몇 개인가요?</p>",
   "answer": "(1) 10개 / (2) 10개",
   "solution": "<ol><li>(1) 한 점에서 다른 4개의 점으로 선분을 그을 수 있으므로 5 × 4 = 20이고, 같은 선분을 두 번씩 센 것이므로 20 ÷ 2 = 10(개)입니다.</li><li>(2) 세 점을 차례로 고르는 방법은 5 × 4 × 3 = 60(가지)이고, 같은 세 점을 고르는 순서가 3 × 2 × 1 = 6(가지)씩 겹치므로 60 ÷ 6 = 10(개)입니다.</li><li>원 위의 세 점은 한 직선 위에 있지 않으므로 어느 세 점을 골라도 삼각형이 됩니다.</li></ol>"
  },
  {
   "prompt": "<p>다음 그림과 같이 원 위에 6개의 점이 있다. 다음 물음에 답하세요.</p><svg viewBox=\"0 0 200 190\" style=\"width:100%;max-width:200px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"원 위에 점 6개\"><g style=\"font-family:inherit;fill:#222\"><circle cx=\"100\" cy=\"95\" r=\"70\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><circle cx=\"100\" cy=\"25\" r=\"3.6\" style=\"fill:#222\"/><text x=\"100\" y=\"10\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px\">ㄱ</text><circle cx=\"42.6594\" cy=\"54.8496\" r=\"3.6\" style=\"fill:#222\"/><text x=\"30.3721\" y=\"46.246\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px\">ㄴ</text><circle cx=\"34.2215\" cy=\"118.9414\" r=\"3.6\" style=\"fill:#222\"/><text x=\"20.1261\" y=\"124.0717\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px\">ㄷ</text><circle cx=\"76.0586\" cy=\"160.7785\" r=\"3.6\" style=\"fill:#222\"/><text x=\"70.9283\" y=\"174.8739\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px\">ㄹ</text><circle cx=\"144.9951\" cy=\"148.6231\" r=\"3.6\" style=\"fill:#222\"/><text x=\"154.6369\" y=\"160.1138\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px\">ㅁ</text><circle cx=\"165.7785\" cy=\"71.0586\" r=\"3.6\" style=\"fill:#222\"/><text x=\"179.8739\" y=\"65.9283\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px\">ㅂ</text></g></svg><p>(1) 두 점을 연결해서 만들 수 있는 서로 다른 선분의 개수는 모두 몇 개인가요?</p><p>(2) 세 점을 연결해서 만들 수 있는 서로 다른 삼각형의 개수는 모두 몇 개인가요?</p>",
   "answer": "(1) 15개 / (2) 20개",
   "solution": "<ol><li>(1) 한 점에서 다른 5개의 점으로 선분을 그을 수 있으므로 6 × 5 = 30이고, 같은 선분을 두 번씩 센 것이므로 30 ÷ 2 = 15(개)입니다.</li><li>(2) 세 점을 차례로 고르는 방법은 6 × 5 × 4 = 120(가지)이고, 같은 세 점을 고르는 순서가 3 × 2 × 1 = 6(가지)씩 겹치므로 120 ÷ 6 = 20(개)입니다.</li><li>원 위의 세 점은 한 직선 위에 있지 않으므로 어느 세 점을 골라도 삼각형이 됩니다.</li></ol>"
  },
  {
   "prompt": "<p>다음 그림과 같이 원 위에 7개의 점이 있다. 다음 물음에 답하세요.</p><svg viewBox=\"0 0 200 190\" style=\"width:100%;max-width:200px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"원 위에 점 7개\"><g style=\"font-family:inherit;fill:#222\"><circle cx=\"100\" cy=\"95\" r=\"70\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><circle cx=\"100\" cy=\"25\" r=\"3.6\" style=\"fill:#222\"/><text x=\"100\" y=\"10\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px\">ㄱ</text><circle cx=\"46.3769\" cy=\"50.0049\" r=\"3.6\" style=\"fill:#222\"/><text x=\"34.8862\" y=\"40.3631\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px\">ㄴ</text><circle cx=\"30.2664\" cy=\"101.1009\" r=\"3.6\" style=\"fill:#222\"/><text x=\"15.3235\" y=\"102.4082\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px\">ㄷ</text><circle cx=\"59.8496\" cy=\"152.3406\" r=\"3.6\" style=\"fill:#222\"/><text x=\"51.246\" y=\"164.6279\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px\">ㄹ</text><circle cx=\"118.1173\" cy=\"162.6148\" r=\"3.6\" style=\"fill:#222\"/><text x=\"121.9996\" y=\"177.1037\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px\">ㅁ</text><circle cx=\"163.4415\" cy=\"124.5833\" r=\"3.6\" style=\"fill:#222\"/><text x=\"177.0362\" y=\"130.9226\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px\">ㅂ</text><circle cx=\"160.6218\" cy=\"60\" r=\"3.6\" style=\"fill:#222\"/><text x=\"173.6122\" y=\"52.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px\">ㅅ</text></g></svg><p>(1) 두 점을 연결해서 만들 수 있는 서로 다른 선분의 개수는 모두 몇 개인가요?</p><p>(2) 세 점을 연결해서 만들 수 있는 서로 다른 삼각형의 개수는 모두 몇 개인가요?</p>",
   "answer": "(1) 21개 / (2) 35개",
   "solution": "<ol><li>(1) 한 점에서 다른 6개의 점으로 선분을 그을 수 있으므로 7 × 6 = 42이고, 같은 선분을 두 번씩 센 것이므로 42 ÷ 2 = 21(개)입니다.</li><li>(2) 세 점을 차례로 고르는 방법은 7 × 6 × 5 = 210(가지)이고, 같은 세 점을 고르는 순서가 3 × 2 × 1 = 6(가지)씩 겹치므로 210 ÷ 6 = 35(개)입니다.</li><li>원 위의 세 점은 한 직선 위에 있지 않으므로 어느 세 점을 골라도 삼각형이 됩니다.</li></ol>"
  }
 ]
},
 "5-2s-u6-e3-mission-1": {
 "key": "silryeok52U6E3Mission1",
 "resultContract": "single-value",
 "answerVisualRequired": false,
 "pool": [
  {
   "prompt": "<p>㉮, ㉯, ㉰, ㉱, ㉲ 다섯 사람을 한 줄로 세울 때, ㉰와 ㉱가 항상 이웃하여 서지 않는 경우는 모두 몇 가지인가요?</p>",
   "answer": "72가지",
   "solution": "<ol><li>다섯 사람을 한 줄로 세우는 방법은 모두 5 × 4 × 3 × 2 × 1 = 120(가지)입니다.</li><li>㉰와 ㉱가 이웃하는 경우: 두 사람을 한 사람처럼 묶어 4명을 세우는 방법이 4 × 3 × 2 × 1 = 24(가지)이고, 묶음 안에서 두 사람이 자리를 바꾸는 2가지가 있으므로 24 × 2 = 48(가지)입니다.</li><li>이웃하지 않는 경우는 120 − 48 = 72(가지)입니다.</li></ol>"
  },
  {
   "prompt": "<p>㉮, ㉯, ㉰, ㉱ 네 사람을 한 줄로 세울 때, ㉮와 ㉰가 항상 이웃하여 서지 않는 경우는 모두 몇 가지인가요?</p>",
   "answer": "12가지",
   "solution": "<ol><li>네 사람을 한 줄로 세우는 방법은 모두 4 × 3 × 2 × 1 = 24(가지)입니다.</li><li>㉮와 ㉰가 이웃하는 경우: 두 사람을 한 사람처럼 묶어 3명을 세우는 방법이 3 × 2 × 1 = 6(가지)이고, 묶음 안에서 두 사람이 자리를 바꾸는 2가지가 있으므로 6 × 2 = 12(가지)입니다.</li><li>이웃하지 않는 경우는 24 − 12 = 12(가지)입니다.</li></ol>"
  },
  {
   "prompt": "<p>㉮, ㉯, ㉰, ㉱, ㉲, ㉳ 여섯 사람을 한 줄로 세울 때, ㉰와 ㉲가 항상 이웃하여 서지 않는 경우는 모두 몇 가지인가요?</p>",
   "answer": "480가지",
   "solution": "<ol><li>여섯 사람을 한 줄로 세우는 방법은 모두 6 × 5 × 4 × 3 × 2 × 1 = 720(가지)입니다.</li><li>㉰와 ㉲가 이웃하는 경우: 두 사람을 한 사람처럼 묶어 5명을 세우는 방법이 5 × 4 × 3 × 2 × 1 = 120(가지)이고, 묶음 안에서 두 사람이 자리를 바꾸는 2가지가 있으므로 120 × 2 = 240(가지)입니다.</li><li>이웃하지 않는 경우는 720 − 240 = 480(가지)입니다.</li></ol>"
  }
 ]
},
 "5-2s-u6-e3-mission-2": {
 "key": "silryeok52U6E3Mission2",
 "resultContract": "single-value",
 "answerVisualRequired": false,
 "pool": [
  {
   "prompt": "<p>직육면체의 모서리 5개를 지나서 ㄱ 지점에서 ㄴ 지점까지 가는 방법은 모두 몇 가지인가요? (단, 한 번 지난 점을 다시 지날 수 없다.)</p><svg viewBox=\"0 0 230 180\" style=\"width:100%;max-width:240px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"직육면체 겨냥도, ㄱ 꼭짓점 표시, ㄴ 꼭짓점 표시\"><g style=\"font-family:inherit;fill:#222\"><line x1=\"40\" y1=\"160\" x2=\"81.6\" y2=\"126.2\" style=\"stroke:#222;stroke-width:1px;stroke-dasharray:4 3\"/><line x1=\"40\" y1=\"160\" x2=\"40\" y2=\"65\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"40\" y1=\"160\" x2=\"150\" y2=\"160\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"81.6\" y1=\"126.2\" x2=\"81.6\" y2=\"31.2\" style=\"stroke:#222;stroke-width:1px;stroke-dasharray:4 3\"/><line x1=\"81.6\" y1=\"126.2\" x2=\"191.6\" y2=\"126.2\" style=\"stroke:#222;stroke-width:1px;stroke-dasharray:4 3\"/><line x1=\"40\" y1=\"65\" x2=\"81.6\" y2=\"31.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"40\" y1=\"65\" x2=\"150\" y2=\"65\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"81.6\" y1=\"31.2\" x2=\"191.6\" y2=\"31.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"150\" y1=\"160\" x2=\"191.6\" y2=\"126.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"150\" y1=\"160\" x2=\"150\" y2=\"65\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"191.6\" y1=\"126.2\" x2=\"191.6\" y2=\"31.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"150\" y1=\"65\" x2=\"191.6\" y2=\"31.2\" style=\"stroke:#222;stroke-width:1.4px\"/><circle cx=\"81.6\" cy=\"31.2\" r=\"2.6\" style=\"fill:#222\"/><text x=\"75.5027\" y=\"19.7186\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px\">ㄱ</text><circle cx=\"150\" cy=\"160\" r=\"2.6\" style=\"fill:#222\"/><text x=\"156.0973\" y=\"171.4814\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px\">ㄴ</text></g></svg>",
   "answer": "6가지",
   "solution": "<ol><li>ㄱ과 ㄴ은 직육면체에서 서로 가장 멀리 떨어진 꼭짓점입니다. ㄱ에서 나가는 모서리는 오른쪽, 앞쪽, 아래쪽의 3개입니다.</li><li>어느 방향으로 출발하든 모양이 같으므로, 한 방향으로 출발하는 길의 수를 구해 3배 합니다.</li><li>ㄱ에서 오른쪽으로 출발하여 모서리 5개를 지나 ㄴ에 가는 길을 하나씩 그려 보면 2가지입니다.</li><li>2 × 3 = 6(가지)입니다.</li><li>따라서 ㄱ 지점에서 ㄴ 지점까지 모서리 5개를 지나서 가는 방법은 모두 6가지입니다.</li></ol>"
  },
  {
   "prompt": "<p>직육면체의 모서리 6개를 지나서 ㄱ 지점에서 ㄴ 지점까지 가는 방법은 모두 몇 가지인가요? (단, 한 번 지난 점을 다시 지날 수 없다.)</p><svg viewBox=\"0 0 230 180\" style=\"width:100%;max-width:240px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"직육면체 겨냥도, ㄱ 꼭짓점 표시, ㄴ 꼭짓점 표시\"><g style=\"font-family:inherit;fill:#222\"><line x1=\"40\" y1=\"160\" x2=\"81.6\" y2=\"126.2\" style=\"stroke:#222;stroke-width:1px;stroke-dasharray:4 3\"/><line x1=\"40\" y1=\"160\" x2=\"40\" y2=\"65\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"40\" y1=\"160\" x2=\"150\" y2=\"160\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"81.6\" y1=\"126.2\" x2=\"81.6\" y2=\"31.2\" style=\"stroke:#222;stroke-width:1px;stroke-dasharray:4 3\"/><line x1=\"81.6\" y1=\"126.2\" x2=\"191.6\" y2=\"126.2\" style=\"stroke:#222;stroke-width:1px;stroke-dasharray:4 3\"/><line x1=\"40\" y1=\"65\" x2=\"81.6\" y2=\"31.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"40\" y1=\"65\" x2=\"150\" y2=\"65\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"81.6\" y1=\"31.2\" x2=\"191.6\" y2=\"31.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"150\" y1=\"160\" x2=\"191.6\" y2=\"126.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"150\" y1=\"160\" x2=\"150\" y2=\"65\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"191.6\" y1=\"126.2\" x2=\"191.6\" y2=\"31.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"150\" y1=\"65\" x2=\"191.6\" y2=\"31.2\" style=\"stroke:#222;stroke-width:1.4px\"/><circle cx=\"81.6\" cy=\"31.2\" r=\"2.6\" style=\"fill:#222\"/><text x=\"75.5027\" y=\"19.7186\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px\">ㄱ</text><circle cx=\"150\" cy=\"65\" r=\"2.6\" style=\"fill:#222\"/><text x=\"139\" y=\"77\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px\">ㄴ</text></g></svg>",
   "answer": "8가지",
   "solution": "<ol><li>ㄱ과 ㄴ은 윗면의 마주 보는 꼭짓점입니다. ㄱ에서 나가는 모서리는 오른쪽, 앞쪽, 아래쪽의 3개입니다.</li><li>오른쪽으로 출발하는 경우: 모서리 6개를 지나 ㄴ에 가는 길을 그려 보면 3가지이고, 앞쪽으로 출발하는 경우도 3가지입니다.</li><li>아래쪽으로 출발하는 경우: 아랫면을 돌아 올라오는 길을 그려 보면 2가지입니다.</li><li>3 + 3 + 2 = 8(가지)입니다.</li><li>따라서 ㄱ 지점에서 ㄴ 지점까지 모서리 6개를 지나서 가는 방법은 모두 8가지입니다.</li></ol>"
  },
  {
   "prompt": "<p>직육면체의 모서리 7개를 지나서 ㄱ 지점에서 ㄴ 지점까지 가는 방법은 모두 몇 가지인가요? (단, 한 번 지난 점을 다시 지날 수 없다.)</p><svg viewBox=\"0 0 230 180\" style=\"width:100%;max-width:240px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"직육면체 겨냥도, ㄱ 꼭짓점 표시, ㄴ 꼭짓점 표시\"><g style=\"font-family:inherit;fill:#222\"><line x1=\"40\" y1=\"160\" x2=\"81.6\" y2=\"126.2\" style=\"stroke:#222;stroke-width:1px;stroke-dasharray:4 3\"/><line x1=\"40\" y1=\"160\" x2=\"40\" y2=\"65\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"40\" y1=\"160\" x2=\"150\" y2=\"160\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"81.6\" y1=\"126.2\" x2=\"81.6\" y2=\"31.2\" style=\"stroke:#222;stroke-width:1px;stroke-dasharray:4 3\"/><line x1=\"81.6\" y1=\"126.2\" x2=\"191.6\" y2=\"126.2\" style=\"stroke:#222;stroke-width:1px;stroke-dasharray:4 3\"/><line x1=\"40\" y1=\"65\" x2=\"81.6\" y2=\"31.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"40\" y1=\"65\" x2=\"150\" y2=\"65\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"81.6\" y1=\"31.2\" x2=\"191.6\" y2=\"31.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"150\" y1=\"160\" x2=\"191.6\" y2=\"126.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"150\" y1=\"160\" x2=\"150\" y2=\"65\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"191.6\" y1=\"126.2\" x2=\"191.6\" y2=\"31.2\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"150\" y1=\"65\" x2=\"191.6\" y2=\"31.2\" style=\"stroke:#222;stroke-width:1.4px\"/><circle cx=\"40\" cy=\"65\" r=\"2.6\" style=\"fill:#222\"/><text x=\"27.9452\" y=\"60.1336\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px\">ㄱ</text><circle cx=\"191.6\" cy=\"126.2\" r=\"2.6\" style=\"fill:#222\"/><text x=\"203.6548\" y=\"131.0664\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px\">ㄴ</text></g></svg>",
   "answer": "6가지",
   "solution": "<ol><li>모서리 7개를 지나면서 같은 점을 다시 지나지 않으려면 꼭짓점 8개를 모두 한 번씩 지나야 합니다.</li><li>ㄱ과 ㄴ은 서로 가장 멀리 떨어진 꼭짓점이고, ㄱ에서 오른쪽, 뒤쪽, 아래쪽 어느 방향으로 출발해도 모양이 같습니다.</li><li>ㄱ에서 오른쪽으로 출발하여 꼭짓점을 모두 지나 ㄴ에 가는 길을 그려 보면 2가지입니다.</li><li>2 × 3 = 6(가지)입니다.</li><li>따라서 ㄱ 지점에서 ㄴ 지점까지 모서리 7개를 지나서 가는 방법은 모두 6가지입니다.</li></ol>"
  }
 ]
},
 "5-2s-u6-e3-mission-3": {
 "key": "silryeok52U6E3Mission3",
 "resultContract": "single-value",
 "answerVisualRequired": false,
 "pool": [
  {
   "prompt": "<p>다음 그림과 같이 A에서 B까지 가는 길이 2가지, B에서 C까지 가는 길이 3가지, A에서 직접 C까지 가는 길이 1가지일 때, A에서 C까지 가는 방법은 모두 몇 가지인가요? 단, 한 번 지난 점은 다시 지나지 않습니다.</p><svg viewBox=\"0 22 345 118\" style=\"width:100%;max-width:340px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"A에서 B까지 길 2가지, B에서 C까지 길 3가지, A에서 C로 바로 가는 길 1가지가 그려진 그림\"><g style=\"font-family:inherit;fill:#222\"><path d=\"M30 70Q102.5 36 175 70M30 70Q102.5 104 175 70M175 70Q247.5 22 320 70M175 70L320 70M175 70Q247.5 118 320 70M30 70Q175 194 320 70\" style=\"fill:none;stroke:#222;stroke-width:1.4px\" data-roads=\"2,3,1\"/><circle cx=\"30\" cy=\"70\" r=\"3.4\" style=\"fill:#222\"/><circle cx=\"175\" cy=\"70\" r=\"3.4\" style=\"fill:#222\"/><circle cx=\"320\" cy=\"70\" r=\"3.4\" style=\"fill:#222\"/><text x=\"17\" y=\"70\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px\">A</text><text x=\"175\" y=\"49\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;paint-order:stroke;stroke:#fff;stroke-width:4px\">B</text><text x=\"333\" y=\"70\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px\">C</text></g></svg>",
   "answer": "7가지",
   "solution": "<ol><li>B를 거쳐 가는 경우: A에서 B까지 가는 길 2가지마다 B에서 C까지 가는 길이 3가지씩 있으므로 2 × 3 = 6(가지)입니다.</li><li>A에서 C로 바로 가는 경우: 1가지입니다.</li><li>모두 6 + 1 = 7(가지)입니다.</li></ol>"
  },
  {
   "prompt": "<p>다음 그림과 같이 A에서 B까지 가는 길이 3가지, B에서 C까지 가는 길이 2가지, A에서 직접 C까지 가는 길이 2가지일 때, A에서 C까지 가는 방법은 모두 몇 가지인가요? 단, 한 번 지난 점은 다시 지나지 않습니다.</p><svg viewBox=\"0 0 345 140\" style=\"width:100%;max-width:340px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"A에서 B까지 길 3가지, B에서 C까지 길 2가지, A에서 C로 바로 가는 길 2가지가 그려진 그림\"><g style=\"font-family:inherit;fill:#222\"><path d=\"M30 70Q102.5 22 175 70M30 70L175 70M30 70Q102.5 118 175 70M175 70Q247.5 36 320 70M175 70Q247.5 104 320 70M30 70Q175 194 320 70M30 70Q175 -54 320 70\" style=\"fill:none;stroke:#222;stroke-width:1.4px\" data-roads=\"3,2,2\"/><circle cx=\"30\" cy=\"70\" r=\"3.4\" style=\"fill:#222\"/><circle cx=\"175\" cy=\"70\" r=\"3.4\" style=\"fill:#222\"/><circle cx=\"320\" cy=\"70\" r=\"3.4\" style=\"fill:#222\"/><text x=\"17\" y=\"70\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px\">A</text><text x=\"175\" y=\"49\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;paint-order:stroke;stroke:#fff;stroke-width:4px\">B</text><text x=\"333\" y=\"70\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px\">C</text></g></svg>",
   "answer": "8가지",
   "solution": "<ol><li>B를 거쳐 가는 경우: A에서 B까지 가는 길 3가지마다 B에서 C까지 가는 길이 2가지씩 있으므로 3 × 2 = 6(가지)입니다.</li><li>A에서 C로 바로 가는 경우: 2가지입니다.</li><li>모두 6 + 2 = 8(가지)입니다.</li></ol>"
  },
  {
   "prompt": "<p>다음 그림과 같이 A에서 B까지 가는 길이 2가지, B에서 C까지 가는 길이 4가지, A에서 직접 C까지 가는 길이 1가지일 때, A에서 C까지 가는 방법은 모두 몇 가지인가요? 단, 한 번 지난 점은 다시 지나지 않습니다.</p><svg viewBox=\"0 22 345 118\" style=\"width:100%;max-width:340px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"A에서 B까지 길 2가지, B에서 C까지 길 4가지, A에서 C로 바로 가는 길 1가지가 그려진 그림\"><g style=\"font-family:inherit;fill:#222\"><path d=\"M30 70Q102.5 36 175 70M30 70Q102.5 104 175 70M175 70Q247.5 -2 320 70M175 70Q247.5 46 320 70M175 70Q247.5 94 320 70M175 70Q247.5 142 320 70M30 70Q175 194 320 70\" style=\"fill:none;stroke:#222;stroke-width:1.4px\" data-roads=\"2,4,1\"/><circle cx=\"30\" cy=\"70\" r=\"3.4\" style=\"fill:#222\"/><circle cx=\"175\" cy=\"70\" r=\"3.4\" style=\"fill:#222\"/><circle cx=\"320\" cy=\"70\" r=\"3.4\" style=\"fill:#222\"/><text x=\"17\" y=\"70\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px\">A</text><text x=\"175\" y=\"49\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;paint-order:stroke;stroke:#fff;stroke-width:4px\">B</text><text x=\"333\" y=\"70\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px\">C</text></g></svg>",
   "answer": "9가지",
   "solution": "<ol><li>B를 거쳐 가는 경우: A에서 B까지 가는 길 2가지마다 B에서 C까지 가는 길이 4가지씩 있으므로 2 × 4 = 8(가지)입니다.</li><li>A에서 C로 바로 가는 경우: 1가지입니다.</li><li>모두 8 + 1 = 9(가지)입니다.</li></ol>"
  }
 ]
},
 "5-2s-u6-e3-mission-4": {
 "key": "silryeok52U6E3Mission4",
 "resultContract": "single-value",
 "answerVisualRequired": false,
 "pool": [
  {
   "prompt": "<p>어떤 모임에서 모든 회원이 서로 한 번씩 악수를 하였더니 모두 66회의 악수를 하였다. 이 모임의 회원 수를 구하세요.</p>",
   "answer": "12명",
   "solution": "<ol><li>회원 수를 □명이라 하면 한 사람은 자기를 뺀 (□ − 1)명과 악수를 하고, 두 사람이 한 번 악수한 것을 두 번 세게 되므로 악수 횟수는 □ × (□ − 1) ÷ 2입니다.</li><li>□ × (□ − 1) ÷ 2 = 66이므로 □ × (□ − 1) = 132입니다.</li><li>연속한 두 수의 곱이 132인 경우를 찾으면 12 × 11 = 132이므로 회원 수는 12명입니다.</li></ol>"
  },
  {
   "prompt": "<p>어떤 모임에서 모든 회원이 서로 한 번씩 악수를 하였더니 모두 45회의 악수를 하였다. 이 모임의 회원 수를 구하세요.</p>",
   "answer": "10명",
   "solution": "<ol><li>회원 수를 □명이라 하면 한 사람은 자기를 뺀 (□ − 1)명과 악수를 하고, 두 사람이 한 번 악수한 것을 두 번 세게 되므로 악수 횟수는 □ × (□ − 1) ÷ 2입니다.</li><li>□ × (□ − 1) ÷ 2 = 45이므로 □ × (□ − 1) = 90입니다.</li><li>연속한 두 수의 곱이 90인 경우를 찾으면 10 × 9 = 90이므로 회원 수는 10명입니다.</li></ol>"
  },
  {
   "prompt": "<p>어떤 모임에서 모든 회원이 서로 한 번씩 악수를 하였더니 모두 78회의 악수를 하였다. 이 모임의 회원 수를 구하세요.</p>",
   "answer": "13명",
   "solution": "<ol><li>회원 수를 □명이라 하면 한 사람은 자기를 뺀 (□ − 1)명과 악수를 하고, 두 사람이 한 번 악수한 것을 두 번 세게 되므로 악수 횟수는 □ × (□ − 1) ÷ 2입니다.</li><li>□ × (□ − 1) ÷ 2 = 78이므로 □ × (□ − 1) = 156입니다.</li><li>연속한 두 수의 곱이 156인 경우를 찾으면 13 × 12 = 156이므로 회원 수는 13명입니다.</li></ol>"
  }
 ]
},
 "5-2s-u6-e3-mission-5": {
 "key": "silryeok52U6E3Mission5",
 "resultContract": "single-value",
 "answerVisualRequired": false,
 "pool": [
  {
   "prompt": "<p>세 자리 수 중에서 각 자리 수의 합이 10인 수는 각 자리 수의 합이 9인 수보다 몇 개 더 많은가요?</p>",
   "answer": "9개",
   "solution": "<ol><li>각 자리 수의 합이 10인 세 자리 수: 백의 자리 수가 1이면 나머지 두 자리의 합이 9로 10개, 2이면 나머지 두 자리의 합이 8로 9개, 3이면 나머지 두 자리의 합이 7로 8개, 4이면 나머지 두 자리의 합이 6로 7개, 5이면 나머지 두 자리의 합이 5로 6개, 6이면 나머지 두 자리의 합이 4로 5개, 7이면 나머지 두 자리의 합이 3로 4개, 8이면 나머지 두 자리의 합이 2로 3개, 9이면 나머지 두 자리의 합이 1로 2개이므로 모두 10 + 9 + 8 + 7 + 6 + 5 + 4 + 3 + 2 = 54(개)입니다.</li><li>각 자리 수의 합이 9인 세 자리 수: 백의 자리 수가 1이면 나머지 두 자리의 합이 8로 9개, 2이면 나머지 두 자리의 합이 7로 8개, 3이면 나머지 두 자리의 합이 6로 7개, 4이면 나머지 두 자리의 합이 5로 6개, 5이면 나머지 두 자리의 합이 4로 5개, 6이면 나머지 두 자리의 합이 3로 4개, 7이면 나머지 두 자리의 합이 2로 3개, 8이면 나머지 두 자리의 합이 1로 2개, 9이면 나머지 두 자리의 합이 0로 1개이므로 모두 9 + 8 + 7 + 6 + 5 + 4 + 3 + 2 + 1 = 45(개)입니다.</li><li>54 − 45 = 9(개) 더 많습니다.</li></ol>"
  },
  {
   "prompt": "<p>세 자리 수 중에서 각 자리 수의 합이 8인 수는 각 자리 수의 합이 7인 수보다 몇 개 더 많은가요?</p>",
   "answer": "8개",
   "solution": "<ol><li>각 자리 수의 합이 8인 세 자리 수: 백의 자리 수가 1이면 나머지 두 자리의 합이 7로 8개, 2이면 나머지 두 자리의 합이 6로 7개, 3이면 나머지 두 자리의 합이 5로 6개, 4이면 나머지 두 자리의 합이 4로 5개, 5이면 나머지 두 자리의 합이 3로 4개, 6이면 나머지 두 자리의 합이 2로 3개, 7이면 나머지 두 자리의 합이 1로 2개, 8이면 나머지 두 자리의 합이 0로 1개이므로 모두 8 + 7 + 6 + 5 + 4 + 3 + 2 + 1 = 36(개)입니다.</li><li>각 자리 수의 합이 7인 세 자리 수: 백의 자리 수가 1이면 나머지 두 자리의 합이 6로 7개, 2이면 나머지 두 자리의 합이 5로 6개, 3이면 나머지 두 자리의 합이 4로 5개, 4이면 나머지 두 자리의 합이 3로 4개, 5이면 나머지 두 자리의 합이 2로 3개, 6이면 나머지 두 자리의 합이 1로 2개, 7이면 나머지 두 자리의 합이 0로 1개이므로 모두 7 + 6 + 5 + 4 + 3 + 2 + 1 = 28(개)입니다.</li><li>36 − 28 = 8(개) 더 많습니다.</li></ol>"
  },
  {
   "prompt": "<p>세 자리 수 중에서 각 자리 수의 합이 11인 수는 각 자리 수의 합이 10인 수보다 몇 개 더 많은가요?</p>",
   "answer": "7개",
   "solution": "<ol><li>각 자리 수의 합이 11인 세 자리 수: 백의 자리 수가 1이면 나머지 두 자리의 합이 10로 9개, 2이면 나머지 두 자리의 합이 9로 10개, 3이면 나머지 두 자리의 합이 8로 9개, 4이면 나머지 두 자리의 합이 7로 8개, 5이면 나머지 두 자리의 합이 6로 7개, 6이면 나머지 두 자리의 합이 5로 6개, 7이면 나머지 두 자리의 합이 4로 5개, 8이면 나머지 두 자리의 합이 3로 4개, 9이면 나머지 두 자리의 합이 2로 3개이므로 모두 9 + 10 + 9 + 8 + 7 + 6 + 5 + 4 + 3 = 61(개)입니다.</li><li>각 자리 수의 합이 10인 세 자리 수: 백의 자리 수가 1이면 나머지 두 자리의 합이 9로 10개, 2이면 나머지 두 자리의 합이 8로 9개, 3이면 나머지 두 자리의 합이 7로 8개, 4이면 나머지 두 자리의 합이 6로 7개, 5이면 나머지 두 자리의 합이 5로 6개, 6이면 나머지 두 자리의 합이 4로 5개, 7이면 나머지 두 자리의 합이 3로 4개, 8이면 나머지 두 자리의 합이 2로 3개, 9이면 나머지 두 자리의 합이 1로 2개이므로 모두 10 + 9 + 8 + 7 + 6 + 5 + 4 + 3 + 2 = 54(개)입니다.</li><li>61 − 54 = 7(개) 더 많습니다.</li></ol>"
  }
 ]
},
 "5-2s-u6-e3-mission-6": {
 "key": "silryeok52U6E3Mission6",
 "resultContract": "single-value",
 "answerVisualRequired": false,
 "pool": [
  {
   "prompt": "<p>다음 그림과 같이 반원 위에 있는 7개의 점 중에서 3개의 점을 이어서 만들 수 있는 삼각형의 개수를 구하세요.</p><svg viewBox=\"0 15 260 132\" style=\"width:100%;max-width:260px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"반원 위의 점 7개, 지름 위에 4개\" data-arc=\"137,90,45\" data-dia=\"0.3333333333333333,0.6666666666666666\"><g style=\"font-family:inherit;fill:#222\"><path d=\"M20 135A110 110 0 0 1 240 135Z\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><circle cx=\"20\" cy=\"135\" r=\"3.6\" style=\"fill:#222\"/><circle cx=\"240\" cy=\"135\" r=\"3.6\" style=\"fill:#222\"/><circle cx=\"93.3333\" cy=\"135\" r=\"3.6\" style=\"fill:#222\"/><circle cx=\"166.6667\" cy=\"135\" r=\"3.6\" style=\"fill:#222\"/><circle cx=\"49.5511\" cy=\"59.9802\" r=\"3.6\" style=\"fill:#222\"/><circle cx=\"130\" cy=\"25\" r=\"3.6\" style=\"fill:#222\"/><circle cx=\"207.7817\" cy=\"57.2183\" r=\"3.6\" style=\"fill:#222\"/></g></svg>",
   "answer": "31개",
   "solution": "<ol><li>7개의 점 중에서 3개를 고르는 방법은 7 × 6 × 5 ÷ 6 = 35(가지)입니다.</li><li>지름 위에 있는 4개의 점은 한 직선 위에 있으므로 이 중에서 3개를 고르면 삼각형이 되지 않습니다. 그런 경우는 4 × 3 × 2 ÷ 6 = 4(가지)입니다.</li><li>만들 수 있는 삼각형은 35 − 4 = 31(개)입니다.</li></ol>"
  },
  {
   "prompt": "<p>다음 그림과 같이 반원 위에 있는 8개의 점 중에서 3개의 점을 이어서 만들 수 있는 삼각형의 개수를 구하세요.</p><svg viewBox=\"0 15 260 132\" style=\"width:100%;max-width:260px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"반원 위의 점 8개, 지름 위에 4개\" data-arc=\"150,112,68,30\" data-dia=\"0.3,0.62\"><g style=\"font-family:inherit;fill:#222\"><path d=\"M20 135A110 110 0 0 1 240 135Z\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><circle cx=\"20\" cy=\"135\" r=\"3.6\" style=\"fill:#222\"/><circle cx=\"240\" cy=\"135\" r=\"3.6\" style=\"fill:#222\"/><circle cx=\"86\" cy=\"135\" r=\"3.6\" style=\"fill:#222\"/><circle cx=\"156.4\" cy=\"135\" r=\"3.6\" style=\"fill:#222\"/><circle cx=\"34.7372\" cy=\"80\" r=\"3.6\" style=\"fill:#222\"/><circle cx=\"88.7933\" cy=\"33.0098\" r=\"3.6\" style=\"fill:#222\"/><circle cx=\"171.2067\" cy=\"33.0098\" r=\"3.6\" style=\"fill:#222\"/><circle cx=\"225.2628\" cy=\"80\" r=\"3.6\" style=\"fill:#222\"/></g></svg>",
   "answer": "52개",
   "solution": "<ol><li>8개의 점 중에서 3개를 고르는 방법은 8 × 7 × 6 ÷ 6 = 56(가지)입니다.</li><li>지름 위에 있는 4개의 점은 한 직선 위에 있으므로 이 중에서 3개를 고르면 삼각형이 되지 않습니다. 그런 경우는 4 × 3 × 2 ÷ 6 = 4(가지)입니다.</li><li>만들 수 있는 삼각형은 56 − 4 = 52(개)입니다.</li></ol>"
  },
  {
   "prompt": "<p>다음 그림과 같이 반원 위에 있는 7개의 점 중에서 3개의 점을 이어서 만들 수 있는 삼각형의 개수를 구하세요.</p><svg viewBox=\"0 15 260 132\" style=\"width:100%;max-width:260px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"반원 위의 점 7개, 지름 위에 5개\" data-arc=\"125,55\" data-dia=\"0.25,0.5,0.75\"><g style=\"font-family:inherit;fill:#222\"><path d=\"M20 135A110 110 0 0 1 240 135Z\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><circle cx=\"20\" cy=\"135\" r=\"3.6\" style=\"fill:#222\"/><circle cx=\"240\" cy=\"135\" r=\"3.6\" style=\"fill:#222\"/><circle cx=\"75\" cy=\"135\" r=\"3.6\" style=\"fill:#222\"/><circle cx=\"130\" cy=\"135\" r=\"3.6\" style=\"fill:#222\"/><circle cx=\"185\" cy=\"135\" r=\"3.6\" style=\"fill:#222\"/><circle cx=\"66.9066\" cy=\"44.8933\" r=\"3.6\" style=\"fill:#222\"/><circle cx=\"193.0934\" cy=\"44.8933\" r=\"3.6\" style=\"fill:#222\"/></g></svg>",
   "answer": "25개",
   "solution": "<ol><li>7개의 점 중에서 3개를 고르는 방법은 7 × 6 × 5 ÷ 6 = 35(가지)입니다.</li><li>지름 위에 있는 5개의 점은 한 직선 위에 있으므로 이 중에서 3개를 고르면 삼각형이 되지 않습니다. 그런 경우는 5 × 4 × 3 ÷ 6 = 10(가지)입니다.</li><li>만들 수 있는 삼각형은 35 − 10 = 25(개)입니다.</li></ol>"
  }
 ]
},
 "5-2s-u6-e4-example-4-2": {
 "key": "silryeok52U6E4Example42",
 "resultContract": "single-value",
 "answerVisualRequired": false,
 "pool": [
  {
   "prompt": "<p>0, 1, 2, 3, 4의 숫자가 적힌 5장의 카드 중에서 2장을 뽑아 두 자리의 자연수를 만들 때, 40보다 큰 수를 만들 가능성을 수로 나타내세요.</p>",
   "answer": "3/16",
   "solution": "<ol><li>십의 자리에 올 수 있는 숫자는 4가지이고, 일의 자리에는 십의 자리에 쓴 숫자를 뺀 4가지가 올 수 있으므로 만들 수 있는 두 자리 수는 4 × 4 = 16(개)입니다.</li><li>40보다 큰 수는 41, 42, 43으로 3개입니다.</li><li>가능성은 <span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 3\"><span>3</span><span>16</span></span>입니다.</li></ol>"
  },
  {
   "prompt": "<p>1, 2, 3, 4, 5의 숫자가 적힌 5장의 카드 중에서 2장을 뽑아 두 자리의 자연수를 만들 때, 35보다 큰 수를 만들 가능성을 수로 나타내세요.</p>",
   "answer": "2/5",
   "solution": "<ol><li>십의 자리에 올 수 있는 숫자는 5가지이고, 일의 자리에는 십의 자리에 쓴 숫자를 뺀 4가지가 올 수 있으므로 만들 수 있는 두 자리 수는 5 × 4 = 20(개)입니다.</li><li>35보다 큰 수는 41, 42, 43, 45, 51, 52, 53, 54로 8개입니다.</li><li>가능성은 <span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 8\"><span>8</span><span>20</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>입니다.</li></ol>"
  },
  {
   "prompt": "<p>0, 2, 4, 6, 8의 숫자가 적힌 5장의 카드 중에서 2장을 뽑아 두 자리의 자연수를 만들 때, 60보다 큰 수를 만들 가능성을 수로 나타내세요.</p>",
   "answer": "7/16",
   "solution": "<ol><li>십의 자리에 올 수 있는 숫자는 4가지이고, 일의 자리에는 십의 자리에 쓴 숫자를 뺀 4가지가 올 수 있으므로 만들 수 있는 두 자리 수는 4 × 4 = 16(개)입니다.</li><li>60보다 큰 수는 62, 64, 68, 80, 82, 84, 86으로 7개입니다.</li><li>가능성은 <span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 7\"><span>7</span><span>16</span></span>입니다.</li></ol>"
  }
 ]
},
 "5-2s-u6-e4-example-4-3": {
 "key": "silryeok52U6E4Example43",
 "resultContract": "single-value",
 "answerVisualRequired": false,
 "pool": [
  {
   "prompt": "<p>수아, 진우, 서준, 소정, 준서가 나란히 서서 사진을 찍을 때, 수아가 가운데 설 가능성을 수로 나타내세요.</p>",
   "answer": "1/5",
   "solution": "<ol><li>5명이 나란히 서므로 수아가 설 수 있는 자리는 5곳이고, 어느 자리에 설 가능성도 모두 같습니다.</li><li>그중 원하는 자리는 가운데 1자리이므로 가능성은 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span>입니다.</li></ol>"
  },
  {
   "prompt": "<p>하준, 서연, 도윤, 민서, 예준, 지아, 시우가 나란히 서서 사진을 찍을 때, 민서가 가운데 설 가능성을 수로 나타내세요.</p>",
   "answer": "1/7",
   "solution": "<ol><li>7명이 나란히 서므로 민서가 설 수 있는 자리는 7곳이고, 어느 자리에 설 가능성도 모두 같습니다.</li><li>그중 원하는 자리는 가운데 1자리이므로 가능성은 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 1\"><span>1</span><span>7</span></span>입니다.</li></ol>"
  },
  {
   "prompt": "<p>태오, 나은, 지후, 다인, 윤재, 서하가 나란히 서서 사진을 찍을 때, 다인이 양 끝 중 한 곳에 설 가능성을 수로 나타내세요.</p>",
   "answer": "1/3",
   "solution": "<ol><li>6명이 나란히 서므로 다인이 설 수 있는 자리는 6곳이고, 어느 자리에 설 가능성도 모두 같습니다.</li><li>그중 원하는 자리는 양 끝 2자리이므로 가능성은 <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 2\"><span>2</span><span>6</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span>입니다.</li></ol>"
  }
 ]
},
 "5-2s-u6-e4-example-4-4": {
 "key": "silryeok52U6E4Example44",
 "resultContract": "single-value",
 "answerVisualRequired": false,
 "pool": [
  {
   "prompt": "<p>명중률이 각각 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>인 두 사냥꾼이 한 마리의 토끼를 동시에 총으로 쏠 때, 토끼를 맞히지 못할 가능성을 수로 나타내세요.</p>",
   "answer": "1/8",
   "solution": "<ol><li>토끼를 맞히지 못하려면 두 사냥꾼이 모두 맞히지 못해야 합니다.</li><li>첫 번째 사냥꾼이 맞히지 못할 가능성은 1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span>, 두 번째 사냥꾼이 맞히지 못할 가능성은 1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>입니다.</li><li>둘 다 맞히지 못할 가능성은 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 1\"><span>1</span><span>8</span></span>입니다.</li></ol>"
  },
  {
   "prompt": "<p>명중률이 각각 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span>인 두 사냥꾼이 한 마리의 토끼를 동시에 총으로 쏠 때, 토끼를 맞히지 못할 가능성을 수로 나타내세요.</p>",
   "answer": "1/15",
   "solution": "<ol><li>토끼를 맞히지 못하려면 두 사냥꾼이 모두 맞히지 못해야 합니다.</li><li>첫 번째 사냥꾼이 맞히지 못할 가능성은 1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span>, 두 번째 사냥꾼이 맞히지 못할 가능성은 1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span>입니다.</li><li>둘 다 맞히지 못할 가능성은 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 1\"><span>1</span><span>15</span></span>입니다.</li></ol>"
  },
  {
   "prompt": "<p>명중률이 각각 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>인 두 사냥꾼이 한 마리의 토끼를 동시에 총으로 쏠 때, 토끼를 맞히지 못할 가능성을 수로 나타내세요.</p>",
   "answer": "3/20",
   "solution": "<ol><li>토끼를 맞히지 못하려면 두 사냥꾼이 모두 맞히지 못해야 합니다.</li><li>첫 번째 사냥꾼이 맞히지 못할 가능성은 1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>, 두 번째 사냥꾼이 맞히지 못할 가능성은 1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>입니다.</li><li>둘 다 맞히지 못할 가능성은 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 3\"><span>3</span><span>20</span></span>입니다.</li></ol>"
  }
 ]
},
 "5-2s-u6-e4-mission-1": {
 "key": "silryeok52U6E4Mission1",
 "resultContract": "single-value",
 "answerVisualRequired": false,
 "pool": [
  {
   "prompt": "<p>복권 30장 중에서 당첨 복권은 1등이 1장, 2등이 4장, 3등이 10장이 있다고 한다. 복권을 한 장 살 때, 당첨될 가능성을 수로 나타내세요.</p>",
   "answer": "1/2",
   "solution": "<ol><li>당첨 복권은 1 + 4 + 10 = 15(장)입니다.</li><li>복권 30장 중 당첨 복권이 15장이므로 가능성은 <span class=\"math-fraction\" role=\"img\" aria-label=\"30분의 15\"><span>15</span><span>30</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span>입니다.</li></ol>"
  },
  {
   "prompt": "<p>복권 50장 중에서 당첨 복권은 1등이 1장, 2등이 4장, 3등이 15장이 있다고 한다. 복권을 한 장 살 때, 당첨될 가능성을 수로 나타내세요.</p>",
   "answer": "2/5",
   "solution": "<ol><li>당첨 복권은 1 + 4 + 15 = 20(장)입니다.</li><li>복권 50장 중 당첨 복권이 20장이므로 가능성은 <span class=\"math-fraction\" role=\"img\" aria-label=\"50분의 20\"><span>20</span><span>50</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>입니다.</li></ol>"
  },
  {
   "prompt": "<p>복권 40장 중에서 당첨 복권은 1등이 1장, 2등이 3장, 3등이 6장이 있다고 한다. 복권을 한 장 살 때, 당첨될 가능성을 수로 나타내세요.</p>",
   "answer": "1/4",
   "solution": "<ol><li>당첨 복권은 1 + 3 + 6 = 10(장)입니다.</li><li>복권 40장 중 당첨 복권이 10장이므로 가능성은 <span class=\"math-fraction\" role=\"img\" aria-label=\"40분의 10\"><span>10</span><span>40</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>입니다.</li></ol>"
  }
 ]
},
 "5-2s-u6-e4-mission-2": {
 "key": "silryeok52U6E4Mission2",
 "resultContract": "single-value",
 "answerVisualRequired": false,
 "pool": [
  {
   "prompt": "<p>한 개의 윷을 던질 때, 평평한 면이 위로 나올 가능성이 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>라고 하자. 4개의 윷을 던질 때, 걸이 나올 가능성을 수로 나타내세요. (단, 걸은 평평한 면이 3개가 위로 나오는 경우이다.)</p>",
   "answer": "96/625",
   "solution": "<ol><li>한 개의 윷에서 둥근 면이 위로 나올 가능성은 1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>입니다.</li><li>4개의 윷 중 평평한 면이 위로 나오는 윷 3개를 고르는 방법은 4가지입니다.</li><li>그중 한 가지(예: 앞의 3개만 평평한 면)의 가능성은 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"625분의 24\"><span>24</span><span>625</span></span>입니다.</li><li>걸이 나올 가능성은 <span class=\"math-fraction\" role=\"img\" aria-label=\"625분의 24\"><span>24</span><span>625</span></span> × 4 = <span class=\"math-fraction\" role=\"img\" aria-label=\"625분의 96\"><span>96</span><span>625</span></span>입니다.</li></ol>"
  },
  {
   "prompt": "<p>한 개의 윷을 던질 때, 평평한 면이 위로 나올 가능성이 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>이라고 하자. 4개의 윷을 던질 때, 걸이 나올 가능성을 수로 나타내세요. (단, 걸은 평평한 면이 3개가 위로 나오는 경우이다.)</p>",
   "answer": "216/625",
   "solution": "<ol><li>한 개의 윷에서 둥근 면이 위로 나올 가능성은 1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>입니다.</li><li>4개의 윷 중 평평한 면이 위로 나오는 윷 3개를 고르는 방법은 4가지입니다.</li><li>그중 한 가지(예: 앞의 3개만 평평한 면)의 가능성은 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"625분의 54\"><span>54</span><span>625</span></span>입니다.</li><li>걸이 나올 가능성은 <span class=\"math-fraction\" role=\"img\" aria-label=\"625분의 54\"><span>54</span><span>625</span></span> × 4 = <span class=\"math-fraction\" role=\"img\" aria-label=\"625분의 216\"><span>216</span><span>625</span></span>입니다.</li></ol>"
  },
  {
   "prompt": "<p>한 개의 윷을 던질 때, 평평한 면이 위로 나올 가능성이 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span>이라고 하자. 4개의 윷을 던질 때, 개가 나올 가능성을 수로 나타내세요. (단, 개는 평평한 면이 2개가 위로 나오는 경우이다.)</p>",
   "answer": "8/27",
   "solution": "<ol><li>한 개의 윷에서 둥근 면이 위로 나올 가능성은 1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>입니다.</li><li>4개의 윷 중 평평한 면이 위로 나오는 윷 2개를 고르는 방법은 6가지입니다.</li><li>그중 한 가지(예: 앞의 2개만 평평한 면)의 가능성은 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"81분의 4\"><span>4</span><span>81</span></span>입니다.</li><li>개가 나올 가능성은 <span class=\"math-fraction\" role=\"img\" aria-label=\"81분의 4\"><span>4</span><span>81</span></span> × 6 = <span class=\"math-fraction\" role=\"img\" aria-label=\"27분의 8\"><span>8</span><span>27</span></span>입니다.</li></ol>"
  }
 ]
},
 "5-2s-u6-e4-mission-3": {
 "key": "silryeok52U6E4Mission3",
 "resultContract": "single-value",
 "answerVisualRequired": false,
 "pool": [
  {
   "prompt": "<p>승기와 세형이가 한 개의 주사위를 던져 나오는 눈의 수가 큰 사람이 이기는 놀이를 한다. 두 사람이 한 번씩 던질 때, 승기가 이길 가능성을 수로 나타내세요.</p>",
   "answer": "5/12",
   "solution": "<ol><li>두 사람이 한 번씩 던질 때 나오는 눈의 경우는 6 × 6 = 36(가지)입니다.</li><li>두 사람의 눈이 같은 경우는 6가지이고, 나머지 30가지는 승기가 이기는 경우와 세형이가 이기는 경우가 반씩이므로 승기가 이기는 경우는 30 ÷ 2 = 15(가지)입니다.</li><li>승기가 이길 가능성은 <span class=\"math-fraction\" role=\"img\" aria-label=\"36분의 15\"><span>15</span><span>36</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 5\"><span>5</span><span>12</span></span>입니다.</li></ol>"
  },
  {
   "prompt": "<p>하율이와 도현이는 각자 1부터 8까지의 수가 하나씩 적힌 카드 8장을 가지고 있다. 두 사람이 각자 자기 카드 중에서 1장씩 뽑아 뽑은 수가 큰 사람이 이기는 놀이를 할 때, 하율이가 이길 가능성을 수로 나타내세요.</p>",
   "answer": "7/16",
   "solution": "<ol><li>두 사람이 뽑는 수의 경우는 8 × 8 = 64(가지)입니다.</li><li>두 사람의 수가 같은 경우는 8가지이고, 나머지 56가지는 하율이가 이기는 경우와 도현이가 이기는 경우가 반씩이므로 하율이가 이기는 경우는 56 ÷ 2 = 28(가지)입니다.</li><li>하율이가 이길 가능성은 <span class=\"math-fraction\" role=\"img\" aria-label=\"64분의 28\"><span>28</span><span>64</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 7\"><span>7</span><span>16</span></span>입니다.</li></ol>"
  },
  {
   "prompt": "<p>윤호와 다은이가 한 개의 주사위를 던져 나오는 눈의 수가 큰 사람이 이기는 놀이를 한다. 두 사람이 한 번씩 던질 때, 윤호가 지지 않을 가능성을 수로 나타내세요.</p>",
   "answer": "7/12",
   "solution": "<ol><li>두 사람이 한 번씩 던질 때 나오는 눈의 경우는 6 × 6 = 36(가지)입니다.</li><li>두 사람의 눈이 같은 경우는 6가지이고, 나머지 30가지는 윤호가 이기는 경우와 다은이가 이기는 경우가 반씩이므로 윤호가 이기는 경우는 30 ÷ 2 = 15(가지)입니다.</li><li>지지 않는 경우는 이기거나 비기는 경우이므로 15 + 6 = 21(가지)이고, 가능성은 <span class=\"math-fraction\" role=\"img\" aria-label=\"36분의 21\"><span>21</span><span>36</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 7\"><span>7</span><span>12</span></span>입니다.</li></ol>"
  }
 ]
},
 "5-2s-u6-e4-mission-4": {
 "key": "silryeok52U6E4Mission4",
 "resultContract": "single-value",
 "answerVisualRequired": false,
 "pool": [
  {
   "prompt": "<p>상미와 은영이가 어느 장소에서 만나기로 하였다. 상미와 은영이가 그 장소에 나갈 가능성이 각각 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>일 때, 두 사람이 약속 장소에서 만날 가능성을 수로 나타내세요.</p>",
   "answer": "1/3",
   "solution": "<ol><li>두 사람이 만나려면 두 사람이 모두 약속 장소에 나가야 합니다.</li><li>두 사람이 모두 나갈 가능성은 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span>입니다.</li></ol>"
  },
  {
   "prompt": "<p>지수와 하람이가 어느 장소에서 만나기로 하였다. 지수와 하람이가 그 장소에 나갈 가능성이 각각 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span>일 때, 두 사람이 약속 장소에서 만날 가능성을 수로 나타내세요.</p>",
   "answer": "3/5",
   "solution": "<ol><li>두 사람이 만나려면 두 사람이 모두 약속 장소에 나가야 합니다.</li><li>두 사람이 모두 나갈 가능성은 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>입니다.</li></ol>"
  },
  {
   "prompt": "<p>예서와 민준이가 어느 장소에서 만나기로 하였다. 예서와 민준이가 그 장소에 나갈 가능성이 각각 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span>일 때, 두 사람이 약속 장소에서 만날 가능성을 수로 나타내세요.</p>",
   "answer": "5/9",
   "solution": "<ol><li>두 사람이 만나려면 두 사람이 모두 약속 장소에 나가야 합니다.</li><li>두 사람이 모두 나갈 가능성은 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 5\"><span>5</span><span>9</span></span>입니다.</li></ol>"
  }
 ]
},
 "5-2s-u6-e4-mission-5": {
 "key": "silryeok52U6E4Mission5",
 "resultContract": "multi-part",
 "answerVisualRequired": false,
 "pool": [
  {
   "prompt": "<p>주머니 안에 바둑돌 20개가 들어 있다. 그 중에서 7개는 흰색 바둑돌이고 나머지는 검은색 바둑돌이다. 첫 번째로 수인이가 검은색 바둑돌 2개를 꺼냈고, 두 번째로 준현이가 검은색 바둑돌과 흰색 바둑돌을 각각 1개씩 꺼냈다. 세 번째로 은수가 바둑돌 1개를 꺼내려고 한다. 이때 흰색 바둑돌과 검은색 바둑돌을 꺼낼 가능성을 각각 수로 나타내세요. (단, 꺼낸 바둑돌은 다시 주머니에 넣지 않는다.)</p>",
   "answer": "흰색 3/8, 검은색 5/8",
   "solution": "<ol><li>처음에 흰색 바둑돌은 7개, 검은색 바둑돌은 20 − 7 = 13(개)입니다.</li><li>두 사람이 꺼낸 뒤 남은 흰색 바둑돌은 7 − 1 = 6(개), 검은색 바둑돌은 13 − 3 = 10(개)로 모두 16개입니다.</li><li>흰색 바둑돌을 꺼낼 가능성은 <span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 6\"><span>6</span><span>16</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span>, 검은색 바둑돌을 꺼낼 가능성은 <span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 10\"><span>10</span><span>16</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span>입니다.</li></ol>"
  },
  {
   "prompt": "<p>주머니 안에 바둑돌 25개가 들어 있다. 그 중에서 9개는 흰색 바둑돌이고 나머지는 검은색 바둑돌이다. 첫 번째로 수인이가 흰색 바둑돌 2개를 꺼냈고, 두 번째로 준현이가 검은색 바둑돌과 흰색 바둑돌을 각각 1개씩 꺼냈다. 세 번째로 은수가 바둑돌 1개를 꺼내려고 한다. 이때 흰색 바둑돌과 검은색 바둑돌을 꺼낼 가능성을 각각 수로 나타내세요. (단, 꺼낸 바둑돌은 다시 주머니에 넣지 않는다.)</p>",
   "answer": "흰색 2/7, 검은색 5/7",
   "solution": "<ol><li>처음에 흰색 바둑돌은 9개, 검은색 바둑돌은 25 − 9 = 16(개)입니다.</li><li>두 사람이 꺼낸 뒤 남은 흰색 바둑돌은 9 − 3 = 6(개), 검은색 바둑돌은 16 − 1 = 15(개)로 모두 21개입니다.</li><li>흰색 바둑돌을 꺼낼 가능성은 <span class=\"math-fraction\" role=\"img\" aria-label=\"21분의 6\"><span>6</span><span>21</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 2\"><span>2</span><span>7</span></span>, 검은색 바둑돌을 꺼낼 가능성은 <span class=\"math-fraction\" role=\"img\" aria-label=\"21분의 15\"><span>15</span><span>21</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 5\"><span>5</span><span>7</span></span>입니다.</li></ol>"
  },
  {
   "prompt": "<p>주머니 안에 바둑돌 18개가 들어 있다. 그 중에서 8개는 흰색 바둑돌이고 나머지는 검은색 바둑돌이다. 첫 번째로 수인이가 검은색 바둑돌 3개를 꺼냈고, 두 번째로 준현이가 검은색 바둑돌과 흰색 바둑돌을 각각 1개씩 꺼냈다. 세 번째로 은수가 바둑돌 1개를 꺼내려고 한다. 이때 흰색 바둑돌과 검은색 바둑돌을 꺼낼 가능성을 각각 수로 나타내세요. (단, 꺼낸 바둑돌은 다시 주머니에 넣지 않는다.)</p>",
   "answer": "흰색 7/13, 검은색 6/13",
   "solution": "<ol><li>처음에 흰색 바둑돌은 8개, 검은색 바둑돌은 18 − 8 = 10(개)입니다.</li><li>두 사람이 꺼낸 뒤 남은 흰색 바둑돌은 8 − 1 = 7(개), 검은색 바둑돌은 10 − 4 = 6(개)로 모두 13개입니다.</li><li>흰색 바둑돌을 꺼낼 가능성은 <span class=\"math-fraction\" role=\"img\" aria-label=\"13분의 7\"><span>7</span><span>13</span></span>, 검은색 바둑돌을 꺼낼 가능성은 <span class=\"math-fraction\" role=\"img\" aria-label=\"13분의 6\"><span>6</span><span>13</span></span>입니다.</li></ol>"
  }
 ]
},
 "5-2s-u6-e4-mission-6": {
 "key": "silryeok52U6E4Mission6",
 "resultContract": "single-value",
 "answerVisualRequired": false,
 "pool": [
  {
   "prompt": "<p>㉮, ㉯의 일이 일어날 가능성을 수로 표현했을 때 ㉮ × ㉯의 값을 구하세요.</p><div style=\"border:1px solid #222;border-radius:6px;padding:6px 10px;margin:6px 0\"><p>㉮ 1부터 6까지의 눈이 그려진 주사위를 한 번 굴릴 때 눈의 수가 4의 약수로 나올 가능성</p><p>㉯ 수 카드 <span style=\"display:inline-block;min-width:1.1em;padding:0 3px;border:1px solid #222;text-align:center;line-height:1.3\">3</span>, <span style=\"display:inline-block;min-width:1.1em;padding:0 3px;border:1px solid #222;text-align:center;line-height:1.3\">5</span>, <span style=\"display:inline-block;min-width:1.1em;padding:0 3px;border:1px solid #222;text-align:center;line-height:1.3\">9</span>를 한 번씩만 사용하여 세 자리 수를 만들 때 만든 수가 홀수일 가능성</p></div>",
   "answer": "1/2",
   "solution": "<ol><li>㉮: 주사위 눈 6가지 중 4의 약수는 1, 2, 4의 3가지이므로 ㉮ = <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 3\"><span>3</span><span>6</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span>입니다.</li><li>㉯: 수 카드 3, 5, 9가 모두 홀수이므로 일의 자리에 어떤 카드가 와도 홀수입니다. 만든 수는 항상 홀수이므로 ㉯ = 1입니다.</li><li>㉮ × ㉯ = <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span> × 1 = <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span>입니다.</li></ol>"
  },
  {
   "prompt": "<p>㉮, ㉯의 일이 일어날 가능성을 수로 표현했을 때 ㉮ × ㉯의 값을 구하세요.</p><div style=\"border:1px solid #222;border-radius:6px;padding:6px 10px;margin:6px 0\"><p>㉮ 1부터 6까지의 눈이 그려진 주사위를 한 번 굴릴 때 눈의 수가 6의 약수로 나올 가능성</p><p>㉯ 수 카드 <span style=\"display:inline-block;min-width:1.1em;padding:0 3px;border:1px solid #222;text-align:center;line-height:1.3\">2</span>, <span style=\"display:inline-block;min-width:1.1em;padding:0 3px;border:1px solid #222;text-align:center;line-height:1.3\">5</span>, <span style=\"display:inline-block;min-width:1.1em;padding:0 3px;border:1px solid #222;text-align:center;line-height:1.3\">7</span>을 한 번씩만 사용하여 세 자리 수를 만들 때 만든 수가 홀수일 가능성</p></div>",
   "answer": "4/9",
   "solution": "<ol><li>㉮: 주사위 눈 6가지 중 6의 약수는 1, 2, 3, 6의 4가지이므로 ㉮ = <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 4\"><span>4</span><span>6</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>입니다.</li><li>㉯: 만들 수 있는 세 자리 수는 3 × 2 × 1 = 6(개)이고, 홀수가 되려면 일의 자리가 5, 7 중 하나여야 하므로 2 × 2 = 4(개)입니다. ㉯ = <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 4\"><span>4</span><span>6</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>입니다.</li><li>㉮ × ㉯ = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 4\"><span>4</span><span>9</span></span>입니다.</li></ol>"
  },
  {
   "prompt": "<p>㉮, ㉯의 일이 일어날 가능성을 수로 표현했을 때 ㉮ × ㉯의 값을 구하세요.</p><div style=\"border:1px solid #222;border-radius:6px;padding:6px 10px;margin:6px 0\"><p>㉮ 1부터 6까지의 눈이 그려진 주사위를 한 번 굴릴 때 눈의 수가 3의 배수로 나올 가능성</p><p>㉯ 수 카드 <span style=\"display:inline-block;min-width:1.1em;padding:0 3px;border:1px solid #222;text-align:center;line-height:1.3\">1</span>, <span style=\"display:inline-block;min-width:1.1em;padding:0 3px;border:1px solid #222;text-align:center;line-height:1.3\">4</span>, <span style=\"display:inline-block;min-width:1.1em;padding:0 3px;border:1px solid #222;text-align:center;line-height:1.3\">6</span>을 한 번씩만 사용하여 세 자리 수를 만들 때 만든 수가 짝수일 가능성</p></div>",
   "answer": "2/9",
   "solution": "<ol><li>㉮: 주사위 눈 6가지 중 3의 배수는 3, 6의 2가지이므로 ㉮ = <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 2\"><span>2</span><span>6</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span>입니다.</li><li>㉯: 만들 수 있는 세 자리 수는 3 × 2 × 1 = 6(개)이고, 짝수가 되려면 일의 자리가 4, 6 중 하나여야 하므로 2 × 2 = 4(개)입니다. ㉯ = <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 4\"><span>4</span><span>6</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>입니다.</li><li>㉮ × ㉯ = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 2\"><span>2</span><span>9</span></span>입니다.</li></ol>"
  }
 ]
}
};
  root.HSE_SILRYEOK_POOLS = Object.assign(root.HSE_SILRYEOK_POOLS || {}, POOLS);
})(typeof window !== "undefined" ? window : globalThis);
