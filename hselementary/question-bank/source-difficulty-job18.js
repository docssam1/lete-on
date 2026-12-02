// 2026-12-02 쉬움·어려움 문항 묶음 job18+job25(5-2 심화 소수의 곱셈·평균과 가능성) — 답은 scratchpad diff-job18/verify.py로 독립 검산.
(function (root) {
  "use strict";
  const P = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  Object.assign(P, {
  "5-2-u4-practice-6-original": {
    "easy": [
      {
        "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-6-original\" data-pool-index=\"0\"><p>상환이는 우유를 하루에 0.3L씩 마신다고 한다. 2주일 동안 일요일을 제외하고 매일 우유를 마셨다면, 마신 우유는 모두 몇 L인가?</p></div>",
        "answer": "3.6L",
        "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-6-original\"><p>2주일은 14일이고 일요일은 2일이므로 우유를 마신 날은 14−2=12일입니다.</p><p>0.3×12=<strong>3.6L</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-6-original\" data-pool-index=\"1\"><p>상환이는 우유를 하루에 0.25L씩 마신다고 한다. 3주일 동안 일요일을 제외하고 매일 우유를 마셨다면, 마신 우유는 모두 몇 L인가?</p></div>",
        "answer": "4.5L",
        "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-6-original\"><p>3주일은 21일이고 일요일은 3일이므로 우유를 마신 날은 21−3=18일입니다.</p><p>0.25×18=<strong>4.5L</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-6-original\" data-pool-index=\"2\"><p>상환이는 우유를 하루에 0.35L씩 마신다고 한다. 2주일 동안 일요일을 제외하고 매일 우유를 마셨다면, 마신 우유는 모두 몇 L인가?</p></div>",
        "answer": "4.2L",
        "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-6-original\"><p>2주일은 14일이고 일요일은 2일이므로 우유를 마신 날은 14−2=12일입니다.</p><p>0.35×12=<strong>4.2L</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ],
    "hard": [
      {
        "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-6-original\" data-pool-index=\"0\"><p>상환이는 우유를 하루에 0.45L씩 마신다고 한다. 6주일 동안 토요일과 일요일을 제외하고 매일 우유를 마셨다면, 마신 우유는 모두 몇 L인가?</p></div>",
        "answer": "13.5L",
        "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-6-original\"><p>6주일은 42일이고 토요일과 일요일은 12일이므로 우유를 마신 날은 42−12=30일입니다.</p><p>0.45×30=<strong>13.5L</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-6-original\" data-pool-index=\"1\"><p>상환이는 우유를 하루에 0.75L씩 마신다고 한다. 5주일 동안 일요일을 제외하고 매일 우유를 마셨는데 그중 2일은 마시지 못했다면, 마신 우유는 모두 몇 L인가?</p></div>",
        "answer": "21L",
        "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-6-original\"><p>5주일은 35일이고 일요일은 5일이므로 35−5=30일에서 마시지 못한 2일을 더 빼면 우유를 마신 날은 30−2=28일입니다.</p><p>0.75×28=<strong>21L</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-6-original\" data-pool-index=\"2\"><p>상환이는 우유를 하루에 0.65L씩 마신다고 한다. 3주일 동안 월요일과 일요일을 제외하고 매일 우유를 마셨다면, 마신 우유는 모두 몇 L인가?</p></div>",
        "answer": "9.75L",
        "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-6-original\"><p>3주일은 21일이고 월요일과 일요일은 6일이므로 우유를 마신 날은 21−6=15일입니다.</p><p>0.65×15=<strong>9.75L</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ]
  },
  "5-2-u4-practice-7-original": {
    "easy": [
      {
        "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-7-original\" data-pool-index=\"0\"><p>어느 날의 환율은 1달러가 1130.5원이다. 이 환율에 따라 30000원으로 미국 돈 20달러를 환전할 때, 받아야 하는 거스름돈은 얼마인가?</p></div>",
        "answer": "7390원",
        "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-7-original\"><p>문제에 주어진 환율로 20달러를 바꾸는 데 필요한 돈은 1130.5×20=22610원입니다.</p><p>거스름돈은 30000−22610=<strong>7,390원</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-7-original\" data-pool-index=\"1\"><p>어느 날의 환율은 1달러가 1205.5원이다. 이 환율에 따라 15000원으로 미국 돈 10달러를 환전할 때, 받아야 하는 거스름돈은 얼마인가?</p></div>",
        "answer": "2945원",
        "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-7-original\"><p>문제에 주어진 환율로 10달러를 바꾸는 데 필요한 돈은 1205.5×10=12055원입니다.</p><p>거스름돈은 15000−12055=<strong>2,945원</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-7-original\" data-pool-index=\"2\"><p>어느 날의 환율은 1달러가 1098.5원이다. 이 환율에 따라 50000원으로 미국 돈 40달러를 환전할 때, 받아야 하는 거스름돈은 얼마인가?</p></div>",
        "answer": "6060원",
        "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-7-original\"><p>문제에 주어진 환율로 40달러를 바꾸는 데 필요한 돈은 1098.5×40=43940원입니다.</p><p>거스름돈은 50000−43940=<strong>6,060원</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ],
    "hard": [
      {
        "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-7-original\" data-pool-index=\"0\"><p>어느 날의 환율은 1달러가 1186.25원이다. 환전할 때는 1달러마다 수수료 3.75원을 따로 내야 한다. 이 환율에 따라 72000원으로 미국 돈 60달러를 환전할 때, 받아야 하는 거스름돈은 얼마인가?</p></div>",
        "answer": "600원",
        "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-7-original\"><p>1달러를 바꾸는 데 드는 돈은 환율과 수수료를 더한 1186.25+3.75=1190원입니다. 60달러를 바꾸는 데 필요한 돈은 1190×60=71400원입니다.</p><p>거스름돈은 72000−71400=<strong>600원</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-7-original\" data-pool-index=\"1\"><p>어느 날의 환율은 1달러가 1243.5원이다. 환전할 때는 1달러마다 수수료 2.5원을 따로 내야 한다. 이 환율에 따라 60000원으로 미국 돈 45달러를 환전할 때, 받아야 하는 거스름돈은 얼마인가?</p></div>",
        "answer": "3930원",
        "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-7-original\"><p>1달러를 바꾸는 데 드는 돈은 환율과 수수료를 더한 1243.5+2.5=1246원입니다. 45달러를 바꾸는 데 필요한 돈은 1246×45=56070원입니다.</p><p>거스름돈은 60000−56070=<strong>3,930원</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-7-original\" data-pool-index=\"2\"><p>어느 날의 환율은 1달러가 1352.75원이다. 환전할 때는 1달러마다 수수료 4.25원을 따로 내야 한다. 이 환율에 따라 120000원으로 미국 돈 80달러를 환전할 때, 받아야 하는 거스름돈은 얼마인가?</p></div>",
        "answer": "11440원",
        "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-7-original\"><p>1달러를 바꾸는 데 드는 돈은 환율과 수수료를 더한 1352.75+4.25=1357원입니다. 80달러를 바꾸는 데 필요한 돈은 1357×80=108560원입니다.</p><p>거스름돈은 120000−108560=<strong>11,440원</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ]
  },
  "5-2-u4-practice-8-original": {
    "easy": [
      {
        "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-8-original\" data-pool-index=\"0\"><p>가영이는 1분에 40m씩 걷는다. 같은 빠르기로 2분 30초 동안 걷는다면 몇 m를 걸을 수 있겠는가?</p></div>",
        "answer": "100m",
        "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-8-original\"><p>30초는 0.5분이므로 2분 30초은 2.5분입니다.</p><p>같은 빠르기로 걸은 거리는 40×2.5=<strong>100m</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-8-original\" data-pool-index=\"1\"><p>가영이는 1분에 36m씩 걷는다. 같은 빠르기로 3분 15초 동안 걷는다면 몇 m를 걸을 수 있겠는가?</p></div>",
        "answer": "117m",
        "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-8-original\"><p>15초는 0.25분이므로 3분 15초은 3.25분입니다.</p><p>같은 빠르기로 걸은 거리는 36×3.25=<strong>117m</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-8-original\" data-pool-index=\"2\"><p>가영이는 1분에 60m씩 걷는다. 같은 빠르기로 4분 30초 동안 걷는다면 몇 m를 걸을 수 있겠는가?</p></div>",
        "answer": "270m",
        "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-8-original\"><p>30초는 0.5분이므로 4분 30초은 4.5분입니다.</p><p>같은 빠르기로 걸은 거리는 60×4.5=<strong>270m</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ],
    "hard": [
      {
        "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-8-original\" data-pool-index=\"0\"><p>가영이는 1분에 46.5m씩 걷는다. 같은 빠르기로 4분 24초 동안 걷는다면 몇 m를 걸을 수 있겠는가?</p></div>",
        "answer": "204.6m",
        "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-8-original\"><p>24초는 0.4분이므로 4분 24초은 4.4분입니다.</p><p>같은 빠르기로 걸은 거리는 46.5×4.4=<strong>204.6m</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-8-original\" data-pool-index=\"1\"><p>가영이는 1분에 52.5m씩 걷는다. 같은 빠르기로 6분 12초 동안 걷는다면 몇 m를 걸을 수 있겠는가?</p></div>",
        "answer": "325.5m",
        "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-8-original\"><p>12초는 0.2분이므로 6분 12초은 6.2분입니다.</p><p>같은 빠르기로 걸은 거리는 52.5×6.2=<strong>325.5m</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-8-original\" data-pool-index=\"2\"><p>가영이는 1분에 37.5m씩 걷는다. 같은 빠르기로 2분 54초 동안 걷는다면 몇 m를 걸을 수 있겠는가?</p></div>",
        "answer": "108.75m",
        "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-8-original\"><p>54초는 0.9분이므로 2분 54초은 2.9분입니다.</p><p>같은 빠르기로 걸은 거리는 37.5×2.9=<strong>108.75m</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ]
  },
  "5-2-u4-practice-9-original": {
    "easy": [
      {
        "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-9-original\" data-pool-index=\"0\"><p>다음 도형의 넓이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:400px;height:auto;margin:.3em auto\" viewBox=\"0 0 440 160\" role=\"img\" aria-label=\"가로 12.5m 세로 6m 직사각형과 밑변 8m, 왼쪽 높이 2m, 오른쪽 위 너비 3m, 계단 높이 1.5m인 ㄱ자 도형\"><g fill=\"#ddd\" stroke=\"#191511\" stroke-width=\"1.6\"><rect x=\"56\" y=\"34\" width=\"100\" height=\"48\"></rect><path d=\"M262 121 H350 V82.5 H317 V99 H262 Z\"></path></g><path d=\"M63 34 V41 H56 M149 34 V41 H156 M63 82 V75 H56 M149 82 V75 H156 M269 121 V114 H262 M343 121 V114 H350 M343 82.5 V89.5 H350 M324 82.5 V89.5 H317 M269 99 V106 H262 M310 99 V106 H317\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><path class=\"dimension-arc\" d=\"M56 34 Q32 58 56 82\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M56 82 Q106 106 156 82\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M262 121 Q306 145 350 121\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M262 99 Q246 110 262 121\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M317 82.5 Q301 90.75 317 99\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M317 82.5 Q333.5 62.5 350 82.5\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><g font-size=\"13\" text-anchor=\"middle\" font-family=\"inherit\"><text x=\"25\" y=\"18\">(1)</text><text x=\"244\" y=\"18\">(2)</text><text x=\"106\" y=\"111\">12.5m</text><text x=\"26\" y=\"62.5\">6m</text><text x=\"306\" y=\"148\">8m</text><text x=\"232\" y=\"114.5\">2m</text><text x=\"333.5\" y=\"68.5\">3m</text><text x=\"289\" y=\"95.25\">1.5m</text></g></svg></div>",
        "answer": "(1) 75m², (2) 20.5m²",
        "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-9-original\"><p>(1) 직사각형의 넓이는 12.5×6=<strong>75m²</strong>입니다.</p><p>(2) 아래 직사각형과 오른쪽 위 직사각형으로 나누면 8×2+3×1.5=16+4.5=<strong>20.5m²</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-9-original\" data-pool-index=\"1\"><p>다음 도형의 넓이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:400px;height:auto;margin:.3em auto\" viewBox=\"0 0 440 160\" role=\"img\" aria-label=\"가로 15m 세로 4.5m 직사각형과 밑변 9m, 왼쪽 높이 3m, 오른쪽 위 너비 4m, 계단 높이 2m인 ㄱ자 도형\"><g fill=\"#ddd\" stroke=\"#191511\" stroke-width=\"1.6\"><rect x=\"56\" y=\"34\" width=\"120\" height=\"36\"></rect><path d=\"M262 121 H361 V66 H317 V88 H262 Z\"></path></g><path d=\"M63 34 V41 H56 M169 34 V41 H176 M63 70 V63 H56 M169 70 V63 H176 M269 121 V114 H262 M354 121 V114 H361 M354 66 V73 H361 M324 66 V73 H317 M269 88 V95 H262 M310 88 V95 H317\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><path class=\"dimension-arc\" d=\"M56 34 Q32 52 56 70\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M56 70 Q116 94 176 70\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M262 121 Q311.5 145 361 121\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M262 88 Q246 104.5 262 121\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M317 66 Q301 77 317 88\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M317 66 Q339 46 361 66\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><g font-size=\"13\" text-anchor=\"middle\" font-family=\"inherit\"><text x=\"25\" y=\"18\">(1)</text><text x=\"244\" y=\"18\">(2)</text><text x=\"116\" y=\"99\">15m</text><text x=\"26\" y=\"56.5\">4.5m</text><text x=\"311.5\" y=\"148\">9m</text><text x=\"232\" y=\"109\">3m</text><text x=\"339\" y=\"52\">4m</text><text x=\"289\" y=\"81.5\">2m</text></g></svg></div>",
        "answer": "(1) 67.5m², (2) 35m²",
        "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-9-original\"><p>(1) 직사각형의 넓이는 15×4.5=<strong>67.5m²</strong>입니다.</p><p>(2) 아래 직사각형과 오른쪽 위 직사각형으로 나누면 9×3+4×2=27+8=<strong>35m²</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-9-original\" data-pool-index=\"2\"><p>다음 도형의 넓이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:400px;height:auto;margin:.3em auto\" viewBox=\"0 0 440 160\" role=\"img\" aria-label=\"가로 9.5m 세로 8m 직사각형과 밑변 10m, 왼쪽 높이 2.5m, 오른쪽 위 너비 3.5m, 계단 높이 1.5m인 ㄱ자 도형\"><g fill=\"#ddd\" stroke=\"#191511\" stroke-width=\"1.6\"><rect x=\"56\" y=\"34\" width=\"76\" height=\"64\"></rect><path d=\"M262 121 H372 V77 H333.5 V93.5 H262 Z\"></path></g><path d=\"M63 34 V41 H56 M125 34 V41 H132 M63 98 V91 H56 M125 98 V91 H132 M269 121 V114 H262 M365 121 V114 H372 M365 77 V84 H372 M340.5 77 V84 H333.5 M269 93.5 V100.5 H262 M326.5 93.5 V100.5 H333.5\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><path class=\"dimension-arc\" d=\"M56 34 Q32 66 56 98\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M56 98 Q94 122 132 98\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M262 121 Q317 145 372 121\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M262 93.5 Q246 107.25 262 121\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M333.5 77 Q317.5 85.25 333.5 93.5\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M333.5 77 Q352.75 57 372 77\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><g font-size=\"13\" text-anchor=\"middle\" font-family=\"inherit\"><text x=\"25\" y=\"18\">(1)</text><text x=\"244\" y=\"18\">(2)</text><text x=\"94\" y=\"127\">9.5m</text><text x=\"26\" y=\"70.5\">8m</text><text x=\"317\" y=\"148\">10m</text><text x=\"232\" y=\"111.75\">2.5m</text><text x=\"352.75\" y=\"63\">3.5m</text><text x=\"305.5\" y=\"89.75\">1.5m</text></g></svg></div>",
        "answer": "(1) 76m², (2) 30.25m²",
        "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-9-original\"><p>(1) 직사각형의 넓이는 9.5×8=<strong>76m²</strong>입니다.</p><p>(2) 아래 직사각형과 오른쪽 위 직사각형으로 나누면 10×2.5+3.5×1.5=25+5.25=<strong>30.25m²</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ],
    "hard": [
      {
        "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-9-original\" data-pool-index=\"0\"><p>다음 도형의 넓이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:400px;height:auto;margin:.3em auto\" viewBox=\"0 0 440 160\" role=\"img\" aria-label=\"가로 18.4m 세로 8.5m 직사각형과 밑변 12m, 왼쪽 높이 2.4m, 오른쪽 위 너비 4.5m, 계단 높이 3.2m인 ㄱ자 도형\"><g fill=\"#ddd\" stroke=\"#191511\" stroke-width=\"1.6\"><rect x=\"56\" y=\"34\" width=\"147.2\" height=\"68\"></rect><path d=\"M262 121 H387 V62.67 H340.12 V96 H262 Z\"></path></g><path d=\"M63 34 V41 H56 M196.2 34 V41 H203.2 M63 102 V95 H56 M196.2 102 V95 H203.2 M269 121 V114 H262 M380 121 V114 H387 M380 62.67 V69.67 H387 M347.12 62.67 V69.67 H340.12 M269 96 V103 H262 M333.12 96 V103 H340.12\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><path class=\"dimension-arc\" d=\"M56 34 Q32 68 56 102\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M56 102 Q129.6 126 203.2 102\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M262 121 Q324.5 145 387 121\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M262 96 Q246 108.5 262 121\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M340.12 62.67 Q324.12 79.33 340.12 96\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M340.12 62.67 Q363.56 42.67 387 62.67\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><g font-size=\"13\" text-anchor=\"middle\" font-family=\"inherit\"><text x=\"25\" y=\"18\">(1)</text><text x=\"244\" y=\"18\">(2)</text><text x=\"129.6\" y=\"131\">18.4m</text><text x=\"26\" y=\"72.5\">8.5m</text><text x=\"324.5\" y=\"148\">12m</text><text x=\"232\" y=\"113\">2.4m</text><text x=\"363.56\" y=\"48.67\">4.5m</text><text x=\"312.12\" y=\"83.83\">3.2m</text></g></svg></div>",
        "answer": "(1) 156.4m², (2) 43.2m²",
        "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-9-original\"><p>(1) 직사각형의 넓이는 18.4×8.5=<strong>156.4m²</strong>입니다.</p><p>(2) 아래 직사각형과 오른쪽 위 직사각형으로 나누면 12×2.4+4.5×3.2=28.8+14.4=<strong>43.2m²</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-9-original\" data-pool-index=\"1\"><p>다음 도형의 넓이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:400px;height:auto;margin:.3em auto\" viewBox=\"0 0 440 160\" role=\"img\" aria-label=\"가로 17.6m 세로 9.3m 직사각형과 밑변 11.5m, 왼쪽 높이 2.6m, 오른쪽 위 너비 4.2m, 계단 높이 3.4m인 ㄱ자 도형\"><g fill=\"#ddd\" stroke=\"#191511\" stroke-width=\"1.6\"><rect x=\"56\" y=\"34\" width=\"140.8\" height=\"74.4\"></rect><path d=\"M262 121 H387 V55.78 H341.35 V92.74 H262 Z\"></path></g><path d=\"M63 34 V41 H56 M189.8 34 V41 H196.8 M63 108.4 V101.4 H56 M189.8 108.4 V101.4 H196.8 M269 121 V114 H262 M380 121 V114 H387 M380 55.78 V62.78 H387 M348.35 55.78 V62.78 H341.35 M269 92.74 V99.74 H262 M334.35 92.74 V99.74 H341.35\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><path class=\"dimension-arc\" d=\"M56 34 Q32 71.2 56 108.4\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M56 108.4 Q126.4 132.4 196.8 108.4\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M262 121 Q324.5 145 387 121\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M262 92.74 Q246 106.87 262 121\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M341.35 55.78 Q325.35 74.26 341.35 92.74\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M341.35 55.78 Q364.17 35.78 387 55.78\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><g font-size=\"13\" text-anchor=\"middle\" font-family=\"inherit\"><text x=\"25\" y=\"18\">(1)</text><text x=\"244\" y=\"18\">(2)</text><text x=\"126.4\" y=\"137.4\">17.6m</text><text x=\"26\" y=\"75.7\">9.3m</text><text x=\"324.5\" y=\"148\">11.5m</text><text x=\"232\" y=\"111.37\">2.6m</text><text x=\"364.17\" y=\"41.78\">4.2m</text><text x=\"313.35\" y=\"78.76\">3.4m</text></g></svg></div>",
        "answer": "(1) 163.68m², (2) 44.18m²",
        "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-9-original\"><p>(1) 직사각형의 넓이는 17.6×9.3=<strong>163.68m²</strong>입니다.</p><p>(2) 아래 직사각형과 오른쪽 위 직사각형으로 나누면 11.5×2.6+4.2×3.4=29.9+14.28=<strong>44.18m²</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-9-original\" data-pool-index=\"2\"><p>다음 도형의 넓이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:400px;height:auto;margin:.3em auto\" viewBox=\"0 0 440 160\" role=\"img\" aria-label=\"가로 16.8m 세로 7.5m 직사각형과 밑변 12.4m, 왼쪽 높이 3.2m, 오른쪽 위 너비 5.5m, 계단 높이 2.8m인 ㄱ자 도형\"><g fill=\"#ddd\" stroke=\"#191511\" stroke-width=\"1.6\"><rect x=\"56\" y=\"34\" width=\"134.4\" height=\"60\"></rect><path d=\"M262 121 H387 V60.52 H331.56 V88.74 H262 Z\"></path></g><path d=\"M63 34 V41 H56 M183.4 34 V41 H190.4 M63 94 V87 H56 M183.4 94 V87 H190.4 M269 121 V114 H262 M380 121 V114 H387 M380 60.52 V67.52 H387 M338.56 60.52 V67.52 H331.56 M269 88.74 V95.74 H262 M324.56 88.74 V95.74 H331.56\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><path class=\"dimension-arc\" d=\"M56 34 Q32 64 56 94\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M56 94 Q123.2 118 190.4 94\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M262 121 Q324.5 145 387 121\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M262 88.74 Q246 104.87 262 121\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M331.56 60.52 Q315.56 74.63 331.56 88.74\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M331.56 60.52 Q359.28 40.52 387 60.52\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><g font-size=\"13\" text-anchor=\"middle\" font-family=\"inherit\"><text x=\"25\" y=\"18\">(1)</text><text x=\"244\" y=\"18\">(2)</text><text x=\"123.2\" y=\"123\">16.8m</text><text x=\"26\" y=\"68.5\">7.5m</text><text x=\"324.5\" y=\"148\">12.4m</text><text x=\"232\" y=\"109.37\">3.2m</text><text x=\"359.28\" y=\"46.52\">5.5m</text><text x=\"303.56\" y=\"79.13\">2.8m</text></g></svg></div>",
        "answer": "(1) 126m², (2) 55.08m²",
        "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-9-original\"><p>(1) 직사각형의 넓이는 16.8×7.5=<strong>126m²</strong>입니다.</p><p>(2) 아래 직사각형과 오른쪽 위 직사각형으로 나누면 12.4×3.2+5.5×2.8=39.68+15.4=<strong>55.08m²</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ]
  },
  "5-2-u4-t1-5": {
    "easy": [
      {
        "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-22-original\" data-pool-index=\"0\"><p>두 자연수 가와 나가 있다. 가/2+나/5를 계산한 값을 반올림하여 소수 첫째 자리까지 나타낸 값이 0.9라고 한다. 자연수 가와 나의 값을 각각 구하여라.</p></div>",
        "answer": "가=1, 나=2",
        "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-22-original\"><p>반올림하기 전의 값은 0.85 이상 0.95 미만입니다. 가와 나는 자연수이므로 가/2+나/5<0.95에서 가는 1입니다.</p><p>가=1일 때 나=1이면 0.7, 나=2이면 0.9, 나=3이면 1.1이므로 조건을 만족하는 것은 <strong>가=1, 나=2</strong>뿐입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-22-original\" data-pool-index=\"1\"><p>두 자연수 가와 나가 있다. 가/5+나/2를 계산한 값을 반올림하여 소수 첫째 자리까지 나타낸 값이 1.3이라고 한다. 자연수 가와 나의 값을 각각 구하여라.</p></div>",
        "answer": "가=4, 나=1",
        "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-22-original\"><p>반올림하기 전의 값은 1.25 이상 1.35 미만입니다. 가와 나는 자연수이므로 가/5+나/2<1.35에서 가는 1 또는 2 또는 3 또는 4입니다.</p><p>가=1일 때 나=2이면 1.2, 나=3이면 1.7 / 가=2일 때 나=1이면 0.9, 나=2이면 1.4 / 가=3일 때 나=1이면 1.1, 나=2이면 1.6 / 가=4일 때 나=1이면 1.3, 나=2이면 1.8이므로 조건을 만족하는 것은 <strong>가=4, 나=1</strong>뿐입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-22-original\" data-pool-index=\"2\"><p>두 자연수 가와 나가 있다. 가/2+나/5를 계산한 값을 반올림하여 소수 첫째 자리까지 나타낸 값이 1.6이라고 한다. 자연수 가와 나의 값을 각각 구하여라.</p></div>",
        "answer": "가=2, 나=3",
        "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-22-original\"><p>반올림하기 전의 값은 1.55 이상 1.65 미만입니다. 가와 나는 자연수이므로 가/2+나/5<1.65에서 가는 1 또는 2입니다.</p><p>가=1일 때 나=5이면 1.5, 나=6이면 1.7 / 가=2일 때 나=2이면 1.4, 나=3이면 1.6, 나=4이면 1.8이므로 조건을 만족하는 것은 <strong>가=2, 나=3</strong>뿐입니다.</p></div>",
        "answerVisual": ""
      }
    ],
    "hard": [
      {
        "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-22-original\" data-pool-index=\"0\"><p>두 자연수 가와 나가 있다. 가/2+나/16을 계산한 값을 반올림하여 소수 첫째 자리까지 나타낸 값이 0.7이라고 한다. 자연수 가와 나의 값을 각각 구하여라.</p></div>",
        "answer": "가=1, 나=3",
        "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-22-original\"><p>반올림하기 전의 값은 0.65 이상 0.75 미만입니다. 가와 나는 자연수이므로 가/2+나/16<0.75에서 가는 1입니다.</p><p>가=1일 때 나=2이면 0.625, 나=3이면 0.6875, 나=4이면 0.75이므로 조건을 만족하는 것은 <strong>가=1, 나=3</strong>뿐입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-22-original\" data-pool-index=\"1\"><p>두 자연수 가와 나가 있다. 가/2+나/16을 계산한 값을 반올림하여 소수 첫째 자리까지 나타낸 값이 1.0이라고 한다. 자연수 가와 나의 값을 각각 구하여라.</p></div>",
        "answer": "가=1, 나=8",
        "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-22-original\"><p>반올림하기 전의 값은 0.95 이상 1.05 미만입니다. 가와 나는 자연수이므로 가/2+나/16<1.05에서 가는 1입니다.</p><p>가=1일 때 나=7이면 0.9375, 나=8이면 1, 나=9이면 1.0625이므로 조건을 만족하는 것은 <strong>가=1, 나=8</strong>뿐입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-22-original\" data-pool-index=\"2\"><p>두 자연수 가와 나가 있다. 가/4+나/16을 계산한 값을 반올림하여 소수 첫째 자리까지 나타낸 값이 0.5라고 한다. 자연수 가와 나의 값을 각각 구하여라.</p></div>",
        "answer": "가=1, 나=4",
        "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-22-original\"><p>반올림하기 전의 값은 0.45 이상 0.55 미만입니다. 가와 나는 자연수이므로 가/4+나/16<0.55에서 가는 1입니다.</p><p>가=1일 때 나=3이면 0.4375, 나=4이면 0.5, 나=5이면 0.5625이므로 조건을 만족하는 것은 <strong>가=1, 나=4</strong>뿐입니다.</p></div>",
        "answerVisual": ""
      }
    ]
  },
  "5-2-u4-t2-7": {
    "easy": [
      {
        "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-28-part2-original\" data-pool-index=\"0\"><p>다음 도형의 넓이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:260px;height:auto;margin:.3em auto\" viewBox=\"168 15 222 120\" role=\"img\" aria-label=\"전체 가로 12.5cm, 세로 6cm이고 오른쪽 위에서 가로 5cm, 세로 2cm가 빠진 ㄱ자 도형\"><path d=\"M218 30 H293 V50 H343 V90 H218 Z\" fill=\"#ddd\" stroke=\"#191511\" stroke-width=\"1.6\"></path><path d=\"M224 30 V36 H218 M287 30 V36 H293 M337 50 V56 H343 M337 90 V84 H343 M224 90 V84 H218 M299 50 V44 H293\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><path class=\"dimension-arc\" d=\"M218 30 Q206 60 218 90\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M218 90 Q280.5 102 343 90\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M293 30 Q306 40 293 50\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M293 50 Q318 60 343 50\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><g font-size=\"13\" fill=\"#191511\" text-anchor=\"middle\" font-family=\"inherit\"><text x=\"189\" y=\"65.5\">6cm</text><text x=\"323\" y=\"43\">2cm</text><text x=\"318\" y=\"74\">5cm</text><text x=\"280.5\" y=\"114\">12.5cm</text></g></svg></div>",
        "answer": "65cm²",
        "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-28-part2-original\"><p>전체 직사각형의 넓이는 12.5×6=75cm²입니다.</p><p>오른쪽 위에서 빠진 직사각형의 넓이는 5×2=10cm²입니다.</p><p>따라서 ㄱ자 도형의 넓이는 75−10=<strong>65cm²</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-28-part2-original\" data-pool-index=\"1\"><p>다음 도형의 넓이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:260px;height:auto;margin:.3em auto\" viewBox=\"168 15 222 120\" role=\"img\" aria-label=\"전체 가로 10.5cm, 세로 5.5cm이고 오른쪽 위에서 가로 6cm, 세로 2.5cm가 빠진 ㄱ자 도형\"><path d=\"M218 30 H263 V55 H323 V85 H218 Z\" fill=\"#ddd\" stroke=\"#191511\" stroke-width=\"1.6\"></path><path d=\"M224 30 V36 H218 M257 30 V36 H263 M317 55 V61 H323 M317 85 V79 H323 M224 85 V79 H218 M269 55 V49 H263\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><path class=\"dimension-arc\" d=\"M218 30 Q206 57.5 218 85\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M218 85 Q270.5 97 323 85\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M263 30 Q276 42.5 263 55\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M263 55 Q293 65 323 55\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><g font-size=\"13\" fill=\"#191511\" text-anchor=\"middle\" font-family=\"inherit\"><text x=\"189\" y=\"63\">5.5cm</text><text x=\"293\" y=\"45.5\">2.5cm</text><text x=\"293\" y=\"79\">6cm</text><text x=\"270.5\" y=\"109\">10.5cm</text></g></svg></div>",
        "answer": "42.75cm²",
        "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-28-part2-original\"><p>전체 직사각형의 넓이는 10.5×5.5=57.75cm²입니다.</p><p>오른쪽 위에서 빠진 직사각형의 넓이는 6×2.5=15cm²입니다.</p><p>따라서 ㄱ자 도형의 넓이는 57.75−15=<strong>42.75cm²</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-28-part2-original\" data-pool-index=\"2\"><p>다음 도형의 넓이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:260px;height:auto;margin:.3em auto\" viewBox=\"168 15 222 120\" role=\"img\" aria-label=\"전체 가로 14cm, 세로 6.5cm이고 오른쪽 위에서 가로 6cm, 세로 3cm가 빠진 ㄱ자 도형\"><path d=\"M218 30 H298 V60 H358 V95 H218 Z\" fill=\"#ddd\" stroke=\"#191511\" stroke-width=\"1.6\"></path><path d=\"M224 30 V36 H218 M292 30 V36 H298 M352 60 V66 H358 M352 95 V89 H358 M224 95 V89 H218 M304 60 V54 H298\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><path class=\"dimension-arc\" d=\"M218 30 Q206 62.5 218 95\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M218 95 Q288 107 358 95\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M298 30 Q311 45 298 60\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M298 60 Q328 70 358 60\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><g font-size=\"13\" fill=\"#191511\" text-anchor=\"middle\" font-family=\"inherit\"><text x=\"189\" y=\"68\">6.5cm</text><text x=\"328\" y=\"48\">3cm</text><text x=\"328\" y=\"84\">6cm</text><text x=\"288\" y=\"119\">14cm</text></g></svg></div>",
        "answer": "73cm²",
        "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-28-part2-original\"><p>전체 직사각형의 넓이는 14×6.5=91cm²입니다.</p><p>오른쪽 위에서 빠진 직사각형의 넓이는 6×3=18cm²입니다.</p><p>따라서 ㄱ자 도형의 넓이는 91−18=<strong>73cm²</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ],
    "hard": [
      {
        "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-28-part2-original\" data-pool-index=\"0\"><p>다음 도형의 넓이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:260px;height:auto;margin:.3em auto\" viewBox=\"168 15 222 120\" role=\"img\" aria-label=\"전체 가로 16.4cm, 세로 7.5cm이고 오른쪽 위에서 가로 8.5cm, 세로 3.6cm가 빠진 ㄱ자 도형\"><path d=\"M218 30 H297 V66 H382 V105 H218 Z\" fill=\"#ddd\" stroke=\"#191511\" stroke-width=\"1.6\"></path><path d=\"M224 30 V36 H218 M291 30 V36 H297 M376 66 V72 H382 M376 105 V99 H382 M224 105 V99 H218 M303 66 V60 H297\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><path class=\"dimension-arc\" d=\"M218 30 Q206 67.5 218 105\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M218 105 Q300 117 382 105\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M297 30 Q310 48 297 66\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M297 66 Q339.5 76 382 66\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><g font-size=\"13\" fill=\"#191511\" text-anchor=\"middle\" font-family=\"inherit\"><text x=\"189\" y=\"73\">7.5cm</text><text x=\"327\" y=\"51\">3.6cm</text><text x=\"339.5\" y=\"90\">8.5cm</text><text x=\"300\" y=\"129\">16.4cm</text></g></svg></div>",
        "answer": "92.4cm²",
        "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-28-part2-original\"><p>전체 직사각형의 넓이는 16.4×7.5=123cm²입니다.</p><p>오른쪽 위에서 빠진 직사각형의 넓이는 8.5×3.6=30.6cm²입니다.</p><p>따라서 ㄱ자 도형의 넓이는 123−30.6=<strong>92.4cm²</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-28-part2-original\" data-pool-index=\"1\"><p>다음 도형의 넓이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:260px;height:auto;margin:.3em auto\" viewBox=\"168 15 222 120\" role=\"img\" aria-label=\"전체 가로 15.6cm, 세로 7.2cm이고 오른쪽 위에서 가로 6.8cm, 세로 2.5cm가 빠진 ㄱ자 도형\"><path d=\"M218 30 H306 V55 H374 V102 H218 Z\" fill=\"#ddd\" stroke=\"#191511\" stroke-width=\"1.6\"></path><path d=\"M224 30 V36 H218 M300 30 V36 H306 M368 55 V61 H374 M368 102 V96 H374 M224 102 V96 H218 M312 55 V49 H306\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><path class=\"dimension-arc\" d=\"M218 30 Q206 66 218 102\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M218 102 Q296 114 374 102\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M306 30 Q319 42.5 306 55\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M306 55 Q340 65 374 55\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><g font-size=\"13\" fill=\"#191511\" text-anchor=\"middle\" font-family=\"inherit\"><text x=\"189\" y=\"71.5\">7.2cm</text><text x=\"336\" y=\"45.5\">2.5cm</text><text x=\"340\" y=\"79\">6.8cm</text><text x=\"296\" y=\"126\">15.6cm</text></g></svg></div>",
        "answer": "95.32cm²",
        "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-28-part2-original\"><p>전체 직사각형의 넓이는 15.6×7.2=112.32cm²입니다.</p><p>오른쪽 위에서 빠진 직사각형의 넓이는 6.8×2.5=17cm²입니다.</p><p>따라서 ㄱ자 도형의 넓이는 112.32−17=<strong>95.32cm²</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-28-part2-original\" data-pool-index=\"2\"><p>다음 도형의 넓이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:260px;height:auto;margin:.3em auto\" viewBox=\"168 15 222 120\" role=\"img\" aria-label=\"전체 가로 16.2cm, 세로 7.8cm이고 오른쪽 위에서 가로 9.6cm, 세로 4.5cm가 빠진 ㄱ자 도형\"><path d=\"M218 30 H284 V75 H380 V108 H218 Z\" fill=\"#ddd\" stroke=\"#191511\" stroke-width=\"1.6\"></path><path d=\"M224 30 V36 H218 M278 30 V36 H284 M374 75 V81 H380 M374 108 V102 H380 M224 108 V102 H218 M290 75 V69 H284\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><path class=\"dimension-arc\" d=\"M218 30 Q206 69 218 108\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M218 108 Q299 120 380 108\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M284 30 Q297 52.5 284 75\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><path class=\"dimension-arc\" d=\"M284 75 Q332 85 380 75\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><g font-size=\"13\" fill=\"#191511\" text-anchor=\"middle\" font-family=\"inherit\"><text x=\"189\" y=\"74.5\">7.8cm</text><text x=\"314\" y=\"55.5\">4.5cm</text><text x=\"332\" y=\"99\">9.6cm</text><text x=\"299\" y=\"132\">16.2cm</text></g></svg></div>",
        "answer": "83.16cm²",
        "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-28-part2-original\"><p>전체 직사각형의 넓이는 16.2×7.8=126.36cm²입니다.</p><p>오른쪽 위에서 빠진 직사각형의 넓이는 9.6×4.5=43.2cm²입니다.</p><p>따라서 ㄱ자 도형의 넓이는 126.36−43.2=<strong>83.16cm²</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ]
  },
  "5-2-u6-practice-58-original": {
    "easy": [
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-58-original\" data-pool-index=\"0\"><p>빨간 공 2개, 파란 공 3개, 노란 공 몇 개가 들어 있는 주머니에서 한 개의 공을 꺼낼 때, 빨간 공일 가능성을 수로 나타내면 1/3이라고 한다. 이때, 노란 공의 개수를 구하여라.</p></div>",
        "answer": "1개",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-58-original\"><p>빨간 공 2개가 전체 공의 1/3이므로 전체 공은 2÷(1/3)=6개입니다.</p><p>빨간 공과 파란 공을 빼면 노란 공은 6−2−3=<strong>1개</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-58-original\" data-pool-index=\"1\"><p>빨간 공 3개, 파란 공 4개, 노란 공 몇 개가 들어 있는 주머니에서 한 개의 공을 꺼낼 때, 빨간 공일 가능성을 수로 나타내면 1/3이라고 한다. 이때, 노란 공의 개수를 구하여라.</p></div>",
        "answer": "2개",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-58-original\"><p>빨간 공 3개가 전체 공의 1/3이므로 전체 공은 3÷(1/3)=9개입니다.</p><p>빨간 공과 파란 공을 빼면 노란 공은 9−3−4=<strong>2개</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-58-original\" data-pool-index=\"2\"><p>빨간 공 2개, 파란 공 3개, 노란 공 몇 개가 들어 있는 주머니에서 한 개의 공을 꺼낼 때, 빨간 공일 가능성을 수로 나타내면 1/4라고 한다. 이때, 노란 공의 개수를 구하여라.</p></div>",
        "answer": "3개",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-58-original\"><p>빨간 공 2개가 전체 공의 1/4이므로 전체 공은 2÷(1/4)=8개입니다.</p><p>빨간 공과 파란 공을 빼면 노란 공은 8−2−3=<strong>3개</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ],
    "hard": [
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-58-original\" data-pool-index=\"0\"><p>빨간 공 5개, 파란 공 6개, 흰 공 3개, 노란 공 몇 개가 들어 있는 주머니에서 한 개의 공을 꺼낼 때, 빨간 공일 가능성을 수로 나타내면 1/6이라고 한다. 이때, 노란 공의 개수를 구하여라.</p></div>",
        "answer": "16개",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-58-original\"><p>빨간 공 5개가 전체 공의 1/6이므로 전체 공은 5÷(1/6)=30개입니다.</p><p>빨간 공, 파란 공과 흰 공을 빼면 노란 공은 30−5−6−3=<strong>16개</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-58-original\" data-pool-index=\"1\"><p>빨간 공 6개, 파란 공 8개, 검은 공 5개, 노란 공 몇 개가 들어 있는 주머니에서 한 개의 공을 꺼낼 때, 빨간 공일 가능성을 수로 나타내면 2/9라고 한다. 이때, 노란 공의 개수를 구하여라.</p></div>",
        "answer": "8개",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-58-original\"><p>빨간 공 6개가 전체 공의 2/9이므로 전체 공은 6÷(2/9)=27개입니다.</p><p>빨간 공, 파란 공과 검은 공을 빼면 노란 공은 27−6−8−5=<strong>8개</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-58-original\" data-pool-index=\"2\"><p>빨간 공 7개, 파란 공 9개, 흰 공 4개, 노란 공 몇 개가 들어 있는 주머니에서 한 개의 공을 꺼낼 때, 빨간 공일 가능성을 수로 나타내면 7/30이라고 한다. 이때, 노란 공의 개수를 구하여라.</p></div>",
        "answer": "10개",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-58-original\"><p>빨간 공 7개가 전체 공의 7/30이므로 전체 공은 7÷(7/30)=30개입니다.</p><p>빨간 공, 파란 공과 흰 공을 빼면 노란 공은 30−7−9−4=<strong>10개</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ]
  },
  "5-2-u6-practice-59-original": {
    "hard": [
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-59-original\" data-pool-index=\"0\"><p>부모님과 형, 누나, 동생으로 이루어진 5명의 가족이 한 줄로 서서 사진을 찍을 때, 부모님이 이웃하지 않을 가능성을 수로 나타내어라.</p><svg style=\"display:block;width:100%;max-width:272px;height:auto;margin:.4em auto\" viewBox=\"0 0 272 125\" role=\"img\" aria-label=\"부모와 3명의 자녀로 이루어진 5명의 가족\"><g stroke=\"#191511\" stroke-width=\"1.5\" fill=\"#ddd\"><circle cx=\"30\" cy=\"20\" r=\"11\"/><path d=\"M18 33 Q30 27 42 33 L44 100 H16 Z\"/><path d=\"M23 100 v17 M37 100 v17\" fill=\"none\"/></g><g stroke=\"#191511\" stroke-width=\"1.5\" fill=\"#fff\"><circle cx=\"82\" cy=\"39\" r=\"11\"/><path d=\"M70 52 Q82 46 94 52 L96 100 H68 Z\"/><path d=\"M75 100 v17 M89 100 v17\" fill=\"none\"/></g><g stroke=\"#191511\" stroke-width=\"1.5\" fill=\"#fff\"><circle cx=\"134\" cy=\"39\" r=\"11\"/><path d=\"M122 52 Q134 46 146 52 L148 100 H120 Z\"/><path d=\"M127 100 v17 M141 100 v17\" fill=\"none\"/></g><g stroke=\"#191511\" stroke-width=\"1.5\" fill=\"#fff\"><circle cx=\"186\" cy=\"39\" r=\"11\"/><path d=\"M174 52 Q186 46 198 52 L200 100 H172 Z\"/><path d=\"M179 100 v17 M193 100 v17\" fill=\"none\"/></g><g stroke=\"#191511\" stroke-width=\"1.5\" fill=\"#ddd\"><circle cx=\"238\" cy=\"20\" r=\"11\"/><path d=\"M226 33 Q238 27 250 33 L252 100 H224 Z\"/><path d=\"M231 100 v17 M245 100 v17\" fill=\"none\"/></g></svg></div>",
        "answer": "3/5",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-59-original\"><p>다섯 사람이 서는 순서는 5×4×3×2×1=120가지입니다. 부모님이 이웃하는 경우는 부모님을 한 묶음으로 보아 4×3×2×1×2=48가지입니다.</p><p>부모님이 이웃하지 않는 경우는 120−48=72가지이므로 각 순서가 같은 가능성일 때 72/120=<strong>3/5</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-59-original\" data-pool-index=\"1\"><p>부모님과 자녀 4명으로 이루어진 6명의 가족이 한 줄로 서서 사진을 찍을 때, 부모님이 이웃하지 않을 가능성을 수로 나타내어라.</p><svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.4em auto\" viewBox=\"0 0 324 125\" role=\"img\" aria-label=\"부모와 4명의 자녀로 이루어진 6명의 가족\"><g stroke=\"#191511\" stroke-width=\"1.5\" fill=\"#ddd\"><circle cx=\"30\" cy=\"20\" r=\"11\"/><path d=\"M18 33 Q30 27 42 33 L44 100 H16 Z\"/><path d=\"M23 100 v17 M37 100 v17\" fill=\"none\"/></g><g stroke=\"#191511\" stroke-width=\"1.5\" fill=\"#fff\"><circle cx=\"82\" cy=\"39\" r=\"11\"/><path d=\"M70 52 Q82 46 94 52 L96 100 H68 Z\"/><path d=\"M75 100 v17 M89 100 v17\" fill=\"none\"/></g><g stroke=\"#191511\" stroke-width=\"1.5\" fill=\"#fff\"><circle cx=\"134\" cy=\"39\" r=\"11\"/><path d=\"M122 52 Q134 46 146 52 L148 100 H120 Z\"/><path d=\"M127 100 v17 M141 100 v17\" fill=\"none\"/></g><g stroke=\"#191511\" stroke-width=\"1.5\" fill=\"#fff\"><circle cx=\"186\" cy=\"39\" r=\"11\"/><path d=\"M174 52 Q186 46 198 52 L200 100 H172 Z\"/><path d=\"M179 100 v17 M193 100 v17\" fill=\"none\"/></g><g stroke=\"#191511\" stroke-width=\"1.5\" fill=\"#fff\"><circle cx=\"238\" cy=\"39\" r=\"11\"/><path d=\"M226 52 Q238 46 250 52 L252 100 H224 Z\"/><path d=\"M231 100 v17 M245 100 v17\" fill=\"none\"/></g><g stroke=\"#191511\" stroke-width=\"1.5\" fill=\"#ddd\"><circle cx=\"290\" cy=\"20\" r=\"11\"/><path d=\"M278 33 Q290 27 302 33 L304 100 H276 Z\"/><path d=\"M283 100 v17 M297 100 v17\" fill=\"none\"/></g></svg></div>",
        "answer": "2/3",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-59-original\"><p>여섯 사람이 서는 순서는 6×5×4×3×2×1=720가지입니다. 부모님이 이웃하는 경우는 부모님을 한 묶음으로 보아 5×4×3×2×1×2=240가지입니다.</p><p>부모님이 이웃하지 않는 경우는 720−240=480가지이므로 각 순서가 같은 가능성일 때 480/720=<strong>2/3</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-59-original\" data-pool-index=\"2\"><p>부모님과 자녀 5명으로 이루어진 7명의 가족이 한 줄로 서서 사진을 찍을 때, 부모님이 이웃하지 않을 가능성을 수로 나타내어라.</p><svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.4em auto\" viewBox=\"0 0 376 125\" role=\"img\" aria-label=\"부모와 5명의 자녀로 이루어진 7명의 가족\"><g stroke=\"#191511\" stroke-width=\"1.5\" fill=\"#ddd\"><circle cx=\"30\" cy=\"20\" r=\"11\"/><path d=\"M18 33 Q30 27 42 33 L44 100 H16 Z\"/><path d=\"M23 100 v17 M37 100 v17\" fill=\"none\"/></g><g stroke=\"#191511\" stroke-width=\"1.5\" fill=\"#fff\"><circle cx=\"82\" cy=\"39\" r=\"11\"/><path d=\"M70 52 Q82 46 94 52 L96 100 H68 Z\"/><path d=\"M75 100 v17 M89 100 v17\" fill=\"none\"/></g><g stroke=\"#191511\" stroke-width=\"1.5\" fill=\"#fff\"><circle cx=\"134\" cy=\"39\" r=\"11\"/><path d=\"M122 52 Q134 46 146 52 L148 100 H120 Z\"/><path d=\"M127 100 v17 M141 100 v17\" fill=\"none\"/></g><g stroke=\"#191511\" stroke-width=\"1.5\" fill=\"#fff\"><circle cx=\"186\" cy=\"39\" r=\"11\"/><path d=\"M174 52 Q186 46 198 52 L200 100 H172 Z\"/><path d=\"M179 100 v17 M193 100 v17\" fill=\"none\"/></g><g stroke=\"#191511\" stroke-width=\"1.5\" fill=\"#fff\"><circle cx=\"238\" cy=\"39\" r=\"11\"/><path d=\"M226 52 Q238 46 250 52 L252 100 H224 Z\"/><path d=\"M231 100 v17 M245 100 v17\" fill=\"none\"/></g><g stroke=\"#191511\" stroke-width=\"1.5\" fill=\"#fff\"><circle cx=\"290\" cy=\"39\" r=\"11\"/><path d=\"M278 52 Q290 46 302 52 L304 100 H276 Z\"/><path d=\"M283 100 v17 M297 100 v17\" fill=\"none\"/></g><g stroke=\"#191511\" stroke-width=\"1.5\" fill=\"#ddd\"><circle cx=\"342\" cy=\"20\" r=\"11\"/><path d=\"M330 33 Q342 27 354 33 L356 100 H328 Z\"/><path d=\"M335 100 v17 M349 100 v17\" fill=\"none\"/></g></svg></div>",
        "answer": "5/7",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-59-original\"><p>일곱 사람이 서는 순서는 7×6×5×4×3×2×1=5040가지입니다. 부모님이 이웃하는 경우는 부모님을 한 묶음으로 보아 6×5×4×3×2×1×2=1440가지입니다.</p><p>부모님이 이웃하지 않는 경우는 5040−1440=3600가지이므로 각 순서가 같은 가능성일 때 3600/5040=<strong>5/7</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ]
  },
  "5-2-u6-practice-6-original": {
    "easy": [
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-6-original\" data-pool-index=\"0\"><p>현수의 3회까지의 수학 성적은 76, 84, 90점이다. 4회째의 시험에서 몇 점의 점수를 받아야 평균 85점이 되겠는가?</p></div>",
        "answer": "90점",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-6-original\"><p>네 번의 평균이 85점이 되려면 총점이 85×4=340점이어야 합니다. 처음 세 번의 합은 76+84+90=250점입니다.</p><p>따라서 4회째 점수는 340−250=<strong>90점</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-6-original\" data-pool-index=\"1\"><p>현수의 3회까지의 수학 성적은 88, 92, 84점이다. 4회째의 시험에서 몇 점의 점수를 받아야 평균 90점이 되겠는가?</p></div>",
        "answer": "96점",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-6-original\"><p>네 번의 평균이 90점이 되려면 총점이 90×4=360점이어야 합니다. 처음 세 번의 합은 88+92+84=264점입니다.</p><p>따라서 4회째 점수는 360−264=<strong>96점</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-6-original\" data-pool-index=\"2\"><p>현수의 3회까지의 수학 성적은 70, 85, 78점이다. 4회째의 시험에서 몇 점의 점수를 받아야 평균 80점이 되겠는가?</p></div>",
        "answer": "87점",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-6-original\"><p>네 번의 평균이 80점이 되려면 총점이 80×4=320점이어야 합니다. 처음 세 번의 합은 70+85+78=233점입니다.</p><p>따라서 4회째 점수는 320−233=<strong>87점</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ],
    "hard": [
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-6-original\" data-pool-index=\"0\"><p>현수의 5회까지의 수학 성적은 92, 88, 95, 84, 90점이다. 6회째의 시험에서 몇 점의 점수를 받아야 평균 90.5점이 되겠는가?</p></div>",
        "answer": "94점",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-6-original\"><p>여섯 번의 평균이 90.5점이 되려면 총점이 90.5×6=543점이어야 합니다. 처음 다섯 번의 합은 92+88+95+84+90=449점입니다.</p><p>따라서 6회째 점수는 543−449=<strong>94점</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-6-original\" data-pool-index=\"1\"><p>현수의 5회까지의 수학 성적은 86, 90, 78, 94, 88점이다. 6회째의 시험에서 몇 점의 점수를 받아야 평균 88.5점이 되겠는가?</p></div>",
        "answer": "95점",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-6-original\"><p>여섯 번의 평균이 88.5점이 되려면 총점이 88.5×6=531점이어야 합니다. 처음 다섯 번의 합은 86+90+78+94+88=436점입니다.</p><p>따라서 6회째 점수는 531−436=<strong>95점</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-6-original\" data-pool-index=\"2\"><p>현수의 5회까지의 수학 성적은 91, 85, 97, 89, 92점이다. 6회째의 시험에서 몇 점의 점수를 받아야 평균 91점이 되겠는가?</p></div>",
        "answer": "92점",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-6-original\"><p>여섯 번의 평균이 91점이 되려면 총점이 91×6=546점이어야 합니다. 처음 다섯 번의 합은 91+85+97+89+92=454점입니다.</p><p>따라서 6회째 점수는 546−454=<strong>92점</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ]
  },
  "5-2-u6-practice-60-clarified-similar": {
    "easy": [
      {
        "prompt": "<div data-source-item-id=\"5-2-u6-practice-60-clarified-similar\" data-pool-index=\"0\"><p>두 사람이 가위바위보를 합니다. 두 사람 모두 가위와 바위 중 하나만 같은 가능성으로 서로 독립하여 낼 수 있을 때, 비기지 않고 승부가 결정될 가능성을 수로 나타내세요.</p></div>",
        "answer": "1/2",
        "solution": "<div data-source-answer=\"5-2-u6-practice-60-clarified-similar\"><p>두 사람이 낼 수 있는 모양의 조합은 2×2=4가지이고 모두 같은 가능성입니다. 비기는 경우는 가위와 가위, 바위와 바위인 2가지입니다. 승부가 결정되는 경우는 4−2=2가지이므로 구하는 가능성은 2/4=<strong>1/2</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div data-source-item-id=\"5-2-u6-practice-60-clarified-similar\" data-pool-index=\"1\"><p>두 사람이 가위바위보를 합니다. 민수는 가위와 바위 중 하나만, 영희는 바위와 보 중 하나만 같은 가능성으로 서로 독립하여 낼 수 있을 때, 비기지 않고 승부가 결정될 가능성을 수로 나타내세요.</p></div>",
        "answer": "3/4",
        "solution": "<div data-source-answer=\"5-2-u6-practice-60-clarified-similar\"><p>두 사람이 낼 수 있는 모양의 조합은 2×2=4가지이고 모두 같은 가능성입니다. 비기는 경우는 바위와 바위인 1가지입니다. 승부가 결정되는 경우는 4−1=3가지이므로 구하는 가능성은 <strong>3/4</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div data-source-item-id=\"5-2-u6-practice-60-clarified-similar\" data-pool-index=\"2\"><p>두 사람이 가위바위보를 합니다. 한 사람은 가위, 바위, 보 중 하나를, 다른 한 사람은 가위와 바위 중 하나만 같은 가능성으로 서로 독립하여 낼 수 있을 때, 비기지 않고 승부가 결정될 가능성을 수로 나타내세요.</p></div>",
        "answer": "2/3",
        "solution": "<div data-source-answer=\"5-2-u6-practice-60-clarified-similar\"><p>두 사람이 낼 수 있는 모양의 조합은 3×2=6가지이고 모두 같은 가능성입니다. 비기는 경우는 가위와 가위, 바위와 바위인 2가지입니다. 승부가 결정되는 경우는 6−2=4가지이므로 구하는 가능성은 4/6=<strong>2/3</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ],
    "hard": [
      {
        "prompt": "<div data-source-item-id=\"5-2-u6-practice-60-clarified-similar\" data-pool-index=\"0\"><p>세 사람이 가위바위보를 합니다. 각자 가위, 바위, 보 중 하나를 같은 가능성으로 서로 독립하여 낼 때, 비기지 않고 승부가 결정될 가능성을 수로 나타내세요. (모두 같은 모양이거나 가위, 바위, 보가 모두 나오면 비기는 것으로 합니다.)</p></div>",
        "answer": "2/3",
        "solution": "<div data-source-answer=\"5-2-u6-practice-60-clarified-similar\"><p>세 사람이 낼 수 있는 모양의 조합은 3×3×3=27가지이고 모두 같은 가능성입니다. 모두 같은 모양을 내는 3가지와 가위, 바위, 보가 모두 나오는 6가지는 승부가 결정되지 않습니다. 승부가 결정되는 경우는 27−3−6=18가지이므로 구하는 가능성은 <strong>2/3</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div data-source-item-id=\"5-2-u6-practice-60-clarified-similar\" data-pool-index=\"1\"><p>네 사람이 가위바위보를 합니다. 각자 가위, 바위, 보 중 하나를 같은 가능성으로 서로 독립하여 낼 때, 비기지 않고 승부가 결정될 가능성을 수로 나타내세요. (모두 같은 모양이거나 가위, 바위, 보가 모두 나오면 비기는 것으로 합니다.)</p></div>",
        "answer": "14/27",
        "solution": "<div data-source-answer=\"5-2-u6-practice-60-clarified-similar\"><p>네 사람이 낼 수 있는 모양의 조합은 3×3×3×3=81가지이고 모두 같은 가능성입니다. 모두 같은 모양을 내는 3가지와 가위, 바위, 보가 모두 나오는 36가지는 승부가 결정되지 않습니다. 승부가 결정되는 경우는 81−3−36=42가지이므로 구하는 가능성은 <strong>14/27</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div data-source-item-id=\"5-2-u6-practice-60-clarified-similar\" data-pool-index=\"2\"><p>두 사람이 가위바위보를 두 번 합니다. 각자 가위, 바위, 보 중 하나를 같은 가능성으로 서로 독립하여 낼 때, 두 번 모두 비기지 않고 승부가 결정될 가능성을 수로 나타내세요.</p></div>",
        "answer": "4/9",
        "solution": "<div data-source-answer=\"5-2-u6-practice-60-clarified-similar\"><p>한 번에 두 사람이 낼 수 있는 모양의 조합은 3×3=9가지이고, 비기는 3가지를 뺀 6가지에서 승부가 결정되므로 한 번에 승부가 결정될 가능성은 6/9=2/3입니다. 두 번 모두 승부가 결정되어야 하므로 2/3×2/3=<strong>4/9</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ]
  },
  "5-2-u6-practice-61-original": {
    "easy": [
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-61-original\" data-pool-index=\"0\"><p>다음 그림과 같이 A 주머니에는 흰 공 2개, 검은 공 1개가 들어 있고, B 주머니에는 흰 공 1개, 검은 공 2개가 들어 있다. A 주머니와 B 주머니에서 공을 각각 한 개씩 꺼낼 때, 하나는 흰 공이고 다른 하나는 검은 공일 가능성을 수로 나타내어라.</p><svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.4em auto\" viewBox=\"0 0 300 175\" role=\"img\" aria-label=\"A 주머니에는 흰 공 2개와 검은 공 1개, B 주머니에는 흰 공 1개와 검은 공 2개\"><g transform=\"translate(10 5)\"><path d=\"M43 29 Q30 11 45 14 Q60 7 70 14 Q80 7 95 14 Q110 11 97 29 Q130 49 125 103 Q121 145 70 145 Q19 145 15 103 Q10 49 43 29 Z\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><path d=\"M43 29 Q70 36 97 29\" fill=\"none\" stroke=\"#191511\"/><circle cx=\"37\" cy=\"80\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"80\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"80\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><text x=\"70\" y=\"164\" text-anchor=\"middle\" font-size=\"16\" font-family=\"inherit\">〈A〉</text></g><g transform=\"translate(160 5)\"><path d=\"M43 29 Q30 11 45 14 Q60 7 70 14 Q80 7 95 14 Q110 11 97 29 Q130 49 125 103 Q121 145 70 145 Q19 145 15 103 Q10 49 43 29 Z\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><path d=\"M43 29 Q70 36 97 29\" fill=\"none\" stroke=\"#191511\"/><circle cx=\"37\" cy=\"80\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"80\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"80\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><text x=\"70\" y=\"164\" text-anchor=\"middle\" font-size=\"16\" font-family=\"inherit\">〈B〉</text></g></svg></div>",
        "answer": "5/9",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-61-original\"><p>A에서 흰 공, B에서 검은 공을 뽑을 가능성은 2/3×2/3=4/9입니다. A에서 검은 공, B에서 흰 공을 뽑을 가능성은 1/3×1/3=1/9입니다.</p><p>두 경우를 더하면 4/9+1/9=<strong>5/9</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-61-original\" data-pool-index=\"1\"><p>다음 그림과 같이 A 주머니에는 흰 공 1개, 검은 공 2개가 들어 있고, B 주머니에는 흰 공 3개, 검은 공 1개가 들어 있다. A 주머니와 B 주머니에서 공을 각각 한 개씩 꺼낼 때, 하나는 흰 공이고 다른 하나는 검은 공일 가능성을 수로 나타내어라.</p><svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.4em auto\" viewBox=\"0 0 300 175\" role=\"img\" aria-label=\"A 주머니에는 흰 공 1개와 검은 공 2개, B 주머니에는 흰 공 3개와 검은 공 1개\"><g transform=\"translate(10 5)\"><path d=\"M43 29 Q30 11 45 14 Q60 7 70 14 Q80 7 95 14 Q110 11 97 29 Q130 49 125 103 Q121 145 70 145 Q19 145 15 103 Q10 49 43 29 Z\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><path d=\"M43 29 Q70 36 97 29\" fill=\"none\" stroke=\"#191511\"/><circle cx=\"37\" cy=\"80\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"80\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"80\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><text x=\"70\" y=\"164\" text-anchor=\"middle\" font-size=\"16\" font-family=\"inherit\">〈A〉</text></g><g transform=\"translate(160 5)\"><path d=\"M43 29 Q30 11 45 14 Q60 7 70 14 Q80 7 95 14 Q110 11 97 29 Q130 49 125 103 Q121 145 70 145 Q19 145 15 103 Q10 49 43 29 Z\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><path d=\"M43 29 Q70 36 97 29\" fill=\"none\" stroke=\"#191511\"/><circle cx=\"37\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"37\" cy=\"92\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><text x=\"70\" y=\"164\" text-anchor=\"middle\" font-size=\"16\" font-family=\"inherit\">〈B〉</text></g></svg></div>",
        "answer": "7/12",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-61-original\"><p>A에서 흰 공, B에서 검은 공을 뽑을 가능성은 1/3×1/4=1/12입니다. A에서 검은 공, B에서 흰 공을 뽑을 가능성은 2/3×3/4=6/12입니다.</p><p>두 경우를 더하면 1/12+6/12=<strong>7/12</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-61-original\" data-pool-index=\"2\"><p>다음 그림과 같이 A 주머니에는 흰 공 3개, 검은 공 1개가 들어 있고, B 주머니에는 흰 공 2개, 검은 공 2개가 들어 있다. A 주머니와 B 주머니에서 공을 각각 한 개씩 꺼낼 때, 하나는 흰 공이고 다른 하나는 검은 공일 가능성을 수로 나타내어라.</p><svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.4em auto\" viewBox=\"0 0 300 175\" role=\"img\" aria-label=\"A 주머니에는 흰 공 3개와 검은 공 1개, B 주머니에는 흰 공 2개와 검은 공 2개\"><g transform=\"translate(10 5)\"><path d=\"M43 29 Q30 11 45 14 Q60 7 70 14 Q80 7 95 14 Q110 11 97 29 Q130 49 125 103 Q121 145 70 145 Q19 145 15 103 Q10 49 43 29 Z\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><path d=\"M43 29 Q70 36 97 29\" fill=\"none\" stroke=\"#191511\"/><circle cx=\"37\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"37\" cy=\"92\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><text x=\"70\" y=\"164\" text-anchor=\"middle\" font-size=\"16\" font-family=\"inherit\">〈A〉</text></g><g transform=\"translate(160 5)\"><path d=\"M43 29 Q30 11 45 14 Q60 7 70 14 Q80 7 95 14 Q110 11 97 29 Q130 49 125 103 Q121 145 70 145 Q19 145 15 103 Q10 49 43 29 Z\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><path d=\"M43 29 Q70 36 97 29\" fill=\"none\" stroke=\"#191511\"/><circle cx=\"37\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"62\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"37\" cy=\"92\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><text x=\"70\" y=\"164\" text-anchor=\"middle\" font-size=\"16\" font-family=\"inherit\">〈B〉</text></g></svg></div>",
        "answer": "1/2",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-61-original\"><p>A에서 흰 공, B에서 검은 공을 뽑을 가능성은 3/4×2/4=6/16입니다. A에서 검은 공, B에서 흰 공을 뽑을 가능성은 1/4×2/4=2/16입니다.</p><p>두 경우를 더하면 6/16+2/16=8/16=<strong>1/2</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ],
    "hard": [
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-61-original\" data-pool-index=\"0\"><p>다음 그림과 같이 A 주머니에는 흰 공 5개, 검은 공 3개가 들어 있고, B 주머니에는 흰 공 4개, 검은 공 5개가 들어 있다. A 주머니와 B 주머니에서 공을 각각 한 개씩 꺼낼 때, 하나는 흰 공이고 다른 하나는 검은 공일 가능성을 수로 나타내어라.</p><svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.4em auto\" viewBox=\"0 0 300 175\" role=\"img\" aria-label=\"A 주머니에는 흰 공 5개와 검은 공 3개, B 주머니에는 흰 공 4개와 검은 공 5개\"><g transform=\"translate(10 5)\"><path d=\"M43 29 Q30 11 45 14 Q60 7 70 14 Q80 7 95 14 Q110 11 97 29 Q130 49 125 103 Q121 145 70 145 Q19 145 15 103 Q10 49 43 29 Z\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><path d=\"M43 29 Q70 36 97 29\" fill=\"none\" stroke=\"#191511\"/><circle cx=\"37\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"37\" cy=\"92\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"92\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"92\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"37\" cy=\"122\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"122\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><text x=\"70\" y=\"164\" text-anchor=\"middle\" font-size=\"16\" font-family=\"inherit\">〈A〉</text></g><g transform=\"translate(160 5)\"><path d=\"M43 29 Q30 11 45 14 Q60 7 70 14 Q80 7 95 14 Q110 11 97 29 Q130 49 125 103 Q121 145 70 145 Q19 145 15 103 Q10 49 43 29 Z\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><path d=\"M43 29 Q70 36 97 29\" fill=\"none\" stroke=\"#191511\"/><circle cx=\"37\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"37\" cy=\"92\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"92\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"92\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"37\" cy=\"122\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"122\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"122\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><text x=\"70\" y=\"164\" text-anchor=\"middle\" font-size=\"16\" font-family=\"inherit\">〈B〉</text></g></svg></div>",
        "answer": "37/72",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-61-original\"><p>A에서 흰 공, B에서 검은 공을 뽑을 가능성은 5/8×5/9=25/72입니다. A에서 검은 공, B에서 흰 공을 뽑을 가능성은 3/8×4/9=12/72입니다.</p><p>두 경우를 더하면 25/72+12/72=<strong>37/72</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-61-original\" data-pool-index=\"1\"><p>다음 그림과 같이 A 주머니에는 흰 공 4개, 검은 공 5개가 들어 있고, B 주머니에는 흰 공 6개, 검은 공 3개가 들어 있다. A 주머니와 B 주머니에서 공을 각각 한 개씩 꺼낼 때, 하나는 흰 공이고 다른 하나는 검은 공일 가능성을 수로 나타내어라.</p><svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.4em auto\" viewBox=\"0 0 300 175\" role=\"img\" aria-label=\"A 주머니에는 흰 공 4개와 검은 공 5개, B 주머니에는 흰 공 6개와 검은 공 3개\"><g transform=\"translate(10 5)\"><path d=\"M43 29 Q30 11 45 14 Q60 7 70 14 Q80 7 95 14 Q110 11 97 29 Q130 49 125 103 Q121 145 70 145 Q19 145 15 103 Q10 49 43 29 Z\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><path d=\"M43 29 Q70 36 97 29\" fill=\"none\" stroke=\"#191511\"/><circle cx=\"37\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"37\" cy=\"92\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"92\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"92\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"37\" cy=\"122\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"122\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"122\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><text x=\"70\" y=\"164\" text-anchor=\"middle\" font-size=\"16\" font-family=\"inherit\">〈A〉</text></g><g transform=\"translate(160 5)\"><path d=\"M43 29 Q30 11 45 14 Q60 7 70 14 Q80 7 95 14 Q110 11 97 29 Q130 49 125 103 Q121 145 70 145 Q19 145 15 103 Q10 49 43 29 Z\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><path d=\"M43 29 Q70 36 97 29\" fill=\"none\" stroke=\"#191511\"/><circle cx=\"37\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"37\" cy=\"92\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"92\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"92\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"37\" cy=\"122\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"122\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"122\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><text x=\"70\" y=\"164\" text-anchor=\"middle\" font-size=\"16\" font-family=\"inherit\">〈B〉</text></g></svg></div>",
        "answer": "14/27",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-61-original\"><p>A에서 흰 공, B에서 검은 공을 뽑을 가능성은 4/9×3/9=12/81입니다. A에서 검은 공, B에서 흰 공을 뽑을 가능성은 5/9×6/9=30/81입니다.</p><p>두 경우를 더하면 12/81+30/81=42/81=<strong>14/27</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-61-original\" data-pool-index=\"2\"><p>다음 그림과 같이 A 주머니에는 흰 공 6개, 검은 공 2개가 들어 있고, B 주머니에는 흰 공 3개, 검은 공 5개가 들어 있다. A 주머니와 B 주머니에서 공을 각각 한 개씩 꺼낼 때, 하나는 흰 공이고 다른 하나는 검은 공일 가능성을 수로 나타내어라.</p><svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.4em auto\" viewBox=\"0 0 300 175\" role=\"img\" aria-label=\"A 주머니에는 흰 공 6개와 검은 공 2개, B 주머니에는 흰 공 3개와 검은 공 5개\"><g transform=\"translate(10 5)\"><path d=\"M43 29 Q30 11 45 14 Q60 7 70 14 Q80 7 95 14 Q110 11 97 29 Q130 49 125 103 Q121 145 70 145 Q19 145 15 103 Q10 49 43 29 Z\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><path d=\"M43 29 Q70 36 97 29\" fill=\"none\" stroke=\"#191511\"/><circle cx=\"37\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"37\" cy=\"92\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"92\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"92\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"37\" cy=\"122\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"122\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><text x=\"70\" y=\"164\" text-anchor=\"middle\" font-size=\"16\" font-family=\"inherit\">〈A〉</text></g><g transform=\"translate(160 5)\"><path d=\"M43 29 Q30 11 45 14 Q60 7 70 14 Q80 7 95 14 Q110 11 97 29 Q130 49 125 103 Q121 145 70 145 Q19 145 15 103 Q10 49 43 29 Z\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><path d=\"M43 29 Q70 36 97 29\" fill=\"none\" stroke=\"#191511\"/><circle cx=\"37\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"37\" cy=\"92\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"92\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"92\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"37\" cy=\"122\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"122\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><text x=\"70\" y=\"164\" text-anchor=\"middle\" font-size=\"16\" font-family=\"inherit\">〈B〉</text></g></svg></div>",
        "answer": "9/16",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-61-original\"><p>A에서 흰 공, B에서 검은 공을 뽑을 가능성은 6/8×5/8=30/64입니다. A에서 검은 공, B에서 흰 공을 뽑을 가능성은 2/8×3/8=6/64입니다.</p><p>두 경우를 더하면 30/64+6/64=36/64=<strong>9/16</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ]
  },
  "5-2-u6-practice-62-original": {
    "easy": [
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-62-original\" data-pool-index=\"0\"><p>1, 2, 3, 4의 숫자가 각각 적힌 네 장의 카드 중에서 두 장을 뽑아 두 자리의 자연수를 만들 때, 3의 배수일 가능성을 수로 나타내어라.</p></div>",
        "answer": "1/3",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-62-original\"><p>두 장을 순서 있게 놓는 방법은 4×3=12가지입니다. 두 자리 수가 3의 배수이려면 각 자리 숫자의 합이 3의 배수여야 합니다.</p><p>조건에 맞는 카드 묶음은 1·2, 2·4의 2가지이며 각각 2×1=2가지 수를 만듭니다. 따라서 4/12=<strong>1/3</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-62-original\" data-pool-index=\"1\"><p>1, 2, 3, 4, 5의 숫자가 각각 적힌 다섯 장의 카드 중에서 두 장을 뽑아 두 자리의 자연수를 만들 때, 3의 배수일 가능성을 수로 나타내어라.</p></div>",
        "answer": "2/5",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-62-original\"><p>두 장을 순서 있게 놓는 방법은 5×4=20가지입니다. 두 자리 수가 3의 배수이려면 각 자리 숫자의 합이 3의 배수여야 합니다.</p><p>조건에 맞는 카드 묶음은 1·2, 1·5, 2·4, 4·5의 4가지이며 각각 2×1=2가지 수를 만듭니다. 따라서 8/20=<strong>2/5</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-62-original\" data-pool-index=\"2\"><p>2, 3, 5, 6의 숫자가 각각 적힌 네 장의 카드 중에서 두 장을 뽑아 두 자리의 자연수를 만들 때, 3의 배수일 가능성을 수로 나타내어라.</p></div>",
        "answer": "1/6",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-62-original\"><p>두 장을 순서 있게 놓는 방법은 4×3=12가지입니다. 두 자리 수가 3의 배수이려면 각 자리 숫자의 합이 3의 배수여야 합니다.</p><p>조건에 맞는 카드 묶음은 3·6의 1가지이며 각각 2×1=2가지 수를 만듭니다. 따라서 2/12=<strong>1/6</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ],
    "hard": [
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-62-original\" data-pool-index=\"0\"><p>1, 2, 3, 4, 5의 숫자가 각각 적힌 다섯 장의 카드 중에서 세 장을 뽑아 세 자리의 자연수를 만들 때, 3의 배수일 가능성을 수로 나타내어라.</p></div>",
        "answer": "2/5",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-62-original\"><p>세 장을 순서 있게 놓는 방법은 5×4×3=60가지입니다. 세 자리 수가 3의 배수이려면 각 자리 숫자의 합이 3의 배수여야 합니다.</p><p>조건에 맞는 카드 묶음은 1·2·3, 1·3·5, 2·3·4, 3·4·5의 4가지이며 각각 3×2×1=6가지 수를 만듭니다. 따라서 24/60=<strong>2/5</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-62-original\" data-pool-index=\"1\"><p>1, 2, 3, 4, 5의 숫자가 각각 적힌 다섯 장의 카드 중에서 네 장을 뽑아 네 자리의 자연수를 만들 때, 3의 배수일 가능성을 수로 나타내어라.</p></div>",
        "answer": "1/5",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-62-original\"><p>네 장을 순서 있게 놓는 방법은 5×4×3×2=120가지입니다. 네 자리 수가 3의 배수이려면 각 자리 숫자의 합이 3의 배수여야 합니다.</p><p>조건에 맞는 카드 묶음은 1·2·4·5의 1가지이며 각각 4×3×2×1=24가지 수를 만듭니다. 따라서 24/120=<strong>1/5</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-62-original\" data-pool-index=\"2\"><p>1, 2, 3, 4, 5, 7의 숫자가 각각 적힌 여섯 장의 카드 중에서 세 장을 뽑아 세 자리의 자연수를 만들 때, 3의 배수일 가능성을 수로 나타내어라.</p></div>",
        "answer": "7/20",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-62-original\"><p>세 장을 순서 있게 놓는 방법은 6×5×4=120가지입니다. 세 자리 수가 3의 배수이려면 각 자리 숫자의 합이 3의 배수여야 합니다.</p><p>조건에 맞는 카드 묶음은 1·2·3, 1·3·5, 1·4·7, 2·3·4, 2·3·7, 3·4·5, 3·5·7의 7가지이며 각각 3×2×1=6가지 수를 만듭니다. 따라서 42/120=<strong>7/20</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ]
  },
  "5-2-u6-practice-63-original": {
    "easy": [
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-63-original\" data-pool-index=\"0\"><p>수학 시험에서 ○, ×를 표시하는 문제가 3문제 출제되었다. 지수가 무심코 3문제에 ○, ×를 표시할 때, 적어도 두 문제 이상 맞힐 가능성을 수로 나타내어라.</p></div>",
        "answer": "1/2",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-63-original\"><p>3문제의 정오 결과는 모두 2×2×2=8가지입니다.</p><p>3문제를 모두 맞히는 경우는 1가지, 2문제를 맞히는 경우는 틀린 한 문제를 고르는 경우와 같으므로 3가지입니다. 합하면 4가지이므로 적어도 2문제를 맞히는 가능성은 4/8=<strong>1/2</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-63-original\" data-pool-index=\"1\"><p>수학 시험에서 ○, ×를 표시하는 문제가 3문제 출제되었다. 지수가 무심코 3문제에 ○, ×를 표시할 때, 적어도 한 문제 이상 맞힐 가능성을 수로 나타내어라.</p></div>",
        "answer": "7/8",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-63-original\"><p>3문제의 정오 결과는 모두 2×2×2=8가지입니다.</p><p>3문제를 모두 맞히는 경우는 1가지, 2문제를 맞히는 경우는 틀린 한 문제를 고르는 경우와 같으므로 3가지, 1문제를 맞히는 경우는 틀린 두 문제를 고르는 경우와 같으므로 3×2÷(2×1)=3가지입니다. 합하면 7가지이므로 가능성은 <strong>7/8</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-63-original\" data-pool-index=\"2\"><p>수학 시험에서 ○, ×를 표시하는 문제가 2문제 출제되었다. 지수가 무심코 2문제에 ○, ×를 표시할 때, 적어도 한 문제 이상 맞힐 가능성을 수로 나타내어라.</p></div>",
        "answer": "3/4",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-63-original\"><p>2문제의 정오 결과는 모두 2×2=4가지입니다.</p><p>2문제를 모두 맞히는 경우는 1가지, 1문제를 맞히는 경우는 틀린 한 문제를 고르는 경우와 같으므로 2가지입니다. 합하면 3가지이므로 가능성은 <strong>3/4</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ],
    "hard": [
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-63-original\" data-pool-index=\"0\"><p>수학 시험에서 ○, ×를 표시하는 문제가 5문제 출제되었다. 지수가 무심코 5문제에 ○, ×를 표시할 때, 적어도 두 문제 이상 맞힐 가능성을 수로 나타내어라.</p></div>",
        "answer": "13/16",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-63-original\"><p>5문제의 정오 결과는 모두 2×2×2×2×2=32가지입니다.</p><p>5문제를 모두 맞히는 경우는 1가지, 4문제를 맞히는 경우는 틀린 한 문제를 고르는 경우와 같으므로 5가지, 3문제를 맞히는 경우는 틀린 두 문제를 고르는 경우와 같으므로 5×4÷(2×1)=10가지, 2문제를 맞히는 경우는 틀린 세 문제를 고르는 경우와 같으므로 5×4×3÷(3×2×1)=10가지입니다. 합하면 26가지이므로 적어도 2문제를 맞히는 가능성은 26/32=<strong>13/16</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-63-original\" data-pool-index=\"1\"><p>수학 시험에서 ○, ×를 표시하는 문제가 5문제 출제되었다. 지수가 무심코 5문제에 ○, ×를 표시할 때, 적어도 네 문제 이상 맞힐 가능성을 수로 나타내어라.</p></div>",
        "answer": "3/16",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-63-original\"><p>5문제의 정오 결과는 모두 2×2×2×2×2=32가지입니다.</p><p>5문제를 모두 맞히는 경우는 1가지, 4문제를 맞히는 경우는 틀린 한 문제를 고르는 경우와 같으므로 5가지입니다. 합하면 6가지이므로 적어도 4문제를 맞히는 가능성은 6/32=<strong>3/16</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-63-original\" data-pool-index=\"2\"><p>수학 시험에서 ○, ×를 표시하는 문제가 6문제 출제되었다. 지수가 무심코 6문제에 ○, ×를 표시할 때, 적어도 세 문제 이상 맞힐 가능성을 수로 나타내어라.</p></div>",
        "answer": "21/32",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-63-original\"><p>6문제의 정오 결과는 모두 2×2×2×2×2×2=64가지입니다.</p><p>6문제를 모두 맞히는 경우는 1가지, 5문제를 맞히는 경우는 틀린 한 문제를 고르는 경우와 같으므로 6가지, 4문제를 맞히는 경우는 틀린 두 문제를 고르는 경우와 같으므로 6×5÷(2×1)=15가지, 3문제를 맞히는 경우는 틀린 세 문제를 고르는 경우와 같으므로 6×5×4÷(3×2×1)=20가지입니다. 합하면 42가지이므로 적어도 3문제를 맞히는 가능성은 42/64=<strong>21/32</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ]
  },
  "5-2-u6-practice-64-clarified-similar": {
    "easy": [
      {
        "prompt": "<div data-source-item-id=\"5-2-u6-practice-64-clarified-similar\" data-pool-index=\"0\"><p>그림의 격자선을 따라 그릴 수 있는 모든 직사각형(정사각형 포함) 중 하나를 같은 가능성으로 고를 때, 고른 도형이 정사각형일 가능성을 수로 나타내세요.</p><svg viewBox=\"0 0 128 128\" role=\"img\" aria-label=\"가로 2칸, 세로 2칸의 정사각형 격자\" style=\"display:block;width:100%;max-width:128px;height:auto;margin:5px auto\" xmlns=\"http://www.w3.org/2000/svg\"><g fill=\"none\" stroke=\"#191511\" stroke-width=\"1.5\"><path d=\"M24 24 H104 V104 H24 Z M64 24 V104 M24 64 H104\"/></g></svg></div>",
        "answer": "5/9",
        "solution": "<div data-source-answer=\"5-2-u6-practice-64-clarified-similar\"><p>직사각형은 세로선 3개 중 2개와 가로선 3개 중 2개를 골라 정합니다. 따라서 3×3=9개입니다.</p><p>정사각형은 한 변이 한 칸인 것이 2×2=4개, 한 변이 두 칸인 것이 1×1=1개이므로 모두 5개입니다.</p><p>각 직사각형을 같은 가능성으로 고르므로 구하는 가능성은 <b>5/9</b>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div data-source-item-id=\"5-2-u6-practice-64-clarified-similar\" data-pool-index=\"1\"><p>그림의 격자선을 따라 그릴 수 있는 모든 직사각형(정사각형 포함) 중 하나를 같은 가능성으로 고를 때, 고른 도형이 정사각형일 가능성을 수로 나타내세요.</p><svg viewBox=\"0 0 168 128\" role=\"img\" aria-label=\"가로 3칸, 세로 2칸의 정사각형 격자\" style=\"display:block;width:100%;max-width:168px;height:auto;margin:5px auto\" xmlns=\"http://www.w3.org/2000/svg\"><g fill=\"none\" stroke=\"#191511\" stroke-width=\"1.5\"><path d=\"M24 24 H144 V104 H24 Z M64 24 V104 M104 24 V104 M24 64 H144\"/></g></svg></div>",
        "answer": "4/9",
        "solution": "<div data-source-answer=\"5-2-u6-practice-64-clarified-similar\"><p>직사각형은 세로선 4개 중 2개와 가로선 3개 중 2개를 골라 정합니다. 따라서 6×3=18개입니다.</p><p>정사각형은 한 변이 한 칸인 것이 3×2=6개, 한 변이 두 칸인 것이 2×1=2개이므로 모두 8개입니다.</p><p>각 직사각형을 같은 가능성으로 고르므로 구하는 가능성은 8/18=<b>4/9</b>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div data-source-item-id=\"5-2-u6-practice-64-clarified-similar\" data-pool-index=\"2\"><p>그림의 격자선을 따라 그릴 수 있는 모든 직사각형(정사각형 포함) 중 하나를 같은 가능성으로 고를 때, 고른 도형이 정사각형일 가능성을 수로 나타내세요.</p><svg viewBox=\"0 0 168 88\" role=\"img\" aria-label=\"가로 3칸, 세로 1칸의 정사각형 격자\" style=\"display:block;width:100%;max-width:168px;height:auto;margin:5px auto\" xmlns=\"http://www.w3.org/2000/svg\"><g fill=\"none\" stroke=\"#191511\" stroke-width=\"1.5\"><path d=\"M24 24 H144 V64 H24 Z M64 24 V64 M104 24 V64\"/></g></svg></div>",
        "answer": "1/2",
        "solution": "<div data-source-answer=\"5-2-u6-practice-64-clarified-similar\"><p>직사각형은 세로선 4개 중 2개와 가로선 2개 중 2개를 골라 정합니다. 따라서 6×1=6개입니다.</p><p>정사각형은 한 변이 한 칸인 것이 3×1=3개이므로 모두 3개입니다.</p><p>각 직사각형을 같은 가능성으로 고르므로 구하는 가능성은 3/6=<b>1/2</b>입니다.</p></div>",
        "answerVisual": ""
      }
    ],
    "hard": [
      {
        "prompt": "<div data-source-item-id=\"5-2-u6-practice-64-clarified-similar\" data-pool-index=\"0\"><p>그림의 격자선을 따라 그릴 수 있는 모든 직사각형(정사각형 포함) 중 하나를 같은 가능성으로 고를 때, 고른 도형이 정사각형일 가능성을 수로 나타내세요.</p><svg viewBox=\"0 0 248 168\" role=\"img\" aria-label=\"가로 5칸, 세로 3칸의 정사각형 격자\" style=\"display:block;width:100%;max-width:248px;height:auto;margin:5px auto\" xmlns=\"http://www.w3.org/2000/svg\"><g fill=\"none\" stroke=\"#191511\" stroke-width=\"1.5\"><path d=\"M24 24 H224 V144 H24 Z M64 24 V144 M104 24 V144 M144 24 V144 M184 24 V144 M24 64 H224 M24 104 H224\"/></g></svg></div>",
        "answer": "13/45",
        "solution": "<div data-source-answer=\"5-2-u6-practice-64-clarified-similar\"><p>직사각형은 세로선 6개 중 2개와 가로선 4개 중 2개를 골라 정합니다. 따라서 15×6=90개입니다.</p><p>정사각형은 한 변이 한 칸인 것이 5×3=15개, 한 변이 두 칸인 것이 4×2=8개, 한 변이 세 칸인 것이 3×1=3개이므로 모두 26개입니다.</p><p>각 직사각형을 같은 가능성으로 고르므로 구하는 가능성은 26/90=<b>13/45</b>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div data-source-item-id=\"5-2-u6-practice-64-clarified-similar\" data-pool-index=\"1\"><p>그림의 격자선을 따라 그릴 수 있는 모든 직사각형(정사각형 포함) 중 하나를 같은 가능성으로 고를 때, 고른 도형이 정사각형일 가능성을 수로 나타내세요.</p><svg viewBox=\"0 0 208 208\" role=\"img\" aria-label=\"가로 4칸, 세로 4칸의 정사각형 격자\" style=\"display:block;width:100%;max-width:208px;height:auto;margin:5px auto\" xmlns=\"http://www.w3.org/2000/svg\"><g fill=\"none\" stroke=\"#191511\" stroke-width=\"1.5\"><path d=\"M24 24 H184 V184 H24 Z M64 24 V184 M104 24 V184 M144 24 V184 M24 64 H184 M24 104 H184 M24 144 H184\"/></g></svg></div>",
        "answer": "3/10",
        "solution": "<div data-source-answer=\"5-2-u6-practice-64-clarified-similar\"><p>직사각형은 세로선 5개 중 2개와 가로선 5개 중 2개를 골라 정합니다. 따라서 10×10=100개입니다.</p><p>정사각형은 한 변이 한 칸인 것이 4×4=16개, 한 변이 두 칸인 것이 3×3=9개, 한 변이 세 칸인 것이 2×2=4개, 한 변이 네 칸인 것이 1×1=1개이므로 모두 30개입니다.</p><p>각 직사각형을 같은 가능성으로 고르므로 구하는 가능성은 30/100=<b>3/10</b>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div data-source-item-id=\"5-2-u6-practice-64-clarified-similar\" data-pool-index=\"2\"><p>그림의 격자선을 따라 그릴 수 있는 모든 직사각형(정사각형 포함) 중 하나를 같은 가능성으로 고를 때, 고른 도형이 정사각형일 가능성을 수로 나타내세요.</p><svg viewBox=\"0 0 248 208\" role=\"img\" aria-label=\"가로 5칸, 세로 4칸의 정사각형 격자\" style=\"display:block;width:100%;max-width:248px;height:auto;margin:5px auto\" xmlns=\"http://www.w3.org/2000/svg\"><g fill=\"none\" stroke=\"#191511\" stroke-width=\"1.5\"><path d=\"M24 24 H224 V184 H24 Z M64 24 V184 M104 24 V184 M144 24 V184 M184 24 V184 M24 64 H224 M24 104 H224 M24 144 H224\"/></g></svg></div>",
        "answer": "4/15",
        "solution": "<div data-source-answer=\"5-2-u6-practice-64-clarified-similar\"><p>직사각형은 세로선 6개 중 2개와 가로선 5개 중 2개를 골라 정합니다. 따라서 15×10=150개입니다.</p><p>정사각형은 한 변이 한 칸인 것이 5×4=20개, 한 변이 두 칸인 것이 4×3=12개, 한 변이 세 칸인 것이 3×2=6개, 한 변이 네 칸인 것이 2×1=2개이므로 모두 40개입니다.</p><p>각 직사각형을 같은 가능성으로 고르므로 구하는 가능성은 40/150=<b>4/15</b>입니다.</p></div>",
        "answerVisual": ""
      }
    ]
  },
  "5-2-u6-practice-7-original": {
    "easy": [
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-7-original\" data-pool-index=\"0\"><p>세 개의 수 ㉠, ㉡, ㉢의 평균이 30이라고 할 때, 네 개의 수 ㉠, ㉡, ㉢, 38의 평균을 구하여라.</p></div>",
        "answer": "32",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-7-original\"><p><p>세 수의 합은 30×3=90입니다. 여기에 38을 더하면 네 수의 합은 128입니다.</p></p><p>평균은 128÷4=<strong>32</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-7-original\" data-pool-index=\"1\"><p>네 개의 수 ㉠, ㉡, ㉢, ㉣의 평균이 25라고 할 때, 다섯 개의 수 ㉠, ㉡, ㉢, ㉣, 30의 평균을 구하여라.</p></div>",
        "answer": "26",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-7-original\"><p><p>네 수의 합은 25×4=100입니다. 여기에 30을 더하면 다섯 수의 합은 130입니다.</p></p><p>평균은 130÷5=<strong>26</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-7-original\" data-pool-index=\"2\"><p>세 개의 수 ㉠, ㉡, ㉢의 평균이 44라고 할 때, 네 개의 수 ㉠, ㉡, ㉢, 56의 평균을 구하여라.</p></div>",
        "answer": "47",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-7-original\"><p><p>세 수의 합은 44×3=132입니다. 여기에 56을 더하면 네 수의 합은 188입니다.</p></p><p>평균은 188÷4=<strong>47</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ],
    "hard": [
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-7-original\" data-pool-index=\"0\"><p>여섯 개의 수 ㉠, ㉡, ㉢, ㉣, ㉤, ㉥의 평균이 62라고 할 때, 여덟 개의 수 ㉠, ㉡, ㉢, ㉣, ㉤, ㉥, 70, 78의 평균을 구하여라.</p></div>",
        "answer": "65",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-7-original\"><p><p>여섯 수의 합은 62×6=372입니다. 여기에 70과 78을 더하면 여덟 수의 합은 520입니다.</p></p><p>평균은 520÷8=<strong>65</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-7-original\" data-pool-index=\"1\"><p>네 개의 수 ㉠, ㉡, ㉢, ㉣의 평균이 36이라고 할 때, 여섯 개의 수 ㉠, ㉡, ㉢, ㉣, 42, 54의 평균을 구하여라.</p></div>",
        "answer": "40",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-7-original\"><p><p>네 수의 합은 36×4=144입니다. 여기에 42와 54를 더하면 여섯 수의 합은 240입니다.</p></p><p>평균은 240÷6=<strong>40</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-7-original\" data-pool-index=\"2\"><p>일곱 개의 수 ㉠, ㉡, ㉢, ㉣, ㉤, ㉥, ㉦의 평균이 54라고 할 때, 아홉 개의 수 ㉠, ㉡, ㉢, ㉣, ㉤, ㉥, ㉦, 70, 74의 평균을 구하여라.</p></div>",
        "answer": "58",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-7-original\"><p><p>일곱 수의 합은 54×7=378입니다. 여기에 70과 74를 더하면 아홉 수의 합은 522입니다.</p></p><p>평균은 522÷9=<strong>58</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ]
  },
  "5-2-u6-practice-8-original": {
    "easy": [
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-8-original\" data-pool-index=\"0\"><p>경석이의 2회까지의 시험의 평균은 80점이고, 3회째의 점수는 1회 때보다 10점이 높은 점수를 받았다. 1회에서 3회까지를 합한 점수의 평균은 85점일 때 1회에서 3회까지의 점수를 각각 구하여라.</p></div>",
        "answer": "1회 85점, 2회 75점, 3회 95점",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-8-original\"><p>첫 두 점수의 합은 80×2=160점, 세 점수의 합은 85×3=255점이므로 3회 점수는 255−160=95점입니다.</p><p>1회 점수는 95−10=85점이고, 2회 점수는 160−85=75점입니다. 따라서 <strong>1회 85점, 2회 75점, 3회 95점</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-8-original\" data-pool-index=\"1\"><p>경석이의 2회까지의 시험의 평균은 70점이고, 3회째의 점수는 1회 때보다 12점이 높은 점수를 받았다. 1회에서 3회까지를 합한 점수의 평균은 76점일 때 1회에서 3회까지의 점수를 각각 구하여라.</p></div>",
        "answer": "1회 76점, 2회 64점, 3회 88점",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-8-original\"><p>첫 두 점수의 합은 70×2=140점, 세 점수의 합은 76×3=228점이므로 3회 점수는 228−140=88점입니다.</p><p>1회 점수는 88−12=76점이고, 2회 점수는 140−76=64점입니다. 따라서 <strong>1회 76점, 2회 64점, 3회 88점</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-8-original\" data-pool-index=\"2\"><p>경석이의 2회까지의 시험의 평균은 90점이고, 3회째의 점수는 1회 때보다 8점이 높은 점수를 받았다. 1회에서 3회까지를 합한 점수의 평균은 92점일 때 1회에서 3회까지의 점수를 각각 구하여라.</p></div>",
        "answer": "1회 88점, 2회 92점, 3회 96점",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-8-original\"><p>첫 두 점수의 합은 90×2=180점, 세 점수의 합은 92×3=276점이므로 3회 점수는 276−180=96점입니다.</p><p>1회 점수는 96−8=88점이고, 2회 점수는 180−88=92점입니다. 따라서 <strong>1회 88점, 2회 92점, 3회 96점</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ],
    "hard": [
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-8-original\" data-pool-index=\"0\"><p>경석이의 2회까지의 시험의 평균은 81점이고, 3회째의 점수는 1회 때보다 23점이 높은 점수를 받았다. 1회에서 3회까지를 합한 점수의 평균은 86점이고, 1회에서 4회까지를 합한 점수의 평균은 87점일 때 1회에서 4회까지의 점수를 각각 구하여라.</p></div>",
        "answer": "1회 73점, 2회 89점, 3회 96점, 4회 90점",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-8-original\"><p>첫 두 점수의 합은 81×2=162점, 세 점수의 합은 86×3=258점이므로 3회 점수는 258−162=96점입니다.</p><p>1회 점수는 96−23=73점이고, 2회 점수는 162−73=89점입니다.</p><p>네 점수의 합은 87×4=348점이므로 4회 점수는 348−258=90점입니다. 따라서 <strong>1회 73점, 2회 89점, 3회 96점, 4회 90점</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-8-original\" data-pool-index=\"1\"><p>경석이의 2회까지의 시험의 평균은 78점이고, 3회째의 점수는 1회 때보다 18점이 높은 점수를 받았다. 1회에서 3회까지를 합한 점수의 평균은 82점이고, 1회에서 4회까지를 합한 점수의 평균은 84점일 때 1회에서 4회까지의 점수를 각각 구하여라.</p></div>",
        "answer": "1회 72점, 2회 84점, 3회 90점, 4회 90점",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-8-original\"><p>첫 두 점수의 합은 78×2=156점, 세 점수의 합은 82×3=246점이므로 3회 점수는 246−156=90점입니다.</p><p>1회 점수는 90−18=72점이고, 2회 점수는 156−72=84점입니다.</p><p>네 점수의 합은 84×4=336점이므로 4회 점수는 336−246=90점입니다. 따라서 <strong>1회 72점, 2회 84점, 3회 90점, 4회 90점</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-8-original\" data-pool-index=\"2\"><p>경석이의 2회까지의 시험의 평균은 84점이고, 3회째의 점수는 1회 때보다 15점이 높은 점수를 받았다. 1회에서 3회까지를 합한 점수의 평균은 88점이고, 1회에서 4회까지를 합한 점수의 평균은 89점일 때 1회에서 4회까지의 점수를 각각 구하여라.</p></div>",
        "answer": "1회 81점, 2회 87점, 3회 96점, 4회 92점",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-8-original\"><p>첫 두 점수의 합은 84×2=168점, 세 점수의 합은 88×3=264점이므로 3회 점수는 264−168=96점입니다.</p><p>1회 점수는 96−15=81점이고, 2회 점수는 168−81=87점입니다.</p><p>네 점수의 합은 89×4=356점이므로 4회 점수는 356−264=92점입니다. 따라서 <strong>1회 81점, 2회 87점, 3회 96점, 4회 92점</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ]
  },
  "5-2-u6-practice-9-original": {
    "easy": [
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-9-original\" data-pool-index=\"0\"><p>다음 표는 재훈이네 반 학생 20명이 수학 성적을 점수별로 조사하여 나타낸 것이다. 이 반의 수학 점수의 평균이 74점이라고 할 때, 80점을 얻은 학생은 몇 명인가?</p><table aria-label=\"수학 점수별 학생 수\" style=\"border-collapse:collapse;width:100%;max-width:420px;margin:.5em auto;text-align:center;font-size:.78em;table-layout:fixed\"><caption>수학 점수별 학생 수</caption><colgroup><col style=\"width:22%\"><col span=\"6\"></colgroup><tbody><tr><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">점수(점)</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">50</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">60</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">70</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">80</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">90</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">100</th></tr><tr><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">학생 수(명)</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">&nbsp;</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">3</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">5</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">&nbsp;</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">3</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">1</td></tr></tbody></table></div>",
        "answer": "6명",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-9-original\"><p>표에서 인원이 알려진 학생은 모두 12명이므로 50점과 80점인 학생은 합하여 8명입니다. 전체 점수의 합은 74×20=1480점이고, 알려진 점수의 합은 900점이므로 두 점수에 해당하는 합은 580점입니다.</p><p>8명이 모두 50점이라면 400점입니다. 80점인 학생 한 명마다 30점씩 늘어나므로 (580−400)÷30=<strong>6명</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-9-original\" data-pool-index=\"1\"><p>다음 표는 재훈이네 반 학생 20명이 수학 성적을 점수별로 조사하여 나타낸 것이다. 이 반의 수학 점수의 평균이 81점이라고 할 때, 90점을 얻은 학생은 몇 명인가?</p><table aria-label=\"수학 점수별 학생 수\" style=\"border-collapse:collapse;width:100%;max-width:420px;margin:.5em auto;text-align:center;font-size:.78em;table-layout:fixed\"><caption>수학 점수별 학생 수</caption><colgroup><col style=\"width:22%\"><col span=\"5\"></colgroup><tbody><tr><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">점수(점)</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">60</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">70</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">80</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">90</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">100</th></tr><tr><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">학생 수(명)</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">&nbsp;</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">4</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">5</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">&nbsp;</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">4</td></tr></tbody></table></div>",
        "answer": "4명",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-9-original\"><p>표에서 인원이 알려진 학생은 모두 13명이므로 60점과 90점인 학생은 합하여 7명입니다. 전체 점수의 합은 81×20=1620점이고, 알려진 점수의 합은 1080점이므로 두 점수에 해당하는 합은 540점입니다.</p><p>7명이 모두 60점이라면 420점입니다. 90점인 학생 한 명마다 30점씩 늘어나므로 (540−420)÷30=<strong>4명</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-9-original\" data-pool-index=\"2\"><p>다음 표는 재훈이네 반 학생 28명이 수학 성적을 점수별로 조사하여 나타낸 것이다. 이 반의 수학 점수의 평균이 70점이라고 할 때, 80점을 얻은 학생은 몇 명인가?</p><table aria-label=\"수학 점수별 학생 수\" style=\"border-collapse:collapse;width:100%;max-width:420px;margin:.5em auto;text-align:center;font-size:.78em;table-layout:fixed\"><caption>수학 점수별 학생 수</caption><colgroup><col style=\"width:22%\"><col span=\"7\"></colgroup><tbody><tr><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">점수(점)</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">40</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">50</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">60</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">70</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">80</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">90</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">100</th></tr><tr><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">학생 수(명)</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">1</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">&nbsp;</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">6</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">7</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">&nbsp;</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">3</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">2</td></tr></tbody></table></div>",
        "answer": "5명",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-9-original\"><p>표에서 인원이 알려진 학생은 모두 19명이므로 50점과 80점인 학생은 합하여 9명입니다. 전체 점수의 합은 70×28=1960점이고, 알려진 점수의 합은 1360점이므로 두 점수에 해당하는 합은 600점입니다.</p><p>9명이 모두 50점이라면 450점입니다. 80점인 학생 한 명마다 30점씩 늘어나므로 (600−450)÷30=<strong>5명</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ],
    "hard": [
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-9-original\" data-pool-index=\"0\"><p>다음 표는 재훈이네 반 학생 40명이 수학 성적을 점수별로 조사하여 나타낸 것이다. 이 반의 수학 점수의 평균이 61.5점이라고 할 때, 80점을 얻은 학생은 몇 명인가?</p><table aria-label=\"수학 점수별 학생 수\" style=\"border-collapse:collapse;width:100%;max-width:420px;margin:.5em auto;text-align:center;font-size:.78em;table-layout:fixed\"><caption>수학 점수별 학생 수</caption><colgroup><col style=\"width:22%\"><col span=\"9\"></colgroup><tbody><tr><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">점수(점)</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">20</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">30</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">40</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">50</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">60</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">70</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">80</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">90</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">100</th></tr><tr><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">학생 수(명)</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">3</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">&nbsp;</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">4</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">5</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">8</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">7</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">&nbsp;</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">4</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">2</td></tr></tbody></table></div>",
        "answer": "5명",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-9-original\"><p>표에서 인원이 알려진 학생은 모두 33명이므로 30점과 80점인 학생은 합하여 7명입니다. 전체 점수의 합은 61.5×40=2460점이고, 알려진 점수의 합은 2000점이므로 두 점수에 해당하는 합은 460점입니다.</p><p>7명이 모두 30점이라면 210점입니다. 80점인 학생 한 명마다 50점씩 늘어나므로 (460−210)÷50=<strong>5명</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-9-original\" data-pool-index=\"1\"><p>다음 표는 재훈이네 반 학생 40명이 수학 성적을 점수별로 조사하여 나타낸 것이다. 이 반의 수학 점수의 평균이 61점이라고 할 때, 90점을 얻은 학생은 몇 명인가?</p><table aria-label=\"수학 점수별 학생 수\" style=\"border-collapse:collapse;width:100%;max-width:420px;margin:.5em auto;text-align:center;font-size:.78em;table-layout:fixed\"><caption>수학 점수별 학생 수</caption><colgroup><col style=\"width:22%\"><col span=\"9\"></colgroup><tbody><tr><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">점수(점)</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">20</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">30</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">40</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">50</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">60</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">70</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">80</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">90</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">100</th></tr><tr><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">학생 수(명)</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">&nbsp;</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">3</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">5</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">6</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">7</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">8</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">6</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">&nbsp;</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">1</td></tr></tbody></table></div>",
        "answer": "3명",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-9-original\"><p>표에서 인원이 알려진 학생은 모두 36명이므로 20점과 90점인 학생은 합하여 4명입니다. 전체 점수의 합은 61×40=2440점이고, 알려진 점수의 합은 2150점이므로 두 점수에 해당하는 합은 290점입니다.</p><p>4명이 모두 20점이라면 80점입니다. 90점인 학생 한 명마다 70점씩 늘어나므로 (290−80)÷70=<strong>3명</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-9-original\" data-pool-index=\"2\"><p>다음 표는 재훈이네 반 학생 40명이 수학 성적을 점수별로 조사하여 나타낸 것이다. 이 반의 수학 점수의 평균이 60.75점이라고 할 때, 90점을 얻은 학생은 몇 명인가?</p><table aria-label=\"수학 점수별 학생 수\" style=\"border-collapse:collapse;width:100%;max-width:420px;margin:.5em auto;text-align:center;font-size:.78em;table-layout:fixed\"><caption>수학 점수별 학생 수</caption><colgroup><col style=\"width:22%\"><col span=\"9\"></colgroup><tbody><tr><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">점수(점)</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">20</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">30</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">40</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">50</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">60</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">70</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">80</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">90</th><th style=\"border:1px solid #222;padding:2px 0;font-weight:400\">100</th></tr><tr><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">학생 수(명)</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">2</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">3</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">&nbsp;</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">6</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">9</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">6</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">4</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">&nbsp;</td><td style=\"border:1px solid #222;padding:2px 0;font-weight:400\">2</td></tr></tbody></table></div>",
        "answer": "4명",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-9-original\"><p>표에서 인원이 알려진 학생은 모두 32명이므로 40점과 90점인 학생은 합하여 8명입니다. 전체 점수의 합은 60.75×40=2430점이고, 알려진 점수의 합은 1910점이므로 두 점수에 해당하는 합은 520점입니다.</p><p>8명이 모두 40점이라면 320점입니다. 90점인 학생 한 명마다 50점씩 늘어나므로 (520−320)÷50=<strong>4명</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ]
  },
  "5-2-u6-t1": {
    "easy": [
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-7-similar\" data-pool-index=\"0\"><p>학생 세 명의 시험 점수의 평균은 60점입니다. 한 학생의 점수 80점을 더하여 네 명의 평균을 구하세요.</p></div>",
        "answer": "65점",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-7-similar\"><p>세 명의 점수 합은 60×3=180점입니다. 네 명의 점수 합은 180+80=260점입니다.</p><p>따라서 평균은 260÷4=<strong>65점</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-7-similar\" data-pool-index=\"1\"><p>학생 네 명의 시험 점수의 평균은 50점입니다. 한 학생의 점수 70점을 더하여 다섯 명의 평균을 구하세요.</p></div>",
        "answer": "54점",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-7-similar\"><p>네 명의 점수 합은 50×4=200점입니다. 다섯 명의 점수 합은 200+70=270점입니다.</p><p>따라서 평균은 270÷5=<strong>54점</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-7-similar\" data-pool-index=\"2\"><p>학생 두 명의 시험 점수의 평균은 45점입니다. 한 학생의 점수 60점을 더하여 세 명의 평균을 구하세요.</p></div>",
        "answer": "50점",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-7-similar\"><p>두 명의 점수 합은 45×2=90점입니다. 세 명의 점수 합은 90+60=150점입니다.</p><p>따라서 평균은 150÷3=<strong>50점</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ],
    "hard": [
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-7-similar\" data-pool-index=\"0\"><p>학생 다섯 명의 시험 점수의 평균은 64점입니다. 두 학생의 점수 82점과 88점을 더하여 일곱 명의 평균을 구하세요.</p></div>",
        "answer": "70점",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-7-similar\"><p>다섯 명의 점수 합은 64×5=320점입니다. 일곱 명의 점수 합은 320+82+88=490점입니다.</p><p>따라서 평균은 490÷7=<strong>70점</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-7-similar\" data-pool-index=\"1\"><p>학생 네 명의 시험 점수의 평균은 75점입니다. 두 학생의 점수 90점과 78점을 더하여 여섯 명의 평균을 구하세요.</p></div>",
        "answer": "78점",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-7-similar\"><p>네 명의 점수 합은 75×4=300점입니다. 여섯 명의 점수 합은 300+90+78=468점입니다.</p><p>따라서 평균은 468÷6=<strong>78점</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-7-similar\" data-pool-index=\"2\"><p>학생 일곱 명의 시험 점수의 평균은 60점입니다. 두 학생의 점수 66점과 72점을 더하여 아홉 명의 평균을 구하세요.</p></div>",
        "answer": "62점",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-7-similar\"><p>일곱 명의 점수 합은 60×7=420점입니다. 아홉 명의 점수 합은 420+66+72=558점입니다.</p><p>따라서 평균은 558÷9=<strong>62점</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ]
  },
  "5-2-u6-t1-2": {
    "easy": [
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-4-similar\" data-pool-index=\"0\"><p>가, 나, 다 세 학생의 점수가 있습니다. 가와 나의 평균은 72점이고, 나와 다의 평균은 76점입니다. 가의 점수가 68점일 때 다의 점수를 구하세요.</p></div>",
        "answer": "76점",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-4-similar\"><p>가와 나의 점수 합은 72×2=144점이므로 나의 점수는 144−68=76점입니다.</p><p>나와 다의 점수 합은 76×2=152점이므로 다의 점수는 152−76=<strong>76점</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-4-similar\" data-pool-index=\"1\"><p>가, 나 두 학생의 점수가 있습니다. 가와 나의 평균은 75점이고, 가의 점수는 68점입니다. 나의 점수를 구하세요.</p></div>",
        "answer": "82점",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-4-similar\"><p>가와 나의 점수 합은 75×2=150점입니다.</p><p>따라서 나의 점수는 150−68=<strong>82점</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-4-similar\" data-pool-index=\"2\"><p>가, 나, 다 세 학생의 점수가 있습니다. 가와 나의 평균은 80점이고, 나와 다의 평균은 84점입니다. 가의 점수가 76점일 때 다의 점수를 구하세요.</p></div>",
        "answer": "84점",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-4-similar\"><p>가와 나의 점수 합은 80×2=160점이므로 나의 점수는 160−76=84점입니다.</p><p>나와 다의 점수 합은 84×2=168점이므로 다의 점수는 168−84=<strong>84점</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ],
    "hard": [
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-4-similar\" data-pool-index=\"0\"><p>가, 나, 다, 라 네 학생의 점수가 있습니다. 가와 나의 평균은 75점, 나와 다의 평균은 80점, 다와 라의 평균은 85점입니다. 가와 다의 점수 합이 130점일 때 라의 점수를 구하세요.</p></div>",
        "answer": "100점",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-4-similar\"><p>가와 나의 합은 150점, 나와 다의 합은 160점, 다와 라의 합은 170점입니다.</p><p>앞의 두 합을 더하면 가와 다의 합에 나의 점수가 두 번 더해집니다. 따라서 나의 점수는 (150+160−130)÷2=90점입니다.</p><p>가는 150−90=60점, 다는 160−90=70점, 라는 170−70=100점입니다. 따라서 라의 점수는 <strong>100점</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-4-similar\" data-pool-index=\"1\"><p>가, 나, 다, 라 네 학생의 점수가 있습니다. 가와 나의 평균은 78점, 나와 다의 평균은 82점, 다와 라의 평균은 85점입니다. 가와 다의 점수 합이 148점일 때 라의 점수를 구하세요.</p></div>",
        "answer": "92점",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-4-similar\"><p>가와 나의 합은 156점, 나와 다의 합은 164점, 다와 라의 합은 170점입니다.</p><p>앞의 두 합을 더하면 가와 다의 합에 나의 점수가 두 번 더해집니다. 따라서 나의 점수는 (156+164−148)÷2=86점입니다.</p><p>가는 156−86=70점, 다는 164−86=78점, 라는 170−78=92점입니다. 따라서 라의 점수는 <strong>92점</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-4-similar\" data-pool-index=\"2\"><p>가, 나, 다, 라 네 학생의 점수가 있습니다. 가와 나의 평균은 72점, 나와 다의 평균은 84점, 다와 라의 평균은 92점입니다. 가와 다의 점수 합이 152점일 때 나의 점수를 구하세요.</p></div>",
        "answer": "80점",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-4-similar\"><p>가와 나의 합은 144점, 나와 다의 합은 168점, 다와 라의 합은 184점입니다.</p><p>앞의 두 합을 더하면 가와 다의 합에 나의 점수가 두 번 더해집니다. 따라서 나의 점수는 (144+168−152)÷2=80점입니다.</p><p>가는 144−80=64점, 다는 168−80=88점, 라는 184−88=96점입니다. 따라서 나의 점수는 <strong>80점</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ]
  },
  "5-2-u6-t1-3": {
    "easy": [
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-25-similar\" data-pool-index=\"0\"><p>네 학생의 점수 평균이 60점이었습니다. 한 학생의 점수를 고쳐서 70점으로 바꾸자 네 학생의 평균이 62점이 되었습니다. 바꾸기 전 이 학생의 점수는 몇 점인가요?</p></div>",
        "answer": "62점",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-25-similar\"><p>평균이 62−60=2점 늘었으므로 네 학생의 점수 합은 2×4=8점 늘었습니다.</p><p>바꾼 점수 70점에서 증가한 8점을 빼면 원래 점수는 <strong>62점</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-25-similar\" data-pool-index=\"1\"><p>세 학생의 점수 평균이 80점이었습니다. 한 학생의 점수를 고쳐서 90점으로 바꾸자 세 학생의 평균이 83점이 되었습니다. 바꾸기 전 이 학생의 점수는 몇 점인가요?</p></div>",
        "answer": "81점",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-25-similar\"><p>평균이 83−80=3점 늘었으므로 세 학생의 점수 합은 3×3=9점 늘었습니다.</p><p>바꾼 점수 90점에서 증가한 9점을 빼면 원래 점수는 <strong>81점</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-25-similar\" data-pool-index=\"2\"><p>다섯 학생의 점수 평균이 50점이었습니다. 한 학생의 점수를 고쳐서 70점으로 바꾸자 다섯 학생의 평균이 52점이 되었습니다. 바꾸기 전 이 학생의 점수는 몇 점인가요?</p></div>",
        "answer": "60점",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-25-similar\"><p>평균이 52−50=2점 늘었으므로 다섯 학생의 점수 합은 2×5=10점 늘었습니다.</p><p>바꾼 점수 70점에서 증가한 10점을 빼면 원래 점수는 <strong>60점</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ],
    "hard": [
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-25-similar\" data-pool-index=\"0\"><p>여섯 학생의 점수 평균이 78점이었습니다. 한 학생의 점수를 고쳐서 90점으로 바꾸자 여섯 학생의 평균이 80.5점이 되었습니다. 바꾸기 전 이 학생의 점수는 몇 점인가요?</p></div>",
        "answer": "75점",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-25-similar\"><p>평균이 80.5−78=2.5점 늘었으므로 여섯 학생의 점수 합은 2.5×6=15점 늘었습니다.</p><p>바꾼 점수 90점에서 증가한 15점을 빼면 원래 점수는 <strong>75점</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-25-similar\" data-pool-index=\"1\"><p>다섯 학생의 점수 평균이 82점이었습니다. 한 학생의 점수를 고쳐서 60점으로 바꾸자 다섯 학생의 평균이 78.4점이 되었습니다. 바꾸기 전 이 학생의 점수는 몇 점인가요?</p></div>",
        "answer": "78점",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-25-similar\"><p>평균이 82−78.4=3.6점 줄었으므로 다섯 학생의 점수 합은 3.6×5=18점 줄었습니다.</p><p>바꾼 점수 60점에 줄어든 18점을 더하면 원래 점수는 <strong>78점</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-25-similar\" data-pool-index=\"2\"><p>여덟 학생의 점수 평균이 75점이었습니다. 한 학생의 점수를 고쳐서 95점으로 바꾸자 여덟 학생의 평균이 77점이 되었습니다. 바꾸기 전 이 학생의 점수는 몇 점인가요?</p></div>",
        "answer": "79점",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-25-similar\"><p>평균이 77−75=2점 늘었으므로 여덟 학생의 점수 합은 2×8=16점 늘었습니다.</p><p>바꾼 점수 95점에서 증가한 16점을 빼면 원래 점수는 <strong>79점</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ]
  },
  "5-2-u6-t1-4": {
    "easy": [
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-9-similar\" data-pool-index=\"0\"><p>학생 8명의 시험 점수를 나타낸 표입니다. 평균이 70점일 때 90점을 받은 학생은 몇 명인가요?</p><table class=\"u6-linked-frequency\" aria-label=\"시험 점수별 학생 수\" style=\"border-collapse:collapse;width:100%;max-width:330px;margin:.5em auto;text-align:center\"><tbody><tr><th>점수</th><th>50점</th><th>70점</th><th>90점</th></tr><tr><th>학생 수</th><td>□</td><td>4명</td><td>□</td></tr></tbody></table></div>",
        "answer": "2명",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-9-similar\"><p>50점과 90점을 받은 학생은 합하여 8−4=4명입니다. 전체 점수는 70×8=560점이고 70점인 4명의 점수는 280점이므로 두 집단의 합은 280점입니다.</p><p>4명이 모두 50점이면 200점입니다. 90점인 학생 한 명마다 40점씩 늘어나므로 (280−200)÷40=<strong>2명</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-9-similar\" data-pool-index=\"1\"><p>학생 12명의 시험 점수를 나타낸 표입니다. 평균이 60점일 때 80점을 받은 학생은 몇 명인가요?</p><table class=\"u6-linked-frequency\" aria-label=\"시험 점수별 학생 수\" style=\"border-collapse:collapse;width:100%;max-width:330px;margin:.5em auto;text-align:center\"><tbody><tr><th>점수</th><th>40점</th><th>60점</th><th>80점</th></tr><tr><th>학생 수</th><td>□</td><td>6명</td><td>□</td></tr></tbody></table></div>",
        "answer": "3명",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-9-similar\"><p>40점과 80점을 받은 학생은 합하여 12−6=6명입니다. 전체 점수는 60×12=720점이고 60점인 6명의 점수는 360점이므로 두 집단의 합은 360점입니다.</p><p>6명이 모두 40점이면 240점입니다. 80점인 학생 한 명마다 40점씩 늘어나므로 (360−240)÷40=<strong>3명</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-9-similar\" data-pool-index=\"2\"><p>학생 10명의 시험 점수를 나타낸 표입니다. 평균이 56점일 때 80점을 받은 학생은 몇 명인가요?</p><table class=\"u6-linked-frequency\" aria-label=\"시험 점수별 학생 수\" style=\"border-collapse:collapse;width:100%;max-width:330px;margin:.5em auto;text-align:center\"><tbody><tr><th>점수</th><th>20점</th><th>50점</th><th>80점</th></tr><tr><th>학생 수</th><td>□</td><td>2명</td><td>□</td></tr></tbody></table></div>",
        "answer": "5명",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-9-similar\"><p>20점과 80점을 받은 학생은 합하여 10−2=8명입니다. 전체 점수는 56×10=560점이고 50점인 2명의 점수는 100점이므로 두 집단의 합은 460점입니다.</p><p>8명이 모두 20점이면 160점입니다. 80점인 학생 한 명마다 60점씩 늘어나므로 (460−160)÷60=<strong>5명</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ],
    "hard": [
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-9-similar\" data-pool-index=\"0\"><p>학생 25명의 시험 점수를 나타낸 표입니다. 평균이 79.2점일 때 90점을 받은 학생은 몇 명인가요?</p><table class=\"u6-linked-frequency\" aria-label=\"시험 점수별 학생 수\" style=\"border-collapse:collapse;width:100%;max-width:330px;margin:.5em auto;text-align:center\"><tbody><tr><th>점수</th><th>60점</th><th>75점</th><th>90점</th></tr><tr><th>학생 수</th><td>□</td><td>10명</td><td>□</td></tr></tbody></table></div>",
        "answer": "11명",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-9-similar\"><p>60점과 90점을 받은 학생은 합하여 25−10=15명입니다. 전체 점수는 79.2×25=1980점이고 75점인 10명의 점수는 750점이므로 두 집단의 합은 1230점입니다.</p><p>15명이 모두 60점이면 900점입니다. 90점인 학생 한 명마다 30점씩 늘어나므로 (1230−900)÷30=<strong>11명</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-9-similar\" data-pool-index=\"1\"><p>학생 30명의 시험 점수를 나타낸 표입니다. 평균이 76점일 때 100점을 받은 학생은 몇 명인가요?</p><table class=\"u6-linked-frequency\" aria-label=\"시험 점수별 학생 수\" style=\"border-collapse:collapse;width:100%;max-width:330px;margin:.5em auto;text-align:center\"><tbody><tr><th>점수</th><th>40점</th><th>70점</th><th>100점</th></tr><tr><th>학생 수</th><td>□</td><td>12명</td><td>□</td></tr></tbody></table></div>",
        "answer": "12명",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-9-similar\"><p>40점과 100점을 받은 학생은 합하여 30−12=18명입니다. 전체 점수는 76×30=2280점이고 70점인 12명의 점수는 840점이므로 두 집단의 합은 1440점입니다.</p><p>18명이 모두 40점이면 720점입니다. 100점인 학생 한 명마다 60점씩 늘어나므로 (1440−720)÷60=<strong>12명</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-9-similar\" data-pool-index=\"2\"><p>학생 20명의 시험 점수를 나타낸 표입니다. 평균이 73.75점일 때 95점을 받은 학생은 몇 명인가요?</p><table class=\"u6-linked-frequency\" aria-label=\"시험 점수별 학생 수\" style=\"border-collapse:collapse;width:100%;max-width:330px;margin:.5em auto;text-align:center\"><tbody><tr><th>점수</th><th>55점</th><th>70점</th><th>95점</th></tr><tr><th>학생 수</th><td>□</td><td>9명</td><td>□</td></tr></tbody></table></div>",
        "answer": "6명",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-9-similar\"><p>55점과 95점을 받은 학생은 합하여 20−9=11명입니다. 전체 점수는 73.75×20=1475점이고 70점인 9명의 점수는 630점이므로 두 집단의 합은 845점입니다.</p><p>11명이 모두 55점이면 605점입니다. 95점인 학생 한 명마다 40점씩 늘어나므로 (845−605)÷40=<strong>6명</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ]
  },
  "5-2-u6-t1-5": {
    "easy": [
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-2-similar\" data-pool-index=\"0\"><p>세 수를 작은 수부터 차례로 늘어놓았습니다. 작은 수부터 두 수의 평균은 7이고, 큰 수부터 두 수의 평균은 12입니다. 세 수의 평균이 9일 때 가운데 수를 구하세요.</p></div>",
        "answer": "11",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-2-similar\"><p>작은 두 수의 합은 7×2=14, 큰 두 수의 합은 12×2=24, 세 수의 합은 9×3=27입니다.</p><p>두 묶음의 합에는 가운데 수가 두 번 들어 있으므로 가운데 수는 14+24−27=<strong>11</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-2-similar\" data-pool-index=\"1\"><p>세 수를 작은 수부터 차례로 늘어놓았습니다. 작은 수부터 두 수의 평균은 3이고, 큰 수부터 두 수의 평균은 8입니다. 세 수의 평균이 6일 때 가운데 수를 구하세요.</p></div>",
        "answer": "4",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-2-similar\"><p>작은 두 수의 합은 3×2=6, 큰 두 수의 합은 8×2=16, 세 수의 합은 6×3=18입니다.</p><p>두 묶음의 합에는 가운데 수가 두 번 들어 있으므로 가운데 수는 6+16−18=<strong>4</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-2-similar\" data-pool-index=\"2\"><p>세 수를 작은 수부터 차례로 늘어놓았습니다. 작은 수부터 두 수의 평균은 9이고, 큰 수부터 두 수의 평균은 14입니다. 세 수의 평균이 11일 때 가운데 수를 구하세요.</p></div>",
        "answer": "13",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-2-similar\"><p>작은 두 수의 합은 9×2=18, 큰 두 수의 합은 14×2=28, 세 수의 합은 11×3=33입니다.</p><p>두 묶음의 합에는 가운데 수가 두 번 들어 있으므로 가운데 수는 18+28−33=<strong>13</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ],
    "hard": [
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-2-similar\" data-pool-index=\"0\"><p>일곱 수를 작은 수부터 차례로 늘어놓았습니다. 작은 수부터 네 수의 평균은 11이고, 큰 수부터 네 수의 평균은 30입니다. 일곱 수의 평균이 21일 때 가운데 수를 구하세요.</p></div>",
        "answer": "17",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-2-similar\"><p>작은 네 수의 합은 11×4=44, 큰 네 수의 합은 30×4=120, 일곱 수의 합은 21×7=147입니다.</p><p>두 묶음의 합에는 가운데 수가 두 번 들어 있으므로 가운데 수는 44+120−147=<strong>17</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-2-similar\" data-pool-index=\"1\"><p>일곱 수를 작은 수부터 차례로 늘어놓았습니다. 작은 수부터 네 수의 평균은 16이고, 큰 수부터 네 수의 평균은 37입니다. 일곱 수의 평균이 27일 때 가운데 수를 구하세요.</p></div>",
        "answer": "23",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-2-similar\"><p>작은 네 수의 합은 16×4=64, 큰 네 수의 합은 37×4=148, 일곱 수의 합은 27×7=189입니다.</p><p>두 묶음의 합에는 가운데 수가 두 번 들어 있으므로 가운데 수는 64+148−189=<strong>23</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-2-similar\" data-pool-index=\"2\"><p>일곱 수를 작은 수부터 차례로 늘어놓았습니다. 작은 수부터 네 수의 평균은 14이고, 큰 수부터 네 수의 평균은 39입니다. 일곱 수의 평균이 26일 때 가운데 수를 구하세요.</p></div>",
        "answer": "30",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-2-similar\"><p>작은 네 수의 합은 14×4=56, 큰 네 수의 합은 39×4=156, 일곱 수의 합은 26×7=182입니다.</p><p>두 묶음의 합에는 가운데 수가 두 번 들어 있으므로 가운데 수는 56+156−182=<strong>30</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ]
  },
  "5-2-u6-t2-2": {
    "easy": [
      {
        "prompt": "6명이 같은 금액을 내어 물건을 빌리려 했습니다. 3명이 더 참여하자 한 사람당 500원씩 덜 내게 되었습니다. 전체 대여료를 구하세요.<span hidden data-average-probability-kind=\"shared-cost\" data-values=\"6,3,500\"></span>",
        "answer": "9000",
        "solution": "처음 6명이 한 사람당 500원씩 덜 내게 된 금액 6×500=3,000원을 새로 온 3명이 나누어 냅니다. 나중 1인당 금액은 3,000÷3=1,000원이므로 전체 대여료는 1,000×9=9,000원입니다.",
        "answerVisual": ""
      },
      {
        "prompt": "8명이 같은 금액을 내어 물건을 빌리려 했습니다. 2명이 더 참여하자 한 사람당 300원씩 덜 내게 되었습니다. 전체 대여료를 구하세요.<span hidden data-average-probability-kind=\"shared-cost\" data-values=\"8,2,300\"></span>",
        "answer": "12000",
        "solution": "처음 8명이 한 사람당 300원씩 덜 내게 된 금액 8×300=2,400원을 새로 온 2명이 나누어 냅니다. 나중 1인당 금액은 2,400÷2=1,200원이므로 전체 대여료는 1,200×10=12,000원입니다.",
        "answerVisual": ""
      },
      {
        "prompt": "10명이 같은 금액을 내어 물건을 빌리려 했습니다. 5명이 더 참여하자 한 사람당 200원씩 덜 내게 되었습니다. 전체 대여료를 구하세요.<span hidden data-average-probability-kind=\"shared-cost\" data-values=\"10,5,200\"></span>",
        "answer": "6000",
        "solution": "처음 10명이 한 사람당 200원씩 덜 내게 된 금액 10×200=2,000원을 새로 온 5명이 나누어 냅니다. 나중 1인당 금액은 2,000÷5=400원이므로 전체 대여료는 400×15=6,000원입니다.",
        "answerVisual": ""
      }
    ],
    "hard": [
      {
        "prompt": "24명이 같은 금액을 내어 물건을 빌리려 했습니다. 6명이 더 참여하자 한 사람당 330원씩 덜 내게 되었습니다. 전체 대여료를 구하세요.<span hidden data-average-probability-kind=\"shared-cost\" data-values=\"24,6,330\"></span>",
        "answer": "39600",
        "solution": "처음 24명이 한 사람당 330원씩 덜 내게 된 금액 24×330=7,920원을 새로 온 6명이 나누어 냅니다. 나중 1인당 금액은 7,920÷6=1,320원이므로 전체 대여료는 1,320×30=39,600원입니다.",
        "answerVisual": ""
      },
      {
        "prompt": "18명이 같은 금액을 내어 물건을 빌리려 했습니다. 9명이 더 참여하자 한 사람당 470원씩 덜 내게 되었습니다. 전체 대여료를 구하세요.<span hidden data-average-probability-kind=\"shared-cost\" data-values=\"18,9,470\"></span>",
        "answer": "25380",
        "solution": "처음 18명이 한 사람당 470원씩 덜 내게 된 금액 18×470=8,460원을 새로 온 9명이 나누어 냅니다. 나중 1인당 금액은 8,460÷9=940원이므로 전체 대여료는 940×27=25,380원입니다.",
        "answerVisual": ""
      },
      {
        "prompt": "30명이 같은 금액을 내어 물건을 빌리려 했습니다. 10명이 더 참여하자 한 사람당 252원씩 덜 내게 되었습니다. 전체 대여료를 구하세요.<span hidden data-average-probability-kind=\"shared-cost\" data-values=\"30,10,252\"></span>",
        "answer": "30240",
        "solution": "처음 30명이 한 사람당 252원씩 덜 내게 된 금액 30×252=7,560원을 새로 온 10명이 나누어 냅니다. 나중 1인당 금액은 7,560÷10=756원이므로 전체 대여료는 756×40=30,240원입니다.",
        "answerVisual": ""
      }
    ]
  },
  "5-2-u6-t2-3": {
    "easy": [
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-27-similar\" data-pool-index=\"0\"><p>같은 속도로 일하는 사람 3명이 2시간 일하고, 다른 사람 2명이 3시간 일하여 모두 720m²의 밭을 정리했습니다. 한 사람이 1시간에 정리한 평균 넓이는 몇 m²인가요?</p></div>",
        "answer": "60m²",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-27-similar\"><p>3명이 2시간 일한 양은 6인·시간, 2명이 3시간 일한 양은 6인·시간이므로 모두 6+6=12인·시간입니다.</p><p>한 사람이 1시간에 정리한 평균 넓이는 720÷12=<strong>60m²</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-27-similar\" data-pool-index=\"1\"><p>같은 속도로 일하는 사람 3명이 4시간 일하고, 다른 사람 2명이 3시간 일하여 모두 1170m²의 밭을 정리했습니다. 한 사람이 1시간에 정리한 평균 넓이는 몇 m²인가요?</p></div>",
        "answer": "65m²",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-27-similar\"><p>3명이 4시간 일한 양은 12인·시간, 2명이 3시간 일한 양은 6인·시간이므로 모두 12+6=18인·시간입니다.</p><p>한 사람이 1시간에 정리한 평균 넓이는 1170÷18=<strong>65m²</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-27-similar\" data-pool-index=\"2\"><p>같은 속도로 일하는 사람 5명이 2시간 일하고, 다른 사람 2명이 4시간 일하여 모두 1440m²의 밭을 정리했습니다. 한 사람이 1시간에 정리한 평균 넓이는 몇 m²인가요?</p></div>",
        "answer": "80m²",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-27-similar\"><p>5명이 2시간 일한 양은 10인·시간, 2명이 4시간 일한 양은 8인·시간이므로 모두 10+8=18인·시간입니다.</p><p>한 사람이 1시간에 정리한 평균 넓이는 1440÷18=<strong>80m²</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ],
    "hard": [
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-27-similar\" data-pool-index=\"0\"><p>같은 속도로 일하는 사람 6명이 2시간 일하고, 다른 사람 4명이 3시간 일하고, 또 다른 사람 5명이 4시간 일하여 모두 3520m²의 밭을 정리했습니다. 한 사람이 1시간에 정리한 평균 넓이는 몇 m²인가요?</p></div>",
        "answer": "80m²",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-27-similar\"><p>6명이 2시간 일한 양은 12인·시간, 4명이 3시간 일한 양은 12인·시간, 5명이 4시간 일한 양은 20인·시간이므로 모두 12+12+20=44인·시간입니다.</p><p>한 사람이 1시간에 정리한 평균 넓이는 3520÷44=<strong>80m²</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-27-similar\" data-pool-index=\"1\"><p>같은 속도로 일하는 사람 8명이 3시간 일하고, 다른 사람 5명이 2시간 일하고, 또 다른 사람 3명이 5시간 일하여 모두 4410m²의 밭을 정리했습니다. 한 사람이 1시간에 정리한 평균 넓이는 몇 m²인가요?</p></div>",
        "answer": "90m²",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-27-similar\"><p>8명이 3시간 일한 양은 24인·시간, 5명이 2시간 일한 양은 10인·시간, 3명이 5시간 일한 양은 15인·시간이므로 모두 24+10+15=49인·시간입니다.</p><p>한 사람이 1시간에 정리한 평균 넓이는 4410÷49=<strong>90m²</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-27-similar\" data-pool-index=\"2\"><p>같은 속도로 일하는 사람 7명이 2시간 일하고, 다른 사람 6명이 3시간 일하고, 또 다른 사람 4명이 4시간 일하여 모두 3600m²의 밭을 정리했습니다. 한 사람이 1시간에 정리한 평균 넓이는 몇 m²인가요?</p></div>",
        "answer": "75m²",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-27-similar\"><p>7명이 2시간 일한 양은 14인·시간, 6명이 3시간 일한 양은 18인·시간, 4명이 4시간 일한 양은 16인·시간이므로 모두 14+18+16=48인·시간입니다.</p><p>한 사람이 1시간에 정리한 평균 넓이는 3600÷48=<strong>75m²</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ]
  },
  "5-2-u6-t3-2": {
    "easy": [
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-35-similar\" data-pool-index=\"0\"><p>1부터 10까지의 자연수 중 2의 배수 또는 5의 배수인 수는 모두 몇 개인가요?</p></div>",
        "answer": "6개",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-35-similar\"><p>2의 배수는 2, 4, 6, 8, 10로 5개이고, 5의 배수는 5, 10로 2개입니다.</p><p>두 조건에 모두 해당하는 수는 2와 5의 최소공배수 10의 배수로 1개이므로 한 번씩 빼면 5+2−1=<strong>6개</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-35-similar\" data-pool-index=\"1\"><p>1부터 12까지의 자연수 중 2의 배수 또는 3의 배수인 수는 모두 몇 개인가요?</p></div>",
        "answer": "8개",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-35-similar\"><p>2의 배수는 2, 4, 6, 8, 10, 12로 6개이고, 3의 배수는 3, 6, 9, 12로 4개입니다.</p><p>두 조건에 모두 해당하는 수는 2와 3의 최소공배수 6의 배수로 2개이므로 한 번씩 빼면 6+4−2=<strong>8개</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-35-similar\" data-pool-index=\"2\"><p>1부터 10까지의 자연수 중 3의 배수 또는 4의 배수인 수는 모두 몇 개인가요?</p></div>",
        "answer": "5개",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-35-similar\"><p>3의 배수는 3, 6, 9로 3개이고, 4의 배수는 4, 8로 2개입니다.</p><p>두 조건에 모두 해당하는 수는 없으므로 3+2=<strong>5개</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ],
    "hard": [
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-35-similar\" data-pool-index=\"0\"><p>1부터 30까지의 자연수 중 3의 배수 또는 5의 배수인 수는 모두 몇 개인가요?</p></div>",
        "answer": "14개",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-35-similar\"><p>3의 배수는 30÷3=10에서 10개이고, 5의 배수는 30÷5=6에서 6개입니다.</p><p>두 조건에 모두 해당하는 수는 3과 5의 최소공배수 15의 배수로 2개이므로 한 번씩 빼면 10+6−2=<strong>14개</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-35-similar\" data-pool-index=\"1\"><p>1부터 40까지의 자연수 중 4의 배수 또는 6의 배수인 수는 모두 몇 개인가요?</p></div>",
        "answer": "13개",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-35-similar\"><p>4의 배수는 10개이고, 6의 배수는 6개입니다.</p><p>두 조건에 모두 해당하는 수는 4와 6의 최소공배수 12의 배수로 3개이므로 한 번씩 빼면 10+6−3=<strong>13개</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-35-similar\" data-pool-index=\"2\"><p>1부터 50까지의 자연수 중 6의 배수 또는 8의 배수인 수는 모두 몇 개인가요?</p></div>",
        "answer": "12개",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-35-similar\"><p>6의 배수는 8개이고, 8의 배수는 6개입니다.</p><p>두 조건에 모두 해당하는 수는 6과 8의 최소공배수 24의 배수로 2개이므로 한 번씩 빼면 8+6−2=<strong>12개</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ]
  },
  "5-2-u6-t3-3": {
    "hard": [
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-40-similar\" data-pool-index=\"0\"><p>A, B, C, D, E 다섯 사람이 한 줄로 설 때, A와 E가 이웃하여 서는 경우의 수를 구하세요.</p></div>",
        "answer": "48가지",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-40-similar\"><p>A와 E를 한 묶음으로 보면 이 묶음과 나머지 세 사람을 세우는 순서는 4×3×2×1=24가지입니다.</p><p>묶음 안에서 A와 E의 순서는 두 가지이므로 24×2=<strong>48가지</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-40-similar\" data-pool-index=\"1\"><p>A, B, C, D, E, F 여섯 사람이 한 줄로 설 때, A와 F가 이웃하여 서는 경우의 수를 구하세요.</p></div>",
        "answer": "240가지",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-40-similar\"><p>A와 F를 한 묶음으로 보면 이 묶음과 나머지 네 사람을 세우는 순서는 5×4×3×2×1=120가지입니다.</p><p>묶음 안에서 A와 F의 순서는 두 가지이므로 120×2=<strong>240가지</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-40-similar\" data-pool-index=\"2\"><p>A, B, C, D, E 다섯 사람이 한 줄로 설 때, A와 B가 이웃하고 C와 D도 이웃하여 서는 경우의 수를 구하세요.</p></div>",
        "answer": "24가지",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-40-similar\"><p>A와 B를 한 묶음, C와 D를 한 묶음으로 보면 두 묶음과 나머지 한 사람을 세우는 순서는 3×2×1=6가지입니다.</p><p>각 묶음 안에서 두 사람의 순서가 두 가지씩이므로 6×2×2=<strong>24가지</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ]
  },
  "5-2-u6-t4": {
    "easy": [
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-61-similar\" data-pool-index=\"0\"><p>A 주머니에는 흰 공 2개와 검은 공 1개가, B 주머니에는 흰 공 2개와 검은 공 1개가 들어 있습니다. 각 주머니에서 공을 한 개씩 꺼낼 때, 두 공의 색이 서로 다를 가능성을 수로 나타내세요.</p><svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.4em auto\" viewBox=\"0 0 300 175\" role=\"img\" aria-label=\"A 주머니에는 흰 공 2개와 검은 공 1개, B 주머니에는 흰 공 2개와 검은 공 1개\"><g transform=\"translate(10 5)\"><path d=\"M43 29 Q30 11 45 14 Q60 7 70 14 Q80 7 95 14 Q110 11 97 29 Q130 49 125 103 Q121 145 70 145 Q19 145 15 103 Q10 49 43 29 Z\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><path d=\"M43 29 Q70 36 97 29\" fill=\"none\" stroke=\"#191511\"/><circle cx=\"37\" cy=\"80\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"80\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"80\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><text x=\"70\" y=\"164\" text-anchor=\"middle\" font-size=\"16\" font-family=\"inherit\">A</text></g><g transform=\"translate(160 5)\"><path d=\"M43 29 Q30 11 45 14 Q60 7 70 14 Q80 7 95 14 Q110 11 97 29 Q130 49 125 103 Q121 145 70 145 Q19 145 15 103 Q10 49 43 29 Z\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><path d=\"M43 29 Q70 36 97 29\" fill=\"none\" stroke=\"#191511\"/><circle cx=\"37\" cy=\"80\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"80\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"80\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><text x=\"70\" y=\"164\" text-anchor=\"middle\" font-size=\"16\" font-family=\"inherit\">B</text></g></svg></div>",
        "answer": "4/9",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-61-similar\"><p>A에서 흰 공, B에서 검은 공을 뽑을 가능성은 2/3×1/3=2/9입니다. A에서 검은 공, B에서 흰 공을 뽑을 가능성은 1/3×2/3=2/9입니다.</p><p>두 경우를 더하면 2/9+2/9=<strong>4/9</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-61-similar\" data-pool-index=\"1\"><p>A 주머니에는 흰 공 3개와 검은 공 1개가, B 주머니에는 흰 공 2개와 검은 공 2개가 들어 있습니다. 각 주머니에서 공을 한 개씩 꺼낼 때, 두 공의 색이 서로 다를 가능성을 수로 나타내세요.</p><svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.4em auto\" viewBox=\"0 0 300 175\" role=\"img\" aria-label=\"A 주머니에는 흰 공 3개와 검은 공 1개, B 주머니에는 흰 공 2개와 검은 공 2개\"><g transform=\"translate(10 5)\"><path d=\"M43 29 Q30 11 45 14 Q60 7 70 14 Q80 7 95 14 Q110 11 97 29 Q130 49 125 103 Q121 145 70 145 Q19 145 15 103 Q10 49 43 29 Z\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><path d=\"M43 29 Q70 36 97 29\" fill=\"none\" stroke=\"#191511\"/><circle cx=\"37\" cy=\"67\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"67\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"67\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"37\" cy=\"98\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><text x=\"70\" y=\"164\" text-anchor=\"middle\" font-size=\"16\" font-family=\"inherit\">A</text></g><g transform=\"translate(160 5)\"><path d=\"M43 29 Q30 11 45 14 Q60 7 70 14 Q80 7 95 14 Q110 11 97 29 Q130 49 125 103 Q121 145 70 145 Q19 145 15 103 Q10 49 43 29 Z\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><path d=\"M43 29 Q70 36 97 29\" fill=\"none\" stroke=\"#191511\"/><circle cx=\"37\" cy=\"67\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"67\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"67\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"37\" cy=\"98\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><text x=\"70\" y=\"164\" text-anchor=\"middle\" font-size=\"16\" font-family=\"inherit\">B</text></g></svg></div>",
        "answer": "1/2",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-61-similar\"><p>A에서 흰 공, B에서 검은 공을 뽑을 가능성은 3/4×2/4=6/16입니다. A에서 검은 공, B에서 흰 공을 뽑을 가능성은 1/4×2/4=2/16입니다.</p><p>두 경우를 더하면 6/16+2/16=8/16=<strong>1/2</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-61-similar\" data-pool-index=\"2\"><p>A 주머니에는 흰 공 1개와 검은 공 3개가, B 주머니에는 흰 공 3개와 검은 공 2개가 들어 있습니다. 각 주머니에서 공을 한 개씩 꺼낼 때, 두 공의 색이 서로 다를 가능성을 수로 나타내세요.</p><svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.4em auto\" viewBox=\"0 0 300 175\" role=\"img\" aria-label=\"A 주머니에는 흰 공 1개와 검은 공 3개, B 주머니에는 흰 공 3개와 검은 공 2개\"><g transform=\"translate(10 5)\"><path d=\"M43 29 Q30 11 45 14 Q60 7 70 14 Q80 7 95 14 Q110 11 97 29 Q130 49 125 103 Q121 145 70 145 Q19 145 15 103 Q10 49 43 29 Z\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><path d=\"M43 29 Q70 36 97 29\" fill=\"none\" stroke=\"#191511\"/><circle cx=\"37\" cy=\"67\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"67\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"67\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"37\" cy=\"98\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><text x=\"70\" y=\"164\" text-anchor=\"middle\" font-size=\"16\" font-family=\"inherit\">A</text></g><g transform=\"translate(160 5)\"><path d=\"M43 29 Q30 11 45 14 Q60 7 70 14 Q80 7 95 14 Q110 11 97 29 Q130 49 125 103 Q121 145 70 145 Q19 145 15 103 Q10 49 43 29 Z\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><path d=\"M43 29 Q70 36 97 29\" fill=\"none\" stroke=\"#191511\"/><circle cx=\"37\" cy=\"67\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"67\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"67\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"37\" cy=\"98\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"98\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><text x=\"70\" y=\"164\" text-anchor=\"middle\" font-size=\"16\" font-family=\"inherit\">B</text></g></svg></div>",
        "answer": "11/20",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-61-similar\"><p>A에서 흰 공, B에서 검은 공을 뽑을 가능성은 1/4×2/5=2/20입니다. A에서 검은 공, B에서 흰 공을 뽑을 가능성은 3/4×3/5=9/20입니다.</p><p>두 경우를 더하면 2/20+9/20=<strong>11/20</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ],
    "hard": [
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-61-similar\" data-pool-index=\"0\"><p>A 주머니에는 흰 공 4개와 검은 공 3개가, B 주머니에는 흰 공 3개와 검은 공 5개가 들어 있습니다. 각 주머니에서 공을 한 개씩 꺼낼 때, 두 공의 색이 서로 다를 가능성을 수로 나타내세요.</p><svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.4em auto\" viewBox=\"0 0 300 175\" role=\"img\" aria-label=\"A 주머니에는 흰 공 4개와 검은 공 3개, B 주머니에는 흰 공 3개와 검은 공 5개\"><g transform=\"translate(10 5)\"><path d=\"M43 29 Q30 11 45 14 Q60 7 70 14 Q80 7 95 14 Q110 11 97 29 Q130 49 125 103 Q121 145 70 145 Q19 145 15 103 Q10 49 43 29 Z\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><path d=\"M43 29 Q70 36 97 29\" fill=\"none\" stroke=\"#191511\"/><circle cx=\"37\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"37\" cy=\"92\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"92\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"92\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"37\" cy=\"122\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><text x=\"70\" y=\"164\" text-anchor=\"middle\" font-size=\"16\" font-family=\"inherit\">A</text></g><g transform=\"translate(160 5)\"><path d=\"M43 29 Q30 11 45 14 Q60 7 70 14 Q80 7 95 14 Q110 11 97 29 Q130 49 125 103 Q121 145 70 145 Q19 145 15 103 Q10 49 43 29 Z\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><path d=\"M43 29 Q70 36 97 29\" fill=\"none\" stroke=\"#191511\"/><circle cx=\"37\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"37\" cy=\"92\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"92\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"92\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"37\" cy=\"122\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"122\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><text x=\"70\" y=\"164\" text-anchor=\"middle\" font-size=\"16\" font-family=\"inherit\">B</text></g></svg></div>",
        "answer": "29/56",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-61-similar\"><p>A에서 흰 공, B에서 검은 공을 뽑을 가능성은 4/7×5/8=20/56입니다. A에서 검은 공, B에서 흰 공을 뽑을 가능성은 3/7×3/8=9/56입니다.</p><p>두 경우를 더하면 20/56+9/56=<strong>29/56</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-61-similar\" data-pool-index=\"1\"><p>A 주머니에는 흰 공 5개와 검은 공 4개가, B 주머니에는 흰 공 6개와 검은 공 3개가 들어 있습니다. 각 주머니에서 공을 한 개씩 꺼낼 때, 두 공의 색이 서로 다를 가능성을 수로 나타내세요.</p><svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.4em auto\" viewBox=\"0 0 300 175\" role=\"img\" aria-label=\"A 주머니에는 흰 공 5개와 검은 공 4개, B 주머니에는 흰 공 6개와 검은 공 3개\"><g transform=\"translate(10 5)\"><path d=\"M43 29 Q30 11 45 14 Q60 7 70 14 Q80 7 95 14 Q110 11 97 29 Q130 49 125 103 Q121 145 70 145 Q19 145 15 103 Q10 49 43 29 Z\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><path d=\"M43 29 Q70 36 97 29\" fill=\"none\" stroke=\"#191511\"/><circle cx=\"37\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"37\" cy=\"92\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"92\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"92\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"37\" cy=\"122\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"122\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"122\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><text x=\"70\" y=\"164\" text-anchor=\"middle\" font-size=\"16\" font-family=\"inherit\">A</text></g><g transform=\"translate(160 5)\"><path d=\"M43 29 Q30 11 45 14 Q60 7 70 14 Q80 7 95 14 Q110 11 97 29 Q130 49 125 103 Q121 145 70 145 Q19 145 15 103 Q10 49 43 29 Z\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><path d=\"M43 29 Q70 36 97 29\" fill=\"none\" stroke=\"#191511\"/><circle cx=\"37\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"37\" cy=\"92\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"92\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"92\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"37\" cy=\"122\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"122\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"122\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><text x=\"70\" y=\"164\" text-anchor=\"middle\" font-size=\"16\" font-family=\"inherit\">B</text></g></svg></div>",
        "answer": "13/27",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-61-similar\"><p>A에서 흰 공, B에서 검은 공을 뽑을 가능성은 5/9×3/9=15/81입니다. A에서 검은 공, B에서 흰 공을 뽑을 가능성은 4/9×6/9=24/81입니다.</p><p>두 경우를 더하면 15/81+24/81=39/81=<strong>13/27</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-61-similar\" data-pool-index=\"2\"><p>A 주머니에는 흰 공 3개와 검은 공 5개가, B 주머니에는 흰 공 5개와 검은 공 4개가 들어 있습니다. 각 주머니에서 공을 한 개씩 꺼낼 때, 두 공의 색이 서로 다를 가능성을 수로 나타내세요.</p><svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.4em auto\" viewBox=\"0 0 300 175\" role=\"img\" aria-label=\"A 주머니에는 흰 공 3개와 검은 공 5개, B 주머니에는 흰 공 5개와 검은 공 4개\"><g transform=\"translate(10 5)\"><path d=\"M43 29 Q30 11 45 14 Q60 7 70 14 Q80 7 95 14 Q110 11 97 29 Q130 49 125 103 Q121 145 70 145 Q19 145 15 103 Q10 49 43 29 Z\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><path d=\"M43 29 Q70 36 97 29\" fill=\"none\" stroke=\"#191511\"/><circle cx=\"37\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"37\" cy=\"92\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"92\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"92\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"37\" cy=\"122\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"122\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><text x=\"70\" y=\"164\" text-anchor=\"middle\" font-size=\"16\" font-family=\"inherit\">A</text></g><g transform=\"translate(160 5)\"><path d=\"M43 29 Q30 11 45 14 Q60 7 70 14 Q80 7 95 14 Q110 11 97 29 Q130 49 125 103 Q121 145 70 145 Q19 145 15 103 Q10 49 43 29 Z\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><path d=\"M43 29 Q70 36 97 29\" fill=\"none\" stroke=\"#191511\"/><circle cx=\"37\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"62\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"37\" cy=\"92\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"92\" r=\"10\" fill=\"#fff\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"92\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"37\" cy=\"122\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"122\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><circle cx=\"103\" cy=\"122\" r=\"10\" fill=\"#222\" stroke=\"#191511\" stroke-width=\"1.5\"/><text x=\"70\" y=\"164\" text-anchor=\"middle\" font-size=\"16\" font-family=\"inherit\">B</text></g></svg></div>",
        "answer": "37/72",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-61-similar\"><p>A에서 흰 공, B에서 검은 공을 뽑을 가능성은 3/8×4/9=12/72입니다. A에서 검은 공, B에서 흰 공을 뽑을 가능성은 5/8×5/9=25/72입니다.</p><p>두 경우를 더하면 12/72+25/72=<strong>37/72</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ]
  },
  "5-2-u6-t4-2": {
    "easy": [
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-54-similar\" data-pool-index=\"0\"><p>서로 다른 2명이 한 줄로 서는 순서를 같은 가능성으로 정할 때, 민수가 맨 앞에 서게 될 가능성을 수로 나타내세요.</p></div>",
        "answer": "1/2",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-54-similar\"><p>두 사람이 서는 순서는 2×1=2가지입니다. 민수를 맨 앞에 세우면 나머지 한 사람의 순서는 1=1가지입니다.</p><p>따라서 가능성은 <strong>1/2</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-54-similar\" data-pool-index=\"1\"><p>서로 다른 3명이 한 줄로 서는 순서를 같은 가능성으로 정할 때, 민수가 맨 앞에 서게 될 가능성을 수로 나타내세요.</p></div>",
        "answer": "1/3",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-54-similar\"><p>세 사람이 서는 순서는 3×2×1=6가지입니다. 민수를 맨 앞에 세우면 나머지 두 사람의 순서는 2×1=2가지입니다.</p><p>따라서 가능성은 <strong>1/3</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-54-similar\" data-pool-index=\"2\"><p>서로 다른 4명이 한 줄로 서는 순서를 같은 가능성으로 정할 때, 민수가 맨 앞에 서게 될 가능성을 수로 나타내세요.</p></div>",
        "answer": "1/4",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-54-similar\"><p>네 사람이 서는 순서는 4×3×2×1=24가지입니다. 민수를 맨 앞에 세우면 나머지 세 사람의 순서는 3×2×1=6가지입니다.</p><p>따라서 가능성은 <strong>1/4</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ],
    "hard": [
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-54-similar\" data-pool-index=\"0\"><p>서로 다른 4명이 한 줄로 서는 순서를 같은 가능성으로 정할 때, 민수가 맨 앞에, 영희가 맨 뒤에 서게 될 가능성을 수로 나타내세요.</p></div>",
        "answer": "1/12",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-54-similar\"><p>네 사람이 서는 순서는 4×3×2×1=24가지입니다. 민수를 맨 앞에, 영희를 맨 뒤에 세우면 나머지 두 사람의 순서는 2×1=2가지입니다.</p><p>따라서 가능성은 <strong>1/12</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-54-similar\" data-pool-index=\"1\"><p>서로 다른 5명이 한 줄로 서는 순서를 같은 가능성으로 정할 때, 민수가 맨 앞에, 영희가 맨 뒤에 서게 될 가능성을 수로 나타내세요.</p></div>",
        "answer": "1/20",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-54-similar\"><p>다섯 사람이 서는 순서는 5×4×3×2×1=120가지입니다. 민수를 맨 앞에, 영희를 맨 뒤에 세우면 나머지 세 사람의 순서는 3×2×1=6가지입니다.</p><p>따라서 가능성은 <strong>1/20</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-54-similar\" data-pool-index=\"2\"><p>서로 다른 6명이 한 줄로 서는 순서를 같은 가능성으로 정할 때, 민수가 맨 앞에, 영희가 맨 뒤에 서게 될 가능성을 수로 나타내세요.</p></div>",
        "answer": "1/30",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-54-similar\"><p>여섯 사람이 서는 순서는 6×5×4×3×2×1=720가지입니다. 민수를 맨 앞에, 영희를 맨 뒤에 세우면 나머지 네 사람의 순서는 4×3×2×1=24가지입니다.</p><p>따라서 가능성은 <strong>1/30</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ]
  },
  "5-2-u6-t4-3": {
    "easy": [
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-63-similar\" data-pool-index=\"0\"><p>○, × 중 하나를 표시하는 문제가 3개 있습니다. 각 문제에 ○와 × 중 하나를 같은 가능성으로 독립하여 표시할 때, 적어도 2문제를 맞힐 가능성을 수로 나타내세요.</p></div>",
        "answer": "1/2",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-63-similar\"><p>3문제의 정오 결과는 모두 2×2×2=8가지입니다.</p><p>3문제를 모두 맞히는 경우는 1가지, 2문제를 맞히는 경우는 틀린 한 문제를 고르는 경우와 같으므로 3가지입니다. 합하면 4가지이므로 적어도 2문제를 맞히는 가능성은 4/8=<strong>1/2</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-63-similar\" data-pool-index=\"1\"><p>○, × 중 하나를 표시하는 문제가 3개 있습니다. 각 문제에 ○와 × 중 하나를 같은 가능성으로 독립하여 표시할 때, 적어도 3문제를 맞힐 가능성을 수로 나타내세요.</p></div>",
        "answer": "1/8",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-63-similar\"><p>3문제의 정오 결과는 모두 2×2×2=8가지입니다.</p><p>3문제를 모두 맞히는 경우는 1가지입니다. 합하면 1가지이므로 가능성은 <strong>1/8</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-63-similar\" data-pool-index=\"2\"><p>○, × 중 하나를 표시하는 문제가 2개 있습니다. 각 문제에 ○와 × 중 하나를 같은 가능성으로 독립하여 표시할 때, 적어도 1문제를 맞힐 가능성을 수로 나타내세요.</p></div>",
        "answer": "3/4",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-63-similar\"><p>2문제의 정오 결과는 모두 2×2=4가지입니다.</p><p>2문제를 모두 맞히는 경우는 1가지, 1문제를 맞히는 경우는 틀린 한 문제를 고르는 경우와 같으므로 2가지입니다. 합하면 3가지이므로 가능성은 <strong>3/4</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ],
    "hard": [
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-63-similar\" data-pool-index=\"0\"><p>○, × 중 하나를 표시하는 문제가 5개 있습니다. 각 문제에 ○와 × 중 하나를 같은 가능성으로 독립하여 표시할 때, 적어도 4문제를 맞힐 가능성을 수로 나타내세요.</p></div>",
        "answer": "3/16",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-63-similar\"><p>5문제의 정오 결과는 모두 2×2×2×2×2=32가지입니다.</p><p>5문제를 모두 맞히는 경우는 1가지, 4문제를 맞히는 경우는 틀린 한 문제를 고르는 경우와 같으므로 5가지입니다. 합하면 6가지이므로 적어도 4문제를 맞히는 가능성은 6/32=<strong>3/16</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-63-similar\" data-pool-index=\"1\"><p>○, × 중 하나를 표시하는 문제가 6개 있습니다. 각 문제에 ○와 × 중 하나를 같은 가능성으로 독립하여 표시할 때, 적어도 4문제를 맞힐 가능성을 수로 나타내세요.</p></div>",
        "answer": "11/32",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-63-similar\"><p>6문제의 정오 결과는 모두 2×2×2×2×2×2=64가지입니다.</p><p>6문제를 모두 맞히는 경우는 1가지, 5문제를 맞히는 경우는 틀린 한 문제를 고르는 경우와 같으므로 6가지, 4문제를 맞히는 경우는 틀린 두 문제를 고르는 경우와 같으므로 6×5÷(2×1)=15가지입니다. 합하면 22가지이므로 적어도 4문제를 맞히는 가능성은 22/64=<strong>11/32</strong>입니다.</p></div>",
        "answerVisual": ""
      },
      {
        "prompt": "<div class=\"u6p116-question\" data-source-item-id=\"5-2-u6-practice-63-similar\" data-pool-index=\"2\"><p>○, × 중 하나를 표시하는 문제가 5개 있습니다. 각 문제에 ○와 × 중 하나를 같은 가능성으로 독립하여 표시할 때, 적어도 2문제를 맞힐 가능성을 수로 나타내세요.</p></div>",
        "answer": "13/16",
        "solution": "<div class=\"u6p116-solution\" data-source-answer=\"5-2-u6-practice-63-similar\"><p>5문제의 정오 결과는 모두 2×2×2×2×2=32가지입니다.</p><p>5문제를 모두 맞히는 경우는 1가지, 4문제를 맞히는 경우는 틀린 한 문제를 고르는 경우와 같으므로 5가지, 3문제를 맞히는 경우는 틀린 두 문제를 고르는 경우와 같으므로 5×4÷(2×1)=10가지, 2문제를 맞히는 경우는 틀린 세 문제를 고르는 경우와 같으므로 5×4×3÷(3×2×1)=10가지입니다. 합하면 26가지이므로 적어도 2문제를 맞히는 가능성은 26/32=<strong>13/16</strong>입니다.</p></div>",
        "answerVisual": ""
      }
    ]
  },
  "5-2-u6-t4-4": {
    "easy": [
      {
        "prompt": "2명이 각각 5개의 번호 중 하나를 같은 가능성으로 고릅니다. 적어도 두 명이 같은 번호를 고를 가능성을 분수로 나타내세요.<span hidden data-average-probability-kind=\"same-choice\" data-values=\"2,5\"></span>",
        "answer": "1/5",
        "solution": "2명이 번호를 고르는 방법은 모두 5×5=25가지이고, 모두 다른 번호를 고르는 방법은 5×4=20가지입니다. 적어도 두 명이 같은 번호를 고르는 방법은 25-20=5가지이므로 가능성은 5/25=1/5입니다.",
        "answerVisual": ""
      },
      {
        "prompt": "2명이 각각 4개의 번호 중 하나를 같은 가능성으로 고릅니다. 적어도 두 명이 같은 번호를 고를 가능성을 분수로 나타내세요.<span hidden data-average-probability-kind=\"same-choice\" data-values=\"2,4\"></span>",
        "answer": "1/4",
        "solution": "2명이 번호를 고르는 방법은 모두 4×4=16가지이고, 모두 다른 번호를 고르는 방법은 4×3=12가지입니다. 적어도 두 명이 같은 번호를 고르는 방법은 16-12=4가지이므로 가능성은 4/16=1/4입니다.",
        "answerVisual": ""
      },
      {
        "prompt": "2명이 각각 6개의 번호 중 하나를 같은 가능성으로 고릅니다. 적어도 두 명이 같은 번호를 고를 가능성을 분수로 나타내세요.<span hidden data-average-probability-kind=\"same-choice\" data-values=\"2,6\"></span>",
        "answer": "1/6",
        "solution": "2명이 번호를 고르는 방법은 모두 6×6=36가지이고, 모두 다른 번호를 고르는 방법은 6×5=30가지입니다. 적어도 두 명이 같은 번호를 고르는 방법은 36-30=6가지이므로 가능성은 6/36=1/6입니다.",
        "answerVisual": ""
      }
    ],
    "hard": [
      {
        "prompt": "4명이 각각 5개의 번호 중 하나를 같은 가능성으로 고릅니다. 적어도 두 명이 같은 번호를 고를 가능성을 분수로 나타내세요.<span hidden data-average-probability-kind=\"same-choice\" data-values=\"4,5\"></span>",
        "answer": "101/125",
        "solution": "4명이 번호를 고르는 방법은 모두 5×5×5×5=625가지이고, 모두 다른 번호를 고르는 방법은 5×4×3×2=120가지입니다. 적어도 두 명이 같은 번호를 고르는 방법은 625-120=505가지이므로 가능성은 505/625=101/125입니다.",
        "answerVisual": ""
      },
      {
        "prompt": "3명이 각각 8개의 번호 중 하나를 같은 가능성으로 고릅니다. 적어도 두 명이 같은 번호를 고를 가능성을 분수로 나타내세요.<span hidden data-average-probability-kind=\"same-choice\" data-values=\"3,8\"></span>",
        "answer": "11/32",
        "solution": "3명이 번호를 고르는 방법은 모두 8×8×8=512가지이고, 모두 다른 번호를 고르는 방법은 8×7×6=336가지입니다. 적어도 두 명이 같은 번호를 고르는 방법은 512-336=176가지이므로 가능성은 176/512=11/32입니다.",
        "answerVisual": ""
      },
      {
        "prompt": "4명이 각각 6개의 번호 중 하나를 같은 가능성으로 고릅니다. 적어도 두 명이 같은 번호를 고를 가능성을 분수로 나타내세요.<span hidden data-average-probability-kind=\"same-choice\" data-values=\"4,6\"></span>",
        "answer": "13/18",
        "solution": "4명이 번호를 고르는 방법은 모두 6×6×6×6=1296가지이고, 모두 다른 번호를 고르는 방법은 6×5×4×3=360가지입니다. 적어도 두 명이 같은 번호를 고르는 방법은 1296-360=936가지이므로 가능성은 936/1296=13/18입니다.",
        "answerVisual": ""
      }
    ]
  },
  "5-2-u6-t4-5": {
    "easy": [
      {
        "prompt": "똑같은 크기의 2칸 중 1칸이 파란색인 회전판 가와, 똑같은 크기의 2칸 중 1칸이 파란색인 회전판 나를 각각 한 번씩 돌립니다. 적어도 한 회전판의 바늘이 파란색 칸에 멈출 가능성을 분수로 나타내세요. (바늘은 칸의 경계에 멈추지 않습니다.)<span hidden data-average-probability-kind=\"at-least-one\" data-values=\"1,2,1,2\"></span>",
        "answer": "3/4",
        "solution": "두 바늘이 멈추는 칸을 짝지으면 모두 2×2=4가지입니다. 두 바늘이 모두 파란색이 아닌 칸에 멈추는 경우는 1×1=1가지이므로 적어도 한 바늘이 파란색 칸에 멈추는 경우는 4-1=3가지이고, 가능성은 3/4입니다.",
        "answerVisual": ""
      },
      {
        "prompt": "똑같은 크기의 3칸 중 1칸이 파란색인 회전판 가와, 똑같은 크기의 2칸 중 1칸이 파란색인 회전판 나를 각각 한 번씩 돌립니다. 적어도 한 회전판의 바늘이 파란색 칸에 멈출 가능성을 분수로 나타내세요. (바늘은 칸의 경계에 멈추지 않습니다.)<span hidden data-average-probability-kind=\"at-least-one\" data-values=\"1,3,1,2\"></span>",
        "answer": "2/3",
        "solution": "두 바늘이 멈추는 칸을 짝지으면 모두 3×2=6가지입니다. 두 바늘이 모두 파란색이 아닌 칸에 멈추는 경우는 2×1=2가지이므로 적어도 한 바늘이 파란색 칸에 멈추는 경우는 6-2=4가지이고, 가능성은 4/6=2/3입니다.",
        "answerVisual": ""
      },
      {
        "prompt": "똑같은 크기의 4칸 중 1칸이 파란색인 회전판 가와, 똑같은 크기의 3칸 중 1칸이 파란색인 회전판 나를 각각 한 번씩 돌립니다. 적어도 한 회전판의 바늘이 파란색 칸에 멈출 가능성을 분수로 나타내세요. (바늘은 칸의 경계에 멈추지 않습니다.)<span hidden data-average-probability-kind=\"at-least-one\" data-values=\"1,4,1,3\"></span>",
        "answer": "1/2",
        "solution": "두 바늘이 멈추는 칸을 짝지으면 모두 4×3=12가지입니다. 두 바늘이 모두 파란색이 아닌 칸에 멈추는 경우는 3×2=6가지이므로 적어도 한 바늘이 파란색 칸에 멈추는 경우는 12-6=6가지이고, 가능성은 6/12=1/2입니다.",
        "answerVisual": ""
      }
    ],
    "hard": [
      {
        "prompt": "똑같은 크기의 6칸 중 4칸이 파란색인 회전판 가와, 똑같은 크기의 8칸 중 5칸이 파란색인 회전판 나를 각각 한 번씩 돌립니다. 적어도 한 회전판의 바늘이 파란색 칸에 멈출 가능성을 분수로 나타내세요. (바늘은 칸의 경계에 멈추지 않습니다.)<span hidden data-average-probability-kind=\"at-least-one\" data-values=\"4,6,5,8\"></span>",
        "answer": "7/8",
        "solution": "두 바늘이 멈추는 칸을 짝지으면 모두 6×8=48가지입니다. 두 바늘이 모두 파란색이 아닌 칸에 멈추는 경우는 2×3=6가지이므로 적어도 한 바늘이 파란색 칸에 멈추는 경우는 48-6=42가지이고, 가능성은 42/48=7/8입니다.",
        "answerVisual": ""
      },
      {
        "prompt": "똑같은 크기의 7칸 중 3칸이 파란색인 회전판 가와, 똑같은 크기의 5칸 중 2칸이 파란색인 회전판 나를 각각 한 번씩 돌립니다. 적어도 한 회전판의 바늘이 파란색 칸에 멈출 가능성을 분수로 나타내세요. (바늘은 칸의 경계에 멈추지 않습니다.)<span hidden data-average-probability-kind=\"at-least-one\" data-values=\"3,7,2,5\"></span>",
        "answer": "23/35",
        "solution": "두 바늘이 멈추는 칸을 짝지으면 모두 7×5=35가지입니다. 두 바늘이 모두 파란색이 아닌 칸에 멈추는 경우는 4×3=12가지이므로 적어도 한 바늘이 파란색 칸에 멈추는 경우는 35-12=23가지이고, 가능성은 23/35입니다.",
        "answerVisual": ""
      },
      {
        "prompt": "똑같은 크기의 9칸 중 4칸이 파란색인 회전판 가와, 똑같은 크기의 6칸 중 5칸이 파란색인 회전판 나를 각각 한 번씩 돌립니다. 적어도 한 회전판의 바늘이 파란색 칸에 멈출 가능성을 분수로 나타내세요. (바늘은 칸의 경계에 멈추지 않습니다.)<span hidden data-average-probability-kind=\"at-least-one\" data-values=\"4,9,5,6\"></span>",
        "answer": "49/54",
        "solution": "두 바늘이 멈추는 칸을 짝지으면 모두 9×6=54가지입니다. 두 바늘이 모두 파란색이 아닌 칸에 멈추는 경우는 5×1=5가지이므로 적어도 한 바늘이 파란색 칸에 멈추는 경우는 54-5=49가지이고, 가능성은 49/54입니다.",
        "answerVisual": ""
      }
    ]
  }
});
})(typeof window !== "undefined" ? window : globalThis);
