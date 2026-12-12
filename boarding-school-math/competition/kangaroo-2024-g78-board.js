(function (root, data) {
  "use strict";
  // Original explanations and practice for the 2024 Thales Foundation Grade 7–8 edition.
  if (typeof module === "object" && module.exports) module.exports = data;
  if (root) root.GFIELDKangaroo2024Grade78 = data;
})(typeof globalThis !== "undefined" ? globalThis : this,
[
    {
      "sourceConcepts": [
        "linking-closed-loops"
      ],
      "domain": "geometry",
      "title": {
        "ko": "고리가 서로 걸리는지 살피기",
        "en": "Check whether the loops are linked",
        "zh-Hans": "判断闭合环是否相扣"
      },
      "hint": {
        "ko": "끈을 따라가며 두 고리가 분리될 수 있는지 보세요.",
        "en": "Trace the strands and decide whether the loops can separate.",
        "zh-Hans": "沿线追踪，判断两个环能否分开。"
      },
      "prompt": {
        "ko": "닫힌 금속 고리 두 개가 사슬처럼 한 번 걸려 있습니다. 고리를 벌려 분리하려면 최소 몇 개의 고리를 잘라야 하나요?",
        "en": "Two closed metal rings form a simple two-link chain. What is the least number of rings to cut open to separate them?",
        "zh-Hans": "两个闭合金属环像两节链条一样相扣。要把它们分开，最少要剪开几个环？"
      },
      "answer": 1,
      "solution": {
        "ko": "하나를 열면 열린 끝을 다른 고리에서 빼낼 수 있습니다.",
        "en": "Opening one ring lets its free end slide out of the other.",
        "zh-Hans": "剪开其中一个环，就可以将其开口从另一个环中移出。"
      },
      "source": {
        "page": 1,
        "answer": "B",
        "crop": [
          34.67,
          45.05,
          523.03,
          137.37
        ],
        "steps": [
          {
            "title": {
              "ko": "끈의 길 따라가기",
              "en": "Trace a strand",
              "zh-Hans": "沿着线追踪"
            },
            "text": {
              "ko": "교차한 곳에서 끈을 따라갈 방향을 바꾸지 않습니다. 한 고리를 따라가며 다른 고리의 안쪽을 지나는 곳을 찾으세요.",
              "en": "Keep following the same strand at every crossing. Look for where one loop passes through the opening of the other.",
              "zh-Hans": "经过交叉点时沿原来的线继续走，找出一个环穿过另一个环环口的位置。"
            },
            "crop": [
              445.57,
              45.05,
              108.44,
              53.17
            ],
            "marks": [
              "M458.85 50.22 L546.63 50.22 L546.63 93.79 L458.85 93.79 L458.85 50.22"
            ],
            "math": [],
            "showOnlyStepMath": true
          },
          {
            "title": {
              "ko": "걸린 고리는 당겨도 분리되지 않음",
              "en": "Pulling cannot separate linked loops",
              "zh-Hans": "相扣的环无法拉开"
            },
            "text": {
              "ko": "B는 두 고리가 서로 걸려 있습니다. 끈을 움직여 모양을 바꿔도 이 연결은 남으므로 오른쪽 그림처럼 놓을 수 없습니다.",
              "en": "In B, the loops are linked. Moving the string can change its shape, but the link remains, so it cannot be arranged like the reference picture.",
              "zh-Hans": "B中的两个环相扣。移动绳子可以改变形状，但无法解除相扣，因此不能变成右图。"
            },
            "crop": [
              56.06,
              109.3,
              357.78,
              73.11
            ],
            "marks": [
              "M132.05 130.72 L202.87 130.72 L202.87 179.46 L132.05 179.46 L132.05 130.72"
            ],
            "math": [],
            "showOnlyStepMath": true
          }
        ]
      }
    },
    {
      "sourceConcepts": [
        "trace-pentagonal-tile-curves"
      ],
      "domain": "geometry",
      "title": {
        "ko": "오각형 조각의 선 이어 보기",
        "en": "Follow paths through a pentagonal tile",
        "zh-Hans": "沿五边形拼片连接曲线"
      },
      "hint": {
        "ko": "빈칸 경계에서 끊어진 선의 끝을 먼저 찾으세요.",
        "en": "Find the endpoints where the paths reach the gap.",
        "zh-Hans": "先找出曲线在缺口边缘的端点。"
      },
      "prompt": {
        "ko": "빈칸 밖에서 1과 2가 한 선, 3과 4가 다른 선으로 연결됩니다. 조각 안에서도 1과 2, 3과 4를 각각 이으면 닫힌 곡선은 몇 개가 되나요?",
        "en": "Outside a gap, paths connect 1 to 2 and 3 to 4. Inside the tile the paths also connect 1 to 2 and 3 to 4. How many closed loops result?",
        "zh-Hans": "缺口外两条线分别连接1与2、3与4。拼片内也分别连接1与2、3与4。最后得到几个闭合环？"
      },
      "answer": 2,
      "solution": {
        "ko": "두 쌍이 서로 섞이지 않아 각각 한 바퀴를 이룹니다.",
        "en": "Each pair closes independently, giving two loops.",
        "zh-Hans": "两对端点互不交叉连通，各自闭合成一个环。"
      },
      "source": {
        "page": 1,
        "answer": "C",
        "crop": [
          34.67,
          204.57,
          532.62,
          162.48
        ],
        "steps": [
          {
            "title": {
              "ko": "둘레의 선부터 따라가기",
              "en": "Trace the paths outside the gap",
              "zh-Hans": "先追踪缺口外的曲线"
            },
            "text": {
              "ko": "빈칸 주위의 각 선을 따라가며 이미 서로 이어진 끝을 짝짓습니다. 조각은 빈칸에 맞게 돌려 놓을 수 있습니다.",
              "en": "Trace each outside path to pair its endpoints. The tile may be turned to fit the gap.",
              "zh-Hans": "沿缺口外的每段曲线找到已相连的两个端点。可以旋转拼片使其放入缺口。"
            },
            "crop": [
              443.35,
              204.57,
              121.72,
              96.01
            ],
            "marks": [
              "M474.34 224.51 L537.04 224.51 L537.04 281.38 L474.34 281.38 L474.34 224.51"
            ],
            "math": [],
            "showOnlyStepMath": true
          },
          {
            "title": {
              "ko": "서로 다른 두 닫힌 곡선 만들기",
              "en": "Close the two paths separately",
              "zh-Hans": "分别闭合两条曲线"
            },
            "text": {
              "ko": "C를 맞춰 놓으면 바깥에서 한 쌍인 두 끝을 조각 안에서 각각 이어 줍니다. 두 길이 서로 합쳐지지 않고 따로 닫힙니다.",
              "en": "When C is placed in the gap, each outside pair reconnects inside the tile. The two paths close without joining into a single loop.",
              "zh-Hans": "放入C后，缺口外已经相连的每对端点各自接通。两条曲线分别闭合，不会并成一个环。"
            },
            "crop": [
              56.06,
              277.69,
              315.73,
              89.36
            ],
            "marks": [
              "M293.6 279.16 L350.41 279.16 L350.41 320.52 L293.6 320.52 L293.6 279.16"
            ],
            "math": [],
            "showOnlyStepMath": true
          }
        ]
      }
    },
    {
      "sourceConcepts": [
        "area-increase-by-equal-parts"
      ],
      "domain": "number",
      "title": {
        "ko": "같은 크기 부분으로 넓이 증가율 구하기",
        "en": "Find area growth by counting equal parts",
        "zh-Hans": "按相同面积的部分求面积增幅"
      },
      "hint": {
        "ko": "마름모를 덧붙인 삼각형과 같은 넓이의 조각으로 나눠 보세요.",
        "en": "Split the rhombus into pieces with the same area as the added triangles.",
        "zh-Hans": "把菱形分成与新增三角形等面积的部分。"
      },
      "prompt": {
        "ko": "도형의 넓이는 같은 크기 조각 20개의 넓이와 같습니다. 같은 조각을 5개 붙이면 원래보다 몇 % 늘어나나요?",
        "en": "A shape covers twenty equal pieces. Five equal pieces are added. Find its percentage increase, without the percent sign.",
        "zh-Hans": "原图面积等于二十块相同拼片。另添五块相同拼片，面积增加百分之几？不用写百分号。"
      },
      "answer": 25,
      "solution": {
        "ko": "늘어난 5개를 처음의 20개로 나누어 백분율로 바꾸면 25%입니다.",
        "en": "The added area is one quarter of the original, which is 25%.",
        "zh-Hans": "新增面积是原来的四分之一，即25%。"
      },
      "source": {
        "page": 1,
        "answer": "E",
        "crop": [
          34.67,
          393.63,
          514.17,
          114.47
        ],
        "steps": [
          {
            "title": {
              "ko": "처음 마름모는 같은 넓이 네 조각",
              "en": "Split the rhombus into four equal areas",
              "zh-Hans": "把菱形分成四份等面积"
            },
            "text": {
              "ko": "마름모의 두 대각선은 서로 수직으로 만나고 서로를 이등분합니다. 따라서 마름모 안에는 덧붙인 것과 합동인 직각삼각형 네 개가 생깁니다.",
              "en": "The rhombus diagonals bisect one another at right angles. They split the original shape into four right triangles congruent to the added ones.",
              "zh-Hans": "菱形的两条对角线互相垂直平分，把原图分成与新增三角形全等的四个直角三角形。"
            },
            "crop": [
              438.19,
              395.11,
              110.65,
              78.28
            ],
            "marks": [
              "M447.04 434.25 L486.14 434.25",
              "M466.96 403.97 L466.96 465.27"
            ],
            "math": [],
            "showOnlyStepMath": true
          },
          {
            "title": {
              "ko": "늘어난 두 조각을 처음 네 조각과 비교",
              "en": "Compare the two new parts with the original four",
              "zh-Hans": "把新增两份与原来四份比较"
            },
            "text": {
              "ko": "두 조각이 늘었습니다. 증가한 넓이를 처음 네 조각으로 나누면 50%입니다.",
              "en": "The increase is two parts over the original four, which is 50%.",
              "zh-Hans": "新增两份，除以原来的四份，增幅是50%。"
            },
            "crop": [
              438.19,
              395.11,
              110.65,
              78.28
            ],
            "marks": [
              "M497.21 433.51 L497.21 464.53 L517.86 464.53",
              "M537.04 433.51 L537.04 464.53 L517.86 464.53"
            ],
            "math": [
              "<mfrac><mn>2</mn><mn>4</mn></mfrac><mo>×</mo><mn>100</mn><mo>%</mo><mo>=</mo><mn>50</mn><mo>%</mo>"
            ],
            "showOnlyStepMath": true
          }
        ]
      }
    },
    {
      "sourceConcepts": [
        "order-within-a-fraction"
      ],
      "domain": "number",
      "title": {
        "ko": "분자와 분모를 따로 계산하기",
        "en": "Evaluate numerator and denominator separately",
        "zh-Hans": "分别计算分子和分母"
      },
      "hint": {
        "ko": "분모에서는 두 곱을 각각 구한 뒤 더하세요.",
        "en": "In the denominator, evaluate each product first.",
        "zh-Hans": "在分母中先求两个乘积，再相加。"
      },
      "prompt": {
        "ko": "분자 18×16, 분모 3×0+3×4인 분수의 값을 구하세요.",
        "en": "Evaluate the fraction with numerator 18×16 and denominator 3×0+3×4.",
        "zh-Hans": "求分子是18×16、分母是3×0+3×4的分数值。"
      },
      "answer": 24,
      "solution": {
        "ko": "분자는 288, 분모는 12이므로 24입니다.",
        "en": "The numerator is 288 and the denominator 12, giving 24.",
        "zh-Hans": "分子为288，分母为12，结果是24。"
      },
      "source": {
        "page": 1,
        "answer": "D",
        "crop": [
          34.67,
          528.78,
          362.95,
          105.61
        ],
        "steps": [
          {
            "title": {
              "ko": "분자와 분모의 값 찾기",
              "en": "Evaluate above and below the fraction bar",
              "zh-Hans": "计算分数线上方和下方"
            },
            "text": {
              "ko": "분자의 곱은 480입니다. 분모에서 첫 곱은 0이고 둘째 곱은 8이므로 분모는 8입니다.",
              "en": "The numerator is 480. In the denominator the two products are 0 and 8, so the denominator is 8.",
              "zh-Hans": "分子是480，分母里的两个乘积为0和8，所以分母是8。"
            },
            "crop": [
              59.02,
              569.4,
              86.31,
              39.88
            ],
            "marks": [
              "M67.13 573.83 L141.64 573.83 L141.64 604.11 L67.13 604.11 L67.13 573.83"
            ],
            "math": [
              "<mn>20</mn><mo>×</mo><mn>24</mn><mo>=</mo><mn>480</mn>",
              "<mn>2</mn><mo>×</mo><mn>0</mn><mo>+</mo><mn>2</mn><mo>×</mo><mn>4</mn><mo>=</mo><mn>8</mn>"
            ],
            "showOnlyStepMath": true
          },
          {
            "title": {
              "ko": "분수는 나눗셈을 뜻함",
              "en": "Use division to evaluate the fraction",
              "zh-Hans": "用除法求分数的值"
            },
            "text": {
              "ko": "480을 8로 나누면 60입니다.",
              "en": "Divide 480 by 8 to get 60.",
              "zh-Hans": "480除以8得60。"
            },
            "crop": [
              56.06,
              615.93,
              344.5,
              22.16
            ],
            "marks": [
              "M281.06 615.93 L326.8 615.93 L326.8 635.87 L281.06 635.87 L281.06 615.93"
            ],
            "math": [
              "<mfrac><mn>480</mn><mn>8</mn></mfrac><mo>=</mo><mn>60</mn>"
            ],
            "showOnlyStepMath": true
          }
        ]
      }
    },
    {
      "sourceConcepts": [
        "truncated-polyhedron-vertices"
      ],
      "domain": "geometry",
      "title": {
        "ko": "꼭짓점을 잘라 생긴 새 꼭짓점",
        "en": "Count vertices after clipping corners",
        "zh-Hans": "数截去顶点后的新顶点"
      },
      "hint": {
        "ko": "원래 꼭짓점 하나에 연결된 모서리는 몇 개인가요?",
        "en": "How many edges meet at each original vertex?",
        "zh-Hans": "原来的每个顶点连接几条棱？"
      },
      "prompt": {
        "ko": "정육면체의 여덟 꼭짓점을 각각 작은 평면으로 잘라 냅니다. 자른 면끼리 만나지 않을 때 새 꼭짓점은 모두 몇 개인가요?",
        "en": "Clip all eight cube corners with small cuts that do not meet. How many vertices does the new solid have?",
        "zh-Hans": "用八个小平面截去正方体的八个角，各截面互不相交。新立体共有几个顶点？"
      },
      "answer": 24,
      "solution": {
        "ko": "각 꼭짓점에서 세 모서리가 잘리고, 원래 꼭짓점은 모두 사라져 8×3=24개입니다.",
        "en": "Three cut edges give three vertices at each of eight corners, so there are 24.",
        "zh-Hans": "每个角的三条棱各产生一个新顶点，八个角共24个。"
      },
      "source": {
        "page": 1,
        "answer": "D",
        "crop": [
          34.67,
          618.15,
          530.4,
          96.01
        ],
        "steps": [
          {
            "title": {
              "ko": "한 꼭짓점에서 세 점 생기기",
              "en": "One corner cut creates three vertices",
              "zh-Hans": "截去一个角后产生三个顶点"
            },
            "text": {
              "ko": "정사면체의 꼭짓점에는 모서리가 세 개씩 만납니다. 꼭짓점을 잘라 내면 그 세 모서리 각각의 잘린 곳에 새 꼭짓점이 생깁니다.",
              "en": "Three edges meet at each tetrahedron vertex. A corner cut creates one new vertex on each of those edges.",
              "zh-Hans": "正四面体的每个顶点汇合三条棱。截去一个顶点时，截面在这三条棱上各产生一个新顶点。"
            },
            "crop": [
              471.39,
              614.45,
              92.21,
              101.92
            ],
            "marks": [
              "M496.47 622.58 L523.03 622.58 L523.03 641.04 L496.47 641.04 L496.47 622.58",
              "M476.55 689.05 L505.32 689.05 L505.32 712.68 L476.55 712.68 L476.55 689.05"
            ],
            "math": [],
            "showOnlyStepMath": true
          },
          {
            "title": {
              "ko": "잘린 네 꼭짓점 세기",
              "en": "Count the four clipped corners",
              "zh-Hans": "汇总四个被截去的角"
            },
            "text": {
              "ko": "원래 꼭짓점 네 개는 모두 없어집니다. 대신 세 개씩 네 곳에서 생겨 12개입니다.",
              "en": "All four original vertices disappear. Each creates three new ones, for 12 in total.",
              "zh-Hans": "四个原有顶点都被截去，每处出现三个新顶点，共12个。"
            },
            "crop": [
              56.06,
              694.95,
              346.72,
              21.42
            ],
            "marks": [
              "M280.32 697.17 L329.75 697.17 L329.75 715.63 L280.32 715.63 L280.32 697.17"
            ],
            "math": [
              "<mn>4</mn><mo>×</mo><mn>3</mn><mo>=</mo><mn>12</mn>"
            ],
            "showOnlyStepMath": true
          }
        ]
      }
    },
    {
      "sourceConcepts": [
        "distinct-concatenations"
      ],
      "domain": "counting",
      "title": {
        "ko": "서로 다른 이어 붙이기 결과 세기",
        "en": "Count distinct concatenation results",
        "zh-Hans": "数出不同的拼接结果"
      },
      "hint": {
        "ko": "어떤 카드가 맨 앞에 오는지 나눠 보세요.",
        "en": "Sort the cases by the leading counter.",
        "zh-Hans": "按最前面的牌分类。"
      },
      "prompt": {
        "ko": "숫자 2, 7, 22가 적힌 카드 세 장을 모두 이어 붙입니다. 만들 수 있는 서로 다른 네 자리 수는 몇 개인가요?",
        "en": "Join the three counters 2, 7 and 22, using each once. How many different four-digit numbers result?",
        "zh-Hans": "把写有2、7、22的三张牌各用一次并拼接。共有多少个不同的四位数？"
      },
      "answer": 4,
      "solution": {
        "ko": "7222, 2722, 2272, 2227의 네 가지입니다.",
        "en": "The four numbers are 7222, 2722, 2272 and 2227.",
        "zh-Hans": "四个结果是7222、2722、2272和2227。"
      },
      "source": {
        "page": 2,
        "answer": "B",
        "crop": [
          34.67,
          46.53,
          535.57,
          98.96
        ],
        "steps": [
          {
            "title": {
              "ko": "맨 앞 카드별로 쓸 수 나누기",
              "en": "List possibilities by the first card",
              "zh-Hans": "按首牌列出可能结果"
            },
            "text": {
              "ko": "5가 맨 앞이면 나머지는 1과 11이므로 어느 순서여도 5111입니다. 1이 앞이면 1511 또는 1115입니다. 11이 앞이면 1115 또는 1151입니다.",
              "en": "Starting with 5 gives 5111 either way. Starting with 1 gives 1511 or 1115. Starting with 11 gives 1115 or 1151.",
              "zh-Hans": "以5开头，两种排法都得5111；以1开头得1511或1115；以11开头得1115或1151。"
            },
            "crop": [
              458.85,
              63.51,
              105.49,
              39.14
            ],
            "marks": [
              "M466.22 67.94 L493.52 67.94 L493.52 97.49 L466.22 97.49 L466.22 67.94",
              "M498.68 67.94 L527.45 67.94 L527.45 97.49 L498.68 97.49 L498.68 67.94",
              "M531.88 67.94 L559.91 67.94 L559.91 97.49 L531.88 97.49 L531.88 67.94"
            ],
            "math": [],
            "showOnlyStepMath": true
          },
          {
            "title": {
              "ko": "같은 수를 한 번만 세기",
              "en": "Count each resulting number once",
              "zh-Hans": "相同结果只算一次"
            },
            "text": {
              "ko": "1115처럼 두 카드 배치에서 같은 수가 만들어집니다. 서로 다른 결과는 5111, 1511, 1115, 1151의 네 개입니다.",
              "en": "Two counter arrangements can write the same number, such as 1115. The four distinct results are 5111, 1511, 1115 and 1151.",
              "zh-Hans": "两种排法可能拼出同一个数，例如1115。不同的结果只有5111、1511、1115和1151四个。"
            },
            "crop": [
              56.06,
              128.5,
              343.03,
              19.94
            ],
            "marks": [
              "M137.95 129.24 L171.15 129.24 L171.15 145.49 L137.95 145.49 L137.95 129.24"
            ],
            "math": [
              "<mn>4</mn>"
            ],
            "showOnlyStepMath": true
          }
        ]
      }
    },
    {
      "sourceConcepts": [
        "forced-assignment"
      ],
      "domain": "counting",
      "title": {
        "ko": "선택지가 하나뿐인 경우부터 배정하기",
        "en": "Start with the forced assignment",
        "zh-Hans": "先分配只有一种选择的人"
      },
      "hint": {
        "ko": "좋아하는 과일이 하나뿐인 사람부터 보세요.",
        "en": "Start with the person who likes just one fruit.",
        "zh-Hans": "先看只喜欢一种水果的人。"
      },
      "prompt": {
        "ko": "상자 1, 2, 3에 세 학생을 한 명씩 배정합니다. 가는 2만, 나는 1과 2를, 다는 2와 3을 고를 수 있습니다. 나에게 배정되는 상자는 몇 번인가요?",
        "en": "Assign three students to boxes 1, 2 and 3, one to each. A accepts only 2, B accepts 1 or 2, and C accepts 2 or 3. Which number does B get?",
        "zh-Hans": "把三位同学分别分到1、2、3号箱。甲只选2号，乙可选1或2号，丙可选2或3号。乙分到几号？"
      },
      "answer": 1,
      "solution": {
        "ko": "가가 2번을 받아 나는 1번만 고를 수 있습니다.",
        "en": "A must take 2, so B must take 1.",
        "zh-Hans": "甲只能拿2号，因此乙只能拿1号。"
      },
      "source": {
        "page": 2,
        "answer": "E",
        "crop": [
          34.67,
          149.18,
          536.3,
          569.4
        ],
        "steps": [
          {
            "title": {
              "ko": "사과를 먼저 배정하기",
              "en": "Assign the apple first",
              "zh-Hans": "先分配苹果"
            },
            "text": {
              "ko": "알은 사과만 좋아하므로 반드시 사과를 받습니다. 다른 사람은 사과를 받을 수 없습니다.",
              "en": "Al likes only apples, so he must receive the apple. That option is now taken for everyone else.",
              "zh-Hans": "阿尔只喜欢苹果，所以苹果必须分给他，其他人不能再选苹果。"
            },
            "crop": [
              57.54,
              171.34,
              173.36,
              45.05
            ],
            "marks": [
              "M102.54 171.34 L130.57 171.34 L130.57 204.57 L102.54 204.57 L102.54 171.34"
            ],
            "math": [],
            "showOnlyStepMath": true
          },
          {
            "title": {
              "ko": "에바에게 남은 과일 확인하기",
              "en": "Check what is left for Eva",
              "zh-Hans": "看伊娃还剩什么选择"
            },
            "text": {
              "ko": "에바가 좋아하는 과일은 사과와 체리입니다. 사과가 이미 배정됐으므로 에바가 체리를 받습니다.",
              "en": "Eva likes apples and cherries. With the apple already assigned, Eva must receive the cherries.",
              "zh-Hans": "伊娃喜欢苹果和樱桃。苹果已经分出，因此伊娃只能拿樱桃。"
            },
            "crop": [
              56.06,
              322.74,
              502.37,
              75.33
            ],
            "marks": [
              "M105.49 322.74 L156.39 322.74 L156.39 355.97 L105.49 355.97 L105.49 322.74"
            ],
            "math": [],
            "showOnlyStepMath": true
          }
        ]
      }
    },
    {
      "sourceConcepts": [
        "fraction-of-capacity"
      ],
      "domain": "number",
      "title": {
        "ko": "전체에서 사용한 만큼을 빼고 비교하기",
        "en": "Compare what remains of the capacity",
        "zh-Hans": "比较剩余的容量份额"
      },
      "hint": {
        "ko": "어른 9명의 무게는 허용 한도의 몇 분의 몇인가요?",
        "en": "What fraction of the capacity do nine adults use?",
        "zh-Hans": "九名成人的重量占承载上限的几分之几？"
      },
      "prompt": {
        "ko": "최대 무게는 어른 15명 또는 어린이 25명과 같습니다. 어른 9명이 탔다면 어린이는 최대 몇 명 더 탈 수 있나요?",
        "en": "The limit is the weight of 15 adults or 25 children. With nine adults already inside, how many more children can fit?",
        "zh-Hans": "承载上限等于15名成人或25名儿童的重量。已乘坐9名成人，最多还能上几名儿童？"
      },
      "answer": 10,
      "solution": {
        "ko": "15분의 6, 즉 5분의 2가 남으므로 어린이 10명입니다.",
        "en": "Six fifteenths, or two fifths, remain. Two fifths of 25 is 10.",
        "zh-Hans": "还剩十五分之六，即五分之二。25的五分之二是10。"
      },
      "source": {
        "page": 3,
        "answer": "C",
        "crop": [
          34.67,
          46.53,
          534.83,
          112.26
        ],
        "steps": [
          {
            "title": {
              "ko": "어른이 쓰고 남긴 비율",
              "en": "Find the fraction left after the adults",
              "zh-Hans": "求成人占用后剩下的份额"
            },
            "text": {
              "ko": "어른 12명의 무게가 한도입니다. 어른 9명이 탔으므로 12분의 9를 사용하고 4분의 1이 남습니다.",
              "en": "Twelve adults use the full limit. Nine use nine twelfths, leaving one quarter.",
              "zh-Hans": "十二名成人正好达到上限。九名成人占十二分之九，还剩四分之一。"
            },
            "crop": [
              55.33,
              48,
              476.55,
              40.62
            ],
            "marks": [
              "M290.65 61.3 L478.03 61.3",
              "M61.97 87.88 L113.61 87.88"
            ],
            "math": [
              "<mn>1</mn><mo>−</mo><mfrac><mn>9</mn><mn>12</mn></mfrac><mo>=</mo><mfrac><mn>1</mn><mn>4</mn></mfrac>"
            ],
            "showOnlyStepMath": true
          },
          {
            "title": {
              "ko": "남은 비율을 어린이 수로 바꾸기",
              "en": "Convert the unused fraction to a number of children",
              "zh-Hans": "把剩下的份额换成儿童人数"
            },
            "text": {
              "ko": "어린이 20명이 한도 전체를 채우므로 4분의 1은 어린이 5명에 해당합니다.",
              "en": "The whole limit represents twenty children. One quarter of that is five children.",
              "zh-Hans": "满载相当于二十名儿童。四分之一相当于五名儿童。"
            },
            "crop": [
              56.06,
              138.84,
              345.98,
              19.94
            ],
            "marks": [
              "M210.24 138.84 L241.23 138.84 L241.23 157.31 L210.24 157.31 L210.24 138.84"
            ],
            "math": [
              "<mn>20</mn><mo>×</mo><mfrac><mn>1</mn><mn>4</mn></mfrac><mo>=</mo><mn>5</mn>"
            ],
            "showOnlyStepMath": true
          }
        ]
      }
    },
    {
      "sourceConcepts": [
        "grid-products"
      ],
      "domain": "number",
      "title": {
        "ko": "행·열의 곱으로 격자 채우기",
        "en": "Fill a grid from row and column products",
        "zh-Hans": "由行列乘积填方格"
      },
      "hint": {
        "ko": "4가 되는 서로 다른 두 양의 정수부터 찾으세요.",
        "en": "Start with two distinct positive integers with product 4.",
        "zh-Hans": "先找乘积为4的两个不同正整数。"
      },
      "prompt": {
        "ko": "2×2 표의 왼쪽 위가 2입니다. 위·아래 행의 곱은 각각 10과 21, 왼쪽 열의 곱은 6입니다. 네 수의 합은 얼마인가요?",
        "en": "A 2×2 grid has 2 in the top-left cell. Its row products are 10 and 21, and the left column product is 6. Add its four entries.",
        "zh-Hans": "2×2方格左上角是2。两行乘积依次为10和21，左列乘积为6。四个数的和是多少？"
      },
      "answer": 17,
      "solution": {
        "ko": "오른쪽 위는 5, 왼쪽 아래는 3, 오른쪽 아래는 7이므로 합은 17입니다.",
        "en": "The remaining entries are 5, 3 and 7, so the sum is 17.",
        "zh-Hans": "其余三格为5、3、7，和是17。"
      },
      "source": {
        "page": 3,
        "answer": "C",
        "crop": [
          34.67,
          169.86,
          516.39,
          110.78
        ],
        "steps": [
          {
            "title": {
              "ko": "왼쪽 열에 넣을 수 정하기",
              "en": "Determine the left column",
              "zh-Hans": "确定左列数字"
            },
            "text": {
              "ko": "4의 서로 다른 두 인수는 1과 4입니다. 4가 왼쪽 위에 있으면 윗줄 곱 6을 만들 다른 칸이 정수가 될 수 없습니다. 왼쪽 위는 1, 아래는 4입니다.",
              "en": "The only distinct factor pair of 4 is 1 and 4. Putting 4 on top would require a noninteger partner for row product 6. So 1 is over 4.",
              "zh-Hans": "4唯一的一对不同因数是1和4。若4在上方，第一行乘积6会使另一数不是整数。因此上方是1，下方是4。"
            },
            "crop": [
              467.7,
              176.51,
              79.67,
              81.98
            ],
            "marks": [
              "M471.39 180.2 L498.68 180.2 L498.68 236.33 L471.39 236.33 L471.39 180.2",
              "M476.55 258.48 L492.04 258.48"
            ],
            "math": [],
            "showOnlyStepMath": true
          },
          {
            "title": {
              "ko": "행의 곱으로 오른쪽 두 칸 찾기",
              "en": "Use row products to fill the right column",
              "zh-Hans": "利用行乘积补齐右列"
            },
            "text": {
              "ko": "윗줄은 1×6, 아랫줄은 4×2로 곱이 맞습니다. 네 수를 더하면 13입니다.",
              "en": "The top row is 1 and 6 and the bottom row is 4 and 2. Their sum is 13.",
              "zh-Hans": "第一行是1与6，第二行是4与2。四数之和为13。"
            },
            "crop": [
              467.7,
              176.51,
              79.67,
              81.98
            ],
            "marks": [
              "M498.68 180.94 L524.5 180.94 L524.5 233.37 L498.68 233.37 L498.68 180.94",
              "M530.4 197.19 L545.89 197.19",
              "M530.4 229.68 L545.16 229.68"
            ],
            "math": [
              "<mn>1</mn><mo>+</mo><mn>6</mn><mo>+</mo><mn>4</mn><mo>+</mo><mn>2</mn><mo>=</mo><mn>13</mn>"
            ],
            "showOnlyStepMath": true
          }
        ]
      }
    },
    {
      "sourceConcepts": [
        "constant-overlap-in-a-stack"
      ],
      "domain": "algebra",
      "title": {
        "ko": "겹쳐 놓은 물체가 한 개 늘 때 길이",
        "en": "Work out the extra length of each nested object",
        "zh-Hans": "求每添一件重叠物所增加的长度"
      },
      "hint": {
        "ko": "카트 개수의 차이와 전체 길이의 차이를 비교하세요.",
        "en": "Compare the change in the number of carts with the change in total length.",
        "zh-Hans": "把推车的数量差与总长度差对应起来。"
      },
      "prompt": {
        "ko": "컵을 겹쳐 세 개는 26 cm, 일곱 개는 42 cm입니다. 컵 하나의 높이는 몇 cm인가요?",
        "en": "Three nested cups are 26 cm tall and seven are 42 cm tall. How tall is a single cup in cm?",
        "zh-Hans": "三个杯子叠放高26厘米，七个叠放高42厘米。一个杯子高多少厘米？"
      },
      "answer": 18,
      "solution": {
        "ko": "컵이 하나 늘 때 4 cm가 늘어납니다. 26−2×4=18 cm입니다.",
        "en": "Each extra cup adds 4 cm. A single cup is 26−2×4=18 cm.",
        "zh-Hans": "每多套一个杯子增加4厘米。一个杯子高26−2×4=18厘米。"
      },
      "source": {
        "page": 3,
        "answer": "C",
        "crop": [
          34.67,
          288.76,
          532.62,
          126.29
        ],
        "steps": [
          {
            "title": {
              "ko": "카트 한 개가 보태는 길이",
              "en": "Find the added length per cart",
              "zh-Hans": "求每多一辆增加多少长度"
            },
            "text": {
              "ko": "카트 여섯 개를 더 겹치면 전체 길이가 60 cm 늘어납니다. 따라서 이미 카트가 있을 때 한 대가 더해지는 길이는 10 cm입니다.",
              "en": "Six additional nested carts add 60 cm. Once there is a cart in the row, each extra cart adds 10 cm.",
              "zh-Hans": "多套入六辆推车，总长度增加60厘米。已有一辆时，此后每添一辆增加10厘米。"
            },
            "crop": [
              56.06,
              291.72,
              326.8,
              41.36
            ],
            "marks": [
              "M61.97 316.83 L370.32 316.83"
            ],
            "math": [
              "<mo>(</mo><mn>168</mn><mo>−</mo><mn>108</mn><mo>)</mo><mo>÷</mo><mo>(</mo><mn>10</mn><mo>−</mo><mn>4</mn><mo>)</mo><mo>=</mo><mn>10</mn>"
            ],
            "showOnlyStepMath": true
          },
          {
            "title": {
              "ko": "겹친 세 대가 보태는 길이 빼기",
              "en": "Remove the contribution from three carts",
              "zh-Hans": "减去额外三辆的长度贡献"
            },
            "text": {
              "ko": "네 대의 길이 108 cm에서 추가 세 대 몫인 30 cm를 빼면 한 대의 길이 78 cm입니다.",
              "en": "Subtract the 30 cm contributed by the extra three carts from 108 cm. A single cart is 78 cm long.",
              "zh-Hans": "四辆长108厘米，减去额外三辆贡献的30厘米，得到一辆长78厘米。"
            },
            "crop": [
              378.44,
              291.72,
              185.9,
              96.01
            ],
            "marks": [
              "M394.67 386.25 L548.85 386.25"
            ],
            "math": [
              "<mn>108</mn><mo>−</mo><mn>3</mn><mo>×</mo><mn>10</mn><mo>=</mo><mn>78</mn>"
            ],
            "showOnlyStepMath": true
          }
        ]
      }
    },
    {
      "sourceConcepts": [
        "equal-gaps-on-a-circle"
      ],
      "domain": "geometry",
      "title": {
        "ko": "원에서 남은 각을 똑같이 나누기",
        "en": "Divide the missing angle among equal gaps",
        "zh-Hans": "把缺少的角均分给各间隙"
      },
      "hint": {
        "ko": "케이크 한 조각을 빼면 중심각을 합해 몇 도가 비나요?",
        "en": "How many degrees are missing when one slice is removed?",
        "zh-Hans": "拿掉一块后，圆心一共空出多少度？"
      },
      "prompt": {
        "ko": "정원을 12개의 같은 부채꼴로 나누고 4개를 뺐습니다. 남은 8개를 틈이 같도록 원 둘레에 놓으면 한 틈의 중심각은 몇 도인가요?",
        "en": "Divide a circle into 12 equal sectors and remove four. Arrange the remaining eight evenly around the centre. Find the angle of one gap in degrees.",
        "zh-Hans": "圆平均分成12个扇形并取走四个。把剩下八个围着圆心等间隔排开。每个间隙的圆心角是多少度？"
      },
      "answer": 15,
      "solution": {
        "ko": "빈 각 전체는 120°이고 여덟 틈으로 나누면 15°입니다.",
        "en": "The missing angle is 120°. Dividing by eight gives 15°.",
        "zh-Hans": "取走四个后共空出120°。平均分成八处，每处15°。"
      },
      "source": {
        "page": 3,
        "answer": "B",
        "crop": [
          34.67,
          423.18,
          527.45,
          116.69
        ],
        "steps": [
          {
            "title": {
              "ko": "케이크 한 조각의 중심각",
              "en": "Find the central angle of one slice",
              "zh-Hans": "求一块蛋糕的圆心角"
            },
            "text": {
              "ko": "원을 열 조각으로 똑같이 잘랐으므로 한 조각의 중심각은 36°입니다. 한 조각을 빼면 그만큼 빕니다.",
              "en": "Ten equal slices each have central angle 36°. Removing one slice leaves 36° of empty space.",
              "zh-Hans": "圆平均分成十块，每块的圆心角是36°。取走一块后总空隙是36°。"
            },
            "crop": [
              447.78,
              423.91,
              112.13,
              110.04
            ],
            "marks": [
              "M504.58 480.04 L464.01 454.19",
              "M504.58 480.04 L472.86 446.07"
            ],
            "math": [
              "<mn>360</mn><mo>÷</mo><mn>10</mn><mo>=</mo><mn>36</mn>"
            ],
            "showOnlyStepMath": true
          },
          {
            "title": {
              "ko": "아홉 틈으로 각 나누기",
              "en": "Share the angle among nine gaps",
              "zh-Hans": "把角度分给九个间隙"
            },
            "text": {
              "ko": "아홉 조각을 원으로 놓으면 마지막 조각과 첫 조각 사이도 세어 틈이 아홉 개입니다. 36°를 9로 나누면 4°입니다.",
              "en": "In a ring of nine slices, count the gap between the last and first as well. There are nine gaps, each 4°.",
              "zh-Hans": "九块围成一圈，最后一块与第一块之间也算一处，共九处空隙，每处4°。"
            },
            "crop": [
              447.78,
              423.91,
              112.13,
              110.04
            ],
            "marks": [
              "M504.58 480.04 L493.52 524.35",
              "M504.58 480.04 L504.58 524.35"
            ],
            "math": [
              "<mn>36</mn><mo>÷</mo><mn>9</mn><mo>=</mo><mn>4</mn>"
            ],
            "showOnlyStepMath": true
          }
        ]
      }
    },
    {
      "sourceConcepts": [
        "equal-row-sums"
      ],
      "domain": "number",
      "title": {
        "ko": "행의 합을 이용해 빠진 조각 찾기",
        "en": "Find a missing tile from equal row sums",
        "zh-Hans": "用相同行和找缺失拼片"
      },
      "hint": {
        "ko": "이미 네 칸이 모두 붙어 있는 행에서 합을 구하세요.",
        "en": "Use the piece that already contains a complete row.",
        "zh-Hans": "先在已完整的四格一行中求和。"
      },
      "prompt": {
        "ko": "4×4 표의 각 행의 합이 9입니다. 이미 넣은 숫자의 합이 29일 때, 빈칸에 들어갈 수의 합은 얼마인가요?",
        "en": "Each row in a 4×4 grid sums to 9. The visible entries add to 29. Find the sum of the missing entries.",
        "zh-Hans": "4×4方格的每行之和是9。已填数字的和是29。空格中的数之和是多少？"
      },
      "answer": 7,
      "solution": {
        "ko": "전체 합 36에서 29를 빼면 7입니다.",
        "en": "Subtract 29 from the full sum of 36 to get 7.",
        "zh-Hans": "全表总和36减去29等于7。"
      },
      "source": {
        "page": 3,
        "answer": "A",
        "crop": [
          34.67,
          545.77,
          521.55,
          209.74
        ],
        "steps": [
          {
            "title": {
              "ko": "완성된 한 행으로 전체 합 정하기",
              "en": "Find the total from an intact row",
              "zh-Hans": "从完整一行求出总和"
            },
            "text": {
              "ko": "가로 네 칸이 붙은 조각의 행은 2+1+3+1=7입니다. 정사각형에 이 행이 들어가므로 네 행은 모두 합이 7이고 전체 합은 28입니다.",
              "en": "The intact four-cell row has sum 2+1+3+1=7. Every row must share that sum, making the total 28.",
              "zh-Hans": "完整的四格一行的和是2+1+3+1=7。每行的和都为7，所以全表总和为28。"
            },
            "crop": [
              249.34,
              559.8,
              134.26,
              46.53
            ],
            "marks": [
              "M285.49 572.36 L333.44 572.36 L333.44 587.87 L285.49 587.87 L285.49 572.36"
            ],
            "math": [
              "<mn>2</mn><mo>+</mo><mn>1</mn><mo>+</mo><mn>3</mn><mo>+</mo><mn>1</mn><mo>=</mo><mn>7</mn>",
              "<mn>4</mn><mo>×</mo><mn>7</mn><mo>=</mo><mn>28</mn>"
            ],
            "showOnlyStepMath": true
          },
          {
            "title": {
              "ko": "이미 주어진 수를 빼기",
              "en": "Subtract the numbers already supplied",
              "zh-Hans": "减去已有拼片的总和"
            },
            "text": {
              "ko": "세 조각의 숫자 합은 7, 8, 8입니다. 따라서 나머지 세 수의 합은 5입니다. 보기 중 1·1·3만 합이 5입니다.",
              "en": "The three supplied pieces total 7, 8 and 8. The missing piece must add to 5. Only 1, 1 and 3 has that sum.",
              "zh-Hans": "已有三块拼片的数和分别为7、8、8。缺失拼片的和应为5，只有1、1、3符合。"
            },
            "crop": [
              56.06,
              725.97,
              486.14,
              29.54
            ],
            "marks": [
              "M80.41 729.66 L129.1 729.66 L129.1 751.08 L80.41 751.08 L80.41 729.66"
            ],
            "math": [
              "<mn>28</mn><mo>−</mo><mo>(</mo><mn>7</mn><mo>+</mo><mn>8</mn><mo>+</mo><mn>8</mn><mo>)</mo><mo>=</mo><mn>5</mn>"
            ],
            "showOnlyStepMath": true
          }
        ]
      }
    },
    {
      "sourceConcepts": [
        "equal-triangle-base-height"
      ],
      "domain": "geometry",
      "title": {
        "ko": "같은 삼각형을 더해 넓이 비교하기",
        "en": "Add a shared triangle to compare areas",
        "zh-Hans": "加上同一三角形来比较面积"
      },
      "hint": {
        "ko": "위쪽의 색칠하지 않은 삼각형을 두 부분에 한 번씩 합쳐 보세요.",
        "en": "Add the unshaded top triangle to each shaded part in turn.",
        "zh-Hans": "分别把上方未涂色的三角形加到两块阴影上。"
      },
      "prompt": {
        "ko": "밑변이 같은 8 cm이고 높이가 모두 5 cm인 두 삼각형이 겹쳐 있습니다. 겹친 부분이 6 cm²일 때 각 삼각형에서 겹치지 않은 넓이는 몇 cm²인가요?",
        "en": "Two triangles with the same 8 cm base and height 5 cm overlap. The overlap has area 6 cm². Find the nonoverlapping area of either triangle.",
        "zh-Hans": "两个三角形共用8厘米的底，各自高5厘米，重叠的面积是6平方厘米。任一个三角形不重叠的面积是多少？"
      },
      "answer": 14,
      "solution": {
        "ko": "두 삼각형은 각각 넓이가 20 cm²이므로 공통 부분을 빼면 각각 14 cm²입니다.",
        "en": "Each triangle has area 20 cm². Subtract the common 6 cm² to get 14 cm².",
        "zh-Hans": "每个三角形面积20平方厘米，减去公共的6平方厘米，各余14平方厘米。"
      },
      "source": {
        "page": 4,
        "answer": "A",
        "crop": [
          34.67,
          46.53,
          533.35,
          105.61
        ],
        "steps": [
          {
            "title": {
              "ko": "같은 위쪽 밑변 만들기",
              "en": "Find the same top base in both totals",
              "zh-Hans": "找出相加后的共同上底"
            },
            "text": {
              "ko": "위쪽 빈 삼각형을 A에 보태면 왼쪽 아래 꼭짓점을 향하는 큰 삼각형이 됩니다. B에 보태면 오른쪽 아래를 향합니다. 두 큰 삼각형은 윗변의 같은 선분을 밑변으로 씁니다.",
              "en": "Adding the top triangle to A gives a triangle with its third vertex at the bottom left. Adding it to B gives one with its third vertex at the bottom right. Their top bases coincide.",
              "zh-Hans": "给A加上上方空白三角形，第三个顶点在左下角；给B加上相同三角形，第三个顶点在右下角。两个大三角形共用上方同一底边。"
            },
            "crop": [
              498.68,
              46.53,
              69.34,
              70.9
            ],
            "marks": [
              "M507.53 53.17 L546.63 53.17",
              "M507.53 53.17 L528.93 73.85 L546.63 53.17"
            ],
            "math": [],
            "showOnlyStepMath": true
          },
          {
            "title": {
              "ko": "높이도 같으므로 차는 0",
              "en": "Equal heights give an area difference of zero",
              "zh-Hans": "高也相同，面积差为零"
            },
            "text": {
              "ko": "두 꼭짓점은 같은 아래 변 위에 있어 윗변까지의 높이가 같습니다. 큰 두 삼각형의 넓이가 같으니 각각에서 같은 빈 삼각형을 빼도 차는 0입니다.",
              "en": "The bottom vertices lie on the same line parallel to the base, so the heights agree. Removing the same top triangle from their equal areas leaves a difference of zero.",
              "zh-Hans": "两个底端顶点都在同一条平行于底边的直线上，高相等。两大面积相等，各减去同一个空白三角形后，面积差仍为零。"
            },
            "crop": [
              498.68,
              46.53,
              69.34,
              70.9
            ],
            "marks": [
              "M507.53 53.17 L507.53 103.39",
              "M507.53 103.39 L557.7 103.39",
              "M546.63 53.17 L546.63 103.39"
            ],
            "math": [
              "<mi>A</mi><mo>−</mo><mi>B</mi><mo>=</mo><mn>0</mn>"
            ],
            "showOnlyStepMath": true
          }
        ]
      }
    },
    {
      "sourceConcepts": [
        "range-and-parity"
      ],
      "domain": "number",
      "title": {
        "ko": "범위와 홀짝으로 날짜 수 정하기",
        "en": "Use bounds and parity to find the number of days",
        "zh-Hans": "用范围与奇偶性确定天数"
      },
      "hint": {
        "ko": "매일 5마리 또는 7마리를 먹으면 합의 홀짝이 어떻게 될까요?",
        "en": "How does adding 5 or 7 each day affect the parity of the total?",
        "zh-Hans": "每天吃5条或7条，合计的奇偶性与天数有什么关系？"
      },
      "prompt": {
        "ko": "두 아이에게 날마다 구슬 12개를 5개와 7개로 나눠 줍니다. 어느 아이가 지금까지 30개를 받았다면 다른 아이는 몇 개 받았나요?",
        "en": "Two children share 12 marbles each day, taking five and seven in either order. If one has received 30 altogether, how many did the other receive?",
        "zh-Hans": "两个孩子每天分12颗弹珠，每天一人5颗、一人7颗。一个孩子共得30颗，另一个共得多少颗？"
      },
      "answer": 42,
      "solution": {
        "ko": "나흘이면 최대 28개, 일곱 날이면 최소 35개입니다. 30은 짝수이므로 엿새입니다. 72−30=42입니다.",
        "en": "Four days allow at most 28, and seven give at least 35. An even total selects six days. Then 72−30=42.",
        "zh-Hans": "四天最多28颗，七天至少35颗，只可能五天或六天。30是偶数，所以为六天。72−30=42。"
      },
      "source": {
        "page": 4,
        "answer": "D",
        "crop": [
          34.67,
          168.38,
          533.35,
          110.78
        ],
        "steps": [
          {
            "title": {
              "ko": "가능한 날은 7일 또는 8일",
              "en": "Narrow the time to seven or eight days",
              "zh-Hans": "天数只能是七天或八天"
            },
            "text": {
              "ko": "6일에는 최대 42마리여서 44마리가 될 수 없습니다. 9일에는 최소 45마리입니다. 따라서 7일과 8일만 가능합니다.",
              "en": "Six days allow at most 42 fish, while nine days require at least 45. Only seven or eight days fit 44.",
              "zh-Hans": "六天最多吃42条，九天至少吃45条，所以只可能是七天或八天。"
            },
            "crop": [
              56.8,
              167.65,
              511.96,
              46.53
            ],
            "marks": [
              "M62.7 197.93 L549.58 197.93"
            ],
            "math": [
              "<mn>6</mn><mo>×</mo><mn>7</mn><mo>=</mo><mn>42</mn>",
              "<mn>9</mn><mo>×</mo><mn>5</mn><mo>=</mo><mn>45</mn>"
            ],
            "showOnlyStepMath": true
          },
          {
            "title": {
              "ko": "짝수 합이 되는 8일 선택하기",
              "en": "Even total means eight days",
              "zh-Hans": "总数是偶数，所以是八天"
            },
            "text": {
              "ko": "날마다 홀수 마리를 먹었습니다. 합 44가 짝수이므로 날짜 수도 짝수인 8일입니다. 모두 96마리 중 44마리를 빼면 다른 한 마리는 52마리를 먹었습니다.",
              "en": "Each day adds an odd number. An even total of 44 requires an even number of days, which is eight. The other chick ate 96−44=52 fish.",
              "zh-Hans": "每天吃的条数都是奇数。总数44是偶数，因此只能是八天。两只共96条，另一只吃了96−44=52条。"
            },
            "crop": [
              56.06,
              259.22,
              346.72,
              20.68
            ],
            "marks": [
              "M280.32 259.96 L325.32 259.96 L325.32 279.16 L280.32 279.16 L280.32 259.96"
            ],
            "math": [
              "<mn>8</mn><mo>×</mo><mn>12</mn><mo>−</mo><mn>44</mn><mo>=</mo><mn>52</mn>"
            ],
            "showOnlyStepMath": true
          }
        ]
      }
    },
    {
      "sourceConcepts": [
        "cube-layers-with-shared-neighbours"
      ],
      "domain": "geometry",
      "title": {
        "ko": "겹치는 자리를 빼고 쌓기나무 세기",
        "en": "Count a new cube layer without duplicates",
        "zh-Hans": "数一层新方块并排除重复位置"
      },
      "hint": {
        "ko": "중심에서 한 축으로 두 칸 간 자리와 두 방향으로 한 칸씩 간 자리를 구별하세요.",
        "en": "Separate cubes two moves along one axis from cubes one move along each of two axes.",
        "zh-Hans": "区分沿一条轴走两格的位置与沿两条轴各走一格的位置。"
      },
      "prompt": {
        "ko": "정사각형 한 칸의 네 변에 같은 칸을 붙여 십자 모양을 만들었습니다. 이 십자의 바깥 변에 붙는 빈칸을 겹치지 않게 모두 채우려면 몇 칸이 필요한가요?",
        "en": "A plus-shaped piece is made of a centre square and its four edge neighbours. How many distinct blank squares share an edge with this piece?",
        "zh-Hans": "中心方格的四边各添一格，组成十字形。与这个十字形至少共一条边的空白格有多少个？"
      },
      "answer": 8,
      "solution": {
        "ko": "네 방향의 바깥쪽 끝 네 칸과 대각선 쪽 네 칸을 더하면 8칸입니다.",
        "en": "There are four positions straight out and four diagonal positions, giving eight.",
        "zh-Hans": "四个方向的外端有四格，四个斜角方向各有一格，共八格。"
      },
      "source": {
        "page": 4,
        "answer": "A",
        "crop": [
          34.67,
          290.24,
          530.4,
          163.21
        ],
        "steps": [
          {
            "title": {
              "ko": "한 방향 끝의 새 칸 여섯 개",
              "en": "Six new positions straight out from the centre",
              "zh-Hans": "中心六个方向的外端各一格"
            },
            "text": {
              "ko": "처음 모양의 중심에서 위·아래·왼쪽·오른쪽·앞·뒤로 두 칸 떨어진 자리는 여섯 곳입니다. 여기에 정육면체를 하나씩 붙입니다.",
              "en": "There are six positions two moves from the centre in a single direction: up, down, left, right, front and back.",
              "zh-Hans": "从中心向上、下、左、右、前、后各走两格，六个方向各添一块。"
            },
            "crop": [
              475.08,
              318.3,
              89.26,
              87.88
            ],
            "marks": [
              "M504.58 321.26 L536.3 321.26 L536.3 353.02 L504.58 353.02 L504.58 321.26",
              "M528.19 350.06 L558.44 350.06 L558.44 384.03 L528.19 384.03 L528.19 350.06"
            ],
            "math": [
              "<mn>6</mn>"
            ],
            "showOnlyStepMath": true
          },
          {
            "title": {
              "ko": "두 방향이 만나는 자리 열두 개",
              "en": "Twelve shared corner positions",
              "zh-Hans": "两个方向相遇的位置有十二处"
            },
            "text": {
              "ko": "나머지 새 칸은 두 축에서 한 칸씩 움직인 곳입니다. 축을 두 개 고르는 방법은 세 가지, 각 축의 방향은 두 가지씩입니다. 겹쳐 붙는 칸을 한 번씩만 세면 6+12=18개입니다.",
              "en": "The other cubes are one move along each of two axes. There are three pairs of axes and four sign choices per pair. Counting each shared position once gives 6+12=18.",
              "zh-Hans": "其余方块位于两条轴各走一格的位置。轴的配对有三种，每对有四种方向组合。共享位置只计一次，总数6+12=18。"
            },
            "crop": [
              56.06,
              433.51,
              345.24,
              20.68
            ],
            "marks": [
              "M58.28 434.99 L94.42 434.99 L94.42 452.72 L58.28 452.72 L58.28 434.99"
            ],
            "math": [
              "<mn>6</mn><mo>+</mo><mn>3</mn><mo>×</mo><mn>2</mn><mo>×</mo><mn>2</mn><mo>=</mo><mn>18</mn>"
            ],
            "showOnlyStepMath": true
          }
        ]
      }
    },
    {
      "sourceConcepts": [
        "reverse-trip-step-lengths"
      ],
      "domain": "number",
      "title": {
        "ko": "같은 거리를 이동할 때 걸음 수의 비",
        "en": "Compare step counts over equal distances",
        "zh-Hans": "比较同程的步数比"
      },
      "hint": {
        "ko": "내리막 한 번과 같은 거리를 오르려면 몇 번 뛰어야 하나요?",
        "en": "How many uphill jumps cover the distance of one downhill jump?",
        "zh-Hans": "向上跳几次才等于向下跳一次的距离？"
      },
      "prompt": {
        "ko": "오를 때 한 걸음은 2 m, 같은 길로 내려올 때 한 걸음은 8 m입니다. 왕복 60걸음을 걸었으면 전체 이동 거리는 몇 m인가요?",
        "en": "Walk 2 m per uphill step and 8 m per downhill step on the same route. There are 60 steps in all. Find the total distance in metres.",
        "zh-Hans": "上坡每步2米，沿原路下坡每步8米。往返共60步。总路程是多少米？"
      },
      "answer": 192,
      "solution": {
        "ko": "오르는 네 걸음과 내려오는 한 걸음씩 묶으면 다섯 걸음에 16 m입니다. 12묶음이므로 192 m입니다.",
        "en": "Four uphill steps and one downhill step cover 16 m in five steps. Twelve groups give 192 m.",
        "zh-Hans": "上坡四步与下坡一步组成五步一组，共16米。12组得到192米。"
      },
      "source": {
        "page": 4,
        "answer": "D",
        "crop": [
          34.67,
          465.27,
          530.4,
          119.64
        ],
        "steps": [
          {
            "title": {
              "ko": "오를 때 세 번, 내려올 때 한 번을 한 묶음으로",
              "en": "Group three uphill jumps with one downhill jump",
              "zh-Hans": "把三次上跳与一次下跳配成一组"
            },
            "text": {
              "ko": "같은 3 m를 오를 때는 세 번, 내려올 때는 한 번 뜁니다. 한 묶음은 네 번의 점프이고 이동 거리는 왕복 6 m입니다.",
              "en": "For the same 3 m, there are three uphill jumps and one downhill jump. Each group has four jumps and covers 6 m in total.",
              "zh-Hans": "同样的3米，上坡跳三次，下坡跳一次。一组有四次跳跃，来回共6米。"
            },
            "crop": [
              57.54,
              465.27,
              509.75,
              42.1
            ],
            "marks": [
              "M61.97 507.37 L551.8 507.37"
            ],
            "math": [
              "<mn>3</mn><mo>+</mo><mn>1</mn><mo>=</mo><mn>4</mn>",
              "<mn>3</mn><mo>+</mo><mn>3</mn><mo>=</mo><mn>6</mn>"
            ],
            "showOnlyStepMath": true
          },
          {
            "title": {
              "ko": "네 번의 묶음 수 구하기",
              "en": "Count the four-jump groups",
              "zh-Hans": "数出四次一组的组数"
            },
            "text": {
              "ko": "2024번은 506묶음입니다. 506에 6 m를 곱하면 3036 m입니다.",
              "en": "There are 506 groups in 2024 jumps. Multiply by 6 m to get 3036 m.",
              "zh-Hans": "2024次共有506组。乘每组6米，得到3036米。"
            },
            "crop": [
              56.06,
              564.97,
              348.93,
              21.42
            ],
            "marks": [
              "M284.01 565.71 L336.39 565.71 L336.39 584.91 L284.01 584.91 L284.01 565.71"
            ],
            "math": [
              "<mn>2024</mn><mo>÷</mo><mn>4</mn><mo>×</mo><mn>6</mn><mo>=</mo><mn>3036</mn>"
            ],
            "showOnlyStepMath": true
          }
        ]
      }
    },
    {
      "sourceConcepts": [
        "opposite-perimeter-sums"
      ],
      "domain": "geometry",
      "title": {
        "ko": "네 직사각형의 둘레 사이 관계",
        "en": "Relate the perimeters of four rectangles",
        "zh-Hans": "找出四个长方形的周长关系"
      },
      "hint": {
        "ko": "대각선으로 마주 보는 두 직사각형의 변을 모두 더해 보세요.",
        "en": "Add all sides of opposite rectangles along a diagonal.",
        "zh-Hans": "把沿对角线相对的两个长方形的边长相加。"
      },
      "prompt": {
        "ko": "큰 직사각형을 가로 한 번, 세로 한 번 잘랐습니다. 오른쪽 위, 왼쪽 아래, 오른쪽 아래 작은 직사각형의 둘레가 각각 18, 22, 28입니다. 왼쪽 위의 둘레는 얼마인가요?",
        "en": "Cut a rectangle with one horizontal and one vertical line. The top-right, bottom-left and bottom-right perimeters are 18, 22 and 28. Find the top-left perimeter.",
        "zh-Hans": "沿横向和纵向各切一刀，把长方形分为四个小长方形。右上、左下、右下周长依次是18、22、28，求左上周长。"
      },
      "answer": 12,
      "solution": {
        "ko": "대각선 방향으로 두 둘레의 합이 같으므로 18+22−28=12입니다.",
        "en": "The diagonal pairs have equal total perimeters, so 18+22−28=12.",
        "zh-Hans": "对角两块的周长和相等，故18+22−28=12。"
      },
      "source": {
        "page": 4,
        "answer": "B",
        "crop": [
          34.67,
          595.25,
          531.14,
          103.39
        ],
        "steps": [
          {
            "title": {
              "ko": "서로 마주 보는 두 둘레의 합",
              "en": "Add the perimeters in each opposite pair",
              "zh-Hans": "求每对相对周长的和"
            },
            "text": {
              "ko": "대각선 방향으로 두 직사각형을 고르면 가로 길이 두 종류와 세로 길이 두 종류를 각각 한 번씩 고릅니다. 각 길이가 둘레에 두 번씩 들어가므로 두 대각선의 둘레 합은 같습니다.",
              "en": "Along either diagonal, the two rectangles use both widths and both heights. Their combined perimeter doubles those same four lengths, so the two diagonal totals agree.",
              "zh-Hans": "无论选择哪条对角线上的两个长方形，都各取两种宽和两种高。周长把这四种长度各计两次，因此两条对角线的周长和相等。"
            },
            "crop": [
              466.96,
              599.68,
              79.67,
              101.92
            ],
            "marks": [
              "M472.86 604.11 L493.52 604.11 L493.52 633.66 L472.86 633.66 L472.86 604.11",
              "M497.21 638.09 L540.73 638.09 L540.73 694.95 L497.21 694.95 L497.21 638.09"
            ],
            "math": [],
            "showOnlyStepMath": true
          },
          {
            "title": {
              "ko": "둘레가 알려진 값 넣기",
              "en": "Substitute the known perimeters",
              "zh-Hans": "代入已知周长"
            },
            "text": {
              "ko": "빈칸과 24를 더한 값은 16과 18의 합입니다. 따라서 빈칸의 둘레는 10입니다.",
              "en": "The missing perimeter plus 24 equals 16+18. The missing perimeter is 10.",
              "zh-Hans": "所求周长加24等于16+18，所以缺失的周长为10。"
            },
            "crop": [
              466.96,
              599.68,
              79.67,
              101.92
            ],
            "marks": [
              "M497.21 604.85 L540.73 604.85 L540.73 632.92 L497.21 632.92 L497.21 604.85",
              "M472.86 638.09 L493.52 638.09 L493.52 694.95 L472.86 694.95 L472.86 638.09"
            ],
            "math": [
              "<mn>16</mn><mo>+</mo><mn>18</mn><mo>−</mo><mn>24</mn><mo>=</mo><mn>10</mn>"
            ],
            "showOnlyStepMath": true
          }
        ]
      }
    },
    {
      "sourceConcepts": [
        "constant-dry-mass"
      ],
      "domain": "number",
      "title": {
        "ko": "변하지 않는 양으로 백분율 구하기",
        "en": "Use the mass that does not change",
        "zh-Hans": "用不变的质量计算百分率"
      },
      "hint": {
        "ko": "말리기 전후에 변하지 않는 것은 무엇인가요?",
        "en": "Which part has the same mass before and after drying?",
        "zh-Hans": "干燥前后哪部分质量保持不变？"
      },
      "prompt": {
        "ko": "과일의 처음 무게 중 70%가 물입니다. 물만 증발한 뒤 남은 것 중 40%가 물이라면, 전체 무게는 몇 % 줄었나요?",
        "en": "Fruit begins at 70% water. After only water evaporates, the remaining fruit is 40% water. What percentage of its original mass was lost?",
        "zh-Hans": "水果原来含水70%。只蒸发水分后，剩余部分含水40%。总质量减少了原来的百分之几？"
      },
      "answer": 50,
      "solution": {
        "ko": "처음 100 g이면 건조한 부분은 30 g입니다. 이 양이 나중의 60%이므로 나중은 50 g, 감소율은 50%입니다.",
        "en": "From 100 g, the unchanged dry part is 30 g. It is now 60% of the total, so 50 g remains and 50% was lost.",
        "zh-Hans": "若原有100克，干物质30克不变。它占后来总质量的60%，所以后来有50克，减少50%。"
      },
      "source": {
        "page": 4,
        "answer": "C",
        "crop": [
          34.67,
          700.86,
          532.62,
          87.88
        ],
        "steps": [
          {
            "title": {
              "ko": "물 이외의 무게 찾기",
              "en": "Find the mass apart from water",
              "zh-Hans": "求除水以外的质量"
            },
            "text": {
              "ko": "생버섯을 100 g으로 잡으면 물은 80 g, 물 이외의 부분은 20 g입니다. 물만 빠져나가므로 말린 뒤에도 이 20 g은 그대로입니다.",
              "en": "Start with 100 g of fresh mushrooms: 80 g water and 20 g dry matter. Drying removes water, so the 20 g stays the same.",
              "zh-Hans": "把鲜蘑菇取作100克，水80克、干物质20克。干燥只去掉水，干物质仍是20克。"
            },
            "crop": [
              56.06,
              700.86,
              510.49,
              31.76
            ],
            "marks": [
              "M61.97 716.37 L538.52 716.37"
            ],
            "math": [
              "<mn>100</mn><mo>−</mo><mn>80</mn><mo>=</mo><mn>20</mn>"
            ],
            "showOnlyStepMath": true
          },
          {
            "title": {
              "ko": "20 g이 말린 것의 80%임을 이용",
              "en": "Use that 20 g is 80% of the dried mass",
              "zh-Hans": "用20克占干后质量的80%"
            },
            "text": {
              "ko": "말린 것은 물이 20%이므로 건조한 부분 20 g이 전체의 80%입니다. 말린 것의 무게는 25 g입니다. 처음 100 g보다 75% 줄었습니다.",
              "en": "Water is now 20%, so the 20 g of dry matter is 80% of the new total. The total is 25 g, a decrease of 75%.",
              "zh-Hans": "干后含水20%，干物质20克占总质量80%。总质量是25克，比原来减少75%。"
            },
            "crop": [
              56.06,
              768.81,
              348.19,
              19.94
            ],
            "marks": [
              "M211.72 769.54 L247.13 769.54 L247.13 786.53 L211.72 786.53 L211.72 769.54"
            ],
            "math": [
              "<mn>20</mn><mo>÷</mo><mfrac><mn>80</mn><mn>100</mn></mfrac><mo>=</mo><mn>25</mn>",
              "<mn>100</mn><mo>−</mo><mn>25</mn><mo>=</mo><mn>75</mn>"
            ],
            "showOnlyStepMath": true
          }
        ]
      }
    },
    {
      "sourceConcepts": [
        "double-counting-shared-edges"
      ],
      "domain": "counting",
      "title": {
        "ko": "같은 맞닿는 변을 두 가지 방법으로 세기",
        "en": "Count the shared edges in two ways",
        "zh-Hans": "用两种方法数相接的边"
      },
      "hint": {
        "ko": "삼각형 한 개는 육각형 몇 개와 변을 나누나요?",
        "en": "How many hexagons meet one triangle along an edge?",
        "zh-Hans": "一个三角形与几个六边形共边？"
      },
      "prompt": {
        "ko": "반복 무늬 안쪽에서 육각형 하나는 삼각형 6개와, 삼각형 하나는 육각형 3개와 변을 나눕니다. 경계를 무시할 때 육각형 24개에 대응하는 삼각형은 몇 개인가요?",
        "en": "In a repeating tiling, each hexagon shares sides with six triangles and each triangle with three hexagons. Ignoring boundary effects, how many triangles correspond to 24 hexagons?",
        "zh-Hans": "重复铺砖图案中，每个六边形与六个三角形共边，每个三角形与三个六边形共边。忽略边缘，24个六边形对应多少个三角形？"
      },
      "answer": 48,
      "solution": {
        "ko": "맞닿는 변은 24×6개이고 삼각형 하나마다 세 변이므로 48개입니다.",
        "en": "There are 24×6 shared sides, three per triangle, giving 48.",
        "zh-Hans": "共边数为24×6，每个三角形贡献三条，所以有48个。"
      },
      "source": {
        "page": 5,
        "answer": "D",
        "crop": [
          34.67,
          59.08,
          534.83,
          180.2
        ],
        "steps": [
          {
            "title": {
              "ko": "육각형 쪽에서 맞닿는 변 세기",
              "en": "Count from the hexagons",
              "zh-Hans": "从六边形一侧计数"
            },
            "text": {
              "ko": "반복되는 내부 무늬에서 육각형 하나의 여섯 변에는 각각 삼각형이 닿습니다. 육각형 3000개에 대해 이런 맞닿는 변은 약 18000개입니다.",
              "en": "Inside the repeating pattern, each hexagon meets a triangle along each of its six sides. For 3000 hexagons that accounts for about 18000 shared sides.",
              "zh-Hans": "在重复图案内部，每个六边形的六条边都与三角形相邻。3000个六边形约有18000条这样的公共边。"
            },
            "crop": [
              400.57,
              69.42,
              169.67,
              124.81
            ],
            "marks": [
              "M448.52 121.12 L472.12 121.12 L472.12 144.75 L448.52 144.75 L448.52 121.12",
              "M480.24 99.7 L500.9 99.7 L500.9 120.38 L480.24 120.38 L480.24 99.7"
            ],
            "math": [
              "<mn>3000</mn><mo>×</mo><mn>6</mn><mo>=</mo><mn>18000</mn>"
            ],
            "showOnlyStepMath": true
          },
          {
            "title": {
              "ko": "삼각형 한 개당 세 번 센 것을 바로잡기",
              "en": "Correct for counting each triangle three times",
              "zh-Hans": "修正每个三角形被数三次的问题"
            },
            "text": {
              "ko": "삼각형은 세 변에서 육각형과 닿아 한 개가 세 번씩 셈에 들어갔습니다. 18000을 3으로 나누면 경계 부분을 제외한 근삿값 6000개입니다.",
              "en": "Each triangle touches hexagons on all three sides and was counted three times. Divide by three to get about 6000, ignoring the boundary effects.",
              "zh-Hans": "每个三角形的三条边都与六边形相邻，因此被计了三次。18000除以3，忽略边缘影响，约有6000个。"
            },
            "crop": [
              400.57,
              69.42,
              169.67,
              124.81
            ],
            "marks": [
              "M467.7 97.49 L480.98 120.38 L456.63 120.38 L467.7 97.49"
            ],
            "math": [
              "<mn>18000</mn><mo>÷</mo><mn>3</mn><mo>=</mo><mn>6000</mn>"
            ],
            "showOnlyStepMath": true
          }
        ]
      }
    },
    {
      "sourceConcepts": [
        "disjoint-number-pairs"
      ],
      "domain": "counting",
      "title": {
        "ko": "수의 중복을 막으며 카드 짝 정하기",
        "en": "Choose number pairs without reusing a card",
        "zh-Hans": "配对时避免重复使用数字"
      },
      "hint": {
        "ko": "두 수의 곱이 18인 후보부터 적어 보세요.",
        "en": "Start by listing the pairs with product 18.",
        "zh-Hans": "先列出乘积为18的数对。"
      },
      "prompt": {
        "ko": "1~7 카드에서 가는 합이 3인 두 장, 나는 곱이 15인 두 장, 다는 차가 1인 두 장을 골랐습니다. 아무도 같은 카드를 다시 쓰지 않았습니다. 남은 카드는 무엇인가요?",
        "en": "From cards 1 to 7, A takes a pair with sum 3, B a pair with product 15, and C a pair with difference 1. No card is reused. Which card remains?",
        "zh-Hans": "1至7的牌中，甲取两张和为3的，乙取两张积为15的，丙取两张差为1的。牌不能重复使用。还剩哪张？"
      },
      "answer": 4,
      "solution": {
        "ko": "가는 (1,2), 나는 (3,5)입니다. 남은 4,6,7 중 다는 (6,7)을 쓰므로 4가 남습니다.",
        "en": "A takes (1,2) and B (3,5). Among 4, 6 and 7, C needs (6,7), leaving 4.",
        "zh-Hans": "甲取（1，2），乙取（3，5）。剩下4、6、7，丙只能取（6，7），余4。"
      },
      "source": {
        "page": 5,
        "answer": "E",
        "crop": [
          34.67,
          247.41,
          535.57,
          152.87
        ],
        "steps": [
          {
            "title": {
              "ko": "첫 번째 조건으로 두 갈래 만들기",
              "en": "Split into two cases using the first clue",
              "zh-Hans": "用第一条条件分两个情况"
            },
            "text": {
              "ko": "알렉사의 합이 6인 후보는 (1,5), (2,4)입니다. (2,4)를 가져가면 클라라는 (3,6)만 남고, 2·4·3·6이 이미 쓰여 디미트라가 두 배인 짝을 만들 수 없습니다.",
              "en": "Alexa’s sum of six gives (1,5) or (2,4). If she takes (2,4), Clara must take (3,6). Those four used numbers eliminate every doubling pair for Dimitra.",
              "zh-Hans": "阿莱克萨的和为6，只能取（1，5）或（2，4）。若取（2，4），克拉拉只能取（3，6）。这些数用掉以后，迪米特拉无法取得倍数对。"
            },
            "crop": [
              56.06,
              251.1,
              514.17,
              55.39
            ],
            "marks": [
              "M61.97 276.95 L554.75 276.95"
            ],
            "math": [],
            "showOnlyStepMath": true
          },
          {
            "title": {
              "ko": "남은 조건을 차례로 적용하기",
              "en": "Apply the remaining clues in sequence",
              "zh-Hans": "依次应用剩余条件"
            },
            "text": {
              "ko": "알렉사는 (1,5)입니다. 클라라가 (2,9)를 쓰면 차가 5인 후보는 (3,8)뿐인데 두 배 짝이 남지 않습니다. 따라서 (3,6)을 씁니다. 디미트라 (4,8), 바실리스 (2,7)가 남고 9는 쓰이지 않습니다.",
              "en": "Alexa has (1,5). If Clara took (2,9), Vasilis would need (3,8), leaving no doubling pair. So Clara has (3,6), Dimitra (4,8), and Vasilis (2,7). The unused card is 9.",
              "zh-Hans": "阿莱克萨取（1，5）。若克拉拉取（2，9），瓦西利斯只能取（3，8），剩下的数无法组成倍数对。因此克拉拉取（3，6），迪米特拉取（4，8），瓦西利斯取（2，7）。未使用的是9。"
            },
            "crop": [
              56.06,
              381.08,
              348.93,
              19.94
            ],
            "marks": [
              "M354.09 382.56 L390.24 382.56 L390.24 400.28 L354.09 400.28 L354.09 382.56"
            ],
            "math": [],
            "showOnlyStepMath": true
          }
        ]
      }
    },
    {
      "sourceConcepts": [
        "seven-segment-counts"
      ],
      "domain": "counting",
      "title": {
        "ko": "가로 획과 세로 획을 나눠 세기",
        "en": "Count horizontal and vertical segments separately",
        "zh-Hans": "分别数横线段与竖线段"
      },
      "hint": {
        "ko": "가로 획 세 수의 합이 5가 되는 경우를 먼저 나누세요.",
        "en": "First list the ways the three horizontal counts can total five.",
        "zh-Hans": "先列出三个横段数相加为5的情况。"
      },
      "prompt": {
        "ko": "표준 7획 전광판에서 세 숫자의 가로 획이 6개, 세로 획이 11개입니다. 숫자는 서로 다릅니다. 세 숫자의 합은 얼마인가요?",
        "en": "On a standard seven-segment display, three different digits use six horizontal and eleven vertical segments in total. Find their sum.",
        "zh-Hans": "标准七段数码显示中，三个不同数字共用六条横线段、十一条竖线段。求三数之和。"
      },
      "answer": 12,
      "solution": {
        "ko": "세로 열한 획은 4·4·3만 가능합니다. 세로 네 획인 0과 8의 가로 획은 합이 5입니다. 가로 한 획·세로 세 획인 4를 더하면 합은 12입니다.",
        "en": "Eleven vertical segments forces counts 4,4,3. The 0 and 8 provide five horizontals. Digit 4 adds the one horizontal and three vertical segments needed, giving sum 12.",
        "zh-Hans": "十一条竖段只能是4、4、3。0与8合计五个横段，所缺的一横三竖来自4。三数之和为12。"
      },
      "source": {
        "page": 5,
        "answer": "A",
        "crop": [
          34.67,
          408.41,
          535.57,
          180.94
        ],
        "steps": [
          {
            "title": {
              "ko": "가로 획 개수로 나누기",
              "en": "Group the digits by horizontal count",
              "zh-Hans": "按横段数分类"
            },
            "text": {
              "ko": "가로 획의 합 5는 3·2·0, 3·1·1, 2·2·1 중 하나입니다. 가로 두 획인 숫자는 0뿐이라 2·2·1은 불가능합니다.",
              "en": "The horizontal counts can only be 3,2,0 or 3,1,1 or 2,2,1. Only the digit 0 uses two horizontal segments, so the third pattern would repeat a digit.",
              "zh-Hans": "横段总数5只能分为3、2、0或3、1、1或2、2、1。只有数字0有两个横段，最后一种情况会重复用0。"
            },
            "crop": [
              155.65,
              500.72,
              265.57,
              52.44
            ],
            "marks": [
              "M163.03 505.89 L187.37 505.89 L187.37 547.99 L163.03 547.99 L163.03 505.89",
              "M187.37 505.89 L211.72 505.89 L211.72 547.99 L187.37 547.99 L187.37 505.89"
            ],
            "math": [],
            "showOnlyStepMath": true
          },
          {
            "title": {
              "ko": "세로 열 획에 맞는 수 찾기",
              "en": "Use the total of ten vertical segments",
              "zh-Hans": "用竖段总数10筛选"
            },
            "text": {
              "ko": "가로 한 획인 4와 7의 세로 획은 모두 5개입니다. 한 숫자에 세로 5개를 더할 수 없어 3·1·1도 불가능합니다. 3·2·0에서 0과 1의 세로 획은 6개이므로 세로 네 획, 가로 세 획인 8을 고릅니다. 합은 9입니다.",
              "en": "Digits 4 and 7, the one-horizontal choices, use five vertical segments together. No digit supplies five more, so reject 3,1,1. In 3,2,0 the 0 and 1 use six vertical segments. Digit 8 supplies four vertical and three horizontal segments, and the sum is 9.",
              "zh-Hans": "一条横段的4和7共用五条竖段。没有一个数字能再贡献五条，排除3、1、1。3、2、0中，0与1共六条竖段，需选有四竖三横的8。三数之和为9。"
            },
            "crop": [
              155.65,
              500.72,
              265.57,
              52.44
            ],
            "marks": [
              "M367.37 505.89 L386.55 505.89 L386.55 547.99 L367.37 547.99 L367.37 505.89"
            ],
            "math": [
              "<mn>0</mn><mo>+</mo><mn>1</mn><mo>+</mo><mn>8</mn><mo>=</mo><mn>9</mn>"
            ],
            "showOnlyStepMath": true
          }
        ]
      }
    },
    {
      "sourceConcepts": [
        "exactly-one-reflection-axis"
      ],
      "domain": "geometry",
      "title": {
        "ko": "대칭축 후보마다 필요한 칸 찾기",
        "en": "Find the required cells for each symmetry axis",
        "zh-Hans": "按每条候选对称轴找出必填方格"
      },
      "hint": {
        "ko": "정사각형의 대칭축 네 개를 하나씩 살피세요.",
        "en": "Check the four possible axes of the square one by one.",
        "zh-Hans": "逐一检查正方形可能的四条对称轴。"
      },
      "prompt": {
        "ko": "3×3 표의 맨 위 가운데 칸과 정중앙이 칠해져 있습니다. 빈칸 하나를 더 칠해 대칭축이 정확히 하나가 되게 하는 방법은 몇 가지인가요?",
        "en": "In a 3×3 grid, the top-middle and centre cells are shaded. How many ways can you shade one more cell to give exactly one reflection axis?",
        "zh-Hans": "3×3网格中最上方中间格和正中心格已涂色。再涂一格，使图案恰有一条对称轴，有多少种方法？"
      },
      "answer": 2,
      "solution": {
        "ko": "가운데 행의 왼쪽 끝이나 오른쪽 끝을 칠하면 대각선 대칭축 하나가 생깁니다. 아래 가운데를 칠하면 가로축과 세로축이 둘 다 생깁니다.",
        "en": "Shading the left or right end of the middle row gives a single diagonal axis. Shading bottom-middle would give both horizontal and vertical axes.",
        "zh-Hans": "涂中间行最左或最右格，各得到一条对角线对称轴。若涂最下方中间格，会同时得到横轴和竖轴。"
      },
      "source": {
        "page": 5,
        "answer": "E",
        "crop": [
          34.67,
          598.21,
          535.57,
          112.99
        ],
        "steps": [
          {
            "title": {
              "ko": "주어진 칸 두 개의 대칭 위치 표시",
              "en": "Reflect the two existing cells",
              "zh-Hans": "标出已有两格的对称位置"
            },
            "text": {
              "ko": "가로축, 세로축, 왼쪽 위에서 오른쪽 아래로 가는 대각선에서는 이미 칠한 두 칸이 각각 다른 빈칸에 대응합니다. 그 두 빈칸을 칠하면 되므로 축마다 한 가지입니다.",
              "en": "For the horizontal axis, vertical axis, and top-left to bottom-right diagonal, the two marked cells reflect to two distinct empty cells. Both must be shaded, giving one pattern per axis.",
              "zh-Hans": "关于横轴、竖轴及左上至右下的对角线，原有两格分别映到两个不同空格，必须都涂色，因此每轴一种。"
            },
            "crop": [
              472.86,
              599.68,
              95.9,
              93.05
            ],
            "marks": [
              "M480.24 646.21 L562.12 646.21",
              "M520.81 604.85 L520.81 688.31",
              "M480.24 604.85 L562.12 688.31"
            ],
            "math": [
              "<mn>1</mn><mo>+</mo><mn>1</mn><mo>+</mo><mn>1</mn><mo>=</mo><mn>3</mn>"
            ],
            "showOnlyStepMath": true
          },
          {
            "title": {
              "ko": "나머지 대각선의 축 위 칸 살피기",
              "en": "Check the cells on the other diagonal",
              "zh-Hans": "检查另一条对角线上的格子"
            },
            "text": {
              "ko": "오른쪽 위에서 왼쪽 아래로 가는 축 위에는 이미 칠한 칸이 하나 있습니다. 축 밖에 있는 칸의 짝을 먼저 칠한 뒤, 축 위 빈칸 세 개 중 하나를 고릅니다. 여섯 결과는 각각 적힌 축 하나만 가집니다.",
              "en": "On the top-right to bottom-left diagonal, one shaded cell is already on the axis. Shade the off-axis cell’s partner, then choose any of the other three cells on the axis. The six resulting patterns each have just their listed axis.",
              "zh-Hans": "关于右上至左下的对角线，已有一格在轴上。先涂上轴外那格的对称格，再从轴上三处空格任选一个。六种结果各自只有所对应的一条轴。"
            },
            "crop": [
              472.86,
              599.68,
              95.9,
              93.05
            ],
            "marks": [
              "M480.24 688.31 L562.12 604.85",
              "M542.94 647.69 L560.65 647.69 L560.65 666.15 L542.94 666.15 L542.94 647.69",
              "M548.85 615.19 L555.48 615.19",
              "M506.8 656.55 L514.17 656.55",
              "M486.88 677.23 L493.52 677.23"
            ],
            "math": [
              "<mn>3</mn><mo>+</mo><mn>3</mn><mo>=</mo><mn>6</mn>"
            ],
            "showOnlyStepMath": true
          }
        ]
      }
    },
    {
      "sourceConcepts": [
        "semicircle-diameters-in-a-rectangle"
      ],
      "domain": "geometry",
      "title": {
        "ko": "반원의 지름을 더해 직사각형 둘레 구하기",
        "en": "Use semicircle diameters to find the rectangle perimeter",
        "zh-Hans": "用半圆直径求长方形周长"
      },
      "hint": {
        "ko": "가장 큰 반원의 반지름은 직사각형의 높이와 같습니다.",
        "en": "The largest semicircle radius equals the rectangle height.",
        "zh-Hans": "最大半圆的半径等于长方形的高。"
      },
      "prompt": {
        "ko": "너비 60 cm인 직사각형의 아래 변을 세 맞닿은 반원의 지름이 채웁니다. 큰 반원은 윗변에 닿고 나머지 두 반원의 꼭대기는 윗변에서 4 cm, 8 cm 아래입니다. 둘레는 몇 cm인가요?",
        "en": "Three touching semicircles have diameters along the full width of a 60 cm rectangle. The largest touches the top edge; the other tops are 4 cm and 8 cm below it. Find the perimeter in cm.",
        "zh-Hans": "三个相切半圆的直径恰好铺满宽60厘米的长方形底边。最大半圆接触上边，其余两个最高点距上边4厘米、8厘米。求周长。"
      },
      "answer": 148,
      "solution": {
        "ko": "높이를 h라 하면 2(h+h−4+h−8)=60, 따라서 h=14입니다. 둘레는 148 cm입니다.",
        "en": "If the height is h, 2(h+h−4+h−8)=60, so h=14. The perimeter is 148 cm.",
        "zh-Hans": "设高为h，则2(h+h−4+h−8)=60，解得h=14厘米，周长148厘米。"
      },
      "source": {
        "page": 6,
        "answer": "B",
        "crop": [
          34.67,
          73.85,
          536.3,
          228.2
        ],
        "steps": [
          {
            "title": {
              "ko": "높이에서 5와 7을 빼 반지름 만들기",
              "en": "Write the smaller radii using the height",
              "zh-Hans": "用高表示另外两个半径"
            },
            "text": {
              "ko": "높이를 h cm라 하면 세 반지름은 h, h−5, h−7입니다. 세 반원은 같은 아래 변에 지름이 있고 서로 맞닿으므로 지름들의 합이 36 cm입니다.",
              "en": "If the height is h cm, the radii are h, h−5 and h−7. All diameters lie along the same bottom edge and fill it without gaps, so they total 36 cm.",
              "zh-Hans": "设高为h厘米，三个半径分别是h、h−5、h−7。直径都在下边上且没有间隔，三个直径之和是36厘米。"
            },
            "crop": [
              206.55,
              206.05,
              188.85,
              72.38
            ],
            "marks": [
              "M215.41 258.48 L215.41 211.96",
              "M334.18 211.96 L334.18 235.59",
              "M371.06 211.96 L371.06 242.98"
            ],
            "math": [
              "<mn>2</mn><mo>×</mo><mo>(</mo><mi>h</mi><mo>+</mo><mi>h</mi><mo>−</mo><mn>5</mn><mo>+</mo><mi>h</mi><mo>−</mo><mn>7</mn><mo>)</mo><mo>=</mo><mn>36</mn>"
            ],
            "showOnlyStepMath": true
          },
          {
            "title": {
              "ko": "높이와 둘레 차례로 구하기",
              "en": "Find the height and then the perimeter",
              "zh-Hans": "先求高，再求周长"
            },
            "text": {
              "ko": "식에서 6h−24=36이므로 높이는 10 cm입니다. 너비 36 cm와 높이를 각각 두 번 더하면 92 cm입니다.",
              "en": "The equation 6h−24=36 gives h=10. With width 36 cm and height 10 cm, the perimeter is 92 cm.",
              "zh-Hans": "由6h−24=36得高10厘米。长36厘米，宽10厘米，周长92厘米。"
            },
            "crop": [
              206.55,
              206.05,
              188.85,
              72.38
            ],
            "marks": [
              "M215.41 263.65 L387.29 263.65"
            ],
            "math": [
              "<mn>6</mn><mi>h</mi><mo>=</mo><mn>60</mn>",
              "<mn>2</mn><mo>×</mo><mo>(</mo><mn>36</mn><mo>+</mo><mn>10</mn><mo>)</mo><mo>=</mo><mn>92</mn>"
            ],
            "showOnlyStepMath": true
          }
        ]
      }
    },
    {
      "sourceConcepts": [
        "cycles-and-common-divisors"
      ],
      "domain": "number",
      "title": {
        "ko": "원 위에서 같은 간격으로 움직이는 주기",
        "en": "Track a cycle around a circle",
        "zh-Hans": "求圆周上等步长移动的周期"
      },
      "hint": {
        "ko": "출발점으로 돌아오려면 몇 자리만큼 이동해야 하나요?",
        "en": "How far must the ball move before returning to its starting point?",
        "zh-Hans": "移动多少个位置后才能第一次回到起点？"
      },
      "prompt": {
        "ko": "36명이 원에 앉아 공을 받을 때마다 왼쪽으로 8번째 사람에게 던집니다. 같은 규칙을 계속하면 몇 명이 한 번도 받지 못하나요?",
        "en": "Thirty-six people sit in a circle and each receiver passes to the person eight seats to the left. How many never receive the ball?",
        "zh-Hans": "36人围成一圈，每位接球者传给左边第八位。按此规则不断传球，共有多少人从未接到球？"
      },
      "answer": 27,
      "solution": {
        "ko": "처음 돌아올 때 72자리 움직여 9명이 주기에 있습니다. 나머지 27명은 받지 못합니다.",
        "en": "The first return is after travelling 72 positions in nine throws. The other 27 people never receive it.",
        "zh-Hans": "第一次返回共跨72个位置、传九次，周期内九人，其余27人从未接到。"
      },
      "source": {
        "page": 6,
        "answer": "D",
        "crop": [
          34.67,
          306.49,
          535.57,
          112.99
        ],
        "steps": [
          {
            "title": {
              "ko": "전체 자리 수의 배수가 되는 시점",
              "en": "Find when the moved distance is a full number of laps",
              "zh-Hans": "找出移动总数恰为整圈的时刻"
            },
            "text": {
              "ko": "한 번에 여섯 자리씩 움직입니다. 제자리로 돌아오려면 이동한 자리 수가 6의 배수이면서 50의 배수여야 합니다. 처음 그런 수는 150입니다.",
              "en": "Each move goes six positions. Return first occurs when the total moves through a number of positions divisible by both six and fifty. The least such number is 150.",
              "zh-Hans": "每次跨六个位置。回到起点时总跨过的位置数须同时被6和50整除。最小这样的数是150。"
            },
            "crop": [
              56.8,
              307.23,
              511.22,
              43.57
            ],
            "marks": [
              "M61.97 334.55 L550.32 334.55"
            ],
            "math": [
              "<mn>150</mn><mo>÷</mo><mn>6</mn><mo>=</mo><mn>25</mn>"
            ],
            "showOnlyStepMath": true
          },
          {
            "title": {
              "ko": "한 바퀴 주기에 들어가는 사람 빼기",
              "en": "Subtract the people in the repeating cycle",
              "zh-Hans": "减去周期内接过球的人"
            },
            "text": {
              "ko": "25번 던지면 같은 자리로 돌아옵니다. 그 안에서 25명이 공을 잡고 같은 25명을 계속 돌기 때문에 나머지 25명은 한 번도 받지 못합니다.",
              "en": "After 25 throws the ball returns to the starting position. It keeps visiting those same 25 people, leaving the other 25 untouched.",
              "zh-Hans": "投球25次后回到起点。此后反复经过同样的25人，所以另外25人从未接到球。"
            },
            "crop": [
              56.06,
              401.76,
              349.67,
              18.46
            ],
            "marks": [
              "M282.54 401.76 L326.8 401.76 L326.8 419.48 L282.54 419.48 L282.54 401.76"
            ],
            "math": [
              "<mn>50</mn><mo>−</mo><mn>25</mn><mo>=</mo><mn>25</mn>"
            ],
            "showOnlyStepMath": true
          }
        ]
      }
    },
    {
      "sourceConcepts": [
        "square-divisors-in-product-pyramid"
      ],
      "domain": "number",
      "title": {
        "ko": "두 번 곱해지는 가운데 수 찾기",
        "en": "Spot the middle number that is used twice",
        "zh-Hans": "找出在乘积中使用两次的中间数"
      },
      "hint": {
        "ko": "아래 세 칸을 a, n, b라 했을 때 맨 위 수를 식으로 적으세요.",
        "en": "Call the bottom entries a, n, b and write the top product.",
        "zh-Hans": "把底层三数设为a、n、b，写出顶端乘积。"
      },
      "prompt": {
        "ko": "같은 곱셈 피라미드에서 맨 위 수가 540입니다. 맨 아래 가운데 칸에 들어갈 수 있는 양의 정수는 몇 가지인가요?",
        "en": "In the same kind of product pyramid, the top is 540. How many positive whole numbers can go in the centre of the bottom row?",
        "zh-Hans": "相同规则的乘积金字塔顶数为540。底层中间可以填入多少种正整数？"
      },
      "answer": 4,
      "solution": {
        "ko": "540 = 2²×3³×5입니다. 제곱이 나누어떨어지는 밑은 1, 2, 3, 6으로 네 가지입니다.",
        "en": "The factorisation is 2²×3³×5. Only 1, 2, 3 and 6 have squares dividing 540.",
        "zh-Hans": "540分解为2²×3³×5，平方能整除540的只有1、2、3、6。"
      },
      "source": {
        "page": 6,
        "answer": "D",
        "crop": [
          34.67,
          428.35,
          536.3,
          196.45
        ],
        "steps": [
          {
            "title": {
              "ko": "맨 위 곱의 구조 알아보기",
              "en": "Write the top product in factors",
              "zh-Hans": "把顶数写成因数乘积"
            },
            "text": {
              "ko": "중간 줄은 a×n과 n×b입니다. 위 칸은 이 둘을 곱하므로 n이 두 번 들어갑니다. 따라서 n×n은 720을 나누어떨어지게 해야 합니다.",
              "en": "The middle row is a×n and n×b. Their product uses n twice, so n×n must divide 720.",
              "zh-Hans": "中间两格为a×n和n×b，顶格是两者的积，n出现两次。因此n×n必须整除720。"
            },
            "crop": [
              61.97,
              525.09,
              78.2,
              75.33
            ],
            "marks": [
              "M89.26 570.14 L109.92 570.14 L109.92 594.51 L89.26 594.51 L89.26 570.14"
            ],
            "math": [
              "<mi>a</mi><mo>×</mo><mi>n</mi><mo>×</mo><mi>n</mi><mo>×</mo><mi>b</mi><mo>=</mo><mn>720</mn>"
            ],
            "showOnlyStepMath": true
          },
          {
            "title": {
              "ko": "가능한 제곱 약수의 밑 찾기",
              "en": "List the bases of square divisors",
              "zh-Hans": "列出平方因数的底数"
            },
            "text": {
              "ko": "720은 2가 네 개, 3이 두 개, 5가 한 개인 곱입니다. n에는 2가 최대 두 개, 3이 최대 한 개 들어갑니다. 따라서 1, 2, 3, 4, 6, 12의 여섯 가지입니다. 남은 인수는 아래 양쪽 칸에 1과 몫을 넣어 채울 수 있습니다.",
              "en": "In 720 there are four factors of 2, two of 3, and one of 5. The possible n takes at most two 2s and one 3: 1, 2, 3, 4, 6, 12. Set one outer entry to 1 and the other to the remaining quotient to realise each choice.",
              "zh-Hans": "720含四个因数2、两个3、一个5。n最多取两个2和一个3，所以可取1、2、3、4、6、12。底层两端取1与剩下的商即可实现每一种。"
            },
            "crop": [
              61.97,
              525.09,
              78.2,
              75.33
            ],
            "marks": [
              "M89.26 531.74 L109.92 531.74 L109.92 553.89 L89.26 553.89 L89.26 531.74",
              "M99.59 572.36 L90 557.59 L99.59 546.51",
              "M99.59 572.36 L109.92 557.59 L99.59 546.51"
            ],
            "math": [
              "<mn>3</mn><mo>×</mo><mn>2</mn><mo>=</mo><mn>6</mn>"
            ],
            "showOnlyStepMath": true
          }
        ]
      }
    },
    {
      "sourceConcepts": [
        "divisibility-of-the-remainder"
      ],
      "domain": "number",
      "title": {
        "ko": "남은 수의 배수 조건으로 빠진 묶음 찾기",
        "en": "Find the removed batch using divisibility",
        "zh-Hans": "用剩余总数的整除条件找出被取走的一组"
      },
      "hint": {
        "ko": "한 종류가 다른 종류의 두 배라면 남은 전체는 어떤 수의 배수인가요?",
        "en": "If one type is double the other, what must divide the remaining total?",
        "zh-Hans": "若一类数量是另一类的两倍，剩余总数一定是几的倍数？"
      },
      "prompt": {
        "ko": "2, 3, 4, 5, 7개가 든 상자가 있습니다. 상자 하나를 팔고 나니 남은 사과 수가 배 수의 두 배입니다. 몇 개가 든 상자를 팔았나요?",
        "en": "Boxes contain 2, 3, 4, 5 and 7 items. After one box is sold, the remaining apples are twice as numerous as the pears. How many items were in the box sold?",
        "zh-Hans": "五个盒子分别有2、3、4、5、7个水果。卖掉一盒后，剩下的苹果数是梨数的两倍。卖出的那盒有几个水果？"
      },
      "answer": 3,
      "solution": {
        "ko": "전체 21개에서 3의 배수인 상자를 빼야 합니다. 3을 빼면 18이고, 2+4=6이 한 몫입니다.",
        "en": "The total 21 is divisible by three, so the sold box must also be. Only three fits, leaving 18, with 2+4 forming one share of six.",
        "zh-Hans": "总数21是3的倍数，卖出的数量也须是3的倍数，只有3符合。剩18个，其中2+4恰好是一份6个。"
      },
      "source": {
        "page": 6,
        "answer": "E",
        "crop": [
          34.67,
          633.66,
          536.3,
          115.21
        ],
        "steps": [
          {
            "title": {
              "ko": "남은 전체를 세 몫으로 보기",
              "en": "View the remaining total as three equal shares",
              "zh-Hans": "把剩余总数看成三份"
            },
            "text": {
              "ko": "오리알을 한 몫으로 놓으면 달걀은 두 몫입니다. 남은 전체는 세 몫이므로 3의 배수입니다. 처음 알의 수는 86개입니다.",
              "en": "Duck eggs make one share, chicken eggs two. The remaining total is three shares and a multiple of three. The original total was 86.",
              "zh-Hans": "鸭蛋是一份，鸡蛋是两份，剩余总数是三份，所以是3的倍数。起初共有86个蛋。"
            },
            "crop": [
              56.8,
              633.66,
              511.22,
              42.83
            ],
            "marks": [
              "M61.97 660.24 L537.78 660.24"
            ],
            "math": [
              "<mn>4</mn><mo>+</mo><mn>6</mn><mo>+</mo><mn>12</mn><mo>+</mo><mn>13</mn><mo>+</mo><mn>22</mn><mo>+</mo><mn>29</mn><mo>=</mo><mn>86</mn>"
            ],
            "showOnlyStepMath": true
          },
          {
            "title": {
              "ko": "86에서 빼야 하는 수 찾기",
              "en": "Find what must be subtracted from 86",
              "zh-Hans": "找出必须从86减去的数"
            },
            "text": {
              "ko": "86을 3으로 나눈 나머지는 2입니다. 바구니 수 중 나머지가 2인 것은 29뿐입니다. 29개를 빼면 57개이고, 6개와 13개가 든 바구니로 한 몫 19개도 만들 수 있습니다.",
              "en": "Because 86 leaves remainder two when divided by three, the removed count must do so too. Only 29 fits. The remaining 57 can indeed be split with baskets 6 and 13 supplying one share of 19.",
              "zh-Hans": "86除以3余2，因此被买走的数量除以3也须余2，只有29符合。剩57个，装6个和13个的两篮恰能组成一份19个。"
            },
            "crop": [
              56.06,
              728.93,
              352.62,
              19.94
            ],
            "marks": [
              "M354.83 729.66 L393.19 729.66 L393.19 747.39 L354.83 747.39 L354.83 729.66"
            ],
            "math": [
              "<mn>86</mn><mo>−</mo><mn>29</mn><mo>=</mo><mn>57</mn>",
              "<mn>6</mn><mo>+</mo><mn>13</mn><mo>=</mo><mn>19</mn>"
            ],
            "showOnlyStepMath": true
          }
        ]
      }
    },
    {
      "sourceConcepts": [
        "angles-on-a-square-grid"
      ],
      "domain": "geometry",
      "title": {
        "ko": "격자의 방향으로 각의 합 구하기",
        "en": "Use grid directions to add angles",
        "zh-Hans": "利用方格方向求角的和"
      },
      "hint": {
        "ko": "바닥에서 올라가는 가파른 선과 45° 대각선을 따로 보세요.",
        "en": "Separate the steep grid direction from the 45° diagonal.",
        "zh-Hans": "区分陡斜线的方向与45°对角线。"
      },
      "prompt": {
        "ko": "어떤 그림의 양끝 각은 각각 75°에서 30°를 뺀 각이고, 가운데 각은 180°에서 75° 두 개를 뺀 각입니다. 세 각의 합은 몇 도인가요?",
        "en": "Two outer angles each equal 75° minus 30°. The middle angle equals 180° minus twice 75°. Find the sum of all three angles in degrees.",
        "zh-Hans": "两端的角各等于75°减30°，中间的角等于180°减去两个75°。三个角的和是多少度？"
      },
      "answer": 120,
      "solution": {
        "ko": "75° 두 개가 더하고 빼는 과정에서 상쇄되므로 180°−60°=120°입니다.",
        "en": "The two 75° terms cancel, leaving 180°−60°=120°.",
        "zh-Hans": "两个75°在加减中抵消，得到180°−60°=120°。"
      },
      "source": {
        "page": 7,
        "answer": "D",
        "crop": [
          34.67,
          59.08,
          515.65,
          90.1
        ],
        "steps": [
          {
            "title": {
              "ko": "양끝에서 같은 기울기 비교하기",
              "en": "Compare matching slopes at the ends",
              "zh-Hans": "比较两端对应的斜率"
            },
            "text": {
              "ko": "바깥쪽 가파른 선과 가운데 가파른 선은 가로 한 칸에 세로 세 칸을 갑니다. 바닥과 이루는 예각을 t라고 두면, 양끝의 각은 각각 t에서 대각선의 45°를 뺀 값입니다.",
              "en": "The steep lines run one grid space sideways for three up. Let their acute angle with the baseline be t. Each outside marked angle is t minus the diagonal’s 45°.",
              "zh-Hans": "陡斜线每横一格上升三格。设它与底线所成锐角为t，两端标出的角各是t减去对角线的45°。"
            },
            "crop": [
              438.19,
              59.82,
              105.49,
              87.88
            ],
            "marks": [
              "M449.99 135.15 L512.7 72.38",
              "M450.73 135.15 L471.39 72.38",
              "M534.09 135.15 L470.65 72.38"
            ],
            "math": [
              "<mi>α</mi><mo>=</mo><mi>t</mi><mo>−</mo><mn>45</mn>",
              "<mi>γ</mi><mo>=</mo><mi>t</mi><mo>−</mo><mn>45</mn>"
            ],
            "showOnlyStepMath": true
          },
          {
            "title": {
              "ko": "가운데 일직선 각으로 t 없애기",
              "en": "Use the straight angle to cancel t",
              "zh-Hans": "用中间的平角消去t"
            },
            "text": {
              "ko": "가운데 두 사선과 바닥의 왼쪽·오른쪽은 일직선 위에서 t, β, t를 이룹니다. 세 각을 더하면 t 두 개가 없어지고 180°−90°=90°가 남습니다.",
              "en": "At the centre the two steep rays split the straight angle into t, β and t. In the sum of the marked angles the two t terms cancel, leaving 180°−90°=90°.",
              "zh-Hans": "中间的两条陡斜线把平角分为t、β、t。三个标注角相加时，两个t抵消，余180°−90°=90°。"
            },
            "crop": [
              438.19,
              59.82,
              105.49,
              87.88
            ],
            "marks": [
              "M449.26 135.15 L534.09 135.15",
              "M470.65 72.38 L492.78 135.89 L512.7 72.38"
            ],
            "math": [
              "<mi>β</mi><mo>=</mo><mn>180</mn><mo>−</mo><mn>2</mn><mi>t</mi>",
              "<mi>α</mi><mo>+</mo><mi>β</mi><mo>+</mo><mi>γ</mi><mo>=</mo><mn>180</mn><mo>−</mo><mn>45</mn><mo>−</mo><mn>45</mn><mo>=</mo><mn>90</mn>"
            ],
            "showOnlyStepMath": true
          }
        ]
      }
    },
    {
      "sourceConcepts": [
        "eliminate-inconsistent-testimony"
      ],
      "domain": "counting",
      "title": {
        "ko": "참이라고 가정해 모순 찾기",
        "en": "Assume each claim is true and test for contradictions",
        "zh-Hans": "逐个假设说法为真并检验矛盾"
      },
      "hint": {
        "ko": "합 30에서 보이는 두 수를 빼고, 같은 열의 다른 기록과 비교하세요.",
        "en": "Subtract the two visible counts from thirty, then look for a collision in the same column.",
        "zh-Hans": "用30减去可见的两个数，再比较同列是否有重复。"
      },
      "prompt": {
        "ko": "세 색 공은 모두 18개입니다. 빨강·파랑·초록을 가가 (?,5,4), 나가 (9,?,2), 다가 (4,10,?)로 기록했습니다. 한 사람만 모든 수가 맞고, 나머지 두 사람은 세 수 모두 틀렸습니다. 맞는 사람은 몇 번째인가요?",
        "en": "There are 18 balls in three colours. Three children record red, blue, green as (?,5,4), (9,?,2) and (4,10,?). Exactly one has all three correct and the others have all three wrong. Which child, numbered 1 to 3, is correct?",
        "zh-Hans": "三种颜色的球共18个。三人记录红、蓝、绿分别为（？，5，4）、（9，？，2）、（4，10，？）。仅一人的三个数全对，其余两人每个数都错。正确的是第几人？"
      },
      "answer": 2,
      "solution": {
        "ko": "가가 맞으면 빨강 9가 나와 같고, 다가 맞으면 초록 4가 가와 같습니다. 나는 (9,7,2)로 다른 사람의 보이는 값과 열별로 겹치지 않습니다.",
        "en": "If the first were right, the second would also have the correct red count; if the third were right, the first would also have the correct green count. The second can have (9,7,2), which matches none of the others’ visible counts.",
        "zh-Hans": "若第一人全对，第二人的红球数也对；若第三人全对，第一人的绿球数也对。第二人可为（9，7，2），与另外两人的可见数字不冲突。"
      },
      "source": {
        "page": 7,
        "answer": "B",
        "crop": [
          34.67,
          153.61,
          535.57,
          288.03
        ],
        "steps": [
          {
            "title": {
              "ko": "가려진 수를 채워 세 사람 제외하기",
              "en": "Fill each gap and rule out three people",
              "zh-Hans": "补全缺数并排除三人"
            },
            "text": {
              "ko": "톰이 참이면 금화는 10으로 피트와 같고, 피트가 참이면 은화가 10으로 짐과 같습니다. 짐이 참이면 동화가 11로 톰과 같습니다. 참인 사람 외에는 각 수가 모두 틀려야 하므로 세 사람은 제외됩니다.",
              "en": "If Tom were right, his gold count would match Pit’s at 10. If Pit were right his silver count would match Jim’s at 10. If Jim were right his bronze count would match Tom’s at 11. Each collision contradicts everyone else being wrong in every column.",
              "zh-Hans": "若汤姆说真话，金币数为10，与皮特相同。若皮特说真话，银币数为10，与吉姆相同。若吉姆说真话，铜币数为11，与汤姆相同。其余人每列都须说错，三种假设均不成立。"
            },
            "crop": [
              107.7,
              272.52,
              309.83,
              129.24
            ],
            "marks": [
              "M288.44 310.92 L371.06 310.92 L371.06 329.38 L288.44 329.38 L288.44 310.92",
              "M244.91 364.83 L343.03 364.83 L343.03 391.42 L244.91 391.42 L244.91 364.83"
            ],
            "math": [],
            "showOnlyStepMath": true
          },
          {
            "title": {
              "ko": "남은 후보의 열마다 대조하기",
              "en": "Check each column for the remaining candidate",
              "zh-Hans": "逐列核对剩下的候选人"
            },
            "text": {
              "ko": "알이 참이면 세 값은 7, 11, 12입니다. 각 열에 보이는 다른 값과 모두 다릅니다. 따라서 알이 참을 말했습니다.",
              "en": "Al’s counts can be 7, 11 and 12. None matches the other visible entries in its own column, so Al can be the truth-teller.",
              "zh-Hans": "阿尔的三个数可以是7、11、12，每一列都与其他人的可见数字不同。因此阿尔说真话。"
            },
            "crop": [
              107.7,
              272.52,
              309.83,
              129.24
            ],
            "marks": [
              "M218.36 330.86 L383.6 330.86 L383.6 352.28 L218.36 352.28 L218.36 330.86"
            ],
            "math": [
              "<mn>7</mn><mo>+</mo><mn>11</mn><mo>+</mo><mn>12</mn><mo>=</mo><mn>30</mn>"
            ],
            "showOnlyStepMath": true
          }
        ]
      }
    },
    {
      "sourceConcepts": [
        "meeting-after-a-turn"
      ],
      "domain": "algebra",
      "title": {
        "ko": "한 사람이 돌아선 뒤의 만남",
        "en": "Find the meeting after a turn",
        "zh-Hans": "求一人折返后的相遇时刻"
      },
      "hint": {
        "ko": "느린 사람이 1분에 가는 거리를 한 칸으로 정하세요.",
        "en": "Use the slower traveller’s one-minute distance as one unit.",
        "zh-Hans": "把慢者一分钟行驶的路程作为一格。"
      },
      "prompt": {
        "ko": "두 사람이 서로 마주 보는 끝점에서 동시에 출발해 상대편 끝점에서 곧바로 돌아옵니다. 빠른 사람의 속력은 느린 사람의 네 배입니다. 처음 12분에 만났다면 두 번째는 출발 후 몇 분인가요?",
        "en": "Two people start toward each other from opposite endpoints and turn immediately at the far endpoint. One is four times as fast. The first meeting is after 12 minutes. When is the second?",
        "zh-Hans": "两人从两端同时相向出发，到对端即折返。快者速度是慢者四倍，出发12分钟首次相遇。第二次相遇在出发后第几分钟？"
      },
      "answer": 20,
      "solution": {
        "ko": "거리 60칸, 빠른 사람의 도착은 15분입니다. 느린 사람의 앞선 15칸을 매분 세 칸씩 줄여 5분 뒤, 즉 20분에 만납니다.",
        "en": "The distance is 60 units and the faster person turns after 15 minutes. The gap of 15 units closes at three per minute, so the second meeting is at 20 minutes.",
        "zh-Hans": "全程60格，快者15分钟折返。慢者领先15格，每分钟缩短三格，五分钟后追上，即第20分钟。"
      },
      "source": {
        "page": 7,
        "answer": "C",
        "crop": [
          34.67,
          449.02,
          536.3,
          155.09
        ],
        "steps": [
          {
            "title": {
              "ko": "처음 만날 때까지의 거리로 전체 길이 구하기",
              "en": "Find the route length from the first meeting",
              "zh-Hans": "用第一次相遇求全程"
            },
            "text": {
              "ko": "알렉스가 한 분에 세 칸, 밥이 한 분에 한 칸 가므로 한 분에 네 칸씩 가까워집니다. 15분에 처음 만나니 A와 B 사이의 거리는 60칸입니다.",
              "en": "Alex travels three units per minute and Bob one. They close four units per minute and first meet in 15 minutes, so A and B are 60 units apart.",
              "zh-Hans": "亚历克斯每分钟走三格，鲍勃每分钟一格。相向时每分钟接近四格，15分钟首次相遇，所以全程60格。"
            },
            "crop": [
              56.8,
              450.5,
              513.44,
              56.87
            ],
            "marks": [
              "M61.97 493.34 L545.89 493.34"
            ],
            "math": [
              "<mn>15</mn><mo>×</mo><mo>(</mo><mn>3</mn><mo>+</mo><mn>1</mn><mo>)</mo><mo>=</mo><mn>60</mn>"
            ],
            "showOnlyStepMath": true
          },
          {
            "title": {
              "ko": "돌아선 뒤 같은 방향의 속력 차",
              "en": "Use the same-direction speed gap after the turn",
              "zh-Hans": "折返后用同向速度差"
            },
            "text": {
              "ko": "알렉스는 20분에 B에 도착합니다. 그때 밥은 B에서 20칸 앞서 있습니다. 알렉스가 돌아서면 매분 두 칸씩 따라잡아 10분 뒤 만납니다. 시작부터 30분입니다.",
              "en": "Alex reaches B at 20 minutes; Bob is already 20 units ahead from B. After the turn Alex gains two units per minute and catches him ten minutes later, at 30 minutes.",
              "zh-Hans": "亚历克斯20分钟到达B，此时鲍勃已从B走出20格。折返后亚历克斯每分钟追近两格，十分钟追上，即出发后30分钟。"
            },
            "crop": [
              56.06,
              584.17,
              458.85,
              20.68
            ],
            "marks": [
              "M255.98 587.13 L334.91 587.13 L334.91 602.64 L255.98 602.64 L255.98 587.13"
            ],
            "math": [
              "<mn>60</mn><mo>÷</mo><mn>3</mn><mo>=</mo><mn>20</mn>",
              "<mn>20</mn><mo>+</mo><mn>20</mn><mo>÷</mo><mo>(</mo><mn>3</mn><mo>−</mo><mn>1</mn><mo>)</mo><mo>=</mo><mn>30</mn>"
            ],
            "showOnlyStepMath": true
          }
        ]
      }
    },
    {
      "sourceConcepts": [
        "areas-in-equal-width-roof-strips"
      ],
      "domain": "geometry",
      "title": {
        "ko": "오각형을 같은 너비의 띠로 나눠 넓이 구하기",
        "en": "Find pentagon area from equal-width strips",
        "zh-Hans": "用等宽竖带求五边形面积"
      },
      "hint": {
        "ko": "가운데 띠 양쪽의 높이와 꼭대기 높이 차이를 비교하세요.",
        "en": "Compare the central strip’s side heights with the peak height.",
        "zh-Hans": "比较中央竖带两边的高度与屋顶最高点。"
      },
      "prompt": {
        "ko": "좌우 대칭인 집 모양의 오각형을 바닥에 수직으로 같은 너비 다섯 띠로 나눴습니다. 지붕 양쪽은 곧은 선이고 꼭대기는 중앙에 있습니다. 가운데 띠 넓이는 15 cm², 그 옆은 12 cm²입니다. 전체 넓이는 몇 cm²인가요?",
        "en": "Split a symmetric house-shaped pentagon into five vertical strips of equal width. Its roof edges are straight and meet at the centre. The middle strip has area 15 cm² and the adjacent one 12 cm². Find the total area.",
        "zh-Hans": "把左右对称的屋形五边形分成五条等宽竖带，两侧屋顶为直线，在正中相交。中央带面积15平方厘米，相邻带12平方厘米。求总面积。"
      },
      "answer": 55,
      "solution": {
        "ko": "중앙과 그 옆의 차 3은 한 칸에서 늘어난 넓이의 4분의 3이므로 한 칸 차가 4입니다. 양끝은 각각 8입니다. 8+12+15+12+8=55입니다.",
        "en": "The central excess 3 is three quarters of the full strip-to-strip rise contribution, so that contribution is 4. Both ends are 8. The total is 8+12+15+12+8=55.",
        "zh-Hans": "中央比相邻多3，这是一条带宽内升高所对应面积的四分之三，因此相邻两条斜边区的面积差为4。两端各为8，总面积8+12+15+12+8=55。"
      },
      "source": {
        "page": 7,
        "answer": "A",
        "crop": [
          34.67,
          610.76,
          536.3,
          186.85
        ],
        "steps": [
          {
            "title": {
              "ko": "가운데 띠의 면적을 높이 차이로 표현하기",
              "en": "Express the centre area using the rise",
              "zh-Hans": "用升高量表示中央竖带面积"
            },
            "text": {
              "ko": "등분한 한 칸의 너비를 기준으로 합니다. 왼쪽 사선은 같은 간격마다 같은 높이만큼 올라갑니다. 한 칸에서 늘어난 높이로 만든 직사각형의 넓이를 d라 두면, 가운데가 밝은 띠보다 넓은 부분은 4분의 3 d입니다. 왼쪽 변이 높아진 부분에서 2분의 1 d, 중앙 꼭대기의 삼각형에서 4분의 1 d가 더해집니다.",
              "en": "Use one strip width as the unit. The left sloping edge rises equally in each strip. Let d be one width times that full rise. The central strip exceeds the light strip by three quarters of d: half from the higher side and a quarter from the peak triangle.",
              "zh-Hans": "取一条竖带的宽度为单位。左斜边每走一条带宽就升高相同高度。设一条带宽乘该升高量为d，中央带比浅色带多四分之三d，其中边高差贡献二分之一d，顶端小三角形贡献四分之一d。"
            },
            "crop": [
              438.93,
              627.01,
              117.29,
              111.52
            ],
            "marks": [
              "M489.09 641.78 L506.06 641.78 L506.06 731.14 L489.09 731.14 L489.09 641.78",
              "M471.39 658.03 L489.09 658.03 L489.09 731.14 L471.39 731.14 L471.39 658.03"
            ],
            "math": [
              "<mn>13</mn><mo>−</mo><mn>10</mn><mo>=</mo><mn>3</mn>",
              "<mfrac><mn>3</mn><mn>4</mn></mfrac><mo>×</mo><mi>d</mi><mo>=</mo><mn>3</mn>"
            ],
            "showOnlyStepMath": true
          },
          {
            "title": {
              "ko": "양쪽 끝 띠 넓이와 전체 구하기",
              "en": "Find both end strips and add all five",
              "zh-Hans": "求两端竖带再合计五条"
            },
            "text": {
              "ko": "d는 4 cm²입니다. 밝은 띠 왼쪽의 띠는 한 칸 일찍 시작해 4 cm² 작으므로 6 cm²입니다. 좌우 대칭을 이용해 다섯 띠를 더하면 45 cm²입니다.",
              "en": "So d is 4 cm². The end strip starts one width earlier and has area 10−4=6 cm². By symmetry the five areas add to 45 cm².",
              "zh-Hans": "故d为4平方厘米。最左一条比浅色带提前一格，面积少4平方厘米，为6平方厘米。利用左右对称，五条面积和为45平方厘米。"
            },
            "crop": [
              438.93,
              627.01,
              117.29,
              111.52
            ],
            "marks": [
              "M455.9 675.01 L471.39 675.01 L471.39 731.14 L455.9 731.14 L455.9 675.01",
              "M522.29 675.01 L538.52 675.01 L538.52 731.14 L522.29 731.14 L522.29 675.01",
              "M456.63 702.34 L539.99 702.34"
            ],
            "math": [
              "<mn>10</mn><mo>−</mo><mn>4</mn><mo>=</mo><mn>6</mn>",
              "<mn>6</mn><mo>+</mo><mn>10</mn><mo>+</mo><mn>13</mn><mo>+</mo><mn>10</mn><mo>+</mo><mn>6</mn><mo>=</mo><mn>45</mn>"
            ],
            "showOnlyStepMath": true
          }
        ]
      }
    }
  ]
);
