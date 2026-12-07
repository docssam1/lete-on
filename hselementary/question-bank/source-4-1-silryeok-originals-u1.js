// 2026-12-07: 4-1 실력 1단원 교재 원문. 심화 생성기를 빌려 쓰는 실력 유형의 「교재 문제」(어드바이저)에 쓴다.
// 문제은행의 난이도 생성은 그대로 두고, 원문 id(sourceItemId)별 { prompt, answer, solution, answerVisual? }만 담는다.
(function (root) {
  "use strict";
  Object.assign(root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {}, {
    "4-1s-u1-e1-exploration": {
      prompt: "<p>(1) 천이 10개인 수를 용, 용이 10개인 수를 석, 석이 10개인 수를 장, 장이 10개인 수를 헌이라고 한다면 32765894는 어떻게 읽어야 하겠는가?</p><p>(2) 위와 같이 수를 읽는 방법의 장단점을 이야기해 보자.</p><p>(3) 큰 수 1234567890123456를 어떻게 읽는지 알아보자. 또, 영어로는 어떻게 읽는지도 알아보고 우리말과 비교하여 보자.</p><p>(4) 내가 알고 있는 큰 수를 이야기해 보자.</p>",
      answer: "(1) 삼헌 이장 칠석 육용 오천팔백구십사 (2) 예) 장점: 자리마다 이름이 있어 자리를 알아보기 쉽다. 단점: 수가 커질수록 새 이름을 계속 외워야 한다. (3) 천이백삼십사조 오천육백칠십팔억 구천십이만 삼천사백오십육 / one quadrillion two hundred thirty-four trillion five hundred sixty-seven billion eight hundred ninety million one hundred twenty-three thousand four hundred fifty-six (4) 예) 1억, 1조, 1경 (자유롭게 답합니다.)",
      solution: "<p>(1) 천 10개는 용, 용 10개는 석, 석 10개는 장, 장 10개는 헌입니다. 32765894는 헌이 3, 장이 2, 석이 7, 용이 6, 나머지가 5894이므로 삼헌 이장 칠석 육용 오천팔백구십사입니다.<br>(2) 자리마다 이름이 달라 알아보기 쉽지만, 수가 커질 때마다 새 이름이 필요합니다.<br>(3) 우리말은 네 자리씩 끊어 1234조 5678억 9012만 3456으로 읽습니다.<br>영어는 세 자리씩 끊어 1,234,567,890,123,456으로 읽습니다. 단위는 quadrillion, trillion, billion, million, thousand입니다.<br>우리말은 네 자리마다, 영어는 세 자리마다 새 단위가 나옵니다.<br>(4) 알고 있는 큰 수를 자유롭게 이야기합니다.</p>"
    },
    "4-1s-u1-e1-example-1-1": {
      prompt: "<p>다음 각 물음에 답하여라.</p><p>(1) 다음 수를 읽어 보아라.</p><div style=\"margin:6px 0 0;padding-left:1.5em;line-height:1.8\"><div>590788015487</div></div><p>(2) 다음을 수로 나타내어라.</p><div style=\"margin:6px 0 0;padding-left:1.5em;line-height:1.8\"><div>팔천삼십조 사만 육백칠</div></div>",
      answer: "(1) 오천구백칠억 팔천팔백일만 오천사백팔십칠 (2) 8030000000040607",
      solution: "<p>(1) 뒤에서부터 네 자리씩 끊으면 5907억 8801만 5487입니다.<br>따라서 오천구백칠억 팔천팔백일만 오천사백팔십칠이라고 읽습니다.<br>(2) 조 자리부터 네 자리씩 쓰면 조는 8030, 억은 0000, 만은 0004, 일은 0607입니다.<br>따라서 8030000000040607입니다.</p>"
    },
    "4-1s-u1-e1-example-1-4": {
      prompt: "<p>다음 □ 안에 알맞은 수를 구하여라.</p><div style=\"display:table;margin:10px auto 0;padding:8px 18px;border:1px solid #333;border-radius:10px;line-height:1.8;text-align:left\"><div>6498200은 1000000이 2개, 100000이 <span role=\"img\" aria-label=\"빈칸\" style=\"display:inline-block;width:3.6em;height:1.15em;border:1px solid #222;vertical-align:middle;margin:0 2px\"></span>개, 10000이 18개, 1000이 17개, 100이 12개인 수이다.</div></div>",
      answer: "43",
      solution: "<p>1000000이 2개: 2000000, 10000이 18개: 180000<br>1000이 17개: 17000, 100이 12개: 1200<br>2000000+180000+17000+1200=2198200<br>6498200-2198200=4300000<br>4300000은 100000이 43개이므로 □ 안의 수는 43입니다.</p>"
    },
    "4-1s-u1-e1-mission-3": {
      prompt: "<p>다음에서 ㉠이 나타내는 값은 ㉡이 나타내는 값의 몇 배인가?</p><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 282 60\" width=\"282\" height=\"60\" role=\"img\" aria-label=\"76885231000000. 왼쪽에서 둘째 숫자 6에 밑줄 ㉠, 일곱째 숫자 3에 밑줄 ㉡\" style=\"display:block;margin:12px auto 0;max-width:100%;height:auto\"><text x=\"30\" y=\"22\" font-size=\"24\" fill=\"#111\" stroke=\"none\" text-anchor=\"middle\">7</text><text x=\"47\" y=\"22\" font-size=\"24\" fill=\"#111\" stroke=\"none\" text-anchor=\"middle\">6</text><text x=\"64\" y=\"22\" font-size=\"24\" fill=\"#111\" stroke=\"none\" text-anchor=\"middle\">8</text><text x=\"81\" y=\"22\" font-size=\"24\" fill=\"#111\" stroke=\"none\" text-anchor=\"middle\">8</text><text x=\"98\" y=\"22\" font-size=\"24\" fill=\"#111\" stroke=\"none\" text-anchor=\"middle\">5</text><text x=\"115\" y=\"22\" font-size=\"24\" fill=\"#111\" stroke=\"none\" text-anchor=\"middle\">2</text><text x=\"132\" y=\"22\" font-size=\"24\" fill=\"#111\" stroke=\"none\" text-anchor=\"middle\">3</text><text x=\"149\" y=\"22\" font-size=\"24\" fill=\"#111\" stroke=\"none\" text-anchor=\"middle\">1</text><text x=\"166\" y=\"22\" font-size=\"24\" fill=\"#111\" stroke=\"none\" text-anchor=\"middle\">0</text><text x=\"183\" y=\"22\" font-size=\"24\" fill=\"#111\" stroke=\"none\" text-anchor=\"middle\">0</text><text x=\"200\" y=\"22\" font-size=\"24\" fill=\"#111\" stroke=\"none\" text-anchor=\"middle\">0</text><text x=\"217\" y=\"22\" font-size=\"24\" fill=\"#111\" stroke=\"none\" text-anchor=\"middle\">0</text><text x=\"234\" y=\"22\" font-size=\"24\" fill=\"#111\" stroke=\"none\" text-anchor=\"middle\">0</text><text x=\"251\" y=\"22\" font-size=\"24\" fill=\"#111\" stroke=\"none\" text-anchor=\"middle\">0</text><line x1=\"40\" y1=\"29\" x2=\"54\" y2=\"29\" stroke=\"#222\" stroke-width=\"1.6\"/><text x=\"47\" y=\"52\" font-size=\"20\" fill=\"#111\" stroke=\"none\" text-anchor=\"middle\">㉠</text><line x1=\"125\" y1=\"29\" x2=\"139\" y2=\"29\" stroke=\"#222\" stroke-width=\"1.6\"/><text x=\"132\" y=\"52\" font-size=\"20\" fill=\"#111\" stroke=\"none\" text-anchor=\"middle\">㉡</text></svg>",
      answer: "200000배(20만 배)",
      solution: "<p>76885231000000은 76조 8852억 3100만입니다.<br>㉠의 6은 조의 자리이므로 6000000000000(6조)을 나타냅니다.<br>㉡의 3은 천만의 자리이므로 30000000(3000만)을 나타냅니다.<br>6000000000000÷30000000=200000이므로 200000배입니다.</p>"
    },
    "4-1s-u1-e1-mission-5": {
      prompt: "<p>다음 □ 안에 알맞은 수를 구하여라.</p><div style=\"display:table;margin:10px auto 0;padding:8px 18px;border:1px solid #333;border-radius:10px;line-height:1.8;text-align:left\"><div>90497000은 10000000이 3개, 1000000이 58개, 10000이 <span role=\"img\" aria-label=\"빈칸\" style=\"display:inline-block;width:3.6em;height:1.15em;border:1px solid #222;vertical-align:middle;margin:0 2px\"></span>개, 1000이 117개인 수이다.</div></div>",
      answer: "238",
      solution: "<p>10000000이 3개: 30000000, 1000000이 58개: 58000000, 1000이 117개: 117000<br>30000000+58000000+117000=88117000<br>90497000-88117000=2380000<br>2380000은 10000이 238개이므로 □ 안의 수는 238입니다.</p>"
    },
    "4-1s-u1-e1-mission-6": {
      prompt: "<p>다음 4개의 수를 모두 쓰려면 9는 몇 번 써야 하는가?</p><div style=\"display:table;margin:10px auto 0;padding:8px 18px;border:1px solid #333;border-radius:10px;line-height:1.8;text-align:left\"><div>㉠ 1만보다 1작은 수</div><div>㉡ 10만보다 11 작은 수</div><div>㉢ 100만보다 111 작은 수</div><div>㉣ 1000만보다 1111 작은 수</div></div>",
      answer: "16번",
      solution: "<p>㉠ 10000-1=9999 → 9가 4번<br>㉡ 100000-11=99989 → 9가 4번<br>㉢ 1000000-111=999889 → 9가 4번<br>㉣ 10000000-1111=9998889 → 9가 4번<br>4+4+4+4=16(번)</p>"
    },
    "4-1s-u1-e2-exploration": {
      prompt: "<p>다음 □ 안에 들어갈 수 있는 숫자는 모두 몇 쌍인가?</p><div style=\"margin:10px 0 0;text-align:center;line-height:1.8\">8272847065 &lt; 82□284□061</div>",
      answer: "22쌍",
      solution: "<p>두 수는 모두 10자리이고 앞의 82는 같습니다. 앞의 □는 7 이상이어야 합니다.<br>앞의 □가 8 또는 9이면 뒤의 □에는 0~9가 모두 들어갑니다. → 2×10=20(쌍)<br>앞의 □가 7이면 뒤의 284까지 같으므로 □061이 7065보다 커야 합니다.<br>이때 뒤의 □는 8, 9입니다. (7061은 7065보다 작습니다.) → 2쌍<br>20+2=22(쌍)</p>"
    },
    "4-1s-u1-e2-example-2-1": {
      prompt: "<p>0부터 9까지 숫자 중에서 □ 안에 공통으로 들어갈 수 있는 수들의 합을 구하여라.</p><div style=\"display:table;margin:10px auto 0;padding:8px 18px;border:1px solid #333;border-radius:10px;line-height:1.8;text-align:left\"><div>• 83493250 &lt; 8□945164</div><div>• 1720645283 &gt; 1720□64195</div></div>",
      answer: "12",
      solution: "<p>첫째 식: 8□945164가 83493250보다 크려면 □는 3, 4, 5, 6, 7, 8, 9입니다.<br>둘째 식: 1720□64195가 1720645283보다 작으려면 □는 0, 1, 2, 3, 4, 5입니다.<br>공통인 수는 3, 4, 5입니다.<br>3+4+5=12</p>"
    },
    "4-1s-u1-e2-example-2-2": {
      prompt: "<p>큰 수부터 차례대로 기호를 써라.</p><div style=\"margin:6px 0 0;padding-left:1.5em;line-height:1.8\"><div>㉠ 백이십오억 삼천십만 구천팔백오십</div><div>㉡ 124000을 10000배한 수</div><div>㉢ 127□□325670</div><div>㉣ 1000000000 + 35000000 + 920000 + 5000</div></div>",
      answer: "㉢, ㉠, ㉡, ㉣",
      solution: "<p>㉠ 12530109850 (11자리)<br>㉡ 124000×10000=1240000000 (10자리)<br>㉢ 127□□325670 (11자리, 127억대)<br>㉣ 1035925000 (10자리)<br>11자리인 수끼리는 127억대인 ㉢이 125억대인 ㉠보다 큽니다.<br>따라서 ㉢, ㉠, ㉡, ㉣입니다.</p>"
    },
    "4-1s-u1-e2-example-2-4": {
      prompt: "<p>광수와 친구들은 각자 0부터 9까지 숫자 중에서 7개를 골라 한 번씩만 사용하여 다음과 같은 7자리의 가장 큰 자연수를 각각 만들었다. 만든 수가 큰 수부터 만든 사람의 이름을 나열하여라.</p><div style=\"display:table;margin:10px auto 0;padding:8px 20px;border:1px solid #333;border-radius:0px\"><div style=\"display:grid;grid-template-columns:auto auto;column-gap:44px;row-gap:4px;line-height:1.7;text-align:left\"><span style=\"white-space:nowrap\">· 광수 : 4□5□68□</span><span style=\"white-space:nowrap\">· 수민 : 46□□0□3</span><span style=\"white-space:nowrap\">· 민우 : 4□39□26</span><span style=\"white-space:nowrap\">· 우경 : 4□□6318</span></div></div>",
      answer: "우경, 광수, 민우, 수민",
      solution: "<p>아직 쓰지 않은 숫자 중 큰 것부터 앞의 □에 넣습니다.<br>광수: 4957683, 수민: 4698073<br>민우: 4839726, 우경: 4976318<br>큰 수부터 쓰면 우경, 광수, 민우, 수민입니다.</p>"
    },
    "4-1s-u1-e2-mission-1": {
      prompt: "<p>□와 ○ 안에 알맞게 숫자를 써넣는 방법은 모두 몇 가지인가?</p><div style=\"margin:10px 0 0;text-align:center;line-height:1.8\">78845463 &gt; 78□69325 &gt; 78658454 &gt; 78658○52</div>",
      answer: "10가지",
      solution: "<p>78845463 &gt; 78□69325에서 □는 7 이하입니다.<br>78□69325 &gt; 78658454에서 □는 6 이상입니다. → □는 6, 7 (2가지)<br>78658454 &gt; 78658○52에서 ○는 0, 1, 2, 3, 4 (5가지)<br>2×5=10(가지)</p>"
    },
    "4-1s-u1-e2-mission-2": {
      prompt: "<p>0부터 9까지 숫자 중에서 ㉠, ㉡에 공통으로 들어갈 수 있는 수를 구하여라.</p><div style=\"display:table;margin:10px auto 0;padding:8px 18px;border:1px solid #333;border-radius:10px;line-height:1.8;text-align:center\"><div>64593236 &lt; 6㉠498301</div><div>1005667943 &gt; 1005㉡75642</div></div>",
      answer: "5",
      solution: "<p>64593236 &lt; 6㉠498301에서 ㉠은 5, 6, 7, 8, 9입니다.<br>1005667943 &gt; 1005㉡75642에서 ㉡은 0, 1, 2, 3, 4, 5입니다.<br>공통으로 들어갈 수 있는 수는 5입니다.</p>"
    },
    "4-1s-u1-e2-mission-4": {
      prompt: "<p>수의 크기를 비교하여 작은 수부터 차례대로 기호를 써라.</p><div style=\"display:table;margin:10px auto 0;padding:8px 18px;border:1px solid #333;border-radius:10px;line-height:1.8;text-align:left\"><div>㉠ 4576387</div><div>㉡ 44624004보다 100만 큰 수</div><div>㉢ 사천오백팔십이만 구십삼</div><div>㉣ 만이 4592개, 1이 9325개인 수</div></div>",
      answer: "㉠, ㉡, ㉢, ㉣",
      solution: "<p>㉠ 4576387 (7자리)<br>㉡ 44624004+1000000=45624004<br>㉢ 45820093<br>㉣ 45929325<br>작은 수부터 쓰면 ㉠, ㉡, ㉢, ㉣입니다.</p>"
    },
    "4-1s-u1-e2-mission-5": {
      prompt: "<p>현아와 친구들은 각자 1부터 8까지 숫자를 모두 한 번씩만 사용하여 다음과 같은 8자리의 가장 큰 수를 각각 만들었다. 만든 수가 큰 수부터 만든 사람의 이름을 나열하여라.</p><div style=\"display:table;margin:10px auto 0;padding:8px 20px;border:1px solid #333;border-radius:10px\"><div style=\"display:grid;grid-template-columns:auto auto;column-gap:44px;row-gap:4px;line-height:1.7;text-align:left\"><span style=\"white-space:nowrap\">· 현아 : 68□5□721</span><span style=\"white-space:nowrap\">· 지우 : 634□521□</span><span style=\"white-space:nowrap\">· 수민 : 6□52□431</span><span style=\"white-space:nowrap\">· 경태 : 6□28□341</span></div></div>",
      answer: "수민, 현아, 경태, 지우",
      solution: "<p>아직 쓰지 않은 숫자 중 큰 것부터 앞의 □에 넣습니다.<br>현아: 68453721, 지우: 63485217<br>수민: 68527431, 경태: 67285341<br>큰 수부터 쓰면 수민, 현아, 경태, 지우입니다.</p>"
    },
    "4-1s-u1-e2-mission-6": {
      prompt: "<p>태양계에는 태양 주위를 돌고 있는 8개의 행성이 있다. 다음은 태양과 행성 사이의 거리를 나타낸 표이다. 태양에서 가까운 순서대로 행성의 기호를 차례로 나열하여라.</p><table style=\"width:auto;margin:12px auto 0;border-collapse:collapse;line-height:1.5\"><thead><tr><th style=\"padding:4px 8px;text-align:center;background:#fff;color:#111;border-style:solid;border-color:#333;border-width:1.6px 0 1px 0;font-weight:700;\">행성</th><th style=\"padding:4px 8px;text-align:center;background:#fff;color:#111;border-style:solid;border-color:#333;border-width:1.6px 0 1px 1px;font-weight:700;\">태양과의 거리(km)</th><th style=\"padding:4px 8px;text-align:center;background:#fff;color:#111;border-style:solid;border-color:#333;border-width:1.6px 0 1px 3px;border-left-style:double;font-weight:700;\">행성</th><th style=\"padding:4px 8px;text-align:center;background:#fff;color:#111;border-style:solid;border-color:#333;border-width:1.6px 0 1px 1px;font-weight:700;\">태양과의 거리(km)</th></tr></thead><tbody><tr><td style=\"padding:4px 8px;text-align:center;background:#fff;color:#111;border-style:solid;border-color:#333;border-width:0 0 1px 0;\">(가)</td><td style=\"padding:4px 8px;text-align:center;background:#fff;color:#111;border-style:solid;border-color:#333;border-width:0 0 1px 1px;\">1억 4960만</td><td style=\"padding:4px 8px;text-align:center;background:#fff;color:#111;border-style:solid;border-color:#333;border-width:0 0 1px 3px;border-left-style:double;\">(나)</td><td style=\"padding:4px 8px;text-align:center;background:#fff;color:#111;border-style:solid;border-color:#333;border-width:0 0 1px 1px;\">5791만</td></tr><tr><td style=\"padding:4px 8px;text-align:center;background:#fff;color:#111;border-style:solid;border-color:#333;border-width:0 0 1px 0;\">(다)</td><td style=\"padding:4px 8px;text-align:center;background:#fff;color:#111;border-style:solid;border-color:#333;border-width:0 0 1px 1px;\">778340000</td><td style=\"padding:4px 8px;text-align:center;background:#fff;color:#111;border-style:solid;border-color:#333;border-width:0 0 1px 3px;border-left-style:double;\">(라)</td><td style=\"padding:4px 8px;text-align:center;background:#fff;color:#111;border-style:solid;border-color:#333;border-width:0 0 1px 1px;\">1426670000</td></tr><tr><td style=\"padding:4px 8px;text-align:center;background:#fff;color:#111;border-style:solid;border-color:#333;border-width:0 0 1px 0;\">(마)</td><td style=\"padding:4px 8px;text-align:center;background:#fff;color:#111;border-style:solid;border-color:#333;border-width:0 0 1px 1px;\">44억 9840만</td><td style=\"padding:4px 8px;text-align:center;background:#fff;color:#111;border-style:solid;border-color:#333;border-width:0 0 1px 3px;border-left-style:double;\">(바)</td><td style=\"padding:4px 8px;text-align:center;background:#fff;color:#111;border-style:solid;border-color:#333;border-width:0 0 1px 1px;\">2870660000</td></tr><tr><td style=\"padding:4px 8px;text-align:center;background:#fff;color:#111;border-style:solid;border-color:#333;border-width:0 0 1px 0;\">(사)</td><td style=\"padding:4px 8px;text-align:center;background:#fff;color:#111;border-style:solid;border-color:#333;border-width:0 0 1px 1px;\">227940000</td><td style=\"padding:4px 8px;text-align:center;background:#fff;color:#111;border-style:solid;border-color:#333;border-width:0 0 1px 3px;border-left-style:double;\">(아)</td><td style=\"padding:4px 8px;text-align:center;background:#fff;color:#111;border-style:solid;border-color:#333;border-width:0 0 1px 1px;\">1억 821만</td></tr></tbody></table>",
      answer: "(나), (아), (가), (사), (다), (라), (바), (마)",
      solution: "<p>모두 숫자로 나타냅니다. (가) 149600000, (나) 57910000, (아) 108210000, (마) 4498400000<br>(다) 778340000, (라) 1426670000, (바) 2870660000, (사) 227940000<br>거리가 작을수록 태양에서 가깝습니다.<br>(나), (아), (가), (사), (다), (라), (바), (마)</p>"
    },
    "4-1s-u1-e3-exploration": {
      prompt: "<p>다음과 같이 뛰어 세기를 하였을 때 1000번째에 오는 수를 구하여라.</p><div style=\"margin:10px 0 0;text-align:center;line-height:1.8\">27539, 41539, 55539, 69539, …</div>",
      answer: "14013539",
      solution: "<p>41539-27539=14000이므로 14000씩 뛰어 센 것입니다.<br>1000번째 수는 첫째 수에서 999번 뛰어 센 수입니다.<br>14000×999=13986000<br>27539+13986000=14013539</p>"
    },
    "4-1s-u1-e3-example-3-1": {
      prompt: "<p>780억부터 830억까지 몇씩 뛰어 세었더니 그사이의 수가 모두 4개라고 한다. 몇씩 뛰어서 세었는가?</p>",
      answer: "10억씩",
      solution: "<p>780억과 830억 사이에 수가 4개이면 5번 뛰어 센 것입니다.<br>830억-780억=50억<br>50억÷5=10억이므로 10억씩 뛰어 세었습니다.</p>"
    },
    "4-1s-u1-e3-example-3-2": {
      prompt: "<p>수직선에서 (가)와 (나)에 알맞은 수를 각각 구하여라.</p><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 72\" width=\"560\" height=\"72\" role=\"img\" aria-label=\"수직선. 눈금 간격이 같고 125억에서 두 칸 뒤가 (가), 다섯 칸 뒤가 304억, 여덟 칸 뒤가 (나)\" style=\"display:block;margin:12px auto 0;max-width:100%;height:auto\"><line x1=\"20\" y1=\"14\" x2=\"552\" y2=\"14\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"62\" y1=\"10\" x2=\"62\" y2=\"18\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"112\" y1=\"10\" x2=\"112\" y2=\"18\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"162\" y1=\"10\" x2=\"162\" y2=\"18\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"212\" y1=\"10\" x2=\"212\" y2=\"18\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"262\" y1=\"10\" x2=\"262\" y2=\"18\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"312\" y1=\"10\" x2=\"312\" y2=\"18\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"362\" y1=\"10\" x2=\"362\" y2=\"18\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"412\" y1=\"10\" x2=\"412\" y2=\"18\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"462\" y1=\"10\" x2=\"462\" y2=\"18\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"512\" y1=\"10\" x2=\"512\" y2=\"18\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"62\" y1=\"26\" x2=\"62\" y2=\"44\" stroke=\"#222\" stroke-width=\"1.1\"/><path d=\"M62 21 L59 28 L65 28 Z\" fill=\"#222\" stroke=\"none\"/><text x=\"62\" y=\"62\" font-size=\"17\" fill=\"#111\" stroke=\"none\" text-anchor=\"middle\">125억</text><line x1=\"162\" y1=\"26\" x2=\"162\" y2=\"44\" stroke=\"#222\" stroke-width=\"1.1\"/><path d=\"M162 21 L159 28 L165 28 Z\" fill=\"#222\" stroke=\"none\"/><text x=\"162\" y=\"62\" font-size=\"17\" fill=\"#111\" stroke=\"none\" text-anchor=\"middle\">(가)</text><line x1=\"312\" y1=\"26\" x2=\"312\" y2=\"44\" stroke=\"#222\" stroke-width=\"1.1\"/><path d=\"M312 21 L309 28 L315 28 Z\" fill=\"#222\" stroke=\"none\"/><text x=\"312\" y=\"62\" font-size=\"17\" fill=\"#111\" stroke=\"none\" text-anchor=\"middle\">304억</text><line x1=\"462\" y1=\"26\" x2=\"462\" y2=\"44\" stroke=\"#222\" stroke-width=\"1.1\"/><path d=\"M462 21 L459 28 L465 28 Z\" fill=\"#222\" stroke=\"none\"/><text x=\"462\" y=\"62\" font-size=\"17\" fill=\"#111\" stroke=\"none\" text-anchor=\"middle\">(나)</text></svg>",
      answer: "(가) 196억 6000만, (나) 411억 4000만",
      solution: "<p>125억에서 304억까지는 5칸입니다.<br>(304억-125억)÷5=179억÷5=35억 8000만 → 한 칸의 크기<br>(가)는 125억에서 2칸: 125억+71억 6000만=196억 6000만<br>(나)는 304억에서 3칸: 304억+107억 4000만=411억 4000만</p>"
    },
    "4-1s-u1-e3-mission-1": {
      prompt: "<p>수직선에서 ㉠이 나타내는 수를 구하여라.</p><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 580 70\" width=\"580\" height=\"70\" role=\"img\" aria-label=\"수직선. 410조 3700억에서 열 칸 뒤가 410조 3800억, 그보다 일곱 칸 뒤가 ㉠\" style=\"display:block;margin:12px auto 0;max-width:100%;height:auto\"><line x1=\"8\" y1=\"16\" x2=\"580\" y2=\"16\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"24\" y1=\"11.5\" x2=\"24\" y2=\"20.5\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"46\" y1=\"11.5\" x2=\"46\" y2=\"20.5\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"68\" y1=\"8\" x2=\"68\" y2=\"24\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"90\" y1=\"11.5\" x2=\"90\" y2=\"20.5\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"112\" y1=\"11.5\" x2=\"112\" y2=\"20.5\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"134\" y1=\"11.5\" x2=\"134\" y2=\"20.5\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"156\" y1=\"11.5\" x2=\"156\" y2=\"20.5\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"178\" y1=\"8\" x2=\"178\" y2=\"24\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"200\" y1=\"11.5\" x2=\"200\" y2=\"20.5\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"222\" y1=\"11.5\" x2=\"222\" y2=\"20.5\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"244\" y1=\"11.5\" x2=\"244\" y2=\"20.5\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"266\" y1=\"11.5\" x2=\"266\" y2=\"20.5\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"288\" y1=\"8\" x2=\"288\" y2=\"24\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"310\" y1=\"11.5\" x2=\"310\" y2=\"20.5\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"332\" y1=\"11.5\" x2=\"332\" y2=\"20.5\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"354\" y1=\"11.5\" x2=\"354\" y2=\"20.5\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"376\" y1=\"11.5\" x2=\"376\" y2=\"20.5\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"398\" y1=\"8\" x2=\"398\" y2=\"24\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"420\" y1=\"11.5\" x2=\"420\" y2=\"20.5\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"442\" y1=\"11.5\" x2=\"442\" y2=\"20.5\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"464\" y1=\"11.5\" x2=\"464\" y2=\"20.5\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"486\" y1=\"11.5\" x2=\"486\" y2=\"20.5\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"508\" y1=\"8\" x2=\"508\" y2=\"24\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"530\" y1=\"11.5\" x2=\"530\" y2=\"20.5\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"552\" y1=\"11.5\" x2=\"552\" y2=\"20.5\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"68\" y1=\"31\" x2=\"68\" y2=\"44\" stroke=\"#222\" stroke-width=\"1.1\"/><path d=\"M68 26 L65 33 L71 33 Z\" fill=\"#222\" stroke=\"none\"/><text x=\"68\" y=\"62\" font-size=\"15\" fill=\"#111\" stroke=\"none\" text-anchor=\"middle\">410조 3700억</text><line x1=\"288\" y1=\"31\" x2=\"288\" y2=\"44\" stroke=\"#222\" stroke-width=\"1.1\"/><path d=\"M288 26 L285 33 L291 33 Z\" fill=\"#222\" stroke=\"none\"/><text x=\"288\" y=\"62\" font-size=\"15\" fill=\"#111\" stroke=\"none\" text-anchor=\"middle\">410조 3800억</text><line x1=\"442\" y1=\"31\" x2=\"442\" y2=\"44\" stroke=\"#222\" stroke-width=\"1.1\"/><path d=\"M442 26 L439 33 L445 33 Z\" fill=\"#222\" stroke=\"none\"/><text x=\"442\" y=\"62\" font-size=\"15\" fill=\"#111\" stroke=\"none\" text-anchor=\"middle\">㉠</text></svg>",
      answer: "410조 3870억",
      solution: "<p>410조 3700억에서 410조 3800억까지는 10칸입니다.<br>100억÷10=10억 → 한 칸은 10억<br>㉠은 410조 3800억에서 7칸 더 간 곳입니다.<br>410조 3800억+70억=410조 3870억</p>"
    },
    "4-1s-u1-e3-mission-4": {
      prompt: "<p>2조 6430억에서 2번 뛰어 세었더니 2조 8830억이 되었다. 같은 규칙으로 5조 7545억에서 5번 뛰어 센 수는 얼마인가?</p>",
      answer: "6조 3545억",
      solution: "<p>2조 8830억-2조 6430억=2400억<br>2400억÷2=1200억이므로 1200억씩 뛰어 센 것입니다.<br>1200억씩 5번이면 6000억입니다.<br>5조 7545억+6000억=6조 3545억</p>"
    },
    "4-1s-u1-e4-exploration": {
      prompt: "<p>10원짜리 동전 100개를 쌓은 높이는 15cm이다. 1000억 원을 10원짜리 동전으로 쌓는다면 높이는 몇 km가 되겠는가?</p>",
      answer: "15000km",
      solution: "<p>1000억÷10=100억이므로 10원짜리 동전은 100억 개입니다.<br>100개씩 묶으면 100억÷100=1억(묶음)입니다.<br>1억×15cm=15억 cm<br>100cm=1m, 1000m=1km이므로 15억 cm=1500만 m=15000km</p>"
    },
    "4-1s-u1-e4-example-4-1": {
      prompt: "<p>은행에서 325000000원을 1000만 원짜리 수표와 100만 원짜리 수표로 찾으려고 한다. 수표의 수가 가장 많을 때는 가장 적을 때보다 몇 장 더 많은가?</p>",
      answer: "288장",
      solution: "<p>수표가 가장 많을 때: 100만 원짜리로만 찾으면 325장<br>수표가 가장 적을 때: 1000만 원짜리 32장과 100만 원짜리 5장 → 37장<br>325-37=288(장)</p>"
    },
    "4-1s-u1-e4-example-4-4": {
      prompt: "<p>불우이웃돕기 성금 모금액이 다음 표와 같았다. 100원짜리 동전의 개수는 500원짜리 동전 개수의 3배일 때, 모아진 500원짜리 동전의 개수는 모두 몇 개인가?</p><table style=\"width:auto;margin:12px auto 0;border-collapse:collapse;line-height:1.5\"><tbody><tr><td style=\"padding:4px 26px;text-align:center;color:#111;border-style:solid;border-color:#333;border-width:1.4px 0 1px 0;background:#fff\">10000원짜리 지폐</td><td style=\"padding:4px 26px;text-align:center;color:#111;border-style:solid;border-color:#333;border-width:1.4px 0 1px 1px;background:#fff\">167장</td></tr><tr><td style=\"padding:4px 26px;text-align:center;color:#111;border-style:solid;border-color:#333;border-width:0 0 1px 0;background:#fff\">1000원짜리 지폐</td><td style=\"padding:4px 26px;text-align:center;color:#111;border-style:solid;border-color:#333;border-width:0 0 1px 1px;background:#fff\">5842장</td></tr><tr><td style=\"padding:4px 26px;text-align:center;color:#111;border-style:solid;border-color:#333;border-width:0 0 1px 0;background:#fff\">500원짜리 동전</td><td style=\"padding:4px 26px;text-align:center;color:#111;border-style:solid;border-color:#333;border-width:0 0 1px 1px;background:#fff\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 48 18\" width=\"48\" height=\"18\" role=\"img\" aria-label=\"가려진 수\" style=\"display:inline-block;vertical-align:middle;margin:0 4px 0 0\"><path d=\"M3 9 C2 4 9 3 14 4 C19 1 27 2 31 4 C38 2 46 5 45 9 C47 13 40 16 34 14 C28 17 20 16 15 14 C9 16 2 14 3 9 Z\" fill=\"#8c8c8c\" stroke=\"none\"/></svg>개</td></tr><tr><td style=\"padding:4px 26px;text-align:center;color:#111;border-style:solid;border-color:#333;border-width:0 0 1px 0;background:#fff\">100원짜리 동전</td><td style=\"padding:4px 26px;text-align:center;color:#111;border-style:solid;border-color:#333;border-width:0 0 1px 1px;background:#fff\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 48 18\" width=\"48\" height=\"18\" role=\"img\" aria-label=\"가려진 수\" style=\"display:inline-block;vertical-align:middle;margin:0 4px 0 0\"><path d=\"M3 9 C2 4 9 3 14 4 C19 1 27 2 31 4 C38 2 46 5 45 9 C47 13 40 16 34 14 C28 17 20 16 15 14 C9 16 2 14 3 9 Z\" fill=\"#8c8c8c\" stroke=\"none\"/></svg>개</td></tr><tr><td style=\"padding:4px 26px;text-align:center;color:#111;border-style:solid;border-color:#333;border-width:0 0 1px 0;background:#fff\">50원짜리 동전</td><td style=\"padding:4px 26px;text-align:center;color:#111;border-style:solid;border-color:#333;border-width:0 0 1px 1px;background:#fff\">23454개</td></tr><tr><td style=\"padding:4px 26px;text-align:center;color:#111;border-style:solid;border-color:#333;border-width:0 0 1px 0;background:#e6e6e6\">성금의 합계 금액</td><td style=\"padding:4px 26px;text-align:center;color:#111;border-style:solid;border-color:#333;border-width:0 0 1px 1px;background:#fff\">10732700원</td></tr></tbody></table>",
      answer: "2560개",
      solution: "<p>지폐: 10000×167=1670000, 1000×5842=5842000<br>50원짜리: 50×23454=1172700<br>10732700-(1670000+5842000+1172700)=2048000<br>500원짜리 1개와 100원짜리 3개를 한 묶음으로 보면 500+300=800(원)<br>2048000÷800=2560이므로 500원짜리 동전은 2560개입니다.</p>"
    },
    "4-1s-u1-e4-mission-2": {
      prompt: "<p>5000만 명이 각각 한 달에 1000원씩 저금하였을 때 저금한 돈이 모두 8조 원이 되려면 몇 년 몇 개월이 걸리겠는가?</p>",
      answer: "13년 4개월",
      solution: "<p>한 달에 모이는 돈: 5000만×1000=500억(원)<br>8조 원은 80000억 원이므로 80000억÷500억=160(개월)<br>160개월=13년 4개월</p>"
    },
    "4-1s-u1-e4-mission-3": {
      prompt: "<p>어느 자동차 회사는 뛰어난 기술력으로 2014년에 2억 9000만 달러였던 수출액이 매년 일정하게 증가하여 2018년에 3억 7000만 달러가 되었다. 이 회사의 수출액이 앞으로도 해마다 같은 금액씩 증가한다면 수출액이 처음으로 6억 달러를 넘는 해는 몇 년인가?</p>",
      answer: "2030년",
      solution: "<p>4년 동안 늘어난 금액: 3억 7000만-2억 9000만=8000만(달러)<br>해마다 8000만÷4=2000만(달러)씩 늘어납니다.<br>2029년: 3억 7000만+2000만×11=5억 9000만(달러)<br>2030년: 3억 7000만+2000만×12=6억 1000만(달러)<br>처음으로 6억 달러를 넘는 해는 2030년입니다.</p>"
    },
    "4-1s-u1-e4-mission-5": {
      prompt: "<p>1000원짜리 지폐 1000장의 두께는 11cm이다. 1000원짜리 지폐만으로 10억원을 쌓는다면 두께는 몇 m가 되겠는가?</p>",
      answer: "110m",
      solution: "<p>10억÷1000=100만이므로 지폐는 100만 장입니다.<br>1000장씩 묶으면 100만÷1000=1000(묶음)<br>1000×11cm=11000cm=110m</p>"
    },
    "4-1s-u1-e5-exploration": {
      prompt: "<p>0에서 9까지 숫자를 한 번씩만 사용하여 만든 여섯 자리 자연수 중에서 50만에 가장 가까운 수를 ㉠, 20만에 가장 가까운 수를 ㉡이라고 할 때 ㉠과 ㉡ 사이의 자연수는 몇 개인가?</p>",
      answer: "302468개",
      solution: "<p>50만보다 큰 쪽에서 가장 가까운 수는 501234(차 1234), 작은 쪽은 498765(차 1235)이므로 ㉠=501234<br>20만보다 큰 쪽에서 가장 가까운 수는 201345(차 1345), 작은 쪽은 198765(차 1235)이므로 ㉡=198765<br>두 수 사이의 자연수는 501234-198765-1=302468(개)</p>"
    },
    "4-1s-u1-e5-example-5-2": {
      prompt: "<p>다음 조건을 모두 만족하는 자연수는 몇 개인가?</p><div style=\"margin:6px 0 0;padding-left:1.5em;line-height:1.8\"><div>- 4700억보다 큰 수</div><div>- 4800억보다 작은 수</div><div>- 각 자리 수의 합이 20인 수</div><div>- 십억의 자리 수와 일억의 자리 수의 합이 8인 수</div></div>",
      answer: "72개",
      solution: "<p>4700억보다 크고 4800억보다 작은 수는 47로 시작하는 12자리 수입니다.<br>십억의 자리와 일억의 자리 (0, 8), (1, 7), …, (8, 0) → 9가지<br>남은 8자리 수의 합: 20-4-7-8=1<br>1 하나와 0 일곱 개를 놓는 방법 → 8가지<br>9×8=72(개)</p>"
    },
    "4-1s-u1-e5-example-5-3": {
      prompt: "<p>12374810보다 크고 12501734보다 작은 자연수 중에서 천의 자리 수와 만의 자리 수가 같은 수는 모두 몇 개인가?</p>",
      answer: "14000개",
      solution: "<p>만의 자리와 천의 자리가 같은 두 숫자를 정하면 백, 십, 일의 자리는 000~999의 1000개입니다.<br>123□□○○○ 꼴: 두 숫자는 77, 88, 99 → 3000개<br>124□□○○○ 꼴: 두 숫자는 00~99의 같은 숫자 10가지 → 10000개<br>125□□○○○ 꼴: 두 숫자는 00 → 1000개<br>3000+10000+1000=14000(개)</p>"
    },
    "4-1s-u1-e5-example-5-4": {
      prompt: "<p>다음과 같은 수에서 천만의 자리 수와 백만의 자리 수를 서로 바꾸었더니 처음 수보다 1800만이 작아졌다. 처음 수를 구하여라.(단, ㉠+㉡=14)</p><div style=\"margin:10px 0 0;text-align:center;line-height:1.8\">㉠㉡283451</div>",
      answer: "86283451",
      solution: "<p>바꾼 수가 더 작으므로 ㉠이 ㉡보다 큽니다.<br>두 숫자를 바꾸면 (㉠-㉡)×900만만큼 작아집니다.<br>(㉠-㉡)×900만=1800만 → ㉠-㉡=2<br>㉠+㉡=14이므로 ㉠=8, ㉡=6<br>처음 수는 86283451입니다.</p>"
    },
    "4-1s-u1-e5-mission-5": {
      prompt: "<p>아래의 조건을 모두 만족하는 수를 구하여라.</p><div style=\"max-width:30em;margin:10px auto 0;padding:8px 18px;border:1px solid #333;border-radius:10px;line-height:1.8\"><div>㉠ 거꾸로 써도 같은 수가 되는 10자리 자연수이다.</div><div>㉡ 십억의 자리 수는 억의 자리 수의 3배이다.</div><div>㉢ 숫자 0이 4개인데 연속으로 있다.</div><div>㉣ 모든 자리의 수의 합은 10이다.</div></div>",
      answer: "3110000113",
      solution: "<p>거꾸로 써도 같으므로 연속한 0 4개는 한가운데에 있습니다. → □△○0000○△□<br>앞의 세 숫자의 합은 10÷2=5입니다.<br>십억의 자리 수가 억의 자리 수의 3배이므로 3과 1입니다. (6과 2는 합이 5보다 큽니다.)<br>나머지 한 숫자는 5-3-1=1<br>조건에 맞는 수는 3110000113입니다.</p>"
    },
    "4-1s-u1-e5-mission-6": {
      prompt: "<p>일곱 자리 수 ㉠㉡47568이 있다. 이 수의 백만의 자리의 수 ㉠과 십만의 자리의 수 ㉡을 바꾸어 썼더니 처음 수보다 360만이 작아졌다. ㉠과 ㉡의 합이 12일 때 처음 수를 구하여라.</p>",
      answer: "8447568",
      solution: "<p>바꾼 수가 더 작으므로 ㉠이 ㉡보다 큽니다.<br>두 숫자를 바꾸면 (㉠-㉡)×90만만큼 작아집니다.<br>(㉠-㉡)×90만=360만 → ㉠-㉡=4<br>㉠+㉡=12이므로 ㉠=8, ㉡=4<br>처음 수는 8447568입니다.</p>"
    },
    "4-1s-u1-e6-exploration": {
      prompt: "<p>어떤 큰 수가 쓰여 있는 종이가 다음과 같이 찢겨져 있다. 이 찢겨진 조각들을 이용하여 만들 수 있는 9자리 자연수 중에서 세 번째로 큰 수는 무엇인가?</p><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 382 64\" width=\"382\" height=\"64\" role=\"img\" aria-label=\"찢어진 종이 조각 다섯 개: 87, 24, 09, 6, 31\" style=\"display:block;margin:12px auto 0;max-width:100%;height:auto\"><polygon points=\"15,8 82,8 73,22 81,26 74,40 83,44 76,56 10,56 16,48 9,43 15,35 8,29 16,21 9,16\" fill=\"#d9d9d9\" stroke=\"#777\" stroke-width=\"0.9\" stroke-linejoin=\"miter\"/><text x=\"46\" y=\"41\" font-size=\"25\" fill=\"#111\" stroke=\"none\" text-anchor=\"middle\">87</text><polygon points=\"89,8 154,8 161,18 154,25 163,37 155,41 160,56 83,56 90,44 81,40 88,26 80,22\" fill=\"#d9d9d9\" stroke=\"#777\" stroke-width=\"0.9\" stroke-linejoin=\"miter\"/><text x=\"122\" y=\"41\" font-size=\"25\" fill=\"#111\" stroke=\"none\" text-anchor=\"middle\">24</text><polygon points=\"161,8 235,8 227,20 234,30 225,38 232,46 226,56 167,56 162,41 170,37 161,25 168,18\" fill=\"#d9d9d9\" stroke=\"#777\" stroke-width=\"0.9\" stroke-linejoin=\"miter\"/><text x=\"198\" y=\"41\" font-size=\"25\" fill=\"#111\" stroke=\"none\" text-anchor=\"middle\">09</text><polygon points=\"242,8 291,8 298,19 289,28 296,39 290,47 297,56 233,56 239,46 232,38 241,30 234,20\" fill=\"#d9d9d9\" stroke=\"#777\" stroke-width=\"0.9\" stroke-linejoin=\"miter\"/><text x=\"266\" y=\"41\" font-size=\"25\" fill=\"#111\" stroke=\"none\" text-anchor=\"middle\">6</text><polygon points=\"298,8 370,8 364,15 371,22 365,30 372,37 365,44 371,50 366,56 304,56 297,47 303,39 296,28 305,19\" fill=\"#d9d9d9\" stroke=\"#777\" stroke-width=\"0.9\" stroke-linejoin=\"miter\"/><text x=\"335\" y=\"41\" font-size=\"25\" fill=\"#111\" stroke=\"none\" text-anchor=\"middle\">31</text></svg>",
      answer: "876243109",
      solution: "<p>조각을 모두 쓰면 9자리 수가 됩니다. 앞에 오는 숫자가 큰 조각부터 놓습니다.<br>가장 큰 수: 87-6-31-24-09 → 876312409<br>두 번째로 큰 수: 87-6-31-09-24 → 876310924<br>세 번째로 큰 수: 87-6-24-31-09 → 876243109</p>"
    },
    "4-1s-u1-e6-example-6-2": {
      prompt: "<p>0부터 5까지 숫자를 각각 두 번까지 사용하여 만들 수 있는 10자리 자연수 중에서 세 번째로 큰 수와 세 번째로 작은 수의 차를 구하여라.</p>",
      answer: "4543108847",
      solution: "<p>큰 수부터: 5544332211, 5544332210, 5544332201 → 세 번째로 큰 수 5544332201<br>작은 수부터: 1001223344, 1001223345, 1001223354 → 세 번째로 작은 수 1001223354<br>(0은 맨 앞에 올 수 없습니다.)<br>5544332201-1001223354=4543108847</p>"
    },
    "4-1s-u1-e6-mission-4": {
      prompt: "<p>6장의 수 카드 <span style=\"display:inline-block;min-width:1.15em;border:1px solid #222;text-align:center;line-height:1.3;margin:0 1px\">0</span>, <span style=\"display:inline-block;min-width:1.15em;border:1px solid #222;text-align:center;line-height:1.3;margin:0 1px\">1</span>, <span style=\"display:inline-block;min-width:1.15em;border:1px solid #222;text-align:center;line-height:1.3;margin:0 1px\">4</span>, <span style=\"display:inline-block;min-width:1.15em;border:1px solid #222;text-align:center;line-height:1.3;margin:0 1px\">5</span>, <span style=\"display:inline-block;min-width:1.15em;border:1px solid #222;text-align:center;line-height:1.3;margin:0 1px\">7</span>, <span style=\"display:inline-block;min-width:1.15em;border:1px solid #222;text-align:center;line-height:1.3;margin:0 1px\">9</span>를 두 번씩 사용하여 백억의 자리 수가 1이고 천만의 자리 수가 7인 12자리 자연수를 만들었다. 이때, 가장 큰 수와 가장 작은 수의 차를 구하여라.</p>",
      answer: "809701088301",
      solution: "<p>백억의 자리에 1, 천만의 자리에 7을 먼저 놓습니다.<br>가장 큰 수: 남은 숫자를 큰 것부터 놓으면 919775544100<br>가장 작은 수: 맨 앞에는 0이 올 수 없으므로 1을 놓고, 남은 숫자를 작은 것부터 놓으면 110074455799<br>919775544100-110074455799=809701088301</p>"
    },
    "4-1s-u1-e6-mission-6": {
      prompt: "<p>수 카드 <span style=\"display:inline-block;min-width:1.15em;border:1px solid #222;text-align:center;line-height:1.3;margin:0 1px\">1</span>, <span style=\"display:inline-block;min-width:1.15em;border:1px solid #222;text-align:center;line-height:1.3;margin:0 1px\">2</span>, <span style=\"display:inline-block;min-width:1.15em;border:1px solid #222;text-align:center;line-height:1.3;margin:0 1px\">3</span>, <span style=\"display:inline-block;min-width:1.15em;border:1px solid #222;text-align:center;line-height:1.3;margin:0 1px\">4</span>, <span style=\"display:inline-block;min-width:1.15em;border:1px solid #222;text-align:center;line-height:1.3;margin:0 1px\">5</span>를 각각 세 번씩 사용하여 15자리 자연수를 만들려고 한다. 백조의 자리 수, 백억의 자리 수, 백만의 자리 수의 곱이 24인 가장 큰 수를 구하여라.</p>",
      answer: "455534432322111",
      solution: "<p>1부터 5까지의 수 중 세 수의 곱이 24가 되는 것은 2×3×4입니다.<br>가장 큰 수가 되려면 백조의 자리 4, 백억의 자리 3, 백만의 자리 2를 놓습니다.<br>남은 카드 5, 5, 5, 4, 4, 3, 3, 2, 2, 1, 1, 1을 앞자리부터 큰 수대로 놓습니다.<br>455534432322111</p>"
    },
  });
})(typeof window !== "undefined" ? window : globalThis);
