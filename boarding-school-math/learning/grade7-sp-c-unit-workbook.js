(function (root, factory) {
  const workbook = factory();
  if (typeof module === "object" && module.exports) module.exports = workbook;
  if (root) root.GFIELDGrade7SPCUnitWorkbook = workbook;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const locales = ["ko", "en", "zh-Hans"];
  const tr = (ko, en, zh) => Object.freeze({ ko, en, "zh-Hans": zh });
  const text = (copy, locale) => copy[locale] || copy.en;
  const labels = Object.freeze({
    single: tr("한 번의 시행", "One trial", "一次试验"),
    pairs: tr("두 결과의 순서쌍", "Ordered pairs of outcomes", "结果的有序数对"),
    recheck: tr("확률 다시 확인하기", "Recheck probability", "巩固概率")
  });
  const singleStandards = Object.freeze(["7.SP.C.7a"]);
  const compoundStandards = Object.freeze(["7.SP.C.8a", "7.SP.C.8b"]);
  const spinnerPrompt = tr("1부터 8까지 적힌 크기가 같은 여덟 칸의 회전판을 한 번 돌립니다. 3의 배수가 나올 확률을 구하세요. 분수나 소수로 쓰세요.", "A spinner has eight equal sectors numbered 1 to 8. What is the probability of a multiple of 3? Write a fraction or a decimal.", "转盘分成大小相同的8格，编号1到8。转动一次，求转到3的倍数的概率。用分数或小数作答。");
  const dicePrompt = tr("공정한 주사위 두 개를 굴립니다. 눈의 합이 5일 확률을 구하세요.", "Roll two fair dice. What is the probability that their sum is 5?", "掷两枚均匀的骰子。求点数之和为5的概率。");
  const interval = n => Array.from({ length: n }, (_, index) => index + 1);
  function item(id, section, trial, prompt, first, second, event, replacement = true) {
    const outcomes = second
      ? first.flatMap(a => second.filter(b => replacement || a !== b).map(b => Object.freeze([a, b])))
      : first;
    return Object.freeze({
      id: "g7spc-" + id, section, strand: trial, prompt, responseFormat: "decimal-or-fraction",
      standardIds: second ? compoundStandards : singleStandards,
      outcomes: Object.freeze(outcomes), eventOutcomes: Object.freeze(outcomes.filter(event)),
      rows: first.length, columns: second?.length || 0, replacement
    });
  }
  function single(id, size, prompt, condition, section = "single") {
    return item(id, section, "single", prompt, interval(size), null, condition);
  }
  function pairs(id, rows, columns, prompt, condition, section = "pairs", replacement = true) {
    return item(id, section, "pairs", prompt, interval(rows), interval(columns), condition, replacement);
  }
  const workbookItems = Object.freeze([
    single("01", 8, spinnerPrompt, n => n % 3 === 0),
    single("02", 10, tr("같은 크기의 번호표 1번부터 10번까지 잘 섞어 하나를 뽑습니다. 7 이상이 나올 확률을 구하세요.", "Mix ten identical-sized tickets numbered 1 to 10 and draw one at random. What is the probability that its number is at least 7?", "把编号1到10、大小相同的10张号码纸混匀，随机抽出一张。求号码至少为7的概率。"), n => n >= 7),
    single("03", 6, tr("공정한 주사위를 한 번 굴립니다. 눈이 7 이상일 확률을 구하세요.", "Roll a fair six-sided die. What is the probability of rolling at least 7?", "掷一枚均匀的六面骰子。求点数至少为7的概率。"), n => n >= 7),
    single("04", 9, tr("크기가 같은 구슬 9개에 1부터 9까지 번호가 적혀 있습니다. 하나를 무작위로 뽑을 때 번호가 4의 배수가 아닐 확률을 구하세요.", "Nine same-sized beads are numbered 1 to 9. Draw one at random. What is the probability that its number is not a multiple of 4?", "9颗大小相同的珠子编号1到9。随机抽一颗，求编号不是4的倍数的概率。"), n => n % 4 !== 0),
    pairs("05", 6, 6, dicePrompt, ([a, b]) => a + b === 5),
    pairs("06", 3, 4, tr("첫 회전판에는 1·2·3, 둘째 회전판에는 1·2·3·4가 적혀 있습니다. 각 회전판의 칸 크기는 같고, 두 회전판을 각각 한 번 독립적으로 돌립니다. 두 수의 곱이 4의 배수일 확률을 구하세요.", "One spinner has equal sectors numbered 1 to 3, and the other has equal sectors numbered 1 to 4. Spin each independently once. What is the probability that their product is a multiple of 4?", "两个转盘各格大小相同。第一个编号1到3，第二个编号1到4。分别独立转动一次，求两个数的乘积是4的倍数的概率。"), ([a, b]) => a * b % 4 === 0),
    pairs("07", 4, 4, tr("1부터 4까지 적힌 같은 크기의 카드를 무작위로 한 장씩 두 번 뽑습니다. 처음 뽑은 카드는 돌려놓지 않습니다. 두 번호의 합이 5일 확률을 구하세요.", "Draw two cards at random, one at a time, from four identical-sized cards numbered 1 to 4. The first card is not replaced. What is the probability that the sum is 5?", "从编号1到4、大小相同的4张卡片中随机依次抽出两张，第一张不放回。求两个号码的和为5的概率。"), ([a, b]) => a + b === 5, "pairs", false),
    pairs("08", 3, 3, tr("1·2·3이 적힌 같은 크기의 세 칸 회전판을 독립적으로 두 번 돌립니다. 한 번 이상 3이 나올 확률을 구하세요.", "Spin a spinner with three equal sectors numbered 1, 2 and 3 twice independently. What is the probability of getting a 3 at least once?", "独立转动两次转盘。转盘有大小相同的3格，编号1、2、3。求至少有一次转到3的概率。"), ([a, b]) => a === 3 || b === 3)
  ]);
  const recheckItems = Object.freeze([
    single("r01", 12, tr("1부터 12까지 적힌 같은 크기의 번호표 중 하나를 무작위로 뽑습니다. 5의 배수가 나올 확률을 구하세요.", "Choose one of twelve identical-sized tickets numbered 1 to 12 at random. What is the probability of a multiple of 5?", "从编号1到12、大小相同的12张号码纸中随机抽一张，求号码为5的倍数的概率。"), n => n % 5 === 0, "recheck"),
    single("r02", 6, tr("공정한 주사위를 한 번 굴립니다. 눈이 5나 6이 아닐 확률을 구하세요.", "Roll a fair six-sided die. What is the probability of getting neither a 5 nor a 6?", "掷一枚均匀的六面骰子。求点数既不是5也不是6的概率。"), n => n <= 4, "recheck"),
    pairs("r03", 4, 4, tr("같은 크기의 칸에 1부터 4까지 적힌 회전판을 독립적으로 두 번 돌립니다. 두 번째 수가 첫 번째 수보다 클 확률을 구하세요.", "Spin a spinner with four equal sectors numbered 1 to 4 twice independently. What is the probability that the second number is greater than the first?", "独立转动两次转盘。转盘分成大小相同的4格，编号1到4。求第二次的号码大于第一次的概率。"), ([a, b]) => b > a, "recheck"),
    pairs("r04", 5, 5, tr("1부터 5까지 적힌 같은 크기의 카드에서 두 장을 무작위로 한 장씩 뽑습니다. 처음 뽑은 카드는 돌려놓지 않습니다. 한 장 이상에서 1이 나올 확률을 구하세요.", "Draw two cards at random, one at a time, from five identical-sized cards numbered 1 to 5. Do not replace the first card. What is the probability that at least one card shows 1?", "从编号1到5、大小相同的5张卡片中随机依次抽出两张，第一张不放回。求至少一张的号码为1的概率。"), ([a, b]) => a === 1 || b === 1, "recheck", false)
  ]);
  const pack = Object.freeze({
    schemaVersion: 1, id: "gfield-grade7-sp-c-unit-workbook-v1", clusterId: "7.SP.C",
    completionKey: "gfield-unit-workbook:7.SP.C:v1",
    standardRange: "7.SP.C.7a · 7.SP.C.8a–b",
    standardsSource: "https://www.thecorestandards.org/Math/Content/7/SP/",
    contentOrigin: "gfield-original-authored-public-unit-workbook", conceptDelivery: "embedded",
    title: tr("확률과 결과의 목록", "Probability and possible outcomes", "概率与可能结果"),
    subtitle: tr("일어날 수 있는 결과를 모아 확률을 구하세요.", "List the possible outcomes and use them to find a probability.", "列出所有可能的结果，再求概率。"),
    scopeNotice: tr("가능성이 같은 결과와 두 번의 시행을 연습하는 단원입니다. 답을 쓴 뒤에는 결과를 빠짐없이 세는 방법도 설명해 보세요.", "Practise with equally likely outcomes and two-stage trials. After entering an answer, explain how you counted every possible outcome.", "练习等可能结果和两步试验。作答后，说说你怎样做到不漏数、不重复。"),
    conceptPages: Object.freeze([
      Object.freeze({
        title: tr("가능성이 같은 결과를 세기", "Count equally likely outcomes", "数等可能的结果"),
        body: tr("각 결과가 일어날 가능성이 같을 때, 사건에 해당하는 결과 수를 가능한 모든 결과 수로 나누면 확률이 됩니다. 크기가 다른 칸은 같은 가능성으로 세면 안 됩니다.", "When the outcomes are equally likely, divide the number that meet the condition by the total number of possible outcomes. Sectors of different sizes need different probabilities.", "各个结果等可能时，用符合条件的结果数除以所有可能的结果数。大小不同的扇区，转到的概率也不同。"),
        example: tr("크기가 같은 여섯 칸에 A, A, B, B, B, C가 적혀 있습니다. B인 칸은 3개이므로 B가 나올 확률은 3/6 = 1/2입니다. 분모는 서로 다른 글자의 수 3이 아니라 칸의 수 6입니다.", "Six equal sectors show A, A, B, B, B and C. Three of the six sectors show B, so its probability is 3/6 = 1/2. The denominator counts the six sectors.", "6个大小相同的扇区分别标着A、A、B、B、B、C。B占其中3格，所以转到B的概率为3/6 = 1/2。分母6表示扇区总数。")
      }),
      Object.freeze({
        title: tr("두 번의 결과를 표로 정리하기", "Organise two-stage outcomes", "用表格整理两步试验的结果"),
        body: tr("첫 번째 결과를 행에, 두 번째 결과를 열에 놓으면 한 칸이 하나의 순서쌍입니다. 서로 다른 카드를 뽑아 되돌려놓지 않으면 같은 카드를 두 번 뽑는 칸을 제외합니다. ‘한 번 이상’은 한 번도 일어나지 않은 칸을 빼서 셀 수도 있습니다. 예를 들어 주사위 두 개의 눈이 모두 4 이상이고 적어도 하나가 6인 경우를 셉니다. 조건에 맞지 않는 경우는 6이 한 번도 나오지 않는 25가지와, 한 눈이 6이고 다른 눈이 4 미만인 6가지예요. 두 경우가 겹치지 않으므로 확률은 1 − 25/36 − 6/36 = 5/36입니다.", "Put the first result on the rows and the second on the columns. Each cell is one ordered pair. For draws without replacement, exclude the cells that repeat the same card. For ‘at least once’, you can subtract the outcomes where it never happens. For two fair dice, suppose both rolls must be at least 4 and at least one must be 6. The 25 outcomes with no 6 and the 6 outcomes with one 6 and the other roll below 4 are two disjoint groups of failures. The probability of success is 1 − 25/36 − 6/36 = 5/36.", "第一步的结果放在行，第二步的结果放在列，每格表示一个有序数对。不放回抽卡时，划掉两次抽到同一张卡的格子。求“至少一次”时，也可以减去一次都没有发生的结果。例如，掷两颗均匀骰子，要求两颗的点数都至少为4，且至少一颗为6。不符合条件的结果分成两组：没有6的25种，以及一颗为6、另一颗小于4的6种。两组互不重叠，所求概率为1 − 25/36 − 6/36 = 5/36。"),
        example: tr("1·2·3 카드에서 두 장을 뽑고 첫 카드를 돌려놓지 않으면 첫 카드마다 둘째 카드가 두 가지이므로 순서쌍은 6개입니다. 합이 4인 (1, 3), (3, 1) 두 쌍만 해당하므로 확률은 2/6 = 1/3입니다.", "Draw two of the cards numbered 1, 2 and 3 without replacement. Each first card leaves two possibilities, so there are six ordered pairs. The two pairs with sum 4 are (1, 3) and (3, 1). The probability is 2/6 = 1/3.", "从编号1、2、3的卡片中依次抽两张，第一张不放回。每种第一张卡都对应两种第二张卡，所以有6个有序数对。和为4的只有（1，3）和（3，1），概率为2/6 = 1/3。")
      })
    ]),
    teacherObservation: tr("학생이 글자 종류와 개별 결과를 구별하는지 확인하세요. 두 번 뽑기에서는 복원 여부를 먼저 말하고 표를 완성하게 하세요.", "Check that the learner distinguishes labels from individual outcomes. Ask them to state whether the first draw is replaced, then complete the table.", "检查学生能否区分类别标签与单个结果。做两次抽取时，先说明是否放回，再完成表格。"),
    reflection: tr("돌려놓으면 무엇이 달라질까요?", "What changes with replacement?", "放回后有什么变化？"),
    reflectionPrompt: tr("1·2·3 카드 문제를 되돌려놓는 경우로 바꿔 보세요. 가능한 모든 순서쌍과 합이 4인 순서쌍을 각각 찾아 두 확률을 비교하세요.", "Repeat the example with cards 1, 2 and 3, this time replacing the first card. List all ordered pairs and the pairs with sum 4, then compare the probabilities.", "把编号1、2、3的卡片例题改为抽出第一张后放回。列出所有有序数对，再找出和为4的数对并比较两种概率。"),
    printPlan: Object.freeze({ itemsPerPracticePage: 2 }),
    ui: Object.freeze({ sectionLabels: labels }),
    workbookItems, recheckItems, strands: labels
  });

  function solveItem(candidate) {
    let a = candidate.eventOutcomes.length;
    let b = candidate.outcomes.length;
    const count = a, total = b;
    while (b) [a, b] = [b, a % b];
    return [count / a, total / a];
  }
  function formatResult(candidate) {
    const [n, d] = solveItem(candidate);
    return d === 1 ? String(n) : n + "/" + d;
  }
  function evaluateResponse(candidate, response) {
    const input = String(response).normalize("NFKC").trim();
    const [n, d] = solveItem(candidate);
    const fraction = /^(\d{1,8})\s*\/\s*(\d{1,8})$/.exec(input);
    if (fraction) return Number(fraction[2]) > 0 && Number(fraction[1]) * d === Number(fraction[2]) * n;
    if (!/^(?:\d{1,3}(?:\.\d{1,8})?|\.\d{1,8})$/.test(input)) return false;
    const digits = input.split(".")[1]?.length || 0;
    return Number(input.replace(".", "")) * d === n * 10 ** digits;
  }
  const hintSingle = tr("조건에 맞는 결과 수가 분자, 가능한 모든 결과 수가 분모입니다.", "Put the number of outcomes that meet the condition in the numerator and the total number in the denominator.", "把符合条件的结果数作为分子，把所有可能结果的总数作为分母。");
  const hintPair = tr("첫 번째 결과와 두 번째 결과의 조합을 한 칸씩 세세요. 가능한 칸 중 조건에 맞는 칸은 몇 개인가요?", "Count each possible pair of first and second results once. How many possible cells meet the condition?", "每个可能的有序数对只数一次。符合条件的格子有几个？");
  const hintNoReplacement = tr("같은 카드를 두 번 뽑는 칸은 분자와 분모 어디에도 넣지 않아요.", "Leave cells that repeat the first card out of both counts.", "两次抽到同一张卡的格子不计入分子，也不计入分母。");
  function hintFor(candidate, locale) {
    return text(candidate.columns ? candidate.replacement ? hintPair : hintNoReplacement : hintSingle, locale);
  }
  function solutionFor(candidate, locale) {
    const count = candidate.eventOutcomes.length, total = candidate.outcomes.length;
    const ordered = candidate.eventOutcomes.map(value => Array.isArray(value) ? "(" + value.join(", ") + ")" : String(value)).join(", ");
    const enumeration = ordered ? text(tr(" 해당 결과는 " + ordered + "입니다.", " The matching outcomes are " + ordered + ".", "符合条件的结果为 " + ordered + "。"), locale) : "";
    const fraction = count + "/" + total, answer = formatResult(candidate);
    const equation = fraction === answer ? fraction : fraction + " = " + answer;
    return text(tr("가능한 결과 " + total + "개 중 " + count + "개가 조건에 맞습니다.", count + " of the " + total + " possible outcomes meet the condition.", "全部 " + total + " 个可能结果中，有 " + count + " 个符合条件。"), locale) +
      enumeration + text(tr(" 따라서 확률은 " + equation + "입니다.", " The probability is " + equation + ".", "因此，概率为 " + equation + "。"), locale);
  }
  const tableLabel = tr("순서쌍 표. 행은 첫 번째 결과, 열은 두 번째 결과", "Ordered pairs. Rows show the first result and columns show the second", "有序数对表。行表示第一次，列表示第二次");
  const impossible = tr("불가능", "Impossible", "不可能");
  function renderVisual(candidate, locale) {
    if (!candidate.columns) return "";
    const columns = interval(candidate.columns);
    const headers = columns.map(b => '<th scope="col">' + b + '</th>').join("");
    const body = interval(candidate.rows).map(a => {
      const cells = columns.map(b => candidate.replacement || a !== b
        ? "<td>(" + a + ", " + b + ")</td>"
        : '<td aria-label="' + text(impossible, locale) + '">—</td>').join("");
      return '<tr><th scope="row">' + a + '</th>' + cells + "</tr>";
    }).join("");
    return '<table class="probability-outcomes" aria-label="' + text(tableLabel, locale) + '"><thead><tr><td></td>' + headers + '</tr></thead><tbody>' + body + '</tbody></table>';
  }
  function validatePack() {
    const items = [...workbookItems, ...recheckItems];
    if (new Set(items.map(entry => entry.id)).size !== items.length || items.some(entry =>
      !entry.outcomes.length || !locales.every(locale => entry.prompt[locale]) || !evaluateResponse(entry, formatResult(entry)))) {
      throw new Error("GRADE7_PROBABILITY_INVALID_ITEM");
    }
    return true;
  }
  return Object.freeze({ pack, validatePack, solveItem, formatResult, evaluateResponse, hintFor, solutionFor, renderVisual });
});
