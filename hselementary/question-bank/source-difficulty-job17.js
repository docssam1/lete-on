// 2026-12-02 쉬움·어려움 문항 묶음 job17(5-2 심화 소수의 곱셈 70유형) — 답은 scratchpad diff-job17/verify.py로 독립 검산.
(function (root) {
  "use strict";
  const P = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  Object.assign(P, {
    "5-2-u4-e1-example-1-original": {
      "easy": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-example-1-original\" data-pool-index=\"0\"><p>다음을 계산하여라.</p><p>(1) 8×1503×0.5×0.25</p><p>(2) 0.12×19−0.08×7+0.16×9</p></div>",
          "answer": "(1) 1503 (2) 3.16",
          "solution": "<div data-source-answer=\"5-2-u4-e1-example-1-original\"><p>(1) 0.5×0.25=1/8이므로 답은 <b>1503</b>입니다.</p><p>(2) 각각 계산하면 2.28−0.56+1.44=<b>3.16</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-example-1-original\" data-pool-index=\"1\"><p>다음을 계산하여라.</p><p>(1) 16×2024×0.25×0.25</p><p>(2) 0.15×17−0.1×4+0.25×8</p></div>",
          "answer": "(1) 2024 (2) 4.15",
          "solution": "<div data-source-answer=\"5-2-u4-e1-example-1-original\"><p>(1) 0.25×0.25=1/16이므로 답은 <b>2024</b>입니다.</p><p>(2) 각각 계산하면 2.55−0.4+2=<b>4.15</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-example-1-original\" data-pool-index=\"2\"><p>다음을 계산하여라.</p><p>(1) 16×1846×0.5×0.125</p><p>(2) 0.14×23−0.21×6+0.28×11</p></div>",
          "answer": "(1) 1846 (2) 5.04",
          "solution": "<div data-source-answer=\"5-2-u4-e1-example-1-original\"><p>(1) 0.5×0.125=1/16이므로 답은 <b>1846</b>입니다.</p><p>(2) 각각 계산하면 3.22−1.26+3.08=<b>5.04</b>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-example-1-original\" data-pool-index=\"0\"><p>다음을 계산하여라.</p><p>(1) 256×2027×0.0625×0.125×0.5</p><p>(2) 0.18×29−0.24×13+0.42×6−0.12×17+0.06×35</p></div>",
          "answer": "(1) 2027 (2) 4.68",
          "solution": "<div data-source-answer=\"5-2-u4-e1-example-1-original\"><p>(1) 0.0625×0.125×0.5=1/256이므로 답은 <b>2027</b>입니다.</p><p>(2) 각각 계산하면 5.22−3.12+2.52−2.04+2.1=<b>4.68</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-example-1-original\" data-pool-index=\"1\"><p>다음을 계산하여라.</p><p>(1) 128×1995×0.125×0.25×0.5×0.5</p><p>(2) 0.3×27−0.36×11+0.18×14−0.24×9+0.42×8</p></div>",
          "answer": "(1) 1995 (2) 7.86",
          "solution": "<div data-source-answer=\"5-2-u4-e1-example-1-original\"><p>(1) 0.125×0.25×0.5×0.5=1/128이므로 답은 <b>1995</b>입니다.</p><p>(2) 각각 계산하면 8.1−3.96+2.52−2.16+3.36=<b>7.86</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-example-1-original\" data-pool-index=\"2\"><p>다음을 계산하여라.</p><p>(1) 512×2118×0.125×0.125×0.25×0.5</p><p>(2) 0.36×21−0.45×6+0.18×17−0.27×8+0.09×19</p></div>",
          "answer": "(1) 2118 (2) 7.47",
          "solution": "<div data-source-answer=\"5-2-u4-e1-example-1-original\"><p>(1) 0.125×0.125×0.25×0.5=1/512이므로 답은 <b>2118</b>입니다.</p><p>(2) 각각 계산하면 7.56−2.7+3.06−2.16+1.71=<b>7.47</b>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-e1-example-2-original": {
      "easy": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-example-2-original\" data-pool-index=\"0\"><p>3.4에 어떤 자연수를 곱한 후 그 답에 소수점을 안 찍어 정답보다 520.2만큼 크게 되었다. 곱한 자연수는 얼마인가?</p></div>",
          "answer": "17",
          "solution": "<div data-source-answer=\"5-2-u4-e1-example-2-original\"><p>3.4에 자연수를 곱한 값을 소수 첫째 자리까지 쓰면 소수점을 빼먹은 수는 올바른 값의 10배입니다. 두 수의 차는 올바른 값의 9배이므로 올바른 곱은 520.2÷9=57.8입니다.</p><p>57.8÷3.4=<b>17</b>입니다. 확인하면 잘못 쓴 수 578와 57.8의 차는 520.2입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-example-2-original\" data-pool-index=\"1\"><p>5.6에 어떤 자연수를 곱한 후 그 답에 소수점을 안 찍어 정답보다 1159.2만큼 크게 되었다. 곱한 자연수는 얼마인가?</p></div>",
          "answer": "23",
          "solution": "<div data-source-answer=\"5-2-u4-e1-example-2-original\"><p>5.6에 자연수를 곱한 값을 소수 첫째 자리까지 쓰면 소수점을 빼먹은 수는 올바른 값의 10배입니다. 두 수의 차는 올바른 값의 9배이므로 올바른 곱은 1159.2÷9=128.8입니다.</p><p>128.8÷5.6=<b>23</b>입니다. 확인하면 잘못 쓴 수 1288와 128.8의 차는 1159.2입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-example-2-original\" data-pool-index=\"2\"><p>7.3에 어떤 자연수를 곱한 후 그 답에 소수점을 안 찍어 정답보다 919.8만큼 크게 되었다. 곱한 자연수는 얼마인가?</p></div>",
          "answer": "14",
          "solution": "<div data-source-answer=\"5-2-u4-e1-example-2-original\"><p>7.3에 자연수를 곱한 값을 소수 첫째 자리까지 쓰면 소수점을 빼먹은 수는 올바른 값의 10배입니다. 두 수의 차는 올바른 값의 9배이므로 올바른 곱은 919.8÷9=102.2입니다.</p><p>102.2÷7.3=<b>14</b>입니다. 확인하면 잘못 쓴 수 1022와 102.2의 차는 919.8입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-example-2-original\" data-pool-index=\"0\"><p>1.375에 어떤 자연수를 곱한 후 그 답에 소수점을 안 찍어 정답보다 17857.125만큼 크게 되었다. 곱한 자연수는 얼마인가?</p></div>",
          "answer": "13",
          "solution": "<div data-source-answer=\"5-2-u4-e1-example-2-original\"><p>1.375에 자연수를 곱한 값을 소수 셋째 자리까지 쓰면 소수점을 빼먹은 수는 올바른 값의 1000배입니다. 두 수의 차는 올바른 값의 999배이므로 올바른 곱은 17857.125÷999=17.875입니다.</p><p>17.875÷1.375=<b>13</b>입니다. 확인하면 잘못 쓴 수 17875와 17.875의 차는 17857.125입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-example-2-original\" data-pool-index=\"1\"><p>2.085에 어떤 자연수를 곱한 후 그 답에 소수점을 안 찍어 정답보다 35409.555만큼 크게 되었다. 곱한 자연수는 얼마인가?</p></div>",
          "answer": "17",
          "solution": "<div data-source-answer=\"5-2-u4-e1-example-2-original\"><p>2.085에 자연수를 곱한 값을 소수 셋째 자리까지 쓰면 소수점을 빼먹은 수는 올바른 값의 1000배입니다. 두 수의 차는 올바른 값의 999배이므로 올바른 곱은 35409.555÷999=35.445입니다.</p><p>35.445÷2.085=<b>17</b>입니다. 확인하면 잘못 쓴 수 35445와 35.445의 차는 35409.555입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-example-2-original\" data-pool-index=\"2\"><p>4.265에 어떤 자연수를 곱한 후 그 답에 소수점을 안 찍어 정답보다 80953.965만큼 크게 되었다. 곱한 자연수는 얼마인가?</p></div>",
          "answer": "19",
          "solution": "<div data-source-answer=\"5-2-u4-e1-example-2-original\"><p>4.265에 자연수를 곱한 값을 소수 셋째 자리까지 쓰면 소수점을 빼먹은 수는 올바른 값의 1000배입니다. 두 수의 차는 올바른 값의 999배이므로 올바른 곱은 80953.965÷999=81.035입니다.</p><p>81.035÷4.265=<b>19</b>입니다. 확인하면 잘못 쓴 수 81035와 81.035의 차는 80953.965입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-e1-example-3-original": {
      "easy": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-example-3-original\" data-pool-index=\"0\"><p>어떤 소수 한 자리 수에 10을 곱한 값을 버림하여 십의 자리까지 나타내면 40, 반올림하여 십의 자리까지 나타내면 50이 된다. 이 소수 한 자리 수에 3.6을 곱한 값의 소수 둘째 자리 숫자가 6일 때, 이 소수 한 자리 수를 구하여라.</p></div>",
          "answer": "4.6",
          "solution": "<div data-source-answer=\"5-2-u4-e1-example-3-original\"><p>두 어림 조건을 함께 만족하는 소수 한 자리 수는 4.5, 4.6, 4.7, 4.8, 4.9입니다.</p><p>각각 3.6을 곱하면 16.20, 16.56, 16.92, 17.28, 17.64입니다. 소수 둘째 자리 숫자가 6인 값은 16.56이므로 답은 <b>4.6</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-example-3-original\" data-pool-index=\"1\"><p>어떤 소수 한 자리 수에 10을 곱한 값을 버림하여 십의 자리까지 나타내면 60, 반올림하여 십의 자리까지 나타내면 70이 된다. 이 소수 한 자리 수에 2.8을 곱한 값의 소수 둘째 자리 숫자가 4일 때, 이 소수 한 자리 수를 구하여라.</p></div>",
          "answer": "6.8",
          "solution": "<div data-source-answer=\"5-2-u4-e1-example-3-original\"><p>두 어림 조건을 함께 만족하는 소수 한 자리 수는 6.5, 6.6, 6.7, 6.8, 6.9입니다.</p><p>각각 2.8을 곱하면 18.20, 18.48, 18.76, 19.04, 19.32입니다. 소수 둘째 자리 숫자가 4인 값은 19.04이므로 답은 <b>6.8</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-example-3-original\" data-pool-index=\"2\"><p>어떤 소수 한 자리 수에 10을 곱한 값을 버림하여 십의 자리까지 나타내면 80, 반올림하여 십의 자리까지 나타내면 90이 된다. 이 소수 한 자리 수에 4.7을 곱한 값의 소수 둘째 자리 숫자가 9일 때, 이 소수 한 자리 수를 구하여라.</p></div>",
          "answer": "8.7",
          "solution": "<div data-source-answer=\"5-2-u4-e1-example-3-original\"><p>두 어림 조건을 함께 만족하는 소수 한 자리 수는 8.5, 8.6, 8.7, 8.8, 8.9입니다.</p><p>각각 4.7을 곱하면 39.95, 40.42, 40.89, 41.36, 41.83입니다. 소수 둘째 자리 숫자가 9인 값은 40.89이므로 답은 <b>8.7</b>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-example-3-original\" data-pool-index=\"0\"><p>어떤 소수 한 자리 수에 10을 곱한 값을 버림하여 십의 자리까지 나타내면 4550, 반올림하여 십의 자리까지 나타내면 4560이 된다. 이 소수 한 자리 수에 17.6을 곱한 값의 소수 둘째 자리 숫자가 6일 때, 이 소수 한 자리 수를 구하여라.</p></div>",
          "answer": "455.6",
          "solution": "<div data-source-answer=\"5-2-u4-e1-example-3-original\"><p>두 어림 조건을 함께 만족하는 소수 한 자리 수는 455.5, 455.6, 455.7, 455.8, 455.9입니다.</p><p>각각 17.6을 곱하면 8016.80, 8018.56, 8020.32, 8022.08, 8023.84입니다. 소수 둘째 자리 숫자가 6인 값은 8018.56이므로 답은 <b>455.6</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-example-3-original\" data-pool-index=\"1\"><p>어떤 소수 한 자리 수에 10을 곱한 값을 버림하여 십의 자리까지 나타내면 2370, 반올림하여 십의 자리까지 나타내면 2380이 된다. 이 소수 한 자리 수에 23.4를 곱한 값의 소수 둘째 자리 숫자가 2일 때, 이 소수 한 자리 수를 구하여라.</p></div>",
          "answer": "237.8",
          "solution": "<div data-source-answer=\"5-2-u4-e1-example-3-original\"><p>두 어림 조건을 함께 만족하는 소수 한 자리 수는 237.5, 237.6, 237.7, 237.8, 237.9입니다.</p><p>각각 23.4를 곱하면 5557.50, 5559.84, 5562.18, 5564.52, 5566.86입니다. 소수 둘째 자리 숫자가 2인 값은 5564.52이므로 답은 <b>237.8</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-example-3-original\" data-pool-index=\"2\"><p>어떤 소수 한 자리 수에 10을 곱한 값을 버림하여 십의 자리까지 나타내면 6280, 반올림하여 십의 자리까지 나타내면 6290이 된다. 이 소수 한 자리 수에 18.3을 곱한 값의 소수 둘째 자리 숫자가 1일 때, 이 소수 한 자리 수를 구하여라.</p></div>",
          "answer": "628.7",
          "solution": "<div data-source-answer=\"5-2-u4-e1-example-3-original\"><p>두 어림 조건을 함께 만족하는 소수 한 자리 수는 628.5, 628.6, 628.7, 628.8, 628.9입니다.</p><p>각각 18.3을 곱하면 11501.55, 11503.38, 11505.21, 11507.04, 11508.87입니다. 소수 둘째 자리 숫자가 1인 값은 11505.21이므로 답은 <b>628.7</b>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-e1-example-4-original": {
      "easy": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-example-4-original\" data-pool-index=\"0\"><p>60개의 귤을 6300원에 사 왔다. 이 중 전체의 0.1이 썩어 버렸다. 남은 귤을 팔아서 귤을 산 가격의 0.2만큼 이익을 얻으려면 귤 한 개에 얼마씩 팔아야 하는가?</p></div>",
          "answer": "140원",
          "solution": "<div data-source-answer=\"5-2-u4-e1-example-4-original\"><p>썩은 귤은 60×0.1=6개이므로 남은 귤은 54개입니다.</p><p>목표 판매 금액은 6300×(1+0.2)=7560원입니다. 따라서 한 개의 가격은 7560÷54=<b>140원</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-example-4-original\" data-pool-index=\"1\"><p>40개의 배를 7200원에 사 왔다. 이 중 전체의 0.25가 썩어 버렸다. 남은 배를 팔아서 배를 산 가격의 0.25만큼 이익을 얻으려면 배 한 개에 얼마씩 팔아야 하는가?</p></div>",
          "answer": "300원",
          "solution": "<div data-source-answer=\"5-2-u4-e1-example-4-original\"><p>썩은 배는 40×0.25=10개이므로 남은 배는 30개입니다.</p><p>목표 판매 금액은 7200×(1+0.25)=9000원입니다. 따라서 한 개의 가격은 9000÷30=<b>300원</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-example-4-original\" data-pool-index=\"2\"><p>80개의 감을 6500원에 사 왔다. 이 중 전체의 0.25가 썩어 버렸다. 남은 감을 팔아서 감을 산 가격의 0.2만큼 이익을 얻으려면 감 한 개에 얼마씩 팔아야 하는가?</p></div>",
          "answer": "130원",
          "solution": "<div data-source-answer=\"5-2-u4-e1-example-4-original\"><p>썩은 감은 80×0.25=20개이므로 남은 감은 60개입니다.</p><p>목표 판매 금액은 6500×(1+0.2)=7800원입니다. 따라서 한 개의 가격은 7800÷60=<b>130원</b>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-example-4-original\" data-pool-index=\"0\"><p>200개의 귤을 85000원에 사 왔다. 이 중 전체의 0.15가 썩어 버렸다. 남은 귤을 팔아서 귤을 산 가격의 0.32만큼 이익을 얻으려면 귤 한 개에 얼마씩 팔아야 하는가?</p></div>",
          "answer": "660원",
          "solution": "<div data-source-answer=\"5-2-u4-e1-example-4-original\"><p>썩은 귤은 200×0.15=30개이므로 남은 귤은 170개입니다.</p><p>목표 판매 금액은 85000×(1+0.32)=112200원입니다. 따라서 한 개의 가격은 112200÷170=<b>660원</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-example-4-original\" data-pool-index=\"1\"><p>360개의 사과를 68000원에 사 왔다. 이 중 전체의 0.15가 썩어 버렸다. 남은 사과를 팔아서 사과를 산 가격의 0.35만큼 이익을 얻으려면 사과 한 개에 얼마씩 팔아야 하는가?</p></div>",
          "answer": "300원",
          "solution": "<div data-source-answer=\"5-2-u4-e1-example-4-original\"><p>썩은 사과는 360×0.15=54개이므로 남은 사과는 306개입니다.</p><p>목표 판매 금액은 68000×(1+0.35)=91800원입니다. 따라서 한 개의 가격은 91800÷306=<b>300원</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-example-4-original\" data-pool-index=\"2\"><p>240개의 자두를 104000원에 사 왔다. 이 중 전체의 0.35가 썩어 버렸다. 남은 자두를 팔아서 자두를 산 가격의 0.32만큼 이익을 얻으려면 자두 한 개에 얼마씩 팔아야 하는가?</p></div>",
          "answer": "880원",
          "solution": "<div data-source-answer=\"5-2-u4-e1-example-4-original\"><p>썩은 자두는 240×0.35=84개이므로 남은 자두는 156개입니다.</p><p>목표 판매 금액은 104000×(1+0.32)=137280원입니다. 따라서 한 개의 가격은 137280÷156=<b>880원</b>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-e1-exploration-original": {
      "easy": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-exploration-original\" data-pool-index=\"0\"><p>2.6을 12번 더하면 얼마가 되겠는가?</p></div>",
          "answer": "31.2",
          "solution": "<div data-source-answer=\"5-2-u4-e1-exploration-original\"><p>같은 수를 12번 더하므로 2.6×12=2.6×10+2.6×2=26+5.2=<b>31.2</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-exploration-original\" data-pool-index=\"1\"><p>4.5를 15번 더하면 얼마가 되겠는가?</p></div>",
          "answer": "67.5",
          "solution": "<div data-source-answer=\"5-2-u4-e1-exploration-original\"><p>같은 수를 15번 더하므로 4.5×15=4.5×10+4.5×5=45+22.5=<b>67.5</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-exploration-original\" data-pool-index=\"2\"><p>3.7을 14번 더하면 얼마가 되겠는가?</p></div>",
          "answer": "51.8",
          "solution": "<div data-source-answer=\"5-2-u4-e1-exploration-original\"><p>같은 수를 14번 더하므로 3.7×14=3.7×10+3.7×4=37+14.8=<b>51.8</b>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-exploration-original\" data-pool-index=\"0\"><p>5.38을 47번 더하면 얼마가 되겠는가?</p></div>",
          "answer": "252.86",
          "solution": "<div data-source-answer=\"5-2-u4-e1-exploration-original\"><p>같은 수를 47번 더하므로 5.38×47=5.38×40+5.38×7=215.2+37.66=<b>252.86</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-exploration-original\" data-pool-index=\"1\"><p>12.74를 36번 더하면 얼마가 되겠는가?</p></div>",
          "answer": "458.64",
          "solution": "<div data-source-answer=\"5-2-u4-e1-exploration-original\"><p>같은 수를 36번 더하므로 12.74×36=12.74×30+12.74×6=382.2+76.44=<b>458.64</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-exploration-original\" data-pool-index=\"2\"><p>3.275를 124번 더하면 얼마가 되겠는가?</p></div>",
          "answer": "406.1",
          "solution": "<div data-source-answer=\"5-2-u4-e1-exploration-original\"><p>같은 수를 124번 더하므로 3.275×124=3.275×100+3.275×20+3.275×4=327.5+65.5+13.1=<b>406.1</b>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-e1-mission-1-original": {
      "easy": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-mission-1-original\" data-pool-index=\"0\"><p>다음 곱셈을 하여라.</p><p>(1) 0.32×25　　(2) 0.6×150</p><p>(3) 0.15×48　　(4) 24×0.35</p></div>",
          "answer": "(1) 8 (2) 90 (3) 7.2 (4) 8.4",
          "solution": "<div data-source-answer=\"5-2-u4-e1-mission-1-original\"><p>(1) 32×25÷100=<b>8</b></p><p>(2) 6×150÷10=<b>90</b></p><p>(3) 15×48÷100=<b>7.2</b></p><p>(4) 24×35÷100=<b>8.4</b></p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-mission-1-original\" data-pool-index=\"1\"><p>다음 곱셈을 하여라.</p><p>(1) 0.24×35　　(2) 0.8×120</p><p>(3) 0.35×28　　(4) 16×0.75</p></div>",
          "answer": "(1) 8.4 (2) 96 (3) 9.8 (4) 12",
          "solution": "<div data-source-answer=\"5-2-u4-e1-mission-1-original\"><p>(1) 24×35÷100=<b>8.4</b></p><p>(2) 8×120÷10=<b>96</b></p><p>(3) 35×28÷100=<b>9.8</b></p><p>(4) 16×75÷100=<b>12</b></p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-mission-1-original\" data-pool-index=\"2\"><p>다음 곱셈을 하여라.</p><p>(1) 0.18×50　　(2) 0.4×175</p><p>(3) 0.45×22　　(4) 35×0.28</p></div>",
          "answer": "(1) 9 (2) 70 (3) 9.9 (4) 9.8",
          "solution": "<div data-source-answer=\"5-2-u4-e1-mission-1-original\"><p>(1) 18×50÷100=<b>9</b></p><p>(2) 4×175÷10=<b>70</b></p><p>(3) 45×22÷100=<b>9.9</b></p><p>(4) 35×28÷100=<b>9.8</b></p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-mission-1-original\" data-pool-index=\"0\"><p>다음 곱셈을 하여라.</p><p>(1) 0.67×128　　(2) 0.9×735</p><p>(3) 0.24×376　　(4) 48×0.875</p></div>",
          "answer": "(1) 85.76 (2) 661.5 (3) 90.24 (4) 42",
          "solution": "<div data-source-answer=\"5-2-u4-e1-mission-1-original\"><p>(1) 67×128÷100=<b>85.76</b></p><p>(2) 9×735÷10=<b>661.5</b></p><p>(3) 24×376÷100=<b>90.24</b></p><p>(4) 48×875÷1000=<b>42</b></p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-mission-1-original\" data-pool-index=\"1\"><p>다음 곱셈을 하여라.</p><p>(1) 0.58×245　　(2) 0.7×860</p><p>(3) 0.36×425　　(4) 63×0.84</p></div>",
          "answer": "(1) 142.1 (2) 602 (3) 153 (4) 52.92",
          "solution": "<div data-source-answer=\"5-2-u4-e1-mission-1-original\"><p>(1) 58×245÷100=<b>142.1</b></p><p>(2) 7×860÷10=<b>602</b></p><p>(3) 36×425÷100=<b>153</b></p><p>(4) 63×84÷100=<b>52.92</b></p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-mission-1-original\" data-pool-index=\"2\"><p>다음 곱셈을 하여라.</p><p>(1) 0.83×316　　(2) 0.5×978</p><p>(3) 0.75×284　　(4) 92×0.65</p></div>",
          "answer": "(1) 262.28 (2) 489 (3) 213 (4) 59.8",
          "solution": "<div data-source-answer=\"5-2-u4-e1-mission-1-original\"><p>(1) 83×316÷100=<b>262.28</b></p><p>(2) 5×978÷10=<b>489</b></p><p>(3) 75×284÷100=<b>213</b></p><p>(4) 92×65÷100=<b>59.8</b></p></div>"
        }
      ]
    },
    "5-2-u4-e1-mission-2-original": {
      "easy": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-mission-2-original\" data-pool-index=\"0\"><p>가로와 세로가 각각 20m, 15m인 밭의 0.2에는 무를 심고 나머지의 0.5에는 감자를 심었다. 무밭과 감자밭의 넓이의 차를 구하여라.</p></div>",
          "answer": "60m²",
          "solution": "<div data-source-answer=\"5-2-u4-e1-mission-2-original\"><p>밭 전체는 20×15=300m²이고 무밭은 300×0.2=60m²입니다.</p><p>남은 240m²의 0.5는 240×0.5=120m²입니다. 넓이의 차는 120−60=<b>60m²</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-mission-2-original\" data-pool-index=\"1\"><p>가로와 세로가 각각 24m, 25m인 밭의 0.25에는 당근을 심고 나머지의 0.4에는 파를 심었다. 당근밭과 파밭의 넓이의 차를 구하여라.</p></div>",
          "answer": "30m²",
          "solution": "<div data-source-answer=\"5-2-u4-e1-mission-2-original\"><p>밭 전체는 24×25=600m²이고 당근밭은 600×0.25=150m²입니다.</p><p>남은 450m²의 0.4는 450×0.4=180m²입니다. 넓이의 차는 180−150=<b>30m²</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-mission-2-original\" data-pool-index=\"2\"><p>가로와 세로가 각각 30m, 20m인 밭의 0.1에는 콩을 심고 나머지의 0.5에는 깨를 심었다. 콩밭과 깨밭의 넓이의 차를 구하여라.</p></div>",
          "answer": "210m²",
          "solution": "<div data-source-answer=\"5-2-u4-e1-mission-2-original\"><p>밭 전체는 30×20=600m²이고 콩밭은 600×0.1=60m²입니다.</p><p>남은 540m²의 0.5는 540×0.5=270m²입니다. 넓이의 차는 270−60=<b>210m²</b>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-mission-2-original\" data-pool-index=\"0\"><p>가로와 세로가 각각 64m, 45m인 밭의 0.35에는 배추를 심고 나머지의 0.45에는 고구마를 심었다. 배추밭과 고구마밭의 넓이의 차를 구하여라.</p></div>",
          "answer": "165.6m²",
          "solution": "<div data-source-answer=\"5-2-u4-e1-mission-2-original\"><p>밭 전체는 64×45=2880m²이고 배추밭은 2880×0.35=1008m²입니다.</p><p>남은 1872m²의 0.45는 1872×0.45=842.4m²입니다. 넓이의 차는 1008−842.4=<b>165.6m²</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-mission-2-original\" data-pool-index=\"1\"><p>가로와 세로가 각각 48m, 75m인 밭의 0.28에는 상추를 심고 나머지의 0.35에는 옥수수를 심었다. 상추밭과 옥수수밭의 넓이의 차를 구하여라.</p></div>",
          "answer": "100.8m²",
          "solution": "<div data-source-answer=\"5-2-u4-e1-mission-2-original\"><p>밭 전체는 48×75=3600m²이고 상추밭은 3600×0.28=1008m²입니다.</p><p>남은 2592m²의 0.35는 2592×0.35=907.2m²입니다. 넓이의 차는 1008−907.2=<b>100.8m²</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-mission-2-original\" data-pool-index=\"2\"><p>가로와 세로가 각각 56m, 85m인 밭의 0.15에는 무를 심고 나머지의 0.65에는 감자를 심었다. 무밭과 감자밭의 넓이의 차를 구하여라.</p></div>",
          "answer": "1915.9m²",
          "solution": "<div data-source-answer=\"5-2-u4-e1-mission-2-original\"><p>밭 전체는 56×85=4760m²이고 무밭은 4760×0.15=714m²입니다.</p><p>남은 4046m²의 0.65는 4046×0.65=2629.9m²입니다. 넓이의 차는 2629.9−714=<b>1915.9m²</b>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-e1-mission-3-original": {
      "easy": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-mission-3-original\" data-pool-index=\"0\"><p>0.06일은 몇 시간 몇 분 몇 초인가?</p></div>",
          "answer": "1시간 26분 24초",
          "solution": "<div data-source-answer=\"5-2-u4-e1-mission-3-original\"><p>0.06×24=1.44시간이므로 1시간과 0.44시간입니다. 0.44×60=26.4분이므로 26분과 0.4분이고, 0.4×60=24초입니다. 따라서 <b>1시간 26분 24초</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-mission-3-original\" data-pool-index=\"1\"><p>0.08일은 몇 시간 몇 분 몇 초인가?</p></div>",
          "answer": "1시간 55분 12초",
          "solution": "<div data-source-answer=\"5-2-u4-e1-mission-3-original\"><p>0.08×24=1.92시간이므로 1시간과 0.92시간입니다. 0.92×60=55.2분이므로 55분과 0.2분이고, 0.2×60=12초입니다. 따라서 <b>1시간 55분 12초</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-mission-3-original\" data-pool-index=\"2\"><p>0.09일은 몇 시간 몇 분 몇 초인가?</p></div>",
          "answer": "2시간 9분 36초",
          "solution": "<div data-source-answer=\"5-2-u4-e1-mission-3-original\"><p>0.09×24=2.16시간이므로 2시간과 0.16시간입니다. 0.16×60=9.6분이므로 9분과 0.6분이고, 0.6×60=36초입니다. 따라서 <b>2시간 9분 36초</b>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-mission-3-original\" data-pool-index=\"0\"><p>0.37일은 몇 시간 몇 분 몇 초인가?</p></div>",
          "answer": "8시간 52분 48초",
          "solution": "<div data-source-answer=\"5-2-u4-e1-mission-3-original\"><p>0.37×24=8.88시간이므로 8시간과 0.88시간입니다. 0.88×60=52.8분이므로 52분과 0.8분이고, 0.8×60=48초입니다. 따라서 <b>8시간 52분 48초</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-mission-3-original\" data-pool-index=\"1\"><p>0.43일은 몇 시간 몇 분 몇 초인가?</p></div>",
          "answer": "10시간 19분 12초",
          "solution": "<div data-source-answer=\"5-2-u4-e1-mission-3-original\"><p>0.43×24=10.32시간이므로 10시간과 0.32시간입니다. 0.32×60=19.2분이므로 19분과 0.2분이고, 0.2×60=12초입니다. 따라서 <b>10시간 19분 12초</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-mission-3-original\" data-pool-index=\"2\"><p>0.89일은 몇 시간 몇 분 몇 초인가?</p></div>",
          "answer": "21시간 21분 36초",
          "solution": "<div data-source-answer=\"5-2-u4-e1-mission-3-original\"><p>0.89×24=21.36시간이므로 21시간과 0.36시간입니다. 0.36×60=21.6분이므로 21분과 0.6분이고, 0.6×60=36초입니다. 따라서 <b>21시간 21분 36초</b>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-e1-mission-4-original": {
      "easy": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-mission-4-original\" data-pool-index=\"0\"><p>다음과 같은 규칙으로 수를 나열할 때 40번째 수는 얼마인가?</p><p>3.4, 5.7, 8, 10.3, 12.6, …</p></div>",
          "answer": "93.1",
          "solution": "<div data-source-answer=\"5-2-u4-e1-mission-4-original\"><p>이웃한 수의 차는 2.3입니다. 첫째 수에서 39번 더하므로 3.4+2.3×39=3.4+89.7=<b>93.1</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-mission-4-original\" data-pool-index=\"1\"><p>다음과 같은 규칙으로 수를 나열할 때 60번째 수는 얼마인가?</p><p>6.25, 7.75, 9.25, 10.75, 12.25, …</p></div>",
          "answer": "94.75",
          "solution": "<div data-source-answer=\"5-2-u4-e1-mission-4-original\"><p>이웃한 수의 차는 1.5입니다. 첫째 수에서 59번 더하므로 6.25+1.5×59=6.25+88.5=<b>94.75</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-mission-4-original\" data-pool-index=\"2\"><p>다음과 같은 규칙으로 수를 나열할 때 80번째 수는 얼마인가?</p><p>2.8, 5.4, 8, 10.6, 13.2, …</p></div>",
          "answer": "208.2",
          "solution": "<div data-source-answer=\"5-2-u4-e1-mission-4-original\"><p>이웃한 수의 차는 2.6입니다. 첫째 수에서 79번 더하므로 2.8+2.6×79=2.8+205.4=<b>208.2</b>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-mission-4-original\" data-pool-index=\"0\"><p>다음과 같은 규칙으로 수를 나열할 때 400번째 수는 얼마인가?</p><p>24.63, 29.41, 34.19, 38.97, 43.75, …</p></div>",
          "answer": "1931.85",
          "solution": "<div data-source-answer=\"5-2-u4-e1-mission-4-original\"><p>이웃한 수의 차는 4.78입니다. 첫째 수에서 399번 더하므로 24.63+4.78×399=24.63+1907.22=<b>1931.85</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-mission-4-original\" data-pool-index=\"1\"><p>다음과 같은 규칙으로 수를 나열할 때 500번째 수는 얼마인가?</p><p>9.74, 16.09, 22.44, 28.79, 35.14, …</p></div>",
          "answer": "3178.39",
          "solution": "<div data-source-answer=\"5-2-u4-e1-mission-4-original\"><p>이웃한 수의 차는 6.35입니다. 첫째 수에서 499번 더하므로 9.74+6.35×499=9.74+3168.65=<b>3178.39</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-mission-4-original\" data-pool-index=\"2\"><p>다음과 같은 규칙으로 수를 나열할 때 350번째 수는 얼마인가?</p><p>15.29, 21.15, 27.01, 32.87, 38.73, …</p></div>",
          "answer": "2060.43",
          "solution": "<div data-source-answer=\"5-2-u4-e1-mission-4-original\"><p>이웃한 수의 차는 5.86입니다. 첫째 수에서 349번 더하므로 15.29+5.86×349=15.29+2045.14=<b>2060.43</b>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-e1-mission-5-original": {
      "easy": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-mission-5-original\" data-pool-index=\"0\"><p>길이가 3.5cm인 종이테이프 12장을 0.5cm씩 겹치게 일렬로 길게 이어서 고리 모양의 띠를 하나 만들었다. 띠의 길이는 얼마인가?</p><svg class=\"source52-u4-p43-m5-diagram\" viewBox=\"0 0 520 118\" role=\"img\" aria-label=\"길이 3.5센티미터인 종이테이프를 0.5센티미터씩 겹쳐 이은 띠와, 그 띠로 만든 고리, 이음 일부만 표시\"><g class=\"source52-u4-p43-m5-strip\"><path d=\"M16 60H140V73H16Z\" class=\"source52-u4-p43-m5-piece\" style=\"fill:#fff;stroke:#191511;stroke-width:1.2\"/><path d=\"M122 60H246V73H122Z\" class=\"source52-u4-p43-m5-piece\" style=\"fill:#fff;stroke:#191511;stroke-width:1.2\"/><path d=\"M228 60H352V73H228Z\" class=\"source52-u4-p43-m5-piece\" style=\"fill:#fff;stroke:#191511;stroke-width:1.2\"/><path d=\"M122 60H140V73H122Z\" class=\"source52-u4-p43-m5-overlap-block\" style=\"fill:#c8c8c8;stroke:#191511;stroke-width:1\"/><path d=\"M228 60H246V73H228Z\" class=\"source52-u4-p43-m5-overlap-block\" style=\"fill:#c8c8c8;stroke:#191511;stroke-width:1\"/><path class=\"dimension-arc\" d=\"M16 58 Q78 32 140 58\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><text x=\"78\" y=\"42\" text-anchor=\"middle\" class=\"source52-u4-p43-m5-label\" style=\"font-size:18px\">3.5cm</text><path class=\"dimension-arc\" d=\"M122 75 Q131 89 140 75\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><path class=\"dimension-arc\" d=\"M228 75 Q237 89 246 75\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><text x=\"131\" y=\"103\" text-anchor=\"middle\" class=\"source52-u4-p43-m5-overlap-label\" style=\"font-size:18px\">0.5cm</text><text x=\"237\" y=\"103\" text-anchor=\"middle\" class=\"source52-u4-p43-m5-overlap-label\" style=\"font-size:18px\">0.5cm</text><text x=\"368\" y=\"71\" text-anchor=\"middle\" class=\"source52-u4-p43-m5-dots\" style=\"fill:#191511\">···</text><path d=\"M372 62H384V57L394 66.5L384 76V71H372Z\" style=\"fill:#9a9a9a\"/></g><g class=\"source52-u4-p43-m5-ring\"><path d=\"M403 80A52 19 0 0 1 507 80\" style=\"fill:none;stroke:#191511;stroke-width:1\"/><path d=\"M403 58A52 19 0 0 0 507 58V80A52 19 0 0 1 403 80Z\" style=\"fill:#fff;stroke:#191511;stroke-width:1.2\"/><ellipse cx=\"455\" cy=\"58\" rx=\"52\" ry=\"19\" style=\"fill:none;stroke:#191511;stroke-width:1.2\"/><line class=\"source52-u4-p43-m5-seam\" x1=\"493.0\" y1=\"71.0\" x2=\"493.0\" y2=\"93.0\" style=\"stroke:#191511;stroke-width:1\"/><rect class=\"source52-u4-p43-m5-overlap\" x=\"490.0\" y=\"71.0\" width=\"6\" height=\"22.0\" style=\"fill:#c8c8c8;stroke:#191511;stroke-width:.8\"/><line class=\"source52-u4-p43-m5-seam\" x1=\"445.7\" y1=\"76.7\" x2=\"445.7\" y2=\"98.7\" style=\"stroke:#191511;stroke-width:1\"/><rect class=\"source52-u4-p43-m5-overlap\" x=\"442.7\" y=\"76.7\" width=\"6\" height=\"22.0\" style=\"fill:#c8c8c8;stroke:#191511;stroke-width:.8\"/><line class=\"source52-u4-p43-m5-seam\" x1=\"406.9\" y1=\"65.3\" x2=\"406.9\" y2=\"87.3\" style=\"stroke:#191511;stroke-width:1\"/><rect class=\"source52-u4-p43-m5-overlap\" x=\"403.9\" y=\"65.3\" width=\"6\" height=\"22.0\" style=\"fill:#c8c8c8;stroke:#191511;stroke-width:.8\"/></g></svg></div>",
          "answer": "36cm",
          "solution": "<div data-source-answer=\"5-2-u4-e1-mission-5-original\"><p>고리에서는 마지막 장과 첫 장도 겹치므로 겹친 곳은 12곳입니다. 따라서 3.5×12−0.5×12=42−6=<b>36cm</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-mission-5-original\" data-pool-index=\"1\"><p>길이가 4.2cm인 종이테이프 10장을 0.7cm씩 겹치게 일렬로 길게 이어서 고리 모양의 띠를 하나 만들었다. 띠의 길이는 얼마인가?</p><svg class=\"source52-u4-p43-m5-diagram\" viewBox=\"0 0 520 118\" role=\"img\" aria-label=\"길이 4.2센티미터인 종이테이프를 0.7센티미터씩 겹쳐 이은 띠와, 그 띠로 만든 고리, 이음 일부만 표시\"><g class=\"source52-u4-p43-m5-strip\"><path d=\"M16 60H140V73H16Z\" class=\"source52-u4-p43-m5-piece\" style=\"fill:#fff;stroke:#191511;stroke-width:1.2\"/><path d=\"M122 60H246V73H122Z\" class=\"source52-u4-p43-m5-piece\" style=\"fill:#fff;stroke:#191511;stroke-width:1.2\"/><path d=\"M228 60H352V73H228Z\" class=\"source52-u4-p43-m5-piece\" style=\"fill:#fff;stroke:#191511;stroke-width:1.2\"/><path d=\"M122 60H140V73H122Z\" class=\"source52-u4-p43-m5-overlap-block\" style=\"fill:#c8c8c8;stroke:#191511;stroke-width:1\"/><path d=\"M228 60H246V73H228Z\" class=\"source52-u4-p43-m5-overlap-block\" style=\"fill:#c8c8c8;stroke:#191511;stroke-width:1\"/><path class=\"dimension-arc\" d=\"M16 58 Q78 32 140 58\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><text x=\"78\" y=\"42\" text-anchor=\"middle\" class=\"source52-u4-p43-m5-label\" style=\"font-size:18px\">4.2cm</text><path class=\"dimension-arc\" d=\"M122 75 Q131 89 140 75\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><path class=\"dimension-arc\" d=\"M228 75 Q237 89 246 75\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><text x=\"131\" y=\"103\" text-anchor=\"middle\" class=\"source52-u4-p43-m5-overlap-label\" style=\"font-size:18px\">0.7cm</text><text x=\"237\" y=\"103\" text-anchor=\"middle\" class=\"source52-u4-p43-m5-overlap-label\" style=\"font-size:18px\">0.7cm</text><text x=\"368\" y=\"71\" text-anchor=\"middle\" class=\"source52-u4-p43-m5-dots\" style=\"fill:#191511\">···</text><path d=\"M372 62H384V57L394 66.5L384 76V71H372Z\" style=\"fill:#9a9a9a\"/></g><g class=\"source52-u4-p43-m5-ring\"><path d=\"M403 80A52 19 0 0 1 507 80\" style=\"fill:none;stroke:#191511;stroke-width:1\"/><path d=\"M403 58A52 19 0 0 0 507 58V80A52 19 0 0 1 403 80Z\" style=\"fill:#fff;stroke:#191511;stroke-width:1.2\"/><ellipse cx=\"455\" cy=\"58\" rx=\"52\" ry=\"19\" style=\"fill:none;stroke:#191511;stroke-width:1.2\"/><line class=\"source52-u4-p43-m5-seam\" x1=\"493.0\" y1=\"71.0\" x2=\"493.0\" y2=\"93.0\" style=\"stroke:#191511;stroke-width:1\"/><rect class=\"source52-u4-p43-m5-overlap\" x=\"490.0\" y=\"71.0\" width=\"6\" height=\"22.0\" style=\"fill:#c8c8c8;stroke:#191511;stroke-width:.8\"/><line class=\"source52-u4-p43-m5-seam\" x1=\"445.7\" y1=\"76.7\" x2=\"445.7\" y2=\"98.7\" style=\"stroke:#191511;stroke-width:1\"/><rect class=\"source52-u4-p43-m5-overlap\" x=\"442.7\" y=\"76.7\" width=\"6\" height=\"22.0\" style=\"fill:#c8c8c8;stroke:#191511;stroke-width:.8\"/><line class=\"source52-u4-p43-m5-seam\" x1=\"406.9\" y1=\"65.3\" x2=\"406.9\" y2=\"87.3\" style=\"stroke:#191511;stroke-width:1\"/><rect class=\"source52-u4-p43-m5-overlap\" x=\"403.9\" y=\"65.3\" width=\"6\" height=\"22.0\" style=\"fill:#c8c8c8;stroke:#191511;stroke-width:.8\"/></g></svg></div>",
          "answer": "35cm",
          "solution": "<div data-source-answer=\"5-2-u4-e1-mission-5-original\"><p>고리에서는 마지막 장과 첫 장도 겹치므로 겹친 곳은 10곳입니다. 따라서 4.2×10−0.7×10=42−7=<b>35cm</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-mission-5-original\" data-pool-index=\"2\"><p>길이가 3.2cm인 종이테이프 15장을 0.4cm씩 겹치게 일렬로 길게 이어서 고리 모양의 띠를 하나 만들었다. 띠의 길이는 얼마인가?</p><svg class=\"source52-u4-p43-m5-diagram\" viewBox=\"0 0 520 118\" role=\"img\" aria-label=\"길이 3.2센티미터인 종이테이프를 0.4센티미터씩 겹쳐 이은 띠와, 그 띠로 만든 고리, 이음 일부만 표시\"><g class=\"source52-u4-p43-m5-strip\"><path d=\"M16 60H140V73H16Z\" class=\"source52-u4-p43-m5-piece\" style=\"fill:#fff;stroke:#191511;stroke-width:1.2\"/><path d=\"M122 60H246V73H122Z\" class=\"source52-u4-p43-m5-piece\" style=\"fill:#fff;stroke:#191511;stroke-width:1.2\"/><path d=\"M228 60H352V73H228Z\" class=\"source52-u4-p43-m5-piece\" style=\"fill:#fff;stroke:#191511;stroke-width:1.2\"/><path d=\"M122 60H140V73H122Z\" class=\"source52-u4-p43-m5-overlap-block\" style=\"fill:#c8c8c8;stroke:#191511;stroke-width:1\"/><path d=\"M228 60H246V73H228Z\" class=\"source52-u4-p43-m5-overlap-block\" style=\"fill:#c8c8c8;stroke:#191511;stroke-width:1\"/><path class=\"dimension-arc\" d=\"M16 58 Q78 32 140 58\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><text x=\"78\" y=\"42\" text-anchor=\"middle\" class=\"source52-u4-p43-m5-label\" style=\"font-size:18px\">3.2cm</text><path class=\"dimension-arc\" d=\"M122 75 Q131 89 140 75\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><path class=\"dimension-arc\" d=\"M228 75 Q237 89 246 75\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><text x=\"131\" y=\"103\" text-anchor=\"middle\" class=\"source52-u4-p43-m5-overlap-label\" style=\"font-size:18px\">0.4cm</text><text x=\"237\" y=\"103\" text-anchor=\"middle\" class=\"source52-u4-p43-m5-overlap-label\" style=\"font-size:18px\">0.4cm</text><text x=\"368\" y=\"71\" text-anchor=\"middle\" class=\"source52-u4-p43-m5-dots\" style=\"fill:#191511\">···</text><path d=\"M372 62H384V57L394 66.5L384 76V71H372Z\" style=\"fill:#9a9a9a\"/></g><g class=\"source52-u4-p43-m5-ring\"><path d=\"M403 80A52 19 0 0 1 507 80\" style=\"fill:none;stroke:#191511;stroke-width:1\"/><path d=\"M403 58A52 19 0 0 0 507 58V80A52 19 0 0 1 403 80Z\" style=\"fill:#fff;stroke:#191511;stroke-width:1.2\"/><ellipse cx=\"455\" cy=\"58\" rx=\"52\" ry=\"19\" style=\"fill:none;stroke:#191511;stroke-width:1.2\"/><line class=\"source52-u4-p43-m5-seam\" x1=\"493.0\" y1=\"71.0\" x2=\"493.0\" y2=\"93.0\" style=\"stroke:#191511;stroke-width:1\"/><rect class=\"source52-u4-p43-m5-overlap\" x=\"490.0\" y=\"71.0\" width=\"6\" height=\"22.0\" style=\"fill:#c8c8c8;stroke:#191511;stroke-width:.8\"/><line class=\"source52-u4-p43-m5-seam\" x1=\"445.7\" y1=\"76.7\" x2=\"445.7\" y2=\"98.7\" style=\"stroke:#191511;stroke-width:1\"/><rect class=\"source52-u4-p43-m5-overlap\" x=\"442.7\" y=\"76.7\" width=\"6\" height=\"22.0\" style=\"fill:#c8c8c8;stroke:#191511;stroke-width:.8\"/><line class=\"source52-u4-p43-m5-seam\" x1=\"406.9\" y1=\"65.3\" x2=\"406.9\" y2=\"87.3\" style=\"stroke:#191511;stroke-width:1\"/><rect class=\"source52-u4-p43-m5-overlap\" x=\"403.9\" y=\"65.3\" width=\"6\" height=\"22.0\" style=\"fill:#c8c8c8;stroke:#191511;stroke-width:.8\"/></g></svg></div>",
          "answer": "42cm",
          "solution": "<div data-source-answer=\"5-2-u4-e1-mission-5-original\"><p>고리에서는 마지막 장과 첫 장도 겹치므로 겹친 곳은 15곳입니다. 따라서 3.2×15−0.4×15=48−6=<b>42cm</b>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-mission-5-original\" data-pool-index=\"0\"><p>길이가 6.75cm인 종이테이프 24장을 0.85cm씩 겹치게 일렬로 길게 이어서 고리 모양의 띠를 하나 만들었다. 띠의 길이는 얼마인가?</p><svg class=\"source52-u4-p43-m5-diagram\" viewBox=\"0 0 520 118\" role=\"img\" aria-label=\"길이 6.75센티미터인 종이테이프를 0.85센티미터씩 겹쳐 이은 띠와, 그 띠로 만든 고리, 이음 일부만 표시\"><g class=\"source52-u4-p43-m5-strip\"><path d=\"M16 60H140V73H16Z\" class=\"source52-u4-p43-m5-piece\" style=\"fill:#fff;stroke:#191511;stroke-width:1.2\"/><path d=\"M122 60H246V73H122Z\" class=\"source52-u4-p43-m5-piece\" style=\"fill:#fff;stroke:#191511;stroke-width:1.2\"/><path d=\"M228 60H352V73H228Z\" class=\"source52-u4-p43-m5-piece\" style=\"fill:#fff;stroke:#191511;stroke-width:1.2\"/><path d=\"M122 60H140V73H122Z\" class=\"source52-u4-p43-m5-overlap-block\" style=\"fill:#c8c8c8;stroke:#191511;stroke-width:1\"/><path d=\"M228 60H246V73H228Z\" class=\"source52-u4-p43-m5-overlap-block\" style=\"fill:#c8c8c8;stroke:#191511;stroke-width:1\"/><path class=\"dimension-arc\" d=\"M16 58 Q78 32 140 58\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><text x=\"78\" y=\"42\" text-anchor=\"middle\" class=\"source52-u4-p43-m5-label\" style=\"font-size:18px\">6.75cm</text><path class=\"dimension-arc\" d=\"M122 75 Q131 89 140 75\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><path class=\"dimension-arc\" d=\"M228 75 Q237 89 246 75\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><text x=\"131\" y=\"103\" text-anchor=\"middle\" class=\"source52-u4-p43-m5-overlap-label\" style=\"font-size:18px\">0.85cm</text><text x=\"237\" y=\"103\" text-anchor=\"middle\" class=\"source52-u4-p43-m5-overlap-label\" style=\"font-size:18px\">0.85cm</text><text x=\"368\" y=\"71\" text-anchor=\"middle\" class=\"source52-u4-p43-m5-dots\" style=\"fill:#191511\">···</text><path d=\"M372 62H384V57L394 66.5L384 76V71H372Z\" style=\"fill:#9a9a9a\"/></g><g class=\"source52-u4-p43-m5-ring\"><path d=\"M403 80A52 19 0 0 1 507 80\" style=\"fill:none;stroke:#191511;stroke-width:1\"/><path d=\"M403 58A52 19 0 0 0 507 58V80A52 19 0 0 1 403 80Z\" style=\"fill:#fff;stroke:#191511;stroke-width:1.2\"/><ellipse cx=\"455\" cy=\"58\" rx=\"52\" ry=\"19\" style=\"fill:none;stroke:#191511;stroke-width:1.2\"/><line class=\"source52-u4-p43-m5-seam\" x1=\"493.0\" y1=\"71.0\" x2=\"493.0\" y2=\"93.0\" style=\"stroke:#191511;stroke-width:1\"/><rect class=\"source52-u4-p43-m5-overlap\" x=\"490.0\" y=\"71.0\" width=\"6\" height=\"22.0\" style=\"fill:#c8c8c8;stroke:#191511;stroke-width:.8\"/><line class=\"source52-u4-p43-m5-seam\" x1=\"445.7\" y1=\"76.7\" x2=\"445.7\" y2=\"98.7\" style=\"stroke:#191511;stroke-width:1\"/><rect class=\"source52-u4-p43-m5-overlap\" x=\"442.7\" y=\"76.7\" width=\"6\" height=\"22.0\" style=\"fill:#c8c8c8;stroke:#191511;stroke-width:.8\"/><line class=\"source52-u4-p43-m5-seam\" x1=\"406.9\" y1=\"65.3\" x2=\"406.9\" y2=\"87.3\" style=\"stroke:#191511;stroke-width:1\"/><rect class=\"source52-u4-p43-m5-overlap\" x=\"403.9\" y=\"65.3\" width=\"6\" height=\"22.0\" style=\"fill:#c8c8c8;stroke:#191511;stroke-width:.8\"/></g></svg></div>",
          "answer": "141.6cm",
          "solution": "<div data-source-answer=\"5-2-u4-e1-mission-5-original\"><p>고리에서는 마지막 장과 첫 장도 겹치므로 겹친 곳은 24곳입니다. 따라서 6.75×24−0.85×24=162−20.4=<b>141.6cm</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-mission-5-original\" data-pool-index=\"1\"><p>길이가 8.35cm인 종이테이프 18장을 1.25cm씩 겹치게 일렬로 길게 이어서 고리 모양의 띠를 하나 만들었다. 띠의 길이는 얼마인가?</p><svg class=\"source52-u4-p43-m5-diagram\" viewBox=\"0 0 520 118\" role=\"img\" aria-label=\"길이 8.35센티미터인 종이테이프를 1.25센티미터씩 겹쳐 이은 띠와, 그 띠로 만든 고리, 이음 일부만 표시\"><g class=\"source52-u4-p43-m5-strip\"><path d=\"M16 60H140V73H16Z\" class=\"source52-u4-p43-m5-piece\" style=\"fill:#fff;stroke:#191511;stroke-width:1.2\"/><path d=\"M122 60H246V73H122Z\" class=\"source52-u4-p43-m5-piece\" style=\"fill:#fff;stroke:#191511;stroke-width:1.2\"/><path d=\"M228 60H352V73H228Z\" class=\"source52-u4-p43-m5-piece\" style=\"fill:#fff;stroke:#191511;stroke-width:1.2\"/><path d=\"M122 60H140V73H122Z\" class=\"source52-u4-p43-m5-overlap-block\" style=\"fill:#c8c8c8;stroke:#191511;stroke-width:1\"/><path d=\"M228 60H246V73H228Z\" class=\"source52-u4-p43-m5-overlap-block\" style=\"fill:#c8c8c8;stroke:#191511;stroke-width:1\"/><path class=\"dimension-arc\" d=\"M16 58 Q78 32 140 58\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><text x=\"78\" y=\"42\" text-anchor=\"middle\" class=\"source52-u4-p43-m5-label\" style=\"font-size:18px\">8.35cm</text><path class=\"dimension-arc\" d=\"M122 75 Q131 89 140 75\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><path class=\"dimension-arc\" d=\"M228 75 Q237 89 246 75\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><text x=\"131\" y=\"103\" text-anchor=\"middle\" class=\"source52-u4-p43-m5-overlap-label\" style=\"font-size:18px\">1.25cm</text><text x=\"237\" y=\"103\" text-anchor=\"middle\" class=\"source52-u4-p43-m5-overlap-label\" style=\"font-size:18px\">1.25cm</text><text x=\"368\" y=\"71\" text-anchor=\"middle\" class=\"source52-u4-p43-m5-dots\" style=\"fill:#191511\">···</text><path d=\"M372 62H384V57L394 66.5L384 76V71H372Z\" style=\"fill:#9a9a9a\"/></g><g class=\"source52-u4-p43-m5-ring\"><path d=\"M403 80A52 19 0 0 1 507 80\" style=\"fill:none;stroke:#191511;stroke-width:1\"/><path d=\"M403 58A52 19 0 0 0 507 58V80A52 19 0 0 1 403 80Z\" style=\"fill:#fff;stroke:#191511;stroke-width:1.2\"/><ellipse cx=\"455\" cy=\"58\" rx=\"52\" ry=\"19\" style=\"fill:none;stroke:#191511;stroke-width:1.2\"/><line class=\"source52-u4-p43-m5-seam\" x1=\"493.0\" y1=\"71.0\" x2=\"493.0\" y2=\"93.0\" style=\"stroke:#191511;stroke-width:1\"/><rect class=\"source52-u4-p43-m5-overlap\" x=\"490.0\" y=\"71.0\" width=\"6\" height=\"22.0\" style=\"fill:#c8c8c8;stroke:#191511;stroke-width:.8\"/><line class=\"source52-u4-p43-m5-seam\" x1=\"445.7\" y1=\"76.7\" x2=\"445.7\" y2=\"98.7\" style=\"stroke:#191511;stroke-width:1\"/><rect class=\"source52-u4-p43-m5-overlap\" x=\"442.7\" y=\"76.7\" width=\"6\" height=\"22.0\" style=\"fill:#c8c8c8;stroke:#191511;stroke-width:.8\"/><line class=\"source52-u4-p43-m5-seam\" x1=\"406.9\" y1=\"65.3\" x2=\"406.9\" y2=\"87.3\" style=\"stroke:#191511;stroke-width:1\"/><rect class=\"source52-u4-p43-m5-overlap\" x=\"403.9\" y=\"65.3\" width=\"6\" height=\"22.0\" style=\"fill:#c8c8c8;stroke:#191511;stroke-width:.8\"/></g></svg></div>",
          "answer": "127.8cm",
          "solution": "<div data-source-answer=\"5-2-u4-e1-mission-5-original\"><p>고리에서는 마지막 장과 첫 장도 겹치므로 겹친 곳은 18곳입니다. 따라서 8.35×18−1.25×18=150.3−22.5=<b>127.8cm</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-mission-5-original\" data-pool-index=\"2\"><p>길이가 5.95cm인 종이테이프 32장을 0.65cm씩 겹치게 일렬로 길게 이어서 고리 모양의 띠를 하나 만들었다. 띠의 길이는 얼마인가?</p><svg class=\"source52-u4-p43-m5-diagram\" viewBox=\"0 0 520 118\" role=\"img\" aria-label=\"길이 5.95센티미터인 종이테이프를 0.65센티미터씩 겹쳐 이은 띠와, 그 띠로 만든 고리, 이음 일부만 표시\"><g class=\"source52-u4-p43-m5-strip\"><path d=\"M16 60H140V73H16Z\" class=\"source52-u4-p43-m5-piece\" style=\"fill:#fff;stroke:#191511;stroke-width:1.2\"/><path d=\"M122 60H246V73H122Z\" class=\"source52-u4-p43-m5-piece\" style=\"fill:#fff;stroke:#191511;stroke-width:1.2\"/><path d=\"M228 60H352V73H228Z\" class=\"source52-u4-p43-m5-piece\" style=\"fill:#fff;stroke:#191511;stroke-width:1.2\"/><path d=\"M122 60H140V73H122Z\" class=\"source52-u4-p43-m5-overlap-block\" style=\"fill:#c8c8c8;stroke:#191511;stroke-width:1\"/><path d=\"M228 60H246V73H228Z\" class=\"source52-u4-p43-m5-overlap-block\" style=\"fill:#c8c8c8;stroke:#191511;stroke-width:1\"/><path class=\"dimension-arc\" d=\"M16 58 Q78 32 140 58\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><text x=\"78\" y=\"42\" text-anchor=\"middle\" class=\"source52-u4-p43-m5-label\" style=\"font-size:18px\">5.95cm</text><path class=\"dimension-arc\" d=\"M122 75 Q131 89 140 75\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><path class=\"dimension-arc\" d=\"M228 75 Q237 89 246 75\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><text x=\"131\" y=\"103\" text-anchor=\"middle\" class=\"source52-u4-p43-m5-overlap-label\" style=\"font-size:18px\">0.65cm</text><text x=\"237\" y=\"103\" text-anchor=\"middle\" class=\"source52-u4-p43-m5-overlap-label\" style=\"font-size:18px\">0.65cm</text><text x=\"368\" y=\"71\" text-anchor=\"middle\" class=\"source52-u4-p43-m5-dots\" style=\"fill:#191511\">···</text><path d=\"M372 62H384V57L394 66.5L384 76V71H372Z\" style=\"fill:#9a9a9a\"/></g><g class=\"source52-u4-p43-m5-ring\"><path d=\"M403 80A52 19 0 0 1 507 80\" style=\"fill:none;stroke:#191511;stroke-width:1\"/><path d=\"M403 58A52 19 0 0 0 507 58V80A52 19 0 0 1 403 80Z\" style=\"fill:#fff;stroke:#191511;stroke-width:1.2\"/><ellipse cx=\"455\" cy=\"58\" rx=\"52\" ry=\"19\" style=\"fill:none;stroke:#191511;stroke-width:1.2\"/><line class=\"source52-u4-p43-m5-seam\" x1=\"493.0\" y1=\"71.0\" x2=\"493.0\" y2=\"93.0\" style=\"stroke:#191511;stroke-width:1\"/><rect class=\"source52-u4-p43-m5-overlap\" x=\"490.0\" y=\"71.0\" width=\"6\" height=\"22.0\" style=\"fill:#c8c8c8;stroke:#191511;stroke-width:.8\"/><line class=\"source52-u4-p43-m5-seam\" x1=\"445.7\" y1=\"76.7\" x2=\"445.7\" y2=\"98.7\" style=\"stroke:#191511;stroke-width:1\"/><rect class=\"source52-u4-p43-m5-overlap\" x=\"442.7\" y=\"76.7\" width=\"6\" height=\"22.0\" style=\"fill:#c8c8c8;stroke:#191511;stroke-width:.8\"/><line class=\"source52-u4-p43-m5-seam\" x1=\"406.9\" y1=\"65.3\" x2=\"406.9\" y2=\"87.3\" style=\"stroke:#191511;stroke-width:1\"/><rect class=\"source52-u4-p43-m5-overlap\" x=\"403.9\" y=\"65.3\" width=\"6\" height=\"22.0\" style=\"fill:#c8c8c8;stroke:#191511;stroke-width:.8\"/></g></svg></div>",
          "answer": "169.6cm",
          "solution": "<div data-source-answer=\"5-2-u4-e1-mission-5-original\"><p>고리에서는 마지막 장과 첫 장도 겹치므로 겹친 곳은 32곳입니다. 따라서 5.95×32−0.65×32=190.4−20.8=<b>169.6cm</b>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-e1-mission-6-original": {
      "easy": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-mission-6-original\" data-pool-index=\"0\"><p>24로 나눈 몫을 반올림하여 소수 첫째 자리까지 나타내면 3.4가 되는 자연수들이 있다. 이 자연수들을 모두 더하면 얼마인가?</p></div>",
          "answer": "163",
          "solution": "<div data-source-answer=\"5-2-u4-e1-mission-6-original\"><p>자연수를 □라 하면 3.35≤□÷24&lt;3.45입니다. 따라서 80.4≤□&lt;82.8이므로 □는 81, 82입니다.</p><p>합은 81+82=<b>163</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-mission-6-original\" data-pool-index=\"1\"><p>30으로 나눈 몫을 반올림하여 소수 첫째 자리까지 나타내면 2.6이 되는 자연수들이 있다. 이 자연수들을 모두 더하면 얼마인가?</p></div>",
          "answer": "234",
          "solution": "<div data-source-answer=\"5-2-u4-e1-mission-6-original\"><p>자연수를 □라 하면 2.55≤□÷30&lt;2.65입니다. 따라서 76.5≤□&lt;79.5이므로 □는 77, 78, 79입니다.</p><p>합은 77+78+79=<b>234</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-mission-6-original\" data-pool-index=\"2\"><p>18로 나눈 몫을 반올림하여 소수 첫째 자리까지 나타내면 4.7이 되는 자연수들이 있다. 이 자연수들을 모두 더하면 얼마인가?</p></div>",
          "answer": "169",
          "solution": "<div data-source-answer=\"5-2-u4-e1-mission-6-original\"><p>자연수를 □라 하면 4.65≤□÷18&lt;4.75입니다. 따라서 83.7≤□&lt;85.5이므로 □는 84, 85입니다.</p><p>합은 84+85=<b>169</b>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-mission-6-original\" data-pool-index=\"0\"><p>87로 나눈 몫을 반올림하여 소수 첫째 자리까지 나타내면 2.8이 되는 자연수들이 있다. 이 자연수들을 모두 더하면 얼마인가?</p></div>",
          "answer": "1948",
          "solution": "<div data-source-answer=\"5-2-u4-e1-mission-6-original\"><p>자연수를 □라 하면 2.75≤□÷87&lt;2.85입니다. 따라서 239.25≤□&lt;247.95이므로 □는 240, 241, 242, 243, 244, 245, 246, 247입니다.</p><p>합은 240+241+242+243+244+245+246+247=<b>1948</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-mission-6-original\" data-pool-index=\"1\"><p>96으로 나눈 몫을 반올림하여 소수 첫째 자리까지 나타내면 1.7이 되는 자연수들이 있다. 이 자연수들을 모두 더하면 얼마인가?</p></div>",
          "answer": "1467",
          "solution": "<div data-source-answer=\"5-2-u4-e1-mission-6-original\"><p>자연수를 □라 하면 1.65≤□÷96&lt;1.75입니다. 따라서 158.4≤□&lt;168이므로 □는 159, 160, 161, 162, 163, 164, 165, 166, 167입니다.</p><p>합은 159+160+161+162+163+164+165+166+167=<b>1467</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e1-mission-6-original\" data-pool-index=\"2\"><p>118로 나눈 몫을 반올림하여 소수 첫째 자리까지 나타내면 3.2가 되는 자연수들이 있다. 이 자연수들을 모두 더하면 얼마인가?</p></div>",
          "answer": "4530",
          "solution": "<div data-source-answer=\"5-2-u4-e1-mission-6-original\"><p>자연수를 □라 하면 3.15≤□÷118&lt;3.25입니다. 따라서 371.7≤□&lt;383.5이므로 □는 372, 373, 374, 375, 376, 377, 378, 379, 380, 381, 382, 383입니다.</p><p>합은 372+373+374+375+376+377+378+379+380+381+382+383=<b>4530</b>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-e2-example-1-original": {
      "easy": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-example-1-original\" data-pool-index=\"0\"><p>417×6=2502를 이용하여 다음 식을 만족하는 ㉠, ㉡, ㉢, ㉣의 값을 각각 구하여라.</p><p>4.17×6=㉠,　4.17×㉡=250.2</p><p>0.417×㉢=0.2502,　㉣×0.00006=0.02502</p></div>",
          "answer": "㉠=25.02, ㉡=60, ㉢=0.6, ㉣=417",
          "solution": "<div data-source-answer=\"5-2-u4-e2-example-1-original\"><p>417×6=2502에서 소수점의 위치를 고려하면 4.17×6=25.02입니다. 나머지 식은 각각 4.17×60=250.2, 0.417×0.6=0.2502, 417×0.00006=0.02502입니다.</p><p>따라서 <b>㉠=25.02, ㉡=60, ㉢=0.6, ㉣=417</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-example-1-original\" data-pool-index=\"1\"><p>258×7=1806을 이용하여 다음 식을 만족하는 ㉠, ㉡, ㉢, ㉣의 값을 각각 구하여라.</p><p>2.58×7=㉠,　2.58×㉡=180.6</p><p>0.258×㉢=0.1806,　㉣×0.00007=0.01806</p></div>",
          "answer": "㉠=18.06, ㉡=70, ㉢=0.7, ㉣=258",
          "solution": "<div data-source-answer=\"5-2-u4-e2-example-1-original\"><p>258×7=1806에서 소수점의 위치를 고려하면 2.58×7=18.06입니다. 나머지 식은 각각 2.58×70=180.6, 0.258×0.7=0.1806, 258×0.00007=0.01806입니다.</p><p>따라서 <b>㉠=18.06, ㉡=70, ㉢=0.7, ㉣=258</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-example-1-original\" data-pool-index=\"2\"><p>639×4=2556을 이용하여 다음 식을 만족하는 ㉠, ㉡, ㉢, ㉣의 값을 각각 구하여라.</p><p>6.39×4=㉠,　6.39×㉡=255.6</p><p>0.639×㉢=0.2556,　㉣×0.00004=0.02556</p></div>",
          "answer": "㉠=25.56, ㉡=40, ㉢=0.4, ㉣=639",
          "solution": "<div data-source-answer=\"5-2-u4-e2-example-1-original\"><p>639×4=2556에서 소수점의 위치를 고려하면 6.39×4=25.56입니다. 나머지 식은 각각 6.39×40=255.6, 0.639×0.4=0.2556, 639×0.00004=0.02556입니다.</p><p>따라서 <b>㉠=25.56, ㉡=40, ㉢=0.4, ㉣=639</b>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-example-1-original\" data-pool-index=\"0\"><p>519×473=245487을 이용하여 다음 식을 만족하는 ㉠, ㉡, ㉢, ㉣의 값을 각각 구하여라.</p><p>5.19×473=㉠,　5.19×㉡=24548.7</p><p>0.519×㉢=24.5487,　㉣×0.00473=2.45487</p></div>",
          "answer": "㉠=2454.87, ㉡=4730, ㉢=47.3, ㉣=519",
          "solution": "<div data-source-answer=\"5-2-u4-e2-example-1-original\"><p>519×473=245487에서 소수점의 위치를 고려하면 5.19×473=2454.87입니다. 나머지 식은 각각 5.19×4730=24548.7, 0.519×47.3=24.5487, 519×0.00473=2.45487입니다.</p><p>따라서 <b>㉠=2454.87, ㉡=4730, ㉢=47.3, ㉣=519</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-example-1-original\" data-pool-index=\"1\"><p>362×758=274396을 이용하여 다음 식을 만족하는 ㉠, ㉡, ㉢, ㉣의 값을 각각 구하여라.</p><p>3.62×758=㉠,　3.62×㉡=27439.6</p><p>0.362×㉢=27.4396,　㉣×0.00758=2.74396</p></div>",
          "answer": "㉠=2743.96, ㉡=7580, ㉢=75.8, ㉣=362",
          "solution": "<div data-source-answer=\"5-2-u4-e2-example-1-original\"><p>362×758=274396에서 소수점의 위치를 고려하면 3.62×758=2743.96입니다. 나머지 식은 각각 3.62×7580=27439.6, 0.362×75.8=27.4396, 362×0.00758=2.74396입니다.</p><p>따라서 <b>㉠=2743.96, ㉡=7580, ㉢=75.8, ㉣=362</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-example-1-original\" data-pool-index=\"2\"><p>874×296=258704를 이용하여 다음 식을 만족하는 ㉠, ㉡, ㉢, ㉣의 값을 각각 구하여라.</p><p>8.74×296=㉠,　8.74×㉡=25870.4</p><p>0.874×㉢=25.8704,　㉣×0.00296=2.58704</p></div>",
          "answer": "㉠=2587.04, ㉡=2960, ㉢=29.6, ㉣=874",
          "solution": "<div data-source-answer=\"5-2-u4-e2-example-1-original\"><p>874×296=258704에서 소수점의 위치를 고려하면 8.74×296=2587.04입니다. 나머지 식은 각각 8.74×2960=25870.4, 0.874×29.6=25.8704, 874×0.00296=2.58704입니다.</p><p>따라서 <b>㉠=2587.04, ㉡=2960, ㉢=29.6, ㉣=874</b>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-e2-example-2-original": {
      "easy": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-example-2-original\" data-pool-index=\"0\"><p>12로 나눈 몫을 반올림하여 소수 첫째 자리까지 나타내면 2.8이 되는 수의 범위를 구하여라.</p></div>",
          "answer": "33 이상 34.2 미만",
          "solution": "<div data-source-answer=\"5-2-u4-e2-example-2-original\"><p>구하는 수를 □라 하면 2.75≤□÷12&lt;2.85입니다. 12가 양수이므로 각 부분에 곱하면 33≤□&lt;34.2입니다.</p><p>따라서 <b>33 이상 34.2 미만</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-example-2-original\" data-pool-index=\"1\"><p>15로 나눈 몫을 반올림하여 소수 첫째 자리까지 나타내면 4.6이 되는 수의 범위를 구하여라.</p></div>",
          "answer": "68.25 이상 69.75 미만",
          "solution": "<div data-source-answer=\"5-2-u4-e2-example-2-original\"><p>구하는 수를 □라 하면 4.55≤□÷15&lt;4.65입니다. 15가 양수이므로 각 부분에 곱하면 68.25≤□&lt;69.75입니다.</p><p>따라서 <b>68.25 이상 69.75 미만</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-example-2-original\" data-pool-index=\"2\"><p>25로 나눈 몫을 반올림하여 소수 첫째 자리까지 나타내면 1.7이 되는 수의 범위를 구하여라.</p></div>",
          "answer": "41.25 이상 43.75 미만",
          "solution": "<div data-source-answer=\"5-2-u4-e2-example-2-original\"><p>구하는 수를 □라 하면 1.65≤□÷25&lt;1.75입니다. 25가 양수이므로 각 부분에 곱하면 41.25≤□&lt;43.75입니다.</p><p>따라서 <b>41.25 이상 43.75 미만</b>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-example-2-original\" data-pool-index=\"0\"><p>12.35로 나눈 몫을 반올림하여 소수 첫째 자리까지 나타내면 2.6이 되는 수의 범위를 구하여라.</p></div>",
          "answer": "31.4925 이상 32.7275 미만",
          "solution": "<div data-source-answer=\"5-2-u4-e2-example-2-original\"><p>구하는 수를 □라 하면 2.55≤□÷12.35&lt;2.65입니다. 12.35가 양수이므로 각 부분에 곱하면 31.4925≤□&lt;32.7275입니다.</p><p>따라서 <b>31.4925 이상 32.7275 미만</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-example-2-original\" data-pool-index=\"1\"><p>24.75로 나눈 몫을 반올림하여 소수 첫째 자리까지 나타내면 3.2가 되는 수의 범위를 구하여라.</p></div>",
          "answer": "77.9625 이상 80.4375 미만",
          "solution": "<div data-source-answer=\"5-2-u4-e2-example-2-original\"><p>구하는 수를 □라 하면 3.15≤□÷24.75&lt;3.25입니다. 24.75가 양수이므로 각 부분에 곱하면 77.9625≤□&lt;80.4375입니다.</p><p>따라서 <b>77.9625 이상 80.4375 미만</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-example-2-original\" data-pool-index=\"2\"><p>8.65로 나눈 몫을 반올림하여 소수 첫째 자리까지 나타내면 5.4가 되는 수의 범위를 구하여라.</p></div>",
          "answer": "46.2775 이상 47.1425 미만",
          "solution": "<div data-source-answer=\"5-2-u4-e2-example-2-original\"><p>구하는 수를 □라 하면 5.35≤□÷8.65&lt;5.45입니다. 8.65가 양수이므로 각 부분에 곱하면 46.2775≤□&lt;47.1425입니다.</p><p>따라서 <b>46.2775 이상 47.1425 미만</b>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-e2-example-3-original": {
      "easy": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-example-3-original\" data-pool-index=\"0\"><p>다음 물음에 답하여라.</p><p>(1) 25에 0.7을 25번 곱하였을 때, 소수 25번째 자리의 수는 무엇인가?</p><p>(2) 0.06×0.07×0.08×0.09×0.1을 계산한 값은 소수 몇 자리 수인가?</p></div>",
          "answer": "(1) 5 (2) 소수 9자리",
          "solution": "<div data-source-answer=\"5-2-u4-e2-example-3-original\"><p>(1) 곱은 25×7²⁵÷10²⁵이므로 소수 25번째 자리 숫자는 정수 25×7²⁵의 일의 자리와 같습니다. 7의 거듭제곱의 일의 자리는 7, 9, 3, 1이 반복되고 25을 4로 나눈 나머지가 1이므로 7²⁵의 일의 자리는 7입니다. 25의 일의 자리 5와 곱한 5×7의 일의 자리인 <b>5</b>입니다.</p><p>(2) 곱은 6×7×8×9÷10⁹=3024÷10⁹입니다. 분자의 끝자리가 0이 아니므로 <b>소수 9자리</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-example-3-original\" data-pool-index=\"1\"><p>다음 물음에 답하여라.</p><p>(1) 18에 0.3을 18번 곱하였을 때, 소수 18번째 자리의 수는 무엇인가?</p><p>(2) 0.07×0.08×0.09×0.1을 계산한 값은 소수 몇 자리 수인가?</p></div>",
          "answer": "(1) 2 (2) 소수 7자리",
          "solution": "<div data-source-answer=\"5-2-u4-e2-example-3-original\"><p>(1) 곱은 18×3¹⁸÷10¹⁸이므로 소수 18번째 자리 숫자는 정수 18×3¹⁸의 일의 자리와 같습니다. 3의 거듭제곱의 일의 자리는 3, 9, 7, 1이 반복되고 18을 4로 나눈 나머지가 2이므로 3¹⁸의 일의 자리는 9입니다. 18의 일의 자리 8과 곱한 8×9의 일의 자리인 <b>2</b>입니다.</p><p>(2) 곱은 7×8×9÷10⁷=504÷10⁷입니다. 분자의 끝자리가 0이 아니므로 <b>소수 7자리</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-example-3-original\" data-pool-index=\"2\"><p>다음 물음에 답하여라.</p><p>(1) 34에 0.9를 34번 곱하였을 때, 소수 34번째 자리의 수는 무엇인가?</p><p>(2) 0.08×0.09×0.1을 계산한 값은 소수 몇 자리 수인가?</p></div>",
          "answer": "(1) 4 (2) 소수 5자리",
          "solution": "<div data-source-answer=\"5-2-u4-e2-example-3-original\"><p>(1) 곱은 34×9³⁴÷10³⁴이므로 소수 34번째 자리 숫자는 정수 34×9³⁴의 일의 자리와 같습니다. 9의 거듭제곱의 일의 자리는 9, 1이 반복되고 34이 2의 배수이므로 9³⁴의 일의 자리는 1입니다. 34의 일의 자리 4와 곱한 4×1의 일의 자리인 <b>4</b>입니다.</p><p>(2) 곱은 8×9÷10⁵=72÷10⁵입니다. 분자의 끝자리가 0이 아니므로 <b>소수 5자리</b>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-example-3-original\" data-pool-index=\"0\"><p>다음 물음에 답하여라.</p><p>(1) 2027에 0.3을 2027번 곱하였을 때, 소수 2027번째 자리의 수는 무엇인가?</p><p>(2) 0.02×0.03×0.04×⋯×0.08×0.1을 계산한 값은 소수 몇 자리 수인가?</p></div>",
          "answer": "(1) 9 (2) 소수 14자리",
          "solution": "<div data-source-answer=\"5-2-u4-e2-example-3-original\"><p>(1) 곱은 2027×3²⁰²⁷÷10²⁰²⁷이므로 소수 2027번째 자리 숫자는 정수 2027×3²⁰²⁷의 일의 자리와 같습니다. 3의 거듭제곱의 일의 자리는 3, 9, 7, 1이 반복되고 2027을 4로 나눈 나머지가 3이므로 3²⁰²⁷의 일의 자리는 7입니다. 2027의 일의 자리 7과 곱한 7×7의 일의 자리인 <b>9</b>입니다.</p><p>(2) 곱은 2×3×4×5×6×7×8÷10¹⁵=40320÷10¹⁵입니다. 끝의 0 한 개를 약분하면 4032÷10¹⁴이므로 <b>소수 14자리</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-example-3-original\" data-pool-index=\"1\"><p>다음 물음에 답하여라.</p><p>(1) 2031에 0.7을 2031번 곱하였을 때, 소수 2031번째 자리의 수는 무엇인가?</p><p>(2) 0.03×0.04×0.05×⋯×0.09×0.1을 계산한 값은 소수 몇 자리 수인가?</p></div>",
          "answer": "(1) 3 (2) 소수 14자리",
          "solution": "<div data-source-answer=\"5-2-u4-e2-example-3-original\"><p>(1) 곱은 2031×7²⁰³¹÷10²⁰³¹이므로 소수 2031번째 자리 숫자는 정수 2031×7²⁰³¹의 일의 자리와 같습니다. 7의 거듭제곱의 일의 자리는 7, 9, 3, 1이 반복되고 2031을 4로 나눈 나머지가 3이므로 7²⁰³¹의 일의 자리는 3입니다. 2031의 일의 자리 1과 곱한 1×3의 일의 자리인 <b>3</b>입니다.</p><p>(2) 곱은 3×4×5×6×7×8×9÷10¹⁵=181440÷10¹⁵입니다. 끝의 0 한 개를 약분하면 18144÷10¹⁴이므로 <b>소수 14자리</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-example-3-original\" data-pool-index=\"2\"><p>다음 물음에 답하여라.</p><p>(1) 2036에 0.9를 2036번 곱하였을 때, 소수 2036번째 자리의 수는 무엇인가?</p><p>(2) 0.04×0.05×0.06×⋯×0.09×0.1을 계산한 값은 소수 몇 자리 수인가?</p></div>",
          "answer": "(1) 6 (2) 소수 12자리",
          "solution": "<div data-source-answer=\"5-2-u4-e2-example-3-original\"><p>(1) 곱은 2036×9²⁰³⁶÷10²⁰³⁶이므로 소수 2036번째 자리 숫자는 정수 2036×9²⁰³⁶의 일의 자리와 같습니다. 9의 거듭제곱의 일의 자리는 9, 1이 반복되고 2036이 2의 배수이므로 9²⁰³⁶의 일의 자리는 1입니다. 2036의 일의 자리 6과 곱한 6×1의 일의 자리인 <b>6</b>입니다.</p><p>(2) 곱은 4×5×6×7×8×9÷10¹³=60480÷10¹³입니다. 끝의 0 한 개를 약분하면 6048÷10¹²이므로 <b>소수 12자리</b>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-e2-example-4-original": {
      "easy": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-example-4-original\" data-pool-index=\"0\"><p>어떤 정사각형에서 가로를 1.5m, 세로를 0.5m 늘여 직사각형을 만들면, 넓이가 처음보다 12.75m² 더 늘어난다고 한다. 정사각형의 한 변의 길이는 몇 m인가?</p></div>",
          "answer": "6m",
          "solution": "<div data-source-answer=\"5-2-u4-e2-example-4-original\"><p>한 변을 □m라 하면 늘어난 넓이는 1.5×□+0.5×□+1.5×0.5=2×□+0.75입니다. 2×□+0.75=12.75이므로 2×□=12, □=<b>6m</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-example-4-original\" data-pool-index=\"1\"><p>어떤 정사각형에서 가로를 2.5m, 세로를 1.5m 늘여 직사각형을 만들면, 넓이가 처음보다 23.75m² 더 늘어난다고 한다. 정사각형의 한 변의 길이는 몇 m인가?</p></div>",
          "answer": "5m",
          "solution": "<div data-source-answer=\"5-2-u4-e2-example-4-original\"><p>한 변을 □m라 하면 늘어난 넓이는 2.5×□+1.5×□+2.5×1.5=4×□+3.75입니다. 4×□+3.75=23.75이므로 4×□=20, □=<b>5m</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-example-4-original\" data-pool-index=\"2\"><p>어떤 정사각형에서 가로를 3.5m, 세로를 0.5m 늘여 직사각형을 만들면, 넓이가 처음보다 29.75m² 더 늘어난다고 한다. 정사각형의 한 변의 길이는 몇 m인가?</p></div>",
          "answer": "7m",
          "solution": "<div data-source-answer=\"5-2-u4-e2-example-4-original\"><p>한 변을 □m라 하면 늘어난 넓이는 3.5×□+0.5×□+3.5×0.5=4×□+1.75입니다. 4×□+1.75=29.75이므로 4×□=28, □=<b>7m</b>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-example-4-original\" data-pool-index=\"0\"><p>어떤 정사각형에서 가로를 3.2m, 세로를 2.3m 늘여 직사각형을 만들면, 넓이가 처음보다 51.36m² 더 늘어난다고 한다. 정사각형의 한 변의 길이는 몇 m인가?</p></div>",
          "answer": "8m",
          "solution": "<div data-source-answer=\"5-2-u4-e2-example-4-original\"><p>한 변을 □m라 하면 늘어난 넓이는 3.2×□+2.3×□+3.2×2.3=5.5×□+7.36입니다. 5.5×□+7.36=51.36이므로 5.5×□=44, □=<b>8m</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-example-4-original\" data-pool-index=\"1\"><p>어떤 정사각형에서 가로를 4.8m, 세로를 2.7m 늘여 직사각형을 만들면, 넓이가 처음보다 57.96m² 더 늘어난다고 한다. 정사각형의 한 변의 길이는 몇 m인가?</p></div>",
          "answer": "6m",
          "solution": "<div data-source-answer=\"5-2-u4-e2-example-4-original\"><p>한 변을 □m라 하면 늘어난 넓이는 4.8×□+2.7×□+4.8×2.7=7.5×□+12.96입니다. 7.5×□+12.96=57.96이므로 7.5×□=45, □=<b>6m</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-example-4-original\" data-pool-index=\"2\"><p>어떤 정사각형에서 가로를 5.5m, 세로를 3.2m 늘여 직사각형을 만들면, 넓이가 처음보다 95.9m² 더 늘어난다고 한다. 정사각형의 한 변의 길이는 몇 m인가?</p></div>",
          "answer": "9m",
          "solution": "<div data-source-answer=\"5-2-u4-e2-example-4-original\"><p>한 변을 □m라 하면 늘어난 넓이는 5.5×□+3.2×□+5.5×3.2=8.7×□+17.6입니다. 8.7×□+17.6=95.9이므로 8.7×□=78.3, □=<b>9m</b>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-e2-exploration-original": {
      "easy": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-exploration-original\" data-pool-index=\"0\"><p>다음을 만족하는 한 자리 자연수 ㉠과 ㉡을 각각 구하여라.</p><p>0.76×0.524=0.39㉠2㉡</p></div>",
          "answer": "㉠=8, ㉡=4",
          "solution": "<div data-source-answer=\"5-2-u4-e2-exploration-original\"><p>76×524=39824입니다. 두 소수의 자리 수는 합하여 5자리이므로 곱은 0.39824입니다. 따라서 <b>㉠=8, ㉡=4</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-exploration-original\" data-pool-index=\"1\"><p>다음을 만족하는 한 자리 자연수 ㉠과 ㉡을 각각 구하여라.</p><p>0.47×0.278=0.1㉠06㉡</p></div>",
          "answer": "㉠=3, ㉡=6",
          "solution": "<div data-source-answer=\"5-2-u4-e2-exploration-original\"><p>47×278=13066입니다. 두 소수의 자리 수는 합하여 5자리이므로 곱은 0.13066입니다. 따라서 <b>㉠=3, ㉡=6</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-exploration-original\" data-pool-index=\"2\"><p>다음을 만족하는 한 자리 자연수 ㉠과 ㉡을 각각 구하여라.</p><p>0.59×0.934=0.55㉠0㉡</p></div>",
          "answer": "㉠=1, ㉡=6",
          "solution": "<div data-source-answer=\"5-2-u4-e2-exploration-original\"><p>59×934=55106입니다. 두 소수의 자리 수는 합하여 5자리이므로 곱은 0.55106입니다. 따라서 <b>㉠=1, ㉡=6</b>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-exploration-original\" data-pool-index=\"0\"><p>다음을 만족하는 한 자리 자연수 ㉠과 ㉡을 각각 구하여라.</p><p>0.75746×0.51606=0.390㉠94807㉡</p></div>",
          "answer": "㉠=8, ㉡=6",
          "solution": "<div data-source-answer=\"5-2-u4-e2-exploration-original\"><p>75746×51606=3908948076입니다. 두 소수의 자리 수는 합하여 10자리이므로 곱은 0.3908948076입니다. 따라서 <b>㉠=8, ㉡=6</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-exploration-original\" data-pool-index=\"1\"><p>다음을 만족하는 한 자리 자연수 ㉠과 ㉡을 각각 구하여라.</p><p>0.62637×0.28027=0.1755㉠2719㉡</p></div>",
          "answer": "㉠=5, ㉡=9",
          "solution": "<div data-source-answer=\"5-2-u4-e2-exploration-original\"><p>62637×28027=1755527199입니다. 두 소수의 자리 수는 합하여 10자리이므로 곱은 0.1755527199입니다. 따라서 <b>㉠=5, ㉡=9</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-exploration-original\" data-pool-index=\"2\"><p>다음을 만족하는 한 자리 자연수 ㉠과 ㉡을 각각 구하여라.</p><p>0.82244×0.18151=0.149㉠81084㉡</p></div>",
          "answer": "㉠=2, ㉡=4",
          "solution": "<div data-source-answer=\"5-2-u4-e2-exploration-original\"><p>82244×18151=1492810844입니다. 두 소수의 자리 수는 합하여 10자리이므로 곱은 0.1492810844입니다. 따라서 <b>㉠=2, ㉡=4</b>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-e2-mission-1-original": {
      "easy": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-mission-1-original\" data-pool-index=\"0\"><p>다음을 계산하여라.</p><p>(1) 2.5×3.2×1.6</p><p>(2) 4.35×2.8−1.35×2.8</p><p>(3) (30−14)×6.5+1.5×6.5</p><p>(4) (2.4×7.5−2.4×4.5)×0.5</p></div>",
          "answer": "(1) 12.8 (2) 8.4 (3) 113.75 (4) 3.6",
          "solution": "<div data-source-answer=\"5-2-u4-e2-mission-1-original\"><p>(1) 2.5×3.2×1.6=<b>12.8</b></p><p>(2) (4.35−1.35)×2.8=<b>8.4</b></p><p>(3) (16+1.5)×6.5=<b>113.75</b></p><p>(4) 2.4×(7.5−4.5)×0.5=<b>3.6</b></p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-mission-1-original\" data-pool-index=\"1\"><p>다음을 계산하여라.</p><p>(1) 4.5×1.6×2.5</p><p>(2) 6.72×3.5−2.72×3.5</p><p>(3) (40−18)×7.5+2.5×7.5</p><p>(4) (3.6×8.5−3.6×5.5)×0.5</p></div>",
          "answer": "(1) 18 (2) 14 (3) 183.75 (4) 5.4",
          "solution": "<div data-source-answer=\"5-2-u4-e2-mission-1-original\"><p>(1) 4.5×1.6×2.5=<b>18</b></p><p>(2) (6.72−2.72)×3.5=<b>14</b></p><p>(3) (22+2.5)×7.5=<b>183.75</b></p><p>(4) 3.6×(8.5−5.5)×0.5=<b>5.4</b></p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-mission-1-original\" data-pool-index=\"2\"><p>다음을 계산하여라.</p><p>(1) 1.5×4.8×2.5</p><p>(2) 5.48×1.5−2.28×1.5</p><p>(3) (50−27)×4.5+3.5×4.5</p><p>(4) (1.8×9.5−1.8×6.5)×0.5</p></div>",
          "answer": "(1) 18 (2) 4.8 (3) 119.25 (4) 2.7",
          "solution": "<div data-source-answer=\"5-2-u4-e2-mission-1-original\"><p>(1) 1.5×4.8×2.5=<b>18</b></p><p>(2) (5.48−2.28)×1.5=<b>4.8</b></p><p>(3) (23+3.5)×4.5=<b>119.25</b></p><p>(4) 1.8×(9.5−6.5)×0.5=<b>2.7</b></p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-mission-1-original\" data-pool-index=\"0\"><p>다음을 계산하여라.</p><p>(1) 6.4×2.5×3.75</p><p>(2) 7.86×4.25−3.46×4.25</p><p>(3) (63−28)×7.4+3.6×7.4</p><p>(4) (4.26×8.5−4.26×5.7)×0.25</p></div>",
          "answer": "(1) 60 (2) 18.7 (3) 285.64 (4) 2.982",
          "solution": "<div data-source-answer=\"5-2-u4-e2-mission-1-original\"><p>(1) 6.4×2.5×3.75=<b>60</b></p><p>(2) (7.86−3.46)×4.25=<b>18.7</b></p><p>(3) (35+3.6)×7.4=<b>285.64</b></p><p>(4) 4.26×(8.5−5.7)×0.25=<b>2.982</b></p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-mission-1-original\" data-pool-index=\"1\"><p>다음을 계산하여라.</p><p>(1) 3.2×1.25×8.5</p><p>(2) 9.37×3.6−4.52×3.6</p><p>(3) (84−39)×6.8+4.7×6.8</p><p>(4) (5.18×7.6−5.18×3.8)×0.75</p></div>",
          "answer": "(1) 34 (2) 17.46 (3) 337.96 (4) 14.763",
          "solution": "<div data-source-answer=\"5-2-u4-e2-mission-1-original\"><p>(1) 3.2×1.25×8.5=<b>34</b></p><p>(2) (9.37−4.52)×3.6=<b>17.46</b></p><p>(3) (45+4.7)×6.8=<b>337.96</b></p><p>(4) 5.18×(7.6−3.8)×0.75=<b>14.763</b></p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-mission-1-original\" data-pool-index=\"2\"><p>다음을 계산하여라.</p><p>(1) 7.2×3.5×2.25</p><p>(2) 6.58×5.2−2.89×5.2</p><p>(3) (72−35)×9.4+5.9×9.4</p><p>(4) (3.64×6.7−3.64×4.2)×1.25</p></div>",
          "answer": "(1) 56.7 (2) 19.188 (3) 403.26 (4) 11.375",
          "solution": "<div data-source-answer=\"5-2-u4-e2-mission-1-original\"><p>(1) 7.2×3.5×2.25=<b>56.7</b></p><p>(2) (6.58−2.89)×5.2=<b>19.188</b></p><p>(3) (37+5.9)×9.4=<b>403.26</b></p><p>(4) 3.64×(6.7−4.2)×1.25=<b>11.375</b></p></div>"
        }
      ]
    },
    "5-2-u4-e2-mission-2-original": {
      "easy": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-mission-2-original\" data-pool-index=\"0\"><p>1.22×17과 2.45×9 사이에 있는 소수 두 자리 수 중에서 소수 둘째 자리 숫자가 8인 수는 모두 몇 개인가?</p></div>",
          "answer": "13개",
          "solution": "<div data-source-answer=\"5-2-u4-e2-mission-2-original\"><p>두 곱은 각각 20.74와 22.05입니다. 조건에 맞는 수는 20.78부터 21.98까지 0.1씩 늘어납니다.</p><p>(21.98−20.78)÷0.1+1=<b>13개</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-mission-2-original\" data-pool-index=\"1\"><p>1.58×5와 2.44×3 사이에 있는 소수 두 자리 수 중에서 소수 둘째 자리 숫자가 8인 수는 모두 몇 개인가?</p></div>",
          "answer": "6개",
          "solution": "<div data-source-answer=\"5-2-u4-e2-mission-2-original\"><p>두 곱은 각각 7.9와 7.32입니다. 작은 수 7.32와 큰 수 7.9 사이에서 조건에 맞는 수는 7.38부터 7.88까지 0.1씩 늘어납니다.</p><p>(7.88−7.38)÷0.1+1=<b>6개</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-mission-2-original\" data-pool-index=\"2\"><p>2.27×7과 2.12×8 사이에 있는 소수 두 자리 수 중에서 소수 둘째 자리 숫자가 8인 수는 모두 몇 개인가?</p></div>",
          "answer": "10개",
          "solution": "<div data-source-answer=\"5-2-u4-e2-mission-2-original\"><p>두 곱은 각각 15.89와 16.96입니다. 조건에 맞는 수는 15.98부터 16.88까지 0.1씩 늘어납니다.</p><p>(16.88−15.98)÷0.1+1=<b>10개</b>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-mission-2-original\" data-pool-index=\"0\"><p>2.16×4와 2.51×6 사이에 있는 소수 두 자리 수 중에서 소수 둘째 자리 숫자가 8인 수는 모두 몇 개인가?</p></div>",
          "answer": "64개",
          "solution": "<div data-source-answer=\"5-2-u4-e2-mission-2-original\"><p>두 곱은 각각 8.64와 15.06입니다. 조건에 맞는 수는 8.68부터 14.98까지 0.1씩 늘어납니다.</p><p>(14.98−8.68)÷0.1+1=<b>64개</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-mission-2-original\" data-pool-index=\"1\"><p>1.54×8과 1.41×12 사이에 있는 소수 두 자리 수 중에서 소수 둘째 자리 숫자가 8인 수는 모두 몇 개인가?</p></div>",
          "answer": "46개",
          "solution": "<div data-source-answer=\"5-2-u4-e2-mission-2-original\"><p>두 곱은 각각 12.32와 16.92입니다. 조건에 맞는 수는 12.38부터 16.88까지 0.1씩 늘어납니다.</p><p>(16.88−12.38)÷0.1+1=<b>46개</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-mission-2-original\" data-pool-index=\"2\"><p>1.96×19와 3.42×13 사이에 있는 소수 두 자리 수 중에서 소수 둘째 자리 숫자가 8인 수는 모두 몇 개인가?</p></div>",
          "answer": "72개",
          "solution": "<div data-source-answer=\"5-2-u4-e2-mission-2-original\"><p>두 곱은 각각 37.24와 44.46입니다. 조건에 맞는 수는 37.28부터 44.38까지 0.1씩 늘어납니다.</p><p>(44.38−37.28)÷0.1+1=<b>72개</b>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-e2-mission-3-original": {
      "easy": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-mission-3-original\" data-pool-index=\"0\"><p>어떤 수에 2.5를 곱해야 할 것을 잘못하여 2.5로 나누었더니 몫이 4.2, 나머지가 0.15가 되었다. 바르게 계산한 값은 얼마인가?</p></div>",
          "answer": "26.625",
          "solution": "<div data-source-answer=\"5-2-u4-e2-mission-3-original\"><p>어떤 수는 2.5×4.2+0.15=10.5+0.15=10.65입니다. 바르게 계산하면 10.65×2.5=<b>26.625</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-mission-3-original\" data-pool-index=\"1\"><p>어떤 수에 3.5를 곱해야 할 것을 잘못하여 3.5로 나누었더니 몫이 2.8, 나머지가 0.2가 되었다. 바르게 계산한 값은 얼마인가?</p></div>",
          "answer": "35",
          "solution": "<div data-source-answer=\"5-2-u4-e2-mission-3-original\"><p>어떤 수는 3.5×2.8+0.2=9.8+0.2=10입니다. 바르게 계산하면 10×3.5=<b>35</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-mission-3-original\" data-pool-index=\"2\"><p>어떤 수에 4.5를 곱해야 할 것을 잘못하여 4.5로 나누었더니 몫이 3.6, 나머지가 0.35가 되었다. 바르게 계산한 값은 얼마인가?</p></div>",
          "answer": "74.475",
          "solution": "<div data-source-answer=\"5-2-u4-e2-mission-3-original\"><p>어떤 수는 4.5×3.6+0.35=16.2+0.35=16.55입니다. 바르게 계산하면 16.55×4.5=<b>74.475</b>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-mission-3-original\" data-pool-index=\"0\"><p>어떤 수에 45.6을 곱해야 할 것을 잘못하여 45.6으로 나누었더니 몫이 12.3, 나머지가 0.84가 되었다. 바르게 계산한 값은 얼마인가?</p></div>",
          "answer": "25614.432",
          "solution": "<div data-source-answer=\"5-2-u4-e2-mission-3-original\"><p>어떤 수는 45.6×12.3+0.84=560.88+0.84=561.72입니다. 바르게 계산하면 561.72×45.6=<b>25614.432</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-mission-3-original\" data-pool-index=\"1\"><p>어떤 수에 36.5를 곱해야 할 것을 잘못하여 36.5로 나누었더니 몫이 8.9, 나머지가 1.45가 되었다. 바르게 계산한 값은 얼마인가?</p></div>",
          "answer": "11909.95",
          "solution": "<div data-source-answer=\"5-2-u4-e2-mission-3-original\"><p>어떤 수는 36.5×8.9+1.45=324.85+1.45=326.3입니다. 바르게 계산하면 326.3×36.5=<b>11909.95</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-mission-3-original\" data-pool-index=\"2\"><p>어떤 수에 52.4를 곱해야 할 것을 잘못하여 52.4로 나누었더니 몫이 15.7, 나머지가 2.35가 되었다. 바르게 계산한 값은 얼마인가?</p></div>",
          "answer": "43231.572",
          "solution": "<div data-source-answer=\"5-2-u4-e2-mission-3-original\"><p>어떤 수는 52.4×15.7+2.35=822.68+2.35=825.03입니다. 바르게 계산하면 825.03×52.4=<b>43231.572</b>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-e2-mission-4-original": {
      "easy": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-mission-4-original\" data-pool-index=\"0\"><p>1시간 동안 36.5km를 달리는 승용차와 30분 동안 19.5km를 달리는 버스가 있다. 승용차와 버스가 동시에 같은 곳에서 같은 방향으로 출발하였다면 <span style=\"white-space:nowrap\">2시간 30분</span> 후에 승용차와 버스 사이의 거리는 몇 km이겠는가?</p></div>",
          "answer": "6.25km",
          "solution": "<div data-source-answer=\"5-2-u4-e2-mission-4-original\"><p>버스는 1시간에 19.5×2=39km를 달립니다. 두 차량의 속력 차는 39−36.5=2.5km/h입니다.</p><p>2시간 30분은 2.5시간이므로 거리는 2.5×2.5=<b>6.25km</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-mission-4-original\" data-pool-index=\"1\"><p>1시간 동안 46.5km를 달리는 승용차와 30분 동안 24km를 달리는 버스가 있다. 승용차와 버스가 동시에 같은 곳에서 같은 방향으로 출발하였다면 <span style=\"white-space:nowrap\">3시간 12분</span> 후에 승용차와 버스 사이의 거리는 몇 km이겠는가?</p></div>",
          "answer": "4.8km",
          "solution": "<div data-source-answer=\"5-2-u4-e2-mission-4-original\"><p>버스는 1시간에 24×2=48km를 달립니다. 두 차량의 속력 차는 48−46.5=1.5km/h입니다.</p><p>3시간 12분은 3.2시간이므로 거리는 1.5×3.2=<b>4.8km</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-mission-4-original\" data-pool-index=\"2\"><p>1시간 동안 52.4km를 달리는 승용차와 15분 동안 13.4km를 달리는 버스가 있다. 승용차와 버스가 동시에 같은 곳에서 같은 방향으로 출발하였다면 <span style=\"white-space:nowrap\">2시간 18분</span> 후에 승용차와 버스 사이의 거리는 몇 km이겠는가?</p></div>",
          "answer": "2.76km",
          "solution": "<div data-source-answer=\"5-2-u4-e2-mission-4-original\"><p>버스는 1시간에 13.4×4=53.6km를 달립니다. 두 차량의 속력 차는 53.6−52.4=1.2km/h입니다.</p><p>2시간 18분은 2.3시간이므로 거리는 1.2×2.3=<b>2.76km</b>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-mission-4-original\" data-pool-index=\"0\"><p>1시간 동안 62.5km를 달리는 승용차와 10분 동안 10.8km를 달리는 버스가 있다. 승용차와 버스가 동시에 같은 곳에서 같은 방향으로 출발하였다면 <span style=\"white-space:nowrap\">4시간 36분</span> 후에 승용차와 버스 사이의 거리는 몇 km이겠는가?</p></div>",
          "answer": "10.58km",
          "solution": "<div data-source-answer=\"5-2-u4-e2-mission-4-original\"><p>버스는 1시간에 10.8×6=64.8km를 달립니다. 두 차량의 속력 차는 64.8−62.5=2.3km/h입니다.</p><p>4시간 36분은 4.6시간이므로 거리는 2.3×4.6=<b>10.58km</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-mission-4-original\" data-pool-index=\"1\"><p>1시간 동안 63.4km를 달리는 승용차와 12분 동안 13.37km를 달리는 버스가 있다. 승용차와 버스가 동시에 같은 곳에서 같은 방향으로 출발하였다면 <span style=\"white-space:nowrap\">3시간 48분</span> 후에 승용차와 버스 사이의 거리는 몇 km이겠는가?</p></div>",
          "answer": "13.11km",
          "solution": "<div data-source-answer=\"5-2-u4-e2-mission-4-original\"><p>버스는 1시간에 13.37×5=66.85km를 달립니다. 두 차량의 속력 차는 66.85−63.4=3.45km/h입니다.</p><p>3시간 48분은 3.8시간이므로 거리는 3.45×3.8=<b>13.11km</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-mission-4-original\" data-pool-index=\"2\"><p>1시간 동안 78.6km를 달리는 승용차와 20분 동안 27.3km를 달리는 버스가 있다. 승용차와 버스가 동시에 같은 곳에서 같은 방향으로 출발하였다면 <span style=\"white-space:nowrap\">5시간 42분</span> 후에 승용차와 버스 사이의 거리는 몇 km이겠는가?</p></div>",
          "answer": "18.81km",
          "solution": "<div data-source-answer=\"5-2-u4-e2-mission-4-original\"><p>버스는 1시간에 27.3×3=81.9km를 달립니다. 두 차량의 속력 차는 81.9−78.6=3.3km/h입니다.</p><p>5시간 42분은 5.7시간이므로 거리는 3.3×5.7=<b>18.81km</b>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-e2-mission-5-original": {
      "easy": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-mission-5-original\" data-pool-index=\"0\"><p>소수 두 자리 수 ㉮와 ㉯가 있다. ㉮와 ㉯의 합은 3.5이고, ㉮에서 ㉯를 뺄 때 ㉮의 소수점을 빠뜨리고 계산하여 213.65가 되었다. ㉮와 ㉯의 곱을 구하여라.</p></div>",
          "answer": "2.9025",
          "solution": "<div data-source-answer=\"5-2-u4-e2-mission-5-original\"><p>㉮+㉯=3.5이고 잘못 계산한 식은 100×㉮−㉯=213.65입니다. 두 식을 더하면 101×㉮=217.15이므로 ㉮=2.15입니다.</p><p>㉯=3.5−2.15=1.35이므로 ㉮×㉯=2.15×1.35=<b>2.9025</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-mission-5-original\" data-pool-index=\"1\"><p>소수 두 자리 수 ㉮와 ㉯가 있다. ㉮와 ㉯의 합은 5이고, ㉮에서 ㉯를 뺄 때 ㉮의 소수점을 빠뜨리고 계산하여 322.24가 되었다. ㉮와 ㉯의 곱을 구하여라.</p></div>",
          "answer": "5.7024",
          "solution": "<div data-source-answer=\"5-2-u4-e2-mission-5-original\"><p>㉮+㉯=5이고 잘못 계산한 식은 100×㉮−㉯=322.24입니다. 두 식을 더하면 101×㉮=327.24이므로 ㉮=3.24입니다.</p><p>㉯=5−3.24=1.76이므로 ㉮×㉯=3.24×1.76=<b>5.7024</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-mission-5-original\" data-pool-index=\"2\"><p>소수 두 자리 수 ㉮와 ㉯가 있다. ㉮와 ㉯의 합은 6.6이고, ㉮에서 ㉯를 뺄 때 ㉮의 소수점을 빠뜨리고 계산하여 403.46이 되었다. ㉮와 ㉯의 곱을 구하여라.</p></div>",
          "answer": "10.3124",
          "solution": "<div data-source-answer=\"5-2-u4-e2-mission-5-original\"><p>㉮+㉯=6.6이고 잘못 계산한 식은 100×㉮−㉯=403.46입니다. 두 식을 더하면 101×㉮=410.06이므로 ㉮=4.06입니다.</p><p>㉯=6.6−4.06=2.54이므로 ㉮×㉯=4.06×2.54=<b>10.3124</b>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-mission-5-original\" data-pool-index=\"0\"><p>소수 두 자리 수 ㉮와 ㉯가 있다. ㉮와 ㉯의 합은 20.96이고, ㉮에서 ㉯를 뺄 때 ㉮의 소수점을 빠뜨리고 계산하여 1228.41이 되었다. ㉮와 ㉯의 곱을 구하여라.</p></div>",
          "answer": "106.2583",
          "solution": "<div data-source-answer=\"5-2-u4-e2-mission-5-original\"><p>㉮+㉯=20.96이고 잘못 계산한 식은 100×㉮−㉯=1228.41입니다. 두 식을 더하면 101×㉮=1249.37이므로 ㉮=12.37입니다.</p><p>㉯=20.96−12.37=8.59이므로 ㉮×㉯=12.37×8.59=<b>106.2583</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-mission-5-original\" data-pool-index=\"1\"><p>소수 두 자리 수 ㉮와 ㉯가 있다. ㉮와 ㉯의 합은 25.42이고, ㉮에서 ㉯를 뺄 때 ㉮의 소수점을 빠뜨리고 계산하여 1554.22가 되었다. ㉮와 ㉯의 곱을 구하여라.</p></div>",
          "answer": "152.9592",
          "solution": "<div data-source-answer=\"5-2-u4-e2-mission-5-original\"><p>㉮+㉯=25.42이고 잘못 계산한 식은 100×㉮−㉯=1554.22입니다. 두 식을 더하면 101×㉮=1579.64이므로 ㉮=15.64입니다.</p><p>㉯=25.42−15.64=9.78이므로 ㉮×㉯=15.64×9.78=<b>152.9592</b>입니다.</p></div>"
        },
        {
          "prompt": "<div data-source-item-id=\"5-2-u4-e2-mission-5-original\" data-pool-index=\"2\"><p>소수 두 자리 수 ㉮와 ㉯가 있다. ㉮와 ㉯의 합은 25.18이고, ㉮에서 ㉯를 뺄 때 ㉮의 소수점을 빠뜨리고 계산하여 1818.07이 되었다. ㉮와 ㉯의 곱을 구하여라.</p></div>",
          "answer": "126.4725",
          "solution": "<div data-source-answer=\"5-2-u4-e2-mission-5-original\"><p>㉮+㉯=25.18이고 잘못 계산한 식은 100×㉮−㉯=1818.07입니다. 두 식을 더하면 101×㉮=1843.25이므로 ㉮=18.25입니다.</p><p>㉯=25.18−18.25=6.93이므로 ㉮×㉯=18.25×6.93=<b>126.4725</b>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-1-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-1-original\" data-pool-index=\"0\"><p>2.4×50×15=1800일 때, ㉮에 알맞은 수를 구하여라.</p><p>24×㉮×150=180</p></div>",
          "answer": "0.05",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-1-original\"><p>24는 2.4의 10배이고 150은 15의 10배이므로, 가운데 수를 50으로 두면 곱은 1800의 100배인 180000입니다.</p><p>구하려는 곱 180은 180000의 1/1000입니다. 따라서 가운데 수 ㉮도 50의 1/1000인 <strong>0.05</strong>입니다.</p><p>확인하면 24×0.05×150=180입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-1-original\" data-pool-index=\"1\"><p>5.6×35×25=4900일 때, ㉮에 알맞은 수를 구하여라.</p><p>56×㉮×250=490</p></div>",
          "answer": "0.035",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-1-original\"><p>56은 5.6의 10배이고 250은 25의 10배이므로, 가운데 수를 35로 두면 곱은 4900의 100배인 490000입니다.</p><p>구하려는 곱 490은 490000의 1/1000입니다. 따라서 가운데 수 ㉮도 35의 1/1000인 <strong>0.035</strong>입니다.</p><p>확인하면 56×0.035×250=490입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-1-original\" data-pool-index=\"2\"><p>3.5×40×18=2520일 때, ㉮에 알맞은 수를 구하여라.</p><p>35×㉮×180=252</p></div>",
          "answer": "0.04",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-1-original\"><p>35는 3.5의 10배이고 180은 18의 10배이므로, 가운데 수를 40으로 두면 곱은 2520의 100배인 252000입니다.</p><p>구하려는 곱 252는 252000의 1/1000입니다. 따라서 가운데 수 ㉮도 40의 1/1000인 <strong>0.04</strong>입니다.</p><p>확인하면 35×0.04×180=252입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-1-original\" data-pool-index=\"0\"><p>3.25×120×16=6240일 때, ㉮에 알맞은 수를 구하여라.</p><p>325×㉮×160=62.4</p></div>",
          "answer": "0.0012",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-1-original\"><p>325는 3.25의 100배이고 160은 16의 10배이므로, 가운데 수를 120으로 두면 곱은 6240의 1000배인 6240000입니다.</p><p>구하려는 곱 62.4는 6240000의 1/100000입니다. 따라서 가운데 수 ㉮도 120의 1/100000인 <strong>0.0012</strong>입니다.</p><p>확인하면 325×0.0012×160=62.4입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-1-original\" data-pool-index=\"1\"><p>4.15×240×12=11952일 때, ㉮에 알맞은 수를 구하여라.</p><p>415×㉮×120=119.52</p></div>",
          "answer": "0.0024",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-1-original\"><p>415는 4.15의 100배이고 120은 12의 10배이므로, 가운데 수를 240으로 두면 곱은 11952의 1000배인 11952000입니다.</p><p>구하려는 곱 119.52는 11952000의 1/100000입니다. 따라서 가운데 수 ㉮도 240의 1/100000인 <strong>0.0024</strong>입니다.</p><p>확인하면 415×0.0024×120=119.52입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-1-original\" data-pool-index=\"2\"><p>2.75×180×14=6930일 때, ㉮에 알맞은 수를 구하여라.</p><p>275×㉮×140=69.3</p></div>",
          "answer": "0.0018",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-1-original\"><p>275는 2.75의 100배이고 140은 14의 10배이므로, 가운데 수를 180으로 두면 곱은 6930의 1000배인 6930000입니다.</p><p>구하려는 곱 69.3은 6930000의 1/100000입니다. 따라서 가운데 수 ㉮도 180의 1/100000인 <strong>0.0018</strong>입니다.</p><p>확인하면 275×0.0018×140=69.3입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-10-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-10-original\" data-pool-index=\"0\"><p>다음은 실제 길이를 1/200로 줄여서 그린 땅의 그림이다. 색칠한 땅의 실제 넓이는 몇 m²인가?</p><svg style=\"display:block;width:100%;max-width:230px;height:auto;margin:.3em auto\" viewBox=\"0 0 210 210\" role=\"img\" aria-label=\"바깥 7cm 곱하기 9cm 직사각형에서 안쪽 4cm 곱하기 4cm 직사각형을 뺀 색칠 영역\"><rect x=\"65\" y=\"25\" width=\"70\" height=\"90\" fill=\"#bbb\" stroke=\"#191511\" stroke-width=\"1.5\"></rect><path class=\"dimension-arc\" d=\"M80 90 Q64 70 80 50\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M80 50 Q100 34 120 50\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M135 25 Q154 70 135 115\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M65 25 Q100 9 135 25\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><rect x=\"80\" y=\"50\" width=\"40\" height=\"40\" fill=\"white\" stroke=\"#191511\" stroke-width=\"1.5\"></rect><g font-size=\"13\" text-anchor=\"middle\"><text x=\"100\" y=\"18\">7cm</text><text x=\"162\" y=\"75\">9cm</text><text x=\"100\" y=\"45\">4cm</text><text x=\"100\" y=\"75\" font-size=\"12\">4cm</text></g></svg></div>",
          "answer": "188m²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-10-original\"><p>도면 1cm는 실제 200cm, 즉 2m에 해당합니다. 바깥 직사각형은 실제 14m×18m, 안쪽은 8m×8m입니다.</p><p>색칠한 땅의 넓이는 14×18−8×8=252−64=<strong>188m²</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-10-original\" data-pool-index=\"1\"><p>다음은 실제 길이를 1/300로 줄여서 그린 땅의 그림이다. 색칠한 땅의 실제 넓이는 몇 m²인가?</p><svg style=\"display:block;width:100%;max-width:230px;height:auto;margin:.3em auto\" viewBox=\"0 0 210 210\" role=\"img\" aria-label=\"바깥 9cm 곱하기 12cm 직사각형에서 안쪽 4.5cm 곱하기 5cm 직사각형을 뺀 색칠 영역\"><rect x=\"55\" y=\"25\" width=\"90\" height=\"120\" fill=\"#bbb\" stroke=\"#191511\" stroke-width=\"1.5\"></rect><path class=\"dimension-arc\" d=\"M77.5 110 Q61.5 85 77.5 60\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M77.5 60 Q100 44 122.5 60\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M145 25 Q164 85 145 145\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M55 25 Q100 9 145 25\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><rect x=\"77.5\" y=\"60\" width=\"45\" height=\"50\" fill=\"white\" stroke=\"#191511\" stroke-width=\"1.5\"></rect><g font-size=\"13\" text-anchor=\"middle\"><text x=\"100\" y=\"18\">9cm</text><text x=\"172\" y=\"90\">12cm</text><text x=\"100\" y=\"55\">4.5cm</text><text x=\"100\" y=\"90\" font-size=\"12\">5cm</text></g></svg></div>",
          "answer": "769.5m²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-10-original\"><p>도면 1cm는 실제 300cm, 즉 3m에 해당합니다. 바깥 직사각형은 실제 27m×36m, 안쪽은 13.5m×15m입니다.</p><p>색칠한 땅의 넓이는 27×36−13.5×15=972−202.5=<strong>769.5m²</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-10-original\" data-pool-index=\"2\"><p>다음은 실제 길이를 1/400로 줄여서 그린 땅의 그림이다. 색칠한 땅의 실제 넓이는 몇 m²인가?</p><svg style=\"display:block;width:100%;max-width:230px;height:auto;margin:.3em auto\" viewBox=\"0 0 210 210\" role=\"img\" aria-label=\"바깥 7.5cm 곱하기 9.5cm 직사각형에서 안쪽 4cm 곱하기 4.5cm 직사각형을 뺀 색칠 영역\"><rect x=\"62.5\" y=\"25\" width=\"75\" height=\"95\" fill=\"#bbb\" stroke=\"#191511\" stroke-width=\"1.5\"></rect><path class=\"dimension-arc\" d=\"M80 95 Q64 72.5 80 50\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M80 50 Q100 34 120 50\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M137.5 25 Q156.5 72.5 137.5 120\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M62.5 25 Q100 9 137.5 25\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><rect x=\"80\" y=\"50\" width=\"40\" height=\"45\" fill=\"white\" stroke=\"#191511\" stroke-width=\"1.5\"></rect><g font-size=\"13\" text-anchor=\"middle\"><text x=\"100\" y=\"18\">7.5cm</text><text x=\"164.5\" y=\"77.5\">9.5cm</text><text x=\"100\" y=\"45\">4cm</text><text x=\"100\" y=\"77.5\" font-size=\"12\">4.5cm</text></g></svg></div>",
          "answer": "852m²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-10-original\"><p>도면 1cm는 실제 400cm, 즉 4m에 해당합니다. 바깥 직사각형은 실제 30m×38m, 안쪽은 16m×18m입니다.</p><p>색칠한 땅의 넓이는 30×38−16×18=1140−288=<strong>852m²</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-10-original\" data-pool-index=\"0\"><p>다음은 실제 길이를 1/600로 줄여서 그린 땅의 그림이다. 색칠한 땅의 실제 넓이는 몇 m²인가?</p><svg style=\"display:block;width:100%;max-width:230px;height:auto;margin:.3em auto\" viewBox=\"0 0 210 210\" role=\"img\" aria-label=\"바깥 9.5cm 곱하기 14cm 직사각형에서 안쪽 5.5cm 곱하기 8.5cm 직사각형을 뺀 색칠 영역\"><rect x=\"52.5\" y=\"25\" width=\"95\" height=\"140\" fill=\"#bbb\" stroke=\"#191511\" stroke-width=\"1.5\"></rect><path class=\"dimension-arc\" d=\"M72.5 137.5 Q56.5 95 72.5 52.5\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M72.5 52.5 Q100 36.5 127.5 52.5\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M147.5 25 Q166.5 95 147.5 165\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M52.5 25 Q100 9 147.5 25\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><rect x=\"72.5\" y=\"52.5\" width=\"55\" height=\"85\" fill=\"white\" stroke=\"#191511\" stroke-width=\"1.5\"></rect><g font-size=\"13\" text-anchor=\"middle\"><text x=\"100\" y=\"18\">9.5cm</text><text x=\"174.5\" y=\"100\">14cm</text><text x=\"100\" y=\"47.5\">5.5cm</text><text x=\"100\" y=\"100\" font-size=\"12\">8.5cm</text></g></svg></div>",
          "answer": "3105m²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-10-original\"><p>도면 1cm는 실제 600cm, 즉 6m에 해당합니다. 바깥 직사각형은 실제 57m×84m, 안쪽은 33m×51m입니다.</p><p>색칠한 땅의 넓이는 57×84−33×51=4788−1683=<strong>3105m²</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-10-original\" data-pool-index=\"1\"><p>다음은 실제 길이를 1/800로 줄여서 그린 땅의 그림이다. 색칠한 땅의 실제 넓이는 몇 m²인가?</p><svg style=\"display:block;width:100%;max-width:230px;height:auto;margin:.3em auto\" viewBox=\"0 0 210 210\" role=\"img\" aria-label=\"바깥 10.5cm 곱하기 13cm 직사각형에서 안쪽 5.5cm 곱하기 7.5cm 직사각형을 뺀 색칠 영역\"><rect x=\"47.5\" y=\"25\" width=\"105\" height=\"130\" fill=\"#bbb\" stroke=\"#191511\" stroke-width=\"1.5\"></rect><path class=\"dimension-arc\" d=\"M72.5 127.5 Q56.5 90 72.5 52.5\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M72.5 52.5 Q100 36.5 127.5 52.5\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M152.5 25 Q171.5 90 152.5 155\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M47.5 25 Q100 9 152.5 25\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><rect x=\"72.5\" y=\"52.5\" width=\"55\" height=\"75\" fill=\"white\" stroke=\"#191511\" stroke-width=\"1.5\"></rect><g font-size=\"13\" text-anchor=\"middle\"><text x=\"100\" y=\"18\">10.5cm</text><text x=\"179.5\" y=\"95\">13cm</text><text x=\"100\" y=\"47.5\">5.5cm</text><text x=\"100\" y=\"95\" font-size=\"12\">7.5cm</text></g></svg></div>",
          "answer": "6096m²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-10-original\"><p>도면 1cm는 실제 800cm, 즉 8m에 해당합니다. 바깥 직사각형은 실제 84m×104m, 안쪽은 44m×60m입니다.</p><p>색칠한 땅의 넓이는 84×104−44×60=8736−2640=<strong>6096m²</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-10-original\" data-pool-index=\"2\"><p>다음은 실제 길이를 1/1500로 줄여서 그린 땅의 그림이다. 색칠한 땅의 실제 넓이는 몇 m²인가?</p><svg style=\"display:block;width:100%;max-width:230px;height:auto;margin:.3em auto\" viewBox=\"0 0 210 210\" role=\"img\" aria-label=\"바깥 9cm 곱하기 12cm 직사각형에서 안쪽 4.5cm 곱하기 6cm 직사각형을 뺀 색칠 영역\"><rect x=\"55\" y=\"25\" width=\"90\" height=\"120\" fill=\"#bbb\" stroke=\"#191511\" stroke-width=\"1.5\"></rect><path class=\"dimension-arc\" d=\"M77.5 115 Q61.5 85 77.5 55\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M77.5 55 Q100 39 122.5 55\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M145 25 Q164 85 145 145\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M55 25 Q100 9 145 25\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><rect x=\"77.5\" y=\"55\" width=\"45\" height=\"60\" fill=\"white\" stroke=\"#191511\" stroke-width=\"1.5\"></rect><g font-size=\"13\" text-anchor=\"middle\"><text x=\"100\" y=\"18\">9cm</text><text x=\"172\" y=\"90\">12cm</text><text x=\"100\" y=\"50\">4.5cm</text><text x=\"100\" y=\"90\" font-size=\"12\">6cm</text></g></svg></div>",
          "answer": "18225m²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-10-original\"><p>도면 1cm는 실제 1500cm, 즉 15m에 해당합니다. 바깥 직사각형은 실제 135m×180m, 안쪽은 67.5m×90m입니다.</p><p>색칠한 땅의 넓이는 135×180−67.5×90=24300−6075=<strong>18225m²</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-11-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-11-original\" data-pool-index=\"0\"><p>다음과 같이 한 변의 길이가 5cm인 마름모가 있다. 서로 마주 보는 변 사이의 거리가 4.8cm이고, 대각선 ㄱㄷ의 길이는 6cm이다. 이 때, 대각선 ㄴㄹ의 길이는 몇 cm인가?</p><svg style=\"display:block;width:100%;max-width:270px;height:auto;margin:.3em auto\" viewBox=\"0 0 290 225\" role=\"img\" aria-label=\"한 변이 5cm인 마름모 ㄱㄴㄷㄹ과 마주 보는 변 사이의 수직 거리 4.8cm\"><path d=\"M145 62 L81 110 L145 158 L209 110 Z M164.2 76.4 L118.1 137.8\" fill=\"none\" stroke=\"#191511\" stroke-width=\"2\"></path><path class=\"dimension-arc\" d=\"M164.2 76.4 Q147.6 111.9 118.1 137.8\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M145 62 Q120.2 95.6 81 110\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path d=\"M159.4 72.8 L155.8 77.6 L160.6 81.2 M122.9 141.4 L126.5 136.6 L121.7 133\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><g font-size=\"14\" text-anchor=\"middle\"><text x=\"145\" y=\"57\">ㄱ</text><text x=\"71\" y=\"115\">ㄴ</text><text x=\"145\" y=\"175\">ㄷ</text><text x=\"219\" y=\"115\">ㄹ</text><text x=\"95\" y=\"76\">5cm</text><text x=\"159.4\" y=\"124.8\">4.8cm</text></g></svg></div>",
          "answer": "8cm",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-11-original\"><p>마름모의 넓이는 밑변×높이이므로 5×4.8=24cm²입니다.</p><p>마름모의 넓이는 두 대각선의 곱을 2로 나눈 값이므로 대각선 ㄴㄹ은 24×2÷6=<strong>8cm</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-11-original\" data-pool-index=\"1\"><p>다음과 같이 한 변의 길이가 10cm인 마름모가 있다. 서로 마주 보는 변 사이의 거리가 9.6cm이고, 대각선 ㄱㄷ의 길이는 12cm이다. 이 때, 대각선 ㄴㄹ의 길이는 몇 cm인가?</p><svg style=\"display:block;width:100%;max-width:270px;height:auto;margin:.3em auto\" viewBox=\"0 0 290 225\" role=\"img\" aria-label=\"한 변이 10cm인 마름모 ㄱㄴㄷㄹ과 마주 보는 변 사이의 수직 거리 9.6cm\"><path d=\"M145 20 L25 110 L145 200 L265 110 Z M181 47 L94.6 162.2\" fill=\"none\" stroke=\"#191511\" stroke-width=\"2\"></path><path class=\"dimension-arc\" d=\"M181 47 Q144.2 109.4 94.6 162.2\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M145 20 Q92.2 74.6 25 110\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path d=\"M176.2 43.4 L172.6 48.2 L177.4 51.8 M99.4 165.8 L103 161 L98.2 157.4\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><g font-size=\"14\" text-anchor=\"middle\"><text x=\"145\" y=\"15\">ㄱ</text><text x=\"15\" y=\"115\">ㄴ</text><text x=\"145\" y=\"217\">ㄷ</text><text x=\"275\" y=\"115\">ㄹ</text><text x=\"67\" y=\"55\">10cm</text><text x=\"156\" y=\"122.3\">9.6cm</text></g></svg></div>",
          "answer": "16cm",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-11-original\"><p>마름모의 넓이는 밑변×높이이므로 10×9.6=96cm²입니다.</p><p>마름모의 넓이는 두 대각선의 곱을 2로 나눈 값이므로 대각선 ㄴㄹ은 96×2÷12=<strong>16cm</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-11-original\" data-pool-index=\"2\"><p>다음과 같이 한 변의 길이가 15cm인 마름모가 있다. 서로 마주 보는 변 사이의 거리가 14.4cm이고, 대각선 ㄱㄷ의 길이는 24cm이다. 이 때, 대각선 ㄴㄹ의 길이는 몇 cm인가?</p><svg style=\"display:block;width:100%;max-width:270px;height:auto;margin:.3em auto\" viewBox=\"0 0 290 225\" role=\"img\" aria-label=\"한 변이 15cm인 마름모 ㄱㄴㄷㄹ과 마주 보는 변 사이의 수직 거리 14.4cm\"><path d=\"M145 20 L77.5 110 L145 200 L212.5 110 Z M173.3 57.8 L86.9 122.6\" fill=\"none\" stroke=\"#191511\" stroke-width=\"2\"></path><path class=\"dimension-arc\" d=\"M173.3 57.8 Q134.9 96.6 86.9 122.6\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M145 20 Q120.8 72.2 77.5 110\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path d=\"M169.8 53 L164.9 56.6 L168.5 61.4 M90.5 127.4 L95.3 123.8 L91.7 119\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><g font-size=\"14\" text-anchor=\"middle\"><text x=\"145\" y=\"15\">ㄱ</text><text x=\"67.5\" y=\"115\">ㄴ</text><text x=\"145\" y=\"217\">ㄷ</text><text x=\"222.5\" y=\"115\">ㄹ</text><text x=\"93.2\" y=\"55\">15cm</text><text x=\"146\" y=\"115.3\">14.4cm</text></g></svg></div>",
          "answer": "18cm",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-11-original\"><p>마름모의 넓이는 밑변×높이이므로 15×14.4=216cm²입니다.</p><p>마름모의 넓이는 두 대각선의 곱을 2로 나눈 값이므로 대각선 ㄴㄹ은 216×2÷24=<strong>18cm</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-11-original\" data-pool-index=\"0\"><p>다음과 같이 한 변의 길이가 25cm인 마름모가 있다. 서로 마주 보는 변 사이의 거리가 24cm이고, 대각선 ㄱㄷ의 길이는 30cm이다. 이 때, 대각선 ㄴㄹ의 길이는 몇 cm인가?</p><svg style=\"display:block;width:100%;max-width:270px;height:auto;margin:.3em auto\" viewBox=\"0 0 290 225\" role=\"img\" aria-label=\"한 변이 25cm인 마름모 ㄱㄴㄷㄹ과 마주 보는 변 사이의 수직 거리 24cm\"><path d=\"M145 20 L25 110 L145 200 L265 110 Z M181 47 L94.6 162.2\" fill=\"none\" stroke=\"#191511\" stroke-width=\"2\"></path><path class=\"dimension-arc\" d=\"M181 47 Q144.2 109.4 94.6 162.2\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M145 20 Q92.2 74.6 25 110\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path d=\"M176.2 43.4 L172.6 48.2 L177.4 51.8 M99.4 165.8 L103 161 L98.2 157.4\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><g font-size=\"14\" text-anchor=\"middle\"><text x=\"145\" y=\"15\">ㄱ</text><text x=\"15\" y=\"115\">ㄴ</text><text x=\"145\" y=\"217\">ㄷ</text><text x=\"275\" y=\"115\">ㄹ</text><text x=\"67\" y=\"55\">25cm</text><text x=\"153.2\" y=\"120.1\">24cm</text></g></svg></div>",
          "answer": "40cm",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-11-original\"><p>마름모의 넓이는 밑변×높이이므로 25×24=600cm²입니다.</p><p>마름모의 넓이는 두 대각선의 곱을 2로 나눈 값이므로 대각선 ㄴㄹ은 600×2÷30=<strong>40cm</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-11-original\" data-pool-index=\"1\"><p>다음과 같이 한 변의 길이가 30cm인 마름모가 있다. 서로 마주 보는 변 사이의 거리가 28.8cm이고, 대각선 ㄱㄷ의 길이는 48cm이다. 이 때, 대각선 ㄴㄹ의 길이는 몇 cm인가?</p><svg style=\"display:block;width:100%;max-width:270px;height:auto;margin:.3em auto\" viewBox=\"0 0 290 225\" role=\"img\" aria-label=\"한 변이 30cm인 마름모 ㄱㄴㄷㄹ과 마주 보는 변 사이의 수직 거리 28.8cm\"><path d=\"M145 20 L77.5 110 L145 200 L212.5 110 Z M173.3 57.8 L86.9 122.6\" fill=\"none\" stroke=\"#191511\" stroke-width=\"2\"></path><path class=\"dimension-arc\" d=\"M173.3 57.8 Q134.9 96.6 86.9 122.6\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M145 20 Q120.8 72.2 77.5 110\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path d=\"M169.8 53 L164.9 56.6 L168.5 61.4 M90.5 127.4 L95.3 123.8 L91.7 119\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><g font-size=\"14\" text-anchor=\"middle\"><text x=\"145\" y=\"15\">ㄱ</text><text x=\"67.5\" y=\"115\">ㄴ</text><text x=\"145\" y=\"217\">ㄷ</text><text x=\"222.5\" y=\"115\">ㄹ</text><text x=\"93.2\" y=\"55\">30cm</text><text x=\"146\" y=\"115.3\">28.8cm</text></g></svg></div>",
          "answer": "36cm",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-11-original\"><p>마름모의 넓이는 밑변×높이이므로 30×28.8=864cm²입니다.</p><p>마름모의 넓이는 두 대각선의 곱을 2로 나눈 값이므로 대각선 ㄴㄹ은 864×2÷48=<strong>36cm</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-11-original\" data-pool-index=\"2\"><p>다음과 같이 한 변의 길이가 20cm인 마름모가 있다. 서로 마주 보는 변 사이의 거리가 19.2cm이고, 대각선 ㄱㄷ의 길이는 32cm이다. 이 때, 대각선 ㄴㄹ의 길이는 몇 cm인가?</p><svg style=\"display:block;width:100%;max-width:270px;height:auto;margin:.3em auto\" viewBox=\"0 0 290 225\" role=\"img\" aria-label=\"한 변이 20cm인 마름모 ㄱㄴㄷㄹ과 마주 보는 변 사이의 수직 거리 19.2cm\"><path d=\"M145 20 L77.5 110 L145 200 L212.5 110 Z M173.3 57.8 L86.9 122.6\" fill=\"none\" stroke=\"#191511\" stroke-width=\"2\"></path><path class=\"dimension-arc\" d=\"M173.3 57.8 Q134.9 96.6 86.9 122.6\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M145 20 Q120.8 72.2 77.5 110\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path d=\"M169.8 53 L164.9 56.6 L168.5 61.4 M90.5 127.4 L95.3 123.8 L91.7 119\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><g font-size=\"14\" text-anchor=\"middle\"><text x=\"145\" y=\"15\">ㄱ</text><text x=\"67.5\" y=\"115\">ㄴ</text><text x=\"145\" y=\"217\">ㄷ</text><text x=\"222.5\" y=\"115\">ㄹ</text><text x=\"93.2\" y=\"55\">20cm</text><text x=\"146\" y=\"115.3\">19.2cm</text></g></svg></div>",
          "answer": "24cm",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-11-original\"><p>마름모의 넓이는 밑변×높이이므로 20×19.2=384cm²입니다.</p><p>마름모의 넓이는 두 대각선의 곱을 2로 나눈 값이므로 대각선 ㄴㄹ은 384×2÷32=<strong>24cm</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-12-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-12-original\" data-pool-index=\"0\"><p>세로가 8m, 가로가 14m인 직사각형 모양의 수영장이 있다. 수영장 둘레를 따라 폭이 1.5m인 길을 만들었다. 이 길의 넓이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.3em auto\" viewBox=\"0 0 330 185\" role=\"img\" aria-label=\"가로 14m 세로 8m 수영장 둘레에 너비 1.5m인 길\"><rect x=\"43\" y=\"33\" width=\"136\" height=\"88\" fill=\"white\" stroke=\"#191511\" stroke-width=\"1.5\"></rect><rect x=\"55\" y=\"45\" width=\"112\" height=\"64\" fill=\"white\" stroke=\"#191511\" stroke-width=\"1.5\"></rect><path class=\"dimension-arc\" d=\"M55 45 Q67 77 55 109\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M55 109 Q111 97 167 109\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path d=\"M209 72 Q186 74 174.8 73.8\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><path d=\"M172.3 76.8 L173.3 69.3 L178.3 73.3 Z\" fill=\"#191511\"></path><g font-size=\"14\" text-anchor=\"middle\"><text x=\"111\" y=\"94\">14m</text><text x=\"81\" y=\"81\">8m</text><text x=\"224\" y=\"72\">1.5m</text></g></svg></div>",
          "answer": "75m²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-12-original\"><p>길을 포함한 바깥 직사각형의 가로는 14+1.5×2=17m, 세로는 8+1.5×2=11m입니다.</p><p>길의 넓이는 17×11−14×8=187−112=<strong>75m²</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-12-original\" data-pool-index=\"1\"><p>세로가 9m, 가로가 16.5m인 직사각형 모양의 수영장이 있다. 수영장 둘레를 따라 폭이 2m인 길을 만들었다. 이 길의 넓이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.3em auto\" viewBox=\"0 0 330 185\" role=\"img\" aria-label=\"가로 16.5m 세로 9m 수영장 둘레에 너비 2m인 길\"><rect x=\"39\" y=\"29\" width=\"164\" height=\"104\" fill=\"white\" stroke=\"#191511\" stroke-width=\"1.5\"></rect><rect x=\"55\" y=\"45\" width=\"132\" height=\"72\" fill=\"white\" stroke=\"#191511\" stroke-width=\"1.5\"></rect><path class=\"dimension-arc\" d=\"M55 45 Q67 81 55 117\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M55 117 Q121 105 187 117\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path d=\"M233 72 Q210 74 197.4 77.4\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><path d=\"M194.9 80.4 L195.9 72.9 L200.9 76.9 Z\" fill=\"#191511\"></path><g font-size=\"14\" text-anchor=\"middle\"><text x=\"121\" y=\"102\">16.5m</text><text x=\"81\" y=\"85\">9m</text><text x=\"248\" y=\"72\">2m</text></g></svg></div>",
          "answer": "118m²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-12-original\"><p>길을 포함한 바깥 직사각형의 가로는 16.5+2×2=20.5m, 세로는 9+2×2=13m입니다.</p><p>길의 넓이는 20.5×13−16.5×9=266.5−148.5=<strong>118m²</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-12-original\" data-pool-index=\"2\"><p>세로가 10.5m, 가로가 18m인 직사각형 모양의 수영장이 있다. 수영장 둘레를 따라 폭이 2.5m인 길을 만들었다. 이 길의 넓이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.3em auto\" viewBox=\"0 0 330 185\" role=\"img\" aria-label=\"가로 18m 세로 10.5m 수영장 둘레에 너비 2.5m인 길\"><rect x=\"35\" y=\"25\" width=\"184\" height=\"124\" fill=\"white\" stroke=\"#191511\" stroke-width=\"1.5\"></rect><rect x=\"55\" y=\"45\" width=\"144\" height=\"84\" fill=\"white\" stroke=\"#191511\" stroke-width=\"1.5\"></rect><path class=\"dimension-arc\" d=\"M55 45 Q67 87 55 129\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M55 129 Q127 117 199 129\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path d=\"M249 72 Q226 74 212 82.8\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><path d=\"M209.5 85.8 L210.5 78.3 L215.5 82.3 Z\" fill=\"#191511\"></path><g font-size=\"14\" text-anchor=\"middle\"><text x=\"127\" y=\"114\">18m</text><text x=\"81\" y=\"91\">10.5m</text><text x=\"264\" y=\"72\">2.5m</text></g></svg></div>",
          "answer": "167.5m²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-12-original\"><p>길을 포함한 바깥 직사각형의 가로는 18+2.5×2=23m, 세로는 10.5+2.5×2=15.5m입니다.</p><p>길의 넓이는 23×15.5−18×10.5=356.5−189=<strong>167.5m²</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-12-original\" data-pool-index=\"0\"><p>세로가 14.5m, 가로가 25.5m인 직사각형 모양의 수영장이 있다. 수영장 둘레를 따라 폭이 3.5m인 길을 만들었다. 이 길의 넓이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.3em auto\" viewBox=\"0 0 330 193.1\" role=\"img\" aria-label=\"가로 25.5m 세로 14.5m 수영장 둘레에 너비 3.5m인 길\"><rect x=\"30.9\" y=\"20.9\" width=\"224.1\" height=\"148.3\" fill=\"white\" stroke=\"#191511\" stroke-width=\"1.5\"></rect><rect x=\"55\" y=\"45\" width=\"175.9\" height=\"100\" fill=\"white\" stroke=\"#191511\" stroke-width=\"1.5\"></rect><path class=\"dimension-arc\" d=\"M55 45 Q67 95 55 145\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M55 145 Q142.9 133 230.9 145\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path d=\"M285 72 Q262 74 246.6 89\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><path d=\"M244.1 92 L245.1 84.5 L250.1 88.5 Z\" fill=\"#191511\"></path><g font-size=\"14\" text-anchor=\"middle\"><text x=\"142.9\" y=\"130\">25.5m</text><text x=\"81\" y=\"99\">14.5m</text><text x=\"300\" y=\"72\">3.5m</text></g></svg></div>",
          "answer": "329m²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-12-original\"><p>길을 포함한 바깥 직사각형의 가로는 25.5+3.5×2=32.5m, 세로는 14.5+3.5×2=21.5m입니다.</p><p>길의 넓이는 32.5×21.5−25.5×14.5=698.75−369.75=<strong>329m²</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-12-original\" data-pool-index=\"1\"><p>세로가 16.5m, 가로가 28m인 직사각형 모양의 수영장이 있다. 수영장 둘레를 따라 폭이 2.5m인 길을 만들었다. 이 길의 넓이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.3em auto\" viewBox=\"0 0 330 185\" role=\"img\" aria-label=\"가로 28m 세로 16.5m 수영장 둘레에 너비 2.5m인 길\"><rect x=\"39.8\" y=\"29.8\" width=\"200\" height=\"130.3\" fill=\"white\" stroke=\"#191511\" stroke-width=\"1.5\"></rect><rect x=\"55\" y=\"45\" width=\"169.7\" height=\"100\" fill=\"white\" stroke=\"#191511\" stroke-width=\"1.5\"></rect><path class=\"dimension-arc\" d=\"M55 45 Q67 95 55 145\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M55 145 Q139.8 133 224.7 145\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path d=\"M269.8 72 Q246.8 74 234.5 89\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><path d=\"M232 92 L233 84.5 L238 88.5 Z\" fill=\"#191511\"></path><g font-size=\"14\" text-anchor=\"middle\"><text x=\"139.8\" y=\"130\">28m</text><text x=\"81\" y=\"99\">16.5m</text><text x=\"284.8\" y=\"72\">2.5m</text></g></svg></div>",
          "answer": "247.5m²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-12-original\"><p>길을 포함한 바깥 직사각형의 가로는 28+2.5×2=33m, 세로는 16.5+2.5×2=21.5m입니다.</p><p>길의 넓이는 33×21.5−28×16.5=709.5−462=<strong>247.5m²</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-12-original\" data-pool-index=\"2\"><p>세로가 15m, 가로가 26.5m인 직사각형 모양의 수영장이 있다. 수영장 둘레를 따라 폭이 3m인 길을 만들었다. 이 길의 넓이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.3em auto\" viewBox=\"0 0 330 189\" role=\"img\" aria-label=\"가로 26.5m 세로 15m 수영장 둘레에 너비 3m인 길\"><rect x=\"35\" y=\"25\" width=\"216.7\" height=\"140\" fill=\"white\" stroke=\"#191511\" stroke-width=\"1.5\"></rect><rect x=\"55\" y=\"45\" width=\"176.7\" height=\"100\" fill=\"white\" stroke=\"#191511\" stroke-width=\"1.5\"></rect><path class=\"dimension-arc\" d=\"M55 45 Q67 95 55 145\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M55 145 Q143.3 133 231.7 145\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path d=\"M281.7 72 Q258.7 74 244.7 89\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><path d=\"M242.2 92 L243.2 84.5 L248.2 88.5 Z\" fill=\"#191511\"></path><g font-size=\"14\" text-anchor=\"middle\"><text x=\"143.3\" y=\"130\">26.5m</text><text x=\"81\" y=\"99\">15m</text><text x=\"296.7\" y=\"72\">3m</text></g></svg></div>",
          "answer": "285m²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-12-original\"><p>길을 포함한 바깥 직사각형의 가로는 26.5+3×2=32.5m, 세로는 15+3×2=21m입니다.</p><p>길의 넓이는 32.5×21−26.5×15=682.5−397.5=<strong>285m²</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-13-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-13-original\" data-pool-index=\"0\"><p>직사각형 모양의 종이를 그림의 (가), (나)와 같은 방법으로 자른 후 0.4cm씩 겹쳐 일렬로 이어 붙여 띠를 만들었다. 두 방법으로 이어 붙인 띠 길이의 차이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:400px;height:auto;margin:.3em auto\" viewBox=\"-39.1 0 494.1 133\" role=\"img\" aria-label=\"가로 12cm 세로 6cm인 직사각형을 가는 세로로 2cm 간격, 나는 가로로 2cm 간격으로 자르는 그림\"><g fill=\"none\" stroke=\"#191511\" stroke-width=\"1.7\"><rect x=\"30\" y=\"40\" width=\"96\" height=\"48\" fill=\"#e8e8e8\"></rect><rect x=\"250\" y=\"40\" width=\"96\" height=\"48\" fill=\"#e8e8e8\"></rect><g stroke-dasharray=\"4 3\"><path d=\"M46 40 V88\"></path><path d=\"M62 40 V88\"></path><path d=\"M78 40 V88\"></path><path d=\"M94 40 V88\"></path><path d=\"M110 40 V88\"></path><path d=\"M250 56 H346\"></path><path d=\"M250 72 H346\"></path></g></g><path class=\"dimension-arc\" d=\"M346 40 Q358 48 346 56\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M46 88 Q38 100 30 88\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M250 88 Q234 64 250 40\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M30 88 Q14 64 30 40\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M250 40 Q298 32 346 40\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M30 40 Q78 32 126 40\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><g fill=\"#191511\" font-size=\"14\" text-anchor=\"middle\"><text x=\"30\" y=\"19\">(가)</text><text x=\"250\" y=\"19\">(나)</text><text x=\"78\" y=\"33\">12cm</text><text x=\"298\" y=\"33\">12cm</text><text x=\"6.9\" y=\"69\">6cm</text><text x=\"226.9\" y=\"69\">6cm</text><text x=\"38\" y=\"111\">2cm</text><text x=\"366\" y=\"53\">2cm</text></g></svg></div>",
          "answer": "1.2cm",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-13-original\"><p>(가)는 길이 6cm인 띠 6개를 이어 붙입니다. 겹치는 곳은 5곳이므로 길이는 6×6−0.4×5=34cm입니다.</p><p>(나)는 길이 12cm인 띠 3개와 겹치는 곳 2곳으로 이루어지므로 12×3−0.4×2=35.2cm입니다. 차이는 35.2−34=<strong>1.2cm</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-13-original\" data-pool-index=\"1\"><p>직사각형 모양의 종이를 그림의 (가), (나)와 같은 방법으로 자른 후 0.5cm씩 겹쳐 일렬로 이어 붙여 띠를 만들었다. 두 방법으로 이어 붙인 띠 길이의 차이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:400px;height:auto;margin:.3em auto\" viewBox=\"-39.1 0 494.1 157\" role=\"img\" aria-label=\"가로 15cm 세로 9cm인 직사각형을 가는 세로로 3cm 간격, 나는 가로로 3cm 간격으로 자르는 그림\"><g fill=\"none\" stroke=\"#191511\" stroke-width=\"1.7\"><rect x=\"30\" y=\"40\" width=\"120\" height=\"72\" fill=\"#e8e8e8\"></rect><rect x=\"250\" y=\"40\" width=\"120\" height=\"72\" fill=\"#e8e8e8\"></rect><g stroke-dasharray=\"4 3\"><path d=\"M54 40 V112\"></path><path d=\"M78 40 V112\"></path><path d=\"M102 40 V112\"></path><path d=\"M126 40 V112\"></path><path d=\"M250 64 H370\"></path><path d=\"M250 88 H370\"></path></g></g><path class=\"dimension-arc\" d=\"M370 40 Q382 52 370 64\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M54 112 Q42 124 30 112\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M250 112 Q234 76 250 40\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M30 112 Q14 76 30 40\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M250 40 Q310 32 370 40\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M30 40 Q90 32 150 40\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><g fill=\"#191511\" font-size=\"14\" text-anchor=\"middle\"><text x=\"30\" y=\"19\">(가)</text><text x=\"250\" y=\"19\">(나)</text><text x=\"90\" y=\"33\">15cm</text><text x=\"310\" y=\"33\">15cm</text><text x=\"6.9\" y=\"81\">9cm</text><text x=\"226.9\" y=\"81\">9cm</text><text x=\"42\" y=\"135\">3cm</text><text x=\"390\" y=\"57\">3cm</text></g></svg></div>",
          "answer": "1cm",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-13-original\"><p>(가)는 길이 9cm인 띠 5개를 이어 붙입니다. 겹치는 곳은 4곳이므로 길이는 9×5−0.5×4=43cm입니다.</p><p>(나)는 길이 15cm인 띠 3개와 겹치는 곳 2곳으로 이루어지므로 15×3−0.5×2=44cm입니다. 차이는 44−43=<strong>1cm</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-13-original\" data-pool-index=\"2\"><p>직사각형 모양의 종이를 그림의 (가), (나)와 같은 방법으로 자른 후 0.35cm씩 겹쳐 일렬로 이어 붙여 띠를 만들었다. 두 방법으로 이어 붙인 띠 길이의 차이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:400px;height:auto;margin:.3em auto\" viewBox=\"-39.1 0 494.1 149\" role=\"img\" aria-label=\"가로 16cm 세로 8cm인 직사각형을 가는 세로로 2cm 간격, 나는 가로로 2cm 간격으로 자르는 그림\"><g fill=\"none\" stroke=\"#191511\" stroke-width=\"1.7\"><rect x=\"30\" y=\"40\" width=\"128\" height=\"64\" fill=\"#e8e8e8\"></rect><rect x=\"250\" y=\"40\" width=\"128\" height=\"64\" fill=\"#e8e8e8\"></rect><g stroke-dasharray=\"4 3\"><path d=\"M46 40 V104\"></path><path d=\"M62 40 V104\"></path><path d=\"M78 40 V104\"></path><path d=\"M94 40 V104\"></path><path d=\"M110 40 V104\"></path><path d=\"M126 40 V104\"></path><path d=\"M142 40 V104\"></path><path d=\"M250 56 H378\"></path><path d=\"M250 72 H378\"></path><path d=\"M250 88 H378\"></path></g></g><path class=\"dimension-arc\" d=\"M378 40 Q390 48 378 56\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M46 104 Q38 116 30 104\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M250 104 Q234 72 250 40\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M30 104 Q14 72 30 40\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M250 40 Q314 32 378 40\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M30 40 Q94 32 158 40\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><g fill=\"#191511\" font-size=\"14\" text-anchor=\"middle\"><text x=\"30\" y=\"19\">(가)</text><text x=\"250\" y=\"19\">(나)</text><text x=\"94\" y=\"33\">16cm</text><text x=\"314\" y=\"33\">16cm</text><text x=\"6.9\" y=\"77\">8cm</text><text x=\"226.9\" y=\"77\">8cm</text><text x=\"38\" y=\"127\">2cm</text><text x=\"398\" y=\"53\">2cm</text></g></svg></div>",
          "answer": "1.4cm",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-13-original\"><p>(가)는 길이 8cm인 띠 8개를 이어 붙입니다. 겹치는 곳은 7곳이므로 길이는 8×8−0.35×7=61.55cm입니다.</p><p>(나)는 길이 16cm인 띠 4개와 겹치는 곳 3곳으로 이루어지므로 16×4−0.35×3=62.95cm입니다. 차이는 62.95−61.55=<strong>1.4cm</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-13-original\" data-pool-index=\"0\"><p>직사각형 모양의 종이를 그림의 (가), (나)와 같은 방법으로 자른 후 0.35cm씩 겹쳐 일렬로 이어 붙여 띠를 만들었다. 두 방법으로 이어 붙인 띠 길이의 차이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:400px;height:auto;margin:.3em auto\" viewBox=\"-42.8 0 497.8 181\" role=\"img\" aria-label=\"가로 20cm 세로 12cm인 직사각형을 가는 세로로 2cm 간격, 나는 가로로 2cm 간격으로 자르는 그림\"><g fill=\"none\" stroke=\"#191511\" stroke-width=\"1.7\"><rect x=\"30\" y=\"40\" width=\"160\" height=\"96\" fill=\"#e8e8e8\"></rect><rect x=\"250\" y=\"40\" width=\"160\" height=\"96\" fill=\"#e8e8e8\"></rect><g stroke-dasharray=\"4 3\"><path d=\"M46 40 V136\"></path><path d=\"M62 40 V136\"></path><path d=\"M78 40 V136\"></path><path d=\"M94 40 V136\"></path><path d=\"M110 40 V136\"></path><path d=\"M126 40 V136\"></path><path d=\"M142 40 V136\"></path><path d=\"M158 40 V136\"></path><path d=\"M174 40 V136\"></path><path d=\"M250 56 H410\"></path><path d=\"M250 72 H410\"></path><path d=\"M250 88 H410\"></path><path d=\"M250 104 H410\"></path><path d=\"M250 120 H410\"></path></g></g><path class=\"dimension-arc\" d=\"M410 40 Q422 48 410 56\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M46 136 Q38 148 30 136\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M250 136 Q234 88 250 40\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M30 136 Q14 88 30 40\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M250 40 Q330 32 410 40\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M30 40 Q110 32 190 40\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><g fill=\"#191511\" font-size=\"14\" text-anchor=\"middle\"><text x=\"30\" y=\"19\">(가)</text><text x=\"250\" y=\"19\">(나)</text><text x=\"110\" y=\"33\">20cm</text><text x=\"330\" y=\"33\">20cm</text><text x=\"3.2\" y=\"93\">12cm</text><text x=\"223.2\" y=\"93\">12cm</text><text x=\"38\" y=\"159\">2cm</text><text x=\"430\" y=\"53\">2cm</text></g></svg></div>",
          "answer": "1.4cm",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-13-original\"><p>(가)는 길이 12cm인 띠 10개를 이어 붙입니다. 겹치는 곳은 9곳이므로 길이는 12×10−0.35×9=116.85cm입니다.</p><p>(나)는 길이 20cm인 띠 6개와 겹치는 곳 5곳으로 이루어지므로 20×6−0.35×5=118.25cm입니다. 차이는 118.25−116.85=<strong>1.4cm</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-13-original\" data-pool-index=\"1\"><p>직사각형 모양의 종이를 그림의 (가), (나)와 같은 방법으로 자른 후 0.45cm씩 겹쳐 일렬로 이어 붙여 띠를 만들었다. 두 방법으로 이어 붙인 띠 길이의 차이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:400px;height:auto;margin:.3em auto\" viewBox=\"-42.8 0 497.8 185\" role=\"img\" aria-label=\"가로 20cm 세로 15cm인 직사각형을 가는 세로로 2.5cm 간격, 나는 가로로 2.5cm 간격으로 자르는 그림\"><g fill=\"none\" stroke=\"#191511\" stroke-width=\"1.7\"><rect x=\"30\" y=\"40\" width=\"133.3\" height=\"100\" fill=\"#e8e8e8\"></rect><rect x=\"250\" y=\"40\" width=\"133.3\" height=\"100\" fill=\"#e8e8e8\"></rect><g stroke-dasharray=\"4 3\"><path d=\"M46.7 40 V140\"></path><path d=\"M63.3 40 V140\"></path><path d=\"M80 40 V140\"></path><path d=\"M96.7 40 V140\"></path><path d=\"M113.3 40 V140\"></path><path d=\"M130 40 V140\"></path><path d=\"M146.7 40 V140\"></path><path d=\"M250 56.7 H383.3\"></path><path d=\"M250 73.3 H383.3\"></path><path d=\"M250 90 H383.3\"></path><path d=\"M250 106.7 H383.3\"></path><path d=\"M250 123.3 H383.3\"></path></g></g><path class=\"dimension-arc\" d=\"M383.3 40 Q395.3 48.3 383.3 56.7\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M46.7 140 Q38.3 152 30 140\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M250 140 Q234 90 250 40\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M30 140 Q14 90 30 40\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M250 40 Q316.7 32 383.3 40\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M30 40 Q96.7 32 163.3 40\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><g fill=\"#191511\" font-size=\"14\" text-anchor=\"middle\"><text x=\"30\" y=\"19\">(가)</text><text x=\"250\" y=\"19\">(나)</text><text x=\"96.7\" y=\"33\">20cm</text><text x=\"316.7\" y=\"33\">20cm</text><text x=\"3.2\" y=\"95\">15cm</text><text x=\"223.2\" y=\"95\">15cm</text><text x=\"38.3\" y=\"163\">2.5cm</text><text x=\"403.3\" y=\"53.3\">2.5cm</text></g></svg></div>",
          "answer": "0.9cm",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-13-original\"><p>(가)는 길이 15cm인 띠 8개를 이어 붙입니다. 겹치는 곳은 7곳이므로 길이는 15×8−0.45×7=116.85cm입니다.</p><p>(나)는 길이 20cm인 띠 6개와 겹치는 곳 5곳으로 이루어지므로 20×6−0.45×5=117.75cm입니다. 차이는 117.75−116.85=<strong>0.9cm</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-13-original\" data-pool-index=\"2\"><p>직사각형 모양의 종이를 그림의 (가), (나)와 같은 방법으로 자른 후 0.35cm씩 겹쳐 일렬로 이어 붙여 띠를 만들었다. 두 방법으로 이어 붙인 띠 길이의 차이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:400px;height:auto;margin:.3em auto\" viewBox=\"-50.2 0 505.2 169\" role=\"img\" aria-label=\"가로 18cm 세로 10.5cm인 직사각형을 가는 세로로 1.5cm 간격, 나는 가로로 1.5cm 간격으로 자르는 그림\"><g fill=\"none\" stroke=\"#191511\" stroke-width=\"1.7\"><rect x=\"30\" y=\"40\" width=\"144\" height=\"84\" fill=\"#e8e8e8\"></rect><rect x=\"250\" y=\"40\" width=\"144\" height=\"84\" fill=\"#e8e8e8\"></rect><g stroke-dasharray=\"4 3\"><path d=\"M42 40 V124\"></path><path d=\"M54 40 V124\"></path><path d=\"M66 40 V124\"></path><path d=\"M78 40 V124\"></path><path d=\"M90 40 V124\"></path><path d=\"M102 40 V124\"></path><path d=\"M114 40 V124\"></path><path d=\"M126 40 V124\"></path><path d=\"M138 40 V124\"></path><path d=\"M150 40 V124\"></path><path d=\"M162 40 V124\"></path><path d=\"M250 52 H394\"></path><path d=\"M250 64 H394\"></path><path d=\"M250 76 H394\"></path><path d=\"M250 88 H394\"></path><path d=\"M250 100 H394\"></path><path d=\"M250 112 H394\"></path></g></g><path class=\"dimension-arc\" d=\"M394 40 Q406 46 394 52\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M42 124 Q36 136 30 124\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M250 124 Q234 82 250 40\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M30 124 Q14 82 30 40\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M250 40 Q322 32 394 40\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M30 40 Q102 32 174 40\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><g fill=\"#191511\" font-size=\"14\" text-anchor=\"middle\"><text x=\"30\" y=\"19\">(가)</text><text x=\"250\" y=\"19\">(나)</text><text x=\"102\" y=\"33\">18cm</text><text x=\"322\" y=\"33\">18cm</text><text x=\"-4.2\" y=\"87\">10.5cm</text><text x=\"215.8\" y=\"87\">10.5cm</text><text x=\"36\" y=\"147\">1.5cm</text><text x=\"414\" y=\"51\">1.5cm</text></g></svg></div>",
          "answer": "1.75cm",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-13-original\"><p>(가)는 길이 10.5cm인 띠 12개를 이어 붙입니다. 겹치는 곳은 11곳이므로 길이는 10.5×12−0.35×11=122.15cm입니다.</p><p>(나)는 길이 18cm인 띠 7개와 겹치는 곳 6곳으로 이루어지므로 18×7−0.35×6=123.9cm입니다. 차이는 123.9−122.15=<strong>1.75cm</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-14-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-14-original\" data-pool-index=\"0\"><p>귤 30kg이 있다. (가) 상자에는 전체의 0.5를 담고, (나) 상자에는 나머지의 0.4를 담고, (다) 상자에는 남은 귤을 모두 담았다. (가) 상자에 담은 귤은 (다) 상자에 담은 귤보다 몇 kg 더 많은가?</p></div>",
          "answer": "6kg",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-14-original\"><p>(가)에 담은 양은 30×0.5=15kg이고 남은 양은 30−15=15kg입니다.</p><p>(다)에 담은 양은 나머지의 1−0.4=0.6이므로 15×0.6=9kg입니다. 차이는 15−9=<strong>6kg</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-14-original\" data-pool-index=\"1\"><p>사과 40kg이 있다. (가) 상자에는 전체의 0.4를 담고, (나) 상자에는 나머지의 0.5를 담고, (다) 상자에는 남은 사과를 모두 담았다. (가) 상자에 담은 사과는 (다) 상자에 담은 사과보다 몇 kg 더 많은가?</p></div>",
          "answer": "4kg",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-14-original\"><p>(가)에 담은 양은 40×0.4=16kg이고 남은 양은 40−16=24kg입니다.</p><p>(다)에 담은 양은 나머지의 1−0.5=0.5이므로 24×0.5=12kg입니다. 차이는 16−12=<strong>4kg</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-14-original\" data-pool-index=\"2\"><p>감 50kg이 있다. (가) 상자에는 전체의 0.4를 담고, (나) 상자에는 나머지의 0.5를 담고, (다) 상자에는 남은 감을 모두 담았다. (가) 상자에 담은 감은 (다) 상자에 담은 감보다 몇 kg 더 많은가?</p></div>",
          "answer": "5kg",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-14-original\"><p>(가)에 담은 양은 50×0.4=20kg이고 남은 양은 50−20=30kg입니다.</p><p>(다)에 담은 양은 나머지의 1−0.5=0.5이므로 30×0.5=15kg입니다. 차이는 20−15=<strong>5kg</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-14-original\" data-pool-index=\"0\"><p>귤 80kg이 있다. (가) 상자에는 전체의 0.35를 담고, (나) 상자에는 나머지의 0.65를 담고, (다) 상자에는 남은 귤을 모두 담았다. (가) 상자에 담은 귤은 (다) 상자에 담은 귤보다 몇 kg 더 많은가?</p></div>",
          "answer": "9.8kg",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-14-original\"><p>(가)에 담은 양은 80×0.35=28kg이고 남은 양은 80−28=52kg입니다.</p><p>(다)에 담은 양은 나머지의 1−0.65=0.35이므로 52×0.35=18.2kg입니다. 차이는 28−18.2=<strong>9.8kg</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-14-original\" data-pool-index=\"1\"><p>배 120kg이 있다. (가) 상자에는 전체의 0.45를 담고, (나) 상자에는 나머지의 0.55를 담고, (다) 상자에는 남은 배를 모두 담았다. (가) 상자에 담은 배는 (다) 상자에 담은 배보다 몇 kg 더 많은가?</p></div>",
          "answer": "24.3kg",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-14-original\"><p>(가)에 담은 양은 120×0.45=54kg이고 남은 양은 120−54=66kg입니다.</p><p>(다)에 담은 양은 나머지의 1−0.55=0.45이므로 66×0.45=29.7kg입니다. 차이는 54−29.7=<strong>24.3kg</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-14-original\" data-pool-index=\"2\"><p>감 160kg이 있다. (가) 상자에는 전체의 0.35를 담고, (나) 상자에는 나머지의 0.75를 담고, (다) 상자에는 남은 감을 모두 담았다. (가) 상자에 담은 감은 (다) 상자에 담은 감보다 몇 kg 더 많은가?</p></div>",
          "answer": "30kg",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-14-original\"><p>(가)에 담은 양은 160×0.35=56kg이고 남은 양은 160−56=104kg입니다.</p><p>(다)에 담은 양은 나머지의 1−0.75=0.25이므로 104×0.25=26kg입니다. 차이는 56−26=<strong>30kg</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-15-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-15-original\" data-pool-index=\"0\"><p>소리는 기온이 10℃일 때 1초 동안 337m를 가고, 기온이 1℃ 올라갈 때마다 1초에 0.6m씩 더 빨리 간다. 기온이 16℃일 때 소리는 1초 동안 몇 m를 가는가?</p></div>",
          "answer": "340.6m",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-15-original\"><p>기온이 16−10=6℃ 올라가므로 1초 동안 가는 거리는 6×0.6=3.6m 늘어납니다.</p><p>따라서 337+3.6=<strong>340.6m</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-15-original\" data-pool-index=\"1\"><p>소리는 기온이 20℃일 때 1초 동안 343m를 가고, 기온이 1℃ 올라갈 때마다 1초에 0.5m씩 더 빨리 간다. 기온이 26℃일 때 소리는 1초 동안 몇 m를 가는가?</p></div>",
          "answer": "346m",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-15-original\"><p>기온이 26−20=6℃ 올라가므로 1초 동안 가는 거리는 6×0.5=3m 늘어납니다.</p><p>따라서 343+3=<strong>346m</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-15-original\" data-pool-index=\"2\"><p>소리는 기온이 12℃일 때 1초 동안 338m를 가고, 기온이 1℃ 올라갈 때마다 1초에 0.4m씩 더 빨리 간다. 기온이 20℃일 때 소리는 1초 동안 몇 m를 가는가?</p></div>",
          "answer": "341.2m",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-15-original\"><p>기온이 20−12=8℃ 올라가므로 1초 동안 가는 거리는 8×0.4=3.2m 늘어납니다.</p><p>따라서 338+3.2=<strong>341.2m</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-15-original\" data-pool-index=\"0\"><p>소리는 기온이 5℃일 때 1초 동안 334m를 가고, 기온이 1℃ 올라갈 때마다 1초에 0.65m씩 더 빨리 간다. 기온이 38℃일 때 소리는 1초 동안 몇 m를 가는가?</p></div>",
          "answer": "355.45m",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-15-original\"><p>기온이 38−5=33℃ 올라가므로 1초 동안 가는 거리는 33×0.65=21.45m 늘어납니다.</p><p>따라서 334+21.45=<strong>355.45m</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-15-original\" data-pool-index=\"1\"><p>소리는 기온이 8℃일 때 1초 동안 336m를 가고, 기온이 1℃ 올라갈 때마다 1초에 0.62m씩 더 빨리 간다. 기온이 41℃일 때 소리는 1초 동안 몇 m를 가는가?</p></div>",
          "answer": "356.46m",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-15-original\"><p>기온이 41−8=33℃ 올라가므로 1초 동안 가는 거리는 33×0.62=20.46m 늘어납니다.</p><p>따라서 336+20.46=<strong>356.46m</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-15-original\" data-pool-index=\"2\"><p>소리는 기온이 3℃일 때 1초 동안 332m를 가고, 기온이 1℃ 올라갈 때마다 1초에 0.58m씩 더 빨리 간다. 기온이 47℃일 때 소리는 1초 동안 몇 m를 가는가?</p></div>",
          "answer": "357.52m",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-15-original\"><p>기온이 47−3=44℃ 올라가므로 1초 동안 가는 거리는 44×0.58=25.52m 늘어납니다.</p><p>따라서 332+25.52=<strong>357.52m</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-16-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-16-original\" data-pool-index=\"0\"><p>다음을 계산하여라.</p><p>1.2+1.5+1.8+⋯+3.3+3.6</p></div>",
          "answer": "21.6",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-16-original\"><p>수는 0.3씩 늘어나므로 항의 개수는 (3.6−1.2)÷0.3+1=9개입니다.</p><p>첫 수와 끝 수의 평균은 (1.2+3.6)÷2=2.4이므로 전체 합은 2.4×9=<strong>21.6</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-16-original\" data-pool-index=\"1\"><p>다음을 계산하여라.</p><p>2.5+3+3.5+⋯+5.5+6</p></div>",
          "answer": "34",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-16-original\"><p>수는 0.5씩 늘어나므로 항의 개수는 (6−2.5)÷0.5+1=8개입니다.</p><p>첫 수와 끝 수의 평균은 (2.5+6)÷2=4.25이므로 전체 합은 4.25×8=<strong>34</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-16-original\" data-pool-index=\"2\"><p>다음을 계산하여라.</p><p>1.8+2.2+2.6+⋯+5.4+5.8</p></div>",
          "answer": "41.8",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-16-original\"><p>수는 0.4씩 늘어나므로 항의 개수는 (5.8−1.8)÷0.4+1=11개입니다.</p><p>첫 수와 끝 수의 평균은 (1.8+5.8)÷2=3.8이므로 전체 합은 3.8×11=<strong>41.8</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-16-original\" data-pool-index=\"0\"><p>다음을 계산하여라.</p><p>2.14+2.21+2.28+⋯+4.87+4.94</p></div>",
          "answer": "145.14",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-16-original\"><p>수는 0.07씩 늘어나므로 항의 개수는 (4.94−2.14)÷0.07+1=41개입니다.</p><p>첫 수와 끝 수의 평균은 (2.14+4.94)÷2=3.54이므로 전체 합은 3.54×41=<strong>145.14</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-16-original\" data-pool-index=\"1\"><p>다음을 계산하여라.</p><p>3.26+3.35+3.44+⋯+6.32+6.41</p></div>",
          "answer": "174.06",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-16-original\"><p>수는 0.09씩 늘어나므로 항의 개수는 (6.41−3.26)÷0.09+1=36개입니다.</p><p>첫 수와 끝 수의 평균은 (3.26+6.41)÷2=4.835이므로 전체 합은 4.835×36=<strong>174.06</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-16-original\" data-pool-index=\"2\"><p>다음을 계산하여라.</p><p>1.35+1.41+1.47+⋯+4.35+4.41</p></div>",
          "answer": "149.76",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-16-original\"><p>수는 0.06씩 늘어나므로 항의 개수는 (4.41−1.35)÷0.06+1=52개입니다.</p><p>첫 수와 끝 수의 평균은 (1.35+4.41)÷2=2.88이므로 전체 합은 2.88×52=<strong>149.76</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-17-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-17-original\" data-pool-index=\"0\"><p>지수는 4월에 3월 저금액의 1.5배를 저금했고, 5월에는 4월 저금액의 0.4배를 저금했다. 3월의 저금액이 2000원이라면, 3월부터 5월까지의 저금액은 모두 얼마인가?</p></div>",
          "answer": "6200원",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-17-original\"><p>4월 저금액은 2000×1.5=3000원이고, 5월 저금액은 3000×0.4=1200원입니다.</p><p>따라서 세 달 동안 저금한 돈은 2000+3000+1200=<strong>6200원</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-17-original\" data-pool-index=\"1\"><p>민호는 8월에 7월 저금액의 1.25배를 저금했고, 9월에는 8월 저금액의 0.6배를 저금했다. 7월의 저금액이 2400원이라면, 7월부터 9월까지의 저금액은 모두 얼마인가?</p></div>",
          "answer": "7200원",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-17-original\"><p>8월 저금액은 2400×1.25=3000원이고, 9월 저금액은 3000×0.6=1800원입니다.</p><p>따라서 세 달 동안 저금한 돈은 2400+3000+1800=<strong>7200원</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-17-original\" data-pool-index=\"2\"><p>서아는 6월에 5월 저금액의 1.5배를 저금했고, 7월에는 6월 저금액의 0.75배를 저금했다. 5월의 저금액이 3200원이라면, 5월부터 7월까지의 저금액은 모두 얼마인가?</p></div>",
          "answer": "11600원",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-17-original\"><p>6월 저금액은 3200×1.5=4800원이고, 7월 저금액은 4800×0.75=3600원입니다.</p><p>따라서 세 달 동안 저금한 돈은 3200+4800+3600=<strong>11600원</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-17-original\" data-pool-index=\"0\"><p>하준은 5월에 4월 저금액의 1.35배를 저금했고, 6월에는 5월 저금액의 1.5배를 저금했다. 4월의 저금액이 4600원이라면, 4월부터 6월까지의 저금액은 모두 얼마인가?</p></div>",
          "answer": "20125원",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-17-original\"><p>5월 저금액은 4600×1.35=6210원이고, 6월 저금액은 6210×1.5=9315원입니다.</p><p>따라서 세 달 동안 저금한 돈은 4600+6210+9315=<strong>20125원</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-17-original\" data-pool-index=\"1\"><p>예린은 10월에 9월 저금액의 1.75배를 저금했고, 11월에는 10월 저금액의 0.64배를 저금했다. 9월의 저금액이 5200원이라면, 9월부터 11월까지의 저금액은 모두 얼마인가?</p></div>",
          "answer": "20124원",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-17-original\"><p>10월 저금액은 5200×1.75=9100원이고, 11월 저금액은 9100×0.64=5824원입니다.</p><p>따라서 세 달 동안 저금한 돈은 5200+9100+5824=<strong>20124원</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-17-original\" data-pool-index=\"2\"><p>도현은 7월에 6월 저금액의 2.25배를 저금했고, 8월에는 7월 저금액의 0.84배를 저금했다. 6월의 저금액이 7200원이라면, 6월부터 8월까지의 저금액은 모두 얼마인가?</p></div>",
          "answer": "37008원",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-17-original\"><p>7월 저금액은 7200×2.25=16200원이고, 8월 저금액은 16200×0.84=13608원입니다.</p><p>따라서 세 달 동안 저금한 돈은 7200+16200+13608=<strong>37008원</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-18-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-18-original\" data-pool-index=\"0\"><p>유나의 한 걸음의 폭은 0.6m이고, 1분에 40걸음씩 걷는다. 집에서 학교까지 12분이 걸렸다면, 유나네 집에서 학교까지의 거리는 몇 m가 되겠는가?</p></div>",
          "answer": "288m",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-18-original\"><p>12분 동안 걸은 걸음 수는 40×12=480걸음입니다.</p><p>한 걸음이 0.6m이므로 집에서 학교까지의 거리는 0.6×480=<strong>288m</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-18-original\" data-pool-index=\"1\"><p>민재의 한 걸음의 폭은 0.8m이고, 1분에 50걸음씩 걷는다. 집에서 학교까지 14분이 걸렸다면, 민재네 집에서 학교까지의 거리는 몇 m가 되겠는가?</p></div>",
          "answer": "560m",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-18-original\"><p>14분 동안 걸은 걸음 수는 50×14=700걸음입니다.</p><p>한 걸음이 0.8m이므로 집에서 학교까지의 거리는 0.8×700=<strong>560m</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-18-original\" data-pool-index=\"2\"><p>소율의 한 걸음의 폭은 0.7m이고, 1분에 60걸음씩 걷는다. 집에서 학교까지 15분이 걸렸다면, 소율네 집에서 학교까지의 거리는 몇 m가 되겠는가?</p></div>",
          "answer": "630m",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-18-original\"><p>15분 동안 걸은 걸음 수는 60×15=900걸음입니다.</p><p>한 걸음이 0.7m이므로 집에서 학교까지의 거리는 0.7×900=<strong>630m</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-18-original\" data-pool-index=\"0\"><p>지호의 한 걸음의 폭은 0.85m이고, 1분에 105걸음씩 걷는다. 집에서 학교까지 24분이 걸렸다면, 지호네 집에서 학교까지의 거리는 몇 m가 되겠는가?</p></div>",
          "answer": "2142m",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-18-original\"><p>24분 동안 걸은 걸음 수는 105×24=2520걸음입니다.</p><p>한 걸음이 0.85m이므로 집에서 학교까지의 거리는 0.85×2520=<strong>2142m</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-18-original\" data-pool-index=\"1\"><p>서윤의 한 걸음의 폭은 0.78m이고, 1분에 96걸음씩 걷는다. 집에서 학교까지 25분이 걸렸다면, 서윤네 집에서 학교까지의 거리는 몇 m가 되겠는가?</p></div>",
          "answer": "1872m",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-18-original\"><p>25분 동안 걸은 걸음 수는 96×25=2400걸음입니다.</p><p>한 걸음이 0.78m이므로 집에서 학교까지의 거리는 0.78×2400=<strong>1872m</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-18-original\" data-pool-index=\"2\"><p>도하의 한 걸음의 폭은 0.65m이고, 1분에 112걸음씩 걷는다. 집에서 학교까지 36분이 걸렸다면, 도하네 집에서 학교까지의 거리는 몇 m가 되겠는가?</p></div>",
          "answer": "2620.8m",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-18-original\"><p>36분 동안 걸은 걸음 수는 112×36=4032걸음입니다.</p><p>한 걸음이 0.65m이므로 집에서 학교까지의 거리는 0.65×4032=<strong>2620.8m</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-19-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-19-original\" data-pool-index=\"0\"><p>1분에 480m를 달리는 기차가 1000m 되는 터널을 완전히 통과하는 데 2분 30초가 걸렸다. 이 기차의 길이를 구하여라.</p></div>",
          "answer": "200m",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-19-original\"><p>2분 30초는 2.5분이므로 기차 앞부분이 이동한 거리는 480×2.5=1200m입니다.</p><p>기차가 완전히 지나갈 때까지 앞부분은 터널 길이와 기차 길이의 합만큼 이동하므로 기차의 길이는 1200−1000=<strong>200m</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-19-original\" data-pool-index=\"1\"><p>1분에 540m를 달리는 기차가 1100m 되는 터널을 완전히 통과하는 데 2분 12초가 걸렸다. 이 기차의 길이를 구하여라.</p></div>",
          "answer": "88m",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-19-original\"><p>2분 12초는 2.2분이므로 기차 앞부분이 이동한 거리는 540×2.2=1188m입니다.</p><p>기차가 완전히 지나갈 때까지 앞부분은 터널 길이와 기차 길이의 합만큼 이동하므로 기차의 길이는 1188−1100=<strong>88m</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-19-original\" data-pool-index=\"2\"><p>1분에 600m를 달리는 기차가 1400m 되는 터널을 완전히 통과하는 데 2분 36초가 걸렸다. 이 기차의 길이를 구하여라.</p></div>",
          "answer": "160m",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-19-original\"><p>2분 36초는 2.6분이므로 기차 앞부분이 이동한 거리는 600×2.6=1560m입니다.</p><p>기차가 완전히 지나갈 때까지 앞부분은 터널 길이와 기차 길이의 합만큼 이동하므로 기차의 길이는 1560−1400=<strong>160m</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-19-original\" data-pool-index=\"0\"><p>1분에 1250m를 달리는 기차가 3800m 되는 터널을 완전히 통과하는 데 3분 42초가 걸렸다. 이 기차의 길이를 구하여라.</p></div>",
          "answer": "825m",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-19-original\"><p>3분 42초는 3.7분이므로 기차 앞부분이 이동한 거리는 1250×3.7=4625m입니다.</p><p>기차가 완전히 지나갈 때까지 앞부분은 터널 길이와 기차 길이의 합만큼 이동하므로 기차의 길이는 4625−3800=<strong>825m</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-19-original\" data-pool-index=\"1\"><p>1분에 920m를 달리는 기차가 2750m 되는 터널을 완전히 통과하는 데 3분 12초가 걸렸다. 이 기차의 길이를 구하여라.</p></div>",
          "answer": "194m",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-19-original\"><p>3분 12초는 3.2분이므로 기차 앞부분이 이동한 거리는 920×3.2=2944m입니다.</p><p>기차가 완전히 지나갈 때까지 앞부분은 터널 길이와 기차 길이의 합만큼 이동하므로 기차의 길이는 2944−2750=<strong>194m</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-19-original\" data-pool-index=\"2\"><p>1분에 1080m를 달리는 기차가 4300m 되는 터널을 완전히 통과하는 데 4분 18초가 걸렸다. 이 기차의 길이를 구하여라.</p></div>",
          "answer": "344m",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-19-original\"><p>4분 18초는 4.3분이므로 기차 앞부분이 이동한 거리는 1080×4.3=4644m입니다.</p><p>기차가 완전히 지나갈 때까지 앞부분은 터널 길이와 기차 길이의 합만큼 이동하므로 기차의 길이는 4644−4300=<strong>344m</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-2-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-2-original\" data-pool-index=\"0\"><p>[㉮, ㉯]는 ㉮와 ㉯의 곱의 자연수 부분을, (㉮, ㉯)는 ㉮와 ㉯의 곱의 소수 부분을 나타낸다고 할 때, 다음을 계산하여라.</p><p>([7, 1.6], (4, 2.3))</p></div>",
          "answer": "0.2",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-2-original\"><p>7×1.6=11.2이므로 [7, 1.6]=11입니다. 4×2.3=9.2이므로 (4, 2.3)=0.2입니다.</p><p>11×0.2=2.2의 소수 부분은 <strong>0.2</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-2-original\" data-pool-index=\"1\"><p>[㉮, ㉯]는 ㉮와 ㉯의 곱의 자연수 부분을, (㉮, ㉯)는 ㉮와 ㉯의 곱의 소수 부분을 나타낸다고 할 때, 다음을 계산하여라.</p><p>([6, 2.4], (7, 1.3))</p></div>",
          "answer": "0.4",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-2-original\"><p>6×2.4=14.4이므로 [6, 2.4]=14입니다. 7×1.3=9.1이므로 (7, 1.3)=0.1입니다.</p><p>14×0.1=1.4의 소수 부분은 <strong>0.4</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-2-original\" data-pool-index=\"2\"><p>[㉮, ㉯]는 ㉮와 ㉯의 곱의 자연수 부분을, (㉮, ㉯)는 ㉮와 ㉯의 곱의 소수 부분을 나타낸다고 할 때, 다음을 계산하여라.</p><p>([9, 1.3], (3, 4.6))</p></div>",
          "answer": "0.8",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-2-original\"><p>9×1.3=11.7이므로 [9, 1.3]=11입니다. 3×4.6=13.8이므로 (3, 4.6)=0.8입니다.</p><p>11×0.8=8.8의 소수 부분은 <strong>0.8</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-2-original\" data-pool-index=\"0\"><p>[㉮, ㉯]는 ㉮와 ㉯의 곱의 자연수 부분을, (㉮, ㉯)는 ㉮와 ㉯의 곱의 소수 부분을 나타낸다고 할 때, 다음을 계산하여라.</p><p>([13, 4.27], (19, 2.58))</p></div>",
          "answer": "0.1",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-2-original\"><p>13×4.27=55.51이므로 [13, 4.27]=55입니다. 19×2.58=49.02이므로 (19, 2.58)=0.02입니다.</p><p>55×0.02=1.1의 소수 부분은 <strong>0.1</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-2-original\" data-pool-index=\"1\"><p>[㉮, ㉯]는 ㉮와 ㉯의 곱의 자연수 부분을, (㉮, ㉯)는 ㉮와 ㉯의 곱의 소수 부분을 나타낸다고 할 때, 다음을 계산하여라.</p><p>([17, 3.46], (23, 1.82))</p></div>",
          "answer": "0.88",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-2-original\"><p>17×3.46=58.82이므로 [17, 3.46]=58입니다. 23×1.82=41.86이므로 (23, 1.82)=0.86입니다.</p><p>58×0.86=49.88의 소수 부분은 <strong>0.88</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-2-original\" data-pool-index=\"2\"><p>[㉮, ㉯]는 ㉮와 ㉯의 곱의 자연수 부분을, (㉮, ㉯)는 ㉮와 ㉯의 곱의 소수 부분을 나타낸다고 할 때, 다음을 계산하여라.</p><p>([14, 5.38], (26, 3.17))</p></div>",
          "answer": "0.5",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-2-original\"><p>14×5.38=75.32이므로 [14, 5.38]=75입니다. 26×3.17=82.42이므로 (26, 3.17)=0.42입니다.</p><p>75×0.42=31.5의 소수 부분은 <strong>0.5</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-20-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-20-original\" data-pool-index=\"0\"><p>가람네 학교의 5학년 남학생 수는 100명이고 여학생 수는 남학생 수의 0.5라고 한다. 수학을 좋아하는 학생 수가 5학년 전체 학생 수의 0.4이고, 수학을 좋아하는 남학생 수는 전체 남학생 수의 0.3라고 할 때, 수학을 좋아하는 여학생은 몇 명인가?</p></div>",
          "answer": "30명",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-20-original\"><p>여학생은 100×0.5=50명이므로 5학년 전체는 150명입니다. 수학을 좋아하는 학생은 150×0.4=60명입니다.</p><p>수학을 좋아하는 남학생은 100×0.3=30명이므로 수학을 좋아하는 여학생은 60−30=<strong>30명</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-20-original\" data-pool-index=\"1\"><p>다온네 학교의 5학년 남학생 수는 60명이고 여학생 수는 남학생 수의 0.5라고 한다. 수학을 좋아하는 학생 수가 5학년 전체 학생 수의 0.6이고, 수학을 좋아하는 남학생 수는 전체 남학생 수의 0.5라고 할 때, 수학을 좋아하는 여학생은 몇 명인가?</p></div>",
          "answer": "24명",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-20-original\"><p>여학생은 60×0.5=30명이므로 5학년 전체는 90명입니다. 수학을 좋아하는 학생은 90×0.6=54명입니다.</p><p>수학을 좋아하는 남학생은 60×0.5=30명이므로 수학을 좋아하는 여학생은 54−30=<strong>24명</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-20-original\" data-pool-index=\"2\"><p>송이네 학교의 5학년 남학생 수는 80명이고 여학생 수는 남학생 수의 0.75라고 한다. 수학을 좋아하는 학생 수가 5학년 전체 학생 수의 0.4이고, 수학을 좋아하는 남학생 수는 전체 남학생 수의 0.5라고 할 때, 수학을 좋아하는 여학생은 몇 명인가?</p></div>",
          "answer": "16명",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-20-original\"><p>여학생은 80×0.75=60명이므로 5학년 전체는 140명입니다. 수학을 좋아하는 학생은 140×0.4=56명입니다.</p><p>수학을 좋아하는 남학생은 80×0.5=40명이므로 수학을 좋아하는 여학생은 56−40=<strong>16명</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-20-original\" data-pool-index=\"0\"><p>서준네 학교의 5학년 남학생 수는 240명이고 여학생 수는 남학생 수의 0.75라고 한다. 수학을 좋아하는 학생 수가 5학년 전체 학생 수의 0.45이고, 수학을 좋아하는 남학생 수는 전체 남학생 수의 0.35라고 할 때, 수학을 좋아하는 여학생은 몇 명인가?</p></div>",
          "answer": "105명",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-20-original\"><p>여학생은 240×0.75=180명이므로 5학년 전체는 420명입니다. 수학을 좋아하는 학생은 420×0.45=189명입니다.</p><p>수학을 좋아하는 남학생은 240×0.35=84명이므로 수학을 좋아하는 여학생은 189−84=<strong>105명</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-20-original\" data-pool-index=\"1\"><p>나은네 학교의 5학년 남학생 수는 160명이고 여학생 수는 남학생 수의 0.75라고 한다. 수학을 좋아하는 학생 수가 5학년 전체 학생 수의 0.35이고, 수학을 좋아하는 남학생 수는 전체 남학생 수의 0.35라고 할 때, 수학을 좋아하는 여학생은 몇 명인가?</p></div>",
          "answer": "42명",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-20-original\"><p>여학생은 160×0.75=120명이므로 5학년 전체는 280명입니다. 수학을 좋아하는 학생은 280×0.35=98명입니다.</p><p>수학을 좋아하는 남학생은 160×0.35=56명이므로 수학을 좋아하는 여학생은 98−56=<strong>42명</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-20-original\" data-pool-index=\"2\"><p>이안네 학교의 5학년 남학생 수는 320명이고 여학생 수는 남학생 수의 0.75라고 한다. 수학을 좋아하는 학생 수가 5학년 전체 학생 수의 0.55이고, 수학을 좋아하는 남학생 수는 전체 남학생 수의 0.35라고 할 때, 수학을 좋아하는 여학생은 몇 명인가?</p></div>",
          "answer": "196명",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-20-original\"><p>여학생은 320×0.75=240명이므로 5학년 전체는 560명입니다. 수학을 좋아하는 학생은 560×0.55=308명입니다.</p><p>수학을 좋아하는 남학생은 320×0.35=112명이므로 수학을 좋아하는 여학생은 308−112=<strong>196명</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-21-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-21-original\" data-pool-index=\"0\"><p>한 장의 두께가 0.05cm인 종이가 있다. 이 종이를 반으로 잘라 그 위에 겹쳐 놓고, 겹쳐진 종이를 다시 반으로 잘라 그 위에 또 겹쳐 놓는다. 이런 방법으로 종이를 5번 잘라서 겹쳐 놓았을 때, 쌓인 종이 전체의 높이는 몇 cm인가?</p></div>",
          "answer": "1.6cm",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-21-original\"><p>한 번 자르고 겹칠 때마다 겹수는 2배가 됩니다. 다섯 번 겹치면 2를 다섯 번 곱한 32겹입니다.</p><p>전체 높이는 0.05×32=<strong>1.6cm</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-21-original\" data-pool-index=\"1\"><p>한 장의 두께가 0.04cm인 종이가 있다. 이 종이를 반으로 잘라 그 위에 겹쳐 놓고, 겹쳐진 종이를 다시 반으로 잘라 그 위에 또 겹쳐 놓는다. 이런 방법으로 종이를 6번 잘라서 겹쳐 놓았을 때, 쌓인 종이 전체의 높이는 몇 cm인가?</p></div>",
          "answer": "2.56cm",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-21-original\"><p>한 번 자르고 겹칠 때마다 겹수는 2배가 됩니다. 여섯 번 겹치면 2를 여섯 번 곱한 64겹입니다.</p><p>전체 높이는 0.04×64=<strong>2.56cm</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-21-original\" data-pool-index=\"2\"><p>한 장의 두께가 0.06cm인 종이가 있다. 이 종이를 반으로 잘라 그 위에 겹쳐 놓고, 겹쳐진 종이를 다시 반으로 잘라 그 위에 또 겹쳐 놓는다. 이런 방법으로 종이를 5번 잘라서 겹쳐 놓았을 때, 쌓인 종이 전체의 높이는 몇 cm인가?</p></div>",
          "answer": "1.92cm",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-21-original\"><p>한 번 자르고 겹칠 때마다 겹수는 2배가 됩니다. 다섯 번 겹치면 2를 다섯 번 곱한 32겹입니다.</p><p>전체 높이는 0.06×32=<strong>1.92cm</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-21-original\" data-pool-index=\"0\"><p>한 장의 두께가 0.07cm인 종이가 있다. 이 종이를 반으로 잘라 그 위에 겹쳐 놓고, 겹쳐진 종이를 다시 반으로 잘라 그 위에 또 겹쳐 놓는다. 이런 방법으로 종이를 9번 잘라서 겹쳐 놓았을 때, 쌓인 종이 전체의 높이는 몇 cm인가?</p></div>",
          "answer": "35.84cm",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-21-original\"><p>한 번 자르고 겹칠 때마다 겹수는 2배가 됩니다. 아홉 번 겹치면 2를 아홉 번 곱한 512겹입니다.</p><p>전체 높이는 0.07×512=<strong>35.84cm</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-21-original\" data-pool-index=\"1\"><p>한 장의 두께가 0.03cm인 종이가 있다. 이 종이를 반으로 잘라 그 위에 겹쳐 놓고, 겹쳐진 종이를 다시 반으로 잘라 그 위에 또 겹쳐 놓는다. 이런 방법으로 종이를 10번 잘라서 겹쳐 놓았을 때, 쌓인 종이 전체의 높이는 몇 cm인가?</p></div>",
          "answer": "30.72cm",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-21-original\"><p>한 번 자르고 겹칠 때마다 겹수는 2배가 됩니다. 열 번 겹치면 2를 열 번 곱한 1024겹입니다.</p><p>전체 높이는 0.03×1024=<strong>30.72cm</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-21-original\" data-pool-index=\"2\"><p>한 장의 두께가 0.05cm인 종이가 있다. 이 종이를 반으로 잘라 그 위에 겹쳐 놓고, 겹쳐진 종이를 다시 반으로 잘라 그 위에 또 겹쳐 놓는다. 이런 방법으로 종이를 11번 잘라서 겹쳐 놓았을 때, 쌓인 종이 전체의 높이는 몇 cm인가?</p></div>",
          "answer": "102.4cm",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-21-original\"><p>한 번 자르고 겹칠 때마다 겹수는 2배가 됩니다. 열한 번 겹치면 2를 열한 번 곱한 2048겹입니다.</p><p>전체 높이는 0.05×2048=<strong>102.4cm</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-22-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-22-original\" data-pool-index=\"0\"><p>두 자연수 가와 나가 있다. 가/5+나/10을 계산한 값을 반올림하여 소수 첫째 자리까지 나타낸 값이 0.4라고 한다. 자연수 가와 나의 값을 각각 구하여라.</p></div>",
          "answer": "가=1, 나=2",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-22-original\"><p>반올림하기 전의 값은 0.35 이상 0.45 미만입니다. 가와 나는 자연수이므로 가/5+나/10&lt;0.45에서 가는 1뿐입니다.</p><p>가=1일 때 나=1이면 0.3, 나=2이면 0.4, 나=3이면 0.5이므로 나=2만 조건을 만족합니다. 따라서 <strong>가=1, 나=2</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-22-original\" data-pool-index=\"1\"><p>두 자연수 가와 나가 있다. 가/8+나/5를 계산한 값을 반올림하여 소수 첫째 자리까지 나타낸 값이 0.6이라고 한다. 자연수 가와 나의 값을 각각 구하여라.</p></div>",
          "answer": "가=3, 나=1",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-22-original\"><p>반올림하기 전의 값은 0.55 이상 0.65 미만입니다. 가와 나는 자연수이므로 가/8+나/5&lt;0.65에서 가는 1 또는 2 또는 3입니다.</p><p>가=1일 때 나=1이면 0.325, 나=2이면 0.525, 나=3이면 0.725이므로 조건을 만족하지 못합니다. 가=2일 때 나=1이면 0.45, 나=2이면 0.65이므로 조건을 만족하지 못합니다. 가=3일 때 나=1이면 0.575, 나=2이면 0.775이므로 나=1만 조건을 만족합니다. 따라서 <strong>가=3, 나=1</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-22-original\" data-pool-index=\"2\"><p>두 자연수 가와 나가 있다. 가/10+나/5를 계산한 값을 반올림하여 소수 첫째 자리까지 나타낸 값이 0.4라고 한다. 자연수 가와 나의 값을 각각 구하여라.</p></div>",
          "answer": "가=2, 나=1",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-22-original\"><p>반올림하기 전의 값은 0.35 이상 0.45 미만입니다. 가와 나는 자연수이므로 가/10+나/5&lt;0.45에서 가는 1 또는 2입니다.</p><p>가=1일 때 나=1이면 0.3, 나=2이면 0.5이므로 조건을 만족하지 못합니다. 가=2일 때 나=1이면 0.4, 나=2이면 0.6이므로 나=1만 조건을 만족합니다. 따라서 <strong>가=2, 나=1</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-22-original\" data-pool-index=\"0\"><p>두 자연수 가와 나가 있다. 가/2+나/5를 계산한 값을 반올림하여 소수 첫째 자리까지 나타낸 값이 1.5라고 한다. 자연수 가와 나의 값을 각각 구하여라.</p></div>",
          "answer": "가=1, 나=5",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-22-original\"><p>반올림하기 전의 값은 1.45 이상 1.55 미만입니다. 가와 나는 자연수이므로 가/2+나/5&lt;1.55에서 가는 1 또는 2입니다.</p><p>가=1일 때 나=1이면 0.7, 나=2이면 0.9, 나=3이면 1.1, 나=4이면 1.3, 나=5이면 1.5, 나=6이면 1.7이므로 나=5만 조건을 만족합니다. 가=2일 때 나=1이면 1.2, 나=2이면 1.4, 나=3이면 1.6이므로 조건을 만족하지 못합니다. 따라서 <strong>가=1, 나=5</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-22-original\" data-pool-index=\"1\"><p>두 자연수 가와 나가 있다. 가/5+나/2를 계산한 값을 반올림하여 소수 첫째 자리까지 나타낸 값이 1.6이라고 한다. 자연수 가와 나의 값을 각각 구하여라.</p></div>",
          "answer": "가=3, 나=2",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-22-original\"><p>반올림하기 전의 값은 1.55 이상 1.65 미만입니다. 가와 나는 자연수이므로 가/5+나/2&lt;1.65에서 가는 1 또는 2 또는 3 또는 4 또는 5입니다.</p><p>가=1일 때 나=1이면 0.7, 나=2이면 1.2, 나=3이면 1.7이므로 조건을 만족하지 못합니다. 가=2일 때 나=1이면 0.9, 나=2이면 1.4, 나=3이면 1.9이므로 조건을 만족하지 못합니다. 가=3일 때 나=1이면 1.1, 나=2이면 1.6, 나=3이면 2.1이므로 나=2만 조건을 만족합니다. 가=4일 때 나=1이면 1.3, 나=2이면 1.8이므로 조건을 만족하지 못합니다. 가=5일 때 나=1이면 1.5, 나=2이면 2이므로 조건을 만족하지 못합니다. 따라서 <strong>가=3, 나=2</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-22-original\" data-pool-index=\"2\"><p>두 자연수 가와 나가 있다. 가/2+나/5를 계산한 값을 반올림하여 소수 첫째 자리까지 나타낸 값이 1.8이라고 한다. 자연수 가와 나의 값을 각각 구하여라.</p></div>",
          "answer": "가=2, 나=4",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-22-original\"><p>반올림하기 전의 값은 1.75 이상 1.85 미만입니다. 가와 나는 자연수이므로 가/2+나/5&lt;1.85에서 가는 1 또는 2 또는 3입니다.</p><p>가=1일 때 나=1이면 0.7, 나=2이면 0.9, 나=3이면 1.1, 나=4이면 1.3, 나=5이면 1.5, 나=6이면 1.7, 나=7이면 1.9이므로 조건을 만족하지 못합니다. 가=2일 때 나=1이면 1.2, 나=2이면 1.4, 나=3이면 1.6, 나=4이면 1.8, 나=5이면 2이므로 나=4만 조건을 만족합니다. 가=3일 때 나=1이면 1.7, 나=2이면 1.9이므로 조건을 만족하지 못합니다. 따라서 <strong>가=2, 나=4</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-23-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-23-original\" data-pool-index=\"0\"><p>어떤 자연수와 3.4를 곱한 후, 그 답에 소수점을 찍지 않았더니 578이 되었다. 잘못 계산한 값과 바르게 계산한 값의 차를 구하여라.</p></div>",
          "answer": "520.2",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-23-original\"><p>한 자리 소수인 3.4의 곱에서 소수점을 빠뜨리면 바른 값의 10배가 됩니다. 바르게 계산한 값은 578÷10=57.8입니다.</p><p>두 값의 차는 578−57.8=<strong>520.2</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-23-original\" data-pool-index=\"1\"><p>어떤 자연수와 5.7을 곱한 후, 그 답에 소수점을 찍지 않았더니 798이 되었다. 잘못 계산한 값과 바르게 계산한 값의 차를 구하여라.</p></div>",
          "answer": "718.2",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-23-original\"><p>한 자리 소수인 5.7의 곱에서 소수점을 빠뜨리면 바른 값의 10배가 됩니다. 바르게 계산한 값은 798÷10=79.8입니다.</p><p>두 값의 차는 798−79.8=<strong>718.2</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-23-original\" data-pool-index=\"2\"><p>어떤 자연수와 4.3을 곱한 후, 그 답에 소수점을 찍지 않았더니 1118이 되었다. 잘못 계산한 값과 바르게 계산한 값의 차를 구하여라.</p></div>",
          "answer": "1006.2",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-23-original\"><p>한 자리 소수인 4.3의 곱에서 소수점을 빠뜨리면 바른 값의 10배가 됩니다. 바르게 계산한 값은 1118÷10=111.8입니다.</p><p>두 값의 차는 1118−111.8=<strong>1006.2</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-23-original\" data-pool-index=\"0\"><p>어떤 자연수와 12.35를 곱한 후, 그 답에 소수점을 찍지 않았더니 20995가 되었다. 잘못 계산한 값과 바르게 계산한 값의 차를 구하여라.</p></div>",
          "answer": "20785.05",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-23-original\"><p>두 자리 소수인 12.35의 곱에서 소수점을 빠뜨리면 바른 값의 100배가 됩니다. 바르게 계산한 값은 20995÷100=209.95입니다.</p><p>두 값의 차는 20995−209.95=<strong>20785.05</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-23-original\" data-pool-index=\"1\"><p>어떤 자연수와 27.65를 곱한 후, 그 답에 소수점을 찍지 않았더니 52535가 되었다. 잘못 계산한 값과 바르게 계산한 값의 차를 구하여라.</p></div>",
          "answer": "52009.65",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-23-original\"><p>두 자리 소수인 27.65의 곱에서 소수점을 빠뜨리면 바른 값의 100배가 됩니다. 바르게 계산한 값은 52535÷100=525.35입니다.</p><p>두 값의 차는 52535−525.35=<strong>52009.65</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-23-original\" data-pool-index=\"2\"><p>어떤 자연수와 36.85를 곱한 후, 그 답에 소수점을 찍지 않았더니 62645가 되었다. 잘못 계산한 값과 바르게 계산한 값의 차를 구하여라.</p></div>",
          "answer": "62018.55",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-23-original\"><p>두 자리 소수인 36.85의 곱에서 소수점을 빠뜨리면 바른 값의 100배가 됩니다. 바르게 계산한 값은 62645÷100=626.45입니다.</p><p>두 값의 차는 62645−626.45=<strong>62018.55</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-24-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-24-original\" data-pool-index=\"0\"><p>4.3에 어떤 자연수를 곱한 후 그 답에 소수점을 찍지 않았더니 정답보다 541.8만큼 크게 되었다. 어떤 자연수를 구하여라.</p></div>",
          "answer": "14",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-24-original\"><p>소수점을 빠뜨린 값은 바른 값의 10배이므로 두 값의 차 541.8은 바른 값의 9배입니다. 바른 값은 541.8÷9=60.2입니다.</p><p>어떤 자연수는 60.2÷4.3=<strong>14</strong>입니다. 확인하면 602−60.2=541.8입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-24-original\" data-pool-index=\"1\"><p>2.7에 어떤 자연수를 곱한 후 그 답에 소수점을 찍지 않았더니 정답보다 315.9만큼 크게 되었다. 어떤 자연수를 구하여라.</p></div>",
          "answer": "13",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-24-original\"><p>소수점을 빠뜨린 값은 바른 값의 10배이므로 두 값의 차 315.9는 바른 값의 9배입니다. 바른 값은 315.9÷9=35.1입니다.</p><p>어떤 자연수는 35.1÷2.7=<strong>13</strong>입니다. 확인하면 351−35.1=315.9입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-24-original\" data-pool-index=\"2\"><p>6.4에 어떤 자연수를 곱한 후 그 답에 소수점을 찍지 않았더니 정답보다 633.6만큼 크게 되었다. 어떤 자연수를 구하여라.</p></div>",
          "answer": "11",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-24-original\"><p>소수점을 빠뜨린 값은 바른 값의 10배이므로 두 값의 차 633.6은 바른 값의 9배입니다. 바른 값은 633.6÷9=70.4입니다.</p><p>어떤 자연수는 70.4÷6.4=<strong>11</strong>입니다. 확인하면 704−70.4=633.6입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-24-original\" data-pool-index=\"0\"><p>14.35에 어떤 자연수를 곱한 후 그 답에 소수점을 찍지 않았더니 정답보다 32674.95만큼 크게 되었다. 어떤 자연수를 구하여라.</p></div>",
          "answer": "23",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-24-original\"><p>소수점을 빠뜨린 값은 바른 값의 100배이므로 두 값의 차 32674.95는 바른 값의 99배입니다. 바른 값은 32674.95÷99=330.05입니다.</p><p>어떤 자연수는 330.05÷14.35=<strong>23</strong>입니다. 확인하면 33005−330.05=32674.95입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-24-original\" data-pool-index=\"1\"><p>27.65에 어떤 자연수를 곱한 후 그 답에 소수점을 찍지 않았더니 정답보다 52009.65만큼 크게 되었다. 어떤 자연수를 구하여라.</p></div>",
          "answer": "19",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-24-original\"><p>소수점을 빠뜨린 값은 바른 값의 100배이므로 두 값의 차 52009.65는 바른 값의 99배입니다. 바른 값은 52009.65÷99=525.35입니다.</p><p>어떤 자연수는 525.35÷27.65=<strong>19</strong>입니다. 확인하면 52535−525.35=52009.65입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-24-original\" data-pool-index=\"2\"><p>36.85에 어떤 자연수를 곱한 후 그 답에 소수점을 찍지 않았더니 정답보다 62018.55만큼 크게 되었다. 어떤 자연수를 구하여라.</p></div>",
          "answer": "17",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-24-original\"><p>소수점을 빠뜨린 값은 바른 값의 100배이므로 두 값의 차 62018.55는 바른 값의 99배입니다. 바른 값은 62018.55÷99=626.45입니다.</p><p>어떤 자연수는 626.45÷36.85=<strong>17</strong>입니다. 확인하면 62645−626.45=62018.55입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-25-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-25-original\" data-pool-index=\"0\"><p>다음을 계산하여라.</p><p>(1) 2.4×3.5−1.2×0.5<br>(2) (40−18)×4.5+2.5×4<br>(3) 27.5×2×1.8+22.5×2×1.8<br>(4) 3×6.5−1.4×0.25+0.36×5<br>(5) 0.15×12+0.03×24−0.04×36<br>(6) (2.5×3.2−1.5×2)×0.5</p></div>",
          "answer": "(1) 7.8, (2) 109, (3) 180, (4) 20.95, (5) 1.08, (6) 2.5",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-25-original\"><p>(1) 8.4−0.6=<strong>7.8</strong></p><p>(2) 22×4.5+10=<strong>109</strong></p><p>(3) (27.5+22.5)×2×1.8=<strong>180</strong></p><p>(4) 19.5−0.35+1.8=<strong>20.95</strong></p><p>(5) 1.8+0.72−1.44=<strong>1.08</strong></p><p>(6) (8−3)×0.5=<strong>2.5</strong></p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-25-original\" data-pool-index=\"1\"><p>다음을 계산하여라.</p><p>(1) 3.6×2.5−2.4×0.5<br>(2) (52−27)×3.5+1.5×6<br>(3) 32.5×4×1.6+17.5×4×1.6<br>(4) 4×5.5−1.8×0.35+0.65×6<br>(5) 0.12×15+0.04×30−0.05×45<br>(6) (4.5×2.4−2.5×4)×0.5</p></div>",
          "answer": "(1) 7.8, (2) 96.5, (3) 320, (4) 25.27, (5) 0.75, (6) 0.4",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-25-original\"><p>(1) 9−1.2=<strong>7.8</strong></p><p>(2) 25×3.5+9=<strong>96.5</strong></p><p>(3) (32.5+17.5)×4×1.6=<strong>320</strong></p><p>(4) 22−0.63+3.9=<strong>25.27</strong></p><p>(5) 1.8+1.2−2.25=<strong>0.75</strong></p><p>(6) (10.8−10)×0.5=<strong>0.4</strong></p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-25-original\" data-pool-index=\"2\"><p>다음을 계산하여라.</p><p>(1) 4.2×2.5−1.6×0.5<br>(2) (36−19)×5.5+2.5×5<br>(3) 42.5×2×2.4+7.5×2×2.4<br>(4) 5×4.5−1.2×0.28+0.45×4<br>(5) 0.18×14+0.05×28−0.06×42<br>(6) (6.5×3.2−3.5×2)×0.5</p></div>",
          "answer": "(1) 9.7, (2) 106, (3) 240, (4) 23.964, (5) 1.4, (6) 6.9",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-25-original\"><p>(1) 10.5−0.8=<strong>9.7</strong></p><p>(2) 17×5.5+12.5=<strong>106</strong></p><p>(3) (42.5+7.5)×2×2.4=<strong>240</strong></p><p>(4) 22.5−0.336+1.8=<strong>23.964</strong></p><p>(5) 2.52+1.4−2.52=<strong>1.4</strong></p><p>(6) (20.8−7)×0.5=<strong>6.9</strong></p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-25-original\" data-pool-index=\"0\"><p>다음을 계산하여라.</p><p>(1) 5.84×4.75−2.36×1.8<br>(2) (74−38)×6.75+4.8×9<br>(3) 37.5×4×5.24+12.5×4×5.24<br>(4) 8×6.375−2.4×0.58+0.86×7<br>(5) 0.36×13+0.07×26−0.12×39<br>(6) (6.15×4.8−3.26×4.5)×0.35</p></div>",
          "answer": "(1) 23.492, (2) 286.2, (3) 1048, (4) 55.628, (5) 1.82, (6) 5.1975",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-25-original\"><p>(1) 27.74−4.248=<strong>23.492</strong></p><p>(2) 36×6.75+43.2=<strong>286.2</strong></p><p>(3) (37.5+12.5)×4×5.24=<strong>1048</strong></p><p>(4) 51−1.392+6.02=<strong>55.628</strong></p><p>(5) 4.68+1.82−4.68=<strong>1.82</strong></p><p>(6) (29.52−14.67)×0.35=<strong>5.1975</strong></p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-25-original\" data-pool-index=\"1\"><p>다음을 계산하여라.</p><p>(1) 7.26×3.45−3.84×2.5<br>(2) (86−47)×5.85+3.6×7<br>(3) 72.5×5×4.16+27.5×5×4.16<br>(4) 9×7.65−3.2×0.74+0.92×8<br>(5) 0.42×17+0.05×34−0.14×51<br>(6) (7.35×5.6−2.78×3.5)×0.45</p></div>",
          "answer": "(1) 15.447, (2) 253.35, (3) 2080, (4) 73.842, (5) 1.7, (6) 14.1435",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-25-original\"><p>(1) 25.047−9.6=<strong>15.447</strong></p><p>(2) 39×5.85+25.2=<strong>253.35</strong></p><p>(3) (72.5+27.5)×5×4.16=<strong>2080</strong></p><p>(4) 68.85−2.368+7.36=<strong>73.842</strong></p><p>(5) 7.14+1.7−7.14=<strong>1.7</strong></p><p>(6) (41.16−9.73)×0.45=<strong>14.1435</strong></p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-25-original\" data-pool-index=\"2\"><p>다음을 계산하여라.</p><p>(1) 9.35×2.64−5.28×3.5<br>(2) (93−54)×8.25+2.4×11<br>(3) 62.5×6×3.85+37.5×6×3.85<br>(4) 7×9.28−1.5×0.63+0.78×9<br>(5) 0.54×16+0.06×32−0.17×48<br>(6) (8.45×6.2−4.32×2.5)×0.25</p></div>",
          "answer": "(1) 6.204, (2) 348.15, (3) 2310, (4) 71.035, (5) 2.4, (6) 10.3975",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-25-original\"><p>(1) 24.684−18.48=<strong>6.204</strong></p><p>(2) 39×8.25+26.4=<strong>348.15</strong></p><p>(3) (62.5+37.5)×6×3.85=<strong>2310</strong></p><p>(4) 64.96−0.945+7.02=<strong>71.035</strong></p><p>(5) 8.64+1.92−8.16=<strong>2.4</strong></p><p>(6) (52.39−10.8)×0.25=<strong>10.3975</strong></p></div>"
        }
      ]
    },
    "5-2-u4-practice-26-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-26-original\" data-pool-index=\"0\"><p>다음의 계산을 보고 ㉮×㉯×㉰를 구하여라.</p><p>500×㉮=2.5<br>㉯÷2.4=5<br>0.5×㉰=2.5×4−3.5</p></div>",
          "answer": "0.78",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-26-original\"><p>㉮=2.5÷500=0.005, ㉯=2.4×5=12입니다.</p><p>㉰=(10−3.5)÷0.5=13입니다. 따라서 ㉮×㉯×㉰=0.005×12×13=<strong>0.78</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-26-original\" data-pool-index=\"1\"><p>다음의 계산을 보고 ㉮×㉯×㉰를 구하여라.</p><p>300×㉮=2.4<br>㉯÷3.5=4<br>0.25×㉰=1.5×8−9.5</p></div>",
          "answer": "1.12",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-26-original\"><p>㉮=2.4÷300=0.008, ㉯=3.5×4=14입니다.</p><p>㉰=(12−9.5)÷0.25=10입니다. 따라서 ㉮×㉯×㉰=0.008×14×10=<strong>1.12</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-26-original\" data-pool-index=\"2\"><p>다음의 계산을 보고 ㉮×㉯×㉰를 구하여라.</p><p>800×㉮=3.2<br>㉯÷2.5=6<br>0.4×㉰=3.5×6−12</p></div>",
          "answer": "1.35",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-26-original\"><p>㉮=3.2÷800=0.004, ㉯=2.5×6=15입니다.</p><p>㉰=(21−12)÷0.4=22.5입니다. 따라서 ㉮×㉯×㉰=0.004×15×22.5=<strong>1.35</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-26-original\" data-pool-index=\"0\"><p>다음의 계산을 보고 ㉮×㉯×㉰를 구하여라.</p><p>1600×㉮=19.2<br>㉯÷4.15=3.2<br>0.025×㉰=12.5×2.8−32.5</p></div>",
          "answer": "15.936",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-26-original\"><p>㉮=19.2÷1600=0.012, ㉯=4.15×3.2=13.28입니다.</p><p>㉰=(35−32.5)÷0.025=100입니다. 따라서 ㉮×㉯×㉰=0.012×13.28×100=<strong>15.936</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-26-original\" data-pool-index=\"1\"><p>다음의 계산을 보고 ㉮×㉯×㉰를 구하여라.</p><p>2500×㉮=7.5<br>㉯÷3.45=4.8<br>0.016×㉰=12.5×5.6−48.5</p></div>",
          "answer": "66.7575",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-26-original\"><p>㉮=7.5÷2500=0.003, ㉯=3.45×4.8=16.56입니다.</p><p>㉰=(70−48.5)÷0.016=1343.75입니다. 따라서 ㉮×㉯×㉰=0.003×16.56×1343.75=<strong>66.7575</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-26-original\" data-pool-index=\"2\"><p>다음의 계산을 보고 ㉮×㉯×㉰를 구하여라.</p><p>1250×㉮=8.75<br>㉯÷5.28=2.5<br>0.008×㉰=12.5×7.2−74.5</p></div>",
          "answer": "179.025",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-26-original\"><p>㉮=8.75÷1250=0.007, ㉯=5.28×2.5=13.2입니다.</p><p>㉰=(90−74.5)÷0.008=1937.5입니다. 따라서 ㉮×㉯×㉰=0.007×13.2×1937.5=<strong>179.025</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-27-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-27-original\" data-pool-index=\"0\"><p>유리네 밭은 가로의 길이가 12.5m, 세로의 길이가 4.8m인 직사각형 모양이다. 민서네 밭의 넓이가 유리네 밭의 넓이의 0.35배라면, 민서네 밭의 넓이는 몇 m²인가?</p></div>",
          "answer": "21m²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-27-original\"><p>유리네 밭의 넓이는 12.5×4.8=60m²입니다.</p><p>민서네 밭의 넓이는 60×0.35=<strong>21m²</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-27-original\" data-pool-index=\"1\"><p>지안네 밭은 가로의 길이가 15.5m, 세로의 길이가 6.4m인 직사각형 모양이다. 태오네 밭의 넓이가 지안네 밭의 넓이의 0.5배라면, 태오네 밭의 넓이는 몇 m²인가?</p></div>",
          "answer": "49.6m²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-27-original\"><p>지안네 밭의 넓이는 15.5×6.4=99.2m²입니다.</p><p>태오네 밭의 넓이는 99.2×0.5=<strong>49.6m²</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-27-original\" data-pool-index=\"2\"><p>하람네 밭은 가로의 길이가 8.5m, 세로의 길이가 7.2m인 직사각형 모양이다. 시우네 밭의 넓이가 하람네 밭의 넓이의 0.45배라면, 시우네 밭의 넓이는 몇 m²인가?</p></div>",
          "answer": "27.54m²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-27-original\"><p>하람네 밭의 넓이는 8.5×7.2=61.2m²입니다.</p><p>시우네 밭의 넓이는 61.2×0.45=<strong>27.54m²</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-27-original\" data-pool-index=\"0\"><p>은서네 밭은 가로의 길이가 18.75m, 세로의 길이가 12.4m인 직사각형 모양이다. 준우네 밭의 넓이가 은서네 밭의 넓이의 0.375배라면, 준우네 밭의 넓이는 몇 m²인가?</p></div>",
          "answer": "87.1875m²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-27-original\"><p>은서네 밭의 넓이는 18.75×12.4=232.5m²입니다.</p><p>준우네 밭의 넓이는 232.5×0.375=<strong>87.1875m²</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-27-original\" data-pool-index=\"1\"><p>수빈네 밭은 가로의 길이가 23.6m, 세로의 길이가 15.25m인 직사각형 모양이다. 건우네 밭의 넓이가 수빈네 밭의 넓이의 0.64배라면, 건우네 밭의 넓이는 몇 m²인가?</p></div>",
          "answer": "230.336m²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-27-original\"><p>수빈네 밭의 넓이는 23.6×15.25=359.9m²입니다.</p><p>건우네 밭의 넓이는 359.9×0.64=<strong>230.336m²</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-27-original\" data-pool-index=\"2\"><p>다인네 밭은 가로의 길이가 27.5m, 세로의 길이가 16.8m인 직사각형 모양이다. 현우네 밭의 넓이가 다인네 밭의 넓이의 0.85배라면, 현우네 밭의 넓이는 몇 m²인가?</p></div>",
          "answer": "392.7m²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-27-original\"><p>다인네 밭의 넓이는 27.5×16.8=462m²입니다.</p><p>현우네 밭의 넓이는 462×0.85=<strong>392.7m²</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-28-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-28-original\" data-pool-index=\"0\"><p>다음 도형의 넓이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:400px;height:auto;margin:.3em auto\" viewBox=\"0 0 410 155\" role=\"img\" aria-label=\"(1) 밑변 3.6cm, 높이 2.5cm인 평행사변형. (2) 전체 가로 9.5cm, 세로 5.4cm이고 오른쪽 위에 가로 4cm, 세로 1.5cm가 빠진 ㄱ자 도형\"><g fill=\"#ddd\" stroke=\"#191511\" stroke-width=\"1.6\"><path d=\"M25 105 L50 50 H129.2 L104.2 105 Z\"></path><path d=\"M218 30 H273 V45 H313 V84 H218 Z\"></path></g><path class=\"dimension-arc\" d=\"M50 50 Q89.6 42 129.2 50\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path d=\"M224 30 V36 H218 M267 30 V36 H273 M307 45 V51 H313 M307 84 V78 H313 M224 84 V78 H218 M279 45 V39 H273\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><path class=\"dimension-arc\" d=\"M218 84 Q206 57 218 30\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M218 84 Q265.5 72 313 84\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M313 30 Q321 37.5 313 45\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M273 30 Q293 22 313 30\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path d=\"M84.1 50 V105 M84.1 97 h8 v8\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\"></path><g font-size=\"13\" fill=\"#191511\" text-anchor=\"middle\"><text x=\"25\" y=\"19\">(1)</text><text x=\"213\" y=\"19\">(2)</text><text x=\"89.6\" y=\"44\">3.6cm</text><text x=\"69.3\" y=\"83\">2.5cm</text><text x=\"192\" y=\"62\">5.4cm</text><text x=\"337.2\" y=\"42\">1.5cm</text><text x=\"293\" y=\"23\">4cm</text><text x=\"265.5\" y=\"108\">9.5cm</text></g></svg></div>",
          "answer": "(1) 9cm², (2) 45.3cm²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-28-original\"><p>(1) 평행사변형의 넓이는 밑변×높이이므로 3.6×2.5=<strong>9cm²</strong>입니다.</p><p>(2) 전체 직사각형에서 오른쪽 위의 빠진 직사각형을 빼면 9.5×5.4−4×1.5=51.3−6=<strong>45.3cm²</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-28-original\" data-pool-index=\"1\"><p>다음 도형의 넓이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:400px;height:auto;margin:.3em auto\" viewBox=\"0 0 410 155\" role=\"img\" aria-label=\"(1) 밑변 4.2cm, 높이 3.5cm인 평행사변형. (2) 전체 가로 8.4cm, 세로 4.5cm이고 오른쪽 위에 가로 3cm, 세로 2cm가 빠진 ㄱ자 도형\"><g fill=\"#ddd\" stroke=\"#191511\" stroke-width=\"1.6\"><path d=\"M25 105 L50 40 H128 L103 105 Z\"></path><path d=\"M218 30 H272 V50 H302 V75 H218 Z\"></path></g><path class=\"dimension-arc\" d=\"M50 40 Q89 32 128 40\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path d=\"M224 30 V36 H218 M266 30 V36 H272 M296 50 V56 H302 M296 75 V69 H302 M224 75 V69 H218 M278 50 V44 H272\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><path class=\"dimension-arc\" d=\"M218 75 Q206 52.5 218 30\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M218 75 Q260 63 302 75\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M302 30 Q310 40 302 50\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M272 30 Q287 22 302 30\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path d=\"M83.5 40 V105 M83.5 97 h8 v8\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\"></path><g font-size=\"13\" fill=\"#191511\" text-anchor=\"middle\"><text x=\"25\" y=\"19\">(1)</text><text x=\"213\" y=\"19\">(2)</text><text x=\"89\" y=\"34\">4.2cm</text><text x=\"68.7\" y=\"78\">3.5cm</text><text x=\"192\" y=\"57.5\">4.5cm</text><text x=\"319.4\" y=\"44.5\">2cm</text><text x=\"287\" y=\"23\">3cm</text><text x=\"260\" y=\"99\">8.4cm</text></g></svg></div>",
          "answer": "(1) 14.7cm², (2) 31.8cm²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-28-original\"><p>(1) 평행사변형의 넓이는 밑변×높이이므로 4.2×3.5=<strong>14.7cm²</strong>입니다.</p><p>(2) 전체 직사각형에서 오른쪽 위의 빠진 직사각형을 빼면 8.4×4.5−3×2=37.8−6=<strong>31.8cm²</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-28-original\" data-pool-index=\"2\"><p>다음 도형의 넓이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:400px;height:auto;margin:.3em auto\" viewBox=\"0 0 410 155\" role=\"img\" aria-label=\"(1) 밑변 5.5cm, 높이 2.4cm인 평행사변형. (2) 전체 가로 10.5cm, 세로 6.2cm이고 오른쪽 위에 가로 4.5cm, 세로 2.4cm가 빠진 ㄱ자 도형\"><g fill=\"#ddd\" stroke=\"#191511\" stroke-width=\"1.6\"><path d=\"M25 105 L50 59.2 H155 L130 105 Z\"></path><path d=\"M218 30 H278 V54 H323 V92 H218 Z\"></path></g><path class=\"dimension-arc\" d=\"M50 59.2 Q102.5 51.2 155 59.2\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path d=\"M224 30 V36 H218 M272 30 V36 H278 M317 54 V60 H323 M317 92 V86 H323 M224 92 V86 H218 M284 54 V48 H278\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><path class=\"dimension-arc\" d=\"M218 92 Q206 61 218 30\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M218 92 Q270.5 80 323 92\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M323 30 Q331 42 323 54\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M278 30 Q300.5 22 323 30\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path d=\"M95.2 59.2 V105 M95.2 97 h8 v8\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\"></path><g font-size=\"13\" fill=\"#191511\" text-anchor=\"middle\"><text x=\"25\" y=\"19\">(1)</text><text x=\"213\" y=\"19\">(2)</text><text x=\"102.5\" y=\"53.2\">5.5cm</text><text x=\"80.4\" y=\"87.6\">2.4cm</text><text x=\"192\" y=\"66\">6.2cm</text><text x=\"347.2\" y=\"46.5\">2.4cm</text><text x=\"300.5\" y=\"23\">4.5cm</text><text x=\"270.5\" y=\"116\">10.5cm</text></g></svg></div>",
          "answer": "(1) 13.2cm², (2) 54.3cm²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-28-original\"><p>(1) 평행사변형의 넓이는 밑변×높이이므로 5.5×2.4=<strong>13.2cm²</strong>입니다.</p><p>(2) 전체 직사각형에서 오른쪽 위의 빠진 직사각형을 빼면 10.5×6.2−4.5×2.4=65.1−10.8=<strong>54.3cm²</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-28-original\" data-pool-index=\"0\"><p>다음 도형의 넓이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:400px;height:auto;margin:.3em auto\" viewBox=\"0 0 433 155\" role=\"img\" aria-label=\"(1) 밑변 7.35cm, 높이 4.6cm인 평행사변형. (2) 전체 가로 17.6cm, 세로 9.4cm이고 오른쪽 위에 가로 8.5cm, 세로 4.8cm가 빠진 ㄱ자 도형\"><g fill=\"#ddd\" stroke=\"#191511\" stroke-width=\"1.6\"><path d=\"M25 105 L50 40 H153.9 L128.9 105 Z\"></path><path d=\"M218 30 H290.4 V68.2 H358 V104.8 H218 Z\"></path></g><path class=\"dimension-arc\" d=\"M50 40 Q101.9 32 153.9 40\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path d=\"M224 30 V36 H218 M284.4 30 V36 H290.4 M352 68.2 V74.2 H358 M352 104.8 V98.8 H358 M224 104.8 V98.8 H218 M296.4 68.2 V62.2 H290.4\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><path class=\"dimension-arc\" d=\"M218 104.8 Q206 67.4 218 30\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M218 104.8 Q288 92.8 358 104.8\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M358 30 Q366 49.1 358 68.2\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M290.4 30 Q324.2 22 358 30\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path d=\"M94.7 40 V105 M94.7 97 h8 v8\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\"></path><g font-size=\"13\" fill=\"#191511\" text-anchor=\"middle\"><text x=\"25\" y=\"19\">(1)</text><text x=\"213\" y=\"19\">(2)</text><text x=\"101.9\" y=\"34\">7.35cm</text><text x=\"79.9\" y=\"78\">4.6cm</text><text x=\"192\" y=\"72.4\">9.4cm</text><text x=\"382.2\" y=\"53.6\">4.8cm</text><text x=\"324.2\" y=\"23\">8.5cm</text><text x=\"288\" y=\"128.8\">17.6cm</text></g></svg></div>",
          "answer": "(1) 33.81cm², (2) 124.64cm²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-28-original\"><p>(1) 평행사변형의 넓이는 밑변×높이이므로 7.35×4.6=<strong>33.81cm²</strong>입니다.</p><p>(2) 전체 직사각형에서 오른쪽 위의 빠진 직사각형을 빼면 17.6×9.4−8.5×4.8=165.44−40.8=<strong>124.64cm²</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-28-original\" data-pool-index=\"1\"><p>다음 도형의 넓이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:400px;height:auto;margin:.3em auto\" viewBox=\"0 0 433 155\" role=\"img\" aria-label=\"(1) 밑변 8.64cm, 높이 5.5cm인 평행사변형. (2) 전체 가로 16.5cm, 세로 8.8cm이고 오른쪽 위에 가로 7.5cm, 세로 3.6cm가 빠진 ㄱ자 도형\"><g fill=\"#ddd\" stroke=\"#191511\" stroke-width=\"1.6\"><path d=\"M25 105 L50 40 H152.1 L127.1 105 Z\"></path><path d=\"M218 30 H294.4 V60.5 H358 V104.7 H218 Z\"></path></g><path class=\"dimension-arc\" d=\"M50 40 Q101.1 32 152.1 40\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path d=\"M224 30 V36 H218 M288.4 30 V36 H294.4 M352 60.5 V66.5 H358 M352 104.7 V98.7 H358 M224 104.7 V98.7 H218 M300.4 60.5 V54.5 H294.4\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><path class=\"dimension-arc\" d=\"M218 104.7 Q206 67.3 218 30\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M218 104.7 Q288 92.7 358 104.7\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M358 30 Q366 45.3 358 60.5\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M294.4 30 Q326.2 22 358 30\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path d=\"M93.9 40 V105 M93.9 97 h8 v8\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\"></path><g font-size=\"13\" fill=\"#191511\" text-anchor=\"middle\"><text x=\"25\" y=\"19\">(1)</text><text x=\"213\" y=\"19\">(2)</text><text x=\"101.1\" y=\"34\">8.64cm</text><text x=\"79.1\" y=\"78\">5.5cm</text><text x=\"192\" y=\"72.3\">8.8cm</text><text x=\"382.2\" y=\"49.8\">3.6cm</text><text x=\"326.2\" y=\"23\">7.5cm</text><text x=\"288\" y=\"128.7\">16.5cm</text></g></svg></div>",
          "answer": "(1) 47.52cm², (2) 118.2cm²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-28-original\"><p>(1) 평행사변형의 넓이는 밑변×높이이므로 8.64×5.5=<strong>47.52cm²</strong>입니다.</p><p>(2) 전체 직사각형에서 오른쪽 위의 빠진 직사각형을 빼면 16.5×8.8−7.5×3.6=145.2−27=<strong>118.2cm²</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-28-original\" data-pool-index=\"2\"><p>다음 도형의 넓이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:400px;height:auto;margin:.3em auto\" viewBox=\"0 0 433 155\" role=\"img\" aria-label=\"(1) 밑변 6.75cm, 높이 4.8cm인 평행사변형. (2) 전체 가로 15.8cm, 세로 9.5cm이고 오른쪽 위에 가로 6.4cm, 세로 4.5cm가 빠진 ㄱ자 도형\"><g fill=\"#ddd\" stroke=\"#191511\" stroke-width=\"1.6\"><path d=\"M25 105 L50 40 H141.4 L116.4 105 Z\"></path><path d=\"M218 30 H301.3 V69.9 H358 V114.2 H218 Z\"></path></g><path class=\"dimension-arc\" d=\"M50 40 Q95.7 32 141.4 40\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path d=\"M224 30 V36 H218 M295.3 30 V36 H301.3 M352 69.9 V75.9 H358 M352 114.2 V108.2 H358 M224 114.2 V108.2 H218 M307.3 69.9 V63.9 H301.3\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><path class=\"dimension-arc\" d=\"M218 114.2 Q206 72.1 218 30\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M218 114.2 Q288 102.2 358 114.2\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M358 30 Q366 49.9 358 69.9\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M301.3 30 Q329.6 22 358 30\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path d=\"M89.3 40 V105 M89.3 97 h8 v8\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\"></path><g font-size=\"13\" fill=\"#191511\" text-anchor=\"middle\"><text x=\"25\" y=\"19\">(1)</text><text x=\"213\" y=\"19\">(2)</text><text x=\"95.7\" y=\"34\">6.75cm</text><text x=\"74.5\" y=\"78\">4.8cm</text><text x=\"192\" y=\"77.1\">9.5cm</text><text x=\"382.2\" y=\"54.4\">4.5cm</text><text x=\"329.6\" y=\"23\">6.4cm</text><text x=\"288\" y=\"138.2\">15.8cm</text></g></svg></div>",
          "answer": "(1) 32.4cm², (2) 121.3cm²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-28-original\"><p>(1) 평행사변형의 넓이는 밑변×높이이므로 6.75×4.8=<strong>32.4cm²</strong>입니다.</p><p>(2) 전체 직사각형에서 오른쪽 위의 빠진 직사각형을 빼면 15.8×9.5−6.4×4.5=150.1−28.8=<strong>121.3cm²</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-29-part1-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-29-part1-original\" data-pool-index=\"0\"><p>다음 도형의 넓이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:240px;height:auto;margin:.3em auto\" viewBox=\"0 0 265 200\" role=\"img\" aria-label=\"가로 4.5cm 세로 5.2cm인 직사각형의 왼쪽에서 가로 2cm인 홈이 빠진 도형. 홈 위의 높이는 2.1cm, 홈 아래 높이는 1.2cm\"><path d=\"M65 20 H155 V124 H65 V100 H105 V62 H65 Z\" fill=\"#ddd\" stroke=\"#191511\" stroke-width=\"1.6\"></path><path class=\"dimension-arc\" d=\"M155 20 Q171 72 155 124\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M105 62 Q85 74 65 62\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M65 124 Q53 112 65 100\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M65 62 Q53 41 65 20\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M65 20 Q110 12 155 20\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><g fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"><path d=\"M65 27 h7 v-7 M155 27 h-7 v-7 M105 93 h-7 v7 M65 117 h7 v7\"></path></g><g fill=\"#191511\" font-size=\"13\" text-anchor=\"middle\"><text x=\"110\" y=\"14\">4.5cm</text><text x=\"40\" y=\"45\">2.1cm</text><text x=\"33\" y=\"116\">1.2cm</text><text x=\"85\" y=\"83\">2cm</text><text x=\"187\" y=\"76\">5.2cm</text></g></svg></div>",
          "answer": "19.6cm²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-29-part1-original\"><p>전체 직사각형에서 홈의 세로 길이는 5.2−2.1−1.2=1.9cm입니다.</p><p>전체 넓이는 4.5×5.2=23.4cm²이고, 홈의 넓이는 2×1.9=3.8cm²입니다.</p><p>따라서 도형의 넓이는 23.4−3.8=<strong>19.6cm²</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-29-part1-original\" data-pool-index=\"1\"><p>다음 도형의 넓이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:240px;height:auto;margin:.3em auto\" viewBox=\"0 0 265 200\" role=\"img\" aria-label=\"가로 5.4cm 세로 6.5cm인 직사각형의 왼쪽에서 가로 2.5cm인 홈이 빠진 도형. 홈 위의 높이는 2.8cm, 홈 아래 높이는 1.4cm\"><path d=\"M65 20 H173 V150 H65 V122 H115 V76 H65 Z\" fill=\"#ddd\" stroke=\"#191511\" stroke-width=\"1.6\"></path><path class=\"dimension-arc\" d=\"M173 20 Q189 85 173 150\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M115 76 Q90 88 65 76\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M65 150 Q53 136 65 122\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M65 76 Q53 48 65 20\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M65 20 Q119 12 173 20\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><g fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"><path d=\"M65 27 h7 v-7 M173 27 h-7 v-7 M115 115 h-7 v7 M65 143 h7 v7\"></path></g><g fill=\"#191511\" font-size=\"13\" text-anchor=\"middle\"><text x=\"119\" y=\"14\">5.4cm</text><text x=\"40\" y=\"52\">2.8cm</text><text x=\"33\" y=\"140\">1.4cm</text><text x=\"90\" y=\"97\">2.5cm</text><text x=\"205\" y=\"89\">6.5cm</text></g></svg></div>",
          "answer": "29.35cm²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-29-part1-original\"><p>전체 직사각형에서 홈의 세로 길이는 6.5−2.8−1.4=2.3cm입니다.</p><p>전체 넓이는 5.4×6.5=35.1cm²이고, 홈의 넓이는 2.5×2.3=5.75cm²입니다.</p><p>따라서 도형의 넓이는 35.1−5.75=<strong>29.35cm²</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-29-part1-original\" data-pool-index=\"2\"><p>다음 도형의 넓이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:240px;height:auto;margin:.3em auto\" viewBox=\"0 0 265 200\" role=\"img\" aria-label=\"가로 3.8cm 세로 4.6cm인 직사각형의 왼쪽에서 가로 2cm인 홈이 빠진 도형. 홈 위의 높이는 1.6cm, 홈 아래 높이는 1.1cm\"><path d=\"M65 20 H141 V112 H65 V90 H105 V52 H65 Z\" fill=\"#ddd\" stroke=\"#191511\" stroke-width=\"1.6\"></path><path class=\"dimension-arc\" d=\"M141 20 Q157 66 141 112\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M105 52 Q85 64 65 52\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M65 112 Q53 101 65 90\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M65 52 Q53 36 65 20\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M65 20 Q103 12 141 20\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><g fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"><path d=\"M65 27 h7 v-7 M141 27 h-7 v-7 M105 83 h-7 v7 M65 105 h7 v7\"></path></g><g fill=\"#191511\" font-size=\"13\" text-anchor=\"middle\"><text x=\"103\" y=\"14\">3.8cm</text><text x=\"40\" y=\"40\">1.6cm</text><text x=\"33\" y=\"105\">1.1cm</text><text x=\"85\" y=\"73\">2cm</text><text x=\"173\" y=\"70\">4.6cm</text></g></svg></div>",
          "answer": "13.68cm²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-29-part1-original\"><p>전체 직사각형에서 홈의 세로 길이는 4.6−1.6−1.1=1.9cm입니다.</p><p>전체 넓이는 3.8×4.6=17.48cm²이고, 홈의 넓이는 2×1.9=3.8cm²입니다.</p><p>따라서 도형의 넓이는 17.48−3.8=<strong>13.68cm²</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-29-part1-original\" data-pool-index=\"0\"><p>다음 도형의 넓이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:240px;height:auto;margin:.3em auto\" viewBox=\"0 0 265 200\" role=\"img\" aria-label=\"가로 7.35cm 세로 8.4cm인 직사각형의 왼쪽에서 가로 3.2cm인 홈이 빠진 도형. 홈 위의 높이는 3.6cm, 홈 아래 높이는 2.1cm\"><path d=\"M65 20 H185 V157.1 H65 V122.9 H117.2 V78.8 H65 Z\" fill=\"#ddd\" stroke=\"#191511\" stroke-width=\"1.6\"></path><path class=\"dimension-arc\" d=\"M185 20 Q201 88.6 185 157.1\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M117.2 78.8 Q91.1 90.8 65 78.8\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M65 157.1 Q53 140 65 122.9\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M65 78.8 Q53 49.4 65 20\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M65 20 Q125 12 185 20\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><g fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"><path d=\"M65 27 h7 v-7 M185 27 h-7 v-7 M117.2 115.9 h-7 v7 M65 150.1 h7 v7\"></path></g><g fill=\"#191511\" font-size=\"13\" text-anchor=\"middle\"><text x=\"125\" y=\"14\">7.35cm</text><text x=\"40\" y=\"53.4\">3.6cm</text><text x=\"33\" y=\"144\">2.1cm</text><text x=\"91.1\" y=\"99.8\">3.2cm</text><text x=\"217\" y=\"92.6\">8.4cm</text></g></svg></div>",
          "answer": "53.1cm²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-29-part1-original\"><p>전체 직사각형에서 홈의 세로 길이는 8.4−3.6−2.1=2.7cm입니다.</p><p>전체 넓이는 7.35×8.4=61.74cm²이고, 홈의 넓이는 3.2×2.7=8.64cm²입니다.</p><p>따라서 도형의 넓이는 61.74−8.64=<strong>53.1cm²</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-29-part1-original\" data-pool-index=\"1\"><p>다음 도형의 넓이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:240px;height:auto;margin:.3em auto\" viewBox=\"0 0 265 200\" role=\"img\" aria-label=\"가로 8.25cm 세로 7.6cm인 직사각형의 왼쪽에서 가로 3.5cm인 홈이 빠진 도형. 홈 위의 높이는 2.4cm, 홈 아래 높이는 1.85cm\"><path d=\"M65 20 H185 V130.5 H65 V103.6 H115.9 V54.9 H65 Z\" fill=\"#ddd\" stroke=\"#191511\" stroke-width=\"1.6\"></path><path class=\"dimension-arc\" d=\"M185 20 Q201 75.3 185 130.5\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M115.9 54.9 Q90.5 66.9 65 54.9\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M65 130.5 Q53 117.1 65 103.6\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M65 54.9 Q53 37.5 65 20\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M65 20 Q125 12 185 20\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><g fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"><path d=\"M65 27 h7 v-7 M185 27 h-7 v-7 M115.9 96.6 h-7 v7 M65 123.5 h7 v7\"></path></g><g fill=\"#191511\" font-size=\"13\" text-anchor=\"middle\"><text x=\"125\" y=\"14\">8.25cm</text><text x=\"40\" y=\"41.5\">2.4cm</text><text x=\"33\" y=\"121.1\">1.85cm</text><text x=\"90.5\" y=\"75.9\">3.5cm</text><text x=\"217\" y=\"79.3\">7.6cm</text></g></svg></div>",
          "answer": "50.975cm²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-29-part1-original\"><p>전체 직사각형에서 홈의 세로 길이는 7.6−2.4−1.85=3.35cm입니다.</p><p>전체 넓이는 8.25×7.6=62.7cm²이고, 홈의 넓이는 3.5×3.35=11.725cm²입니다.</p><p>따라서 도형의 넓이는 62.7−11.725=<strong>50.975cm²</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-29-part1-original\" data-pool-index=\"2\"><p>다음 도형의 넓이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:240px;height:auto;margin:.3em auto\" viewBox=\"0 0 265 200\" role=\"img\" aria-label=\"가로 6.75cm 세로 9.2cm인 직사각형의 왼쪽에서 가로 2.8cm인 홈이 빠진 도형. 홈 위의 높이는 4.3cm, 홈 아래 높이는 2.45cm\"><path d=\"M65 20 H175.1 V170 H65 V130.1 H110.7 V90.1 H65 Z\" fill=\"#ddd\" stroke=\"#191511\" stroke-width=\"1.6\"></path><path class=\"dimension-arc\" d=\"M175.1 20 Q191.1 95 175.1 170\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M110.7 90.1 Q87.8 102.1 65 90.1\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M65 170 Q53 150 65 130.1\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M65 90.1 Q53 55.1 65 20\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M65 20 Q120 12 175.1 20\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><g fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"><path d=\"M65 27 h7 v-7 M175.1 27 h-7 v-7 M110.7 123.1 h-7 v7 M65 163 h7 v7\"></path></g><g fill=\"#191511\" font-size=\"13\" text-anchor=\"middle\"><text x=\"120\" y=\"14\">6.75cm</text><text x=\"40\" y=\"59.1\">4.3cm</text><text x=\"33\" y=\"154\">2.45cm</text><text x=\"87.8\" y=\"111.1\">2.8cm</text><text x=\"207.1\" y=\"99\">9.2cm</text></g></svg></div>",
          "answer": "55.24cm²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-29-part1-original\"><p>전체 직사각형에서 홈의 세로 길이는 9.2−4.3−2.45=2.45cm입니다.</p><p>전체 넓이는 6.75×9.2=62.1cm²이고, 홈의 넓이는 2.8×2.45=6.86cm²입니다.</p><p>따라서 도형의 넓이는 62.1−6.86=<strong>55.24cm²</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-3-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-3-original\" data-pool-index=\"0\"><p>0.84에 100을 곱한 수와 ㉮에 0.1을 곱한 수의 차는 79.6이다. ㉮가 될 수 있는 수를 모두 구하여라.</p></div>",
          "answer": "44, 1636",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-3-original\"><p>0.84×100=84입니다. 두 수의 차가 79.6이므로 ㉮×0.1은 84−79.6=4.4 또는 84+79.6=163.6입니다.</p><p>각각 0.1로 나누면 ㉮는 <strong>44, 1636</strong>입니다. 두 값을 대입하면 두 수의 차가 모두 79.6입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-3-original\" data-pool-index=\"1\"><p>0.65에 100을 곱한 수와 ㉮에 0.1을 곱한 수의 차는 58.3이다. ㉮가 될 수 있는 수를 모두 구하여라.</p></div>",
          "answer": "67, 1233",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-3-original\"><p>0.65×100=65입니다. 두 수의 차가 58.3이므로 ㉮×0.1은 65−58.3=6.7 또는 65+58.3=123.3입니다.</p><p>각각 0.1로 나누면 ㉮는 <strong>67, 1233</strong>입니다. 두 값을 대입하면 두 수의 차가 모두 58.3입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-3-original\" data-pool-index=\"2\"><p>0.72에 100을 곱한 수와 ㉮에 0.1을 곱한 수의 차는 67.5이다. ㉮가 될 수 있는 수를 모두 구하여라.</p></div>",
          "answer": "45, 1395",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-3-original\"><p>0.72×100=72입니다. 두 수의 차가 67.5이므로 ㉮×0.1은 72−67.5=4.5 또는 72+67.5=139.5입니다.</p><p>각각 0.1로 나누면 ㉮는 <strong>45, 1395</strong>입니다. 두 값을 대입하면 두 수의 차가 모두 67.5입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-3-original\" data-pool-index=\"0\"><p>0.58637에 100을 곱한 수와 ㉮에 0.1을 곱한 수의 차는 58.592이다. ㉮가 될 수 있는 수를 모두 구하여라.</p></div>",
          "answer": "0.45, 1172.29",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-3-original\"><p>0.58637×100=58.637입니다. 두 수의 차가 58.592이므로 ㉮×0.1은 58.637−58.592=0.045 또는 58.637+58.592=117.229입니다.</p><p>각각 0.1로 나누면 ㉮는 <strong>0.45, 1172.29</strong>입니다. 두 값을 대입하면 두 수의 차가 모두 58.592입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-3-original\" data-pool-index=\"1\"><p>0.43926에 100을 곱한 수와 ㉮에 0.1을 곱한 수의 차는 43.581이다. ㉮가 될 수 있는 수를 모두 구하여라.</p></div>",
          "answer": "3.45, 875.07",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-3-original\"><p>0.43926×100=43.926입니다. 두 수의 차가 43.581이므로 ㉮×0.1은 43.926−43.581=0.345 또는 43.926+43.581=87.507입니다.</p><p>각각 0.1로 나누면 ㉮는 <strong>3.45, 875.07</strong>입니다. 두 값을 대입하면 두 수의 차가 모두 43.581입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-3-original\" data-pool-index=\"2\"><p>0.71248에 100을 곱한 수와 ㉮에 0.1을 곱한 수의 차는 71.103이다. ㉮가 될 수 있는 수를 모두 구하여라.</p></div>",
          "answer": "1.45, 1423.51",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-3-original\"><p>0.71248×100=71.248입니다. 두 수의 차가 71.103이므로 ㉮×0.1은 71.248−71.103=0.145 또는 71.248+71.103=142.351입니다.</p><p>각각 0.1로 나누면 ㉮는 <strong>1.45, 1423.51</strong>입니다. 두 값을 대입하면 두 수의 차가 모두 71.103입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-30-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-30-original\" data-pool-index=\"0\"><p>곱이 0.08이고, 차가 0.2인 두 수를 구하여라.</p></div>",
          "answer": "0.2와 0.4",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-30-original\"><p>초등 소수 단원에서 다루는 0 이상의 수로 생각합니다. 0.2×0.4=0.08이고 0.4−0.2=0.2입니다.</p><p>작은 수가 0.2보다 작으면 차가 0.2인 큰 수도 0.4보다 작아 곱이 0.08보다 작습니다. 반대로 작은 수가 0.2보다 크면 큰 수도 0.4보다 커져 곱이 0.08보다 큽니다. 따라서 두 수는 <strong>0.2와 0.4</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-30-original\" data-pool-index=\"1\"><p>곱이 0.15이고, 차가 0.2인 두 수를 구하여라.</p></div>",
          "answer": "0.3과 0.5",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-30-original\"><p>초등 소수 단원에서 다루는 0 이상의 수로 생각합니다. 0.3×0.5=0.15이고 0.5−0.3=0.2입니다.</p><p>작은 수가 0.3보다 작으면 차가 0.2인 큰 수도 0.5보다 작아 곱이 0.15보다 작습니다. 반대로 작은 수가 0.3보다 크면 큰 수도 0.5보다 커져 곱이 0.15보다 큽니다. 따라서 두 수는 <strong>0.3과 0.5</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-30-original\" data-pool-index=\"2\"><p>곱이 0.06이고, 차가 0.5인 두 수를 구하여라.</p></div>",
          "answer": "0.1과 0.6",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-30-original\"><p>초등 소수 단원에서 다루는 0 이상의 수로 생각합니다. 0.1×0.6=0.06이고 0.6−0.1=0.5입니다.</p><p>작은 수가 0.1보다 작으면 차가 0.5인 큰 수도 0.6보다 작아 곱이 0.06보다 작습니다. 반대로 작은 수가 0.1보다 크면 큰 수도 0.6보다 커져 곱이 0.06보다 큽니다. 따라서 두 수는 <strong>0.1과 0.6</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-30-original\" data-pool-index=\"0\"><p>곱이 0.1875이고, 차가 0.5인 두 수를 구하여라.</p></div>",
          "answer": "0.25와 0.75",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-30-original\"><p>초등 소수 단원에서 다루는 0 이상의 수로 생각합니다. 0.25×0.75=0.1875이고 0.75−0.25=0.5입니다.</p><p>작은 수가 0.25보다 작으면 차가 0.5인 큰 수도 0.75보다 작아 곱이 0.1875보다 작습니다. 반대로 작은 수가 0.25보다 크면 큰 수도 0.75보다 커져 곱이 0.1875보다 큽니다. 따라서 두 수는 <strong>0.25와 0.75</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-30-original\" data-pool-index=\"1\"><p>곱이 0.06이고, 차가 0.38인 두 수를 구하여라.</p></div>",
          "answer": "0.12와 0.5",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-30-original\"><p>초등 소수 단원에서 다루는 0 이상의 수로 생각합니다. 0.12×0.5=0.06이고 0.5−0.12=0.38입니다.</p><p>작은 수가 0.12보다 작으면 차가 0.38인 큰 수도 0.5보다 작아 곱이 0.06보다 작습니다. 반대로 작은 수가 0.12보다 크면 큰 수도 0.5보다 커져 곱이 0.06보다 큽니다. 따라서 두 수는 <strong>0.12와 0.5</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-30-original\" data-pool-index=\"2\"><p>곱이 0.28이고, 차가 0.45인 두 수를 구하여라.</p></div>",
          "answer": "0.35와 0.8",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-30-original\"><p>초등 소수 단원에서 다루는 0 이상의 수로 생각합니다. 0.35×0.8=0.28이고 0.8−0.35=0.45입니다.</p><p>작은 수가 0.35보다 작으면 차가 0.45인 큰 수도 0.8보다 작아 곱이 0.28보다 작습니다. 반대로 작은 수가 0.35보다 크면 큰 수도 0.8보다 커져 곱이 0.28보다 큽니다. 따라서 두 수는 <strong>0.35와 0.8</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-31-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-31-original\" data-pool-index=\"0\"><p>1시간에 4.2km를 걷는 사람이 있다. 이 사람이 같은 속도로 90분 동안 걷는다면 몇 km를 걷겠는가?</p></div>",
          "answer": "6.3km",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-31-original\"><p>90분은 90÷60=1.5시간입니다.</p><p>걸은 거리는 4.2×1.5=<strong>6.3km</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-31-original\" data-pool-index=\"1\"><p>1시간에 3.6km를 걷는 사람이 있다. 이 사람이 같은 속도로 150분 동안 걷는다면 몇 km를 걷겠는가?</p></div>",
          "answer": "9km",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-31-original\"><p>150분은 150÷60=2.5시간입니다.</p><p>걸은 거리는 3.6×2.5=<strong>9km</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-31-original\" data-pool-index=\"2\"><p>1시간에 5.4km를 걷는 사람이 있다. 이 사람이 같은 속도로 135분 동안 걷는다면 몇 km를 걷겠는가?</p></div>",
          "answer": "12.15km",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-31-original\"><p>135분은 135÷60=2.25시간입니다.</p><p>걸은 거리는 5.4×2.25=<strong>12.15km</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-31-original\" data-pool-index=\"0\"><p>1시간에 4.36km를 걷는 사람이 있다. 이 사람이 같은 속도로 345분 동안 걷는다면 몇 km를 걷겠는가?</p></div>",
          "answer": "25.07km",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-31-original\"><p>345분은 345÷60=5.75시간입니다.</p><p>걸은 거리는 4.36×5.75=<strong>25.07km</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-31-original\" data-pool-index=\"1\"><p>1시간에 5.75km를 걷는 사람이 있다. 이 사람이 같은 속도로 402분 동안 걷는다면 몇 km를 걷겠는가?</p></div>",
          "answer": "38.525km",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-31-original\"><p>402분은 402÷60=6.7시간입니다.</p><p>걸은 거리는 5.75×6.7=<strong>38.525km</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-31-original\" data-pool-index=\"2\"><p>1시간에 6.28km를 걷는 사람이 있다. 이 사람이 같은 속도로 255분 동안 걷는다면 몇 km를 걷겠는가?</p></div>",
          "answer": "26.69km",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-31-original\"><p>255분은 255÷60=4.25시간입니다.</p><p>걸은 거리는 6.28×4.25=<strong>26.69km</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-32-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-32-original\" data-pool-index=\"0\"><p>1분에 0.6L의 물이 나오는 수도가 있다. 이 수도로 8분 30초 동안 물을 받는다면 몇 L가 되는가?</p></div>",
          "answer": "5.1L",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-32-original\"><p>30초는 0.5분이므로 8분 30초는 8.5분입니다.</p><p>받는 물은 0.6×8.5=<strong>5.1L</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-32-original\" data-pool-index=\"1\"><p>1분에 0.8L의 물이 나오는 수도가 있다. 이 수도로 12분 15초 동안 물을 받는다면 몇 L가 되는가?</p></div>",
          "answer": "9.8L",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-32-original\"><p>15초는 0.25분이므로 12분 15초는 12.25분입니다.</p><p>받는 물은 0.8×12.25=<strong>9.8L</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-32-original\" data-pool-index=\"2\"><p>1분에 1.5L의 물이 나오는 수도가 있다. 이 수도로 6분 24초 동안 물을 받는다면 몇 L가 되는가?</p></div>",
          "answer": "9.6L",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-32-original\"><p>24초는 0.4분이므로 6분 24초는 6.4분입니다.</p><p>받는 물은 1.5×6.4=<strong>9.6L</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-32-original\" data-pool-index=\"0\"><p>1분에 1.35L의 물이 나오는 수도가 있다. 이 수도로 38분 48초 동안 물을 받는다면 몇 L가 되는가?</p></div>",
          "answer": "52.38L",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-32-original\"><p>48초는 0.8분이므로 38분 48초는 38.8분입니다.</p><p>받는 물은 1.35×38.8=<strong>52.38L</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-32-original\" data-pool-index=\"1\"><p>1분에 2.45L의 물이 나오는 수도가 있다. 이 수도로 27분 42초 동안 물을 받는다면 몇 L가 되는가?</p></div>",
          "answer": "67.865L",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-32-original\"><p>42초는 0.7분이므로 27분 42초는 27.7분입니다.</p><p>받는 물은 2.45×27.7=<strong>67.865L</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-32-original\" data-pool-index=\"2\"><p>1분에 1.85L의 물이 나오는 수도가 있다. 이 수도로 46분 18초 동안 물을 받는다면 몇 L가 되는가?</p></div>",
          "answer": "85.655L",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-32-original\"><p>18초는 0.3분이므로 46분 18초는 46.3분입니다.</p><p>받는 물은 1.85×46.3=<strong>85.655L</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-33-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-33-original\" data-pool-index=\"0\"><p>한 사람이 10초 동안 마시는 공기의 양은 0.6L라고 한다. 한 사람이 2.5분 동안 마시는 공기의 양은 몇 L인가?</p></div>",
          "answer": "9L",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-33-original\"><p>2.5분은 2.5×60=150초이고, 이는 10초의 15배입니다.</p><p>같은 비율로 마시는 공기의 양은 0.6×15=<strong>9L</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-33-original\" data-pool-index=\"1\"><p>한 사람이 10초 동안 마시는 공기의 양은 0.45L라고 한다. 한 사람이 3.5분 동안 마시는 공기의 양은 몇 L인가?</p></div>",
          "answer": "9.45L",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-33-original\"><p>3.5분은 3.5×60=210초이고, 이는 10초의 21배입니다.</p><p>같은 비율로 마시는 공기의 양은 0.45×21=<strong>9.45L</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-33-original\" data-pool-index=\"2\"><p>한 사람이 10초 동안 마시는 공기의 양은 0.8L라고 한다. 한 사람이 1.5분 동안 마시는 공기의 양은 몇 L인가?</p></div>",
          "answer": "7.2L",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-33-original\"><p>1.5분은 1.5×60=90초이고, 이는 10초의 9배입니다.</p><p>같은 비율로 마시는 공기의 양은 0.8×9=<strong>7.2L</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-33-original\" data-pool-index=\"0\"><p>한 사람이 10초 동안 마시는 공기의 양은 0.83L라고 한다. 한 사람이 12.4분 동안 마시는 공기의 양은 몇 L인가?</p></div>",
          "answer": "61.752L",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-33-original\"><p>12.4분은 12.4×60=744초이고, 이는 10초의 74.4배입니다.</p><p>같은 비율로 마시는 공기의 양은 0.83×74.4=<strong>61.752L</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-33-original\" data-pool-index=\"1\"><p>한 사람이 10초 동안 마시는 공기의 양은 0.75L라고 한다. 한 사람이 8.6분 동안 마시는 공기의 양은 몇 L인가?</p></div>",
          "answer": "38.7L",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-33-original\"><p>8.6분은 8.6×60=516초이고, 이는 10초의 51.6배입니다.</p><p>같은 비율로 마시는 공기의 양은 0.75×51.6=<strong>38.7L</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-33-original\" data-pool-index=\"2\"><p>한 사람이 10초 동안 마시는 공기의 양은 0.64L라고 한다. 한 사람이 15.3분 동안 마시는 공기의 양은 몇 L인가?</p></div>",
          "answer": "58.752L",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-33-original\"><p>15.3분은 15.3×60=918초이고, 이는 10초의 91.8배입니다.</p><p>같은 비율로 마시는 공기의 양은 0.64×91.8=<strong>58.752L</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-34-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-34-original\" data-pool-index=\"0\"><p>한 시간에 48.5km를 달리는 자동차가 있다. 같은 빠르기로 하루에 2시간 30분씩 1주일 동안 달리면, 모두 몇 km를 갈 수 있는가?</p></div>",
          "answer": "848.75km",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-34-original\"><p>2시간 30분은 2.5시간이고 1주일은 7일입니다. 하루에 가는 거리는 48.5×2.5=121.25km입니다.</p><p>7일 동안 가는 거리는 121.25×7=<strong>848.75km</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-34-original\" data-pool-index=\"1\"><p>한 시간에 60.4km를 달리는 자동차가 있다. 같은 빠르기로 하루에 3시간 15분씩 1주일 동안 달리면, 모두 몇 km를 갈 수 있는가?</p></div>",
          "answer": "1374.1km",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-34-original\"><p>3시간 15분은 3.25시간이고 1주일은 7일입니다. 하루에 가는 거리는 60.4×3.25=196.3km입니다.</p><p>7일 동안 가는 거리는 196.3×7=<strong>1374.1km</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-34-original\" data-pool-index=\"2\"><p>한 시간에 52.5km를 달리는 자동차가 있다. 같은 빠르기로 하루에 2시간 12분씩 1주일 동안 달리면, 모두 몇 km를 갈 수 있는가?</p></div>",
          "answer": "808.5km",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-34-original\"><p>2시간 12분은 2.2시간이고 1주일은 7일입니다. 하루에 가는 거리는 52.5×2.2=115.5km입니다.</p><p>7일 동안 가는 거리는 115.5×7=<strong>808.5km</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-34-original\" data-pool-index=\"0\"><p>한 시간에 79.36km를 달리는 자동차가 있다. 같은 빠르기로 하루에 5시간 24분씩 3주일 동안 달리면, 모두 몇 km를 갈 수 있는가?</p></div>",
          "answer": "8999.424km",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-34-original\"><p>5시간 24분은 5.4시간이고 3주일은 21일입니다. 하루에 가는 거리는 79.36×5.4=428.544km입니다.</p><p>21일 동안 가는 거리는 428.544×21=<strong>8999.424km</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-34-original\" data-pool-index=\"1\"><p>한 시간에 64.75km를 달리는 자동차가 있다. 같은 빠르기로 하루에 3시간 42분씩 3주일 동안 달리면, 모두 몇 km를 갈 수 있는가?</p></div>",
          "answer": "5031.075km",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-34-original\"><p>3시간 42분은 3.7시간이고 3주일은 21일입니다. 하루에 가는 거리는 64.75×3.7=239.575km입니다.</p><p>21일 동안 가는 거리는 239.575×21=<strong>5031.075km</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-34-original\" data-pool-index=\"2\"><p>한 시간에 58.24km를 달리는 자동차가 있다. 같은 빠르기로 하루에 6시간 18분씩 2주일 동안 달리면, 모두 몇 km를 갈 수 있는가?</p></div>",
          "answer": "5136.768km",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-34-original\"><p>6시간 18분은 6.3시간이고 2주일은 14일입니다. 하루에 가는 거리는 58.24×6.3=366.912km입니다.</p><p>14일 동안 가는 거리는 366.912×14=<strong>5136.768km</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-35-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-35-original\" data-pool-index=\"0\"><p>돼지고기 100g 중에는 단백질 20.5g, 지방이 12.4g 들어 있다. 돼지고기 250g 중에는 지방이 얼마나 들어 있는가?</p></div>",
          "answer": "31g",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-35-original\"><p>250g은 100g의 2.5배입니다. 지방의 양도 같은 비율로 12.4×2.5=<strong>31g</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-35-original\" data-pool-index=\"1\"><p>닭고기 100g 중에는 단백질 23.4g, 지방이 8.6g 들어 있다. 닭고기 350g 중에는 지방이 얼마나 들어 있는가?</p></div>",
          "answer": "30.1g",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-35-original\"><p>350g은 100g의 3.5배입니다. 지방의 양도 같은 비율로 8.6×3.5=<strong>30.1g</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-35-original\" data-pool-index=\"2\"><p>쇠고기 100g 중에는 단백질 19.8g, 지방이 15.2g 들어 있다. 쇠고기 450g 중에는 지방이 얼마나 들어 있는가?</p></div>",
          "answer": "68.4g",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-35-original\"><p>450g은 100g의 4.5배입니다. 지방의 양도 같은 비율로 15.2×4.5=<strong>68.4g</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-35-original\" data-pool-index=\"0\"><p>돼지고기 100g 중에는 단백질 21.5g, 지방이 14.28g 들어 있다. 돼지고기 830g 중에는 지방이 얼마나 들어 있는가?</p></div>",
          "answer": "118.524g",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-35-original\"><p>830g은 100g의 8.3배입니다. 지방의 양도 같은 비율로 14.28×8.3=<strong>118.524g</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-35-original\" data-pool-index=\"1\"><p>닭고기 100g 중에는 단백질 23.1g, 지방이 8.45g 들어 있다. 닭고기 1240g 중에는 지방이 얼마나 들어 있는가?</p></div>",
          "answer": "104.78g",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-35-original\"><p>1240g은 100g의 12.4배입니다. 지방의 양도 같은 비율로 8.45×12.4=<strong>104.78g</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-35-original\" data-pool-index=\"2\"><p>쇠고기 100g 중에는 단백질 18.2g, 지방이 19.36g 들어 있다. 쇠고기 675g 중에는 지방이 얼마나 들어 있는가?</p></div>",
          "answer": "130.68g",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-35-original\"><p>675g은 100g의 6.75배입니다. 지방의 양도 같은 비율로 19.36×6.75=<strong>130.68g</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-36-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-36-original\" data-pool-index=\"0\"><p>서준이의 몸무게는 아버지 몸무게의 0.5배보다 4.5kg 가볍고, 어머니의 몸무게는 서준이 몸무게의 1.2배이다. 아버지의 몸무게가 60kg이라면 어머니의 몸무게는 몇 kg인가?</p></div>",
          "answer": "30.6kg",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-36-original\"><p>서준이의 몸무게는 60×0.5−4.5=30−4.5=25.5kg입니다.</p><p>어머니의 몸무게는 25.5×1.2=<strong>30.6kg</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-36-original\" data-pool-index=\"1\"><p>예린이의 몸무게는 아버지 몸무게의 0.6배보다 3.2kg 가볍고, 어머니의 몸무게는 예린이 몸무게의 1.5배이다. 아버지의 몸무게가 50kg이라면 어머니의 몸무게는 몇 kg인가?</p></div>",
          "answer": "40.2kg",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-36-original\"><p>예린이의 몸무게는 50×0.6−3.2=30−3.2=26.8kg입니다.</p><p>어머니의 몸무게는 26.8×1.5=<strong>40.2kg</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-36-original\" data-pool-index=\"2\"><p>하준이의 몸무게는 아버지 몸무게의 0.5배보다 6.4kg 가볍고, 어머니의 몸무게는 하준이 몸무게의 1.5배이다. 아버지의 몸무게가 80kg이라면 어머니의 몸무게는 몇 kg인가?</p></div>",
          "answer": "50.4kg",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-36-original\"><p>하준이의 몸무게는 80×0.5−6.4=40−6.4=33.6kg입니다.</p><p>어머니의 몸무게는 33.6×1.5=<strong>50.4kg</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-36-original\" data-pool-index=\"0\"><p>도윤이의 몸무게는 아버지 몸무게의 0.85배보다 8.65kg 가볍고, 어머니의 몸무게는 도윤이 몸무게의 1.35배이다. 아버지의 몸무게가 72kg이라면 어머니의 몸무게는 몇 kg인가?</p></div>",
          "answer": "70.9425kg",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-36-original\"><p>도윤이의 몸무게는 72×0.85−8.65=61.2−8.65=52.55kg입니다.</p><p>어머니의 몸무게는 52.55×1.35=<strong>70.9425kg</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-36-original\" data-pool-index=\"1\"><p>지윤이의 몸무게는 아버지 몸무게의 0.65배보다 5.35kg 가볍고, 어머니의 몸무게는 지윤이 몸무게의 1.45배이다. 아버지의 몸무게가 84kg이라면 어머니의 몸무게는 몇 kg인가?</p></div>",
          "answer": "71.4125kg",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-36-original\"><p>지윤이의 몸무게는 84×0.65−5.35=54.6−5.35=49.25kg입니다.</p><p>어머니의 몸무게는 49.25×1.45=<strong>71.4125kg</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-36-original\" data-pool-index=\"2\"><p>은찬이의 몸무게는 아버지 몸무게의 0.75배보다 9.15kg 가볍고, 어머니의 몸무게는 은찬이 몸무게의 1.25배이다. 아버지의 몸무게가 96kg이라면 어머니의 몸무게는 몇 kg인가?</p></div>",
          "answer": "78.5625kg",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-36-original\"><p>은찬이의 몸무게는 96×0.75−9.15=72−9.15=62.85kg입니다.</p><p>어머니의 몸무게는 62.85×1.25=<strong>78.5625kg</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-37-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-37-original\" data-pool-index=\"0\"><p>㉮ 구슬 무게는 ㉯ 구슬 무게의 0.5배, ㉯ 구슬 무게는 ㉰ 구슬 무게의 1.2배, ㉰ 구슬 무게는 ㉱ 구슬 무게의 1.5배라고 할 때, ㉮ 구슬 무게는 ㉱ 구슬 무게의 몇 배인가?</p></div>",
          "answer": "0.9배",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-37-original\"><p>㉮는 ㉯의 0.5배이고, ㉯는 ㉰의 1.2배이므로 ㉮는 ㉰의 0.5×1.2=0.6배입니다.</p><p>㉰는 ㉱의 1.5배이므로 ㉮는 ㉱의 0.6×1.5=<strong>0.9배</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-37-original\" data-pool-index=\"1\"><p>㉮ 구슬 무게는 ㉯ 구슬 무게의 0.4배, ㉯ 구슬 무게는 ㉰ 구슬 무게의 2.5배, ㉰ 구슬 무게는 ㉱ 구슬 무게의 1.6배라고 할 때, ㉮ 구슬 무게는 ㉱ 구슬 무게의 몇 배인가?</p></div>",
          "answer": "1.6배",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-37-original\"><p>㉮는 ㉯의 0.4배이고, ㉯는 ㉰의 2.5배이므로 ㉮는 ㉰의 0.4×2.5=1배입니다.</p><p>㉰는 ㉱의 1.6배이므로 ㉮는 ㉱의 1×1.6=<strong>1.6배</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-37-original\" data-pool-index=\"2\"><p>㉮ 구슬 무게는 ㉯ 구슬 무게의 0.8배, ㉯ 구슬 무게는 ㉰ 구슬 무게의 1.5배, ㉰ 구슬 무게는 ㉱ 구슬 무게의 2.5배라고 할 때, ㉮ 구슬 무게는 ㉱ 구슬 무게의 몇 배인가?</p></div>",
          "answer": "3배",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-37-original\"><p>㉮는 ㉯의 0.8배이고, ㉯는 ㉰의 1.5배이므로 ㉮는 ㉰의 0.8×1.5=1.2배입니다.</p><p>㉰는 ㉱의 2.5배이므로 ㉮는 ㉱의 1.2×2.5=<strong>3배</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-37-original\" data-pool-index=\"0\"><p>㉮ 구슬 무게는 ㉯ 구슬 무게의 0.75배, ㉯ 구슬 무게는 ㉰ 구슬 무게의 1.24배, ㉰ 구슬 무게는 ㉱ 구슬 무게의 2.3배라고 할 때, ㉮ 구슬 무게는 ㉱ 구슬 무게의 몇 배인가?</p></div>",
          "answer": "2.139배",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-37-original\"><p>㉮는 ㉯의 0.75배이고, ㉯는 ㉰의 1.24배이므로 ㉮는 ㉰의 0.75×1.24=0.93배입니다.</p><p>㉰는 ㉱의 2.3배이므로 ㉮는 ㉱의 0.93×2.3=<strong>2.139배</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-37-original\" data-pool-index=\"1\"><p>㉮ 구슬 무게는 ㉯ 구슬 무게의 0.62배, ㉯ 구슬 무게는 ㉰ 구슬 무게의 1.35배, ㉰ 구슬 무게는 ㉱ 구슬 무게의 2.8배라고 할 때, ㉮ 구슬 무게는 ㉱ 구슬 무게의 몇 배인가?</p></div>",
          "answer": "2.3436배",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-37-original\"><p>㉮는 ㉯의 0.62배이고, ㉯는 ㉰의 1.35배이므로 ㉮는 ㉰의 0.62×1.35=0.837배입니다.</p><p>㉰는 ㉱의 2.8배이므로 ㉮는 ㉱의 0.837×2.8=<strong>2.3436배</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-37-original\" data-pool-index=\"2\"><p>㉮ 구슬 무게는 ㉯ 구슬 무게의 0.85배, ㉯ 구슬 무게는 ㉰ 구슬 무게의 2.15배, ㉰ 구슬 무게는 ㉱ 구슬 무게의 1.6배라고 할 때, ㉮ 구슬 무게는 ㉱ 구슬 무게의 몇 배인가?</p></div>",
          "answer": "2.924배",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-37-original\"><p>㉮는 ㉯의 0.85배이고, ㉯는 ㉰의 2.15배이므로 ㉮는 ㉰의 0.85×2.15=1.8275배입니다.</p><p>㉰는 ㉱의 1.6배이므로 ㉮는 ㉱의 1.8275×1.6=<strong>2.924배</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-38-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-38-original\" data-pool-index=\"0\"><p>다음 도형에서 색칠한 부분의 넓이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.3em auto\" viewBox=\"-40 0 310 215\" role=\"img\" aria-label=\"대각선이 안쪽 교점 ㅈ을 지나는 직사각형, 왼쪽 위가 색칠되어 있고 위 오른쪽 길이는 4.2cm, 왼쪽 아래 높이는 2.5cm\"><rect x=\"20\" y=\"26.4\" width=\"70\" height=\"102.4\" fill=\"#ccc\"></rect><path d=\"M20.0 180.0 Q0.5 157.9 20.0 135.8\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\" class=\"dimension-arc\" data-dimension-for=\"2.5cm\"></path><path d=\"M97.1 26.4 Q163.5 18.4 230.0 26.4\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\" class=\"dimension-arc\" data-dimension-for=\"4.2cm\"></path><path d=\"M20 26.4 H230 V180 H20 Z M90 26.4 V180 M20 128.8 H230 M20 180 L230 26.4\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1.7\"></path><path d=\"M27 26.4 V33.4 H20 M97 26.4 V33.4 H90 M223 26.4 V33.4 H230 M27 128.8 V135.8 H20 M223 128.8 V135.8 H230 M27 180 V173 H20 M97 180 V173 H90 M223 180 V173 H230\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><path class=\"dimension-arc\" d=\"M20 128.8 Q6.0 154.4 20 180\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><g font-size=\"13\" text-anchor=\"middle\"><text x=\"12\" y=\"24\">ㄱ</text><text x=\"12\" y=\"196\">ㄴ</text><text x=\"238\" y=\"196\">ㄷ</text><text x=\"238\" y=\"24\">ㄹ</text><text x=\"10\" y=\"129\">ㅁ</text><text x=\"90\" y=\"198\">ㅂ</text><text x=\"239\" y=\"129\">ㅅ</text><text x=\"90\" y=\"21\">ㅇ</text><text x=\"99\" y=\"143\">ㅈ</text><text x=\"160\" y=\"18\">4.2cm</text><text x=\"-14\" y=\"159\">2.5cm</text></g></svg></div>",
          "answer": "10.5cm²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-38-original\"><p>큰 직사각형은 대각선 ㄴㄹ에 의해 넓이가 같은 두 삼각형으로 나뉩니다.</p><p>왼쪽 아래와 오른쪽 위의 작은 직사각형도 대각선이 각각 넓이를 반으로 나눕니다. 큰 두 삼각형에서 이 작은 직사각형의 같은 반쪽들을 빼면, 색칠한 왼쪽 위 직사각형과 오른쪽 아래 직사각형이 남습니다. 따라서 두 직사각형의 넓이는 같습니다.</p><p>오른쪽 아래 직사각형의 가로는 4.2cm, 세로는 2.5cm입니다. 색칠한 부분의 넓이는 4.2×2.5=<strong>10.5cm²</strong>입니다.</p></div>",
          "answerVisual": "<svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.3em auto\" viewBox=\"-40 0 310 215\" role=\"img\" aria-label=\"대각선이 안쪽 교점 ㅈ을 지나는 직사각형, 왼쪽 위가 색칠되어 있고 위 오른쪽 길이는 4.2cm, 왼쪽 아래 높이는 2.5cm\"><rect x=\"20\" y=\"26.4\" width=\"70\" height=\"102.4\" fill=\"#ccc\"></rect><path d=\"M20.0 180.0 Q0.5 157.9 20.0 135.8\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\" class=\"dimension-arc\" data-dimension-for=\"2.5cm\"></path><path d=\"M97.1 26.4 Q163.5 18.4 230.0 26.4\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\" class=\"dimension-arc\" data-dimension-for=\"4.2cm\"></path><path d=\"M20 26.4 H230 V180 H20 Z M90 26.4 V180 M20 128.8 H230 M20 180 L230 26.4\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1.7\"></path><path d=\"M27 26.4 V33.4 H20 M97 26.4 V33.4 H90 M223 26.4 V33.4 H230 M27 128.8 V135.8 H20 M223 128.8 V135.8 H230 M27 180 V173 H20 M97 180 V173 H90 M223 180 V173 H230\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><path class=\"dimension-arc\" d=\"M20 128.8 Q6.0 154.4 20 180\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><g font-size=\"13\" text-anchor=\"middle\"><text x=\"12\" y=\"24\">ㄱ</text><text x=\"12\" y=\"196\">ㄴ</text><text x=\"238\" y=\"196\">ㄷ</text><text x=\"238\" y=\"24\">ㄹ</text><text x=\"10\" y=\"129\">ㅁ</text><text x=\"90\" y=\"198\">ㅂ</text><text x=\"239\" y=\"129\">ㅅ</text><text x=\"90\" y=\"21\">ㅇ</text><text x=\"99\" y=\"143\">ㅈ</text><text x=\"160\" y=\"18\">4.2cm</text><text x=\"-14\" y=\"159\">2.5cm</text></g></svg>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-38-original\" data-pool-index=\"1\"><p>다음 도형에서 색칠한 부분의 넓이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.3em auto\" viewBox=\"-40 0 310 215\" role=\"img\" aria-label=\"대각선이 안쪽 교점 ㅈ을 지나는 직사각형, 왼쪽 위가 색칠되어 있고 위 오른쪽 길이는 3.6cm, 왼쪽 아래 높이는 3.5cm\"><rect x=\"20\" y=\"26.4\" width=\"70\" height=\"102.4\" fill=\"#ccc\"></rect><path d=\"M20.0 180.0 Q0.5 157.9 20.0 135.8\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\" class=\"dimension-arc\" data-dimension-for=\"3.5cm\"></path><path d=\"M97.1 26.4 Q163.5 18.4 230.0 26.4\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\" class=\"dimension-arc\" data-dimension-for=\"3.6cm\"></path><path d=\"M20 26.4 H230 V180 H20 Z M90 26.4 V180 M20 128.8 H230 M20 180 L230 26.4\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1.7\"></path><path d=\"M27 26.4 V33.4 H20 M97 26.4 V33.4 H90 M223 26.4 V33.4 H230 M27 128.8 V135.8 H20 M223 128.8 V135.8 H230 M27 180 V173 H20 M97 180 V173 H90 M223 180 V173 H230\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><path class=\"dimension-arc\" d=\"M20 128.8 Q6.0 154.4 20 180\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><g font-size=\"13\" text-anchor=\"middle\"><text x=\"12\" y=\"24\">ㄱ</text><text x=\"12\" y=\"196\">ㄴ</text><text x=\"238\" y=\"196\">ㄷ</text><text x=\"238\" y=\"24\">ㄹ</text><text x=\"10\" y=\"129\">ㅁ</text><text x=\"90\" y=\"198\">ㅂ</text><text x=\"239\" y=\"129\">ㅅ</text><text x=\"90\" y=\"21\">ㅇ</text><text x=\"99\" y=\"143\">ㅈ</text><text x=\"160\" y=\"18\">3.6cm</text><text x=\"-14\" y=\"159\">3.5cm</text></g></svg></div>",
          "answer": "12.6cm²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-38-original\"><p>큰 직사각형은 대각선 ㄴㄹ에 의해 넓이가 같은 두 삼각형으로 나뉩니다.</p><p>왼쪽 아래와 오른쪽 위의 작은 직사각형도 대각선이 각각 넓이를 반으로 나눕니다. 큰 두 삼각형에서 이 작은 직사각형의 같은 반쪽들을 빼면, 색칠한 왼쪽 위 직사각형과 오른쪽 아래 직사각형이 남습니다. 따라서 두 직사각형의 넓이는 같습니다.</p><p>오른쪽 아래 직사각형의 가로는 3.6cm, 세로는 3.5cm입니다. 색칠한 부분의 넓이는 3.6×3.5=<strong>12.6cm²</strong>입니다.</p></div>",
          "answerVisual": "<svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.3em auto\" viewBox=\"-40 0 310 215\" role=\"img\" aria-label=\"대각선이 안쪽 교점 ㅈ을 지나는 직사각형, 왼쪽 위가 색칠되어 있고 위 오른쪽 길이는 3.6cm, 왼쪽 아래 높이는 3.5cm\"><rect x=\"20\" y=\"26.4\" width=\"70\" height=\"102.4\" fill=\"#ccc\"></rect><path d=\"M20.0 180.0 Q0.5 157.9 20.0 135.8\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\" class=\"dimension-arc\" data-dimension-for=\"3.5cm\"></path><path d=\"M97.1 26.4 Q163.5 18.4 230.0 26.4\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\" class=\"dimension-arc\" data-dimension-for=\"3.6cm\"></path><path d=\"M20 26.4 H230 V180 H20 Z M90 26.4 V180 M20 128.8 H230 M20 180 L230 26.4\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1.7\"></path><path d=\"M27 26.4 V33.4 H20 M97 26.4 V33.4 H90 M223 26.4 V33.4 H230 M27 128.8 V135.8 H20 M223 128.8 V135.8 H230 M27 180 V173 H20 M97 180 V173 H90 M223 180 V173 H230\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><path class=\"dimension-arc\" d=\"M20 128.8 Q6.0 154.4 20 180\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><g font-size=\"13\" text-anchor=\"middle\"><text x=\"12\" y=\"24\">ㄱ</text><text x=\"12\" y=\"196\">ㄴ</text><text x=\"238\" y=\"196\">ㄷ</text><text x=\"238\" y=\"24\">ㄹ</text><text x=\"10\" y=\"129\">ㅁ</text><text x=\"90\" y=\"198\">ㅂ</text><text x=\"239\" y=\"129\">ㅅ</text><text x=\"90\" y=\"21\">ㅇ</text><text x=\"99\" y=\"143\">ㅈ</text><text x=\"160\" y=\"18\">3.6cm</text><text x=\"-14\" y=\"159\">3.5cm</text></g></svg>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-38-original\" data-pool-index=\"2\"><p>다음 도형에서 색칠한 부분의 넓이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.3em auto\" viewBox=\"-40 0 310 215\" role=\"img\" aria-label=\"대각선이 안쪽 교점 ㅈ을 지나는 직사각형, 왼쪽 위가 색칠되어 있고 위 오른쪽 길이는 5.5cm, 왼쪽 아래 높이는 2.4cm\"><rect x=\"20\" y=\"26.4\" width=\"70\" height=\"102.4\" fill=\"#ccc\"></rect><path d=\"M20.0 180.0 Q0.5 157.9 20.0 135.8\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\" class=\"dimension-arc\" data-dimension-for=\"2.4cm\"></path><path d=\"M97.1 26.4 Q163.5 18.4 230.0 26.4\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\" class=\"dimension-arc\" data-dimension-for=\"5.5cm\"></path><path d=\"M20 26.4 H230 V180 H20 Z M90 26.4 V180 M20 128.8 H230 M20 180 L230 26.4\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1.7\"></path><path d=\"M27 26.4 V33.4 H20 M97 26.4 V33.4 H90 M223 26.4 V33.4 H230 M27 128.8 V135.8 H20 M223 128.8 V135.8 H230 M27 180 V173 H20 M97 180 V173 H90 M223 180 V173 H230\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><path class=\"dimension-arc\" d=\"M20 128.8 Q6.0 154.4 20 180\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><g font-size=\"13\" text-anchor=\"middle\"><text x=\"12\" y=\"24\">ㄱ</text><text x=\"12\" y=\"196\">ㄴ</text><text x=\"238\" y=\"196\">ㄷ</text><text x=\"238\" y=\"24\">ㄹ</text><text x=\"10\" y=\"129\">ㅁ</text><text x=\"90\" y=\"198\">ㅂ</text><text x=\"239\" y=\"129\">ㅅ</text><text x=\"90\" y=\"21\">ㅇ</text><text x=\"99\" y=\"143\">ㅈ</text><text x=\"160\" y=\"18\">5.5cm</text><text x=\"-14\" y=\"159\">2.4cm</text></g></svg></div>",
          "answer": "13.2cm²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-38-original\"><p>큰 직사각형은 대각선 ㄴㄹ에 의해 넓이가 같은 두 삼각형으로 나뉩니다.</p><p>왼쪽 아래와 오른쪽 위의 작은 직사각형도 대각선이 각각 넓이를 반으로 나눕니다. 큰 두 삼각형에서 이 작은 직사각형의 같은 반쪽들을 빼면, 색칠한 왼쪽 위 직사각형과 오른쪽 아래 직사각형이 남습니다. 따라서 두 직사각형의 넓이는 같습니다.</p><p>오른쪽 아래 직사각형의 가로는 5.5cm, 세로는 2.4cm입니다. 색칠한 부분의 넓이는 5.5×2.4=<strong>13.2cm²</strong>입니다.</p></div>",
          "answerVisual": "<svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.3em auto\" viewBox=\"-40 0 310 215\" role=\"img\" aria-label=\"대각선이 안쪽 교점 ㅈ을 지나는 직사각형, 왼쪽 위가 색칠되어 있고 위 오른쪽 길이는 5.5cm, 왼쪽 아래 높이는 2.4cm\"><rect x=\"20\" y=\"26.4\" width=\"70\" height=\"102.4\" fill=\"#ccc\"></rect><path d=\"M20.0 180.0 Q0.5 157.9 20.0 135.8\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\" class=\"dimension-arc\" data-dimension-for=\"2.4cm\"></path><path d=\"M97.1 26.4 Q163.5 18.4 230.0 26.4\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\" class=\"dimension-arc\" data-dimension-for=\"5.5cm\"></path><path d=\"M20 26.4 H230 V180 H20 Z M90 26.4 V180 M20 128.8 H230 M20 180 L230 26.4\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1.7\"></path><path d=\"M27 26.4 V33.4 H20 M97 26.4 V33.4 H90 M223 26.4 V33.4 H230 M27 128.8 V135.8 H20 M223 128.8 V135.8 H230 M27 180 V173 H20 M97 180 V173 H90 M223 180 V173 H230\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><path class=\"dimension-arc\" d=\"M20 128.8 Q6.0 154.4 20 180\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><g font-size=\"13\" text-anchor=\"middle\"><text x=\"12\" y=\"24\">ㄱ</text><text x=\"12\" y=\"196\">ㄴ</text><text x=\"238\" y=\"196\">ㄷ</text><text x=\"238\" y=\"24\">ㄹ</text><text x=\"10\" y=\"129\">ㅁ</text><text x=\"90\" y=\"198\">ㅂ</text><text x=\"239\" y=\"129\">ㅅ</text><text x=\"90\" y=\"21\">ㅇ</text><text x=\"99\" y=\"143\">ㅈ</text><text x=\"160\" y=\"18\">5.5cm</text><text x=\"-14\" y=\"159\">2.4cm</text></g></svg>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-38-original\" data-pool-index=\"0\"><p>다음 도형에서 색칠한 부분의 넓이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.3em auto\" viewBox=\"-40 0 310 215\" role=\"img\" aria-label=\"대각선이 안쪽 교점 ㅈ을 지나는 직사각형, 왼쪽 위가 색칠되어 있고 위 오른쪽 길이는 7.85cm, 왼쪽 아래 높이는 6.4cm\"><rect x=\"20\" y=\"26.4\" width=\"70\" height=\"102.4\" fill=\"#ccc\"></rect><path d=\"M20.0 180.0 Q0.5 157.9 20.0 135.8\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\" class=\"dimension-arc\" data-dimension-for=\"6.4cm\"></path><path d=\"M97.1 26.4 Q163.5 18.4 230.0 26.4\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\" class=\"dimension-arc\" data-dimension-for=\"7.85cm\"></path><path d=\"M20 26.4 H230 V180 H20 Z M90 26.4 V180 M20 128.8 H230 M20 180 L230 26.4\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1.7\"></path><path d=\"M27 26.4 V33.4 H20 M97 26.4 V33.4 H90 M223 26.4 V33.4 H230 M27 128.8 V135.8 H20 M223 128.8 V135.8 H230 M27 180 V173 H20 M97 180 V173 H90 M223 180 V173 H230\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><path class=\"dimension-arc\" d=\"M20 128.8 Q6.0 154.4 20 180\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><g font-size=\"13\" text-anchor=\"middle\"><text x=\"12\" y=\"24\">ㄱ</text><text x=\"12\" y=\"196\">ㄴ</text><text x=\"238\" y=\"196\">ㄷ</text><text x=\"238\" y=\"24\">ㄹ</text><text x=\"10\" y=\"129\">ㅁ</text><text x=\"90\" y=\"198\">ㅂ</text><text x=\"239\" y=\"129\">ㅅ</text><text x=\"90\" y=\"21\">ㅇ</text><text x=\"99\" y=\"143\">ㅈ</text><text x=\"160\" y=\"18\">7.85cm</text><text x=\"-14\" y=\"159\">6.4cm</text></g></svg></div>",
          "answer": "50.24cm²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-38-original\"><p>큰 직사각형은 대각선 ㄴㄹ에 의해 넓이가 같은 두 삼각형으로 나뉩니다.</p><p>왼쪽 아래와 오른쪽 위의 작은 직사각형도 대각선이 각각 넓이를 반으로 나눕니다. 큰 두 삼각형에서 이 작은 직사각형의 같은 반쪽들을 빼면, 색칠한 왼쪽 위 직사각형과 오른쪽 아래 직사각형이 남습니다. 따라서 두 직사각형의 넓이는 같습니다.</p><p>오른쪽 아래 직사각형의 가로는 7.85cm, 세로는 6.4cm입니다. 색칠한 부분의 넓이는 7.85×6.4=<strong>50.24cm²</strong>입니다.</p></div>",
          "answerVisual": "<svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.3em auto\" viewBox=\"-40 0 310 215\" role=\"img\" aria-label=\"대각선이 안쪽 교점 ㅈ을 지나는 직사각형, 왼쪽 위가 색칠되어 있고 위 오른쪽 길이는 7.85cm, 왼쪽 아래 높이는 6.4cm\"><rect x=\"20\" y=\"26.4\" width=\"70\" height=\"102.4\" fill=\"#ccc\"></rect><path d=\"M20.0 180.0 Q0.5 157.9 20.0 135.8\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\" class=\"dimension-arc\" data-dimension-for=\"6.4cm\"></path><path d=\"M97.1 26.4 Q163.5 18.4 230.0 26.4\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\" class=\"dimension-arc\" data-dimension-for=\"7.85cm\"></path><path d=\"M20 26.4 H230 V180 H20 Z M90 26.4 V180 M20 128.8 H230 M20 180 L230 26.4\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1.7\"></path><path d=\"M27 26.4 V33.4 H20 M97 26.4 V33.4 H90 M223 26.4 V33.4 H230 M27 128.8 V135.8 H20 M223 128.8 V135.8 H230 M27 180 V173 H20 M97 180 V173 H90 M223 180 V173 H230\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><path class=\"dimension-arc\" d=\"M20 128.8 Q6.0 154.4 20 180\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><g font-size=\"13\" text-anchor=\"middle\"><text x=\"12\" y=\"24\">ㄱ</text><text x=\"12\" y=\"196\">ㄴ</text><text x=\"238\" y=\"196\">ㄷ</text><text x=\"238\" y=\"24\">ㄹ</text><text x=\"10\" y=\"129\">ㅁ</text><text x=\"90\" y=\"198\">ㅂ</text><text x=\"239\" y=\"129\">ㅅ</text><text x=\"90\" y=\"21\">ㅇ</text><text x=\"99\" y=\"143\">ㅈ</text><text x=\"160\" y=\"18\">7.85cm</text><text x=\"-14\" y=\"159\">6.4cm</text></g></svg>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-38-original\" data-pool-index=\"1\"><p>다음 도형에서 색칠한 부분의 넓이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.3em auto\" viewBox=\"-40 0 310 215\" role=\"img\" aria-label=\"대각선이 안쪽 교점 ㅈ을 지나는 직사각형, 왼쪽 위가 색칠되어 있고 위 오른쪽 길이는 9.6cm, 왼쪽 아래 높이는 5.75cm\"><rect x=\"20\" y=\"26.4\" width=\"70\" height=\"102.4\" fill=\"#ccc\"></rect><path d=\"M20.0 180.0 Q0.5 157.9 20.0 135.8\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\" class=\"dimension-arc\" data-dimension-for=\"5.75cm\"></path><path d=\"M97.1 26.4 Q163.5 18.4 230.0 26.4\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\" class=\"dimension-arc\" data-dimension-for=\"9.6cm\"></path><path d=\"M20 26.4 H230 V180 H20 Z M90 26.4 V180 M20 128.8 H230 M20 180 L230 26.4\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1.7\"></path><path d=\"M27 26.4 V33.4 H20 M97 26.4 V33.4 H90 M223 26.4 V33.4 H230 M27 128.8 V135.8 H20 M223 128.8 V135.8 H230 M27 180 V173 H20 M97 180 V173 H90 M223 180 V173 H230\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><path class=\"dimension-arc\" d=\"M20 128.8 Q6.0 154.4 20 180\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><g font-size=\"13\" text-anchor=\"middle\"><text x=\"12\" y=\"24\">ㄱ</text><text x=\"12\" y=\"196\">ㄴ</text><text x=\"238\" y=\"196\">ㄷ</text><text x=\"238\" y=\"24\">ㄹ</text><text x=\"10\" y=\"129\">ㅁ</text><text x=\"90\" y=\"198\">ㅂ</text><text x=\"239\" y=\"129\">ㅅ</text><text x=\"90\" y=\"21\">ㅇ</text><text x=\"99\" y=\"143\">ㅈ</text><text x=\"160\" y=\"18\">9.6cm</text><text x=\"-14\" y=\"159\">5.75cm</text></g></svg></div>",
          "answer": "55.2cm²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-38-original\"><p>큰 직사각형은 대각선 ㄴㄹ에 의해 넓이가 같은 두 삼각형으로 나뉩니다.</p><p>왼쪽 아래와 오른쪽 위의 작은 직사각형도 대각선이 각각 넓이를 반으로 나눕니다. 큰 두 삼각형에서 이 작은 직사각형의 같은 반쪽들을 빼면, 색칠한 왼쪽 위 직사각형과 오른쪽 아래 직사각형이 남습니다. 따라서 두 직사각형의 넓이는 같습니다.</p><p>오른쪽 아래 직사각형의 가로는 9.6cm, 세로는 5.75cm입니다. 색칠한 부분의 넓이는 9.6×5.75=<strong>55.2cm²</strong>입니다.</p></div>",
          "answerVisual": "<svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.3em auto\" viewBox=\"-40 0 310 215\" role=\"img\" aria-label=\"대각선이 안쪽 교점 ㅈ을 지나는 직사각형, 왼쪽 위가 색칠되어 있고 위 오른쪽 길이는 9.6cm, 왼쪽 아래 높이는 5.75cm\"><rect x=\"20\" y=\"26.4\" width=\"70\" height=\"102.4\" fill=\"#ccc\"></rect><path d=\"M20.0 180.0 Q0.5 157.9 20.0 135.8\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\" class=\"dimension-arc\" data-dimension-for=\"5.75cm\"></path><path d=\"M97.1 26.4 Q163.5 18.4 230.0 26.4\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\" class=\"dimension-arc\" data-dimension-for=\"9.6cm\"></path><path d=\"M20 26.4 H230 V180 H20 Z M90 26.4 V180 M20 128.8 H230 M20 180 L230 26.4\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1.7\"></path><path d=\"M27 26.4 V33.4 H20 M97 26.4 V33.4 H90 M223 26.4 V33.4 H230 M27 128.8 V135.8 H20 M223 128.8 V135.8 H230 M27 180 V173 H20 M97 180 V173 H90 M223 180 V173 H230\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><path class=\"dimension-arc\" d=\"M20 128.8 Q6.0 154.4 20 180\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><g font-size=\"13\" text-anchor=\"middle\"><text x=\"12\" y=\"24\">ㄱ</text><text x=\"12\" y=\"196\">ㄴ</text><text x=\"238\" y=\"196\">ㄷ</text><text x=\"238\" y=\"24\">ㄹ</text><text x=\"10\" y=\"129\">ㅁ</text><text x=\"90\" y=\"198\">ㅂ</text><text x=\"239\" y=\"129\">ㅅ</text><text x=\"90\" y=\"21\">ㅇ</text><text x=\"99\" y=\"143\">ㅈ</text><text x=\"160\" y=\"18\">9.6cm</text><text x=\"-14\" y=\"159\">5.75cm</text></g></svg>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-38-original\" data-pool-index=\"2\"><p>다음 도형에서 색칠한 부분의 넓이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.3em auto\" viewBox=\"-40 0 310 215\" role=\"img\" aria-label=\"대각선이 안쪽 교점 ㅈ을 지나는 직사각형, 왼쪽 위가 색칠되어 있고 위 오른쪽 길이는 8.25cm, 왼쪽 아래 높이는 7.2cm\"><rect x=\"20\" y=\"26.4\" width=\"70\" height=\"102.4\" fill=\"#ccc\"></rect><path d=\"M20.0 180.0 Q0.5 157.9 20.0 135.8\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\" class=\"dimension-arc\" data-dimension-for=\"7.2cm\"></path><path d=\"M97.1 26.4 Q163.5 18.4 230.0 26.4\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\" class=\"dimension-arc\" data-dimension-for=\"8.25cm\"></path><path d=\"M20 26.4 H230 V180 H20 Z M90 26.4 V180 M20 128.8 H230 M20 180 L230 26.4\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1.7\"></path><path d=\"M27 26.4 V33.4 H20 M97 26.4 V33.4 H90 M223 26.4 V33.4 H230 M27 128.8 V135.8 H20 M223 128.8 V135.8 H230 M27 180 V173 H20 M97 180 V173 H90 M223 180 V173 H230\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><path class=\"dimension-arc\" d=\"M20 128.8 Q6.0 154.4 20 180\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><g font-size=\"13\" text-anchor=\"middle\"><text x=\"12\" y=\"24\">ㄱ</text><text x=\"12\" y=\"196\">ㄴ</text><text x=\"238\" y=\"196\">ㄷ</text><text x=\"238\" y=\"24\">ㄹ</text><text x=\"10\" y=\"129\">ㅁ</text><text x=\"90\" y=\"198\">ㅂ</text><text x=\"239\" y=\"129\">ㅅ</text><text x=\"90\" y=\"21\">ㅇ</text><text x=\"99\" y=\"143\">ㅈ</text><text x=\"160\" y=\"18\">8.25cm</text><text x=\"-14\" y=\"159\">7.2cm</text></g></svg></div>",
          "answer": "59.4cm²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-38-original\"><p>큰 직사각형은 대각선 ㄴㄹ에 의해 넓이가 같은 두 삼각형으로 나뉩니다.</p><p>왼쪽 아래와 오른쪽 위의 작은 직사각형도 대각선이 각각 넓이를 반으로 나눕니다. 큰 두 삼각형에서 이 작은 직사각형의 같은 반쪽들을 빼면, 색칠한 왼쪽 위 직사각형과 오른쪽 아래 직사각형이 남습니다. 따라서 두 직사각형의 넓이는 같습니다.</p><p>오른쪽 아래 직사각형의 가로는 8.25cm, 세로는 7.2cm입니다. 색칠한 부분의 넓이는 8.25×7.2=<strong>59.4cm²</strong>입니다.</p></div>",
          "answerVisual": "<svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.3em auto\" viewBox=\"-40 0 310 215\" role=\"img\" aria-label=\"대각선이 안쪽 교점 ㅈ을 지나는 직사각형, 왼쪽 위가 색칠되어 있고 위 오른쪽 길이는 8.25cm, 왼쪽 아래 높이는 7.2cm\"><rect x=\"20\" y=\"26.4\" width=\"70\" height=\"102.4\" fill=\"#ccc\"></rect><path d=\"M20.0 180.0 Q0.5 157.9 20.0 135.8\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\" class=\"dimension-arc\" data-dimension-for=\"7.2cm\"></path><path d=\"M97.1 26.4 Q163.5 18.4 230.0 26.4\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\" class=\"dimension-arc\" data-dimension-for=\"8.25cm\"></path><path d=\"M20 26.4 H230 V180 H20 Z M90 26.4 V180 M20 128.8 H230 M20 180 L230 26.4\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1.7\"></path><path d=\"M27 26.4 V33.4 H20 M97 26.4 V33.4 H90 M223 26.4 V33.4 H230 M27 128.8 V135.8 H20 M223 128.8 V135.8 H230 M27 180 V173 H20 M97 180 V173 H90 M223 180 V173 H230\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\"></path><path class=\"dimension-arc\" d=\"M20 128.8 Q6.0 154.4 20 180\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"></path><g font-size=\"13\" text-anchor=\"middle\"><text x=\"12\" y=\"24\">ㄱ</text><text x=\"12\" y=\"196\">ㄴ</text><text x=\"238\" y=\"196\">ㄷ</text><text x=\"238\" y=\"24\">ㄹ</text><text x=\"10\" y=\"129\">ㅁ</text><text x=\"90\" y=\"198\">ㅂ</text><text x=\"239\" y=\"129\">ㅅ</text><text x=\"90\" y=\"21\">ㅇ</text><text x=\"99\" y=\"143\">ㅈ</text><text x=\"160\" y=\"18\">8.25cm</text><text x=\"-14\" y=\"159\">7.2cm</text></g></svg>"
        }
      ]
    },
    "5-2-u4-practice-39-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-39-original\" data-pool-index=\"0\"><p>그림과 같이 벽에 가로가 0.8m, 세로가 1.6m인 직사각형 모양의 종이를 10cm씩 겹쳐서 가로로 3장씩 2줄을 붙였다. 종이를 붙인 벽의 넓이를 구하여라.</p><svg class=\"u4p106-wall\" style=\"display:block;width:100%;max-width:230px;height:auto;margin:.3em auto\" viewBox=\"0 -8 171 146\" role=\"img\" aria-label=\"가로 0.8m 세로 1.6m인 종이를 가로 3장씩 2줄로 겹쳐 붙인 그림\"><g fill=\"#eee\" stroke=\"#191511\" stroke-width=\"1.2\"><rect x=\"20\" y=\"25\" width=\"28\" height=\"57\"></rect><rect x=\"44\" y=\"25\" width=\"28\" height=\"57\"></rect><rect x=\"68\" y=\"25\" width=\"28\" height=\"57\"></rect><rect x=\"20\" y=\"78\" width=\"28\" height=\"57\"></rect><rect x=\"44\" y=\"78\" width=\"28\" height=\"57\"></rect><rect x=\"68\" y=\"78\" width=\"28\" height=\"57\"></rect></g><path class=\"u4p106-hidden\" d=\"M48 25V82M20 82H48M72 25V82M44 82H72M68 82H96M48 78V135M72 78V135\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\" stroke-dasharray=\"3 2\"></path><path class=\"dimension-arc\" d=\"M68 25 Q82 15 96 25\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M96 25 Q108 53.5 96 82\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><g font-size=\"16\" fill=\"#191511\"><text x=\"82.0\" y=\"11\" text-anchor=\"middle\">0.8m</text><text x=\"111\" y=\"53.5\" text-anchor=\"start\">1.6m</text></g></svg></div>",
          "answer": "6.82m²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-39-original\"><p>겹치는 길이 10cm는 0.1m입니다. 가로는 3장 사이에 겹치는 곳이 2곳이므로 0.8×3−0.1×2=2.2m입니다.</p><p>세로는 2줄 사이에 겹치는 곳이 1곳이므로 1.6×2−0.1×1=3.1m입니다. 넓이는 2.2×3.1=<strong>6.82m²</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-39-original\" data-pool-index=\"1\"><p>그림과 같이 벽에 가로가 1m, 세로가 1.5m인 직사각형 모양의 종이를 10cm씩 겹쳐서 가로로 3장씩 3줄을 붙였다. 종이를 붙인 벽의 넓이를 구하여라.</p><svg class=\"u4p106-wall\" style=\"display:block;width:100%;max-width:230px;height:auto;margin:.3em auto\" viewBox=\"0 -8 195 187\" role=\"img\" aria-label=\"가로 1m 세로 1.5m인 종이를 가로 3장씩 3줄로 겹쳐 붙인 그림\"><g fill=\"#eee\" stroke=\"#191511\" stroke-width=\"1.2\"><rect x=\"20\" y=\"25\" width=\"36\" height=\"53\"></rect><rect x=\"52\" y=\"25\" width=\"36\" height=\"53\"></rect><rect x=\"84\" y=\"25\" width=\"36\" height=\"53\"></rect><rect x=\"20\" y=\"74\" width=\"36\" height=\"53\"></rect><rect x=\"52\" y=\"74\" width=\"36\" height=\"53\"></rect><rect x=\"84\" y=\"74\" width=\"36\" height=\"53\"></rect><rect x=\"20\" y=\"123\" width=\"36\" height=\"53\"></rect><rect x=\"52\" y=\"123\" width=\"36\" height=\"53\"></rect><rect x=\"84\" y=\"123\" width=\"36\" height=\"53\"></rect></g><path class=\"u4p106-hidden\" d=\"M56 25V78M20 78H56M88 25V78M52 78H88M84 78H120M56 74V127M20 127H56M88 74V127M52 127H88M84 127H120M56 123V176M88 123V176\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\" stroke-dasharray=\"3 2\"></path><path class=\"dimension-arc\" d=\"M84 25 Q102 15 120 25\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M120 25 Q132 51.5 120 78\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><g font-size=\"16\" fill=\"#191511\"><text x=\"102.0\" y=\"11\" text-anchor=\"middle\">1m</text><text x=\"135\" y=\"51.5\" text-anchor=\"start\">1.5m</text></g></svg></div>",
          "answer": "12.04m²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-39-original\"><p>겹치는 길이 10cm는 0.1m입니다. 가로는 3장 사이에 겹치는 곳이 2곳이므로 1×3−0.1×2=2.8m입니다.</p><p>세로는 3줄 사이에 겹치는 곳이 2곳이므로 1.5×3−0.1×2=4.3m입니다. 넓이는 2.8×4.3=<strong>12.04m²</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-39-original\" data-pool-index=\"2\"><p>그림과 같이 벽에 가로가 0.9m, 세로가 1.8m인 직사각형 모양의 종이를 15cm씩 겹쳐서 가로로 4장씩 2줄을 붙였다. 종이를 붙인 벽의 넓이를 구하여라.</p><svg class=\"u4p106-wall\" style=\"display:block;width:100%;max-width:230px;height:auto;margin:.3em auto\" viewBox=\"0 -8 208 159\" role=\"img\" aria-label=\"가로 0.9m 세로 1.8m인 종이를 가로 4장씩 2줄로 겹쳐 붙인 그림\"><g fill=\"#eee\" stroke=\"#191511\" stroke-width=\"1.2\"><rect x=\"20\" y=\"25\" width=\"32\" height=\"64\"></rect><rect x=\"47\" y=\"25\" width=\"32\" height=\"64\"></rect><rect x=\"74\" y=\"25\" width=\"32\" height=\"64\"></rect><rect x=\"101\" y=\"25\" width=\"32\" height=\"64\"></rect><rect x=\"20\" y=\"84\" width=\"32\" height=\"64\"></rect><rect x=\"47\" y=\"84\" width=\"32\" height=\"64\"></rect><rect x=\"74\" y=\"84\" width=\"32\" height=\"64\"></rect><rect x=\"101\" y=\"84\" width=\"32\" height=\"64\"></rect></g><path class=\"u4p106-hidden\" d=\"M52 25V89M20 89H52M79 25V89M47 89H79M106 25V89M74 89H106M101 89H133M52 84V148M79 84V148M106 84V148\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\" stroke-dasharray=\"3 2\"></path><path class=\"dimension-arc\" d=\"M101 25 Q117 15 133 25\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M133 25 Q145 57 133 89\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><g font-size=\"16\" fill=\"#191511\"><text x=\"117.0\" y=\"11\" text-anchor=\"middle\">0.9m</text><text x=\"148\" y=\"57.0\" text-anchor=\"start\">1.8m</text></g></svg></div>",
          "answer": "10.8675m²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-39-original\"><p>겹치는 길이 15cm는 0.15m입니다. 가로는 4장 사이에 겹치는 곳이 3곳이므로 0.9×4−0.15×3=3.15m입니다.</p><p>세로는 2줄 사이에 겹치는 곳이 1곳이므로 1.8×2−0.15×1=3.45m입니다. 넓이는 3.15×3.45=<strong>10.8675m²</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-39-original\" data-pool-index=\"0\"><p>그림과 같이 벽에 가로가 1.2m, 세로가 2.4m인 직사각형 모양의 종이를 25cm씩 겹쳐서 가로로 5장씩 4줄을 붙였다. 종이를 붙인 벽의 넓이를 구하여라.</p><svg class=\"u4p106-wall\" style=\"display:block;width:100%;max-width:230px;height:auto;margin:.3em auto\" viewBox=\"0 -8 195 209\" role=\"img\" aria-label=\"가로 1.2m 세로 2.4m인 종이를 가로 5장씩 4줄로 겹쳐 붙인 그림\"><g fill=\"#eee\" stroke=\"#191511\" stroke-width=\"1.2\"><rect x=\"20\" y=\"25\" width=\"24\" height=\"47\"></rect><rect x=\"39\" y=\"25\" width=\"24\" height=\"47\"></rect><rect x=\"58\" y=\"25\" width=\"24\" height=\"47\"></rect><rect x=\"77\" y=\"25\" width=\"24\" height=\"47\"></rect><rect x=\"96\" y=\"25\" width=\"24\" height=\"47\"></rect><rect x=\"20\" y=\"67\" width=\"24\" height=\"47\"></rect><rect x=\"39\" y=\"67\" width=\"24\" height=\"47\"></rect><rect x=\"58\" y=\"67\" width=\"24\" height=\"47\"></rect><rect x=\"77\" y=\"67\" width=\"24\" height=\"47\"></rect><rect x=\"96\" y=\"67\" width=\"24\" height=\"47\"></rect><rect x=\"20\" y=\"109\" width=\"24\" height=\"47\"></rect><rect x=\"39\" y=\"109\" width=\"24\" height=\"47\"></rect><rect x=\"58\" y=\"109\" width=\"24\" height=\"47\"></rect><rect x=\"77\" y=\"109\" width=\"24\" height=\"47\"></rect><rect x=\"96\" y=\"109\" width=\"24\" height=\"47\"></rect><rect x=\"20\" y=\"151\" width=\"24\" height=\"47\"></rect><rect x=\"39\" y=\"151\" width=\"24\" height=\"47\"></rect><rect x=\"58\" y=\"151\" width=\"24\" height=\"47\"></rect><rect x=\"77\" y=\"151\" width=\"24\" height=\"47\"></rect><rect x=\"96\" y=\"151\" width=\"24\" height=\"47\"></rect></g><path class=\"u4p106-hidden\" d=\"M44 25V72M20 72H44M63 25V72M39 72H63M82 25V72M58 72H82M101 25V72M77 72H101M96 72H120M44 67V114M20 114H44M63 67V114M39 114H63M82 67V114M58 114H82M101 67V114M77 114H101M96 114H120M44 109V156M20 156H44M63 109V156M39 156H63M82 109V156M58 156H82M101 109V156M77 156H101M96 156H120M44 151V198M63 151V198M82 151V198M101 151V198\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\" stroke-dasharray=\"3 2\"></path><path class=\"dimension-arc\" d=\"M96 25 Q108 15 120 25\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M120 25 Q132 48.5 120 72\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><g font-size=\"16\" fill=\"#191511\"><text x=\"108.0\" y=\"11\" text-anchor=\"middle\">1.2m</text><text x=\"135\" y=\"48.5\" text-anchor=\"start\">2.4m</text></g></svg></div>",
          "answer": "44.25m²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-39-original\"><p>겹치는 길이 25cm는 0.25m입니다. 가로는 5장 사이에 겹치는 곳이 4곳이므로 1.2×5−0.25×4=5m입니다.</p><p>세로는 4줄 사이에 겹치는 곳이 3곳이므로 2.4×4−0.25×3=8.85m입니다. 넓이는 5×8.85=<strong>44.25m²</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-39-original\" data-pool-index=\"1\"><p>그림과 같이 벽에 가로가 1m, 세로가 2m인 직사각형 모양의 종이를 20cm씩 겹쳐서 가로로 5장씩 4줄을 붙였다. 종이를 붙인 벽의 넓이를 구하여라.</p><svg class=\"u4p106-wall\" style=\"display:block;width:100%;max-width:230px;height:auto;margin:.3em auto\" viewBox=\"0 -8 195 209\" role=\"img\" aria-label=\"가로 1m 세로 2m인 종이를 가로 5장씩 4줄로 겹쳐 붙인 그림\"><g fill=\"#eee\" stroke=\"#191511\" stroke-width=\"1.2\"><rect x=\"20\" y=\"25\" width=\"24\" height=\"47\"></rect><rect x=\"39\" y=\"25\" width=\"24\" height=\"47\"></rect><rect x=\"58\" y=\"25\" width=\"24\" height=\"47\"></rect><rect x=\"77\" y=\"25\" width=\"24\" height=\"47\"></rect><rect x=\"96\" y=\"25\" width=\"24\" height=\"47\"></rect><rect x=\"20\" y=\"67\" width=\"24\" height=\"47\"></rect><rect x=\"39\" y=\"67\" width=\"24\" height=\"47\"></rect><rect x=\"58\" y=\"67\" width=\"24\" height=\"47\"></rect><rect x=\"77\" y=\"67\" width=\"24\" height=\"47\"></rect><rect x=\"96\" y=\"67\" width=\"24\" height=\"47\"></rect><rect x=\"20\" y=\"109\" width=\"24\" height=\"47\"></rect><rect x=\"39\" y=\"109\" width=\"24\" height=\"47\"></rect><rect x=\"58\" y=\"109\" width=\"24\" height=\"47\"></rect><rect x=\"77\" y=\"109\" width=\"24\" height=\"47\"></rect><rect x=\"96\" y=\"109\" width=\"24\" height=\"47\"></rect><rect x=\"20\" y=\"151\" width=\"24\" height=\"47\"></rect><rect x=\"39\" y=\"151\" width=\"24\" height=\"47\"></rect><rect x=\"58\" y=\"151\" width=\"24\" height=\"47\"></rect><rect x=\"77\" y=\"151\" width=\"24\" height=\"47\"></rect><rect x=\"96\" y=\"151\" width=\"24\" height=\"47\"></rect></g><path class=\"u4p106-hidden\" d=\"M44 25V72M20 72H44M63 25V72M39 72H63M82 25V72M58 72H82M101 25V72M77 72H101M96 72H120M44 67V114M20 114H44M63 67V114M39 114H63M82 67V114M58 114H82M101 67V114M77 114H101M96 114H120M44 109V156M20 156H44M63 109V156M39 156H63M82 109V156M58 156H82M101 109V156M77 156H101M96 156H120M44 151V198M63 151V198M82 151V198M101 151V198\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\" stroke-dasharray=\"3 2\"></path><path class=\"dimension-arc\" d=\"M96 25 Q108 15 120 25\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M120 25 Q132 48.5 120 72\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><g font-size=\"16\" fill=\"#191511\"><text x=\"108.0\" y=\"11\" text-anchor=\"middle\">1m</text><text x=\"135\" y=\"48.5\" text-anchor=\"start\">2m</text></g></svg></div>",
          "answer": "31.08m²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-39-original\"><p>겹치는 길이 20cm는 0.2m입니다. 가로는 5장 사이에 겹치는 곳이 4곳이므로 1×5−0.2×4=4.2m입니다.</p><p>세로는 4줄 사이에 겹치는 곳이 3곳이므로 2×4−0.2×3=7.4m입니다. 넓이는 4.2×7.4=<strong>31.08m²</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-39-original\" data-pool-index=\"2\"><p>그림과 같이 벽에 가로가 1.5m, 세로가 2.5m인 직사각형 모양의 종이를 30cm씩 겹쳐서 가로로 4장씩 5줄을 붙였다. 종이를 붙인 벽의 넓이를 구하여라.</p><svg class=\"u4p106-wall\" style=\"display:block;width:100%;max-width:230px;height:auto;margin:.3em auto\" viewBox=\"0 -8 172 211\" role=\"img\" aria-label=\"가로 1.5m 세로 2.5m인 종이를 가로 4장씩 5줄로 겹쳐 붙인 그림\"><g fill=\"#eee\" stroke=\"#191511\" stroke-width=\"1.2\"><rect x=\"20\" y=\"25\" width=\"23\" height=\"39\"></rect><rect x=\"38\" y=\"25\" width=\"23\" height=\"39\"></rect><rect x=\"56\" y=\"25\" width=\"23\" height=\"39\"></rect><rect x=\"74\" y=\"25\" width=\"23\" height=\"39\"></rect><rect x=\"20\" y=\"59\" width=\"23\" height=\"39\"></rect><rect x=\"38\" y=\"59\" width=\"23\" height=\"39\"></rect><rect x=\"56\" y=\"59\" width=\"23\" height=\"39\"></rect><rect x=\"74\" y=\"59\" width=\"23\" height=\"39\"></rect><rect x=\"20\" y=\"93\" width=\"23\" height=\"39\"></rect><rect x=\"38\" y=\"93\" width=\"23\" height=\"39\"></rect><rect x=\"56\" y=\"93\" width=\"23\" height=\"39\"></rect><rect x=\"74\" y=\"93\" width=\"23\" height=\"39\"></rect><rect x=\"20\" y=\"127\" width=\"23\" height=\"39\"></rect><rect x=\"38\" y=\"127\" width=\"23\" height=\"39\"></rect><rect x=\"56\" y=\"127\" width=\"23\" height=\"39\"></rect><rect x=\"74\" y=\"127\" width=\"23\" height=\"39\"></rect><rect x=\"20\" y=\"161\" width=\"23\" height=\"39\"></rect><rect x=\"38\" y=\"161\" width=\"23\" height=\"39\"></rect><rect x=\"56\" y=\"161\" width=\"23\" height=\"39\"></rect><rect x=\"74\" y=\"161\" width=\"23\" height=\"39\"></rect></g><path class=\"u4p106-hidden\" d=\"M43 25V64M20 64H43M61 25V64M38 64H61M79 25V64M56 64H79M74 64H97M43 59V98M20 98H43M61 59V98M38 98H61M79 59V98M56 98H79M74 98H97M43 93V132M20 132H43M61 93V132M38 132H61M79 93V132M56 132H79M74 132H97M43 127V166M20 166H43M61 127V166M38 166H61M79 127V166M56 166H79M74 166H97M43 161V200M61 161V200M79 161V200\" fill=\"none\" stroke=\"#191511\" stroke-width=\"1\" stroke-dasharray=\"3 2\"></path><path class=\"dimension-arc\" d=\"M74 25 Q85.5 15 97 25\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><path class=\"dimension-arc\" d=\"M97 25 Q109 44.5 97 64\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" style=\"fill:none;stroke:#55524d;stroke-width:1px;stroke-dasharray:4 3;stroke-linecap:butt\"></path><g font-size=\"16\" fill=\"#191511\"><text x=\"85.5\" y=\"11\" text-anchor=\"middle\">1.5m</text><text x=\"112\" y=\"44.5\" text-anchor=\"start\">2.5m</text></g></svg></div>",
          "answer": "57.63m²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-39-original\"><p>겹치는 길이 30cm는 0.3m입니다. 가로는 4장 사이에 겹치는 곳이 3곳이므로 1.5×4−0.3×3=5.1m입니다.</p><p>세로는 5줄 사이에 겹치는 곳이 4곳이므로 2.5×5−0.3×4=11.3m입니다. 넓이는 5.1×11.3=<strong>57.63m²</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-4-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-4-original\" data-pool-index=\"0\"><p>소금물 1kg에는 46g의 소금이 녹아 있다. 이 소금물 0.05kg에는 몇 g의 소금이 녹아 있는가?</p></div>",
          "answer": "2.3g",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-4-original\"><p>0.05kg은 1kg의 0.05배이므로 녹아 있는 소금도 46g의 0.05배입니다.</p><p>46×0.05=<strong>2.3g</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-4-original\" data-pool-index=\"1\"><p>소금물 1kg에는 34g의 소금이 녹아 있다. 이 소금물 0.08kg에는 몇 g의 소금이 녹아 있는가?</p></div>",
          "answer": "2.72g",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-4-original\"><p>0.08kg은 1kg의 0.08배이므로 녹아 있는 소금도 34g의 0.08배입니다.</p><p>34×0.08=<strong>2.72g</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-4-original\" data-pool-index=\"2\"><p>소금물 1kg에는 72g의 소금이 녹아 있다. 이 소금물 0.025kg에는 몇 g의 소금이 녹아 있는가?</p></div>",
          "answer": "1.8g",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-4-original\"><p>0.025kg은 1kg의 0.025배이므로 녹아 있는 소금도 72g의 0.025배입니다.</p><p>72×0.025=<strong>1.8g</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-4-original\" data-pool-index=\"0\"><p>소금물 1kg에는 385g의 소금이 녹아 있다. 이 소금물 0.0064kg에는 몇 g의 소금이 녹아 있는가?</p></div>",
          "answer": "2.464g",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-4-original\"><p>0.0064kg은 1kg의 0.0064배이므로 녹아 있는 소금도 385g의 0.0064배입니다.</p><p>385×0.0064=<strong>2.464g</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-4-original\" data-pool-index=\"1\"><p>소금물 1kg에는 428g의 소금이 녹아 있다. 이 소금물 0.0075kg에는 몇 g의 소금이 녹아 있는가?</p></div>",
          "answer": "3.21g",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-4-original\"><p>0.0075kg은 1kg의 0.0075배이므로 녹아 있는 소금도 428g의 0.0075배입니다.</p><p>428×0.0075=<strong>3.21g</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-4-original\" data-pool-index=\"2\"><p>소금물 1kg에는 267g의 소금이 녹아 있다. 이 소금물 0.0125kg에는 몇 g의 소금이 녹아 있는가?</p></div>",
          "answer": "3.3375g",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-4-original\"><p>0.0125kg은 1kg의 0.0125배이므로 녹아 있는 소금도 267g의 0.0125배입니다.</p><p>267×0.0125=<strong>3.3375g</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-40-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-40-original\" data-pool-index=\"0\"><p>가 도시에서 나 도시까지는 한 시간에 50km씩 달리는 자동차를 타고 1시간 30분 동안 갔고, 나 도시에서 다 도시까지는 한 시간에 60km씩 달리는 자동차를 타고 2시간 30분 동안 갔다. 가 도시에서 나 도시를 거쳐 다 도시까지 가는 거리는 몇 km인가?</p></div>",
          "answer": "225km",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-40-original\"><p>1시간 30분은 1.5시간, 2시간 30분은 2.5시간입니다. 가에서 나까지는 50×1.5=75km, 나에서 다까지는 60×2.5=150km입니다.</p><p>두 거리를 합하면 75+150=<strong>225km</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-40-original\" data-pool-index=\"1\"><p>가 도시에서 나 도시까지는 한 시간에 42.5km씩 달리는 자동차를 타고 2시간 12분 동안 갔고, 나 도시에서 다 도시까지는 한 시간에 70km씩 달리는 자동차를 타고 1시간 48분 동안 갔다. 가 도시에서 나 도시를 거쳐 다 도시까지 가는 거리는 몇 km인가?</p></div>",
          "answer": "219.5km",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-40-original\"><p>2시간 12분은 2.2시간, 1시간 48분은 1.8시간입니다. 가에서 나까지는 42.5×2.2=93.5km, 나에서 다까지는 70×1.8=126km입니다.</p><p>두 거리를 합하면 93.5+126=<strong>219.5km</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-40-original\" data-pool-index=\"2\"><p>가 도시에서 나 도시까지는 한 시간에 64.5km씩 달리는 자동차를 타고 1시간 18분 동안 갔고, 나 도시에서 다 도시까지는 한 시간에 48km씩 달리는 자동차를 타고 2시간 24분 동안 갔다. 가 도시에서 나 도시를 거쳐 다 도시까지 가는 거리는 몇 km인가?</p></div>",
          "answer": "199.05km",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-40-original\"><p>1시간 18분은 1.3시간, 2시간 24분은 2.4시간입니다. 가에서 나까지는 64.5×1.3=83.85km, 나에서 다까지는 48×2.4=115.2km입니다.</p><p>두 거리를 합하면 83.85+115.2=<strong>199.05km</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-40-original\" data-pool-index=\"0\"><p>가 도시에서 나 도시까지는 한 시간에 68.5km씩 달리는 자동차를 타고 3시간 42분 동안 갔고, 나 도시에서 다 도시까지는 한 시간에 84.5km씩 달리는 자동차를 타고 4시간 18분 동안 갔다. 가 도시에서 나 도시를 거쳐 다 도시까지 가는 거리는 몇 km인가?</p></div>",
          "answer": "616.8km",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-40-original\"><p>3시간 42분은 3.7시간, 4시간 18분은 4.3시간입니다. 가에서 나까지는 68.5×3.7=253.45km, 나에서 다까지는 84.5×4.3=363.35km입니다.</p><p>두 거리를 합하면 253.45+363.35=<strong>616.8km</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-40-original\" data-pool-index=\"1\"><p>가 도시에서 나 도시까지는 한 시간에 59.5km씩 달리는 자동차를 타고 5시간 24분 동안 갔고, 나 도시에서 다 도시까지는 한 시간에 92.5km씩 달리는 자동차를 타고 2시간 54분 동안 갔다. 가 도시에서 나 도시를 거쳐 다 도시까지 가는 거리는 몇 km인가?</p></div>",
          "answer": "589.55km",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-40-original\"><p>5시간 24분은 5.4시간, 2시간 54분은 2.9시간입니다. 가에서 나까지는 59.5×5.4=321.3km, 나에서 다까지는 92.5×2.9=268.25km입니다.</p><p>두 거리를 합하면 321.3+268.25=<strong>589.55km</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-40-original\" data-pool-index=\"2\"><p>가 도시에서 나 도시까지는 한 시간에 73.5km씩 달리는 자동차를 타고 4시간 36분 동안 갔고, 나 도시에서 다 도시까지는 한 시간에 88km씩 달리는 자동차를 타고 3시간 12분 동안 갔다. 가 도시에서 나 도시를 거쳐 다 도시까지 가는 거리는 몇 km인가?</p></div>",
          "answer": "619.7km",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-40-original\"><p>4시간 36분은 4.6시간, 3시간 12분은 3.2시간입니다. 가에서 나까지는 73.5×4.6=338.1km, 나에서 다까지는 88×3.2=281.6km입니다.</p><p>두 거리를 합하면 338.1+281.6=<strong>619.7km</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-41-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-41-original\" data-pool-index=\"0\"><p>지호는 A지점에서 B지점을 향하여 1시간에 4.5km의 빠르기로, 서윤은 B지점에서 A지점을 향하여 1시간에 3.5km의 빠르기로 걸었다. 두 사람이 동시에 출발하여 1시간 30분 만에 만났다면 A와 B 사이의 거리는 몇 km인가?</p></div>",
          "answer": "12km",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-41-original\"><p>서로 마주 걸으므로 1시간 동안 두 사람이 걸은 거리의 합은 4.5+3.5=8km입니다.</p><p>1시간 30분은 1.5시간이므로 A와 B 사이의 거리는 8×1.5=<strong>12km</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-41-original\" data-pool-index=\"1\"><p>하준은 A지점에서 B지점을 향하여 1시간에 3.6km의 빠르기로, 예린은 B지점에서 A지점을 향하여 1시간에 4.4km의 빠르기로 걸었다. 두 사람이 동시에 출발하여 2시간 30분 만에 만났다면 A와 B 사이의 거리는 몇 km인가?</p></div>",
          "answer": "20km",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-41-original\"><p>서로 마주 걸으므로 1시간 동안 두 사람이 걸은 거리의 합은 3.6+4.4=8km입니다.</p><p>2시간 30분은 2.5시간이므로 A와 B 사이의 거리는 8×2.5=<strong>20km</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-41-original\" data-pool-index=\"2\"><p>민서는 A지점에서 B지점을 향하여 1시간에 5.2km의 빠르기로, 도윤은 B지점에서 A지점을 향하여 1시간에 2.8km의 빠르기로 걸었다. 두 사람이 동시에 출발하여 1시간 45분 만에 만났다면 A와 B 사이의 거리는 몇 km인가?</p></div>",
          "answer": "14km",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-41-original\"><p>서로 마주 걸으므로 1시간 동안 두 사람이 걸은 거리의 합은 5.2+2.8=8km입니다.</p><p>1시간 45분은 1.75시간이므로 A와 B 사이의 거리는 8×1.75=<strong>14km</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-41-original\" data-pool-index=\"0\"><p>지호는 A지점에서 B지점을 향하여 1시간에 5.45km의 빠르기로, 서윤은 B지점에서 A지점을 향하여 1시간에 4.15km의 빠르기로 걸었다. 두 사람이 동시에 출발하여 2시간 42분 만에 만났다면 A와 B 사이의 거리는 몇 km인가?</p></div>",
          "answer": "25.92km",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-41-original\"><p>서로 마주 걸으므로 1시간 동안 두 사람이 걸은 거리의 합은 5.45+4.15=9.6km입니다.</p><p>2시간 42분은 2.7시간이므로 A와 B 사이의 거리는 9.6×2.7=<strong>25.92km</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-41-original\" data-pool-index=\"1\"><p>하준은 A지점에서 B지점을 향하여 1시간에 3.85km의 빠르기로, 예린은 B지점에서 A지점을 향하여 1시간에 4.65km의 빠르기로 걸었다. 두 사람이 동시에 출발하여 3시간 18분 만에 만났다면 A와 B 사이의 거리는 몇 km인가?</p></div>",
          "answer": "28.05km",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-41-original\"><p>서로 마주 걸으므로 1시간 동안 두 사람이 걸은 거리의 합은 3.85+4.65=8.5km입니다.</p><p>3시간 18분은 3.3시간이므로 A와 B 사이의 거리는 8.5×3.3=<strong>28.05km</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-41-original\" data-pool-index=\"2\"><p>민서는 A지점에서 B지점을 향하여 1시간에 6.25km의 빠르기로, 도윤은 B지점에서 A지점을 향하여 1시간에 3.95km의 빠르기로 걸었다. 두 사람이 동시에 출발하여 2시간 54분 만에 만났다면 A와 B 사이의 거리는 몇 km인가?</p></div>",
          "answer": "29.58km",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-41-original\"><p>서로 마주 걸으므로 1시간 동안 두 사람이 걸은 거리의 합은 6.25+3.95=10.2km입니다.</p><p>2시간 54분은 2.9시간이므로 A와 B 사이의 거리는 10.2×2.9=<strong>29.58km</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-42-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-42-original\" data-pool-index=\"0\"><p>㉮ 수도꼭지는 10분에 30L의 물이, ㉯ 수도꼭지는 10초에 0.5L의 물이 나온다. 두 수도꼭지를 동시에 틀어서 3분 30초 동안 받은 물은 모두 몇 L인가?</p></div>",
          "answer": "21L",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-42-original\"><p>㉮는 1분에 30÷10=3L가 나오므로 3.5분 동안 3×3.5=10.5L가 나옵니다.</p><p>3분 30초는 210초이므로 ㉯는 10초의 21배 동안 0.5×21=10.5L가 나옵니다. 합하면 10.5+10.5=<strong>21L</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-42-original\" data-pool-index=\"1\"><p>㉮ 수도꼭지는 10분에 24L의 물이, ㉯ 수도꼭지는 10초에 0.8L의 물이 나온다. 두 수도꼭지를 동시에 틀어서 2분 30초 동안 받은 물은 모두 몇 L인가?</p></div>",
          "answer": "18L",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-42-original\"><p>㉮는 1분에 24÷10=2.4L가 나오므로 2.5분 동안 2.4×2.5=6L가 나옵니다.</p><p>2분 30초는 150초이므로 ㉯는 10초의 15배 동안 0.8×15=12L가 나옵니다. 합하면 6+12=<strong>18L</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-42-original\" data-pool-index=\"2\"><p>㉮ 수도꼭지는 10분에 45L의 물이, ㉯ 수도꼭지는 10초에 1.2L의 물이 나온다. 두 수도꼭지를 동시에 틀어서 4분 30초 동안 받은 물은 모두 몇 L인가?</p></div>",
          "answer": "52.65L",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-42-original\"><p>㉮는 1분에 45÷10=4.5L가 나오므로 4.5분 동안 4.5×4.5=20.25L가 나옵니다.</p><p>4분 30초는 270초이므로 ㉯는 10초의 27배 동안 1.2×27=32.4L가 나옵니다. 합하면 20.25+32.4=<strong>52.65L</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-42-original\" data-pool-index=\"0\"><p>㉮ 수도꼭지는 10분에 54L의 물이, ㉯ 수도꼭지는 10초에 1.65L의 물이 나온다. 두 수도꼭지를 동시에 틀어서 5분 42초 동안 받은 물은 모두 몇 L인가?</p></div>",
          "answer": "87.21L",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-42-original\"><p>㉮는 1분에 54÷10=5.4L가 나오므로 5.7분 동안 5.4×5.7=30.78L가 나옵니다.</p><p>5분 42초는 342초이므로 ㉯는 10초의 34.2배 동안 1.65×34.2=56.43L가 나옵니다. 합하면 30.78+56.43=<strong>87.21L</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-42-original\" data-pool-index=\"1\"><p>㉮ 수도꼭지는 10분에 36L의 물이, ㉯ 수도꼭지는 10초에 2.25L의 물이 나온다. 두 수도꼭지를 동시에 틀어서 3분 18초 동안 받은 물은 모두 몇 L인가?</p></div>",
          "answer": "56.43L",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-42-original\"><p>㉮는 1분에 36÷10=3.6L가 나오므로 3.3분 동안 3.6×3.3=11.88L가 나옵니다.</p><p>3분 18초는 198초이므로 ㉯는 10초의 19.8배 동안 2.25×19.8=44.55L가 나옵니다. 합하면 11.88+44.55=<strong>56.43L</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-42-original\" data-pool-index=\"2\"><p>㉮ 수도꼭지는 10분에 72L의 물이, ㉯ 수도꼭지는 10초에 0.95L의 물이 나온다. 두 수도꼭지를 동시에 틀어서 6분 54초 동안 받은 물은 모두 몇 L인가?</p></div>",
          "answer": "89.01L",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-42-original\"><p>㉮는 1분에 72÷10=7.2L가 나오므로 6.9분 동안 7.2×6.9=49.68L가 나옵니다.</p><p>6분 54초는 414초이므로 ㉯는 10초의 41.4배 동안 0.95×41.4=39.33L가 나옵니다. 합하면 49.68+39.33=<strong>89.01L</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-43-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-43-original\" data-pool-index=\"0\"><p>10분에 12km를 달리는 기차가 어떤 터널을 완전히 통과하는 데 2분 30초가 걸린다고 한다. 이 기차의 길이가 200m라면 터널의 길이는 몇 km인가?</p></div>",
          "answer": "2.8km",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-43-original\"><p>기차가 1분에 가는 거리는 12÷10=1.2km이고, 2분 30초는 2.5분이므로 앞부분이 이동한 거리는 1.2×2.5=3km입니다.</p><p>이 거리는 터널 길이와 기차 길이의 합입니다. 200m=0.2km이므로 터널의 길이는 3−0.2=<strong>2.8km</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-43-original\" data-pool-index=\"1\"><p>10분에 16km를 달리는 기차가 어떤 터널을 완전히 통과하는 데 1분 30초가 걸린다고 한다. 이 기차의 길이가 150m라면 터널의 길이는 몇 km인가?</p></div>",
          "answer": "2.25km",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-43-original\"><p>기차가 1분에 가는 거리는 16÷10=1.6km이고, 1분 30초는 1.5분이므로 앞부분이 이동한 거리는 1.6×1.5=2.4km입니다.</p><p>이 거리는 터널 길이와 기차 길이의 합입니다. 150m=0.15km이므로 터널의 길이는 2.4−0.15=<strong>2.25km</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-43-original\" data-pool-index=\"2\"><p>10분에 18km를 달리는 기차가 어떤 터널을 완전히 통과하는 데 2분 12초가 걸린다고 한다. 이 기차의 길이가 250m라면 터널의 길이는 몇 km인가?</p></div>",
          "answer": "3.71km",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-43-original\"><p>기차가 1분에 가는 거리는 18÷10=1.8km이고, 2분 12초는 2.2분이므로 앞부분이 이동한 거리는 1.8×2.2=3.96km입니다.</p><p>이 거리는 터널 길이와 기차 길이의 합입니다. 250m=0.25km이므로 터널의 길이는 3.96−0.25=<strong>3.71km</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-43-original\" data-pool-index=\"0\"><p>10분에 21.6km를 달리는 기차가 어떤 터널을 완전히 통과하는 데 3분 42초가 걸린다고 한다. 이 기차의 길이가 180m라면 터널의 길이는 몇 km인가?</p></div>",
          "answer": "7.812km",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-43-original\"><p>기차가 1분에 가는 거리는 21.6÷10=2.16km이고, 3분 42초는 3.7분이므로 앞부분이 이동한 거리는 2.16×3.7=7.992km입니다.</p><p>이 거리는 터널 길이와 기차 길이의 합입니다. 180m=0.18km이므로 터널의 길이는 7.992−0.18=<strong>7.812km</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-43-original\" data-pool-index=\"1\"><p>10분에 17.5km를 달리는 기차가 어떤 터널을 완전히 통과하는 데 2분 54초가 걸린다고 한다. 이 기차의 길이가 225m라면 터널의 길이는 몇 km인가?</p></div>",
          "answer": "4.85km",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-43-original\"><p>기차가 1분에 가는 거리는 17.5÷10=1.75km이고, 2분 54초는 2.9분이므로 앞부분이 이동한 거리는 1.75×2.9=5.075km입니다.</p><p>이 거리는 터널 길이와 기차 길이의 합입니다. 225m=0.225km이므로 터널의 길이는 5.075−0.225=<strong>4.85km</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-43-original\" data-pool-index=\"2\"><p>10분에 26.4km를 달리는 기차가 어떤 터널을 완전히 통과하는 데 4분 18초가 걸린다고 한다. 이 기차의 길이가 320m라면 터널의 길이는 몇 km인가?</p></div>",
          "answer": "11.032km",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-43-original\"><p>기차가 1분에 가는 거리는 26.4÷10=2.64km이고, 4분 18초는 4.3분이므로 앞부분이 이동한 거리는 2.64×4.3=11.352km입니다.</p><p>이 거리는 터널 길이와 기차 길이의 합입니다. 320m=0.32km이므로 터널의 길이는 11.352−0.32=<strong>11.032km</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-44-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-44-original\" data-pool-index=\"0\"><p>한 시간 동안 60km를 달리는 자동차가 있다. 이 자동차로 1km를 달리는 데 0.15L의 휘발유가 필요하다고 한다. 이 자동차가 2시간 30분 동안 달리는 데 필요한 휘발유의 양은 몇 L인가?</p></div>",
          "answer": "22.5L",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-44-original\"><p>2시간 30분은 2.5시간이므로 자동차가 달린 거리는 60×2.5=150km입니다.</p><p>1km에 0.15L가 필요하므로 휘발유의 양은 150×0.15=<strong>22.5L</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-44-original\" data-pool-index=\"1\"><p>한 시간 동안 72.5km를 달리는 자동차가 있다. 이 자동차로 1km를 달리는 데 0.2L의 휘발유가 필요하다고 한다. 이 자동차가 1시간 36분 동안 달리는 데 필요한 휘발유의 양은 몇 L인가?</p></div>",
          "answer": "23.2L",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-44-original\"><p>1시간 36분은 1.6시간이므로 자동차가 달린 거리는 72.5×1.6=116km입니다.</p><p>1km에 0.2L가 필요하므로 휘발유의 양은 116×0.2=<strong>23.2L</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-44-original\" data-pool-index=\"2\"><p>한 시간 동안 84km를 달리는 자동차가 있다. 이 자동차로 1km를 달리는 데 0.25L의 휘발유가 필요하다고 한다. 이 자동차가 2시간 15분 동안 달리는 데 필요한 휘발유의 양은 몇 L인가?</p></div>",
          "answer": "47.25L",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-44-original\"><p>2시간 15분은 2.25시간이므로 자동차가 달린 거리는 84×2.25=189km입니다.</p><p>1km에 0.25L가 필요하므로 휘발유의 양은 189×0.25=<strong>47.25L</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-44-original\" data-pool-index=\"0\"><p>한 시간 동안 87.5km를 달리는 자동차가 있다. 이 자동차로 1km를 달리는 데 0.16L의 휘발유가 필요하다고 한다. 이 자동차가 3시간 42분 동안 달리는 데 필요한 휘발유의 양은 몇 L인가?</p></div>",
          "answer": "51.8L",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-44-original\"><p>3시간 42분은 3.7시간이므로 자동차가 달린 거리는 87.5×3.7=323.75km입니다.</p><p>1km에 0.16L가 필요하므로 휘발유의 양은 323.75×0.16=<strong>51.8L</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-44-original\" data-pool-index=\"1\"><p>한 시간 동안 96.4km를 달리는 자동차가 있다. 이 자동차로 1km를 달리는 데 0.125L의 휘발유가 필요하다고 한다. 이 자동차가 2시간 54분 동안 달리는 데 필요한 휘발유의 양은 몇 L인가?</p></div>",
          "answer": "34.945L",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-44-original\"><p>2시간 54분은 2.9시간이므로 자동차가 달린 거리는 96.4×2.9=279.56km입니다.</p><p>1km에 0.125L가 필요하므로 휘발유의 양은 279.56×0.125=<strong>34.945L</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-44-original\" data-pool-index=\"2\"><p>한 시간 동안 78.5km를 달리는 자동차가 있다. 이 자동차로 1km를 달리는 데 0.24L의 휘발유가 필요하다고 한다. 이 자동차가 4시간 18분 동안 달리는 데 필요한 휘발유의 양은 몇 L인가?</p></div>",
          "answer": "81.012L",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-44-original\"><p>4시간 18분은 4.3시간이므로 자동차가 달린 거리는 78.5×4.3=337.55km입니다.</p><p>1km에 0.24L가 필요하므로 휘발유의 양은 337.55×0.24=<strong>81.012L</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-45-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-45-original\" data-pool-index=\"0\"><p>다음을 계산하였을 때 소수 38번째 자리의 수는 무엇인가?</p><p>0.7×0.7×0.7×⋯×0.7 (0.7을 38개 곱함)</p></div>",
          "answer": "9",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-45-original\"><p>0.7을 38개 곱하면 7을 38개 곱한 수에 소수점을 오른쪽에서 38자리 옮긴 것과 같습니다. 따라서 소수 38번째 자리는 7을 38개 곱한 수의 일의 자리입니다.</p><p>7의 거듭제곱의 일의 자리는 7, 9, 3, 1이 반복됩니다. 38을 4로 나눈 나머지가 2이므로 구하는 숫자는 <strong>9</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-45-original\" data-pool-index=\"1\"><p>다음을 계산하였을 때 소수 45번째 자리의 수는 무엇인가?</p><p>0.3×0.3×0.3×⋯×0.3 (0.3을 45개 곱함)</p></div>",
          "answer": "3",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-45-original\"><p>0.3을 45개 곱하면 3을 45개 곱한 수에 소수점을 오른쪽에서 45자리 옮긴 것과 같습니다. 따라서 소수 45번째 자리는 3을 45개 곱한 수의 일의 자리입니다.</p><p>3의 거듭제곱의 일의 자리는 3, 9, 7, 1이 반복됩니다. 45을 4로 나눈 나머지가 1이므로 구하는 숫자는 <strong>3</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-45-original\" data-pool-index=\"2\"><p>다음을 계산하였을 때 소수 23번째 자리의 수는 무엇인가?</p><p>0.8×0.8×0.8×⋯×0.8 (0.8을 23개 곱함)</p></div>",
          "answer": "2",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-45-original\"><p>0.8을 23개 곱하면 8을 23개 곱한 수에 소수점을 오른쪽에서 23자리 옮긴 것과 같습니다. 따라서 소수 23번째 자리는 8을 23개 곱한 수의 일의 자리입니다.</p><p>8의 거듭제곱의 일의 자리는 8, 4, 2, 6이 반복됩니다. 23을 4로 나눈 나머지가 3이므로 구하는 숫자는 <strong>2</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-45-original\" data-pool-index=\"0\"><p>다음을 계산하였을 때 소수 1253번째 자리의 수는 무엇인가?</p><p>0.3×0.3×0.3×⋯×0.3 (0.3을 1253개 곱함)</p></div>",
          "answer": "3",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-45-original\"><p>0.3을 1253개 곱하면 3을 1253개 곱한 수에 소수점을 오른쪽에서 1253자리 옮긴 것과 같습니다. 따라서 소수 1253번째 자리는 3을 1253개 곱한 수의 일의 자리입니다.</p><p>3의 거듭제곱의 일의 자리는 3, 9, 7, 1이 반복됩니다. 1253을 4로 나눈 나머지가 1이므로 구하는 숫자는 <strong>3</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-45-original\" data-pool-index=\"1\"><p>다음을 계산하였을 때 소수 1118번째 자리의 수는 무엇인가?</p><p>0.7×0.7×0.7×⋯×0.7 (0.7을 1118개 곱함)</p></div>",
          "answer": "9",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-45-original\"><p>0.7을 1118개 곱하면 7을 1118개 곱한 수에 소수점을 오른쪽에서 1118자리 옮긴 것과 같습니다. 따라서 소수 1118번째 자리는 7을 1118개 곱한 수의 일의 자리입니다.</p><p>7의 거듭제곱의 일의 자리는 7, 9, 3, 1이 반복됩니다. 1118을 4로 나눈 나머지가 2이므로 구하는 숫자는 <strong>9</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-45-original\" data-pool-index=\"2\"><p>다음을 계산하였을 때 소수 2031번째 자리의 수는 무엇인가?</p><p>0.2×0.2×0.2×⋯×0.2 (0.2를 2031개 곱함)</p></div>",
          "answer": "8",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-45-original\"><p>0.2를 2031개 곱하면 2를 2031개 곱한 수에 소수점을 오른쪽에서 2031자리 옮긴 것과 같습니다. 따라서 소수 2031번째 자리는 2를 2031개 곱한 수의 일의 자리입니다.</p><p>2의 거듭제곱의 일의 자리는 2, 4, 8, 6이 반복됩니다. 2031을 4로 나눈 나머지가 3이므로 구하는 숫자는 <strong>8</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-46-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-46-original\" data-pool-index=\"0\"><p>두 소수 ㉮와 ㉯를 반올림하여 소수 첫째 자리까지 나타내었더니 각각 4.3, 2.8이 되었다. 두 소수 ㉮×㉯의 범위를 이상과 미만으로 나타내어라.</p></div>",
          "answer": "11.6875 이상 12.3975 미만",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-46-original\"><p>반올림 전 범위는 4.25 이상 4.35 미만, 2.75 이상 2.85 미만입니다.</p><p>두 수가 모두 양수이므로 곱의 범위는 4.25×2.75 이상 4.35×2.85 미만입니다. 따라서 <strong>11.6875 이상 12.3975 미만</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-46-original\" data-pool-index=\"1\"><p>두 소수 ㉮와 ㉯를 반올림하여 소수 첫째 자리까지 나타내었더니 각각 6.7, 3.4가 되었다. 두 소수 ㉮×㉯의 범위를 이상과 미만으로 나타내어라.</p></div>",
          "answer": "22.2775 이상 23.2875 미만",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-46-original\"><p>반올림 전 범위는 6.65 이상 6.75 미만, 3.35 이상 3.45 미만입니다.</p><p>두 수가 모두 양수이므로 곱의 범위는 6.65×3.35 이상 6.75×3.45 미만입니다. 따라서 <strong>22.2775 이상 23.2875 미만</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-46-original\" data-pool-index=\"2\"><p>두 소수 ㉮와 ㉯를 반올림하여 소수 첫째 자리까지 나타내었더니 각각 5.2, 4.6이 되었다. 두 소수 ㉮×㉯의 범위를 이상과 미만으로 나타내어라.</p></div>",
          "answer": "23.4325 이상 24.4125 미만",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-46-original\"><p>반올림 전 범위는 5.15 이상 5.25 미만, 4.55 이상 4.65 미만입니다.</p><p>두 수가 모두 양수이므로 곱의 범위는 5.15×4.55 이상 5.25×4.65 미만입니다. 따라서 <strong>23.4325 이상 24.4125 미만</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-46-original\" data-pool-index=\"0\"><p>두 소수 ㉮와 ㉯를 반올림하여 소수 첫째 자리까지 나타내었더니 각각 48.6, 27.3이 되었다. 두 소수 ㉮×㉯의 범위를 이상과 미만으로 나타내어라.</p></div>",
          "answer": "1322.9875 이상 1330.5775 미만",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-46-original\"><p>반올림 전 범위는 48.55 이상 48.65 미만, 27.25 이상 27.35 미만입니다.</p><p>두 수가 모두 양수이므로 곱의 범위는 48.55×27.25 이상 48.65×27.35 미만입니다. 따라서 <strong>1322.9875 이상 1330.5775 미만</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-46-original\" data-pool-index=\"1\"><p>두 소수 ㉮와 ㉯를 반올림하여 소수 첫째 자리까지 나타내었더니 각각 63.4, 18.7이 되었다. 두 소수 ㉮×㉯의 범위를 이상과 미만으로 나타내어라.</p></div>",
          "answer": "1181.4775 이상 1189.6875 미만",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-46-original\"><p>반올림 전 범위는 63.35 이상 63.45 미만, 18.65 이상 18.75 미만입니다.</p><p>두 수가 모두 양수이므로 곱의 범위는 63.35×18.65 이상 63.45×18.75 미만입니다. 따라서 <strong>1181.4775 이상 1189.6875 미만</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-46-original\" data-pool-index=\"2\"><p>두 소수 ㉮와 ㉯를 반올림하여 소수 첫째 자리까지 나타내었더니 각각 72.9, 36.5가 되었다. 두 소수 ㉮×㉯의 범위를 이상과 미만으로 나타내어라.</p></div>",
          "answer": "2655.3825 이상 2666.3225 미만",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-46-original\"><p>반올림 전 범위는 72.85 이상 72.95 미만, 36.45 이상 36.55 미만입니다.</p><p>두 수가 모두 양수이므로 곱의 범위는 72.85×36.45 이상 72.95×36.55 미만입니다. 따라서 <strong>2655.3825 이상 2666.3225 미만</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-47-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-47-original\" data-pool-index=\"0\"><p>다음 □ 안에 숫자 1, 2, 3, 4, 6을 하나씩 넣어 곱셈식을 만들려고 한다. 이 식의 계산 결과가 가장 클 때와 가장 작을 때의 값의 차이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.3em auto\" viewBox=\"0 0 300 58\" role=\"img\" aria-label=\"0 점 뒤 세 칸과 0 점 뒤 두 칸을 곱하는 식\"><g fill=\"white\" stroke=\"#191511\" stroke-width=\"1.4\"><rect x=\"32\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"68\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"104\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"200\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"236\" y=\"8\" width=\"32\" height=\"32\"/></g><g fill=\"#191511\" font-size=\"25\"><text x=\"4\" y=\"34\">0.</text><text x=\"145\" y=\"34\">×</text><text x=\"172\" y=\"34\">0.</text></g></svg></div>",
          "answer": "0.23524",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-47-original\"><p>숫자 다섯 개를 각 칸에 한 번씩 넣는 120가지 배치를 비교하면 최댓값은 0.431×0.62=0.26722, 최솟값은 0.246×0.13=0.03198입니다.</p><p>차이는 0.26722−0.03198=<strong>0.23524</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-47-original\" data-pool-index=\"1\"><p>다음 □ 안에 숫자 2, 3, 4, 7, 9를 하나씩 넣어 곱셈식을 만들려고 한다. 이 식의 계산 결과가 가장 클 때와 가장 작을 때의 값의 차이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.3em auto\" viewBox=\"0 0 300 58\" role=\"img\" aria-label=\"0 점 뒤 세 칸과 0 점 뒤 두 칸을 곱하는 식\"><g fill=\"white\" stroke=\"#191511\" stroke-width=\"1.4\"><rect x=\"32\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"68\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"104\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"200\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"236\" y=\"8\" width=\"32\" height=\"32\"/></g><g fill=\"#191511\" font-size=\"25\"><text x=\"4\" y=\"34\">0.</text><text x=\"145\" y=\"34\">×</text><text x=\"172\" y=\"34\">0.</text></g></svg></div>",
          "answer": "0.5991",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-47-original\"><p>숫자 다섯 개를 각 칸에 한 번씩 넣는 120가지 배치를 비교하면 최댓값은 0.742×0.93=0.69006, 최솟값은 0.379×0.24=0.09096입니다.</p><p>차이는 0.69006−0.09096=<strong>0.5991</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-47-original\" data-pool-index=\"2\"><p>다음 □ 안에 숫자 1, 3, 5, 6, 8을 하나씩 넣어 곱셈식을 만들려고 한다. 이 식의 계산 결과가 가장 클 때와 가장 작을 때의 값의 차이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.3em auto\" viewBox=\"0 0 300 58\" role=\"img\" aria-label=\"0 점 뒤 세 칸과 0 점 뒤 두 칸을 곱하는 식\"><g fill=\"white\" stroke=\"#191511\" stroke-width=\"1.4\"><rect x=\"32\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"68\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"104\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"200\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"236\" y=\"8\" width=\"32\" height=\"32\"/></g><g fill=\"#191511\" font-size=\"25\"><text x=\"4\" y=\"34\">0.</text><text x=\"145\" y=\"34\">×</text><text x=\"172\" y=\"34\">0.</text></g></svg></div>",
          "answer": "0.48513",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-47-original\"><p>숫자 다섯 개를 각 칸에 한 번씩 넣는 120가지 배치를 비교하면 최댓값은 0.651×0.83=0.54033, 최솟값은 0.368×0.15=0.0552입니다.</p><p>차이는 0.54033−0.0552=<strong>0.48513</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-47-original\" data-pool-index=\"0\"><p>다음 □ 안에 숫자 3, 5, 6, 7, 9를 하나씩 넣어 곱셈식을 만들려고 한다. 이 식의 계산 결과가 가장 클 때와 가장 작을 때의 값의 차이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.3em auto\" viewBox=\"0 0 300 58\" role=\"img\" aria-label=\"0 점 뒤 세 칸과 0 점 뒤 두 칸을 곱하는 식\"><g fill=\"white\" stroke=\"#191511\" stroke-width=\"1.4\"><rect x=\"32\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"68\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"104\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"200\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"236\" y=\"8\" width=\"32\" height=\"32\"/></g><g fill=\"#191511\" font-size=\"25\"><text x=\"4\" y=\"34\">0.</text><text x=\"145\" y=\"34\">×</text><text x=\"172\" y=\"34\">0.</text></g></svg></div>",
          "answer": "0.51641",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-47-original\"><p>숫자 다섯 개를 각 칸에 한 번씩 넣는 120가지 배치를 비교하면 최댓값은 0.763×0.95=0.72485, 최솟값은 0.579×0.36=0.20844입니다.</p><p>차이는 0.72485−0.20844=<strong>0.51641</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-47-original\" data-pool-index=\"1\"><p>다음 □ 안에 숫자 2, 4, 6, 7, 8을 하나씩 넣어 곱셈식을 만들려고 한다. 이 식의 계산 결과가 가장 클 때와 가장 작을 때의 값의 차이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.3em auto\" viewBox=\"0 0 300 58\" role=\"img\" aria-label=\"0 점 뒤 세 칸과 0 점 뒤 두 칸을 곱하는 식\"><g fill=\"white\" stroke=\"#191511\" stroke-width=\"1.4\"><rect x=\"32\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"68\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"104\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"200\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"236\" y=\"8\" width=\"32\" height=\"32\"/></g><g fill=\"#191511\" font-size=\"25\"><text x=\"4\" y=\"34\">0.</text><text x=\"145\" y=\"34\">×</text><text x=\"172\" y=\"34\">0.</text></g></svg></div>",
          "answer": "0.5158",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-47-original\"><p>숫자 다섯 개를 각 칸에 한 번씩 넣는 120가지 배치를 비교하면 최댓값은 0.762×0.84=0.64008, 최솟값은 0.478×0.26=0.12428입니다.</p><p>차이는 0.64008−0.12428=<strong>0.5158</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-47-original\" data-pool-index=\"2\"><p>다음 □ 안에 숫자 1, 4, 6, 8, 9를 하나씩 넣어 곱셈식을 만들려고 한다. 이 식의 계산 결과가 가장 클 때와 가장 작을 때의 값의 차이를 구하여라.</p><svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.3em auto\" viewBox=\"0 0 300 58\" role=\"img\" aria-label=\"0 점 뒤 세 칸과 0 점 뒤 두 칸을 곱하는 식\"><g fill=\"white\" stroke=\"#191511\" stroke-width=\"1.4\"><rect x=\"32\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"68\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"104\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"200\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"236\" y=\"8\" width=\"32\" height=\"32\"/></g><g fill=\"#191511\" font-size=\"25\"><text x=\"4\" y=\"34\">0.</text><text x=\"145\" y=\"34\">×</text><text x=\"172\" y=\"34\">0.</text></g></svg></div>",
          "answer": "0.7311",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-47-original\"><p>숫자 다섯 개를 각 칸에 한 번씩 넣는 120가지 배치를 비교하면 최댓값은 0.861×0.94=0.80934, 최솟값은 0.489×0.16=0.07824입니다.</p><p>차이는 0.80934−0.07824=<strong>0.7311</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-48-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-48-original\" data-pool-index=\"0\"><p>다음 □ 안에 숫자 1, 2, 4, 5, 7, 8을 하나씩 넣어 소수 세 자리 수의 곱셈식을 만들려고 한다. 이 식의 계산 결과가 가장 클 때 □ 안에 알맞은 숫자를 써 넣어라.</p><svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.3em auto\" viewBox=\"0 0 330 58\" role=\"img\" aria-label=\"소수점 뒤 세 칸인 두 수를 곱하는 식\"><g fill=\"white\" stroke=\"#191511\" stroke-width=\"1.4\"><rect x=\"32\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"68\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"104\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"200\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"236\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"272\" y=\"8\" width=\"32\" height=\"32\"/></g><g fill=\"#191511\" font-size=\"25\"><text x=\"4\" y=\"34\">0.</text><text x=\"145\" y=\"34\">×</text><text x=\"172\" y=\"34\">0.</text></g></svg></div>",
          "answer": "0.752×0.841 또는 0.841×0.752",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-48-original\"><p>여섯 숫자를 여섯 칸에 한 번씩 넣는 모든 배치를 비교하면 두 수가 0.752와 0.841일 때 곱이 0.632432로 가장 큽니다.</p><p>따라서 <strong>0.752×0.841 또는 0.841×0.752</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-48-original\" data-pool-index=\"1\"><p>다음 □ 안에 숫자 2, 3, 4, 6, 7, 9를 하나씩 넣어 소수 세 자리 수의 곱셈식을 만들려고 한다. 이 식의 계산 결과가 가장 클 때 □ 안에 알맞은 숫자를 써 넣어라.</p><svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.3em auto\" viewBox=\"0 0 330 58\" role=\"img\" aria-label=\"소수점 뒤 세 칸인 두 수를 곱하는 식\"><g fill=\"white\" stroke=\"#191511\" stroke-width=\"1.4\"><rect x=\"32\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"68\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"104\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"200\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"236\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"272\" y=\"8\" width=\"32\" height=\"32\"/></g><g fill=\"#191511\" font-size=\"25\"><text x=\"4\" y=\"34\">0.</text><text x=\"145\" y=\"34\">×</text><text x=\"172\" y=\"34\">0.</text></g></svg></div>",
          "answer": "0.763×0.942 또는 0.942×0.763",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-48-original\"><p>여섯 숫자를 여섯 칸에 한 번씩 넣는 모든 배치를 비교하면 두 수가 0.763과 0.942일 때 곱이 0.718746로 가장 큽니다.</p><p>따라서 <strong>0.763×0.942 또는 0.942×0.763</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-48-original\" data-pool-index=\"2\"><p>다음 □ 안에 숫자 1, 2, 3, 5, 6, 8을 하나씩 넣어 소수 세 자리 수의 곱셈식을 만들려고 한다. 이 식의 계산 결과가 가장 클 때 □ 안에 알맞은 숫자를 써 넣어라.</p><svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.3em auto\" viewBox=\"0 0 330 58\" role=\"img\" aria-label=\"소수점 뒤 세 칸인 두 수를 곱하는 식\"><g fill=\"white\" stroke=\"#191511\" stroke-width=\"1.4\"><rect x=\"32\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"68\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"104\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"200\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"236\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"272\" y=\"8\" width=\"32\" height=\"32\"/></g><g fill=\"#191511\" font-size=\"25\"><text x=\"4\" y=\"34\">0.</text><text x=\"145\" y=\"34\">×</text><text x=\"172\" y=\"34\">0.</text></g></svg></div>",
          "answer": "0.652×0.831 또는 0.831×0.652",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-48-original\"><p>여섯 숫자를 여섯 칸에 한 번씩 넣는 모든 배치를 비교하면 두 수가 0.652와 0.831일 때 곱이 0.541812로 가장 큽니다.</p><p>따라서 <strong>0.652×0.831 또는 0.831×0.652</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-48-original\" data-pool-index=\"0\"><p>다음 □ 안에 숫자 0, 2, 3, 4, 6, 8을 하나씩 넣어 소수 세 자리 수의 곱셈식을 만들려고 한다. 이 식의 계산 결과가 가장 클 때 □ 안에 알맞은 숫자를 써 넣어라.</p><svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.3em auto\" viewBox=\"0 0 330 58\" role=\"img\" aria-label=\"소수점 뒤 세 칸인 두 수를 곱하는 식\"><g fill=\"white\" stroke=\"#191511\" stroke-width=\"1.4\"><rect x=\"32\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"68\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"104\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"200\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"236\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"272\" y=\"8\" width=\"32\" height=\"32\"/></g><g fill=\"#191511\" font-size=\"25\"><text x=\"4\" y=\"34\">0.</text><text x=\"145\" y=\"34\">×</text><text x=\"172\" y=\"34\">0.</text></g></svg></div>",
          "answer": "0.642×0.830 또는 0.830×0.642",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-48-original\"><p>여섯 숫자를 여섯 칸에 한 번씩 넣는 모든 배치를 비교하면 두 수가 0.642와 0.830일 때 곱이 0.53286로 가장 큽니다.</p><p>따라서 <strong>0.642×0.830 또는 0.830×0.642</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-48-original\" data-pool-index=\"1\"><p>다음 □ 안에 숫자 0, 1, 3, 5, 6, 9를 하나씩 넣어 소수 세 자리 수의 곱셈식을 만들려고 한다. 이 식의 계산 결과가 가장 클 때 □ 안에 알맞은 숫자를 써 넣어라.</p><svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.3em auto\" viewBox=\"0 0 330 58\" role=\"img\" aria-label=\"소수점 뒤 세 칸인 두 수를 곱하는 식\"><g fill=\"white\" stroke=\"#191511\" stroke-width=\"1.4\"><rect x=\"32\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"68\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"104\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"200\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"236\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"272\" y=\"8\" width=\"32\" height=\"32\"/></g><g fill=\"#191511\" font-size=\"25\"><text x=\"4\" y=\"34\">0.</text><text x=\"145\" y=\"34\">×</text><text x=\"172\" y=\"34\">0.</text></g></svg></div>",
          "answer": "0.651×0.930 또는 0.930×0.651",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-48-original\"><p>여섯 숫자를 여섯 칸에 한 번씩 넣는 모든 배치를 비교하면 두 수가 0.651과 0.930일 때 곱이 0.60543로 가장 큽니다.</p><p>따라서 <strong>0.651×0.930 또는 0.930×0.651</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-48-original\" data-pool-index=\"2\"><p>다음 □ 안에 숫자 0, 2, 4, 5, 7, 8을 하나씩 넣어 소수 세 자리 수의 곱셈식을 만들려고 한다. 이 식의 계산 결과가 가장 클 때 □ 안에 알맞은 숫자를 써 넣어라.</p><svg style=\"display:block;width:100%;max-width:300px;height:auto;margin:.3em auto\" viewBox=\"0 0 330 58\" role=\"img\" aria-label=\"소수점 뒤 세 칸인 두 수를 곱하는 식\"><g fill=\"white\" stroke=\"#191511\" stroke-width=\"1.4\"><rect x=\"32\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"68\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"104\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"200\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"236\" y=\"8\" width=\"32\" height=\"32\"/><rect x=\"272\" y=\"8\" width=\"32\" height=\"32\"/></g><g fill=\"#191511\" font-size=\"25\"><text x=\"4\" y=\"34\">0.</text><text x=\"145\" y=\"34\">×</text><text x=\"172\" y=\"34\">0.</text></g></svg></div>",
          "answer": "0.752×0.840 또는 0.840×0.752",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-48-original\"><p>여섯 숫자를 여섯 칸에 한 번씩 넣는 모든 배치를 비교하면 두 수가 0.752와 0.840일 때 곱이 0.63168로 가장 큽니다.</p><p>따라서 <strong>0.752×0.840 또는 0.840×0.752</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-49-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-49-original\" data-pool-index=\"0\"><p>1.6으로 나눈 몫을 반올림하여 일의 자리까지 나타내면 5가 되는 소수 한 자리 수는 모두 몇 개인가?</p></div>",
          "answer": "16개",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-49-original\"><p>반올림하기 전 몫은 4.5 이상 5.5 미만입니다. 1.6을 곱하면 원래 수는 7.2 이상 8.8 미만입니다.</p><p>소수 첫째 자리까지 나타낸 수는 7.2부터 8.7까지 0.1씩이므로 (8.7−7.2)÷0.1+1=<strong>16개</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-49-original\" data-pool-index=\"1\"><p>2.4로 나눈 몫을 반올림하여 일의 자리까지 나타내면 4가 되는 소수 한 자리 수는 모두 몇 개인가?</p></div>",
          "answer": "24개",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-49-original\"><p>반올림하기 전 몫은 3.5 이상 4.5 미만입니다. 2.4를 곱하면 원래 수는 8.4 이상 10.8 미만입니다.</p><p>소수 첫째 자리까지 나타낸 수는 8.4부터 10.7까지 0.1씩이므로 (10.7−8.4)÷0.1+1=<strong>24개</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-49-original\" data-pool-index=\"2\"><p>1.8로 나눈 몫을 반올림하여 일의 자리까지 나타내면 6이 되는 소수 한 자리 수는 모두 몇 개인가?</p></div>",
          "answer": "18개",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-49-original\"><p>반올림하기 전 몫은 5.5 이상 6.5 미만입니다. 1.8을 곱하면 원래 수는 9.9 이상 11.7 미만입니다.</p><p>소수 첫째 자리까지 나타낸 수는 9.9부터 11.6까지 0.1씩이므로 (11.6−9.9)÷0.1+1=<strong>18개</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-49-original\" data-pool-index=\"0\"><p>3.85로 나눈 몫을 반올림하여 일의 자리까지 나타내면 8이 되는 소수 한 자리 수는 모두 몇 개인가?</p></div>",
          "answer": "39개",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-49-original\"><p>반올림하기 전 몫은 7.5 이상 8.5 미만입니다. 3.85를 곱하면 원래 수는 28.875 이상 32.725 미만입니다.</p><p>소수 첫째 자리까지 나타낸 수는 28.9부터 32.7까지 0.1씩이므로 (32.7−28.9)÷0.1+1=<strong>39개</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-49-original\" data-pool-index=\"1\"><p>4.65로 나눈 몫을 반올림하여 일의 자리까지 나타내면 12가 되는 소수 한 자리 수는 모두 몇 개인가?</p></div>",
          "answer": "47개",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-49-original\"><p>반올림하기 전 몫은 11.5 이상 12.5 미만입니다. 4.65를 곱하면 원래 수는 53.475 이상 58.125 미만입니다.</p><p>소수 첫째 자리까지 나타낸 수는 53.5부터 58.1까지 0.1씩이므로 (58.1−53.5)÷0.1+1=<strong>47개</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-49-original\" data-pool-index=\"2\"><p>2.35로 나눈 몫을 반올림하여 일의 자리까지 나타내면 15가 되는 소수 한 자리 수는 모두 몇 개인가?</p></div>",
          "answer": "24개",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-49-original\"><p>반올림하기 전 몫은 14.5 이상 15.5 미만입니다. 2.35를 곱하면 원래 수는 34.075 이상 36.425 미만입니다.</p><p>소수 첫째 자리까지 나타낸 수는 34.1부터 36.4까지 0.1씩이므로 (36.4−34.1)÷0.1+1=<strong>24개</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-5-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-5-original\" data-pool-index=\"0\"><p>민준네 공장에서 의자 1개를 만드는 데 합판이 24.5cm² 필요하다. 같은 의자 12개를 만들기 위해서는 최소한 몇 cm²의 합판이 필요하겠는가?</p></div>",
          "answer": "294cm²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-5-original\"><p>의자 한 개에 필요한 합판의 넓이를 12배 합니다.</p><p>24.5×12=24.5×10+24.5×2=245+49=<strong>294cm²</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-5-original\" data-pool-index=\"1\"><p>나래네 공장에서 상자 1개를 만드는 데 합판이 36.5cm² 필요하다. 같은 상자 15개를 만들기 위해서는 최소한 몇 cm²의 합판이 필요하겠는가?</p></div>",
          "answer": "547.5cm²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-5-original\"><p>상자 한 개에 필요한 합판의 넓이를 15배 합니다.</p><p>36.5×15=36.5×10+36.5×5=365+182.5=<strong>547.5cm²</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-5-original\" data-pool-index=\"2\"><p>지우네 공장에서 책꽂이 1개를 만드는 데 합판이 42.5cm² 필요하다. 같은 책꽂이 14개를 만들기 위해서는 최소한 몇 cm²의 합판이 필요하겠는가?</p></div>",
          "answer": "595cm²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-5-original\"><p>책꽂이 한 개에 필요한 합판의 넓이를 14배 합니다.</p><p>42.5×14=42.5×10+42.5×4=425+170=<strong>595cm²</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-5-original\" data-pool-index=\"0\"><p>도윤네 공장에서 책상 1개를 만드는 데 합판이 127.75cm² 필요하다. 같은 책상 48개를 만들기 위해서는 최소한 몇 cm²의 합판이 필요하겠는가?</p></div>",
          "answer": "6132cm²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-5-original\"><p>책상 한 개에 필요한 합판의 넓이를 48배 합니다.</p><p>127.75×48=127.75×40+127.75×8=5110+1022=<strong>6132cm²</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-5-original\" data-pool-index=\"1\"><p>서연네 공장에서 의자 1개를 만드는 데 합판이 86.25cm² 필요하다. 같은 의자 64개를 만들기 위해서는 최소한 몇 cm²의 합판이 필요하겠는가?</p></div>",
          "answer": "5520cm²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-5-original\"><p>의자 한 개에 필요한 합판의 넓이를 64배 합니다.</p><p>86.25×64=86.25×60+86.25×4=5175+345=<strong>5520cm²</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-5-original\" data-pool-index=\"2\"><p>하은네 공장에서 옷장 1개를 만드는 데 합판이 193.6cm² 필요하다. 같은 옷장 57개를 만들기 위해서는 최소한 몇 cm²의 합판이 필요하겠는가?</p></div>",
          "answer": "11035.2cm²",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-5-original\"><p>옷장 한 개에 필요한 합판의 넓이를 57배 합니다.</p><p>193.6×57=193.6×50+193.6×7=9680+1355.2=<strong>11035.2cm²</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-50-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-50-original\" data-pool-index=\"0\"><p>다음을 계산하였을 때 소수 둘째 자리 수는 무엇일까?</p><p>1.1×1.2+1.3×1.4+1.5×1.6+⋯+3.3×3.4</p></div>",
          "answer": "4",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-50-original\"><p>첫 인수는 1.1부터 3.3까지 0.2씩 커지므로 곱은 (3.3−1.1)÷0.2+1=12개입니다.</p><p>각 소수에 10을 곱해 11×12, 13×14, …, 33×34로 생각하면 각 곱은 원래의 100배입니다. 따라서 이 자연수 곱들의 합의 일의 자리가 원래 합의 소수 둘째 자리입니다.</p><p>각 곱의 일의 자리는 차례로 11×12의 2, 13×14의 2, 15×16의 0, 17×18의 6, 19×20의 0이고, 이 다섯 수가 반복됩니다.</p><p>12=5×2+2이므로 일의 자리의 합은 (2+2+0+6+0)×2+2+2=24입니다. 따라서 구하는 소수 둘째 자리 수는 <strong>4</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-50-original\" data-pool-index=\"1\"><p>다음을 계산하였을 때 소수 둘째 자리 수는 무엇일까?</p><p>1.3×1.4+1.5×1.6+1.7×1.8+⋯+3.7×3.8</p></div>",
          "answer": "8",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-50-original\"><p>첫 인수는 1.3부터 3.7까지 0.2씩 커지므로 곱은 (3.7−1.3)÷0.2+1=13개입니다.</p><p>각 소수에 10을 곱해 13×14, 15×16, …, 37×38로 생각하면 각 곱은 원래의 100배입니다. 따라서 이 자연수 곱들의 합의 일의 자리가 원래 합의 소수 둘째 자리입니다.</p><p>각 곱의 일의 자리는 차례로 13×14의 2, 15×16의 0, 17×18의 6, 19×20의 0, 21×22의 2이고, 이 다섯 수가 반복됩니다.</p><p>13=5×2+3이므로 일의 자리의 합은 (2+0+6+0+2)×2+2+0+6=28입니다. 따라서 구하는 소수 둘째 자리 수는 <strong>8</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-50-original\" data-pool-index=\"2\"><p>다음을 계산하였을 때 소수 둘째 자리 수는 무엇일까?</p><p>2.1×2.2+2.3×2.4+2.5×2.6+⋯+4.1×4.2</p></div>",
          "answer": "2",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-50-original\"><p>첫 인수는 2.1부터 4.1까지 0.2씩 커지므로 곱은 (4.1−2.1)÷0.2+1=11개입니다.</p><p>각 소수에 10을 곱해 21×22, 23×24, …, 41×42로 생각하면 각 곱은 원래의 100배입니다. 따라서 이 자연수 곱들의 합의 일의 자리가 원래 합의 소수 둘째 자리입니다.</p><p>각 곱의 일의 자리는 차례로 21×22의 2, 23×24의 2, 25×26의 0, 27×28의 6, 29×30의 0이고, 이 다섯 수가 반복됩니다.</p><p>11=5×2+1이므로 일의 자리의 합은 (2+2+0+6+0)×2+2=22입니다. 따라서 구하는 소수 둘째 자리 수는 <strong>2</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-50-original\" data-pool-index=\"0\"><p>다음을 계산하였을 때 소수 둘째 자리 수는 무엇일까?</p><p>1.1×1.2+1.3×1.4+1.5×1.6+⋯+10.1×10.2</p></div>",
          "answer": "2",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-50-original\"><p>첫 인수는 1.1부터 10.1까지 0.2씩 커지므로 곱은 (10.1−1.1)÷0.2+1=46개입니다.</p><p>각 소수에 10을 곱해 11×12, 13×14, …, 101×102로 생각하면 각 곱은 원래의 100배입니다. 따라서 이 자연수 곱들의 합의 일의 자리가 원래 합의 소수 둘째 자리입니다.</p><p>각 곱의 일의 자리는 차례로 11×12의 2, 13×14의 2, 15×16의 0, 17×18의 6, 19×20의 0이고, 이 다섯 수가 반복됩니다.</p><p>46=5×9+1이므로 일의 자리의 합은 (2+2+0+6+0)×9+2=92입니다. 따라서 구하는 소수 둘째 자리 수는 <strong>2</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-50-original\" data-pool-index=\"1\"><p>다음을 계산하였을 때 소수 둘째 자리 수는 무엇일까?</p><p>2.1×2.2+2.3×2.4+2.5×2.6+⋯+10.3×10.4</p></div>",
          "answer": "4",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-50-original\"><p>첫 인수는 2.1부터 10.3까지 0.2씩 커지므로 곱은 (10.3−2.1)÷0.2+1=42개입니다.</p><p>각 소수에 10을 곱해 21×22, 23×24, …, 103×104로 생각하면 각 곱은 원래의 100배입니다. 따라서 이 자연수 곱들의 합의 일의 자리가 원래 합의 소수 둘째 자리입니다.</p><p>각 곱의 일의 자리는 차례로 21×22의 2, 23×24의 2, 25×26의 0, 27×28의 6, 29×30의 0이고, 이 다섯 수가 반복됩니다.</p><p>42=5×8+2이므로 일의 자리의 합은 (2+2+0+6+0)×8+2+2=84입니다. 따라서 구하는 소수 둘째 자리 수는 <strong>4</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-50-original\" data-pool-index=\"2\"><p>다음을 계산하였을 때 소수 둘째 자리 수는 무엇일까?</p><p>1.3×1.4+1.5×1.6+1.7×1.8+⋯+11.7×11.8</p></div>",
          "answer": "8",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-50-original\"><p>첫 인수는 1.3부터 11.7까지 0.2씩 커지므로 곱은 (11.7−1.3)÷0.2+1=53개입니다.</p><p>각 소수에 10을 곱해 13×14, 15×16, …, 117×118로 생각하면 각 곱은 원래의 100배입니다. 따라서 이 자연수 곱들의 합의 일의 자리가 원래 합의 소수 둘째 자리입니다.</p><p>각 곱의 일의 자리는 차례로 13×14의 2, 15×16의 0, 17×18의 6, 19×20의 0, 21×22의 2이고, 이 다섯 수가 반복됩니다.</p><p>53=5×10+3이므로 일의 자리의 합은 (2+0+6+0+2)×10+2+0+6=108입니다. 따라서 구하는 소수 둘째 자리 수는 <strong>8</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-51-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-51-original\" data-pool-index=\"0\"><p>어떤 정사각형에서 가로를 1.5cm, 세로를 0.5cm 늘여 만든 직사각형의 넓이가 처음 정사각형보다 12.75cm² 늘어난다고 한다. 처음 정사각형의 한 변의 길이는 몇 cm인가?</p></div>",
          "answer": "6cm",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-51-original\"><p>늘어난 넓이는 처음 한 변을 각각 밑변으로 하는 폭 1.5cm와 폭 0.5cm의 띠, 그리고 1.5cm×0.5cm인 직사각형의 합입니다.</p><p>작은 직사각형의 넓이 0.75cm²를 빼면 두 띠의 넓이는 12cm²입니다. 두 띠의 폭의 합은 2cm이므로 처음 한 변은 12÷2=<strong>6cm</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-51-original\" data-pool-index=\"1\"><p>어떤 정사각형에서 가로를 2.5cm, 세로를 1.5cm 늘여 만든 직사각형의 넓이가 처음 정사각형보다 23.75cm² 늘어난다고 한다. 처음 정사각형의 한 변의 길이는 몇 cm인가?</p></div>",
          "answer": "5cm",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-51-original\"><p>늘어난 넓이는 처음 한 변을 각각 밑변으로 하는 폭 2.5cm와 폭 1.5cm의 띠, 그리고 2.5cm×1.5cm인 직사각형의 합입니다.</p><p>작은 직사각형의 넓이 3.75cm²를 빼면 두 띠의 넓이는 20cm²입니다. 두 띠의 폭의 합은 4cm이므로 처음 한 변은 20÷4=<strong>5cm</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-51-original\" data-pool-index=\"2\"><p>어떤 정사각형에서 가로를 3.5cm, 세로를 0.5cm 늘여 만든 직사각형의 넓이가 처음 정사각형보다 29.75cm² 늘어난다고 한다. 처음 정사각형의 한 변의 길이는 몇 cm인가?</p></div>",
          "answer": "7cm",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-51-original\"><p>늘어난 넓이는 처음 한 변을 각각 밑변으로 하는 폭 3.5cm와 폭 0.5cm의 띠, 그리고 3.5cm×0.5cm인 직사각형의 합입니다.</p><p>작은 직사각형의 넓이 1.75cm²를 빼면 두 띠의 넓이는 28cm²입니다. 두 띠의 폭의 합은 4cm이므로 처음 한 변은 28÷4=<strong>7cm</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-51-original\" data-pool-index=\"0\"><p>어떤 정사각형에서 가로를 3.2cm, 세로를 4.1cm 늘여 만든 직사각형의 넓이가 처음 정사각형보다 71.52cm² 늘어난다고 한다. 처음 정사각형의 한 변의 길이는 몇 cm인가?</p></div>",
          "answer": "8cm",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-51-original\"><p>늘어난 넓이는 처음 한 변을 각각 밑변으로 하는 폭 3.2cm와 폭 4.1cm의 띠, 그리고 3.2cm×4.1cm인 직사각형의 합입니다.</p><p>작은 직사각형의 넓이 13.12cm²를 빼면 두 띠의 넓이는 58.4cm²입니다. 두 띠의 폭의 합은 7.3cm이므로 처음 한 변은 58.4÷7.3=<strong>8cm</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-51-original\" data-pool-index=\"1\"><p>어떤 정사각형에서 가로를 4.8cm, 세로를 2.7cm 늘여 만든 직사각형의 넓이가 처음 정사각형보다 57.96cm² 늘어난다고 한다. 처음 정사각형의 한 변의 길이는 몇 cm인가?</p></div>",
          "answer": "6cm",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-51-original\"><p>늘어난 넓이는 처음 한 변을 각각 밑변으로 하는 폭 4.8cm와 폭 2.7cm의 띠, 그리고 4.8cm×2.7cm인 직사각형의 합입니다.</p><p>작은 직사각형의 넓이 12.96cm²를 빼면 두 띠의 넓이는 45cm²입니다. 두 띠의 폭의 합은 7.5cm이므로 처음 한 변은 45÷7.5=<strong>6cm</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-51-original\" data-pool-index=\"2\"><p>어떤 정사각형에서 가로를 6.4cm, 세로를 3.3cm 늘여 만든 직사각형의 넓이가 처음 정사각형보다 108.42cm² 늘어난다고 한다. 처음 정사각형의 한 변의 길이는 몇 cm인가?</p></div>",
          "answer": "9cm",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-51-original\"><p>늘어난 넓이는 처음 한 변을 각각 밑변으로 하는 폭 6.4cm와 폭 3.3cm의 띠, 그리고 6.4cm×3.3cm인 직사각형의 합입니다.</p><p>작은 직사각형의 넓이 21.12cm²를 빼면 두 띠의 넓이는 87.3cm²입니다. 두 띠의 폭의 합은 9.7cm이므로 처음 한 변은 87.3÷9.7=<strong>9cm</strong>입니다.</p></div>"
        }
      ]
    },
    "5-2-u4-practice-52-original": {
      "easy": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-52-original\" data-pool-index=\"0\"><p>두 수 가와 나의 합은 3.53이고, 차는 1.27이다. 가와 나 중에서 한 수의 소수점을 빼고 두 수를 곱한 값이 소수점 아래 두 자리 수일 때, 두 수 가, 나 중에서 소수점을 빼지 않았던 수의 소수점을 빼고 두 수를 곱한 값을 구하여라.</p></div>",
          "answer": "271.2",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-52-original\"><p>두 수는 (3.53+1.27)÷2=2.4, (3.53−1.27)÷2=1.13입니다.</p><p>2.4의 소수점을 뺀 24과 1.13의 곱은 27.12로 소수점 아래 두 자리입니다. 따라서 다른 수인 1.13의 소수점을 빼고 곱하면 2.4×113=<strong>271.2</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-52-original\" data-pool-index=\"1\"><p>두 수 가와 나의 합은 4.87이고, 차는 2.33이다. 가와 나 중에서 한 수의 소수점을 빼고 두 수를 곱한 값이 소수점 아래 두 자리 수일 때, 두 수 가, 나 중에서 소수점을 빼지 않았던 수의 소수점을 빼고 두 수를 곱한 값을 구하여라.</p></div>",
          "answer": "457.2",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-52-original\"><p>두 수는 (4.87+2.33)÷2=3.6, (4.87−2.33)÷2=1.27입니다.</p><p>3.6의 소수점을 뺀 36과 1.27의 곱은 45.72로 소수점 아래 두 자리입니다. 따라서 다른 수인 1.27의 소수점을 빼고 곱하면 3.6×127=<strong>457.2</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-52-original\" data-pool-index=\"2\"><p>두 수 가와 나의 합은 5.57이고, 차는 2.83이다. 가와 나 중에서 한 수의 소수점을 빼고 두 수를 곱한 값이 소수점 아래 두 자리 수일 때, 두 수 가, 나 중에서 소수점을 빼지 않았던 수의 소수점을 빼고 두 수를 곱한 값을 구하여라.</p></div>",
          "answer": "575.4",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-52-original\"><p>두 수는 (5.57+2.83)÷2=4.2, (5.57−2.83)÷2=1.37입니다.</p><p>4.2의 소수점을 뺀 42과 1.37의 곱은 57.54로 소수점 아래 두 자리입니다. 따라서 다른 수인 1.37의 소수점을 빼고 곱하면 4.2×137=<strong>575.4</strong>입니다.</p></div>"
        }
      ],
      "hard": [
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-52-original\" data-pool-index=\"0\"><p>두 수 가와 나의 합은 18.08이고, 차는 7.32이다. 가와 나 중에서 한 수의 소수점을 빼고 두 수를 곱한 값이 소수점 아래 두 자리 수일 때, 두 수 가, 나 중에서 소수점을 빼지 않았던 수의 소수점을 빼고 두 수를 곱한 값을 구하여라.</p></div>",
          "answer": "6832.6",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-52-original\"><p>두 수는 (18.08+7.32)÷2=12.7, (18.08−7.32)÷2=5.38입니다.</p><p>12.7의 소수점을 뺀 127과 5.38의 곱은 683.26로 소수점 아래 두 자리입니다. 따라서 다른 수인 5.38의 소수점을 빼고 곱하면 12.7×538=<strong>6832.6</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-52-original\" data-pool-index=\"1\"><p>두 수 가와 나의 합은 21.77이고, 차는 8.83이다. 가와 나 중에서 한 수의 소수점을 빼고 두 수를 곱한 값이 소수점 아래 두 자리 수일 때, 두 수 가, 나 중에서 소수점을 빼지 않았던 수의 소수점을 빼고 두 수를 곱한 값을 구하여라.</p></div>",
          "answer": "9899.1",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-52-original\"><p>두 수는 (21.77+8.83)÷2=15.3, (21.77−8.83)÷2=6.47입니다.</p><p>15.3의 소수점을 뺀 153과 6.47의 곱은 989.91로 소수점 아래 두 자리입니다. 따라서 다른 수인 6.47의 소수점을 빼고 곱하면 15.3×647=<strong>9899.1</strong>입니다.</p></div>"
        },
        {
          "prompt": "<div class=\"p68practice-question\" data-source-item-id=\"5-2-u4-practice-52-original\" data-pool-index=\"2\"><p>두 수 가와 나의 합은 25.89이고, 차는 11.31이다. 가와 나 중에서 한 수의 소수점을 빼고 두 수를 곱한 값이 소수점 아래 두 자리 수일 때, 두 수 가, 나 중에서 소수점을 빼지 않았던 수의 소수점을 빼고 두 수를 곱한 값을 구하여라.</p></div>",
          "answer": "13559.4",
          "solution": "<div class=\"p68practice-solution\" data-source-answer=\"5-2-u4-practice-52-original\"><p>두 수는 (25.89+11.31)÷2=18.6, (25.89−11.31)÷2=7.29입니다.</p><p>18.6의 소수점을 뺀 186과 7.29의 곱은 1355.94로 소수점 아래 두 자리입니다. 따라서 다른 수인 7.29의 소수점을 빼고 곱하면 18.6×729=<strong>13559.4</strong>입니다.</p></div>"
        }
      ]
    }
  });
})(typeof window !== "undefined" ? window : globalThis);
