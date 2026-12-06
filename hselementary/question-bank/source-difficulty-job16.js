// 2026-12-02 쉬움·어려움 문항 묶음 job16(5-2 심화 분수의 곱셈 30유형) — 답은 scratchpad diff-job16/verify.py로 독립 검산.
(function (root) {
  "use strict";
  const P = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  Object.assign(P, {
    "5-2-u2-practice-63-original": {
      "easy": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-63-original\" data-pool-index=\"0\"><p>4/3, 6/5의 어느 것에 곱하여도 자연수가 되는 분수 중에서 가장 작은 수를 구하여라.</p></div>",
          "answer": "15/2",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-63-original\"><p>4/3에 곱하여 자연수가 되려면 곱하는 분수의 분자는 3의 배수이고 분모는 4의 약수여야 합니다. 6/5에 대해서는 분자가 5의 배수, 분모가 6의 약수여야 합니다.</p><p>가장 작은 분수는 분자를 3와 5의 최소공배수 15, 분모를 4와 6의 최대공약수 2로 한 것이므로 <strong>15/2</strong>입니다. 두 곱은 각각 10, 9로 모두 자연수입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-63-original\" data-pool-index=\"1\"><p>3/2, 9/4의 어느 것에 곱하여도 자연수가 되는 분수 중에서 가장 작은 수를 구하여라.</p></div>",
          "answer": "4/3",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-63-original\"><p>3/2에 곱하여 자연수가 되려면 곱하는 분수의 분자는 2의 배수이고 분모는 3의 약수여야 합니다. 9/4에 대해서는 분자가 4의 배수, 분모가 9의 약수여야 합니다.</p><p>가장 작은 분수는 분자를 2와 4의 최소공배수 4, 분모를 3와 9의 최대공약수 3로 한 것이므로 <strong>4/3</strong>입니다. 두 곱은 각각 2, 3로 모두 자연수입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-63-original\" data-pool-index=\"2\"><p>8/5, 12/7의 어느 것에 곱하여도 자연수가 되는 분수 중에서 가장 작은 수를 구하여라.</p></div>",
          "answer": "35/4",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-63-original\"><p>8/5에 곱하여 자연수가 되려면 곱하는 분수의 분자는 5의 배수이고 분모는 8의 약수여야 합니다. 12/7에 대해서는 분자가 7의 배수, 분모가 12의 약수여야 합니다.</p><p>가장 작은 분수는 분자를 5와 7의 최소공배수 35, 분모를 8와 12의 최대공약수 4로 한 것이므로 <strong>35/4</strong>입니다. 두 곱은 각각 14, 15로 모두 자연수입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-63-original\" data-pool-index=\"0\"><p>84/25, 63/40의 어느 것에 곱하여도 자연수가 되는 분수 중에서 가장 작은 수를 구하여라.</p></div>",
          "answer": "200/21",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-63-original\"><p>84/25에 곱하여 자연수가 되려면 곱하는 분수의 분자는 25의 배수이고 분모는 84의 약수여야 합니다. 63/40에 대해서는 분자가 40의 배수, 분모가 63의 약수여야 합니다.</p><p>가장 작은 분수는 분자를 25와 40의 최소공배수 200, 분모를 84와 63의 최대공약수 21로 한 것이므로 <strong>200/21</strong>입니다. 두 곱은 각각 32, 15로 모두 자연수입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-63-original\" data-pool-index=\"1\"><p>90/77, 150/91의 어느 것에 곱하여도 자연수가 되는 분수 중에서 가장 작은 수를 구하여라.</p></div>",
          "answer": "1001/30",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-63-original\"><p>90/77에 곱하여 자연수가 되려면 곱하는 분수의 분자는 77의 배수이고 분모는 90의 약수여야 합니다. 150/91에 대해서는 분자가 91의 배수, 분모가 150의 약수여야 합니다.</p><p>가장 작은 분수는 분자를 77와 91의 최소공배수 1001, 분모를 90와 150의 최대공약수 30로 한 것이므로 <strong>1001/30</strong>입니다. 두 곱은 각각 39, 55로 모두 자연수입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-63-original\" data-pool-index=\"2\"><p>56/45, 98/75의 어느 것에 곱하여도 자연수가 되는 분수 중에서 가장 작은 수를 구하여라.</p></div>",
          "answer": "225/14",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-63-original\"><p>56/45에 곱하여 자연수가 되려면 곱하는 분수의 분자는 45의 배수이고 분모는 56의 약수여야 합니다. 98/75에 대해서는 분자가 75의 배수, 분모가 98의 약수여야 합니다.</p><p>가장 작은 분수는 분자를 45와 75의 최소공배수 225, 분모를 56와 98의 최대공약수 14로 한 것이므로 <strong>225/14</strong>입니다. 두 곱은 각각 20, 21로 모두 자연수입니다.</p></div>"
        }
      ]
    },
    "5-2-u2-practice-64-original": {
      "easy": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-64-original\" data-pool-index=\"0\"><p>세 분수 2/3, 4/9, 8/15에 각각 어떤 분수를 곱하였더니 계산 결과가 모두 자연수가 되었다. 어떤 분수 중에서 가장 작은 분수를 구하여라.</p></div>",
          "answer": "45/2",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-64-original\"><p>세 분수에 같은 분수를 곱해 모두 자연수가 되려면 곱하는 분수의 분자는 3, 9, 15의 공배수이고 분모는 2, 4, 8의 공약수여야 합니다.</p><p>가장 작은 분수는 분자를 세 분모의 최소공배수 45, 분모를 세 분자의 최대공약수 2로 한 것이므로 <strong>45/2</strong>입니다. 세 곱은 각각 15, 10, 12로 모두 자연수입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-64-original\" data-pool-index=\"1\"><p>세 분수 3/4, 9/8, 15/16에 각각 어떤 분수를 곱하였더니 계산 결과가 모두 자연수가 되었다. 어떤 분수 중에서 가장 작은 분수를 구하여라.</p></div>",
          "answer": "16/3",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-64-original\"><p>세 분수에 같은 분수를 곱해 모두 자연수가 되려면 곱하는 분수의 분자는 4, 8, 16의 공배수이고 분모는 3, 9, 15의 공약수여야 합니다.</p><p>가장 작은 분수는 분자를 세 분모의 최소공배수 16, 분모를 세 분자의 최대공약수 3로 한 것이므로 <strong>16/3</strong>입니다. 세 곱은 각각 4, 6, 5로 모두 자연수입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-64-original\" data-pool-index=\"2\"><p>세 분수 5/6, 10/9, 15/4에 각각 어떤 분수를 곱하였더니 계산 결과가 모두 자연수가 되었다. 어떤 분수 중에서 가장 작은 분수를 구하여라.</p></div>",
          "answer": "36/5",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-64-original\"><p>세 분수에 같은 분수를 곱해 모두 자연수가 되려면 곱하는 분수의 분자는 6, 9, 4의 공배수이고 분모는 5, 10, 15의 공약수여야 합니다.</p><p>가장 작은 분수는 분자를 세 분모의 최소공배수 36, 분모를 세 분자의 최대공약수 5로 한 것이므로 <strong>36/5</strong>입니다. 세 곱은 각각 6, 8, 27로 모두 자연수입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-64-original\" data-pool-index=\"0\"><p>세 분수 12/35, 18/55, 30/77에 각각 어떤 분수를 곱하였더니 계산 결과가 모두 자연수가 되었다. 어떤 분수 중에서 가장 작은 분수를 구하여라.</p></div>",
          "answer": "385/6",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-64-original\"><p>세 분수에 같은 분수를 곱해 모두 자연수가 되려면 곱하는 분수의 분자는 35, 55, 77의 공배수이고 분모는 12, 18, 30의 공약수여야 합니다.</p><p>가장 작은 분수는 분자를 세 분모의 최소공배수 385, 분모를 세 분자의 최대공약수 6로 한 것이므로 <strong>385/6</strong>입니다. 세 곱은 각각 22, 21, 25로 모두 자연수입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-64-original\" data-pool-index=\"1\"><p>세 분수 20/21, 45/28, 75/44에 각각 어떤 분수를 곱하였더니 계산 결과가 모두 자연수가 되었다. 어떤 분수 중에서 가장 작은 분수를 구하여라.</p></div>",
          "answer": "924/5",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-64-original\"><p>세 분수에 같은 분수를 곱해 모두 자연수가 되려면 곱하는 분수의 분자는 21, 28, 44의 공배수이고 분모는 20, 45, 75의 공약수여야 합니다.</p><p>가장 작은 분수는 분자를 세 분모의 최소공배수 924, 분모를 세 분자의 최대공약수 5로 한 것이므로 <strong>924/5</strong>입니다. 세 곱은 각각 176, 297, 315로 모두 자연수입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-64-original\" data-pool-index=\"2\"><p>세 분수 14/15, 21/25, 35/36에 각각 어떤 분수를 곱하였더니 계산 결과가 모두 자연수가 되었다. 어떤 분수 중에서 가장 작은 분수를 구하여라.</p></div>",
          "answer": "900/7",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-64-original\"><p>세 분수에 같은 분수를 곱해 모두 자연수가 되려면 곱하는 분수의 분자는 15, 25, 36의 공배수이고 분모는 14, 21, 35의 공약수여야 합니다.</p><p>가장 작은 분수는 분자를 세 분모의 최소공배수 900, 분모를 세 분자의 최대공약수 7로 한 것이므로 <strong>900/7</strong>입니다. 세 곱은 각각 120, 108, 125로 모두 자연수입니다.</p></div>"
        }
      ]
    },
    "5-2-u2-practice-65-original": {
      "easy": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-65-original\" data-pool-index=\"0\"><p>어떤 분수에 1 1/2, 2 1/4, 3 3/4을 각각 곱하면 곱이 모두 자연수가 된다. 어떤 분수 중 가장 작은 분수를 기약분수로 나타내어라.</p></div>",
          "answer": "4/3",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-65-original\"><p>대분수를 가분수로 나타내면 3/2, 9/4, 15/4입니다. 어떤 분수에 곱하여 모두 자연수가 되려면 어떤 분수의 분자는 세 분모의 공배수, 분모는 세 분자의 공약수여야 합니다.</p><p>가장 작은 분수는 분자가 세 분모의 최소공배수 4, 분모가 세 분자의 최대공약수 3이므로 기약분수로 나타내면 <strong>4/3</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-65-original\" data-pool-index=\"1\"><p>어떤 분수에 1 2/5, 2 1/10, 3 1/2을 각각 곱하면 곱이 모두 자연수가 된다. 어떤 분수 중 가장 작은 분수를 기약분수로 나타내어라.</p></div>",
          "answer": "10/7",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-65-original\"><p>대분수를 가분수로 나타내면 7/5, 21/10, 7/2입니다. 어떤 분수에 곱하여 모두 자연수가 되려면 어떤 분수의 분자는 세 분모의 공배수, 분모는 세 분자의 공약수여야 합니다.</p><p>가장 작은 분수는 분자가 세 분모의 최소공배수 10, 분모가 세 분자의 최대공약수 7이므로 기약분수로 나타내면 <strong>10/7</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-65-original\" data-pool-index=\"2\"><p>어떤 분수에 1 1/5, 2 2/5, 3 3/5을 각각 곱하면 곱이 모두 자연수가 된다. 어떤 분수 중 가장 작은 분수를 기약분수로 나타내어라.</p></div>",
          "answer": "5/6",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-65-original\"><p>대분수를 가분수로 나타내면 6/5, 12/5, 18/5입니다. 어떤 분수에 곱하여 모두 자연수가 되려면 어떤 분수의 분자는 세 분모의 공배수, 분모는 세 분자의 공약수여야 합니다.</p><p>가장 작은 분수는 분자가 세 분모의 최소공배수 5, 분모가 세 분자의 최대공약수 6이므로 기약분수로 나타내면 <strong>5/6</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-65-original\" data-pool-index=\"0\"><p>어떤 분수에 2 2/9, 1 7/8, 3 3/4을 각각 곱하면 곱이 모두 자연수가 된다. 어떤 분수 중 가장 작은 분수를 기약분수로 나타내어라.</p></div>",
          "answer": "72/5",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-65-original\"><p>대분수를 가분수로 나타내면 20/9, 15/8, 15/4입니다. 어떤 분수에 곱하여 모두 자연수가 되려면 어떤 분수의 분자는 세 분모의 공배수, 분모는 세 분자의 공약수여야 합니다.</p><p>가장 작은 분수는 분자가 세 분모의 최소공배수 72, 분모가 세 분자의 최대공약수 5이므로 기약분수로 나타내면 <strong>72/5</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-65-original\" data-pool-index=\"1\"><p>어떤 분수에 1 5/7, 2 5/8, 3 3/4을 각각 곱하면 곱이 모두 자연수가 된다. 어떤 분수 중 가장 작은 분수를 기약분수로 나타내어라.</p></div>",
          "answer": "56/3",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-65-original\"><p>대분수를 가분수로 나타내면 12/7, 21/8, 15/4입니다. 어떤 분수에 곱하여 모두 자연수가 되려면 어떤 분수의 분자는 세 분모의 공배수, 분모는 세 분자의 공약수여야 합니다.</p><p>가장 작은 분수는 분자가 세 분모의 최소공배수 56, 분모가 세 분자의 최대공약수 3이므로 기약분수로 나타내면 <strong>56/3</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-65-original\" data-pool-index=\"2\"><p>어떤 분수에 3 1/3, 1 7/9, 2 2/15을 각각 곱하면 곱이 모두 자연수가 된다. 어떤 분수 중 가장 작은 분수를 기약분수로 나타내어라.</p></div>",
          "answer": "45/2",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-65-original\"><p>대분수를 가분수로 나타내면 10/3, 16/9, 32/15입니다. 어떤 분수에 곱하여 모두 자연수가 되려면 어떤 분수의 분자는 세 분모의 공배수, 분모는 세 분자의 공약수여야 합니다.</p><p>가장 작은 분수는 분자가 세 분모의 최소공배수 45, 분모가 세 분자의 최대공약수 2이므로 기약분수로 나타내면 <strong>45/2</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u2-practice-66-original": {
      "easy": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-66-original\" data-pool-index=\"0\"><p>다음 수직선에서 ㉠, ㉡, ㉢의 위치에 있는 수를 각각 구하여라.</p><svg class=\"u2p83-line\" viewBox=\"0 0 415 75\" role=\"img\" aria-label=\"1/4에서 3과 1/4까지 네 등분한 수직선의 안쪽 세 눈금이 차례로 ㉠, ㉡, ㉢\"><g fill=\"none\" stroke=\"#191511\" stroke-width=\"1.5\"><path d=\"M15 35 H330\"/><path d=\"M45 30v12\"/><path d=\"M110 30v12\"/><path d=\"M175 30v12\"/><path d=\"M240 30v12\"/><path d=\"M305 30v12\"/><path d=\"M45 35 Q77.5 7 110 35\" stroke-dasharray=\"2 2\"/><path d=\"M110 35 Q142.5 7 175 35\" stroke-dasharray=\"2 2\"/><path d=\"M175 35 Q207.5 7 240 35\" stroke-dasharray=\"2 2\"/><path d=\"M240 35 Q272.5 7 305 35\" stroke-dasharray=\"2 2\"/><path data-equal-interval=\"1\" d=\"M77.5 17v8 M80.5 17v8\"/><path data-equal-interval=\"2\" d=\"M142.5 17v8 M145.5 17v8\"/><path data-equal-interval=\"3\" d=\"M207.5 17v8 M210.5 17v8\"/><path data-equal-interval=\"4\" d=\"M272.5 17v8 M275.5 17v8\"/><path data-numberline-arrows=\"both\" d=\"M15 35l8-5v10z M330 35l-8-5v10z\" fill=\"#191511\"/></g><g font-size=\"17\" fill=\"#191511\"><g data-endpoint=\" 1/4\"><text x=\"35\" y=\"60\" text-anchor=\"end\"></text><text x=\"46\" y=\"53\" text-anchor=\"middle\" font-size=\"13\">1</text><path d=\"M39 56h14\" stroke=\"#191511\"/><text x=\"46\" y=\"69\" text-anchor=\"middle\" font-size=\"13\">4</text></g><g data-endpoint=\"3 1/4\"><text x=\"295\" y=\"60\" text-anchor=\"end\">3</text><text x=\"306\" y=\"53\" text-anchor=\"middle\" font-size=\"13\">1</text><path d=\"M299 56h14\" stroke=\"#191511\"/><text x=\"306\" y=\"69\" text-anchor=\"middle\" font-size=\"13\">4</text></g><text x=\"110\" y=\"62\" text-anchor=\"middle\">㉠</text><text x=\"175\" y=\"62\" text-anchor=\"middle\">㉡</text><text x=\"240\" y=\"62\" text-anchor=\"middle\">㉢</text></g></svg></div>",
          "answer": "㉠ 1, ㉡ 1 3/4, ㉢ 2 1/2",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-66-original\"><p>두 끝값의 차는 13/4−1/4=3이므로 한 간격은 3÷4=3/4입니다.</p><p>1/4에 한 간격씩 차례로 더하면 <strong>㉠ 1, ㉡ 1 3/4, ㉢ 2 1/2</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-66-original\" data-pool-index=\"1\"><p>다음 수직선에서 ㉠, ㉡, ㉢의 위치에 있는 수를 각각 구하여라.</p><svg class=\"u2p83-line\" viewBox=\"0 0 415 75\" role=\"img\" aria-label=\"1/3에서 2와 1/3까지 네 등분한 수직선의 안쪽 세 눈금이 차례로 ㉠, ㉡, ㉢\"><g fill=\"none\" stroke=\"#191511\" stroke-width=\"1.5\"><path d=\"M15 35 H330\"/><path d=\"M45 30v12\"/><path d=\"M110 30v12\"/><path d=\"M175 30v12\"/><path d=\"M240 30v12\"/><path d=\"M305 30v12\"/><path d=\"M45 35 Q77.5 7 110 35\" stroke-dasharray=\"2 2\"/><path d=\"M110 35 Q142.5 7 175 35\" stroke-dasharray=\"2 2\"/><path d=\"M175 35 Q207.5 7 240 35\" stroke-dasharray=\"2 2\"/><path d=\"M240 35 Q272.5 7 305 35\" stroke-dasharray=\"2 2\"/><path data-equal-interval=\"1\" d=\"M77.5 17v8 M80.5 17v8\"/><path data-equal-interval=\"2\" d=\"M142.5 17v8 M145.5 17v8\"/><path data-equal-interval=\"3\" d=\"M207.5 17v8 M210.5 17v8\"/><path data-equal-interval=\"4\" d=\"M272.5 17v8 M275.5 17v8\"/><path data-numberline-arrows=\"both\" d=\"M15 35l8-5v10z M330 35l-8-5v10z\" fill=\"#191511\"/></g><g font-size=\"17\" fill=\"#191511\"><g data-endpoint=\" 1/3\"><text x=\"35\" y=\"60\" text-anchor=\"end\"></text><text x=\"46\" y=\"53\" text-anchor=\"middle\" font-size=\"13\">1</text><path d=\"M39 56h14\" stroke=\"#191511\"/><text x=\"46\" y=\"69\" text-anchor=\"middle\" font-size=\"13\">3</text></g><g data-endpoint=\"2 1/3\"><text x=\"295\" y=\"60\" text-anchor=\"end\">2</text><text x=\"306\" y=\"53\" text-anchor=\"middle\" font-size=\"13\">1</text><path d=\"M299 56h14\" stroke=\"#191511\"/><text x=\"306\" y=\"69\" text-anchor=\"middle\" font-size=\"13\">3</text></g><text x=\"110\" y=\"62\" text-anchor=\"middle\">㉠</text><text x=\"175\" y=\"62\" text-anchor=\"middle\">㉡</text><text x=\"240\" y=\"62\" text-anchor=\"middle\">㉢</text></g></svg></div>",
          "answer": "㉠ 5/6, ㉡ 1 1/3, ㉢ 1 5/6",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-66-original\"><p>두 끝값의 차는 7/3−1/3=2이므로 한 간격은 2÷4=1/2입니다.</p><p>1/3에 한 간격씩 차례로 더하면 <strong>㉠ 5/6, ㉡ 1 1/3, ㉢ 1 5/6</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-66-original\" data-pool-index=\"2\"><p>다음 수직선에서 ㉠, ㉡, ㉢의 위치에 있는 수를 각각 구하여라.</p><svg class=\"u2p83-line\" viewBox=\"0 0 415 75\" role=\"img\" aria-label=\"1/6에서 3과 1/6까지 네 등분한 수직선의 안쪽 세 눈금이 차례로 ㉠, ㉡, ㉢\"><g fill=\"none\" stroke=\"#191511\" stroke-width=\"1.5\"><path d=\"M15 35 H330\"/><path d=\"M45 30v12\"/><path d=\"M110 30v12\"/><path d=\"M175 30v12\"/><path d=\"M240 30v12\"/><path d=\"M305 30v12\"/><path d=\"M45 35 Q77.5 7 110 35\" stroke-dasharray=\"2 2\"/><path d=\"M110 35 Q142.5 7 175 35\" stroke-dasharray=\"2 2\"/><path d=\"M175 35 Q207.5 7 240 35\" stroke-dasharray=\"2 2\"/><path d=\"M240 35 Q272.5 7 305 35\" stroke-dasharray=\"2 2\"/><path data-equal-interval=\"1\" d=\"M77.5 17v8 M80.5 17v8\"/><path data-equal-interval=\"2\" d=\"M142.5 17v8 M145.5 17v8\"/><path data-equal-interval=\"3\" d=\"M207.5 17v8 M210.5 17v8\"/><path data-equal-interval=\"4\" d=\"M272.5 17v8 M275.5 17v8\"/><path data-numberline-arrows=\"both\" d=\"M15 35l8-5v10z M330 35l-8-5v10z\" fill=\"#191511\"/></g><g font-size=\"17\" fill=\"#191511\"><g data-endpoint=\" 1/6\"><text x=\"35\" y=\"60\" text-anchor=\"end\"></text><text x=\"46\" y=\"53\" text-anchor=\"middle\" font-size=\"13\">1</text><path d=\"M39 56h14\" stroke=\"#191511\"/><text x=\"46\" y=\"69\" text-anchor=\"middle\" font-size=\"13\">6</text></g><g data-endpoint=\"3 1/6\"><text x=\"295\" y=\"60\" text-anchor=\"end\">3</text><text x=\"306\" y=\"53\" text-anchor=\"middle\" font-size=\"13\">1</text><path d=\"M299 56h14\" stroke=\"#191511\"/><text x=\"306\" y=\"69\" text-anchor=\"middle\" font-size=\"13\">6</text></g><text x=\"110\" y=\"62\" text-anchor=\"middle\">㉠</text><text x=\"175\" y=\"62\" text-anchor=\"middle\">㉡</text><text x=\"240\" y=\"62\" text-anchor=\"middle\">㉢</text></g></svg></div>",
          "answer": "㉠ 11/12, ㉡ 1 2/3, ㉢ 2 5/12",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-66-original\"><p>두 끝값의 차는 19/6−1/6=3이므로 한 간격은 3÷4=3/4입니다.</p><p>1/6에 한 간격씩 차례로 더하면 <strong>㉠ 11/12, ㉡ 1 2/3, ㉢ 2 5/12</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-66-original\" data-pool-index=\"0\"><p>다음 수직선에서 ㉠, ㉡, ㉢의 위치에 있는 수를 각각 구하여라.</p><svg class=\"u2p83-line\" viewBox=\"0 0 415 75\" role=\"img\" aria-label=\"5/6에서 7과 1/4까지 네 등분한 수직선의 안쪽 세 눈금이 차례로 ㉠, ㉡, ㉢\"><g fill=\"none\" stroke=\"#191511\" stroke-width=\"1.5\"><path d=\"M15 35 H330\"/><path d=\"M45 30v12\"/><path d=\"M110 30v12\"/><path d=\"M175 30v12\"/><path d=\"M240 30v12\"/><path d=\"M305 30v12\"/><path d=\"M45 35 Q77.5 7 110 35\" stroke-dasharray=\"2 2\"/><path d=\"M110 35 Q142.5 7 175 35\" stroke-dasharray=\"2 2\"/><path d=\"M175 35 Q207.5 7 240 35\" stroke-dasharray=\"2 2\"/><path d=\"M240 35 Q272.5 7 305 35\" stroke-dasharray=\"2 2\"/><path data-equal-interval=\"1\" d=\"M77.5 17v8 M80.5 17v8\"/><path data-equal-interval=\"2\" d=\"M142.5 17v8 M145.5 17v8\"/><path data-equal-interval=\"3\" d=\"M207.5 17v8 M210.5 17v8\"/><path data-equal-interval=\"4\" d=\"M272.5 17v8 M275.5 17v8\"/><path data-numberline-arrows=\"both\" d=\"M15 35l8-5v10z M330 35l-8-5v10z\" fill=\"#191511\"/></g><g font-size=\"17\" fill=\"#191511\"><g data-endpoint=\" 5/6\"><text x=\"35\" y=\"60\" text-anchor=\"end\"></text><text x=\"46\" y=\"53\" text-anchor=\"middle\" font-size=\"13\">5</text><path d=\"M39 56h14\" stroke=\"#191511\"/><text x=\"46\" y=\"69\" text-anchor=\"middle\" font-size=\"13\">6</text></g><g data-endpoint=\"7 1/4\"><text x=\"295\" y=\"60\" text-anchor=\"end\">7</text><text x=\"306\" y=\"53\" text-anchor=\"middle\" font-size=\"13\">1</text><path d=\"M299 56h14\" stroke=\"#191511\"/><text x=\"306\" y=\"69\" text-anchor=\"middle\" font-size=\"13\">4</text></g><text x=\"110\" y=\"62\" text-anchor=\"middle\">㉠</text><text x=\"175\" y=\"62\" text-anchor=\"middle\">㉡</text><text x=\"240\" y=\"62\" text-anchor=\"middle\">㉢</text></g></svg></div>",
          "answer": "㉠ 2 7/16, ㉡ 4 1/24, ㉢ 5 31/48",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-66-original\"><p>두 끝값의 차는 29/4−5/6=77/12이므로 한 간격은 77/12÷4=77/48입니다.</p><p>5/6에 한 간격씩 차례로 더하면 <strong>㉠ 2 7/16, ㉡ 4 1/24, ㉢ 5 31/48</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-66-original\" data-pool-index=\"1\"><p>다음 수직선에서 ㉠, ㉡, ㉢의 위치에 있는 수를 각각 구하여라.</p><svg class=\"u2p83-line\" viewBox=\"0 0 415 75\" role=\"img\" aria-label=\"3/8에서 5와 5/12까지 네 등분한 수직선의 안쪽 세 눈금이 차례로 ㉠, ㉡, ㉢\"><g fill=\"none\" stroke=\"#191511\" stroke-width=\"1.5\"><path d=\"M15 35 H330\"/><path d=\"M45 30v12\"/><path d=\"M110 30v12\"/><path d=\"M175 30v12\"/><path d=\"M240 30v12\"/><path d=\"M305 30v12\"/><path d=\"M45 35 Q77.5 7 110 35\" stroke-dasharray=\"2 2\"/><path d=\"M110 35 Q142.5 7 175 35\" stroke-dasharray=\"2 2\"/><path d=\"M175 35 Q207.5 7 240 35\" stroke-dasharray=\"2 2\"/><path d=\"M240 35 Q272.5 7 305 35\" stroke-dasharray=\"2 2\"/><path data-equal-interval=\"1\" d=\"M77.5 17v8 M80.5 17v8\"/><path data-equal-interval=\"2\" d=\"M142.5 17v8 M145.5 17v8\"/><path data-equal-interval=\"3\" d=\"M207.5 17v8 M210.5 17v8\"/><path data-equal-interval=\"4\" d=\"M272.5 17v8 M275.5 17v8\"/><path data-numberline-arrows=\"both\" d=\"M15 35l8-5v10z M330 35l-8-5v10z\" fill=\"#191511\"/></g><g font-size=\"17\" fill=\"#191511\"><g data-endpoint=\" 3/8\"><text x=\"35\" y=\"60\" text-anchor=\"end\"></text><text x=\"46\" y=\"53\" text-anchor=\"middle\" font-size=\"13\">3</text><path d=\"M39 56h14\" stroke=\"#191511\"/><text x=\"46\" y=\"69\" text-anchor=\"middle\" font-size=\"13\">8</text></g><g data-endpoint=\"5 5/12\"><text x=\"291\" y=\"60\" text-anchor=\"end\">5</text><text x=\"306\" y=\"53\" text-anchor=\"middle\" font-size=\"13\">5</text><path d=\"M295 56h22\" stroke=\"#191511\"/><text x=\"306\" y=\"69\" text-anchor=\"middle\" font-size=\"13\">12</text></g><text x=\"110\" y=\"62\" text-anchor=\"middle\">㉠</text><text x=\"175\" y=\"62\" text-anchor=\"middle\">㉡</text><text x=\"240\" y=\"62\" text-anchor=\"middle\">㉢</text></g></svg></div>",
          "answer": "㉠ 1 61/96, ㉡ 2 43/48, ㉢ 4 5/32",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-66-original\"><p>두 끝값의 차는 65/12−3/8=121/24이므로 한 간격은 121/24÷4=121/96입니다.</p><p>3/8에 한 간격씩 차례로 더하면 <strong>㉠ 1 61/96, ㉡ 2 43/48, ㉢ 4 5/32</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-66-original\" data-pool-index=\"2\"><p>다음 수직선에서 ㉠, ㉡, ㉢의 위치에 있는 수를 각각 구하여라.</p><svg class=\"u2p83-line\" viewBox=\"0 0 415 75\" role=\"img\" aria-label=\"7/10에서 6과 3/14까지 네 등분한 수직선의 안쪽 세 눈금이 차례로 ㉠, ㉡, ㉢\"><g fill=\"none\" stroke=\"#191511\" stroke-width=\"1.5\"><path d=\"M15 35 H330\"/><path d=\"M45 30v12\"/><path d=\"M110 30v12\"/><path d=\"M175 30v12\"/><path d=\"M240 30v12\"/><path d=\"M305 30v12\"/><path d=\"M45 35 Q77.5 7 110 35\" stroke-dasharray=\"2 2\"/><path d=\"M110 35 Q142.5 7 175 35\" stroke-dasharray=\"2 2\"/><path d=\"M175 35 Q207.5 7 240 35\" stroke-dasharray=\"2 2\"/><path d=\"M240 35 Q272.5 7 305 35\" stroke-dasharray=\"2 2\"/><path data-equal-interval=\"1\" d=\"M77.5 17v8 M80.5 17v8\"/><path data-equal-interval=\"2\" d=\"M142.5 17v8 M145.5 17v8\"/><path data-equal-interval=\"3\" d=\"M207.5 17v8 M210.5 17v8\"/><path data-equal-interval=\"4\" d=\"M272.5 17v8 M275.5 17v8\"/><path data-numberline-arrows=\"both\" d=\"M15 35l8-5v10z M330 35l-8-5v10z\" fill=\"#191511\"/></g><g font-size=\"17\" fill=\"#191511\"><g data-endpoint=\" 7/10\"><text x=\"31\" y=\"60\" text-anchor=\"end\"></text><text x=\"46\" y=\"53\" text-anchor=\"middle\" font-size=\"13\">7</text><path d=\"M35 56h22\" stroke=\"#191511\"/><text x=\"46\" y=\"69\" text-anchor=\"middle\" font-size=\"13\">10</text></g><g data-endpoint=\"6 3/14\"><text x=\"291\" y=\"60\" text-anchor=\"end\">6</text><text x=\"306\" y=\"53\" text-anchor=\"middle\" font-size=\"13\">3</text><path d=\"M295 56h22\" stroke=\"#191511\"/><text x=\"306\" y=\"69\" text-anchor=\"middle\" font-size=\"13\">14</text></g><text x=\"110\" y=\"62\" text-anchor=\"middle\">㉠</text><text x=\"175\" y=\"62\" text-anchor=\"middle\">㉡</text><text x=\"240\" y=\"62\" text-anchor=\"middle\">㉢</text></g></svg></div>",
          "answer": "㉠ 2 11/140, ㉡ 3 16/35, ㉢ 4 117/140",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-66-original\"><p>두 끝값의 차는 87/14−7/10=193/35이므로 한 간격은 193/35÷4=193/140입니다.</p><p>7/10에 한 간격씩 차례로 더하면 <strong>㉠ 2 11/140, ㉡ 3 16/35, ㉢ 4 117/140</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u2-practice-67-original": {
      "easy": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-67-original\" data-pool-index=\"0\"><p>다음 수직선에서 ㉮에 들어갈 알맞은 수를 구하여라.</p><svg class=\"u2p83-line\" viewBox=\"0 0 415 75\" role=\"img\" aria-label=\"1/2에서 3과 1/2까지 네 등분한 수직선의 세 번째 눈금이 ㉮\"><g fill=\"none\" stroke=\"#191511\" stroke-width=\"1.5\"><path d=\"M15 35 H395\"/><path d=\"M45 30v12\"/><path d=\"M126.2 30v12\"/><path d=\"M207.5 30v12\"/><path d=\"M288.8 30v12\"/><path d=\"M370 30v12\"/><path d=\"M45 35 Q85.6 7 126.2 35\" stroke-dasharray=\"2 2\"/><path d=\"M126.2 35 Q166.9 7 207.5 35\" stroke-dasharray=\"2 2\"/><path d=\"M207.5 35 Q248.1 7 288.8 35\" stroke-dasharray=\"2 2\"/><path d=\"M288.8 35 Q329.4 7 370 35\" stroke-dasharray=\"2 2\"/><path data-equal-interval=\"1\" d=\"M85.6 17v8\"/><path data-equal-interval=\"2\" d=\"M166.9 17v8\"/><path data-equal-interval=\"3\" d=\"M248.1 17v8\"/><path data-equal-interval=\"4\" d=\"M329.4 17v8\"/></g><g font-size=\"17\" fill=\"#191511\"><g data-endpoint=\" 1/2\"><text x=\"35\" y=\"60\" text-anchor=\"end\"></text><text x=\"46\" y=\"53\" text-anchor=\"middle\" font-size=\"13\">1</text><path d=\"M39 56h14\" stroke=\"#191511\"/><text x=\"46\" y=\"69\" text-anchor=\"middle\" font-size=\"13\">2</text></g><g data-endpoint=\"3 1/2\"><text x=\"360\" y=\"60\" text-anchor=\"end\">3</text><text x=\"371\" y=\"53\" text-anchor=\"middle\" font-size=\"13\">1</text><path d=\"M364 56h14\" stroke=\"#191511\"/><text x=\"371\" y=\"69\" text-anchor=\"middle\" font-size=\"13\">2</text></g><text x=\"288.8\" y=\"62\" text-anchor=\"middle\">㉮</text></g></svg></div>",
          "answer": "2 3/4",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-67-original\"><p>두 끝값의 차는 7/2−1/2=3이고, ㉮는 왼쪽 끝에서 4간격 중 3간격만큼 떨어져 있습니다.</p><p>따라서 1/2+3×3/4=11/4=<strong>2 3/4</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-67-original\" data-pool-index=\"1\"><p>다음 수직선에서 ㉮에 들어갈 알맞은 수를 구하여라.</p><svg class=\"u2p83-line\" viewBox=\"0 0 415 75\" role=\"img\" aria-label=\"1/2에서 2와 1/2까지 세 등분한 수직선의 두 번째 눈금이 ㉮\"><g fill=\"none\" stroke=\"#191511\" stroke-width=\"1.5\"><path d=\"M15 35 H395\"/><path d=\"M45 30v12\"/><path d=\"M153.3 30v12\"/><path d=\"M261.7 30v12\"/><path d=\"M370 30v12\"/><path d=\"M45 35 Q99.2 7 153.3 35\" stroke-dasharray=\"2 2\"/><path d=\"M153.3 35 Q207.5 7 261.7 35\" stroke-dasharray=\"2 2\"/><path d=\"M261.7 35 Q315.8 7 370 35\" stroke-dasharray=\"2 2\"/><path data-equal-interval=\"1\" d=\"M99.2 17v8\"/><path data-equal-interval=\"2\" d=\"M207.5 17v8\"/><path data-equal-interval=\"3\" d=\"M315.8 17v8\"/></g><g font-size=\"17\" fill=\"#191511\"><g data-endpoint=\" 1/2\"><text x=\"35\" y=\"60\" text-anchor=\"end\"></text><text x=\"46\" y=\"53\" text-anchor=\"middle\" font-size=\"13\">1</text><path d=\"M39 56h14\" stroke=\"#191511\"/><text x=\"46\" y=\"69\" text-anchor=\"middle\" font-size=\"13\">2</text></g><g data-endpoint=\"2 1/2\"><text x=\"360\" y=\"60\" text-anchor=\"end\">2</text><text x=\"371\" y=\"53\" text-anchor=\"middle\" font-size=\"13\">1</text><path d=\"M364 56h14\" stroke=\"#191511\"/><text x=\"371\" y=\"69\" text-anchor=\"middle\" font-size=\"13\">2</text></g><text x=\"261.7\" y=\"62\" text-anchor=\"middle\">㉮</text></g></svg></div>",
          "answer": "1 5/6",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-67-original\"><p>두 끝값의 차는 5/2−1/2=2이고, ㉮는 왼쪽 끝에서 3간격 중 2간격만큼 떨어져 있습니다.</p><p>따라서 1/2+2×2/3=11/6=<strong>1 5/6</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-67-original\" data-pool-index=\"2\"><p>다음 수직선에서 ㉮에 들어갈 알맞은 수를 구하여라.</p><svg class=\"u2p83-line\" viewBox=\"0 0 415 75\" role=\"img\" aria-label=\"1/6에서 3과 1/6까지 네 등분한 수직선의 세 번째 눈금이 ㉮\"><g fill=\"none\" stroke=\"#191511\" stroke-width=\"1.5\"><path d=\"M15 35 H395\"/><path d=\"M45 30v12\"/><path d=\"M126.2 30v12\"/><path d=\"M207.5 30v12\"/><path d=\"M288.8 30v12\"/><path d=\"M370 30v12\"/><path d=\"M45 35 Q85.6 7 126.2 35\" stroke-dasharray=\"2 2\"/><path d=\"M126.2 35 Q166.9 7 207.5 35\" stroke-dasharray=\"2 2\"/><path d=\"M207.5 35 Q248.1 7 288.8 35\" stroke-dasharray=\"2 2\"/><path d=\"M288.8 35 Q329.4 7 370 35\" stroke-dasharray=\"2 2\"/><path data-equal-interval=\"1\" d=\"M85.6 17v8\"/><path data-equal-interval=\"2\" d=\"M166.9 17v8\"/><path data-equal-interval=\"3\" d=\"M248.1 17v8\"/><path data-equal-interval=\"4\" d=\"M329.4 17v8\"/></g><g font-size=\"17\" fill=\"#191511\"><g data-endpoint=\" 1/6\"><text x=\"35\" y=\"60\" text-anchor=\"end\"></text><text x=\"46\" y=\"53\" text-anchor=\"middle\" font-size=\"13\">1</text><path d=\"M39 56h14\" stroke=\"#191511\"/><text x=\"46\" y=\"69\" text-anchor=\"middle\" font-size=\"13\">6</text></g><g data-endpoint=\"3 1/6\"><text x=\"360\" y=\"60\" text-anchor=\"end\">3</text><text x=\"371\" y=\"53\" text-anchor=\"middle\" font-size=\"13\">1</text><path d=\"M364 56h14\" stroke=\"#191511\"/><text x=\"371\" y=\"69\" text-anchor=\"middle\" font-size=\"13\">6</text></g><text x=\"288.8\" y=\"62\" text-anchor=\"middle\">㉮</text></g></svg></div>",
          "answer": "2 5/12",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-67-original\"><p>두 끝값의 차는 19/6−1/6=3이고, ㉮는 왼쪽 끝에서 4간격 중 3간격만큼 떨어져 있습니다.</p><p>따라서 1/6+3×3/4=29/12=<strong>2 5/12</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-67-original\" data-pool-index=\"0\"><p>다음 수직선에서 ㉮에 들어갈 알맞은 수를 구하여라.</p><svg class=\"u2p83-line\" viewBox=\"0 0 415 75\" role=\"img\" aria-label=\"5/6에서 7과 1/3까지 여섯 등분한 수직선의 네 번째 눈금이 ㉮\"><g fill=\"none\" stroke=\"#191511\" stroke-width=\"1.5\"><path d=\"M15 35 H395\"/><path d=\"M45 30v12\"/><path d=\"M99.2 30v12\"/><path d=\"M153.3 30v12\"/><path d=\"M207.5 30v12\"/><path d=\"M261.7 30v12\"/><path d=\"M315.8 30v12\"/><path d=\"M370 30v12\"/><path d=\"M45 35 Q72.1 7 99.2 35\" stroke-dasharray=\"2 2\"/><path d=\"M99.2 35 Q126.2 7 153.3 35\" stroke-dasharray=\"2 2\"/><path d=\"M153.3 35 Q180.4 7 207.5 35\" stroke-dasharray=\"2 2\"/><path d=\"M207.5 35 Q234.6 7 261.7 35\" stroke-dasharray=\"2 2\"/><path d=\"M261.7 35 Q288.8 7 315.8 35\" stroke-dasharray=\"2 2\"/><path d=\"M315.8 35 Q342.9 7 370 35\" stroke-dasharray=\"2 2\"/><path data-equal-interval=\"1\" d=\"M72.1 17v8\"/><path data-equal-interval=\"2\" d=\"M126.2 17v8\"/><path data-equal-interval=\"3\" d=\"M180.4 17v8\"/><path data-equal-interval=\"4\" d=\"M234.6 17v8\"/><path data-equal-interval=\"5\" d=\"M288.8 17v8\"/><path data-equal-interval=\"6\" d=\"M342.9 17v8\"/></g><g font-size=\"17\" fill=\"#191511\"><g data-endpoint=\" 5/6\"><text x=\"35\" y=\"60\" text-anchor=\"end\"></text><text x=\"46\" y=\"53\" text-anchor=\"middle\" font-size=\"13\">5</text><path d=\"M39 56h14\" stroke=\"#191511\"/><text x=\"46\" y=\"69\" text-anchor=\"middle\" font-size=\"13\">6</text></g><g data-endpoint=\"7 1/3\"><text x=\"360\" y=\"60\" text-anchor=\"end\">7</text><text x=\"371\" y=\"53\" text-anchor=\"middle\" font-size=\"13\">1</text><path d=\"M364 56h14\" stroke=\"#191511\"/><text x=\"371\" y=\"69\" text-anchor=\"middle\" font-size=\"13\">3</text></g><text x=\"261.7\" y=\"62\" text-anchor=\"middle\">㉮</text></g></svg></div>",
          "answer": "5 1/6",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-67-original\"><p>두 끝값의 차는 22/3−5/6=13/2이고, ㉮는 왼쪽 끝에서 6간격 중 4간격만큼 떨어져 있습니다.</p><p>따라서 5/6+13/2×4/6=31/6=<strong>5 1/6</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-67-original\" data-pool-index=\"1\"><p>다음 수직선에서 ㉮에 들어갈 알맞은 수를 구하여라.</p><svg class=\"u2p83-line\" viewBox=\"0 0 415 75\" role=\"img\" aria-label=\"1/3에서 5와 7/12까지 일곱 등분한 수직선의 다섯 번째 눈금이 ㉮\"><g fill=\"none\" stroke=\"#191511\" stroke-width=\"1.5\"><path d=\"M15 35 H395\"/><path d=\"M45 30v12\"/><path d=\"M91.4 30v12\"/><path d=\"M137.9 30v12\"/><path d=\"M184.3 30v12\"/><path d=\"M230.7 30v12\"/><path d=\"M277.1 30v12\"/><path d=\"M323.6 30v12\"/><path d=\"M370 30v12\"/><path d=\"M45 35 Q68.2 7 91.4 35\" stroke-dasharray=\"2 2\"/><path d=\"M91.4 35 Q114.6 7 137.9 35\" stroke-dasharray=\"2 2\"/><path d=\"M137.9 35 Q161.1 7 184.3 35\" stroke-dasharray=\"2 2\"/><path d=\"M184.3 35 Q207.5 7 230.7 35\" stroke-dasharray=\"2 2\"/><path d=\"M230.7 35 Q253.9 7 277.1 35\" stroke-dasharray=\"2 2\"/><path d=\"M277.1 35 Q300.4 7 323.6 35\" stroke-dasharray=\"2 2\"/><path d=\"M323.6 35 Q346.8 7 370 35\" stroke-dasharray=\"2 2\"/><path data-equal-interval=\"1\" d=\"M68.2 17v8\"/><path data-equal-interval=\"2\" d=\"M114.6 17v8\"/><path data-equal-interval=\"3\" d=\"M161.1 17v8\"/><path data-equal-interval=\"4\" d=\"M207.5 17v8\"/><path data-equal-interval=\"5\" d=\"M253.9 17v8\"/><path data-equal-interval=\"6\" d=\"M300.4 17v8\"/><path data-equal-interval=\"7\" d=\"M346.8 17v8\"/></g><g font-size=\"17\" fill=\"#191511\"><g data-endpoint=\" 1/3\"><text x=\"35\" y=\"60\" text-anchor=\"end\"></text><text x=\"46\" y=\"53\" text-anchor=\"middle\" font-size=\"13\">1</text><path d=\"M39 56h14\" stroke=\"#191511\"/><text x=\"46\" y=\"69\" text-anchor=\"middle\" font-size=\"13\">3</text></g><g data-endpoint=\"5 7/12\"><text x=\"356\" y=\"60\" text-anchor=\"end\">5</text><text x=\"371\" y=\"53\" text-anchor=\"middle\" font-size=\"13\">7</text><path d=\"M360 56h22\" stroke=\"#191511\"/><text x=\"371\" y=\"69\" text-anchor=\"middle\" font-size=\"13\">12</text></g><text x=\"277.1\" y=\"62\" text-anchor=\"middle\">㉮</text></g></svg></div>",
          "answer": "4 1/12",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-67-original\"><p>두 끝값의 차는 67/12−1/3=21/4이고, ㉮는 왼쪽 끝에서 7간격 중 5간격만큼 떨어져 있습니다.</p><p>따라서 1/3+21/4×5/7=49/12=<strong>4 1/12</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-67-original\" data-pool-index=\"2\"><p>다음 수직선에서 ㉮에 들어갈 알맞은 수를 구하여라.</p><svg class=\"u2p83-line\" viewBox=\"0 0 415 75\" role=\"img\" aria-label=\"5/6에서 5와 5/18까지 여덟 등분한 수직선의 다섯 번째 눈금이 ㉮\"><g fill=\"none\" stroke=\"#191511\" stroke-width=\"1.5\"><path d=\"M15 35 H395\"/><path d=\"M45 30v12\"/><path d=\"M85.6 30v12\"/><path d=\"M126.2 30v12\"/><path d=\"M166.9 30v12\"/><path d=\"M207.5 30v12\"/><path d=\"M248.1 30v12\"/><path d=\"M288.8 30v12\"/><path d=\"M329.4 30v12\"/><path d=\"M370 30v12\"/><path d=\"M45 35 Q65.3 7 85.6 35\" stroke-dasharray=\"2 2\"/><path d=\"M85.6 35 Q105.9 7 126.2 35\" stroke-dasharray=\"2 2\"/><path d=\"M126.2 35 Q146.6 7 166.9 35\" stroke-dasharray=\"2 2\"/><path d=\"M166.9 35 Q187.2 7 207.5 35\" stroke-dasharray=\"2 2\"/><path d=\"M207.5 35 Q227.8 7 248.1 35\" stroke-dasharray=\"2 2\"/><path d=\"M248.1 35 Q268.4 7 288.8 35\" stroke-dasharray=\"2 2\"/><path d=\"M288.8 35 Q309.1 7 329.4 35\" stroke-dasharray=\"2 2\"/><path d=\"M329.4 35 Q349.7 7 370 35\" stroke-dasharray=\"2 2\"/><path data-equal-interval=\"1\" d=\"M65.3 17v8\"/><path data-equal-interval=\"2\" d=\"M105.9 17v8\"/><path data-equal-interval=\"3\" d=\"M146.6 17v8\"/><path data-equal-interval=\"4\" d=\"M187.2 17v8\"/><path data-equal-interval=\"5\" d=\"M227.8 17v8\"/><path data-equal-interval=\"6\" d=\"M268.4 17v8\"/><path data-equal-interval=\"7\" d=\"M309.1 17v8\"/><path data-equal-interval=\"8\" d=\"M349.7 17v8\"/></g><g font-size=\"17\" fill=\"#191511\"><g data-endpoint=\" 5/6\"><text x=\"35\" y=\"60\" text-anchor=\"end\"></text><text x=\"46\" y=\"53\" text-anchor=\"middle\" font-size=\"13\">5</text><path d=\"M39 56h14\" stroke=\"#191511\"/><text x=\"46\" y=\"69\" text-anchor=\"middle\" font-size=\"13\">6</text></g><g data-endpoint=\"5 5/18\"><text x=\"356\" y=\"60\" text-anchor=\"end\">5</text><text x=\"371\" y=\"53\" text-anchor=\"middle\" font-size=\"13\">5</text><path d=\"M360 56h22\" stroke=\"#191511\"/><text x=\"371\" y=\"69\" text-anchor=\"middle\" font-size=\"13\">18</text></g><text x=\"248.1\" y=\"62\" text-anchor=\"middle\">㉮</text></g></svg></div>",
          "answer": "3 11/18",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-67-original\"><p>두 끝값의 차는 95/18−5/6=40/9이고, ㉮는 왼쪽 끝에서 8간격 중 5간격만큼 떨어져 있습니다.</p><p>따라서 5/6+40/9×5/8=65/18=<strong>3 11/18</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u2-practice-68-original": {
      "easy": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-68-original\" data-pool-index=\"0\"><p>점과 점 사이의 간격이 모두 같은 다음 수직선에서 □ 안에 알맞은 수를 기약분수로 나타낼 때, 분자와 분모의 합은 얼마인가?</p><svg class=\"u2p83-decimal-line\" viewBox=\"0 0 460 70\" role=\"img\" aria-label=\"점 여섯 개가 같은 간격으로 놓인 수직선. 첫 점은 0.2, 넷째 점은 0.5, 여섯째 점은 빈칸\"><path d=\"M20 23 H440\" stroke=\"#191511\" stroke-width=\"2\"/><g fill=\"#191511\"><circle cx=\"40\" cy=\"23\" r=\"4\"/><circle cx=\"115\" cy=\"23\" r=\"4\"/><circle cx=\"190\" cy=\"23\" r=\"4\"/><circle cx=\"265\" cy=\"23\" r=\"4\"/><circle cx=\"340\" cy=\"23\" r=\"4\"/><circle cx=\"415\" cy=\"23\" r=\"4\"/></g><g font-size=\"17\" fill=\"#191511\" text-anchor=\"middle\"><text x=\"40\" y=\"53\">0.2</text><text x=\"265\" y=\"53\">0.5</text><text x=\"415\" y=\"53\">□</text></g></svg></div>",
          "answer": "17",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-68-original\"><p>0.2에서 0.5까지는 세 간격이므로 한 간격은 (0.5−0.2)÷3=0.1입니다.</p><p>□는 0.5에서 두 간격 오른쪽이므로 0.5+0.1×2=0.7=7/10입니다. 분자와 분모의 합은 7+10=<strong>17</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-68-original\" data-pool-index=\"1\"><p>점과 점 사이의 간격이 모두 같은 다음 수직선에서 □ 안에 알맞은 수를 기약분수로 나타낼 때, 분자와 분모의 합은 얼마인가?</p><svg class=\"u2p83-decimal-line\" viewBox=\"0 0 460 70\" role=\"img\" aria-label=\"점 여섯 개가 같은 간격으로 놓인 수직선. 첫 점은 0.1, 넷째 점은 0.7, 여섯째 점은 빈칸\"><path d=\"M20 23 H440\" stroke=\"#191511\" stroke-width=\"2\"/><g fill=\"#191511\"><circle cx=\"40\" cy=\"23\" r=\"4\"/><circle cx=\"115\" cy=\"23\" r=\"4\"/><circle cx=\"190\" cy=\"23\" r=\"4\"/><circle cx=\"265\" cy=\"23\" r=\"4\"/><circle cx=\"340\" cy=\"23\" r=\"4\"/><circle cx=\"415\" cy=\"23\" r=\"4\"/></g><g font-size=\"17\" fill=\"#191511\" text-anchor=\"middle\"><text x=\"40\" y=\"53\">0.1</text><text x=\"265\" y=\"53\">0.7</text><text x=\"415\" y=\"53\">□</text></g></svg></div>",
          "answer": "21",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-68-original\"><p>0.1에서 0.7까지는 세 간격이므로 한 간격은 (0.7−0.1)÷3=0.2입니다.</p><p>□는 0.7에서 두 간격 오른쪽이므로 0.7+0.2×2=1.1=11/10입니다. 분자와 분모의 합은 11+10=<strong>21</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-68-original\" data-pool-index=\"2\"><p>점과 점 사이의 간격이 모두 같은 다음 수직선에서 □ 안에 알맞은 수를 기약분수로 나타낼 때, 분자와 분모의 합은 얼마인가?</p><svg class=\"u2p83-decimal-line\" viewBox=\"0 0 460 70\" role=\"img\" aria-label=\"점 여섯 개가 같은 간격으로 놓인 수직선. 첫 점은 0.05, 넷째 점은 0.2, 여섯째 점은 빈칸\"><path d=\"M20 23 H440\" stroke=\"#191511\" stroke-width=\"2\"/><g fill=\"#191511\"><circle cx=\"40\" cy=\"23\" r=\"4\"/><circle cx=\"115\" cy=\"23\" r=\"4\"/><circle cx=\"190\" cy=\"23\" r=\"4\"/><circle cx=\"265\" cy=\"23\" r=\"4\"/><circle cx=\"340\" cy=\"23\" r=\"4\"/><circle cx=\"415\" cy=\"23\" r=\"4\"/></g><g font-size=\"17\" fill=\"#191511\" text-anchor=\"middle\"><text x=\"40\" y=\"53\">0.05</text><text x=\"265\" y=\"53\">0.2</text><text x=\"415\" y=\"53\">□</text></g></svg></div>",
          "answer": "13",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-68-original\"><p>0.05에서 0.2까지는 세 간격이므로 한 간격은 (0.2−0.05)÷3=0.05입니다.</p><p>□는 0.2에서 두 간격 오른쪽이므로 0.2+0.05×2=0.3=3/10입니다. 분자와 분모의 합은 3+10=<strong>13</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-68-original\" data-pool-index=\"0\"><p>점과 점 사이의 간격이 모두 같은 다음 수직선에서 □ 안에 알맞은 수를 기약분수로 나타낼 때, 분자와 분모의 합은 얼마인가?</p><svg class=\"u2p83-decimal-line\" viewBox=\"0 0 460 70\" role=\"img\" aria-label=\"점 여섯 개가 같은 간격으로 놓인 수직선. 첫 점은 0.12, 넷째 점은 0.27, 여섯째 점은 빈칸\"><path d=\"M20 23 H440\" stroke=\"#191511\" stroke-width=\"2\"/><g fill=\"#191511\"><circle cx=\"40\" cy=\"23\" r=\"4\"/><circle cx=\"115\" cy=\"23\" r=\"4\"/><circle cx=\"190\" cy=\"23\" r=\"4\"/><circle cx=\"265\" cy=\"23\" r=\"4\"/><circle cx=\"340\" cy=\"23\" r=\"4\"/><circle cx=\"415\" cy=\"23\" r=\"4\"/></g><g font-size=\"17\" fill=\"#191511\" text-anchor=\"middle\"><text x=\"40\" y=\"53\">0.12</text><text x=\"265\" y=\"53\">0.27</text><text x=\"415\" y=\"53\">□</text></g></svg></div>",
          "answer": "137",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-68-original\"><p>0.12에서 0.27까지는 세 간격이므로 한 간격은 (0.27−0.12)÷3=0.05입니다.</p><p>□는 0.27에서 두 간격 오른쪽이므로 0.27+0.05×2=0.37=37/100입니다. 분자와 분모의 합은 37+100=<strong>137</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-68-original\" data-pool-index=\"1\"><p>점과 점 사이의 간격이 모두 같은 다음 수직선에서 □ 안에 알맞은 수를 기약분수로 나타낼 때, 분자와 분모의 합은 얼마인가?</p><svg class=\"u2p83-decimal-line\" viewBox=\"0 0 460 70\" role=\"img\" aria-label=\"점 여섯 개가 같은 간격으로 놓인 수직선. 첫 점은 0.075, 넷째 점은 0.3, 여섯째 점은 빈칸\"><path d=\"M20 23 H440\" stroke=\"#191511\" stroke-width=\"2\"/><g fill=\"#191511\"><circle cx=\"40\" cy=\"23\" r=\"4\"/><circle cx=\"115\" cy=\"23\" r=\"4\"/><circle cx=\"190\" cy=\"23\" r=\"4\"/><circle cx=\"265\" cy=\"23\" r=\"4\"/><circle cx=\"340\" cy=\"23\" r=\"4\"/><circle cx=\"415\" cy=\"23\" r=\"4\"/></g><g font-size=\"17\" fill=\"#191511\" text-anchor=\"middle\"><text x=\"40\" y=\"53\">0.075</text><text x=\"265\" y=\"53\">0.3</text><text x=\"415\" y=\"53\">□</text></g></svg></div>",
          "answer": "29",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-68-original\"><p>0.075에서 0.3까지는 세 간격이므로 한 간격은 (0.3−0.075)÷3=0.075입니다.</p><p>□는 0.3에서 두 간격 오른쪽이므로 0.3+0.075×2=0.45=9/20입니다. 분자와 분모의 합은 9+20=<strong>29</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-68-original\" data-pool-index=\"2\"><p>점과 점 사이의 간격이 모두 같은 다음 수직선에서 □ 안에 알맞은 수를 기약분수로 나타낼 때, 분자와 분모의 합은 얼마인가?</p><svg class=\"u2p83-decimal-line\" viewBox=\"0 0 460 70\" role=\"img\" aria-label=\"점 여섯 개가 같은 간격으로 놓인 수직선. 첫 점은 0.15, 넷째 점은 0.375, 여섯째 점은 빈칸\"><path d=\"M20 23 H440\" stroke=\"#191511\" stroke-width=\"2\"/><g fill=\"#191511\"><circle cx=\"40\" cy=\"23\" r=\"4\"/><circle cx=\"115\" cy=\"23\" r=\"4\"/><circle cx=\"190\" cy=\"23\" r=\"4\"/><circle cx=\"265\" cy=\"23\" r=\"4\"/><circle cx=\"340\" cy=\"23\" r=\"4\"/><circle cx=\"415\" cy=\"23\" r=\"4\"/></g><g font-size=\"17\" fill=\"#191511\" text-anchor=\"middle\"><text x=\"40\" y=\"53\">0.15</text><text x=\"265\" y=\"53\">0.375</text><text x=\"415\" y=\"53\">□</text></g></svg></div>",
          "answer": "61",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-68-original\"><p>0.15에서 0.375까지는 세 간격이므로 한 간격은 (0.375−0.15)÷3=0.075입니다.</p><p>□는 0.375에서 두 간격 오른쪽이므로 0.375+0.075×2=0.525=21/40입니다. 분자와 분모의 합은 21+40=<strong>61</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u2-practice-69-original": {
      "easy": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-69-original\" data-pool-index=\"0\"><p>4명의 병사들이 같은 간격으로 늘어서서 행진을 하고 있다. 맨 앞 병사와 마지막 병사 사이의 간격이 6m라면 둘째 번 병사와 넷째 번 병사 사이의 거리는 몇 m이겠는가?</p></div>",
          "answer": "4m",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-69-original\"><p>4명 사이에는 같은 간격이 3개이므로 한 간격은 6÷3=2m입니다.</p><p>둘째와 넷째 사이에는 간격이 2개이므로 거리는 2×2=4=<strong>4m</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-69-original\" data-pool-index=\"1\"><p>5명의 병사들이 같은 간격으로 늘어서서 행진을 하고 있다. 맨 앞 병사와 마지막 병사 사이의 간격이 12m라면 둘째 번 병사와 다섯째 번 병사 사이의 거리는 몇 m이겠는가?</p></div>",
          "answer": "9m",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-69-original\"><p>5명 사이에는 같은 간격이 4개이므로 한 간격은 12÷4=3m입니다.</p><p>둘째와 다섯째 사이에는 간격이 3개이므로 거리는 3×3=9=<strong>9m</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-69-original\" data-pool-index=\"2\"><p>5명의 병사들이 같은 간격으로 늘어서서 행진을 하고 있다. 맨 앞 병사와 마지막 병사 사이의 간격이 6m라면 둘째 번 병사와 넷째 번 병사 사이의 거리는 몇 m이겠는가?</p></div>",
          "answer": "3m",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-69-original\"><p>5명 사이에는 같은 간격이 4개이므로 한 간격은 6÷4=3/2m입니다.</p><p>둘째와 넷째 사이에는 간격이 2개이므로 거리는 3/2×2=3=<strong>3m</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-69-original\" data-pool-index=\"0\"><p>12명의 병사들이 같은 간격으로 늘어서서 행진을 하고 있다. 맨 앞 병사와 마지막 병사 사이의 간격이 15m라면 셋째 번 병사와 여덟째 번 병사 사이의 거리는 몇 m이겠는가?</p></div>",
          "answer": "6 9/11m",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-69-original\"><p>12명 사이에는 같은 간격이 11개이므로 한 간격은 15÷11=15/11m입니다.</p><p>셋째와 여덟째 사이에는 간격이 5개이므로 거리는 15/11×5=75/11=<strong>6 9/11m</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-69-original\" data-pool-index=\"1\"><p>10명의 병사들이 같은 간격으로 늘어서서 행진을 하고 있다. 맨 앞 병사와 마지막 병사 사이의 간격이 7m라면 둘째 번 병사와 아홉째 번 병사 사이의 거리는 몇 m이겠는가?</p></div>",
          "answer": "5 4/9m",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-69-original\"><p>10명 사이에는 같은 간격이 9개이므로 한 간격은 7÷9=7/9m입니다.</p><p>둘째와 아홉째 사이에는 간격이 7개이므로 거리는 7/9×7=49/9=<strong>5 4/9m</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-69-original\" data-pool-index=\"2\"><p>11명의 병사들이 같은 간격으로 늘어서서 행진을 하고 있다. 맨 앞 병사와 마지막 병사 사이의 간격이 12m라면 넷째 번 병사와 열째 번 병사 사이의 거리는 몇 m이겠는가?</p></div>",
          "answer": "7 1/5m",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-69-original\"><p>11명 사이에는 같은 간격이 10개이므로 한 간격은 12÷10=6/5m입니다.</p><p>넷째와 열째 사이에는 간격이 6개이므로 거리는 6/5×6=36/5=<strong>7 1/5m</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u2-practice-7-original": {
      "easy": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-7-original\" data-pool-index=\"0\"><p>어떤 수는 16의 3/4이다. 어떤 수의 1 1/6배는 얼마인가?</p></div>",
          "answer": "14",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-7-original\"><p>어떤 수는 16×3/4=12입니다.</p><p>그 수의 1 1/6배는 12×7/6=<strong>14</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-7-original\" data-pool-index=\"1\"><p>어떤 수는 15의 2/5이다. 어떤 수의 2 1/6배는 얼마인가?</p></div>",
          "answer": "13",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-7-original\"><p>어떤 수는 15×2/5=6입니다.</p><p>그 수의 2 1/6배는 6×13/6=<strong>13</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-7-original\" data-pool-index=\"2\"><p>어떤 수는 20의 3/5이다. 어떤 수의 1 3/4배는 얼마인가?</p></div>",
          "answer": "21",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-7-original\"><p>어떤 수는 20×3/5=12입니다.</p><p>그 수의 1 3/4배는 12×7/4=<strong>21</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-7-original\" data-pool-index=\"0\"><p>어떤 수는 84의 5/12이다. 어떤 수의 3 3/5배는 얼마인가?</p></div>",
          "answer": "126",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-7-original\"><p>어떤 수는 84×5/12=35입니다.</p><p>그 수의 3 3/5배는 35×18/5=<strong>126</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-7-original\" data-pool-index=\"1\"><p>어떤 수는 96의 7/8이다. 어떤 수의 2 4/7배는 얼마인가?</p></div>",
          "answer": "216",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-7-original\"><p>어떤 수는 96×7/8=84입니다.</p><p>그 수의 2 4/7배는 84×18/7=<strong>216</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-7-original\" data-pool-index=\"2\"><p>어떤 수는 135의 4/9이다. 어떤 수의 4 7/12배는 얼마인가?</p></div>",
          "answer": "275",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-7-original\"><p>어떤 수는 135×4/9=60입니다.</p><p>그 수의 4 7/12배는 60×55/12=<strong>275</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u2-practice-70-original": {
      "easy": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-70-original\" data-pool-index=\"0\"><p>기약분수 <span class=\"math-fraction\"><span>㉠</span><span>㉡</span></span>의 0.5배가 3/10일 때, ㉠×㉡의 값은 얼마인가?</p></div>",
          "answer": "15",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-70-original\"><p>0.5=1/2이므로 기약분수는 3/10÷1/2=3/5입니다.</p><p>따라서 ㉠×㉡=3×5=<strong>15</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-70-original\" data-pool-index=\"1\"><p>기약분수 <span class=\"math-fraction\"><span>㉠</span><span>㉡</span></span>의 0.2배가 3/10일 때, ㉠×㉡의 값은 얼마인가?</p></div>",
          "answer": "6",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-70-original\"><p>0.2=1/5이므로 기약분수는 3/10÷1/5=3/2입니다.</p><p>따라서 ㉠×㉡=3×2=<strong>6</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-70-original\" data-pool-index=\"2\"><p>기약분수 <span class=\"math-fraction\"><span>㉠</span><span>㉡</span></span>의 0.3배가 3/7일 때, ㉠×㉡의 값은 얼마인가?</p></div>",
          "answer": "70",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-70-original\"><p>0.3=3/10이므로 기약분수는 3/7÷3/10=10/7입니다.</p><p>따라서 ㉠×㉡=10×7=<strong>70</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-70-original\" data-pool-index=\"0\"><p>기약분수 <span class=\"math-fraction\"><span>㉠</span><span>㉡</span></span>의 0.36배가 7/10일 때, ㉠×㉡의 값은 얼마인가?</p></div>",
          "answer": "630",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-70-original\"><p>0.36=9/25이므로 기약분수는 7/10÷9/25=35/18입니다.</p><p>따라서 ㉠×㉡=35×18=<strong>630</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-70-original\" data-pool-index=\"1\"><p>기약분수 <span class=\"math-fraction\"><span>㉠</span><span>㉡</span></span>의 0.28배가 21/40일 때, ㉠×㉡의 값은 얼마인가?</p></div>",
          "answer": "120",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-70-original\"><p>0.28=7/25이므로 기약분수는 21/40÷7/25=15/8입니다.</p><p>따라서 ㉠×㉡=15×8=<strong>120</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-70-original\" data-pool-index=\"2\"><p>기약분수 <span class=\"math-fraction\"><span>㉠</span><span>㉡</span></span>의 0.16배가 9/20일 때, ㉠×㉡의 값은 얼마인가?</p></div>",
          "answer": "720",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-70-original\"><p>0.16=4/25이므로 기약분수는 9/20÷4/25=45/16입니다.</p><p>따라서 ㉠×㉡=45×16=<strong>720</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u2-practice-71-count-similar": {
      "easy": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-71-count-similar\" data-pool-index=\"0\"><p>㉠과 ㉡은 각각 한 자리 자연수이고, 두 분수 <span class=\"math-fraction\"><span>㉠</span><span>2</span></span>, <span class=\"math-fraction\"><span>㉡</span><span>5</span></span>는 기약분수입니다. <span class=\"math-fraction\"><span>㉠</span><span>2</span></span>×<span class=\"math-fraction\"><span>㉡</span><span>5</span></span>의 값이 자연수인 식은 모두 몇 개인가요?</p></div>",
          "answer": "4개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-71-count-similar\"><p><span class=\"math-fraction\"><span>㉠</span><span>2</span></span>이 기약분수이므로 ㉠은 1, 3, 5, 7, 9 중 하나이고, <span class=\"math-fraction\"><span>㉡</span><span>5</span></span>이 기약분수이므로 ㉡은 1, 2, 3, 4, 6, 7, 8, 9 중 하나입니다.</p><p>곱이 자연수가 되려면 ㉠×㉡이 2×5=10의 배수여야 합니다. 이를 만족하는 (㉠, ㉡)은 (5, 2), (5, 4), (5, 6), (5, 8)이므로 식은 모두 <strong>4개</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-71-count-similar\" data-pool-index=\"1\"><p>㉠과 ㉡은 각각 한 자리 자연수이고, 두 분수 <span class=\"math-fraction\"><span>㉠</span><span>3</span></span>, <span class=\"math-fraction\"><span>㉡</span><span>2</span></span>는 기약분수입니다. <span class=\"math-fraction\"><span>㉠</span><span>3</span></span>×<span class=\"math-fraction\"><span>㉡</span><span>2</span></span>의 값이 자연수인 식은 모두 몇 개인가요?</p></div>",
          "answer": "6개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-71-count-similar\"><p><span class=\"math-fraction\"><span>㉠</span><span>3</span></span>이 기약분수이므로 ㉠은 1, 2, 4, 5, 7, 8 중 하나이고, <span class=\"math-fraction\"><span>㉡</span><span>2</span></span>이 기약분수이므로 ㉡은 1, 3, 5, 7, 9 중 하나입니다.</p><p>곱이 자연수가 되려면 ㉠×㉡이 3×2=6의 배수여야 합니다. 이를 만족하는 (㉠, ㉡)은 (2, 3), (2, 9), (4, 3), (4, 9), (8, 3), (8, 9)이므로 식은 모두 <strong>6개</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-71-count-similar\" data-pool-index=\"2\"><p>㉠과 ㉡은 각각 한 자리 자연수이고, 두 분수 <span class=\"math-fraction\"><span>㉠</span><span>3</span></span>, <span class=\"math-fraction\"><span>㉡</span><span>4</span></span>는 기약분수입니다. <span class=\"math-fraction\"><span>㉠</span><span>3</span></span>×<span class=\"math-fraction\"><span>㉡</span><span>4</span></span>의 값이 자연수인 식은 모두 몇 개인가요?</p></div>",
          "answer": "4개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-71-count-similar\"><p><span class=\"math-fraction\"><span>㉠</span><span>3</span></span>이 기약분수이므로 ㉠은 1, 2, 4, 5, 7, 8 중 하나이고, <span class=\"math-fraction\"><span>㉡</span><span>4</span></span>이 기약분수이므로 ㉡은 1, 3, 5, 7, 9 중 하나입니다.</p><p>곱이 자연수가 되려면 ㉠×㉡이 3×4=12의 배수여야 합니다. 이를 만족하는 (㉠, ㉡)은 (4, 3), (4, 9), (8, 3), (8, 9)이므로 식은 모두 <strong>4개</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-71-count-similar\" data-pool-index=\"3\"><p>㉠과 ㉡은 각각 한 자리 자연수이고, 두 분수 <span class=\"math-fraction\"><span>㉠</span><span>4</span></span>, <span class=\"math-fraction\"><span>㉡</span><span>5</span></span>는 기약분수입니다. <span class=\"math-fraction\"><span>㉠</span><span>4</span></span>×<span class=\"math-fraction\"><span>㉡</span><span>5</span></span>의 값이 자연수인 식은 모두 몇 개인가요?</p></div>",
          "answer": "2개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-71-count-similar\"><p><span class=\"math-fraction\"><span>㉠</span><span>4</span></span>이 기약분수이므로 ㉠은 1, 3, 5, 7, 9 중 하나이고, <span class=\"math-fraction\"><span>㉡</span><span>5</span></span>이 기약분수이므로 ㉡은 1, 2, 3, 4, 6, 7, 8, 9 중 하나입니다.</p><p>곱이 자연수가 되려면 ㉠×㉡이 4×5=20의 배수여야 합니다. 이를 만족하는 (㉠, ㉡)은 (5, 4), (5, 8)이므로 식은 모두 <strong>2개</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-71-count-similar\" data-pool-index=\"4\"><p>㉠과 ㉡은 각각 한 자리 자연수이고, 두 분수 <span class=\"math-fraction\"><span>㉠</span><span>2</span></span>, <span class=\"math-fraction\"><span>㉡</span><span>7</span></span>은 기약분수입니다. <span class=\"math-fraction\"><span>㉠</span><span>2</span></span>×<span class=\"math-fraction\"><span>㉡</span><span>7</span></span>의 값이 자연수인 식은 모두 몇 개인가요?</p></div>",
          "answer": "4개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-71-count-similar\"><p><span class=\"math-fraction\"><span>㉠</span><span>2</span></span>이 기약분수이므로 ㉠은 1, 3, 5, 7, 9 중 하나이고, <span class=\"math-fraction\"><span>㉡</span><span>7</span></span>이 기약분수이므로 ㉡은 1, 2, 3, 4, 5, 6, 8, 9 중 하나입니다.</p><p>곱이 자연수가 되려면 ㉠×㉡이 2×7=14의 배수여야 합니다. 이를 만족하는 (㉠, ㉡)은 (7, 2), (7, 4), (7, 6), (7, 8)이므로 식은 모두 <strong>4개</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-71-count-similar\" data-pool-index=\"5\"><p>㉠과 ㉡은 각각 한 자리 자연수이고, 두 분수 <span class=\"math-fraction\"><span>㉠</span><span>5</span></span>, <span class=\"math-fraction\"><span>㉡</span><span>3</span></span>은 기약분수입니다. <span class=\"math-fraction\"><span>㉠</span><span>5</span></span>×<span class=\"math-fraction\"><span>㉡</span><span>3</span></span>의 값이 자연수인 식은 모두 몇 개인가요?</p></div>",
          "answer": "3개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-71-count-similar\"><p><span class=\"math-fraction\"><span>㉠</span><span>5</span></span>이 기약분수이므로 ㉠은 1, 2, 3, 4, 6, 7, 8, 9 중 하나이고, <span class=\"math-fraction\"><span>㉡</span><span>3</span></span>이 기약분수이므로 ㉡은 1, 2, 4, 5, 7, 8 중 하나입니다.</p><p>곱이 자연수가 되려면 ㉠×㉡이 5×3=15의 배수여야 합니다. 이를 만족하는 (㉠, ㉡)은 (3, 5), (6, 5), (9, 5)이므로 식은 모두 <strong>3개</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-71-count-similar\" data-pool-index=\"6\"><p>㉠과 ㉡은 각각 한 자리 자연수이고, 두 분수 <span class=\"math-fraction\"><span>㉠</span><span>5</span></span>, <span class=\"math-fraction\"><span>㉡</span><span>4</span></span>는 기약분수입니다. <span class=\"math-fraction\"><span>㉠</span><span>5</span></span>×<span class=\"math-fraction\"><span>㉡</span><span>4</span></span>의 값이 자연수인 식은 모두 몇 개인가요?</p></div>",
          "answer": "2개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-71-count-similar\"><p><span class=\"math-fraction\"><span>㉠</span><span>5</span></span>이 기약분수이므로 ㉠은 1, 2, 3, 4, 6, 7, 8, 9 중 하나이고, <span class=\"math-fraction\"><span>㉡</span><span>4</span></span>이 기약분수이므로 ㉡은 1, 3, 5, 7, 9 중 하나입니다.</p><p>곱이 자연수가 되려면 ㉠×㉡이 5×4=20의 배수여야 합니다. 이를 만족하는 (㉠, ㉡)은 (4, 5), (8, 5)이므로 식은 모두 <strong>2개</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-71-count-similar\" data-pool-index=\"7\"><p>㉠과 ㉡은 각각 한 자리 자연수이고, 두 분수 <span class=\"math-fraction\"><span>㉠</span><span>2</span></span>, <span class=\"math-fraction\"><span>㉡</span><span>9</span></span>는 기약분수입니다. <span class=\"math-fraction\"><span>㉠</span><span>2</span></span>×<span class=\"math-fraction\"><span>㉡</span><span>9</span></span>의 값이 자연수인 식은 모두 몇 개인가요?</p></div>",
          "answer": "3개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-71-count-similar\"><p><span class=\"math-fraction\"><span>㉠</span><span>2</span></span>이 기약분수이므로 ㉠은 1, 3, 5, 7, 9 중 하나이고, <span class=\"math-fraction\"><span>㉡</span><span>9</span></span>이 기약분수이므로 ㉡은 1, 2, 4, 5, 7, 8 중 하나입니다.</p><p>곱이 자연수가 되려면 ㉠×㉡이 2×9=18의 배수여야 합니다. 이를 만족하는 (㉠, ㉡)은 (9, 2), (9, 4), (9, 8)이므로 식은 모두 <strong>3개</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-71-count-similar\" data-pool-index=\"8\"><p>㉠과 ㉡은 각각 한 자리 자연수이고, 두 분수 <span class=\"math-fraction\"><span>㉠</span><span>3</span></span>, <span class=\"math-fraction\"><span>㉡</span><span>8</span></span>은 기약분수입니다. <span class=\"math-fraction\"><span>㉠</span><span>3</span></span>×<span class=\"math-fraction\"><span>㉡</span><span>8</span></span>의 값이 자연수인 식은 모두 몇 개인가요?</p></div>",
          "answer": "2개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-71-count-similar\"><p><span class=\"math-fraction\"><span>㉠</span><span>3</span></span>이 기약분수이므로 ㉠은 1, 2, 4, 5, 7, 8 중 하나이고, <span class=\"math-fraction\"><span>㉡</span><span>8</span></span>이 기약분수이므로 ㉡은 1, 3, 5, 7, 9 중 하나입니다.</p><p>곱이 자연수가 되려면 ㉠×㉡이 3×8=24의 배수여야 합니다. 이를 만족하는 (㉠, ㉡)은 (8, 3), (8, 9)이므로 식은 모두 <strong>2개</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-71-count-similar\" data-pool-index=\"0\"><p>㉠과 ㉡은 각각 한 자리 자연수이고, 두 분수 <span class=\"math-fraction\"><span>㉠</span><span>4</span></span>, <span class=\"math-fraction\"><span>㉡</span><span>9</span></span>는 기약분수입니다. <span class=\"math-fraction\"><span>㉠</span><span>4</span></span>×<span class=\"math-fraction\"><span>㉡</span><span>9</span></span>의 값이 자연수인 식은 모두 몇 개인가요?</p></div>",
          "answer": "2개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-71-count-similar\"><p><span class=\"math-fraction\"><span>㉠</span><span>4</span></span>이 기약분수이므로 ㉠은 1, 3, 5, 7, 9 중 하나이고, <span class=\"math-fraction\"><span>㉡</span><span>9</span></span>이 기약분수이므로 ㉡은 1, 2, 4, 5, 7, 8 중 하나입니다.</p><p>곱이 자연수가 되려면 ㉠×㉡이 4×9=36의 배수여야 합니다. 이를 만족하는 (㉠, ㉡)은 (9, 4), (9, 8)이므로 식은 모두 <strong>2개</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-71-count-similar\" data-pool-index=\"1\"><p>㉠과 ㉡은 각각 한 자리 자연수이고, 두 분수 <span class=\"math-fraction\"><span>㉠</span><span>6</span></span>, <span class=\"math-fraction\"><span>㉡</span><span>5</span></span>는 기약분수입니다. <span class=\"math-fraction\"><span>㉠</span><span>6</span></span>×<span class=\"math-fraction\"><span>㉡</span><span>5</span></span>의 값이 자연수인 식은 모두 몇 개인가요?</p></div>",
          "answer": "1개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-71-count-similar\"><p><span class=\"math-fraction\"><span>㉠</span><span>6</span></span>이 기약분수이므로 ㉠은 1, 5, 7 중 하나이고, <span class=\"math-fraction\"><span>㉡</span><span>5</span></span>이 기약분수이므로 ㉡은 1, 2, 3, 4, 6, 7, 8, 9 중 하나입니다.</p><p>곱이 자연수가 되려면 ㉠×㉡이 6×5=30의 배수여야 합니다. 이를 만족하는 (㉠, ㉡)은 (5, 6)이므로 식은 모두 <strong>1개</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-71-count-similar\" data-pool-index=\"2\"><p>㉠과 ㉡은 각각 한 자리 자연수이고, 두 분수 <span class=\"math-fraction\"><span>㉠</span><span>8</span></span>, <span class=\"math-fraction\"><span>㉡</span><span>3</span></span>은 기약분수입니다. <span class=\"math-fraction\"><span>㉠</span><span>8</span></span>×<span class=\"math-fraction\"><span>㉡</span><span>3</span></span>의 값이 자연수인 식은 모두 몇 개인가요?</p></div>",
          "answer": "2개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-71-count-similar\"><p><span class=\"math-fraction\"><span>㉠</span><span>8</span></span>이 기약분수이므로 ㉠은 1, 3, 5, 7, 9 중 하나이고, <span class=\"math-fraction\"><span>㉡</span><span>3</span></span>이 기약분수이므로 ㉡은 1, 2, 4, 5, 7, 8 중 하나입니다.</p><p>곱이 자연수가 되려면 ㉠×㉡이 8×3=24의 배수여야 합니다. 이를 만족하는 (㉠, ㉡)은 (3, 8), (9, 8)이므로 식은 모두 <strong>2개</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-71-count-similar\" data-pool-index=\"3\"><p>㉠과 ㉡은 각각 한 자리 자연수이고, 두 분수 <span class=\"math-fraction\"><span>㉠</span><span>6</span></span>, <span class=\"math-fraction\"><span>㉡</span><span>7</span></span>은 기약분수입니다. <span class=\"math-fraction\"><span>㉠</span><span>6</span></span>×<span class=\"math-fraction\"><span>㉡</span><span>7</span></span>의 값이 자연수인 식은 모두 몇 개인가요?</p></div>",
          "answer": "1개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-71-count-similar\"><p><span class=\"math-fraction\"><span>㉠</span><span>6</span></span>이 기약분수이므로 ㉠은 1, 5, 7 중 하나이고, <span class=\"math-fraction\"><span>㉡</span><span>7</span></span>이 기약분수이므로 ㉡은 1, 2, 3, 4, 5, 6, 8, 9 중 하나입니다.</p><p>곱이 자연수가 되려면 ㉠×㉡이 6×7=42의 배수여야 합니다. 이를 만족하는 (㉠, ㉡)은 (7, 6)이므로 식은 모두 <strong>1개</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-71-count-similar\" data-pool-index=\"4\"><p>㉠과 ㉡은 각각 한 자리 자연수이고, 두 분수 <span class=\"math-fraction\"><span>㉠</span><span>9</span></span>, <span class=\"math-fraction\"><span>㉡</span><span>8</span></span>은 기약분수입니다. <span class=\"math-fraction\"><span>㉠</span><span>9</span></span>×<span class=\"math-fraction\"><span>㉡</span><span>8</span></span>의 값이 자연수인 식은 모두 몇 개인가요?</p></div>",
          "answer": "1개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-71-count-similar\"><p><span class=\"math-fraction\"><span>㉠</span><span>9</span></span>이 기약분수이므로 ㉠은 1, 2, 4, 5, 7, 8 중 하나이고, <span class=\"math-fraction\"><span>㉡</span><span>8</span></span>이 기약분수이므로 ㉡은 1, 3, 5, 7, 9 중 하나입니다.</p><p>곱이 자연수가 되려면 ㉠×㉡이 9×8=72의 배수여야 합니다. 이를 만족하는 (㉠, ㉡)은 (8, 9)이므로 식은 모두 <strong>1개</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-71-count-similar\" data-pool-index=\"5\"><p>㉠과 ㉡은 각각 한 자리 자연수이고, 두 분수 <span class=\"math-fraction\"><span>㉠</span><span>7</span></span>, <span class=\"math-fraction\"><span>㉡</span><span>6</span></span>은 기약분수입니다. <span class=\"math-fraction\"><span>㉠</span><span>7</span></span>×<span class=\"math-fraction\"><span>㉡</span><span>6</span></span>의 값이 자연수인 식은 모두 몇 개인가요?</p></div>",
          "answer": "1개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-71-count-similar\"><p><span class=\"math-fraction\"><span>㉠</span><span>7</span></span>이 기약분수이므로 ㉠은 1, 2, 3, 4, 5, 6, 8, 9 중 하나이고, <span class=\"math-fraction\"><span>㉡</span><span>6</span></span>이 기약분수이므로 ㉡은 1, 5, 7 중 하나입니다.</p><p>곱이 자연수가 되려면 ㉠×㉡이 7×6=42의 배수여야 합니다. 이를 만족하는 (㉠, ㉡)은 (6, 7)이므로 식은 모두 <strong>1개</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-71-count-similar\" data-pool-index=\"6\"><p>㉠과 ㉡은 각각 한 자리 자연수이고, 두 분수 <span class=\"math-fraction\"><span>㉠</span><span>9</span></span>, <span class=\"math-fraction\"><span>㉡</span><span>4</span></span>는 기약분수입니다. <span class=\"math-fraction\"><span>㉠</span><span>9</span></span>×<span class=\"math-fraction\"><span>㉡</span><span>4</span></span>의 값이 자연수인 식은 모두 몇 개인가요?</p></div>",
          "answer": "2개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-71-count-similar\"><p><span class=\"math-fraction\"><span>㉠</span><span>9</span></span>이 기약분수이므로 ㉠은 1, 2, 4, 5, 7, 8 중 하나이고, <span class=\"math-fraction\"><span>㉡</span><span>4</span></span>이 기약분수이므로 ㉡은 1, 3, 5, 7, 9 중 하나입니다.</p><p>곱이 자연수가 되려면 ㉠×㉡이 9×4=36의 배수여야 합니다. 이를 만족하는 (㉠, ㉡)은 (4, 9), (8, 9)이므로 식은 모두 <strong>2개</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-71-count-similar\" data-pool-index=\"7\"><p>㉠과 ㉡은 각각 한 자리 자연수이고, 두 분수 <span class=\"math-fraction\"><span>㉠</span><span>5</span></span>, <span class=\"math-fraction\"><span>㉡</span><span>8</span></span>은 기약분수입니다. <span class=\"math-fraction\"><span>㉠</span><span>5</span></span>×<span class=\"math-fraction\"><span>㉡</span><span>8</span></span>의 값이 자연수인 식은 모두 몇 개인가요?</p></div>",
          "answer": "1개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-71-count-similar\"><p><span class=\"math-fraction\"><span>㉠</span><span>5</span></span>이 기약분수이므로 ㉠은 1, 2, 3, 4, 6, 7, 8, 9 중 하나이고, <span class=\"math-fraction\"><span>㉡</span><span>8</span></span>이 기약분수이므로 ㉡은 1, 3, 5, 7, 9 중 하나입니다.</p><p>곱이 자연수가 되려면 ㉠×㉡이 5×8=40의 배수여야 합니다. 이를 만족하는 (㉠, ㉡)은 (8, 5)이므로 식은 모두 <strong>1개</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-71-count-similar\" data-pool-index=\"8\"><p>㉠과 ㉡은 각각 한 자리 자연수이고, 두 분수 <span class=\"math-fraction\"><span>㉠</span><span>8</span></span>, <span class=\"math-fraction\"><span>㉡</span><span>7</span></span>은 기약분수입니다. <span class=\"math-fraction\"><span>㉠</span><span>8</span></span>×<span class=\"math-fraction\"><span>㉡</span><span>7</span></span>의 값이 자연수인 식은 모두 몇 개인가요?</p></div>",
          "answer": "1개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-71-count-similar\"><p><span class=\"math-fraction\"><span>㉠</span><span>8</span></span>이 기약분수이므로 ㉠은 1, 3, 5, 7, 9 중 하나이고, <span class=\"math-fraction\"><span>㉡</span><span>7</span></span>이 기약분수이므로 ㉡은 1, 2, 3, 4, 5, 6, 8, 9 중 하나입니다.</p><p>곱이 자연수가 되려면 ㉠×㉡이 8×7=56의 배수여야 합니다. 이를 만족하는 (㉠, ㉡)은 (7, 8)이므로 식은 모두 <strong>1개</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u2-practice-71-original": {
      "easy": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-71-original\" data-pool-index=\"0\"><p>㉠과 ㉡은 한 자리 수이고, 두 분수 <span class=\"math-fraction\"><span>㉠</span><span>2</span></span>, <span class=\"math-fraction\"><span>㉡</span><span>5</span></span>는 기약분수이다. <span class=\"math-fraction\"><span>㉠</span><span>2</span></span>×<span class=\"math-fraction\"><span>㉡</span><span>5</span></span>의 값이 자연수인 식은 모두 몇 개인가?</p></div>",
          "answer": "4개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-71-original\"><p><span class=\"math-fraction\"><span>㉠</span><span>2</span></span>이 기약분수이므로 ㉠은 1, 3, 5, 7, 9 중 하나이고, <span class=\"math-fraction\"><span>㉡</span><span>5</span></span>이 기약분수이므로 ㉡은 1, 2, 3, 4, 6, 7, 8, 9 중 하나입니다.</p><p>곱이 자연수가 되려면 ㉠×㉡이 2×5=10의 배수여야 합니다. 이를 만족하는 (㉠, ㉡)은 (5, 2), (5, 4), (5, 6), (5, 8)이므로 식은 모두 <strong>4개</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-71-original\" data-pool-index=\"1\"><p>㉠과 ㉡은 한 자리 수이고, 두 분수 <span class=\"math-fraction\"><span>㉠</span><span>3</span></span>, <span class=\"math-fraction\"><span>㉡</span><span>5</span></span>는 기약분수이다. <span class=\"math-fraction\"><span>㉠</span><span>3</span></span>×<span class=\"math-fraction\"><span>㉡</span><span>5</span></span>의 값이 자연수인 식은 모두 몇 개인가?</p></div>",
          "answer": "3개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-71-original\"><p><span class=\"math-fraction\"><span>㉠</span><span>3</span></span>이 기약분수이므로 ㉠은 1, 2, 4, 5, 7, 8 중 하나이고, <span class=\"math-fraction\"><span>㉡</span><span>5</span></span>이 기약분수이므로 ㉡은 1, 2, 3, 4, 6, 7, 8, 9 중 하나입니다.</p><p>곱이 자연수가 되려면 ㉠×㉡이 3×5=15의 배수여야 합니다. 이를 만족하는 (㉠, ㉡)은 (5, 3), (5, 6), (5, 9)이므로 식은 모두 <strong>3개</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-71-original\" data-pool-index=\"2\"><p>㉠과 ㉡은 한 자리 수이고, 두 분수 <span class=\"math-fraction\"><span>㉠</span><span>4</span></span>, <span class=\"math-fraction\"><span>㉡</span><span>5</span></span>는 기약분수이다. <span class=\"math-fraction\"><span>㉠</span><span>4</span></span>×<span class=\"math-fraction\"><span>㉡</span><span>5</span></span>의 값이 자연수인 식은 모두 몇 개인가?</p></div>",
          "answer": "2개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-71-original\"><p><span class=\"math-fraction\"><span>㉠</span><span>4</span></span>이 기약분수이므로 ㉠은 1, 3, 5, 7, 9 중 하나이고, <span class=\"math-fraction\"><span>㉡</span><span>5</span></span>이 기약분수이므로 ㉡은 1, 2, 3, 4, 6, 7, 8, 9 중 하나입니다.</p><p>곱이 자연수가 되려면 ㉠×㉡이 4×5=20의 배수여야 합니다. 이를 만족하는 (㉠, ㉡)은 (5, 4), (5, 8)이므로 식은 모두 <strong>2개</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-71-original\" data-pool-index=\"0\"><p>㉠과 ㉡은 한 자리 수이고, 두 분수 <span class=\"math-fraction\"><span>㉠</span><span>8</span></span>, <span class=\"math-fraction\"><span>㉡</span><span>3</span></span>은 기약분수이다. <span class=\"math-fraction\"><span>㉠</span><span>8</span></span>×<span class=\"math-fraction\"><span>㉡</span><span>3</span></span>의 값이 자연수인 식은 모두 몇 개인가?</p></div>",
          "answer": "2개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-71-original\"><p><span class=\"math-fraction\"><span>㉠</span><span>8</span></span>이 기약분수이므로 ㉠은 1, 3, 5, 7, 9 중 하나이고, <span class=\"math-fraction\"><span>㉡</span><span>3</span></span>이 기약분수이므로 ㉡은 1, 2, 4, 5, 7, 8 중 하나입니다.</p><p>곱이 자연수가 되려면 ㉠×㉡이 8×3=24의 배수여야 합니다. 이를 만족하는 (㉠, ㉡)은 (3, 8), (9, 8)이므로 식은 모두 <strong>2개</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-71-original\" data-pool-index=\"1\"><p>㉠과 ㉡은 한 자리 수이고, 두 분수 <span class=\"math-fraction\"><span>㉠</span><span>6</span></span>, <span class=\"math-fraction\"><span>㉡</span><span>5</span></span>는 기약분수이다. <span class=\"math-fraction\"><span>㉠</span><span>6</span></span>×<span class=\"math-fraction\"><span>㉡</span><span>5</span></span>의 값이 자연수인 식은 모두 몇 개인가?</p></div>",
          "answer": "1개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-71-original\"><p><span class=\"math-fraction\"><span>㉠</span><span>6</span></span>이 기약분수이므로 ㉠은 1, 5, 7 중 하나이고, <span class=\"math-fraction\"><span>㉡</span><span>5</span></span>이 기약분수이므로 ㉡은 1, 2, 3, 4, 6, 7, 8, 9 중 하나입니다.</p><p>곱이 자연수가 되려면 ㉠×㉡이 6×5=30의 배수여야 합니다. 이를 만족하는 (㉠, ㉡)은 (5, 6)이므로 식은 모두 <strong>1개</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-71-original\" data-pool-index=\"2\"><p>㉠과 ㉡은 한 자리 수이고, 두 분수 <span class=\"math-fraction\"><span>㉠</span><span>9</span></span>, <span class=\"math-fraction\"><span>㉡</span><span>2</span></span>는 기약분수이다. <span class=\"math-fraction\"><span>㉠</span><span>9</span></span>×<span class=\"math-fraction\"><span>㉡</span><span>2</span></span>의 값이 자연수인 식은 모두 몇 개인가?</p></div>",
          "answer": "3개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-71-original\"><p><span class=\"math-fraction\"><span>㉠</span><span>9</span></span>이 기약분수이므로 ㉠은 1, 2, 4, 5, 7, 8 중 하나이고, <span class=\"math-fraction\"><span>㉡</span><span>2</span></span>이 기약분수이므로 ㉡은 1, 3, 5, 7, 9 중 하나입니다.</p><p>곱이 자연수가 되려면 ㉠×㉡이 9×2=18의 배수여야 합니다. 이를 만족하는 (㉠, ㉡)은 (2, 9), (4, 9), (8, 9)이므로 식은 모두 <strong>3개</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u2-practice-72-original": {
      "easy": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-72-original\" data-pool-index=\"0\"><p>가로가 1 1/2cm, 세로가 <span class=\"math-fraction\"><span>㉠</span><span>㉡</span></span>cm(<span class=\"math-fraction\"><span>㉠</span><span>㉡</span></span>은 기약분수)인 직사각형의 넓이가 1 1/5cm²일 때, ㉠×㉡의 값은 얼마인가?</p></div>",
          "answer": "20",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-72-original\"><p>세로는 넓이를 가로로 나눈 6/5÷3/2=4/5cm입니다.</p><p>4/5는 기약분수이므로 ㉠×㉡=4×5=<strong>20</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-72-original\" data-pool-index=\"1\"><p>가로가 2 1/4cm, 세로가 <span class=\"math-fraction\"><span>㉠</span><span>㉡</span></span>cm(<span class=\"math-fraction\"><span>㉠</span><span>㉡</span></span>은 기약분수)인 직사각형의 넓이가 1 1/2cm²일 때, ㉠×㉡의 값은 얼마인가?</p></div>",
          "answer": "6",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-72-original\"><p>세로는 넓이를 가로로 나눈 3/2÷9/4=2/3cm입니다.</p><p>2/3는 기약분수이므로 ㉠×㉡=2×3=<strong>6</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-72-original\" data-pool-index=\"2\"><p>가로가 1 1/3cm, 세로가 <span class=\"math-fraction\"><span>㉠</span><span>㉡</span></span>cm(<span class=\"math-fraction\"><span>㉠</span><span>㉡</span></span>은 기약분수)인 직사각형의 넓이가 3 1/3cm²일 때, ㉠×㉡의 값은 얼마인가?</p></div>",
          "answer": "10",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-72-original\"><p>세로는 넓이를 가로로 나눈 10/3÷4/3=5/2cm입니다.</p><p>5/2는 기약분수이므로 ㉠×㉡=5×2=<strong>10</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-72-original\" data-pool-index=\"0\"><p>가로가 2 2/5cm, 세로가 <span class=\"math-fraction\"><span>㉠</span><span>㉡</span></span>cm(<span class=\"math-fraction\"><span>㉠</span><span>㉡</span></span>은 기약분수)인 직사각형의 넓이가 1 13/15cm²일 때, ㉠×㉡의 값은 얼마인가?</p></div>",
          "answer": "63",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-72-original\"><p>세로는 넓이를 가로로 나눈 28/15÷12/5=7/9cm입니다.</p><p>7/9는 기약분수이므로 ㉠×㉡=7×9=<strong>63</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-72-original\" data-pool-index=\"1\"><p>가로가 3 1/6cm, 세로가 <span class=\"math-fraction\"><span>㉠</span><span>㉡</span></span>cm(<span class=\"math-fraction\"><span>㉠</span><span>㉡</span></span>은 기약분수)인 직사각형의 넓이가 2 10/33cm²일 때, ㉠×㉡의 값은 얼마인가?</p></div>",
          "answer": "88",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-72-original\"><p>세로는 넓이를 가로로 나눈 76/33÷19/6=8/11cm입니다.</p><p>8/11는 기약분수이므로 ㉠×㉡=8×11=<strong>88</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-72-original\" data-pool-index=\"2\"><p>가로가 2 5/8cm, 세로가 <span class=\"math-fraction\"><span>㉠</span><span>㉡</span></span>cm(<span class=\"math-fraction\"><span>㉠</span><span>㉡</span></span>은 기약분수)인 직사각형의 넓이가 3 3/4cm²일 때, ㉠×㉡의 값은 얼마인가?</p></div>",
          "answer": "70",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-72-original\"><p>세로는 넓이를 가로로 나눈 15/4÷21/8=10/7cm입니다.</p><p>10/7는 기약분수이므로 ㉠×㉡=10×7=<strong>70</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u2-practice-73-original": {
      "easy": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-73-original\" data-pool-index=\"0\"><p>가로가 1 1/2m인 직사각형 모양의 꽃밭의 1/3에 무궁화를 심었는데, 그 넓이는 2/5m²이다. 꽃밭의 세로가 <span class=\"math-fraction\"><span>㉠</span><span>㉡</span></span>일 때, ㉠×㉡의 값은 얼마인가? 단, <span class=\"math-fraction\"><span>㉠</span><span>㉡</span></span>은 기약분수이다.</p></div>",
          "answer": "20",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-73-original\"><p>꽃밭 전체의 넓이는 2/5÷1/3=6/5m²입니다. 꽃밭의 세로는 6/5÷3/2=4/5m입니다.</p><p>4/5는 기약분수이므로 ㉠×㉡=4×5=<strong>20</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-73-original\" data-pool-index=\"1\"><p>가로가 2 1/2m인 직사각형 모양의 꽃밭의 1/2에 장미를 심었는데, 그 넓이는 5/6m²이다. 꽃밭의 세로가 <span class=\"math-fraction\"><span>㉠</span><span>㉡</span></span>일 때, ㉠×㉡의 값은 얼마인가? 단, <span class=\"math-fraction\"><span>㉠</span><span>㉡</span></span>은 기약분수이다.</p></div>",
          "answer": "6",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-73-original\"><p>꽃밭 전체의 넓이는 5/6÷1/2=5/3m²입니다. 꽃밭의 세로는 5/3÷5/2=2/3m입니다.</p><p>2/3는 기약분수이므로 ㉠×㉡=2×3=<strong>6</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-73-original\" data-pool-index=\"2\"><p>가로가 1 1/3m인 직사각형 모양의 꽃밭의 3/4에 튤립을 심었는데, 그 넓이는 2 1/2m²이다. 꽃밭의 세로가 <span class=\"math-fraction\"><span>㉠</span><span>㉡</span></span>일 때, ㉠×㉡의 값은 얼마인가? 단, <span class=\"math-fraction\"><span>㉠</span><span>㉡</span></span>은 기약분수이다.</p></div>",
          "answer": "10",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-73-original\"><p>꽃밭 전체의 넓이는 5/2÷3/4=10/3m²입니다. 꽃밭의 세로는 10/3÷4/3=5/2m입니다.</p><p>5/2는 기약분수이므로 ㉠×㉡=5×2=<strong>10</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-73-original\" data-pool-index=\"0\"><p>가로가 2 2/5m인 직사각형 모양의 꽃밭의 5/6에 무궁화를 심었는데, 그 넓이는 3 1/2m²이다. 꽃밭의 세로가 <span class=\"math-fraction\"><span>㉠</span><span>㉡</span></span>일 때, ㉠×㉡의 값은 얼마인가? 단, <span class=\"math-fraction\"><span>㉠</span><span>㉡</span></span>은 기약분수이다.</p></div>",
          "answer": "28",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-73-original\"><p>꽃밭 전체의 넓이는 7/2÷5/6=21/5m²입니다. 꽃밭의 세로는 21/5÷12/5=7/4m입니다.</p><p>7/4는 기약분수이므로 ㉠×㉡=7×4=<strong>28</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-73-original\" data-pool-index=\"1\"><p>가로가 2 1/4m인 직사각형 모양의 꽃밭의 5/12에 장미를 심었는데, 그 넓이는 1 1/2m²이다. 꽃밭의 세로가 <span class=\"math-fraction\"><span>㉠</span><span>㉡</span></span>일 때, ㉠×㉡의 값은 얼마인가? 단, <span class=\"math-fraction\"><span>㉠</span><span>㉡</span></span>은 기약분수이다.</p></div>",
          "answer": "40",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-73-original\"><p>꽃밭 전체의 넓이는 3/2÷5/12=18/5m²입니다. 꽃밭의 세로는 18/5÷9/4=8/5m입니다.</p><p>8/5는 기약분수이므로 ㉠×㉡=8×5=<strong>40</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-73-original\" data-pool-index=\"2\"><p>가로가 4 1/6m인 직사각형 모양의 꽃밭의 7/10에 튤립을 심었는데, 그 넓이는 5 1/4m²이다. 꽃밭의 세로가 <span class=\"math-fraction\"><span>㉠</span><span>㉡</span></span>일 때, ㉠×㉡의 값은 얼마인가? 단, <span class=\"math-fraction\"><span>㉠</span><span>㉡</span></span>은 기약분수이다.</p></div>",
          "answer": "45",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-73-original\"><p>꽃밭 전체의 넓이는 21/4÷7/10=15/2m²입니다. 꽃밭의 세로는 15/2÷25/6=9/5m입니다.</p><p>9/5는 기약분수이므로 ㉠×㉡=9×5=<strong>45</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u2-practice-74-original": {
      "easy": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-74-original\" data-pool-index=\"0\"><p>㉠, ㉡, ㉢은 모두 자연수이고, ㉠×<span class=\"math-fraction\"><span>1</span><span>㉡</span></span>=1/2, ㉢×<span class=\"math-fraction\"><span>2</span><span>㉡</span></span>=3/4일 때, ㉠×<span class=\"math-fraction\"><span>1</span><span>㉢</span></span>을 기약분수로 나타내어라.</p></div>",
          "answer": "4/3",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-74-original\"><p>첫째 식에서 ㉠÷㉡=1/2이고 둘째 식에서 ㉢÷㉡=3/4÷2=3/8입니다.</p><p>따라서 ㉠÷㉢=(㉠÷㉡)÷(㉢÷㉡)=1/2÷3/8=<strong>4/3</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-74-original\" data-pool-index=\"1\"><p>㉠, ㉡, ㉢은 모두 자연수이고, ㉠×<span class=\"math-fraction\"><span>1</span><span>㉡</span></span>=3/4, ㉢×<span class=\"math-fraction\"><span>1</span><span>㉡</span></span>=2/3일 때, ㉠×<span class=\"math-fraction\"><span>1</span><span>㉢</span></span>을 기약분수로 나타내어라.</p></div>",
          "answer": "9/8",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-74-original\"><p>첫째 식에서 ㉠÷㉡=3/4이고 둘째 식에서 ㉢÷㉡=2/3÷1=2/3입니다.</p><p>따라서 ㉠÷㉢=(㉠÷㉡)÷(㉢÷㉡)=3/4÷2/3=<strong>9/8</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-74-original\" data-pool-index=\"2\"><p>㉠, ㉡, ㉢은 모두 자연수이고, ㉠×<span class=\"math-fraction\"><span>1</span><span>㉡</span></span>=2/5, ㉢×<span class=\"math-fraction\"><span>2</span><span>㉡</span></span>=3/10일 때, ㉠×<span class=\"math-fraction\"><span>1</span><span>㉢</span></span>을 기약분수로 나타내어라.</p></div>",
          "answer": "8/3",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-74-original\"><p>첫째 식에서 ㉠÷㉡=2/5이고 둘째 식에서 ㉢÷㉡=3/10÷2=3/20입니다.</p><p>따라서 ㉠÷㉢=(㉠÷㉡)÷(㉢÷㉡)=2/5÷3/20=<strong>8/3</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-74-original\" data-pool-index=\"0\"><p>㉠, ㉡, ㉢은 모두 자연수이고, ㉠×<span class=\"math-fraction\"><span>1</span><span>㉡</span></span>=7/9, ㉢×<span class=\"math-fraction\"><span>3</span><span>㉡</span></span>=5/6일 때, ㉠×<span class=\"math-fraction\"><span>1</span><span>㉢</span></span>을 기약분수로 나타내어라.</p></div>",
          "answer": "14/5",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-74-original\"><p>첫째 식에서 ㉠÷㉡=7/9이고 둘째 식에서 ㉢÷㉡=5/6÷3=5/18입니다.</p><p>따라서 ㉠÷㉢=(㉠÷㉡)÷(㉢÷㉡)=7/9÷5/18=<strong>14/5</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-74-original\" data-pool-index=\"1\"><p>㉠, ㉡, ㉢은 모두 자연수이고, ㉠×<span class=\"math-fraction\"><span>1</span><span>㉡</span></span>=5/8, ㉢×<span class=\"math-fraction\"><span>4</span><span>㉡</span></span>=9/14일 때, ㉠×<span class=\"math-fraction\"><span>1</span><span>㉢</span></span>을 기약분수로 나타내어라.</p></div>",
          "answer": "35/9",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-74-original\"><p>첫째 식에서 ㉠÷㉡=5/8이고 둘째 식에서 ㉢÷㉡=9/14÷4=9/56입니다.</p><p>따라서 ㉠÷㉢=(㉠÷㉡)÷(㉢÷㉡)=5/8÷9/56=<strong>35/9</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-74-original\" data-pool-index=\"2\"><p>㉠, ㉡, ㉢은 모두 자연수이고, ㉠×<span class=\"math-fraction\"><span>1</span><span>㉡</span></span>=8/15, ㉢×<span class=\"math-fraction\"><span>6</span><span>㉡</span></span>=7/10일 때, ㉠×<span class=\"math-fraction\"><span>1</span><span>㉢</span></span>을 기약분수로 나타내어라.</p></div>",
          "answer": "32/7",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-74-original\"><p>첫째 식에서 ㉠÷㉡=8/15이고 둘째 식에서 ㉢÷㉡=7/10÷6=7/60입니다.</p><p>따라서 ㉠÷㉢=(㉠÷㉡)÷(㉢÷㉡)=8/15÷7/60=<strong>32/7</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u2-practice-75-original": {
      "easy": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-75-original\" data-pool-index=\"0\"><p>다음 식을 만족시키는 두 자연수 ㉠과 ㉡의 곱 ㉠×㉡은 얼마인가?</p><p>1/2×2/3×<span class=\"math-fraction\"><span>㉠</span><span>4</span></span>=<span class=\"math-fraction\"><span>3</span><span>㉡</span></span></p></div>",
          "answer": "36",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-75-original\"><p>왼쪽을 정리하면 1/12×㉠이고 오른쪽은 3을 ㉡으로 나눈 값입니다.</p><p>양변에 ㉡을 곱하고 1/12로 나누면 ㉠×㉡=3÷1/12=36이므로 답은 <strong>36</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-75-original\" data-pool-index=\"1\"><p>다음 식을 만족시키는 두 자연수 ㉠과 ㉡의 곱 ㉠×㉡은 얼마인가?</p><p>3/5×1/2×<span class=\"math-fraction\"><span>㉠</span><span>4</span></span>=<span class=\"math-fraction\"><span>6</span><span>㉡</span></span></p></div>",
          "answer": "80",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-75-original\"><p>왼쪽을 정리하면 3/40×㉠이고 오른쪽은 6을 ㉡으로 나눈 값입니다.</p><p>양변에 ㉡을 곱하고 3/40로 나누면 ㉠×㉡=6÷3/40=80이므로 답은 <strong>80</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-75-original\" data-pool-index=\"2\"><p>다음 식을 만족시키는 두 자연수 ㉠과 ㉡의 곱 ㉠×㉡은 얼마인가?</p><p>1/3×3/5×<span class=\"math-fraction\"><span>㉠</span><span>2</span></span>=<span class=\"math-fraction\"><span>4</span><span>㉡</span></span></p></div>",
          "answer": "40",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-75-original\"><p>왼쪽을 정리하면 1/10×㉠이고 오른쪽은 4을 ㉡으로 나눈 값입니다.</p><p>양변에 ㉡을 곱하고 1/10로 나누면 ㉠×㉡=4÷1/10=40이므로 답은 <strong>40</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-75-original\" data-pool-index=\"0\"><p>다음 식을 만족시키는 두 자연수 ㉠과 ㉡의 곱 ㉠×㉡은 얼마인가?</p><p>4/9×15/16×<span class=\"math-fraction\"><span>㉠</span><span>12</span></span>=<span class=\"math-fraction\"><span>5</span><span>㉡</span></span></p></div>",
          "answer": "144",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-75-original\"><p>왼쪽을 정리하면 5/144×㉠이고 오른쪽은 5을 ㉡으로 나눈 값입니다.</p><p>양변에 ㉡을 곱하고 5/144로 나누면 ㉠×㉡=5÷5/144=144이므로 답은 <strong>144</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-75-original\" data-pool-index=\"1\"><p>다음 식을 만족시키는 두 자연수 ㉠과 ㉡의 곱 ㉠×㉡은 얼마인가?</p><p>5/6×9/10×<span class=\"math-fraction\"><span>㉠</span><span>14</span></span>=<span class=\"math-fraction\"><span>3</span><span>㉡</span></span></p></div>",
          "answer": "56",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-75-original\"><p>왼쪽을 정리하면 3/56×㉠이고 오른쪽은 3을 ㉡으로 나눈 값입니다.</p><p>양변에 ㉡을 곱하고 3/56로 나누면 ㉠×㉡=3÷3/56=56이므로 답은 <strong>56</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-75-original\" data-pool-index=\"2\"><p>다음 식을 만족시키는 두 자연수 ㉠과 ㉡의 곱 ㉠×㉡은 얼마인가?</p><p>6/7×14/15×<span class=\"math-fraction\"><span>㉠</span><span>9</span></span>=<span class=\"math-fraction\"><span>8</span><span>㉡</span></span></p></div>",
          "answer": "90",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-75-original\"><p>왼쪽을 정리하면 4/45×㉠이고 오른쪽은 8을 ㉡으로 나눈 값입니다.</p><p>양변에 ㉡을 곱하고 4/45로 나누면 ㉠×㉡=8÷4/45=90이므로 답은 <strong>90</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u2-practice-76-original": {
      "easy": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-76-original\" data-pool-index=\"0\"><p>연못의 개구리밥이 매일 2배씩 불어난다고 한다. 오늘 연못이 완전히 개구리밥으로 덮였다면, 3일 전에는 개구리밥이 연못을 어느 정도 덮고 있었는가?</p></div>",
          "answer": "1/8",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-76-original\"><p>하루 전의 넓이는 다음 날의 1÷2=1/2입니다. 오늘 덮인 넓이를 연못 전체인 1로 놓습니다.</p><p>3일 전에는 전체의 1/2×1/2×1/2=<strong>1/8</strong>를 덮고 있었습니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-76-original\" data-pool-index=\"1\"><p>호수의 물풀이 매일 3배씩 불어난다고 한다. 오늘 호수가 완전히 물풀로 덮였다면, 3일 전에는 물풀이 호수를 어느 정도 덮고 있었는가?</p></div>",
          "answer": "1/27",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-76-original\"><p>하루 전의 넓이는 다음 날의 1÷3=1/3입니다. 오늘 덮인 넓이를 호수 전체인 1로 놓습니다.</p><p>3일 전에는 전체의 1/3×1/3×1/3=<strong>1/27</strong>를 덮고 있었습니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-76-original\" data-pool-index=\"2\"><p>논의 부레옥잠이 매일 4배씩 불어난다고 한다. 오늘 논이 완전히 부레옥잠으로 덮였다면, 3일 전에는 부레옥잠이 논을 어느 정도 덮고 있었는가?</p></div>",
          "answer": "1/64",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-76-original\"><p>하루 전의 넓이는 다음 날의 1÷4=1/4입니다. 오늘 덮인 넓이를 논 전체인 1로 놓습니다.</p><p>3일 전에는 전체의 1/4×1/4×1/4=<strong>1/64</strong>를 덮고 있었습니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-76-original\" data-pool-index=\"0\"><p>웅덩이의 개구리밥이 매일 2.5배씩 불어난다고 한다. 오늘 웅덩이가 완전히 개구리밥으로 덮였다면, 3일 전에는 개구리밥이 웅덩이를 어느 정도 덮고 있었는가?</p></div>",
          "answer": "8/125",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-76-original\"><p>하루 전의 넓이는 다음 날의 1÷2.5=2/5입니다. 오늘 덮인 넓이를 웅덩이 전체인 1로 놓습니다.</p><p>3일 전에는 전체의 2/5×2/5×2/5=<strong>8/125</strong>를 덮고 있었습니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-76-original\" data-pool-index=\"1\"><p>저수지의 물풀이 매일 1.4배씩 불어난다고 한다. 오늘 저수지가 완전히 물풀로 덮였다면, 3일 전에는 물풀이 저수지를 어느 정도 덮고 있었는가?</p></div>",
          "answer": "125/343",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-76-original\"><p>하루 전의 넓이는 다음 날의 1÷1.4=5/7입니다. 오늘 덮인 넓이를 저수지 전체인 1로 놓습니다.</p><p>3일 전에는 전체의 5/7×5/7×5/7=<strong>125/343</strong>를 덮고 있었습니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-76-original\" data-pool-index=\"2\"><p>연못의 부레옥잠이 매일 1.6배씩 불어난다고 한다. 오늘 연못이 완전히 부레옥잠으로 덮였다면, 3일 전에는 부레옥잠이 연못을 어느 정도 덮고 있었는가?</p></div>",
          "answer": "125/512",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-76-original\"><p>하루 전의 넓이는 다음 날의 1÷1.6=5/8입니다. 오늘 덮인 넓이를 연못 전체인 1로 놓습니다.</p><p>3일 전에는 전체의 5/8×5/8×5/8=<strong>125/512</strong>를 덮고 있었습니다.</p></div>"
        }
      ]
    },
    "5-2-u2-practice-8-original": {
      "easy": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-8-original\" data-pool-index=\"0\"><p>아버지의 몸무게는 60kg이다. 동생의 몸무게는 아버지 몸무게의 2/5이고, 진호의 몸무게는 동생 몸무게의 1 1/4배이다. 진호의 몸무게는 몇 kg인가?</p></div>",
          "answer": "30kg",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-8-original\"><p>동생의 몸무게는 60×2/5=24kg입니다.</p><p>진호의 몸무게는 24×1 1/4=24×5/4=<strong>30kg</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-8-original\" data-pool-index=\"1\"><p>아버지의 몸무게는 48kg이다. 동생의 몸무게는 아버지 몸무게의 3/4이고, 민수의 몸무게는 동생 몸무게의 1 1/9배이다. 민수의 몸무게는 몇 kg인가?</p></div>",
          "answer": "40kg",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-8-original\"><p>동생의 몸무게는 48×3/4=36kg입니다.</p><p>민수의 몸무게는 36×1 1/9=36×10/9=<strong>40kg</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-8-original\" data-pool-index=\"2\"><p>아버지의 몸무게는 90kg이다. 동생의 몸무게는 아버지 몸무게의 2/3이고, 준서의 몸무게는 동생 몸무게의 1 1/5배이다. 준서의 몸무게는 몇 kg인가?</p></div>",
          "answer": "72kg",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-8-original\"><p>동생의 몸무게는 90×2/3=60kg입니다.</p><p>준서의 몸무게는 60×1 1/5=60×6/5=<strong>72kg</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-8-original\" data-pool-index=\"0\"><p>아버지의 몸무게는 84kg이다. 동생의 몸무게는 아버지 몸무게의 5/12이고, 진호의 몸무게는 동생 몸무게의 2 1/5배이다. 진호의 몸무게는 몇 kg인가?</p></div>",
          "answer": "77kg",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-8-original\"><p>동생의 몸무게는 84×5/12=35kg입니다.</p><p>진호의 몸무게는 35×2 1/5=35×11/5=<strong>77kg</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-8-original\" data-pool-index=\"1\"><p>아버지의 몸무게는 96kg이다. 동생의 몸무게는 아버지 몸무게의 7/16이고, 민수의 몸무게는 동생 몸무게의 1 5/14배이다. 민수의 몸무게는 몇 kg인가?</p></div>",
          "answer": "57kg",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-8-original\"><p>동생의 몸무게는 96×7/16=42kg입니다.</p><p>민수의 몸무게는 42×1 5/14=42×19/14=<strong>57kg</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-8-original\" data-pool-index=\"2\"><p>아버지의 몸무게는 108kg이다. 동생의 몸무게는 아버지 몸무게의 5/9이고, 준서의 몸무게는 동생 몸무게의 2 3/20배이다. 준서의 몸무게는 몇 kg인가?</p></div>",
          "answer": "129kg",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-8-original\"><p>동생의 몸무게는 108×5/9=60kg입니다.</p><p>준서의 몸무게는 60×2 3/20=60×43/20=<strong>129kg</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u2-practice-9-original": {
      "easy": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-9-original\" data-pool-index=\"0\"><p>하늘이는 전체 쪽수가 60쪽인 과학책을 어제부터 읽기 시작했다. 어제는 전체의 3/5을 읽었고, 오늘은 남은 부분의 3/4을 읽었다면, 하늘이가 오늘 읽은 과학책은 몇 쪽인가?</p></div>",
          "answer": "18쪽",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-9-original\"><p>어제 읽은 쪽수는 60×3/5=36쪽이므로 남은 쪽수는 60−36=24쪽입니다.</p><p>오늘 읽은 쪽수는 남은 24쪽의 3/4이므로 24×3/4=<strong>18쪽</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-9-original\" data-pool-index=\"1\"><p>도윤이는 전체 쪽수가 100쪽인 과학책을 어제부터 읽기 시작했다. 어제는 전체의 3/4을 읽었고, 오늘은 남은 부분의 3/5을 읽었다면, 도윤이가 오늘 읽은 과학책은 몇 쪽인가?</p></div>",
          "answer": "15쪽",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-9-original\"><p>어제 읽은 쪽수는 100×3/4=75쪽이므로 남은 쪽수는 100−75=25쪽입니다.</p><p>오늘 읽은 쪽수는 남은 25쪽의 3/5이므로 25×3/5=<strong>15쪽</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-9-original\" data-pool-index=\"2\"><p>서윤이는 전체 쪽수가 144쪽인 과학책을 어제부터 읽기 시작했다. 어제는 전체의 2/3를 읽었고, 오늘은 남은 부분의 3/4을 읽었다면, 서윤이가 오늘 읽은 과학책은 몇 쪽인가?</p></div>",
          "answer": "36쪽",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-9-original\"><p>어제 읽은 쪽수는 144×2/3=96쪽이므로 남은 쪽수는 144−96=48쪽입니다.</p><p>오늘 읽은 쪽수는 남은 48쪽의 3/4이므로 48×3/4=<strong>36쪽</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-9-original\" data-pool-index=\"0\"><p>민재는 전체 쪽수가 600쪽인 과학책을 어제부터 읽기 시작했다. 어제는 전체의 13/15을 읽었고, 오늘은 남은 부분의 5/8를 읽었다면, 민재가 오늘 읽은 과학책은 몇 쪽인가?</p></div>",
          "answer": "50쪽",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-9-original\"><p>어제 읽은 쪽수는 600×13/15=520쪽이므로 남은 쪽수는 600−520=80쪽입니다.</p><p>오늘 읽은 쪽수는 남은 80쪽의 5/8이므로 80×5/8=<strong>50쪽</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-9-original\" data-pool-index=\"1\"><p>수아는 전체 쪽수가 280쪽인 과학책을 어제부터 읽기 시작했다. 어제는 전체의 2/7를 읽었고, 오늘은 남은 부분의 3/10을 읽었다면, 수아가 오늘 읽은 과학책은 몇 쪽인가?</p></div>",
          "answer": "60쪽",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-9-original\"><p>어제 읽은 쪽수는 280×2/7=80쪽이므로 남은 쪽수는 280−80=200쪽입니다.</p><p>오늘 읽은 쪽수는 남은 200쪽의 3/10이므로 200×3/10=<strong>60쪽</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-9-original\" data-pool-index=\"2\"><p>지호는 전체 쪽수가 420쪽인 과학책을 어제부터 읽기 시작했다. 어제는 전체의 1/12을 읽었고, 오늘은 남은 부분의 1/7을 읽었다면, 지호가 오늘 읽은 과학책은 몇 쪽인가?</p></div>",
          "answer": "55쪽",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-9-original\"><p>어제 읽은 쪽수는 420×1/12=35쪽이므로 남은 쪽수는 420−35=385쪽입니다.</p><p>오늘 읽은 쪽수는 남은 385쪽의 1/7이므로 385×1/7=<strong>55쪽</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u2-practice-9-reading-similar": {
      "easy": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u2-practice-9-reading-similar\" data-pool-index=\"0\"><p>어떤 학생이 전체 100쪽인 과학책을 어제부터 읽기 시작했다. 어제는 전체의 3/5을 읽었고, 오늘은 남은 부분의 3/5을 읽었다면, 오늘 읽은 과학책은 몇 쪽인가?</p></div>",
          "answer": "24쪽",
          "solution": "<div data-source-answer=\"5-2-u2-practice-9-reading-similar\"><p>어제 읽은 쪽수는 100×3/5=60쪽이므로 남은 쪽수는 100−60=40쪽입니다.</p><p>오늘 읽은 쪽수는 전체 100쪽이 아니라 남은 40쪽의 3/5에 해당하므로 40×3/5=<strong>24쪽</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u2-practice-9-reading-similar\" data-pool-index=\"1\"><p>어떤 학생이 전체 96쪽인 과학책을 어제부터 읽기 시작했다. 어제는 전체의 2/3를 읽었고, 오늘은 남은 부분의 7/8을 읽었다면, 오늘 읽은 과학책은 몇 쪽인가?</p></div>",
          "answer": "28쪽",
          "solution": "<div data-source-answer=\"5-2-u2-practice-9-reading-similar\"><p>어제 읽은 쪽수는 96×2/3=64쪽이므로 남은 쪽수는 96−64=32쪽입니다.</p><p>오늘 읽은 쪽수는 전체 96쪽이 아니라 남은 32쪽의 7/8에 해당하므로 32×7/8=<strong>28쪽</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u2-practice-9-reading-similar\" data-pool-index=\"2\"><p>어떤 학생이 전체 96쪽인 과학책을 어제부터 읽기 시작했다. 어제는 전체의 1/8을 읽었고, 오늘은 남은 부분의 1/4을 읽었다면, 오늘 읽은 과학책은 몇 쪽인가?</p></div>",
          "answer": "21쪽",
          "solution": "<div data-source-answer=\"5-2-u2-practice-9-reading-similar\"><p>어제 읽은 쪽수는 96×1/8=12쪽이므로 남은 쪽수는 96−12=84쪽입니다.</p><p>오늘 읽은 쪽수는 전체 96쪽이 아니라 남은 84쪽의 1/4에 해당하므로 84×1/4=<strong>21쪽</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u2-practice-9-reading-similar\" data-pool-index=\"3\"><p>어떤 학생이 전체 80쪽인 과학책을 어제부터 읽기 시작했다. 어제는 전체의 1/2을 읽었고, 오늘은 남은 부분의 1/2을 읽었다면, 오늘 읽은 과학책은 몇 쪽인가?</p></div>",
          "answer": "20쪽",
          "solution": "<div data-source-answer=\"5-2-u2-practice-9-reading-similar\"><p>어제 읽은 쪽수는 80×1/2=40쪽이므로 남은 쪽수는 80−40=40쪽입니다.</p><p>오늘 읽은 쪽수는 전체 80쪽이 아니라 남은 40쪽의 1/2에 해당하므로 40×1/2=<strong>20쪽</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u2-practice-9-reading-similar\" data-pool-index=\"4\"><p>어떤 학생이 전체 144쪽인 과학책을 어제부터 읽기 시작했다. 어제는 전체의 2/3를 읽었고, 오늘은 남은 부분의 5/8를 읽었다면, 오늘 읽은 과학책은 몇 쪽인가?</p></div>",
          "answer": "30쪽",
          "solution": "<div data-source-answer=\"5-2-u2-practice-9-reading-similar\"><p>어제 읽은 쪽수는 144×2/3=96쪽이므로 남은 쪽수는 144−96=48쪽입니다.</p><p>오늘 읽은 쪽수는 전체 144쪽이 아니라 남은 48쪽의 5/8에 해당하므로 48×5/8=<strong>30쪽</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u2-practice-9-reading-similar\" data-pool-index=\"5\"><p>어떤 학생이 전체 72쪽인 과학책을 어제부터 읽기 시작했다. 어제는 전체의 1/3을 읽었고, 오늘은 남은 부분의 1/3을 읽었다면, 오늘 읽은 과학책은 몇 쪽인가?</p></div>",
          "answer": "16쪽",
          "solution": "<div data-source-answer=\"5-2-u2-practice-9-reading-similar\"><p>어제 읽은 쪽수는 72×1/3=24쪽이므로 남은 쪽수는 72−24=48쪽입니다.</p><p>오늘 읽은 쪽수는 전체 72쪽이 아니라 남은 48쪽의 1/3에 해당하므로 48×1/3=<strong>16쪽</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u2-practice-9-reading-similar\" data-pool-index=\"6\"><p>어떤 학생이 전체 80쪽인 과학책을 어제부터 읽기 시작했다. 어제는 전체의 5/8를 읽었고, 오늘은 남은 부분의 3/5을 읽었다면, 오늘 읽은 과학책은 몇 쪽인가?</p></div>",
          "answer": "18쪽",
          "solution": "<div data-source-answer=\"5-2-u2-practice-9-reading-similar\"><p>어제 읽은 쪽수는 80×5/8=50쪽이므로 남은 쪽수는 80−50=30쪽입니다.</p><p>오늘 읽은 쪽수는 전체 80쪽이 아니라 남은 30쪽의 3/5에 해당하므로 30×3/5=<strong>18쪽</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u2-practice-9-reading-similar\" data-pool-index=\"7\"><p>어떤 학생이 전체 60쪽인 과학책을 어제부터 읽기 시작했다. 어제는 전체의 1/2을 읽었고, 오늘은 남은 부분의 5/6를 읽었다면, 오늘 읽은 과학책은 몇 쪽인가?</p></div>",
          "answer": "25쪽",
          "solution": "<div data-source-answer=\"5-2-u2-practice-9-reading-similar\"><p>어제 읽은 쪽수는 60×1/2=30쪽이므로 남은 쪽수는 60−30=30쪽입니다.</p><p>오늘 읽은 쪽수는 전체 60쪽이 아니라 남은 30쪽의 5/6에 해당하므로 30×5/6=<strong>25쪽</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u2-practice-9-reading-similar\" data-pool-index=\"8\"><p>어떤 학생이 전체 120쪽인 과학책을 어제부터 읽기 시작했다. 어제는 전체의 4/5를 읽었고, 오늘은 남은 부분의 5/8를 읽었다면, 오늘 읽은 과학책은 몇 쪽인가?</p></div>",
          "answer": "15쪽",
          "solution": "<div data-source-answer=\"5-2-u2-practice-9-reading-similar\"><p>어제 읽은 쪽수는 120×4/5=96쪽이므로 남은 쪽수는 120−96=24쪽입니다.</p><p>오늘 읽은 쪽수는 전체 120쪽이 아니라 남은 24쪽의 5/8에 해당하므로 24×5/8=<strong>15쪽</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u2-practice-9-reading-similar\" data-pool-index=\"0\"><p>어떤 학생이 전체 300쪽인 과학책을 어제부터 읽기 시작했다. 어제는 전체의 8/15을 읽었고, 오늘은 남은 부분의 5/7를 읽었다면, 오늘 읽은 과학책은 몇 쪽인가?</p></div>",
          "answer": "100쪽",
          "solution": "<div data-source-answer=\"5-2-u2-practice-9-reading-similar\"><p>어제 읽은 쪽수는 300×8/15=160쪽이므로 남은 쪽수는 300−160=140쪽입니다.</p><p>오늘 읽은 쪽수는 전체 300쪽이 아니라 남은 140쪽의 5/7에 해당하므로 140×5/7=<strong>100쪽</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u2-practice-9-reading-similar\" data-pool-index=\"1\"><p>어떤 학생이 전체 600쪽인 과학책을 어제부터 읽기 시작했다. 어제는 전체의 1/15을 읽었고, 오늘은 남은 부분의 3/14을 읽었다면, 오늘 읽은 과학책은 몇 쪽인가?</p></div>",
          "answer": "120쪽",
          "solution": "<div data-source-answer=\"5-2-u2-practice-9-reading-similar\"><p>어제 읽은 쪽수는 600×1/15=40쪽이므로 남은 쪽수는 600−40=560쪽입니다.</p><p>오늘 읽은 쪽수는 전체 600쪽이 아니라 남은 560쪽의 3/14에 해당하므로 560×3/14=<strong>120쪽</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u2-practice-9-reading-similar\" data-pool-index=\"2\"><p>어떤 학생이 전체 560쪽인 과학책을 어제부터 읽기 시작했다. 어제는 전체의 5/8를 읽었고, 오늘은 남은 부분의 5/7를 읽었다면, 오늘 읽은 과학책은 몇 쪽인가?</p></div>",
          "answer": "150쪽",
          "solution": "<div data-source-answer=\"5-2-u2-practice-9-reading-similar\"><p>어제 읽은 쪽수는 560×5/8=350쪽이므로 남은 쪽수는 560−350=210쪽입니다.</p><p>오늘 읽은 쪽수는 전체 560쪽이 아니라 남은 210쪽의 5/7에 해당하므로 210×5/7=<strong>150쪽</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u2-practice-9-reading-similar\" data-pool-index=\"3\"><p>어떤 학생이 전체 300쪽인 과학책을 어제부터 읽기 시작했다. 어제는 전체의 1/15을 읽었고, 오늘은 남은 부분의 1/7을 읽었다면, 오늘 읽은 과학책은 몇 쪽인가?</p></div>",
          "answer": "40쪽",
          "solution": "<div data-source-answer=\"5-2-u2-practice-9-reading-similar\"><p>어제 읽은 쪽수는 300×1/15=20쪽이므로 남은 쪽수는 300−20=280쪽입니다.</p><p>오늘 읽은 쪽수는 전체 300쪽이 아니라 남은 280쪽의 1/7에 해당하므로 280×1/7=<strong>40쪽</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u2-practice-9-reading-similar\" data-pool-index=\"4\"><p>어떤 학생이 전체 600쪽인 과학책을 어제부터 읽기 시작했다. 어제는 전체의 1/8을 읽었고, 오늘은 남은 부분의 7/15을 읽었다면, 오늘 읽은 과학책은 몇 쪽인가?</p></div>",
          "answer": "245쪽",
          "solution": "<div data-source-answer=\"5-2-u2-practice-9-reading-similar\"><p>어제 읽은 쪽수는 600×1/8=75쪽이므로 남은 쪽수는 600−75=525쪽입니다.</p><p>오늘 읽은 쪽수는 전체 600쪽이 아니라 남은 525쪽의 7/15에 해당하므로 525×7/15=<strong>245쪽</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u2-practice-9-reading-similar\" data-pool-index=\"5\"><p>어떤 학생이 전체 280쪽인 과학책을 어제부터 읽기 시작했다. 어제는 전체의 3/8을 읽었고, 오늘은 남은 부분의 3/7을 읽었다면, 오늘 읽은 과학책은 몇 쪽인가?</p></div>",
          "answer": "75쪽",
          "solution": "<div data-source-answer=\"5-2-u2-practice-9-reading-similar\"><p>어제 읽은 쪽수는 280×3/8=105쪽이므로 남은 쪽수는 280−105=175쪽입니다.</p><p>오늘 읽은 쪽수는 전체 280쪽이 아니라 남은 175쪽의 3/7에 해당하므로 175×3/7=<strong>75쪽</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u2-practice-9-reading-similar\" data-pool-index=\"6\"><p>어떤 학생이 전체 280쪽인 과학책을 어제부터 읽기 시작했다. 어제는 전체의 2/7를 읽었고, 오늘은 남은 부분의 5/8를 읽었다면, 오늘 읽은 과학책은 몇 쪽인가?</p></div>",
          "answer": "125쪽",
          "solution": "<div data-source-answer=\"5-2-u2-practice-9-reading-similar\"><p>어제 읽은 쪽수는 280×2/7=80쪽이므로 남은 쪽수는 280−80=200쪽입니다.</p><p>오늘 읽은 쪽수는 전체 280쪽이 아니라 남은 200쪽의 5/8에 해당하므로 200×5/8=<strong>125쪽</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u2-practice-9-reading-similar\" data-pool-index=\"7\"><p>어떤 학생이 전체 600쪽인 과학책을 어제부터 읽기 시작했다. 어제는 전체의 5/12를 읽었고, 오늘은 남은 부분의 5/7를 읽었다면, 오늘 읽은 과학책은 몇 쪽인가?</p></div>",
          "answer": "250쪽",
          "solution": "<div data-source-answer=\"5-2-u2-practice-9-reading-similar\"><p>어제 읽은 쪽수는 600×5/12=250쪽이므로 남은 쪽수는 600−250=350쪽입니다.</p><p>오늘 읽은 쪽수는 전체 600쪽이 아니라 남은 350쪽의 5/7에 해당하므로 350×5/7=<strong>250쪽</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u2-practice-9-reading-similar\" data-pool-index=\"8\"><p>어떤 학생이 전체 600쪽인 과학책을 어제부터 읽기 시작했다. 어제는 전체의 1/15을 읽었고, 오늘은 남은 부분의 1/7을 읽었다면, 오늘 읽은 과학책은 몇 쪽인가?</p></div>",
          "answer": "80쪽",
          "solution": "<div data-source-answer=\"5-2-u2-practice-9-reading-similar\"><p>어제 읽은 쪽수는 600×1/15=40쪽이므로 남은 쪽수는 600−40=560쪽입니다.</p><p>오늘 읽은 쪽수는 전체 600쪽이 아니라 남은 560쪽의 1/7에 해당하므로 560×1/7=<strong>80쪽</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u2-t1": {
      "easy": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-10-similar\" data-pool-index=\"0\"><p>과일 가게에 귤 80개가 있습니다. 어제는 전체의 1/4을 팔고, 오늘은 남은 귤의 2/5를 팔았습니다. 팔고 남은 귤은 몇 개인가요?</p></div>",
          "answer": "36개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-10-similar\"><p>어제 판 뒤 남은 귤은 80×(1−1/4)=60개입니다.</p><p>오늘 남은 귤은 그중 1−2/5=3/5이므로 60×3/5=<strong>36개</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-10-similar\" data-pool-index=\"1\"><p>과일 가게에 귤 90개가 있습니다. 어제는 전체의 2/3를 팔고, 오늘은 남은 귤의 1/2을 팔았습니다. 팔고 남은 귤은 몇 개인가요?</p></div>",
          "answer": "15개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-10-similar\"><p>어제 판 뒤 남은 귤은 90×(1−2/3)=30개입니다.</p><p>오늘 남은 귤은 그중 1−1/2=1/2이므로 30×1/2=<strong>15개</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-10-similar\" data-pool-index=\"2\"><p>과일 가게에 귤 72개가 있습니다. 어제는 전체의 1/3을 팔고, 오늘은 남은 귤의 3/4을 팔았습니다. 팔고 남은 귤은 몇 개인가요?</p></div>",
          "answer": "12개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-10-similar\"><p>어제 판 뒤 남은 귤은 72×(1−1/3)=48개입니다.</p><p>오늘 남은 귤은 그중 1−3/4=1/4이므로 48×1/4=<strong>12개</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-10-similar\" data-pool-index=\"0\"><p>과일 가게에 귤 840개가 있습니다. 어제는 전체의 3/8을 팔고, 오늘은 남은 귤의 4/7를 팔았습니다. 팔고 남은 귤은 몇 개인가요?</p></div>",
          "answer": "225개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-10-similar\"><p>어제 판 뒤 남은 귤은 840×(1−3/8)=525개입니다.</p><p>오늘 남은 귤은 그중 1−4/7=3/7이므로 525×3/7=<strong>225개</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-10-similar\" data-pool-index=\"1\"><p>과일 가게에 귤 720개가 있습니다. 어제는 전체의 5/12를 팔고, 오늘은 남은 귤의 5/7를 팔았습니다. 팔고 남은 귤은 몇 개인가요?</p></div>",
          "answer": "120개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-10-similar\"><p>어제 판 뒤 남은 귤은 720×(1−5/12)=420개입니다.</p><p>오늘 남은 귤은 그중 1−5/7=2/7이므로 420×2/7=<strong>120개</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-10-similar\" data-pool-index=\"2\"><p>과일 가게에 귤 900개가 있습니다. 어제는 전체의 7/20을 팔고, 오늘은 남은 귤의 6/13을 팔았습니다. 팔고 남은 귤은 몇 개인가요?</p></div>",
          "answer": "315개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-10-similar\"><p>어제 판 뒤 남은 귤은 900×(1−7/20)=585개입니다.</p><p>오늘 남은 귤은 그중 1−6/13=7/13이므로 585×7/13=<strong>315개</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u2-t1-2": {
      "easy": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-6-similar\" data-pool-index=\"0\"><p>자동차가 하루 중 3/16에 해당하는 시간 동안 달렸습니다. 달린 시간은 몇 시간 몇 분인가요?</p></div>",
          "answer": "4시간 30분",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-6-similar\"><p>하루는 24시간이므로 달린 시간은 24×3/16=9/2시간입니다.</p><p>9/2시간은 4시간 30분이므로 정답은 <strong>4시간 30분</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-6-similar\" data-pool-index=\"1\"><p>자동차가 하루 중 5/32에 해당하는 시간 동안 달렸습니다. 달린 시간은 몇 시간 몇 분인가요?</p></div>",
          "answer": "3시간 45분",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-6-similar\"><p>하루는 24시간이므로 달린 시간은 24×5/32=15/4시간입니다.</p><p>15/4시간은 3시간 45분이므로 정답은 <strong>3시간 45분</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-6-similar\" data-pool-index=\"2\"><p>자동차가 하루 중 11/48에 해당하는 시간 동안 달렸습니다. 달린 시간은 몇 시간 몇 분인가요?</p></div>",
          "answer": "5시간 30분",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-6-similar\"><p>하루는 24시간이므로 달린 시간은 24×11/48=11/2시간입니다.</p><p>11/2시간은 5시간 30분이므로 정답은 <strong>5시간 30분</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-6-similar\" data-pool-index=\"0\"><p>자동차가 하루 중 7/45에 해당하는 시간 동안 달렸습니다. 달린 시간은 몇 시간 몇 분인가요?</p></div>",
          "answer": "3시간 44분",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-6-similar\"><p>하루는 24시간이므로 달린 시간은 24×7/45=56/15시간입니다.</p><p>56/15시간은 3시간 44분이므로 정답은 <strong>3시간 44분</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-6-similar\" data-pool-index=\"1\"><p>자동차가 하루 중 11/90에 해당하는 시간 동안 달렸습니다. 달린 시간은 몇 시간 몇 분인가요?</p></div>",
          "answer": "2시간 56분",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-6-similar\"><p>하루는 24시간이므로 달린 시간은 24×11/90=44/15시간입니다.</p><p>44/15시간은 2시간 56분이므로 정답은 <strong>2시간 56분</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-6-similar\" data-pool-index=\"2\"><p>자동차가 하루 중 17/80에 해당하는 시간 동안 달렸습니다. 달린 시간은 몇 시간 몇 분인가요?</p></div>",
          "answer": "5시간 6분",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-6-similar\"><p>하루는 24시간이므로 달린 시간은 24×17/80=51/10시간입니다.</p><p>51/10시간은 5시간 6분이므로 정답은 <strong>5시간 6분</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u2-t1-3": {
      "easy": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-20-similar\" data-pool-index=\"0\"><p>다음 60개의 수 중에서 3/4을 곱했을 때 자연수가 되는 수는 모두 몇 개인가요?</p><p>1/5, 2/5, 3/5, …, 60/5</p></div>",
          "answer": "3개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-20-similar\"><p>n/5에 3/4을 곱하면 3n/20이고, 기약분수로 나타내면 3n/20입니다. 3와 20는 서로소이므로 이 곱이 자연수가 되려면 n은 20의 배수여야 합니다.</p><p>1부터 60까지 20의 배수는 20, 40, 60이므로 <strong>3개</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-20-similar\" data-pool-index=\"1\"><p>다음 48개의 수 중에서 5/8를 곱했을 때 자연수가 되는 수는 모두 몇 개인가요?</p><p>1/3, 2/3, 3/3, …, 48/3</p></div>",
          "answer": "2개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-20-similar\"><p>n/3에 5/8를 곱하면 5n/24이고, 기약분수로 나타내면 5n/24입니다. 5와 24는 서로소이므로 이 곱이 자연수가 되려면 n은 24의 배수여야 합니다.</p><p>1부터 48까지 24의 배수는 24, 48이므로 <strong>2개</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-20-similar\" data-pool-index=\"2\"><p>다음 80개의 수 중에서 2/5를 곱했을 때 자연수가 되는 수는 모두 몇 개인가요?</p><p>1/3, 2/3, 3/3, …, 80/3</p></div>",
          "answer": "5개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-20-similar\"><p>n/3에 2/5를 곱하면 2n/15이고, 기약분수로 나타내면 2n/15입니다. 2와 15는 서로소이므로 이 곱이 자연수가 되려면 n은 15의 배수여야 합니다.</p><p>1부터 80까지 15의 배수는 15, 30, 45, 60, …이므로 <strong>5개</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-20-similar\" data-pool-index=\"0\"><p>다음 240개의 수 중에서 15/28를 곱했을 때 자연수가 되는 수는 모두 몇 개인가요?</p><p>1/9, 2/9, 3/9, …, 240/9</p></div>",
          "answer": "2개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-20-similar\"><p>n/9에 15/28를 곱하면 15n/252이고, 기약분수로 나타내면 5n/84입니다. 5와 84는 서로소이므로 이 곱이 자연수가 되려면 n은 84의 배수여야 합니다.</p><p>1부터 240까지 84의 배수는 84, 168이므로 <strong>2개</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-20-similar\" data-pool-index=\"1\"><p>다음 420개의 수 중에서 9/20를 곱했을 때 자연수가 되는 수는 모두 몇 개인가요?</p><p>1/7, 2/7, 3/7, …, 420/7</p></div>",
          "answer": "3개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-20-similar\"><p>n/7에 9/20를 곱하면 9n/140이고, 기약분수로 나타내면 9n/140입니다. 9와 140는 서로소이므로 이 곱이 자연수가 되려면 n은 140의 배수여야 합니다.</p><p>1부터 420까지 140의 배수는 140, 280, 420이므로 <strong>3개</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-20-similar\" data-pool-index=\"2\"><p>다음 720개의 수 중에서 7/24을 곱했을 때 자연수가 되는 수는 모두 몇 개인가요?</p><p>1/5, 2/5, 3/5, …, 720/5</p></div>",
          "answer": "6개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-20-similar\"><p>n/5에 7/24을 곱하면 7n/120이고, 기약분수로 나타내면 7n/120입니다. 7와 120는 서로소이므로 이 곱이 자연수가 되려면 n은 120의 배수여야 합니다.</p><p>1부터 720까지 120의 배수는 120, 240, 360, 480, …이므로 <strong>6개</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u2-t2": {
      "easy": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-24-similar\" data-pool-index=\"0\"><p>다음을 계산하세요.</p><p>(1−1/2)×(1−1/3)×(1−1/4)×…×(1−1/7)</p></div>",
          "answer": "1/7",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-24-similar\"><p>각 괄호를 분수로 나타내면 1/2×2/3×3/4×…×6/7입니다.</p><p>이웃한 분자와 분모를 차례로 약분하면 1/7이므로 기약분수로 나타내면 <strong>1/7</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-24-similar\" data-pool-index=\"1\"><p>다음을 계산하세요.</p><p>(1−1/3)×(1−1/4)×(1−1/5)×…×(1−1/8)</p></div>",
          "answer": "1/4",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-24-similar\"><p>각 괄호를 분수로 나타내면 2/3×3/4×4/5×…×7/8입니다.</p><p>이웃한 분자와 분모를 차례로 약분하면 2/8이므로 기약분수로 나타내면 <strong>1/4</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-24-similar\" data-pool-index=\"2\"><p>다음을 계산하세요.</p><p>(1−1/3)×(1−1/4)×(1−1/5)×…×(1−1/9)</p></div>",
          "answer": "2/9",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-24-similar\"><p>각 괄호를 분수로 나타내면 2/3×3/4×4/5×…×8/9입니다.</p><p>이웃한 분자와 분모를 차례로 약분하면 2/9이므로 기약분수로 나타내면 <strong>2/9</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-24-similar\" data-pool-index=\"3\"><p>다음을 계산하세요.</p><p>(1−1/4)×(1−1/5)×(1−1/6)×…×(1−1/9)</p></div>",
          "answer": "1/3",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-24-similar\"><p>각 괄호를 분수로 나타내면 3/4×4/5×5/6×…×8/9입니다.</p><p>이웃한 분자와 분모를 차례로 약분하면 3/9이므로 기약분수로 나타내면 <strong>1/3</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-24-similar\" data-pool-index=\"4\"><p>다음을 계산하세요.</p><p>(1−1/4)×(1−1/5)×(1−1/6)×…×(1−1/10)</p></div>",
          "answer": "3/10",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-24-similar\"><p>각 괄호를 분수로 나타내면 3/4×4/5×5/6×…×9/10입니다.</p><p>이웃한 분자와 분모를 차례로 약분하면 3/10이므로 기약분수로 나타내면 <strong>3/10</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-24-similar\" data-pool-index=\"5\"><p>다음을 계산하세요.</p><p>(1−1/5)×(1−1/6)×(1−1/7)×…×(1−1/10)</p></div>",
          "answer": "2/5",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-24-similar\"><p>각 괄호를 분수로 나타내면 4/5×5/6×6/7×…×9/10입니다.</p><p>이웃한 분자와 분모를 차례로 약분하면 4/10이므로 기약분수로 나타내면 <strong>2/5</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-24-similar\" data-pool-index=\"6\"><p>다음을 계산하세요.</p><p>(1−1/5)×(1−1/6)×(1−1/7)×…×(1−1/13)</p></div>",
          "answer": "4/13",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-24-similar\"><p>각 괄호를 분수로 나타내면 4/5×5/6×6/7×…×12/13입니다.</p><p>이웃한 분자와 분모를 차례로 약분하면 4/13이므로 기약분수로 나타내면 <strong>4/13</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-24-similar\" data-pool-index=\"7\"><p>다음을 계산하세요.</p><p>(1−1/6)×(1−1/7)×(1−1/8)×…×(1−1/11)</p></div>",
          "answer": "5/11",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-24-similar\"><p>각 괄호를 분수로 나타내면 5/6×6/7×7/8×…×10/11입니다.</p><p>이웃한 분자와 분모를 차례로 약분하면 5/11이므로 기약분수로 나타내면 <strong>5/11</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-24-similar\" data-pool-index=\"8\"><p>다음을 계산하세요.</p><p>(1−1/6)×(1−1/7)×(1−1/8)×…×(1−1/14)</p></div>",
          "answer": "5/14",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-24-similar\"><p>각 괄호를 분수로 나타내면 5/6×6/7×7/8×…×13/14입니다.</p><p>이웃한 분자와 분모를 차례로 약분하면 5/14이므로 기약분수로 나타내면 <strong>5/14</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-24-similar\" data-pool-index=\"0\"><p>다음을 계산하세요.</p><p>(1−1/12)×(1−1/13)×(1−1/14)×…×(1−1/90)</p></div>",
          "answer": "11/90",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-24-similar\"><p>각 괄호를 분수로 나타내면 11/12×12/13×13/14×…×89/90입니다.</p><p>이웃한 분자와 분모를 차례로 약분하면 11/90이므로 기약분수로 나타내면 <strong>11/90</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-24-similar\" data-pool-index=\"1\"><p>다음을 계산하세요.</p><p>(1−1/13)×(1−1/14)×(1−1/15)×…×(1−1/100)</p></div>",
          "answer": "3/25",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-24-similar\"><p>각 괄호를 분수로 나타내면 12/13×13/14×14/15×…×99/100입니다.</p><p>이웃한 분자와 분모를 차례로 약분하면 12/100이므로 기약분수로 나타내면 <strong>3/25</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-24-similar\" data-pool-index=\"2\"><p>다음을 계산하세요.</p><p>(1−1/14)×(1−1/15)×(1−1/16)×…×(1−1/105)</p></div>",
          "answer": "13/105",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-24-similar\"><p>각 괄호를 분수로 나타내면 13/14×14/15×15/16×…×104/105입니다.</p><p>이웃한 분자와 분모를 차례로 약분하면 13/105이므로 기약분수로 나타내면 <strong>13/105</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-24-similar\" data-pool-index=\"3\"><p>다음을 계산하세요.</p><p>(1−1/15)×(1−1/16)×(1−1/17)×…×(1−1/120)</p></div>",
          "answer": "7/60",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-24-similar\"><p>각 괄호를 분수로 나타내면 14/15×15/16×16/17×…×119/120입니다.</p><p>이웃한 분자와 분모를 차례로 약분하면 14/120이므로 기약분수로 나타내면 <strong>7/60</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-24-similar\" data-pool-index=\"4\"><p>다음을 계산하세요.</p><p>(1−1/16)×(1−1/17)×(1−1/18)×…×(1−1/150)</p></div>",
          "answer": "1/10",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-24-similar\"><p>각 괄호를 분수로 나타내면 15/16×16/17×17/18×…×149/150입니다.</p><p>이웃한 분자와 분모를 차례로 약분하면 15/150이므로 기약분수로 나타내면 <strong>1/10</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-24-similar\" data-pool-index=\"5\"><p>다음을 계산하세요.</p><p>(1−1/17)×(1−1/18)×(1−1/19)×…×(1−1/136)</p></div>",
          "answer": "2/17",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-24-similar\"><p>각 괄호를 분수로 나타내면 16/17×17/18×18/19×…×135/136입니다.</p><p>이웃한 분자와 분모를 차례로 약분하면 16/136이므로 기약분수로 나타내면 <strong>2/17</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-24-similar\" data-pool-index=\"6\"><p>다음을 계산하세요.</p><p>(1−1/18)×(1−1/19)×(1−1/20)×…×(1−1/200)</p></div>",
          "answer": "17/200",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-24-similar\"><p>각 괄호를 분수로 나타내면 17/18×18/19×19/20×…×199/200입니다.</p><p>이웃한 분자와 분모를 차례로 약분하면 17/200이므로 기약분수로 나타내면 <strong>17/200</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-24-similar\" data-pool-index=\"7\"><p>다음을 계산하세요.</p><p>(1−1/19)×(1−1/20)×(1−1/21)×…×(1−1/190)</p></div>",
          "answer": "9/95",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-24-similar\"><p>각 괄호를 분수로 나타내면 18/19×19/20×20/21×…×189/190입니다.</p><p>이웃한 분자와 분모를 차례로 약분하면 18/190이므로 기약분수로 나타내면 <strong>9/95</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-24-similar\" data-pool-index=\"8\"><p>다음을 계산하세요.</p><p>(1−1/20)×(1−1/21)×(1−1/22)×…×(1−1/250)</p></div>",
          "answer": "19/250",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-24-similar\"><p>각 괄호를 분수로 나타내면 19/20×20/21×21/22×…×249/250입니다.</p><p>이웃한 분자와 분모를 차례로 약분하면 19/250이므로 기약분수로 나타내면 <strong>19/250</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u2-t2-2": {
      "easy": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-e2-example-3-linked-similar\" data-pool-index=\"0\"><p>2 2/3m 높이에서 공을 떨어뜨렸습니다. 공은 떨어진 높이의 1/2만큼 튀어 오릅니다. 두 번째로 튀어 올랐을 때까지 공이 움직인 거리는 모두 몇 m인가요?</p></div>",
          "answer": "6m",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-e2-example-3-linked-similar\"><p>처음 떨어진 거리는 8/3m입니다. 처음 튀어 오른 높이는 8/3×1/2=4/3m이고, 이 높이에서 다시 떨어진 거리도 4/3m입니다.</p><p>두 번째로 튀어 오른 높이는 4/3×1/2=2/3m입니다.</p><p>따라서 움직인 거리는 8/3+4/3+4/3+2/3=<strong>6m</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-e2-example-3-linked-similar\" data-pool-index=\"1\"><p>3 3/4m 높이에서 공을 떨어뜨렸습니다. 공은 떨어진 높이의 1/3만큼 튀어 오릅니다. 두 번째로 튀어 올랐을 때까지 공이 움직인 거리는 모두 몇 m인가요?</p></div>",
          "answer": "6 2/3m",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-e2-example-3-linked-similar\"><p>처음 떨어진 거리는 15/4m입니다. 처음 튀어 오른 높이는 15/4×1/3=5/4m이고, 이 높이에서 다시 떨어진 거리도 5/4m입니다.</p><p>두 번째로 튀어 오른 높이는 5/4×1/3=5/12m입니다.</p><p>따라서 움직인 거리는 15/4+5/4+5/4+5/12=<strong>6 2/3m</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-e2-example-3-linked-similar\" data-pool-index=\"2\"><p>3 1/3m 높이에서 공을 떨어뜨렸습니다. 공은 떨어진 높이의 1/2만큼 튀어 오릅니다. 두 번째로 튀어 올랐을 때까지 공이 움직인 거리는 모두 몇 m인가요?</p></div>",
          "answer": "7 1/2m",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-e2-example-3-linked-similar\"><p>처음 떨어진 거리는 10/3m입니다. 처음 튀어 오른 높이는 10/3×1/2=5/3m이고, 이 높이에서 다시 떨어진 거리도 5/3m입니다.</p><p>두 번째로 튀어 오른 높이는 5/3×1/2=5/6m입니다.</p><p>따라서 움직인 거리는 10/3+5/3+5/3+5/6=<strong>7 1/2m</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-e2-example-3-linked-similar\" data-pool-index=\"0\"><p>8 1/3m 높이에서 공을 떨어뜨렸습니다. 공은 떨어진 높이의 3/5만큼 튀어 오릅니다. 두 번째로 튀어 올랐을 때까지 공이 움직인 거리는 모두 몇 m인가요?</p></div>",
          "answer": "21 1/3m",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-e2-example-3-linked-similar\"><p>처음 떨어진 거리는 25/3m입니다. 처음 튀어 오른 높이는 25/3×3/5=5m이고, 이 높이에서 다시 떨어진 거리도 5m입니다.</p><p>두 번째로 튀어 오른 높이는 5×3/5=3m입니다.</p><p>따라서 움직인 거리는 25/3+5+5+3=<strong>21 1/3m</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-e2-example-3-linked-similar\" data-pool-index=\"1\"><p>5 2/5m 높이에서 공을 떨어뜨렸습니다. 공은 떨어진 높이의 2/3만큼 튀어 오릅니다. 두 번째로 튀어 올랐을 때까지 공이 움직인 거리는 모두 몇 m인가요?</p></div>",
          "answer": "15m",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-e2-example-3-linked-similar\"><p>처음 떨어진 거리는 27/5m입니다. 처음 튀어 오른 높이는 27/5×2/3=18/5m이고, 이 높이에서 다시 떨어진 거리도 18/5m입니다.</p><p>두 번째로 튀어 오른 높이는 18/5×2/3=12/5m입니다.</p><p>따라서 움직인 거리는 27/5+18/5+18/5+12/5=<strong>15m</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-e2-example-3-linked-similar\" data-pool-index=\"2\"><p>4 4/7m 높이에서 공을 떨어뜨렸습니다. 공은 떨어진 높이의 3/4만큼 튀어 오릅니다. 두 번째로 튀어 올랐을 때까지 공이 움직인 거리는 모두 몇 m인가요?</p></div>",
          "answer": "14m",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-e2-example-3-linked-similar\"><p>처음 떨어진 거리는 32/7m입니다. 처음 튀어 오른 높이는 32/7×3/4=24/7m이고, 이 높이에서 다시 떨어진 거리도 24/7m입니다.</p><p>두 번째로 튀어 오른 높이는 24/7×3/4=18/7m입니다.</p><p>따라서 움직인 거리는 32/7+24/7+24/7+18/7=<strong>14m</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u2-t2-3": {
      "easy": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-37-linked-similar\" data-pool-index=\"0\"><p>페인트가 9 3/5L 있습니다. 페인트의 1/4로 천장을 칠하고, 나머지의 1/3로 벽을 칠했습니다. 남은 페인트는 몇 L인가요?</p></div>",
          "answer": "4 4/5L",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-37-linked-similar\"><p>천장을 칠한 뒤 처음 양의 1−1/4=3/4가 남으므로 48/5×3/4=36/5L가 남습니다.</p><p>벽을 칠한 뒤에는 그 양의 1−1/3=2/3가 남으므로 36/5×2/3=24/5=<strong>4 4/5L</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-37-linked-similar\" data-pool-index=\"1\"><p>페인트가 7 1/2L 있습니다. 페인트의 1/5로 천장을 칠하고, 나머지의 1/3로 벽을 칠했습니다. 남은 페인트는 몇 L인가요?</p></div>",
          "answer": "4L",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-37-linked-similar\"><p>천장을 칠한 뒤 처음 양의 1−1/5=4/5가 남으므로 15/2×4/5=6L가 남습니다.</p><p>벽을 칠한 뒤에는 그 양의 1−1/3=2/3가 남으므로 6×2/3=4=<strong>4L</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-37-linked-similar\" data-pool-index=\"2\"><p>페인트가 5 5/6L 있습니다. 페인트의 1/7로 천장을 칠하고, 나머지의 3/5으로 벽을 칠했습니다. 남은 페인트는 몇 L인가요?</p></div>",
          "answer": "2L",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-37-linked-similar\"><p>천장을 칠한 뒤 처음 양의 1−1/7=6/7가 남으므로 35/6×6/7=5L가 남습니다.</p><p>벽을 칠한 뒤에는 그 양의 1−3/5=2/5가 남으므로 5×2/5=2=<strong>2L</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-37-linked-similar\" data-pool-index=\"0\"><p>페인트가 33 3/4L 있습니다. 페인트의 2/9로 천장을 칠하고, 나머지의 5/7로 벽을 칠했습니다. 남은 페인트는 몇 L인가요?</p></div>",
          "answer": "7 1/2L",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-37-linked-similar\"><p>천장을 칠한 뒤 처음 양의 1−2/9=7/9가 남으므로 135/4×7/9=105/4L가 남습니다.</p><p>벽을 칠한 뒤에는 그 양의 1−5/7=2/7가 남으므로 105/4×2/7=15/2=<strong>7 1/2L</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-37-linked-similar\" data-pool-index=\"1\"><p>페인트가 26 2/5L 있습니다. 페인트의 3/11으로 천장을 칠하고, 나머지의 5/12로 벽을 칠했습니다. 남은 페인트는 몇 L인가요?</p></div>",
          "answer": "11 1/5L",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-37-linked-similar\"><p>천장을 칠한 뒤 처음 양의 1−3/11=8/11가 남으므로 132/5×8/11=96/5L가 남습니다.</p><p>벽을 칠한 뒤에는 그 양의 1−5/12=7/12가 남으므로 96/5×7/12=56/5=<strong>11 1/5L</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-37-linked-similar\" data-pool-index=\"2\"><p>페인트가 45 5/6L 있습니다. 페인트의 4/25로 천장을 칠하고, 나머지의 3/14으로 벽을 칠했습니다. 남은 페인트는 몇 L인가요?</p></div>",
          "answer": "30 1/4L",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-37-linked-similar\"><p>천장을 칠한 뒤 처음 양의 1−4/25=21/25가 남으므로 275/6×21/25=77/2L가 남습니다.</p><p>벽을 칠한 뒤에는 그 양의 1−3/14=11/14가 남으므로 77/2×11/14=121/4=<strong>30 1/4L</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u2-t3": {
      "easy": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-54-similar\" data-pool-index=\"0\"><p>구슬의 1/2을 형에게 주고, 남은 구슬의 1/3을 동생에게 주었습니다. 다시 남은 구슬의 1/2을 나누어 가졌더니 10개가 남았습니다. 처음 구슬은 몇 개였나요?</p></div>",
          "answer": "60개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-54-similar\"><p>차례로 남은 비율은 1/2, 2/3, 1/2이므로 마지막에 남은 구슬은 처음의 1/2×2/3×1/2=1/6입니다.</p><p>처음의 1/6이 10개이므로 처음 구슬은 10÷1/6=<strong>60개</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-54-similar\" data-pool-index=\"1\"><p>구슬의 1/3을 형에게 주고, 남은 구슬의 1/4을 동생에게 주었습니다. 다시 남은 구슬의 1/3을 나누어 가졌더니 12개가 남았습니다. 처음 구슬은 몇 개였나요?</p></div>",
          "answer": "36개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-54-similar\"><p>차례로 남은 비율은 2/3, 3/4, 2/3이므로 마지막에 남은 구슬은 처음의 2/3×3/4×2/3=1/3입니다.</p><p>처음의 1/3이 12개이므로 처음 구슬은 12÷1/3=<strong>36개</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-54-similar\" data-pool-index=\"2\"><p>구슬의 1/4을 형에게 주고, 남은 구슬의 1/3을 동생에게 주었습니다. 다시 남은 구슬의 1/2을 나누어 가졌더니 14개가 남았습니다. 처음 구슬은 몇 개였나요?</p></div>",
          "answer": "56개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-54-similar\"><p>차례로 남은 비율은 3/4, 2/3, 1/2이므로 마지막에 남은 구슬은 처음의 3/4×2/3×1/2=1/4입니다.</p><p>처음의 1/4이 14개이므로 처음 구슬은 14÷1/4=<strong>56개</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-54-similar\" data-pool-index=\"3\"><p>구슬의 1/5을 형에게 주고, 남은 구슬의 1/4을 동생에게 주었습니다. 다시 남은 구슬의 1/3을 나누어 가졌더니 18개가 남았습니다. 처음 구슬은 몇 개였나요?</p></div>",
          "answer": "45개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-54-similar\"><p>차례로 남은 비율은 4/5, 3/4, 2/3이므로 마지막에 남은 구슬은 처음의 4/5×3/4×2/3=2/5입니다.</p><p>처음의 2/5이 18개이므로 처음 구슬은 18÷2/5=<strong>45개</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-54-similar\" data-pool-index=\"0\"><p>구슬의 3/8을 형에게 주고, 남은 구슬의 2/5를 동생에게 주었습니다. 다시 남은 구슬의 3/7을 나누어 가졌더니 36개가 남았습니다. 처음 구슬은 몇 개였나요?</p></div>",
          "answer": "168개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-54-similar\"><p>차례로 남은 비율은 5/8, 3/5, 4/7이므로 마지막에 남은 구슬은 처음의 5/8×3/5×4/7=3/14입니다.</p><p>처음의 3/14이 36개이므로 처음 구슬은 36÷3/14=<strong>168개</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-54-similar\" data-pool-index=\"1\"><p>구슬의 5/12를 형에게 주고, 남은 구슬의 3/7을 동생에게 주었습니다. 다시 남은 구슬의 2/5를 나누어 가졌더니 12개가 남았습니다. 처음 구슬은 몇 개였나요?</p></div>",
          "answer": "60개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-54-similar\"><p>차례로 남은 비율은 7/12, 4/7, 3/5이므로 마지막에 남은 구슬은 처음의 7/12×4/7×3/5=1/5입니다.</p><p>처음의 1/5이 12개이므로 처음 구슬은 12÷1/5=<strong>60개</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-54-similar\" data-pool-index=\"2\"><p>구슬의 4/9를 형에게 주고, 남은 구슬의 3/8을 동생에게 주었습니다. 다시 남은 구슬의 2/7를 나누어 가졌더니 125개가 남았습니다. 처음 구슬은 몇 개였나요?</p></div>",
          "answer": "504개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-54-similar\"><p>차례로 남은 비율은 5/9, 5/8, 5/7이므로 마지막에 남은 구슬은 처음의 5/9×5/8×5/7=125/504입니다.</p><p>처음의 125/504이 125개이므로 처음 구슬은 125÷125/504=<strong>504개</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-54-similar\" data-pool-index=\"3\"><p>구슬의 5/14를 형에게 주고, 남은 구슬의 4/9를 동생에게 주었습니다. 다시 남은 구슬의 3/5을 나누어 가졌더니 12개가 남았습니다. 처음 구슬은 몇 개였나요?</p></div>",
          "answer": "84개",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-54-similar\"><p>차례로 남은 비율은 9/14, 5/9, 2/5이므로 마지막에 남은 구슬은 처음의 9/14×5/9×2/5=1/7입니다.</p><p>처음의 1/7이 12개이므로 처음 구슬은 12÷1/7=<strong>84개</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u2-t3-2": {
      "easy": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-19-similar\" data-pool-index=\"0\"><p>총 30km를 버스와 기차로 나누어 이동했습니다. 버스로 이동한 거리는 기차로 이동한 거리의 1/5입니다. 버스보다 기차로 몇 km 더 이동했나요?</p></div>",
          "answer": "20km",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-19-similar\"><p>버스와 기차 거리의 비는 1:5이므로 전체는 6부분입니다. 한 부분은 30÷6=5km입니다.</p><p>두 거리의 차는 4부분이므로 5×4=<strong>20km</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-19-similar\" data-pool-index=\"1\"><p>총 20km를 버스와 기차로 나누어 이동했습니다. 버스로 이동한 거리는 기차로 이동한 거리의 1/4입니다. 버스보다 기차로 몇 km 더 이동했나요?</p></div>",
          "answer": "12km",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-19-similar\"><p>버스와 기차 거리의 비는 1:4이므로 전체는 5부분입니다. 한 부분은 20÷5=4km입니다.</p><p>두 거리의 차는 3부분이므로 4×3=<strong>12km</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-19-similar\" data-pool-index=\"2\"><p>총 27km를 버스와 기차로 나누어 이동했습니다. 버스로 이동한 거리는 기차로 이동한 거리의 1/2입니다. 버스보다 기차로 몇 km 더 이동했나요?</p></div>",
          "answer": "9km",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-19-similar\"><p>버스와 기차 거리의 비는 1:2이므로 전체는 3부분입니다. 한 부분은 27÷3=9km입니다.</p><p>두 거리의 차는 1부분이므로 9×1=<strong>9km</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-19-similar\" data-pool-index=\"3\"><p>총 28km를 버스와 기차로 나누어 이동했습니다. 버스로 이동한 거리는 기차로 이동한 거리의 1/3입니다. 버스보다 기차로 몇 km 더 이동했나요?</p></div>",
          "answer": "14km",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-19-similar\"><p>버스와 기차 거리의 비는 1:3이므로 전체는 4부분입니다. 한 부분은 28÷4=7km입니다.</p><p>두 거리의 차는 2부분이므로 7×2=<strong>14km</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-19-similar\" data-pool-index=\"0\"><p>총 23km를 버스와 기차로 나누어 이동했습니다. 버스로 이동한 거리는 기차로 이동한 거리의 2/5입니다. 버스보다 기차로 몇 km 더 이동했나요?</p></div>",
          "answer": "9 6/7km",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-19-similar\"><p>버스와 기차 거리의 비는 2:5이므로 전체는 7부분입니다. 한 부분은 23÷7=3 2/7km입니다.</p><p>두 거리의 차는 3부분이므로 3 2/7×3=<strong>9 6/7km</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-19-similar\" data-pool-index=\"1\"><p>총 31km를 버스와 기차로 나누어 이동했습니다. 버스로 이동한 거리는 기차로 이동한 거리의 3/4입니다. 버스보다 기차로 몇 km 더 이동했나요?</p></div>",
          "answer": "4 3/7km",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-19-similar\"><p>버스와 기차 거리의 비는 3:4이므로 전체는 7부분입니다. 한 부분은 31÷7=4 3/7km입니다.</p><p>두 거리의 차는 1부분이므로 4 3/7×1=<strong>4 3/7km</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-19-similar\" data-pool-index=\"2\"><p>총 29km를 버스와 기차로 나누어 이동했습니다. 버스로 이동한 거리는 기차로 이동한 거리의 3/5입니다. 버스보다 기차로 몇 km 더 이동했나요?</p></div>",
          "answer": "7 1/4km",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-19-similar\"><p>버스와 기차 거리의 비는 3:5이므로 전체는 8부분입니다. 한 부분은 29÷8=3 5/8km입니다.</p><p>두 거리의 차는 2부분이므로 3 5/8×2=<strong>7 1/4km</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-19-similar\" data-pool-index=\"3\"><p>총 26km를 버스와 기차로 나누어 이동했습니다. 버스로 이동한 거리는 기차로 이동한 거리의 5/8입니다. 버스보다 기차로 몇 km 더 이동했나요?</p></div>",
          "answer": "6km",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-19-similar\"><p>버스와 기차 거리의 비는 5:8이므로 전체는 13부분입니다. 한 부분은 26÷13=2km입니다.</p><p>두 거리의 차는 3부분이므로 2×3=<strong>6km</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u2-t3-3": {
      "easy": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-45-similar\" data-pool-index=\"0\"><p>어느 학교의 남학생 수는 전체의 4/5이고 여학생 수보다 30명 더 많습니다. 이 학교의 여학생 수를 구하여라.</p></div>",
          "answer": "10명",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-45-similar\"><p>여학생은 전체의 1−4/5=1/5입니다. 남학생과 여학생의 차는 전체의 4/5−1/5=3/5입니다.</p><p>전체에서 이 차에 해당하는 3/5가 30명이므로 전체 학생은 30÷(3/5)=50명입니다. 여학생은 50×1/5=<strong>10명</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-45-similar\" data-pool-index=\"1\"><p>어느 학교의 남학생 수는 전체의 4/7이고 여학생 수보다 6명 더 많습니다. 이 학교의 여학생 수를 구하여라.</p></div>",
          "answer": "18명",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-45-similar\"><p>여학생은 전체의 1−4/7=3/7입니다. 남학생과 여학생의 차는 전체의 4/7−3/7=1/7입니다.</p><p>전체에서 이 차에 해당하는 1/7가 6명이므로 전체 학생은 6÷(1/7)=42명입니다. 여학생은 42×3/7=<strong>18명</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-45-similar\" data-pool-index=\"2\"><p>어느 학교의 남학생 수는 전체의 5/8이고 여학생 수보다 18명 더 많습니다. 이 학교의 여학생 수를 구하여라.</p></div>",
          "answer": "27명",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-45-similar\"><p>여학생은 전체의 1−5/8=3/8입니다. 남학생과 여학생의 차는 전체의 5/8−3/8=2/8입니다.</p><p>전체에서 이 차에 해당하는 2/8가 18명이므로 전체 학생은 18÷(2/8)=72명입니다. 여학생은 72×3/8=<strong>27명</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-45-similar\" data-pool-index=\"3\"><p>어느 학교의 남학생 수는 전체의 5/7이고 여학생 수보다 12명 더 많습니다. 이 학교의 여학생 수를 구하여라.</p></div>",
          "answer": "8명",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-45-similar\"><p>여학생은 전체의 1−5/7=2/7입니다. 남학생과 여학생의 차는 전체의 5/7−2/7=3/7입니다.</p><p>전체에서 이 차에 해당하는 3/7가 12명이므로 전체 학생은 12÷(3/7)=28명입니다. 여학생은 28×2/7=<strong>8명</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-45-similar\" data-pool-index=\"4\"><p>어느 학교의 남학생 수는 전체의 3/4이고 여학생 수보다 30명 더 많습니다. 이 학교의 여학생 수를 구하여라.</p></div>",
          "answer": "15명",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-45-similar\"><p>여학생은 전체의 1−3/4=1/4입니다. 남학생과 여학생의 차는 전체의 3/4−1/4=2/4입니다.</p><p>전체에서 이 차에 해당하는 2/4가 30명이므로 전체 학생은 30÷(2/4)=60명입니다. 여학생은 60×1/4=<strong>15명</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-45-similar\" data-pool-index=\"5\"><p>어느 학교의 남학생 수는 전체의 3/5이고 여학생 수보다 18명 더 많습니다. 이 학교의 여학생 수를 구하여라.</p></div>",
          "answer": "36명",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-45-similar\"><p>여학생은 전체의 1−3/5=2/5입니다. 남학생과 여학생의 차는 전체의 3/5−2/5=1/5입니다.</p><p>전체에서 이 차에 해당하는 1/5가 18명이므로 전체 학생은 18÷(1/5)=90명입니다. 여학생은 90×2/5=<strong>36명</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-45-similar\" data-pool-index=\"6\"><p>어느 학교의 남학생 수는 전체의 2/3이고 여학생 수보다 6명 더 많습니다. 이 학교의 여학생 수를 구하여라.</p></div>",
          "answer": "6명",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-45-similar\"><p>여학생은 전체의 1−2/3=1/3입니다. 남학생과 여학생의 차는 전체의 2/3−1/3=1/3입니다.</p><p>전체에서 이 차에 해당하는 1/3가 6명이므로 전체 학생은 6÷(1/3)=18명입니다. 여학생은 18×1/3=<strong>6명</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-45-similar\" data-pool-index=\"7\"><p>어느 학교의 남학생 수는 전체의 5/9이고 여학생 수보다 8명 더 많습니다. 이 학교의 여학생 수를 구하여라.</p></div>",
          "answer": "32명",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-45-similar\"><p>여학생은 전체의 1−5/9=4/9입니다. 남학생과 여학생의 차는 전체의 5/9−4/9=1/9입니다.</p><p>전체에서 이 차에 해당하는 1/9가 8명이므로 전체 학생은 8÷(1/9)=72명입니다. 여학생은 72×4/9=<strong>32명</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-45-similar\" data-pool-index=\"8\"><p>어느 학교의 남학생 수는 전체의 7/9이고 여학생 수보다 30명 더 많습니다. 이 학교의 여학생 수를 구하여라.</p></div>",
          "answer": "12명",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-45-similar\"><p>여학생은 전체의 1−7/9=2/9입니다. 남학생과 여학생의 차는 전체의 7/9−2/9=5/9입니다.</p><p>전체에서 이 차에 해당하는 5/9가 30명이므로 전체 학생은 30÷(5/9)=54명입니다. 여학생은 54×2/9=<strong>12명</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-45-similar\" data-pool-index=\"0\"><p>어느 학교의 남학생 수는 전체의 9/13이고 여학생 수보다 80명 더 많습니다. 이 학교의 여학생 수를 구하여라.</p></div>",
          "answer": "64명",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-45-similar\"><p>여학생은 전체의 1−9/13=4/13입니다. 남학생과 여학생의 차는 전체의 9/13−4/13=5/13입니다.</p><p>전체에서 이 차에 해당하는 5/13가 80명이므로 전체 학생은 80÷(5/13)=208명입니다. 여학생은 208×4/13=<strong>64명</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-45-similar\" data-pool-index=\"1\"><p>어느 학교의 남학생 수는 전체의 11/18이고 여학생 수보다 84명 더 많습니다. 이 학교의 여학생 수를 구하여라.</p></div>",
          "answer": "147명",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-45-similar\"><p>여학생은 전체의 1−11/18=7/18입니다. 남학생과 여학생의 차는 전체의 11/18−7/18=4/18입니다.</p><p>전체에서 이 차에 해당하는 4/18가 84명이므로 전체 학생은 84÷(4/18)=378명입니다. 여학생은 378×7/18=<strong>147명</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-45-similar\" data-pool-index=\"2\"><p>어느 학교의 남학생 수는 전체의 11/15이고 여학생 수보다 98명 더 많습니다. 이 학교의 여학생 수를 구하여라.</p></div>",
          "answer": "56명",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-45-similar\"><p>여학생은 전체의 1−11/15=4/15입니다. 남학생과 여학생의 차는 전체의 11/15−4/15=7/15입니다.</p><p>전체에서 이 차에 해당하는 7/15가 98명이므로 전체 학생은 98÷(7/15)=210명입니다. 여학생은 210×4/15=<strong>56명</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-45-similar\" data-pool-index=\"3\"><p>어느 학교의 남학생 수는 전체의 8/13이고 여학생 수보다 84명 더 많습니다. 이 학교의 여학생 수를 구하여라.</p></div>",
          "answer": "140명",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-45-similar\"><p>여학생은 전체의 1−8/13=5/13입니다. 남학생과 여학생의 차는 전체의 8/13−5/13=3/13입니다.</p><p>전체에서 이 차에 해당하는 3/13가 84명이므로 전체 학생은 84÷(3/13)=364명입니다. 여학생은 364×5/13=<strong>140명</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-45-similar\" data-pool-index=\"4\"><p>어느 학교의 남학생 수는 전체의 7/13이고 여학생 수보다 20명 더 많습니다. 이 학교의 여학생 수를 구하여라.</p></div>",
          "answer": "120명",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-45-similar\"><p>여학생은 전체의 1−7/13=6/13입니다. 남학생과 여학생의 차는 전체의 7/13−6/13=1/13입니다.</p><p>전체에서 이 차에 해당하는 1/13가 20명이므로 전체 학생은 20÷(1/13)=260명입니다. 여학생은 260×6/13=<strong>120명</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-45-similar\" data-pool-index=\"5\"><p>어느 학교의 남학생 수는 전체의 12/17이고 여학생 수보다 70명 더 많습니다. 이 학교의 여학생 수를 구하여라.</p></div>",
          "answer": "50명",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-45-similar\"><p>여학생은 전체의 1−12/17=5/17입니다. 남학생과 여학생의 차는 전체의 12/17−5/17=7/17입니다.</p><p>전체에서 이 차에 해당하는 7/17가 70명이므로 전체 학생은 70÷(7/17)=170명입니다. 여학생은 170×5/17=<strong>50명</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-45-similar\" data-pool-index=\"6\"><p>어느 학교의 남학생 수는 전체의 11/20이고 여학생 수보다 24명 더 많습니다. 이 학교의 여학생 수를 구하여라.</p></div>",
          "answer": "108명",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-45-similar\"><p>여학생은 전체의 1−11/20=9/20입니다. 남학생과 여학생의 차는 전체의 11/20−9/20=2/20입니다.</p><p>전체에서 이 차에 해당하는 2/20가 24명이므로 전체 학생은 24÷(2/20)=240명입니다. 여학생은 240×9/20=<strong>108명</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-45-similar\" data-pool-index=\"7\"><p>어느 학교의 남학생 수는 전체의 10/17이고 여학생 수보다 45명 더 많습니다. 이 학교의 여학생 수를 구하여라.</p></div>",
          "answer": "105명",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-45-similar\"><p>여학생은 전체의 1−10/17=7/17입니다. 남학생과 여학생의 차는 전체의 10/17−7/17=3/17입니다.</p><p>전체에서 이 차에 해당하는 3/17가 45명이므로 전체 학생은 45÷(3/17)=255명입니다. 여학생은 255×7/17=<strong>105명</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-45-similar\" data-pool-index=\"8\"><p>어느 학교의 남학생 수는 전체의 9/17이고 여학생 수보다 21명 더 많습니다. 이 학교의 여학생 수를 구하여라.</p></div>",
          "answer": "168명",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-45-similar\"><p>여학생은 전체의 1−9/17=8/17입니다. 남학생과 여학생의 차는 전체의 9/17−8/17=1/17입니다.</p><p>전체에서 이 차에 해당하는 1/17가 21명이므로 전체 학생은 21÷(1/17)=357명입니다. 여학생은 357×8/17=<strong>168명</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u2-t4": {
      "easy": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-63-similar\" data-pool-index=\"0\"><p>10/3, 25/6의 어느 것에 곱하여도 자연수가 되는 분수 중에서 가장 작은 수를 구하여라.</p></div>",
          "answer": "6/5",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-63-similar\"><p>10/3에 곱하여 자연수가 되려면 곱하는 분수의 분자는 3의 배수이고 분모는 10의 약수여야 합니다. 25/6에 대해서는 분자가 6의 배수, 분모가 25의 약수여야 합니다.</p><p>가장 작은 분수는 분자를 3와 6의 최소공배수 6, 분모를 10와 25의 최대공약수 5로 한 것이므로 <strong>6/5</strong>입니다. 두 곱은 각각 4, 5로 모두 자연수입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-63-similar\" data-pool-index=\"1\"><p>9/4, 15/7의 어느 것에 곱하여도 자연수가 되는 분수 중에서 가장 작은 수를 구하여라.</p></div>",
          "answer": "28/3",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-63-similar\"><p>9/4에 곱하여 자연수가 되려면 곱하는 분수의 분자는 4의 배수이고 분모는 9의 약수여야 합니다. 15/7에 대해서는 분자가 7의 배수, 분모가 15의 약수여야 합니다.</p><p>가장 작은 분수는 분자를 4와 7의 최소공배수 28, 분모를 9와 15의 최대공약수 3로 한 것이므로 <strong>28/3</strong>입니다. 두 곱은 각각 21, 20로 모두 자연수입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-63-similar\" data-pool-index=\"2\"><p>21/5, 9/8의 어느 것에 곱하여도 자연수가 되는 분수 중에서 가장 작은 수를 구하여라.</p></div>",
          "answer": "40/3",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-63-similar\"><p>21/5에 곱하여 자연수가 되려면 곱하는 분수의 분자는 5의 배수이고 분모는 21의 약수여야 합니다. 9/8에 대해서는 분자가 8의 배수, 분모가 9의 약수여야 합니다.</p><p>가장 작은 분수는 분자를 5와 8의 최소공배수 40, 분모를 21와 9의 최대공약수 3로 한 것이므로 <strong>40/3</strong>입니다. 두 곱은 각각 56, 15로 모두 자연수입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-63-similar\" data-pool-index=\"3\"><p>22/3, 6/5의 어느 것에 곱하여도 자연수가 되는 분수 중에서 가장 작은 수를 구하여라.</p></div>",
          "answer": "15/2",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-63-similar\"><p>22/3에 곱하여 자연수가 되려면 곱하는 분수의 분자는 3의 배수이고 분모는 22의 약수여야 합니다. 6/5에 대해서는 분자가 5의 배수, 분모가 6의 약수여야 합니다.</p><p>가장 작은 분수는 분자를 3와 5의 최소공배수 15, 분모를 22와 6의 최대공약수 2로 한 것이므로 <strong>15/2</strong>입니다. 두 곱은 각각 55, 9로 모두 자연수입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-63-similar\" data-pool-index=\"4\"><p>27/2, 21/5의 어느 것에 곱하여도 자연수가 되는 분수 중에서 가장 작은 수를 구하여라.</p></div>",
          "answer": "10/3",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-63-similar\"><p>27/2에 곱하여 자연수가 되려면 곱하는 분수의 분자는 2의 배수이고 분모는 27의 약수여야 합니다. 21/5에 대해서는 분자가 5의 배수, 분모가 21의 약수여야 합니다.</p><p>가장 작은 분수는 분자를 2와 5의 최소공배수 10, 분모를 27와 21의 최대공약수 3로 한 것이므로 <strong>10/3</strong>입니다. 두 곱은 각각 45, 14로 모두 자연수입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-63-similar\" data-pool-index=\"5\"><p>4/3, 16/7의 어느 것에 곱하여도 자연수가 되는 분수 중에서 가장 작은 수를 구하여라.</p></div>",
          "answer": "21/4",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-63-similar\"><p>4/3에 곱하여 자연수가 되려면 곱하는 분수의 분자는 3의 배수이고 분모는 4의 약수여야 합니다. 16/7에 대해서는 분자가 7의 배수, 분모가 16의 약수여야 합니다.</p><p>가장 작은 분수는 분자를 3와 7의 최소공배수 21, 분모를 4와 16의 최대공약수 4로 한 것이므로 <strong>21/4</strong>입니다. 두 곱은 각각 7, 12로 모두 자연수입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-63-similar\" data-pool-index=\"6\"><p>8/5, 12/7의 어느 것에 곱하여도 자연수가 되는 분수 중에서 가장 작은 수를 구하여라.</p></div>",
          "answer": "35/4",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-63-similar\"><p>8/5에 곱하여 자연수가 되려면 곱하는 분수의 분자는 5의 배수이고 분모는 8의 약수여야 합니다. 12/7에 대해서는 분자가 7의 배수, 분모가 12의 약수여야 합니다.</p><p>가장 작은 분수는 분자를 5와 7의 최소공배수 35, 분모를 8와 12의 최대공약수 4로 한 것이므로 <strong>35/4</strong>입니다. 두 곱은 각각 14, 15로 모두 자연수입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-63-similar\" data-pool-index=\"7\"><p>26/5, 22/7의 어느 것에 곱하여도 자연수가 되는 분수 중에서 가장 작은 수를 구하여라.</p></div>",
          "answer": "35/2",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-63-similar\"><p>26/5에 곱하여 자연수가 되려면 곱하는 분수의 분자는 5의 배수이고 분모는 26의 약수여야 합니다. 22/7에 대해서는 분자가 7의 배수, 분모가 22의 약수여야 합니다.</p><p>가장 작은 분수는 분자를 5와 7의 최소공배수 35, 분모를 26와 22의 최대공약수 2로 한 것이므로 <strong>35/2</strong>입니다. 두 곱은 각각 91, 55로 모두 자연수입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-63-similar\" data-pool-index=\"8\"><p>20/3, 28/9의 어느 것에 곱하여도 자연수가 되는 분수 중에서 가장 작은 수를 구하여라.</p></div>",
          "answer": "9/4",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-63-similar\"><p>20/3에 곱하여 자연수가 되려면 곱하는 분수의 분자는 3의 배수이고 분모는 20의 약수여야 합니다. 28/9에 대해서는 분자가 9의 배수, 분모가 28의 약수여야 합니다.</p><p>가장 작은 분수는 분자를 3와 9의 최소공배수 9, 분모를 20와 28의 최대공약수 4로 한 것이므로 <strong>9/4</strong>입니다. 두 곱은 각각 15, 7로 모두 자연수입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-63-similar\" data-pool-index=\"0\"><p>80/11, 35/12의 어느 것에 곱하여도 자연수가 되는 분수 중에서 가장 작은 수를 구하여라.</p></div>",
          "answer": "132/5",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-63-similar\"><p>80/11에 곱하여 자연수가 되려면 곱하는 분수의 분자는 11의 배수이고 분모는 80의 약수여야 합니다. 35/12에 대해서는 분자가 12의 배수, 분모가 35의 약수여야 합니다.</p><p>가장 작은 분수는 분자를 11와 12의 최소공배수 132, 분모를 80와 35의 최대공약수 5로 한 것이므로 <strong>132/5</strong>입니다. 두 곱은 각각 192, 77로 모두 자연수입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-63-similar\" data-pool-index=\"1\"><p>42/11, 46/21의 어느 것에 곱하여도 자연수가 되는 분수 중에서 가장 작은 수를 구하여라.</p></div>",
          "answer": "231/2",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-63-similar\"><p>42/11에 곱하여 자연수가 되려면 곱하는 분수의 분자는 11의 배수이고 분모는 42의 약수여야 합니다. 46/21에 대해서는 분자가 21의 배수, 분모가 46의 약수여야 합니다.</p><p>가장 작은 분수는 분자를 11와 21의 최소공배수 231, 분모를 42와 46의 최대공약수 2로 한 것이므로 <strong>231/2</strong>입니다. 두 곱은 각각 441, 253로 모두 자연수입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-63-similar\" data-pool-index=\"2\"><p>42/11, 32/13의 어느 것에 곱하여도 자연수가 되는 분수 중에서 가장 작은 수를 구하여라.</p></div>",
          "answer": "143/2",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-63-similar\"><p>42/11에 곱하여 자연수가 되려면 곱하는 분수의 분자는 11의 배수이고 분모는 42의 약수여야 합니다. 32/13에 대해서는 분자가 13의 배수, 분모가 32의 약수여야 합니다.</p><p>가장 작은 분수는 분자를 11와 13의 최소공배수 143, 분모를 42와 32의 최대공약수 2로 한 것이므로 <strong>143/2</strong>입니다. 두 곱은 각각 273, 176로 모두 자연수입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-63-similar\" data-pool-index=\"3\"><p>51/10, 96/17의 어느 것에 곱하여도 자연수가 되는 분수 중에서 가장 작은 수를 구하여라.</p></div>",
          "answer": "170/3",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-63-similar\"><p>51/10에 곱하여 자연수가 되려면 곱하는 분수의 분자는 10의 배수이고 분모는 51의 약수여야 합니다. 96/17에 대해서는 분자가 17의 배수, 분모가 96의 약수여야 합니다.</p><p>가장 작은 분수는 분자를 10와 17의 최소공배수 170, 분모를 51와 96의 최대공약수 3로 한 것이므로 <strong>170/3</strong>입니다. 두 곱은 각각 289, 320로 모두 자연수입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-63-similar\" data-pool-index=\"4\"><p>54/13, 94/17의 어느 것에 곱하여도 자연수가 되는 분수 중에서 가장 작은 수를 구하여라.</p></div>",
          "answer": "221/2",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-63-similar\"><p>54/13에 곱하여 자연수가 되려면 곱하는 분수의 분자는 13의 배수이고 분모는 54의 약수여야 합니다. 94/17에 대해서는 분자가 17의 배수, 분모가 94의 약수여야 합니다.</p><p>가장 작은 분수는 분자를 13와 17의 최소공배수 221, 분모를 54와 94의 최대공약수 2로 한 것이므로 <strong>221/2</strong>입니다. 두 곱은 각각 459, 611로 모두 자연수입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-63-similar\" data-pool-index=\"5\"><p>51/11, 75/16의 어느 것에 곱하여도 자연수가 되는 분수 중에서 가장 작은 수를 구하여라.</p></div>",
          "answer": "176/3",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-63-similar\"><p>51/11에 곱하여 자연수가 되려면 곱하는 분수의 분자는 11의 배수이고 분모는 51의 약수여야 합니다. 75/16에 대해서는 분자가 16의 배수, 분모가 75의 약수여야 합니다.</p><p>가장 작은 분수는 분자를 11와 16의 최소공배수 176, 분모를 51와 75의 최대공약수 3로 한 것이므로 <strong>176/3</strong>입니다. 두 곱은 각각 272, 275로 모두 자연수입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-63-similar\" data-pool-index=\"6\"><p>90/11, 65/14의 어느 것에 곱하여도 자연수가 되는 분수 중에서 가장 작은 수를 구하여라.</p></div>",
          "answer": "154/5",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-63-similar\"><p>90/11에 곱하여 자연수가 되려면 곱하는 분수의 분자는 11의 배수이고 분모는 90의 약수여야 합니다. 65/14에 대해서는 분자가 14의 배수, 분모가 65의 약수여야 합니다.</p><p>가장 작은 분수는 분자를 11와 14의 최소공배수 154, 분모를 90와 65의 최대공약수 5로 한 것이므로 <strong>154/5</strong>입니다. 두 곱은 각각 252, 143로 모두 자연수입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-63-similar\" data-pool-index=\"7\"><p>80/11, 75/22의 어느 것에 곱하여도 자연수가 되는 분수 중에서 가장 작은 수를 구하여라.</p></div>",
          "answer": "22/5",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-63-similar\"><p>80/11에 곱하여 자연수가 되려면 곱하는 분수의 분자는 11의 배수이고 분모는 80의 약수여야 합니다. 75/22에 대해서는 분자가 22의 배수, 분모가 75의 약수여야 합니다.</p><p>가장 작은 분수는 분자를 11와 22의 최소공배수 22, 분모를 80와 75의 최대공약수 5로 한 것이므로 <strong>22/5</strong>입니다. 두 곱은 각각 32, 15로 모두 자연수입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-63-similar\" data-pool-index=\"8\"><p>44/13, 33/17의 어느 것에 곱하여도 자연수가 되는 분수 중에서 가장 작은 수를 구하여라.</p></div>",
          "answer": "221/11",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-63-similar\"><p>44/13에 곱하여 자연수가 되려면 곱하는 분수의 분자는 13의 배수이고 분모는 44의 약수여야 합니다. 33/17에 대해서는 분자가 17의 배수, 분모가 33의 약수여야 합니다.</p><p>가장 작은 분수는 분자를 13와 17의 최소공배수 221, 분모를 44와 33의 최대공약수 11로 한 것이므로 <strong>221/11</strong>입니다. 두 곱은 각각 68, 39로 모두 자연수입니다.</p></div>"
        }
      ]
    },
    "5-2-u2-t4-2": {
      "easy": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-71-similar\" data-pool-index=\"0\"><p>㉠과 ㉡은 각각 1부터 6까지의 자연수입니다. <span class=\"math-fraction\"><span>㉠</span><span>2</span></span>와 <span class=\"math-fraction\"><span>㉡</span><span>5</span></span>가 모두 기약분수이고, 두 분수의 곱이 자연수가 되도록 하는 (㉠, ㉡)의 짝을 모두 구하세요.</p></div>",
          "answer": "(5, 2), (5, 4), (5, 6)",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-71-similar\"><p><span class=\"math-fraction\"><span>㉠</span><span>2</span></span>가 기약분수이려면 ㉠은 1, 3, 5이고 <span class=\"math-fraction\"><span>㉡</span><span>5</span></span>가 기약분수이려면 ㉡은 1, 2, 3, 4, 6입니다.</p><p>두 분수의 곱이 자연수가 되려면 ㉠×㉡이 10의 배수여야 합니다. 따라서 ㉠은 5, ㉡은 2 또는 4 또는 6입니다. (㉠, ㉡)의 짝은 <strong>(5, 2), (5, 4), (5, 6)</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-71-similar\" data-pool-index=\"1\"><p>㉠과 ㉡은 각각 1부터 8까지의 자연수입니다. <span class=\"math-fraction\"><span>㉠</span><span>3</span></span>과 <span class=\"math-fraction\"><span>㉡</span><span>4</span></span>가 모두 기약분수이고, 두 분수의 곱이 자연수가 되도록 하는 (㉠, ㉡)의 짝을 모두 구하세요.</p></div>",
          "answer": "(4, 3), (8, 3)",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-71-similar\"><p><span class=\"math-fraction\"><span>㉠</span><span>3</span></span>이 기약분수이려면 ㉠은 1, 2, 4, 5, 7, 8이고 <span class=\"math-fraction\"><span>㉡</span><span>4</span></span>가 기약분수이려면 ㉡은 1, 3, 5, 7입니다.</p><p>두 분수의 곱이 자연수가 되려면 ㉠×㉡이 12의 배수여야 합니다. 따라서 ㉠은 4 또는 8, ㉡은 3입니다. (㉠, ㉡)의 짝은 <strong>(4, 3), (8, 3)</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-71-similar\" data-pool-index=\"2\"><p>㉠과 ㉡은 각각 1부터 9까지의 자연수입니다. <span class=\"math-fraction\"><span>㉠</span><span>5</span></span>와 <span class=\"math-fraction\"><span>㉡</span><span>3</span></span>이 모두 기약분수이고, 두 분수의 곱이 자연수가 되도록 하는 (㉠, ㉡)의 짝을 모두 구하세요.</p></div>",
          "answer": "(3, 5), (6, 5), (9, 5)",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-71-similar\"><p><span class=\"math-fraction\"><span>㉠</span><span>5</span></span>가 기약분수이려면 ㉠은 1, 2, 3, 4, 6, 7, 8, 9이고 <span class=\"math-fraction\"><span>㉡</span><span>3</span></span>이 기약분수이려면 ㉡은 1, 2, 4, 5, 7, 8입니다.</p><p>두 분수의 곱이 자연수가 되려면 ㉠×㉡이 15의 배수여야 합니다. 따라서 ㉠은 3 또는 6 또는 9, ㉡은 5입니다. (㉠, ㉡)의 짝은 <strong>(3, 5), (6, 5), (9, 5)</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-71-similar\" data-pool-index=\"0\"><p>㉠과 ㉡은 각각 1부터 15까지의 자연수입니다. <span class=\"math-fraction\"><span>㉠</span><span>8</span></span>과 <span class=\"math-fraction\"><span>㉡</span><span>3</span></span>이 모두 기약분수이고, 두 분수의 곱이 자연수가 되도록 하는 (㉠, ㉡)의 짝을 모두 구하세요.</p></div>",
          "answer": "(3, 8), (9, 8), (15, 8)",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-71-similar\"><p><span class=\"math-fraction\"><span>㉠</span><span>8</span></span>이 기약분수이려면 ㉠은 1, 3, 5, 7, 9, 11, 13, 15이고 <span class=\"math-fraction\"><span>㉡</span><span>3</span></span>이 기약분수이려면 ㉡은 1, 2, 4, 5, 7, 8, 10, 11, 13, 14입니다.</p><p>두 분수의 곱이 자연수가 되려면 ㉠×㉡이 24의 배수여야 합니다. 따라서 ㉠은 3 또는 9 또는 15, ㉡은 8입니다. (㉠, ㉡)의 짝은 <strong>(3, 8), (9, 8), (15, 8)</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-71-similar\" data-pool-index=\"1\"><p>㉠과 ㉡은 각각 1부터 15까지의 자연수입니다. <span class=\"math-fraction\"><span>㉠</span><span>9</span></span>와 <span class=\"math-fraction\"><span>㉡</span><span>4</span></span>가 모두 기약분수이고, 두 분수의 곱이 자연수가 되도록 하는 (㉠, ㉡)의 짝을 모두 구하세요.</p></div>",
          "answer": "(4, 9), (8, 9)",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-71-similar\"><p><span class=\"math-fraction\"><span>㉠</span><span>9</span></span>가 기약분수이려면 ㉠은 1, 2, 4, 5, 7, 8, 10, 11, 13, 14이고 <span class=\"math-fraction\"><span>㉡</span><span>4</span></span>가 기약분수이려면 ㉡은 1, 3, 5, 7, 9, 11, 13, 15입니다.</p><p>두 분수의 곱이 자연수가 되려면 ㉠×㉡이 36의 배수여야 합니다. 따라서 ㉠은 4 또는 8, ㉡은 9입니다. (㉠, ㉡)의 짝은 <strong>(4, 9), (8, 9)</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"u2p76practice-question\" data-source-item-id=\"5-2-u2-practice-71-similar\" data-pool-index=\"2\"><p>㉠과 ㉡은 각각 1부터 14까지의 자연수입니다. <span class=\"math-fraction\"><span>㉠</span><span>6</span></span>과 <span class=\"math-fraction\"><span>㉡</span><span>11</span></span>이 모두 기약분수이고, 두 분수의 곱이 자연수가 되도록 하는 (㉠, ㉡)의 짝을 모두 구하세요.</p></div>",
          "answer": "(11, 6), (11, 12)",
          "solution": "<div class=\"u2p76practice-solution\" data-source-answer=\"5-2-u2-practice-71-similar\"><p><span class=\"math-fraction\"><span>㉠</span><span>6</span></span>이 기약분수이려면 ㉠은 1, 5, 7, 11, 13이고 <span class=\"math-fraction\"><span>㉡</span><span>11</span></span>이 기약분수이려면 ㉡은 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 14입니다.</p><p>두 분수의 곱이 자연수가 되려면 ㉠×㉡이 66의 배수여야 합니다. 따라서 ㉠은 11, ㉡은 6 또는 12입니다. (㉠, ㉡)의 짝은 <strong>(11, 6), (11, 12)</strong>입니다.</p></div>"
        }
      ]
    }
  });
})(typeof window !== "undefined" ? window : globalThis);
