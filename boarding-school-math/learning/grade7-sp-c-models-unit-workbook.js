(function (root, factory) {
  const core = typeof module === "object" && module.exports
    ? require("./grade7-geometry-workbook-core.js")
    : root && root.GFIELDGrade7ChoiceWorkbookCore;
  if (!core || typeof core.makeUnit !== "function") throw new Error("G7_SPC_MODELS_WORKBOOK_CORE_MISSING");
  const workbook = factory(core);
  if (typeof module === "object" && module.exports) module.exports = workbook;
  if (root) root.GFIELDGrade7SPCModelsUnitWorkbook = workbook;
})(typeof window !== "undefined" ? window : globalThis, function (core) {
  "use strict";

  const tr = (ko, en, zh) => [ko, en, zh];
  const practice = [];
  const recheck = [];

  function item(id, standard, prompt, choices, answer, hint, solution, visual) {
    const value = { id, standard, prompt, choices, answer, hint, solution };
    if (visual) value.visual = visual;
    return value;
  }
  function practiceItem(id, standard, prompt, choices, answer, hint, solution, visual) {
    practice.push(item("g7spcm-" + id, standard, prompt, choices, answer, hint, solution, visual));
  }
  function recheckItem(id, standard, prompt, choices, answer, hint, solution, visual) {
    recheck.push(item("g7spcm-r" + id, standard, prompt, choices, answer, hint, solution, visual));
  }

  const concepts = [
    {
      title: tr("확률의 크기와 가능성", "Probability and likelihood", "概率与可能性"),
      body: tr(
        "확률 모델에서 한 사건의 확률은 0부터 1까지예요. 확률이 0이면 일어날 수 없고, 1이면 반드시 일어나요. 1/2는 일어날 가능성과 일어나지 않을 가능성이 같다는 뜻이에요. 가능한 결과가 모두 같은 가능성일 때는 사건에 맞는 결과 수를 전체 결과 수로 나누어 확률을 구할 수 있어요. 확률이 더 큰 사건이 더 일어날 법하지만, 한 번의 시행 결과를 확정해 주지는 않아요.",
        "In a probability model, an event has a probability from 0 to 1. A probability of 0 means impossible; 1 means certain. A probability of 1/2 means the event and its complement are equally likely. When all outcomes are equally likely, divide the number that fit the event by the total number of outcomes. A larger probability means an event is more likely, but it does not determine the result of one trial.",
        "在概率模型中，事件的概率介于0和1之间。概率为0表示不可能，概率为1表示一定发生。概率为1/2表示事件与它的对立事件可能性相同。当所有结果等可能时，用符合事件的结果数除以结果总数，就能求出概率。概率较大的事件更有可能发生，但不能确定一次试验的结果。"
      ),
      example: tr(
        "같은 크기의 네 칸에 소나무, 단풍나무, 소나무, 전나무가 적힌 회전판이 있어요. 소나무 칸은 두 칸이므로 소나무가 나올 확률은 2/4, 즉 1/2예요. 전나무 칸은 한 칸이라 확률은 1/4예요.",
        "A spinner has four equal sectors labeled pine, maple, pine, and spruce. Two sectors show pine, so the probability of landing on pine is 2/4, or 1/2. Only one sector shows spruce, so its probability is 1/4.",
        "转盘分成四个大小相同的扇区，分别标着松树、枫树、松树、云杉。松树占两格，所以转到松树的概率为2/4，也就是1/2。云杉只占一格，概率为1/4。"
      )
    },
    {
      title: tr("상대도수로 확률을 추정하기", "Estimate probability with relative frequency", "用相对频率估计概率"),
      body: tr(
        "같은 방법으로 시행을 여러 번 하고 사건이 일어난 횟수를 세면 상대도수로 확률을 추정할 수 있어요. 상대도수는 사건이 일어난 횟수를 전체 시행 횟수로 나눈 값이에요. 시행 횟수가 많아질수록 상대도수는 실제 확률에 가까워지는 경향이 있지만, 매번 정확히 같아지는 것은 아니에요. 관찰한 결과는 추정의 근거이지, 다음 결과를 보장하지 않아요.",
        "Repeat the same chance process and count how often an event occurs to estimate its probability with relative frequency. Relative frequency is the number of times the event occurs divided by the total number of trials. With more trials, the relative frequency tends to get closer to the true probability, but it need not match exactly. Observations support an estimate; they do not guarantee the next result.",
        "用相同的方法重复进行试验，并记录事件发生的次数，可以用相对频率估计概率。相对频率等于事件发生次数除以试验总次数。试验次数增加时，相对频率通常会趋近实际概率，但不一定每次都完全相同。观察结果能支持估计，却不能保证下一次的结果。"
      ),
      example: tr(
        "한 놀이에서 공이 표적에 들어간 횟수는 60번의 시행 중 17번이었어요. 이 자료로 추정한 성공 확률은 17/60이에요. 이 값은 관찰한 시행에 근거한 추정이며, 다음 60번에서도 꼭 17번 성공한다는 뜻은 아니에요.",
        "In a game, a ball reached the target in 17 of 60 trials. The estimated probability of success from these data is 17/60. This is an estimate based on observed trials; it does not mean the next 60 trials must contain exactly 17 successes.",
        "在一个游戏中，球在60次试验中有17次到达目标。根据这些数据估计的成功概率为17/60。这是依据已观察试验作出的估计，并不表示接下来的60次一定会成功17次。"
      )
    },
    {
      title: tr("자료에 맞는 확률 모델 만들기", "Build a probability model from data", "依据数据建立概率模型"),
      body: tr(
        "확률 모델은 각 결과에 확률을 붙여 사건의 가능성을 나타내요. 각 결과가 같은 가능성이라고 확인되지 않았다면 결과마다 확률을 다르게 둘 수 있어요. 시행 자료의 상대도수는 자료에 바탕을 둔 모델을 만드는 한 방법이에요. 모든 결과의 확률을 더하면 1이 되어야 하고, 모델로 사건의 확률을 구한 뒤 관찰한 상대도수와 비교해 볼 수 있어요.",
        "A probability model assigns a probability to each outcome to describe how likely it is. Outcomes can have different probabilities when they are not equally likely. Relative frequencies from trials can provide a data-based model. The probabilities for all outcomes must add to 1. Use the model to find an event's probability, then compare it with the observed relative frequency.",
        "概率模型为每种结果分配一个概率，用来描述结果发生的可能性。如果各结果并非等可能，就可以给它们分配不同的概率。试验得到的相对频率可以帮助建立基于数据的模型。所有结果的概率相加应为1。用模型求出事件概率后，可以与观察到的相对频率进行比较。"
      ),
      example: tr(
        "한 기계가 빨강, 파랑, 흰색 종이 중 하나를 내놓아요. 100번 기록했더니 각각 45번, 35번, 20번 나왔어요. 이 기록을 바탕으로 확률 모델에 0.45, 0.35, 0.20을 둘 수 있어요. 이 모델은 관찰한 비율을 나타내지만, 기계가 그런 결과를 내는 까닭을 설명하거나 다음 묶음의 비율을 보장하지는 않아요.",
        "A machine dispenses red, blue, or white slips. In 100 recorded trials, the counts were 45, 35, and 20. A data-based probability model can assign 0.45, 0.35, and 0.20 to those outcomes. The model reflects the observations; it does not explain the cause or guarantee the exact proportions in the next batch.",
        "一台机器抽取红色、蓝色或白色纸片。记录100次，三种颜色分别出现45、35、20次。可以据此建立模型，分别赋予0.45、0.35、0.20的概率。这个模型反映观察到的比例，但不能说明原因，也不能保证下一批恰好按这些比例出现。"
      )
    },
    {
      title: tr("모의실험으로 살펴보기", "Investigate with a simulation", "用模拟试验进行研究"),
      body: tr(
        "종이 열 장에 0부터 9까지 적고 섞어요. 한 장을 뽑아 숫자를 기록하고 다시 넣어 섞은 뒤 한 장을 더 뽑아요. 이 두 숫자가 시행 한 번의 결과예요. 한 쌍에 0, 1, 2, 3이 하나라도 있으면 성공으로 표시해요. 두 숫자가 모두 4부터 9까지일 확률은 6/10 × 6/10 = 36/100이에요. 따라서 한 번 이상 성공할 확률은 100/100 − 36/100 = 64/100이에요.",
        "Label ten slips 0–9. Mix, draw one, record its digit, and put it back. Mix and draw again to make one pair. Mark the pair if either digit is 0, 1, 2, or 3. The chance that both digits are 4–9 is 6/10 × 6/10 = 36/100. So the chance of at least one success is 100/100 − 36/100 = 64/100.",
        "在十张纸条上分别写0到9。混匀后抽一张，记下数字并放回。再次混匀后抽一张，组成一对。一对里只要有一个数字是0、1、2或3，就标记为成功。两个数字都在4到9之间的概率为6/10 × 6/10 = 36/100。所以至少成功一次的概率为100/100 − 36/100 = 64/100。"
      ),
      example: tr(
        "네 쌍 (0, 5), (6, 3), (4, 7), (8, 8) 중 앞의 두 쌍이 성공이므로 상대도수는 2/4예요. 두 숫자가 모두 성공인 쌍은 없어요. 새로 네 쌍을 뽑아 기록하고, 상대도수를 64/100과 비교해 보세요.",
        "In (0, 5), (6, 3), (4, 7), (8, 8), the first two pairs succeed. The relative frequency is 2/4. No pair has two success digits. Record four new pairs and compare your relative frequency with 64/100.",
        "在（0，5）、（6，3）、（4，7）、（8，8）中，前两对成功，相对频率是2/4。没有一对的两个数字都成功。自己抽四对并记录，再把相对频率与64/100比较。"
      )
    }
  ];

  practiceItem("01", "7.SP.C.5",
    tr("같은 크기의 카드 4장 가운데 노란 카드 2장과 초록 카드 2장이 있어요. 한 장을 무작위로 뽑을 때 확률이 1/2인 사건은 무엇인가요?", "Four equal-sized cards include 2 yellow and 2 green cards. One card is drawn at random. Which event has probability 1/2?", "4张大小相同的卡片中有2张黄色、2张绿色。随机抽取一张，哪个事件的概率是1/2？"),
    [
      tr("노란 카드가 나와요.", "A yellow card is drawn.", "抽到黄色卡片。"),
      tr("노란 카드와 초록 카드가 동시에 나와요.", "A yellow and a green card are drawn at the same time.", "同时抽到一张黄色和一张绿色卡片。"),
      tr("노란색이나 초록색 카드가 나와요.", "A yellow or green card is drawn.", "抽到黄色或绿色卡片。"),
      tr("파란 카드가 나와요.", "A blue card is drawn.", "抽到蓝色卡片。")
    ], 0,
    tr("가능한 네 장 가운데 조건에 맞는 카드가 몇 장인지 세어 보세요.", "Count how many of the four possible cards fit the event.", "数一数四张可能的卡片中有几张符合条件。"),
    tr("노란 카드 2장 가운데 한 장을 뽑을 확률은 2/4 = 1/2예요. 두 색 가운데 하나가 반드시 나오므로 세 번째 사건의 확률은 1이고, 파란 카드는 없으므로 네 번째 사건의 확률은 0이에요. 한 번에 두 장을 뽑지 않으므로 두 색을 동시에 뽑는 사건도 불가능해요." , "Two of the four cards are yellow, so the probability is 2/4 = 1/2. One of the two colors must be drawn, so the third event has probability 1; there is no blue card, so the fourth has probability 0. Only one card is drawn, so drawing both colors at once is also impossible.", "四张卡片中有两张黄色，所以概率为2/4 = 1/2。抽到的必定是这两种颜色之一，因此第三个事件的概率为1；没有蓝色卡片，因此第四个事件的概率为0。只抽一张，不可能同时抽到两种颜色。"));

  practiceItem("02", "7.SP.C.5",
    tr("가능하지만 확실하지 않은 사건 가운데 가장 일어날 가능성이 큰 것은 무엇인가요? 확률은 0.1, 0.48, 0.82, 1 가운데 하나예요.", "Which event is most likely among those that are possible but not certain? The probabilities are 0.1, 0.48, 0.82, and 1.", "在可能发生但不确定的事件中，哪个事件最有可能发生？概率分别为0.1、0.48、0.82和1。"),
    [tr("확률이 0.1인 사건", "The event with probability 0.1", "概率为0.1的事件"), tr("확률이 0.48인 사건", "The event with probability 0.48", "概率为0.48的事件"), tr("확률이 0.82인 사건", "The event with probability 0.82", "概率为0.82的事件"), tr("확률이 1인 사건", "The event with probability 1", "概率为1的事件")], 2,
    tr("확률 1은 확실한 사건이에요. 남은 가능하지만 확실하지 않은 값의 크기를 비교하세요.", "A probability of 1 is certain. Compare the remaining probabilities that are below 1.", "概率为1表示一定发生。比较其余小于1的概率。"),
    tr("0.82는 0.1과 0.48보다 크고 1보다 작아요. 따라서 이 사건은 주어진 사건 중 가장 일어날 가능성이 크지만, 확실한 사건은 아니에요.", "0.82 is greater than 0.1 and 0.48, but less than 1. It is the most likely of the listed events without being certain.", "0.82大于0.1和0.48，但小于1。因此它在所列事件中最有可能发生，但并非一定发生。"));

  practiceItem("03", "7.SP.C.6",
    tr("같은 방법으로 한 사건을 관찰한 두 시행 기록이 있어요. 더 긴 시행 기록의 상대도수를 이용해 사건의 확률을 추정한 것은 무엇인가요?", "Two records use the same process to observe an event. Which estimate uses the relative frequency from the longer run?", "用相同方法观察某事件，得到两份试验记录。哪项估计使用了较长一组试验的相对频率？"),
    [tr("7/24", "7/24", "7/24"), tr("4/15", "4/15", "4/15"), tr("1/2", "1/2", "1/2"), tr("1/4", "1/4", "1/4")], 1,
    tr("먼저 각 기록에서 시행 횟수를 비교하고, 더 긴 기록의 사건 횟수를 전체 시행 횟수로 나누세요.", "Compare the trial counts, then divide the event count by the total trials in the longer record.", "先比较试验次数，再用较长记录中的事件次数除以该记录的试验总数。"),
    tr("더 긴 기록은 120번의 시행 중 32번 사건이 일어난 기록이에요. 상대도수는 32/120 = 4/15이므로 이를 확률의 근삿값으로 사용해요. 참확률이 반드시 정확히 4/15라는 보장은 없고, 여러 기록 중 더 많은 쪽을 고르는 다수결도 아니에요.", "The longer record has 32 occurrences in 120 trials. Its relative frequency is 32/120 = 4/15, which serves as an estimate. The true probability is not guaranteed to be exactly 4/15, and this is not a majority vote between the records.", "较长的记录是在120次试验中发生32次。相对频率为32/120 = 4/15，可以用作概率的估计。真实概率不一定恰好是4/15，这也不是在两份记录中用多数表决来选择。"), "g7spcm-run-comparison");

  practiceItem("04", "7.SP.C.6",
    tr("한 사건의 확률이 1/4인 시행을 80번 한다면 성공은 몇 번쯤 일어날 것으로 예상하나요? 실제 횟수에 대한 설명도 고르세요.", "If the probability of success in each trial is 1/4, about how many successes do you expect in 80 trials? What can you say about the actual number of successes?", "某事件在一次试验中的概率为1/4。进行80次试验，预计成功多少次左右？实际次数可能怎样？"),
    [tr("약 20번이며, 실제 횟수는 달라질 수 있어요.", "About 20; the actual count may differ.", "大约20次；实际次数可能不同。"), tr("반드시 정확히 20번이에요.", "Exactly 20, with no variation.", "一定恰好20次，不会有变化。"), tr("약 40번이며, 실제 횟수는 달라질 수 있어요.", "About 40; the actual count may differ.", "大约40次；实际次数可能不同。"), tr("약 60번이며, 실제 횟수는 달라질 수 있어요.", "About 60; the actual count may differ.", "大约60次；实际次数可能不同。")], 0,
    tr("전체 시행 횟수에 성공 확률 1/4를 곱해 예상 횟수를 구하세요. ‘예상’은 보장과 달라요.", "Multiply the number of trials by 1/4 to get the predicted count. A prediction is not a guarantee.", "用试验总次数乘以1/4求预计次数。“预计”不等于保证。"),
    tr("80 × 1/4 = 20이므로 성공은 약 20번으로 예상해요. 성공 횟수의 예상값은 시행마다 성공할 확률을 더한 값이에요. 실제 시행에서는 우연에 따라 20번보다 많거나 적을 수 있어요.", "Since 80 × 1/4 = 20, predict about 20 successes. This expected count is the sum of the success probabilities for the individual trials. Chance can produce more or fewer than 20 in the actual trials.", "因为80 × 1/4 = 20，所以预计成功约20次。预计次数是各次试验成功概率的总和。实际试验受偶然因素影响，次数可能多于或少于20。"));

  practiceItem("05", "7.SP.C.7b",
    tr("80번의 시행에서 결과 A, B, C가 각각 16번, 24번, 40번 관찰되었어요. 관찰 자료에 맞는 확률 모델을 고르세요.", "In 80 trials, outcomes A, B, and C were observed 16, 24, and 40 times. Choose a probability model that fits the data.", "在80次试验中，结果A、B、C分别观察到16次、24次、40次。选择符合这些数据的概率模型。"),
    [tr("A는 1/5, B는 3/10, C는 1/2", "A: 1/5, B: 3/10, C: 1/2", "A：1/5，B：3/10，C：1/2"), tr("A는 1/2, B는 1/5, C는 3/10", "A: 1/2, B: 1/5, C: 3/10", "A：1/2，B：1/5，C：3/10"), tr("A는 3/10, B는 1/2, C는 1/5", "A: 3/10, B: 1/2, C: 1/5", "A：3/10，B：1/2，C：1/5"), tr("A는 1/5, B는 1/2, C는 3/10", "A: 1/5, B: 1/2, C: 3/10", "A：1/5，B：1/2，C：3/10")], 0,
    tr("각 결과의 관찰 횟수를 전체 시행 80으로 나누어 상대도수를 구하세요.", "Divide each observed count by the total of 80 trials to find its relative frequency.", "用每种结果的观察次数除以试验总数80，求出相对频率。"),
    tr("A의 상대도수는 16/80 = 1/5, B는 24/80 = 3/10, C는 40/80 = 1/2예요. 이 값들을 자료에 바탕을 둔 확률 모델로 삼을 수 있어요. 세 확률의 합은 1이에요.", "The relative frequencies are A: 16/80 = 1/5, B: 24/80 = 3/10, and C: 40/80 = 1/2. They form a data-based probability model, and the three probabilities add to 1.", "相对频率分别为A：16/80 = 1/5，B：24/80 = 3/10，C：40/80 = 1/2。可以据此建立概率模型，三种结果的概率之和为1。"), "g7spcm-outcomes-80");

  practiceItem("06", "7.SP.C.7b",
    tr("두 결과가 관찰된 48번의 시행 자료를 바탕으로 확률 모델을 만들어요. 결과 1과 결과 2에 각각 어떤 확률을 둘까요?", "Build a probability model from 48 trials with two observed outcomes. What probabilities should the model assign to Outcome 1 and Outcome 2, respectively?", "根据观察到两种结果的48次试验建立概率模型。模型应分别为结果1和结果2分配多大概率？"),
    [tr("각각 1/2와 1/2", "1/2 and 1/2", "分别为1/2和1/2"), tr("각각 3/4와 1/4", "3/4 and 1/4", "分别为3/4和1/4"), tr("각각 1/4와 3/4", "1/4 and 3/4", "分别为1/4和3/4"), tr("각각 0과 1", "0 and 1", "分别为0和1")], 2,
    tr("두 결과가 있다는 사실만으로 가능성이 같다고 볼 수는 없어요. 관찰 횟수를 각각 48로 나누세요.", "Having two outcomes does not make them equally likely. Divide each count by 48.", "有两种结果并不表示它们等可能。分别用观察次数除以48。"),
    tr("결과 1은 12/48 = 1/4, 결과 2는 36/48 = 3/4예요. 자료에 맞는 모델은 두 결과의 가능성을 다르게 나타내요. 결과가 두 종류라고 해서 각각 1/2로 두면 안 돼요.", "Outcome 1 has relative frequency 12/48 = 1/4, and Outcome 2 has 36/48 = 3/4. The data-based model gives the outcomes different probabilities; two categories do not automatically mean 1/2 each.", "结果1的相对频率为12/48 = 1/4，结果2为36/48 = 3/4。基于数据的模型为两种结果分配不同概率；结果有两类并不表示各为1/2。"), "g7spcm-two-outcomes-48");

  practiceItem("07", "7.SP.C.8c",
    tr("독립적인 두 사건의 성공 확률이 각각 0.4예요. 숫자 카드 0부터 9까지를 이용해 ‘두 번 중 적어도 한 번 성공’을 모의실험하는 방법은 무엇인가요?", "Two independent events each have probability 0.4. Which method simulates at least one success in two trials using digits 0 through 9?", "两个相互独立的事件各有0.4的成功概率。用数字0到9模拟两次试验中至少成功一次，哪种方法正确？"),
    [tr("각 숫자를 같은 가능성으로 뽑되 0, 1, 2만 성공으로 정하고, 두 숫자 중 적어도 하나가 성공인지 세어요.", "Choose digits equally likely, mark only 0, 1, and 2 as successes, and count pairs with at least one success.", "等可能地抽取数字，只把0、1、2规定为成功，并统计至少有一个成功数字的数对。"), tr("매 시행에서 0부터 9까지 중 두 숫자를 각각 독립적으로 새로 뽑아요. 0, 1, 2, 3을 성공으로 정하고, 한 쌍에 성공 숫자가 하나 이상 있는지 세어요.", "For each trial, draw two fresh digits independently and equally likely from 0 through 9. Mark 0, 1, 2, and 3 as successes, and count a pair if it has at least one success digit.", "每次试验都从0到9中独立、等可能地重新抽取两个数字。把0、1、2、3规定为成功，并统计一对中至少有一个成功数字的情况。"), tr("한 숫자를 뽑아 두 번 모두 같은 숫자로 기록하고, 정확히 한 번 성공한 것으로 세어요.", "Draw one digit and reuse it for both trials, counting exactly one success.", "抽取一个数字并在两次试验中重复使用，只统计恰好成功一次的情况。"), tr("0부터 9까지에서 두 숫자를 겹치지 않게 뽑고, 적어도 하나가 성공이면 세어요.", "Draw two different digits without replacement from 0 through 9, and count a pair if at least one is a success.", "从0到9中不放回地抽取两个不同数字，并统计至少有一个成功数字的数对。")], 1,
    tr("10가지 숫자 가운데 성공 숫자를 4가지로 두고, 매 시행의 두 자리를 모두 새로 뽑으세요. 한 쌍이 시행 하나예요.", "Use four of the ten digits for success and draw both digits afresh on every trial. One pair is one trial.", "把十个数字中的四个规定为成功，每次试验都重新抽取两个数字。一对数字算一次试验。"),
    tr("0, 1, 2, 3은 10가지 숫자 중 4가지라 한 숫자의 성공 확률은 4/10 = 0.4예요. 두 숫자를 독립적으로 뽑아 한 쌍을 만들고, 적어도 하나가 성공 숫자이면 성공 시행으로 세어요. 숫자를 다시 뽑지 않으면 두 사건이 독립적이지 않을 수 있어요. 정확히 한 번만 성공을 세는 것도 ‘적어도 한 번’과 달라요.", "Four of the ten digits are successes, so one digit succeeds with probability 4/10 = 0.4. Draw two digits independently to make one trial, and count it as a success if at least one is a success digit. Without replacement, the two events may not be independent. Counting exactly one success is different from counting at least one.", "十个数字中有四个成功数字，因此单个数字成功的概率为4/10 = 0.4。独立抽取两个数字组成一次试验，只要至少一个是成功数字就计为成功。不放回抽取可能使两个事件不独立。只统计恰好成功一次，也不同于统计至少成功一次。"));

  practiceItem("08", "7.SP.C.8c",
    tr("각 숫자 쌍은 서로 독립적으로 뽑은 두 숫자로 이루어진 모의실험 한 번이에요. 0, 1, 2, 3을 성공 숫자로 정할 때, 기록에서 적어도 한 번 성공한 시행의 상대도수는 얼마인가요?", "Each pair is one simulated trial with two independent digits. With 0, 1, 2, and 3 marked as successes, what is the relative frequency of at least one success in the recorded trials?", "每一对数字表示一次由两个独立数字组成的模拟试验。按0、1、2、3为成功数字的规则，记录中至少成功一次的相对频率是多少？"),
    [tr("1/6", "1/6", "1/6"), tr("1/2", "1/2", "1/2"), tr("2/3", "2/3", "2/3"), tr("1/3", "1/3", "1/3")], 1,
    tr("숫자 한 쌍을 시행 한 번으로 세세요. 한 쌍에서 0, 1, 2, 3 가운데 하나 이상이 나오면 성공이에요.", "Count each pair as one trial. A pair succeeds if at least one digit is 0, 1, 2, or 3.", "每一对数字算一次试验。只要其中至少一个数字是0、1、2或3，这一对就算成功。"),
    tr("기록된 여섯 쌍 가운데 81, 37, 20은 각각 0부터 3까지의 숫자를 하나 이상 포함하고, 나머지 세 쌍은 포함하지 않아요. 성공 시행은 3번이므로 상대도수는 3/6 = 1/2예요. 이 값은 여섯 번의 모의실험 결과이지, 이론적 확률을 보장하는 값은 아니에요.", "Among the six recorded pairs, 81, 37, and 20 each contain at least one digit from 0 through 3; the other three do not. There are 3 successful trials, so the relative frequency is 3/6 = 1/2. This describes the six simulations, not a guaranteed theoretical probability.", "六对记录中，81、37、20各至少含有一个0到3的数字，其余三对没有。因此成功试验有3次，相对频率为3/6 = 1/2。这描述的是六次模拟结果，并非理论概率的保证值。"), "g7spcm-simulated-pairs-06");

  recheckItem("01", "7.SP.C.5",
    tr("공정한 주사위의 눈은 1부터 6까지예요. 한 번 굴려 ‘1부터 6까지의 눈이 나온다’는 사건의 확률은 얼마인가요?", "A fair die has faces numbered 1 through 6. What is the probability that one roll shows a number from 1 through 6?", "一枚均匀骰子的点数为1到6。掷一次，点数在1到6之间的概率是多少？"),
    [tr("0", "0", "0"), tr("1/2", "1/2", "1/2"), tr("1", "1", "1"), tr("1/6", "1/6", "1/6")], 2,
    tr("주사위의 여섯 면을 모두 살펴보세요. 조건에 맞지 않는 면이 있나요?", "Check all six faces. Is there any face that does not fit the event?", "检查骰子的六个面。有没有不符合条件的面？"),
    tr("여섯 면이 모두 1부터 6까지의 숫자예요. 조건에 맞는 결과가 반드시 나오므로 확률은 1이에요. 불가능한 사건의 확률은 0이고, 반반인 사건의 확률은 1/2예요.", "All six faces show a number from 1 through 6, so the event is certain and its probability is 1. An impossible event has probability 0; an event with equal chances of happening and not happening has probability 1/2.", "六个面上的数字都在1到6之间，因此事件一定发生，概率为1。不可能事件的概率为0，发生与不发生可能性相同的事件概率为1/2。"));

  recheckItem("02", "7.SP.C.6",
    tr("한 사건의 확률이 1/5인 시행을 150번 한다면 성공은 몇 번쯤 일어날 것으로 예상하나요?", "If an event has probability 1/5, about how many successes would you predict in 150 trials?", "某事件的概率为1/5。进行150次试验，预计成功多少次左右？"),
    [tr("약 15번", "About 15", "大约15次"), tr("약 20번", "About 20", "大约20次"), tr("반드시 정확히 30번", "Exactly 30, for certain", "一定恰好30次"), tr("약 30번이며 실제 횟수는 달라질 수 있어요.", "About 30; the actual count may differ.", "大约30次；实际次数可能不同。")], 3,
    tr("150의 1/5을 구하세요. 계산한 예상값은 실제 결과의 보장이 아니에요.", "Find 1/5 of 150. The predicted value is not a guarantee of the actual result.", "求150的1/5。预计值并不保证实际结果。"),
    tr("150 × 1/5 = 30이므로 약 30번을 예상해요. 실제 횟수는 시행의 우연성 때문에 30번과 다를 수 있어요.", "Since 150 × 1/5 = 30, predict about 30 successes. Chance may make the actual count different from 30.", "因为150 × 1/5 = 30，所以预计成功约30次。受偶然因素影响，实际次数可能与30不同。"));

  recheckItem("03", "7.SP.C.7b",
    tr("50번의 시행에서 세 결과가 차례로 10번, 30번, 10번 관찰되었어요. 가운데 결과에 배정할 확률을 자료에 맞게 고르세요.", "In 50 trials, three outcomes were observed 10, 30, and 10 times, in that order. Choose the data-based probability for the middle outcome.", "在50次试验中，三种结果依次观察到10次、30次、10次。选择符合数据的中间结果概率。"),
    [tr("1/5", "1/5", "1/5"), tr("1/2", "1/2", "1/2"), tr("3/10", "3/10", "3/10"), tr("3/5", "3/5", "3/5")], 3,
    tr("가운데 결과의 관찰 횟수를 전체 50번으로 나누어 상대도수를 구하세요.", "Divide the middle outcome's count by the total of 50 trials to find its relative frequency.", "用中间结果的观察次数除以试验总数50，求出相对频率。"),
    tr("가운데 결과는 30번 관찰되었어요. 상대도수는 30/50 = 3/5이므로 자료에 바탕을 둔 모델은 그 결과에 확률 3/5를 배정해요.", "The middle outcome occurred 30 times. Its relative frequency is 30/50 = 3/5, so a data-based model assigns it probability 3/5.", "中间结果观察到30次。相对频率为30/50 = 3/5，因此基于数据的模型为该结果分配概率3/5。"), "g7spcm-recheck-counts-50");

  recheckItem("04", "7.SP.C.8c",
    tr("각 숫자 쌍은 두 자리 숫자를 독립적으로 뽑은 한 번의 시행이에요. 한 쌍의 두 숫자가 모두 0부터 3까지이면 성공이라고 할 때, 성공의 상대도수는 얼마인가요?", "Each pair is one trial made by independently drawing two digits. A trial succeeds if both digits are from 0 through 3. What is the relative frequency of success?", "每一对数字表示一次由两个独立抽取的数字组成的试验。如果一对中的两个数字都在0到3之间，则为成功。成功的相对频率是多少？"),
    [tr("1/8", "1/8", "1/8"), tr("1/4", "1/4", "1/4"), tr("3/8", "3/8", "3/8"), tr("1/2", "1/2", "1/2")], 2,
    tr("한 숫자만 성공인지 보는 것이 아니라, 두 숫자가 모두 조건을 만족하는 쌍을 세세요.", "Count pairs in which both digits meet the condition, not pairs with only one qualifying digit.", "不要只看一个数字是否符合条件，要统计两个数字都符合条件的数对。"),
    tr("여덟 시행 중 03, 22, 33의 세 쌍은 두 숫자가 모두 0부터 3까지예요. 첫 쌍 03도 0과 3이 각각 조건에 맞아요. 성공 시행은 3번이므로 상대도수는 3/8이에요.", "Of the eight trials, 03, 22, and 33 have both digits from 0 through 3. In the first pair, 03, both 0 and 3 qualify. There are 3 successes, so the relative frequency is 3/8.", "八次试验中，03、22、33这三对的两个数字都在0到3之间。第一对03中的0和3都符合条件。成功试验有3次，因此相对频率为3/8。"), "g7spcm-recheck-pairs-08");

  const conceptAnchors = Object.freeze([
    Object.freeze({ id: "unit-concept-1", conceptId: "probability-scale" }),
    Object.freeze({ id: "unit-concept-2", conceptId: "relative-frequency" }),
    Object.freeze({ id: "unit-concept-3", conceptId: "model-experiment" }),
    Object.freeze({ id: "unit-concept-4", conceptId: "simulation" })
  ]);

  const strands = Object.freeze({
    "7.SP.C.5": tr("가능성의 크기", "Likelihood", "可能性大小"),
    "7.SP.C.6": tr("상대도수로 확률 추정", "Estimate with relative frequency", "用相对频率估计概率"),
    "7.SP.C.7b": tr("자료로 확률 모델 만들기", "Build a probability model from data", "依据数据建立概率模型"),
    "7.SP.C.8c": tr("모의실험으로 복합사건", "Simulate compound events", "用模拟试验研究复合事件")
  });

  const visuals = Object.freeze({
    "g7spcm-run-comparison": {
      label: tr("시행 기록: 첫째 24번 중 7번, 둘째 120번 중 32번", "Trial records: first, 7 of 24; second, 32 of 120", "试验记录：第一组24次中7次；第二组120次中32次"),
      caption: tr("두 시행 기록", "Two trial records", "两组试验记录"),
      columns: [tr("기록", "Record", "记录"), tr("사건 횟수", "Event count", "事件次数"), tr("시행 횟수", "Trials", "试验次数")],
      rows: [[tr("첫째", "First", "第一组"), "7", "24"], [tr("둘째", "Second", "第二组"), "32", "120"]]
    },
    "g7spcm-outcomes-80": {
      label: tr("80번의 시행에서 A는 16번, B는 24번, C는 40번 관찰됨", "In 80 trials, A occurred 16 times, B 24 times, and C 40 times", "80次试验中，A出现16次，B出现24次，C出现40次"),
      caption: tr("80번의 관찰 횟수", "Counts in 80 trials", "80次试验的观察次数"),
      columns: [tr("결과", "Outcome", "结果"), tr("관찰 횟수", "Count", "次数"), tr("전체", "Total", "总数")],
      rows: [["A", "16", "80"], ["B", "24", "80"], ["C", "40", "80"]]
    },
    "g7spcm-two-outcomes-48": {
      label: tr("결과 1은 48번 중 12번, 결과 2는 48번 중 36번 관찰됨", "Outcome 1: 12 of 48; Outcome 2: 36 of 48", "结果1：48次中12次；结果2：48次中36次"),
      caption: tr("48번의 관찰 기록", "Observed counts in 48 trials", "48次试验的观察记录"),
      columns: [tr("결과", "Outcome", "结果"), tr("관찰 횟수", "Count", "次数"), tr("시행", "Trials", "试验次数")],
      rows: [[tr("결과 1", "Outcome 1", "结果1"), "12", "48"], [tr("결과 2", "Outcome 2", "结果2"), "36", "48"]]
    },
    "g7spcm-simulated-pairs-06": {
      label: tr("여섯 번의 모의실험 숫자 쌍: 81, 44, 37, 20, 95, 68", "Six simulated digit pairs: 81, 44, 37, 20, 95, 68", "六次模拟试验的数字对：81、44、37、20、95、68"),
      caption: tr("기록한 숫자 쌍", "Recorded digit pairs", "记录的数字对"),
      columns: [tr("시행", "Trial", "试验"), tr("숫자 쌍", "Digit pair", "数字对")],
      rows: [["1", "81"], ["2", "44"], ["3", "37"], ["4", "20"], ["5", "95"], ["6", "68"]]
    },
    "g7spcm-recheck-counts-50": {
      label: tr("50번의 시행에서 순서대로 결과 1은 10번, 결과 2는 30번, 결과 3은 10번 관찰됨", "In 50 trials, Outcomes 1, 2, and 3 occurred 10, 30, and 10 times", "50次试验中，结果1、2、3依次出现10次、30次、10次"),
      caption: tr("50번의 관찰 횟수", "Counts in 50 trials", "50次试验的观察次数"),
      columns: [tr("결과", "Outcome", "结果"), tr("관찰 횟수", "Count", "次数"), tr("전체", "Total", "总数")],
      rows: [[tr("결과 1", "Outcome 1", "结果1"), "10", "50"], [tr("결과 2", "Outcome 2", "结果2"), "30", "50"], [tr("결과 3", "Outcome 3", "结果3"), "10", "50"]]
    },
    "g7spcm-recheck-pairs-08": {
      label: tr("여덟 번의 모의실험 숫자 쌍: 03, 14, 22, 70, 33, 91, 40, 58", "Eight simulated digit pairs: 03, 14, 22, 70, 33, 91, 40, 58", "八次模拟试验的数字对：03、14、22、70、33、91、40、58"),
      caption: tr("기록한 숫자 쌍", "Recorded digit pairs", "记录的数字对"),
      columns: [tr("시행", "Trial", "试验"), tr("숫자 쌍", "Digit pair", "数字对")],
      rows: [["1", "03"], ["2", "14"], ["3", "22"], ["4", "70"], ["5", "33"], ["6", "91"], ["7", "40"], ["8", "58"]]
    }
  });

  function escapeHtml(value) {
    return String(value).replace(/[&<>\"]/g, function (character) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" })[character];
    });
  }
  function localized(value, locale) {
    const index = locale === "ko" ? 0 : locale === "zh-Hans" ? 2 : 1;
    return Array.isArray(value) ? value[index] || value[1] : String(value);
  }
  function renderVisual(candidate, locale) {
    const visual = candidate && visuals[candidate.visual];
    if (!visual) return "";
    const caption = escapeHtml(localized(visual.caption, locale));
    const label = escapeHtml(localized(visual.label, locale));
    const cellStyle = " style=\"padding:.2em .35em;border:1px solid #b8c5d3;text-align:left;overflow-wrap:anywhere\"";
    const headers = visual.columns.map(function (column) {
      return "<th scope=\"col\"" + cellStyle + ">" + escapeHtml(localized(column, locale)) + "</th>";
    }).join("");
    const rows = visual.rows.map(function (row) {
      return "<tr>" + row.map(function (value, index) {
        const content = escapeHtml(localized(value, locale));
        return index === 0
          ? "<th scope=\"row\"" + cellStyle + ">" + content + "</th>"
          : "<td" + cellStyle + ">" + content + "</td>";
      }).join("") + "</tr>";
    }).join("");
    return "<figure class=\"g7spcm-data-figure\" role=\"group\" aria-label=\"" + label + "\" style=\"margin:.45em 0;max-width:100%\">" +
      "<table class=\"g7spcm-data-table\" style=\"width:min(100%,92mm);table-layout:fixed;border-collapse:collapse;background:#fff;font:8pt/1.3 Arial,sans-serif;overflow-wrap:anywhere\">" +
      "<caption style=\"padding:.2em 0;text-align:left;font-weight:700;white-space:normal\">" + caption + "</caption>" +
      "<thead><tr>" + headers + "</tr></thead><tbody>" + rows + "</tbody></table></figure>";
  }

  const config = {
    cluster: "7.SP.C.models",
    range: "7.SP.C.5–6 · 7b · 8c",
    title: tr("확률 모델과 모의실험", "Probability models and simulation", "概率模型与模拟试验"),
    subtitle: tr("가능성을 자료와 모의실험으로 살펴봐요", "Explore likelihood with data and simulated trials", "用数据和模拟试验研究可能性"),
    scopeNotice: tr(
      "가능성의 크기를 읽고, 상대도수로 확률을 추정하며, 자료에 맞는 확률 모델과 복합사건 모의실험을 살펴보세요.",
      "Interpret likelihood, estimate probability with relative frequency, build models from data, and simulate compound events.",
      "判断可能性大小，用相对频率估计概率，依据数据建立模型，并模拟复合事件。"
    ),
    strands,
    concepts,
    practice,
    recheck,
    teacherObservation: tr(
      "학생이 0, 1/2, 1의 의미를 구별하고, 시행 자료의 상대도수를 전체 시행 횟수와 함께 설명하는지 살펴보세요. 관찰 자료에서 각 결과의 가능성이 같다고 단정하지 않는지, 모의실험에서는 한 쌍을 시행 하나로 세고 ‘적어도 한 번’과 ‘둘 다’를 구별하는지도 확인하세요.",
      "Check that learners distinguish 0, 1/2, and 1; explain relative frequency with the total number of trials; and do not assume outcomes are equally likely from the number of categories alone. In simulations, check that one pair counts as one trial and that learners distinguish ‘at least one’ from ‘both.’",
      "观察学生能否区分0、1/2和1，并结合试验总次数解释相对频率；检查他们是否仅因结果类别数量而假定等可能。模拟试验中，每一对数字应算一次试验，并要区分“至少一次”和“两次都成功”。"
    ),
    reflection: tr("모델의 예상과 시행 자료가 다를 때 무엇을 확인할까요?", "What should you check when a model and trial data differ?", "模型预测与试验数据不同时，应该检查什么？"),
    reflectionPrompt: tr(
      "한 확률 모델을 정하고 시행 횟수와 사건 횟수를 기록하는 계획을 쓰세요. 상대도수를 계산하고, 여러 묶음의 결과를 이론적 확률과 비교하세요. 결과가 다른 이유와 한 묶음만으로 단정할 수 없는 점을 설명하세요.",
      "Choose a probability model and plan how to record the number of trials and event occurrences. Calculate relative frequencies and compare several batches with the theoretical probability. Explain why results may differ and what one batch cannot establish.",
      "选择一个概率模型，计划记录试验次数和事件发生次数。计算相对频率，并把多批结果与理论概率比较。说明结果可能不同的原因，以及仅凭一批数据不能断定什么。"
    ),
    renderVisual
  };

  const simulationDefaults = Object.freeze({
    defaultDataSource: "observed-data",
    observedDataProvided: false,
    defaultTrialCount: 100,
    dataChoiceOptions: Object.freeze(["observed-data", "model-simulation"]),
    observedDataInstruction: tr(
      "기본 자료 선택은 실제 시행에서 수집한 관찰 자료예요. 아직 자료가 없으면 실제 시행을 먼저 하고, 관찰값을 만들어 넣지 마세요.",
      "The default data choice is observations collected in an actual experiment. If none have been collected, run the experiment first; do not invent observations.",
      "默认数据来源为实际试验中收集的观测数据。若尚未收集数据，请先进行实际试验；不要编造观测值。"
    )
  });

  const workbook = core.makeUnit(config);
  const conceptPages = Object.freeze(workbook.pack.conceptPages.map(function (page, index) {
    const anchor = conceptAnchors[index];
    return Object.freeze({
      ...page,
      id: anchor.id,
      anchor: anchor.id,
      href: "#" + anchor.id,
      conceptId: anchor.conceptId,
      kind: index === 3 ? "simulation" : "paper"
    });
  }));
  const pack = Object.freeze({
    ...workbook.pack,
    conceptPages,
    standards: Object.freeze({
      "7.SP.C.5": Object.freeze(["7.SP.C.5"]),
      "7.SP.C.6": Object.freeze(["7.SP.C.6"]),
      "7.SP.C.7b": Object.freeze(["7.SP.C.7b"]),
      "7.SP.C.8c": Object.freeze(["7.SP.C.8c"])
    }),
    simulationDefaults,
    ui: Object.freeze({
      ...workbook.pack.ui,
      sectionLabels: Object.freeze({
        ...workbook.pack.ui.sectionLabels,
        lesson4: tr("개념 4", "Concept 4", "概念 4")
      })
    })
  });

  function validatePack() {
    workbook.validatePack();
    if (pack.clusterId !== "7.SP.C.models" || pack.standardRange !== "7.SP.C.5–6 · 7b · 8c" ||
      pack.completionKey !== "gfield-unit-workbook:7.SP.C.models:v1" ||
      pack.conceptPages.length !== 4 || pack.conceptPages[3].id !== "unit-concept-4" ||
      pack.conceptPages[3].anchor !== "unit-concept-4" || pack.workbookItems.length !== 8 ||
      pack.recheckItems.length !== 4 || Object.keys(pack.standards).length !== 4 ||
      pack.simulationDefaults.defaultDataSource !== "observed-data" || pack.simulationDefaults.observedDataProvided) {
      throw new Error("G7_SPC_MODELS_WORKBOOK_INVALID");
    }
    return true;
  }

  validatePack();
  return Object.freeze({
    ...workbook,
    pack,
    validatePack
  });
});
