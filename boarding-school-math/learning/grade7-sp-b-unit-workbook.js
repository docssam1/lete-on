(function (root, factory) {
  const core = typeof module === "object" && module.exports
    ? require("./grade7-geometry-workbook-core.js")
    : root && root.GFIELDGrade7ChoiceWorkbookCore;
  if (!core || typeof core.makeUnit !== "function") throw new Error("G7_SPB_CHOICE_WORKBOOK_CORE_MISSING");
  const workbook = factory(core);
  if (typeof module === "object" && module.exports) module.exports = workbook;
  if (root) root.GFIELDGrade7SPBUnitWorkbook = workbook;
})(typeof window !== "undefined" ? window : globalThis, function (core) {
  "use strict";

  const tr = (ko, en, zh) => [ko, en, zh];
  const standards = Object.freeze(["7.SP.B.3", "7.SP.B.4"]);
  const practice = [];
  const recheck = [];

  function item(id, standard, prompt, choices, answer, hint, solution, visual) {
    const value = { id, standard, prompt, choices, answer, hint, solution };
    if (visual) value.visual = visual;
    return value;
  }
  function practiceItem(id, standard, prompt, choices, answer, hint, solution, visual) {
    practice.push(item("g7spb-" + id, standard, prompt, choices, answer, hint, solution, visual));
  }
  function recheckItem(id, standard, prompt, choices, answer, hint, solution, visual) {
    recheck.push(item("g7spb-r" + id, standard, prompt, choices, answer, hint, solution, visual));
  }

  const concepts = [
    {
      title: tr("두 분포의 중심과 겹침", "Centers and overlap in two distributions", "比较两个分布的中心与重叠"),
      body: tr(
        "같은 단위로 잰 두 집단의 자료는 점그래프를 같은 수직선에 맞춰 놓고 비교할 수 있어요. 중앙에 모인 값이 어디쯤인지 살피고, 두 그래프에서 점이 겹치는 구간과 겹치지 않는 구간도 봅니다. 점이 많이 겹치면 두 집단의 모든 사람이 다르다고 말할 수 없어요. 그래프는 관찰한 표본을 보여 줄 뿐, 각 사람의 값을 모두 알려 주지는 않습니다.",
        "Place two dot plots on the same number line when the groups were measured in the same units. Compare where the data cluster and where the plots overlap or separate. If many values overlap, do not describe every person in one group as different from every person in the other. A plot shows the observed samples, not every individual.",
        "如果两个群体使用相同单位测量，可以把两幅点图对齐在同一条数轴上。比较数据集中在哪里，以及两幅图在哪些位置重叠或分开。若有许多数据重叠，就不能说一个群体中的每个人都与另一个群体不同。图中显示的是已观察到的样本，不是每个人的情况。"
      ),
      example: tr(
        "두 학급에서 빌린 책 수를 조사했어요. A반은 3, 5, 7, 9, 11권이고 B반은 5, 7, 9, 11, 13권이에요. A반 관측값 5개 중 4개가 B반에도 있어 4/5가 겹칩니다. 표본 그래프만으로 모든 학생의 독서량을 단정하지 않아요.",
        "Two classes report books borrowed. Class A has 3, 5, 7, 9, 11 books and Class B has 5, 7, 9, 11, 13. Four of A's five observed values also appear in B, so 4/5 overlap. The sample plots do not establish what every student reads.",
        "调查两个班借阅的书本数。A班为3、5、7、9、11本，B班为5、7、9、11、13本。A班5个观测值中有4个也出现在B班，重叠比例为4/5。仅凭样本图，不能断定每位学生的阅读量。"
      )
    },
    {
      title: tr("평균과 평균절대편차로 비교하기", "Compare with the mean and mean absolute deviation", "用平均数和平均绝对偏差进行比较"),
      body: tr(
        "평균은 자료의 중심을 나타내고, 평균절대편차는 각 자료가 평균에서 떨어진 거리의 평균이에요. 평균과 평균절대편차는 함께 읽으면 중심의 차이와 자료의 산포를 비교할 수 있어요. 두 집단의 평균절대편차가 같다면 평균 차이가 그 공통 평균절대편차의 몇 배인지 말할 수 있습니다. 평균절대편차가 같아도 점그래프의 모양과 겹침을 함께 살펴야 해요.",
        "The mean describes a center. The mean absolute deviation (MAD) is the average distance of the data values from their mean. Read the mean and MAD together to compare centers and spread. If two groups have the same MAD, you can express their mean gap as a multiple of that common MAD. Equal MADs do not make the dot plots identical, so inspect their shapes and overlap too.",
        "平均数表示数据的中心。平均绝对偏差（MAD）是各数据与平均数之间距离的平均值。把平均数和平均绝对偏差放在一起，可以比较中心和离散程度。如果两个群体的平均绝对偏差相同，可以把平均数之差表示为这个共同平均绝对偏差的几倍。平均绝对偏差相同并不代表点图完全相同，还要观察图形和重叠情况。"
      ),
      example: tr(
        "두 표본의 평균이 각각 12분과 18분이고 평균절대편차가 둘 다 3분이라면, 표본 평균의 차이 6분은 공통 평균절대편차의 2배예요. 이 비교는 두 표본의 요약을 설명하며, 원인이나 모든 사람의 결과를 증명하지 않아요.",
        "Suppose two samples have means of 12 and 18 minutes and both have MAD 3 minutes. Their sample-mean gap of 6 minutes is 2 times the common MAD. This compares the two sample summaries; it does not prove a cause or describe every person.",
        "假设两个样本的平均数分别为12分钟和18分钟，平均绝对偏差都是3分钟。样本平均数相差6分钟，是共同平均绝对偏差的2倍。这是在比较两个样本的概括结果，并不能证明原因，也不能说明每个人的情况。"
      )
    },
    {
      title: tr("중앙값과 사분위범위로 살피기", "Use the median and interquartile range", "用中位数和四分位距观察分布"),
      body: tr(
        "중앙값은 정렬한 자료의 한가운데를 나타내고, 사분위범위(IQR)는 가운데 절반의 자료가 퍼진 정도를 나타내요. 큰 값이나 작은 값이 한쪽에 있어 분포가 치우쳤을 때는 중앙값과 사분위범위가 유용할 수 있습니다. 중심과 산포를 설명할 때는 자료의 모양과 상황을 함께 말해요. 표본에서 본 차이만으로 원인이나 모집단의 정확한 값을 단정하지 않습니다.",
        "The median is the middle of the ordered data, and the interquartile range (IQR) describes the spread of the middle half. They can be useful when a distribution is skewed or has an unusually distant value. Describe center and spread together with the data's shape and context. A sample difference alone does not establish a cause or an exact population value.",
        "中位数是排序后位于中间的数据，四分位距（IQR）表示中间一半数据的离散程度。当分布偏斜或有一个数据远离其他数据时，中位数和四分位距可能更有用。说明中心和离散程度时，要结合数据形状和情境。不能仅凭样本差异就断定原因或总体的精确数值。"
      ),
      example: tr(
        "두 표본의 중앙값이 모두 20점이고 사분위범위가 각각 4점과 7점이라면, 중앙의 값은 비슷하지만 두 번째 표본의 가운데 절반이 더 넓게 퍼져 있어요. 이것은 표본의 퍼짐 비교이지, 모든 학생의 점수 범위가 더 넓다는 뜻은 아니에요.",
        "If two samples both have median 20 points and IQRs of 4 and 7 points, their centers are alike while the middle half of the second sample is more spread out. This describes sample spread; it does not mean every student's score range is wider.",
        "如果两个样本的中位数都是20分，四分位距分别为4分和7分，那么两组中心相近，而第二个样本中间一半的数据更分散。这描述的是样本的离散程度，并不表示每位学生的分数范围都更大。"
      )
    }
  ];

  practiceItem("01", "7.SP.B.3",
    tr("두 점그래프에 나타난 값 가운데 A와 B 모두에서 관찰된 값은 몇 개인가요?", "How many observed values appear in both A and B?", "A和B中都出现了哪些观测值？一共有几个？"),
    [tr("3개", "3 values", "3个"), tr("2개", "2 values", "2个"), tr("4개", "4 values", "4个"), tr("5개", "5 values", "5个")], 0,
    tr("같은 값 위에 A와 B의 점이 각각 있는지 확인하세요.", "Check which tick values have at least one dot in both rows.", "查看哪些刻度值在A、B两行都至少有一个点。"),
    tr("A에는 6, 8, 10, 12, 14가 있고 B에는 10, 12, 14, 16, 18이 있어요. 공통 관측값은 10, 12, 14로 모두 3개입니다.", "A has 6, 8, 10, 12, 14; B has 10, 12, 14, 16, 18. The shared observed values are 10, 12, and 14, so there are 3.", "A有6、8、10、12、14，B有10、12、14、16、18。共同观测值是10、12、14，共3个。"), "dots-01");

  practiceItem("02", "7.SP.B.3",
    tr("A와 B의 평균은 각각 8과 14이고, 평균절대편차는 둘 다 2.4입니다. 두 평균의 차이는 공통 평균절대편차의 몇 배인가요?", "The means of A and B are 8 and 14, and both MADs are 2.4. The gap between the means is how many times the common MAD?", "A和B的平均数分别为8和14，平均绝对偏差都是2.4。两个平均数之差是共同平均绝对偏差的几倍？"),
    [tr("1.5배", "1.5 times", "1.5倍"), tr("2.5배", "2.5 times", "2.5倍"), tr("3배", "3 times", "3倍"), tr("4배", "4 times", "4倍")], 1,
    tr("먼저 두 평균의 차이를 구한 다음 2.4로 나누세요.", "Find the difference between the means, then divide it by 2.4.", "先求两个平均数之差，再除以2.4。"),
    tr("평균 차이는 14 − 8 = 6입니다. 6 ÷ 2.4 = 2.5이므로 평균 차이는 공통 평균절대편차의 2.5배입니다.", "The mean gap is 14 − 8 = 6. Since 6 ÷ 2.4 = 2.5, the gap is 2.5 times the common MAD.", "平均数之差为14 − 8 = 6。因为6 ÷ 2.4 = 2.5，所以平均数之差是共同平均绝对偏差的2.5倍。"), "dots-02");

  practiceItem("03", "7.SP.B.3",
    tr("두 집단의 평균은 3과 7이고 평균절대편차는 둘 다 1입니다. 평균 차이는 공통 평균절대편차의 몇 배인가요?", "The groups have means 3 and 7 and both have MAD 1. How many times the common MAD is the gap between the means?", "两个群体的平均数为3和7，平均绝对偏差都是1。平均数之差是共同平均绝对偏差的几倍？"),
    [tr("2배", "2 times", "2倍"), tr("3배", "3 times", "3倍"), tr("4배", "4 times", "4倍"), tr("5배", "5 times", "5倍")], 2,
    tr("평균의 차이를 구하고 평균절대편차 1과 비교하세요.", "Find the mean gap and compare it with the MAD of 1.", "先求平均数之差，再与平均绝对偏差1比较。"),
    tr("평균 차이는 7 − 3 = 4이고 공통 평균절대편차는 1입니다. 4 ÷ 1 = 4이므로 평균 차이는 4배입니다. 점그래프에서 값 5는 한 집단씩 모두 관찰됩니다.", "The mean gap is 7 − 3 = 4 and the common MAD is 1. Thus 4 ÷ 1 = 4. The value 5 appears once in each group's data.", "平均数之差为7 − 3 = 4，共同平均绝对偏差为1。因此4 ÷ 1 = 4。数值5在两个群体的数据中各出现一次。"), "dots-03");

  practiceItem("04", "7.SP.B.3",
    tr("A와 B의 점그래프를 함께 볼 때, 중심과 퍼짐을 가장 알맞게 설명한 것은 무엇인가요?", "Which statement best describes the centers and spread shown by the two dot plots?", "哪项最恰当地描述了两幅点图显示的中心和离散程度？"),
    [
      tr("A의 중심이 더 높고 B의 퍼짐은 훨씬 커요.", "A has the higher center, and B has much greater spread.", "A的中心较高，B的离散程度大得多。"),
      tr("두 그래프의 중심과 퍼짐은 모두 같아요.", "The two plots have the same center and the same spread.", "两幅图的中心和离散程度都相同。"),
      tr("B의 중심이 더 낮고 A의 자료가 더 넓게 퍼져 있어요.", "B has the lower center, and A's data are more spread out.", "B的中心较低，A的数据更加分散。"),
      tr("A의 중심이 더 낮고 퍼짐은 비슷하며 관찰값은 겹치지 않아요. 표본에서 겹치지 않았다고 앞으로도 겹치지 않는다고 단정할 수는 없어요.", "A has a lower center, the spreads are similar, and the observed values do not overlap. No overlap in these samples does not guarantee no future overlap.", "A的中心较低，离散程度相近，观测值没有重叠。但这些样本没有重叠，并不能保证以后也不会重叠。")
    ], 3,
    tr("점들이 놓인 수의 위치와 두 행에서 차지하는 폭을 따로 비교하세요.", "Compare the locations of the dots and the width of each row separately.", "分别比较点的位置和每一行数据覆盖的范围。"),
    tr("A의 중심은 10.5, B의 중심은 14.5로 A가 낮습니다. 두 집단의 평균절대편차는 모두 0.5라 퍼짐은 같고, 관찰값 범위는 10–11과 14–15로 겹치지 않습니다. 표본에서 관찰된 사실만 말해야 해요.", "A's center is 10.5 and B's is 14.5, so A is lower. Both MADs are 0.5, so their spread is the same; the observed ranges, 10–11 and 14–15, do not overlap. State only what these samples show.", "A的中心为10.5，B为14.5，因此A较低。两组的平均绝对偏差都是0.5，离散程度相同；观测范围10–11和14–15没有重叠。结论只限于这些样本。"), "dots-04");

  practiceItem("05", "7.SP.B.4",
    tr("두 무작위 표본에서 걷는 시간의 요약을 비교하세요. 단위는 분입니다. 가장 알맞은 결론은 무엇인가요?", "Compare the summaries of walking times from two random samples. Times are in minutes. Which conclusion is best supported?", "比较两个随机样本的步行时间概括结果，单位为分钟。哪项结论最有依据？"),
    [
      tr("B 표본에서 걷는 시간의 평균이 더 길고 평균절대편차는 같아요. 이 표본에서는 B가 더 오래 걷는 경향이 보이지만, 모든 사람이나 원인을 뜻하지 않아요.", "The sample mean walking time is higher for B, and the MADs are equal. These samples suggest B tended to take longer, not that every person did or that there is a cause.", "B样本的平均步行时间较长，平均绝对偏差相同。这些样本显示B的步行时间倾向于较长，但不代表每个人都如此，也不说明原因。"),
      tr("B 표본의 모든 사람이 A 표본의 모든 사람보다 오래 걸려요.", "Every person in sample B takes longer than every person in sample A.", "B样本中的每个人都比A样本中的每个人用时更长。"),
      tr("평균이 다르므로 걷는 시간의 차이는 표본을 뽑은 방법 때문에 생겼어요.", "Because the means differ, the sampling method caused the difference in walking time.", "因为平均数不同，所以步行时间的差异是抽样方法造成的。"),
      tr("두 표본의 평균과 평균절대편차가 모두 같아요.", "The samples have the same mean and the same MAD.", "两个样本的平均数和平均绝对偏差都相同。")
    ], 0,
    tr("평균은 14분과 17분이고 평균절대편차는 두 표본에서 모두 2분이에요. 이 요약이 말해 주는 범위를 살펴보세요.", "The means are 14 and 17 minutes, and both MADs are 2 minutes. Consider what these summaries do and do not establish.", "平均数分别为14分钟和17分钟，两个样本的平均绝对偏差都是2分钟。想一想这些概括结果能说明什么、不能说明什么。"),
    tr("B 표본의 평균은 17분, A는 14분이고 평균절대편차는 둘 다 2분으로 산포가 비슷해요. 이 표본에서는 B가 더 오래 걷는 경향이 보입니다. 표본 요약만으로 모든 사람이나 원인을 단정하지 않아요.", "B's sample mean is 17 minutes, compared with 14 for A, and both MADs are 2 minutes, so their spread is similar. These samples suggest B tended to take longer; the summaries do not establish this for every person or identify a cause.", "B样本的平均数为17分钟，A为14分钟；两者的平均绝对偏差都是2分钟，离散程度相近。这些样本显示B的步行时间倾向于较长，但概括结果不能说明每个人都如此，也不能确定原因。"), "table-05");

  practiceItem("06", "7.SP.B.4",
    tr("도서관 독서 기록 요약에서 가운데 절반의 독서량이 더 넓게 퍼진 표본은 어느 쪽인가요?", "Which library-reading sample has a more spread-out middle half?", "哪一个图书馆阅读样本的中间一半数据更加分散？"),
    [tr("A 표본", "Sample A", "A样本"), tr("B 표본", "Sample B", "B样本"), tr("두 표본의 퍼짐이 같아요", "The samples have equal spread", "两个样本的离散程度相同"), tr("중앙값만으로는 알 수 없어요", "The medians alone do not tell us", "仅凭中位数无法判断")], 1,
    tr("가운데 절반의 퍼짐을 나타내는 사분위범위(IQR)를 비교하세요.", "Compare the interquartile ranges (IQRs), which describe the spread of the middle half.", "比较表示中间一半数据离散程度的四分位距（IQR）。"),
    tr("두 표본의 중앙값은 모두 15쪽이지만, A의 사분위범위는 4쪽이고 B는 8쪽입니다. 따라서 B 표본의 가운데 절반이 더 넓게 퍼져 있어요.", "Both medians are 15 pages, but A's IQR is 4 pages and B's is 8. The middle half of sample B is more spread out.", "两个样本的中位数都是15页，但A的四分位距为4页，B为8页。因此B样本中间一半的数据更加分散。"), "table-06");

  practiceItem("07", "7.SP.B.4",
    tr("무작위 표본 A와 B의 평균은 8과 10이고 공통 평균절대편차는 2.4입니다. 점그래프도 함께 볼 때 가장 조심스러운 결론은 무엇인가요?", "Random samples A and B have means 8 and 10 and a common MAD of 2.4. Which cautious conclusion also fits the dot plots?", "随机样本A和B的平均数为8和10，共同平均绝对偏差为2.4。结合点图，哪项结论最谨慎？"),
    [
      tr("B의 모든 관측값이 A의 모든 관측값보다 커요.", "Every observed value in B is greater than every observed value in A.", "B中的每个观测值都大于A中的每个观测值。"),
      tr("두 표본의 평균은 같고 A의 평균절대편차가 더 커요.", "The samples have the same mean, and A has the larger MAD.", "两个样本的平均数相同，A的平均绝对偏差更大。"),
      tr("B의 표본 평균이 2만큼 높고 산포는 같으며, 관찰값은 상당히 겹쳐요. 표본만으로 모든 사람에 대해 단정하지 않아요.", "B's sample mean is 2 higher, the spreads are alike, and many observed values overlap. Do not generalize to every person from these samples.", "B的样本平均数高2，离散程度相同，许多观测值重叠。不能依据这些样本对每个人作出断言。"),
      tr("A의 표본 평균이 더 높으므로 A 집단이 원인 때문에 더 큰 값을 가져요.", "A has the higher sample mean, so a cause makes group A's values larger.", "A的样本平均数较高，因此某种原因使A群体的数值更大。")
    ], 2,
    tr("평균의 차이와 공통 평균절대편차를 계산하고, 점그래프에서 겹치는 값도 확인하세요.", "Compare the mean gap with the common MAD, then check how many values overlap in the plots.", "比较平均数之差和共同平均绝对偏差，再查看点图中重叠的数据。"),
    tr("평균 차이는 10 − 8 = 2이고 2 ÷ 2.4는 1보다 작습니다. A와 B의 관측 범위는 4–12와 6–14로 겹치며, 두 평균절대편차는 같습니다. 따라서 B 표본 평균이 더 높다는 점과 상당한 겹침을 함께 말하고, 개인 전체로 일반화하지 않습니다.", "The mean gap is 10 − 8 = 2, and 2 ÷ 2.4 is less than 1. The observed ranges, 4–12 and 6–14, overlap, and the MADs are equal. Say that B's sample mean is higher while noting the substantial overlap; do not generalize to every person.", "平均数之差为10 − 8 = 2，2 ÷ 2.4小于1。观测范围4–12和6–14相互重叠，平均绝对偏差相同。因此应说明B样本平均数较高，同时指出有明显重叠，不要推广到所有人。"), "dots-07");

  practiceItem("08", "7.SP.B.4",
    tr("두 무작위 표본 A와 B의 자료와 요약을 비교할 때 맞는 설명은 무엇인가요?", "Which statement correctly compares the data and summaries in random samples A and B?", "比较随机样本A和B的数据及概括结果，哪项说法正确？"),
    [
      tr("평균은 A가 9, B가 8이고 중앙값은 둘 다 9예요.", "The means are 9 for A and 8 for B; both medians are 9.", "A的平均数为9，B为8；两个中位数都为9。"),
      tr("평균과 중앙값이 두 표본에서 모두 같아요.", "The means and medians are both equal across the samples.", "两个样本的平均数和中位数都相同。"),
      tr("B의 평균과 중앙값이 모두 A보다 커요.", "Both the mean and median are greater for B than for A.", "B的平均数和中位数都大于A。"),
      tr("평균은 둘 다 9이고, 중앙값은 A가 9, B가 8이에요.", "Both means are 9; the medians are 9 for A and 8 for B.", "两个样本的平均数都是9；A的中位数为9，B为8。")
    ], 3,
    tr("각 표본의 자료 수를 확인한 뒤 합과 가운데 값을 따로 계산하세요.", "Check the number of values in each sample, then calculate the sum and middle value separately.", "先确认每个样本的数据个数，再分别计算总和与中间值。"),
    tr("A의 합은 45이고 자료가 5개라 평균은 9, 가운데 값도 9입니다. B의 합도 45라 평균은 9이지만 정렬하면 5, 6, 8, 9, 17이므로 중앙값은 8입니다. 평균이 같아도 중앙값은 다를 수 있어요.", "A sums to 45, so its mean is 9 and its middle value is 9. B also sums to 45, so its mean is 9; ordered, its values are 5, 6, 8, 9, 17, giving median 8. Equal means do not require equal medians.", "A的总和为45，因此平均数为9，中间值也是9。B的总和同样为45，所以平均数为9；排序后为5、6、8、9、17，中位数为8。平均数相同并不意味着中位数相同。"), "table-08");

  recheckItem("01", "7.SP.B.3",
    tr("A와 B의 평균은 각각 11과 15이고, 공통 평균절대편차는 2.4입니다. 두 평균의 차이는 공통 평균절대편차의 몇 배인가요?", "The means of A and B are 11 and 15, and their common MAD is 2.4. How many times the common MAD is the gap between the means?", "A和B的平均数分别为11和15，共同平均绝对偏差为2.4。平均数之差是共同平均绝对偏差的几倍？"),
    [tr("5/3배", "5/3 times", "5/3倍"), tr("1배", "1 time", "1倍"), tr("2배", "2 times", "2倍"), tr("5/2배", "5/2 times", "5/2倍")], 0,
    tr("평균 차이 4를 2.4로 나누고, 나온 값을 간단한 분수로 나타내세요.", "Divide the mean gap of 4 by 2.4 and express the result as a fraction in simplest form.", "用平均数之差4除以2.4，再把结果写成最简分数。"),
    tr("평균 차이는 15 − 11 = 4입니다. 4 ÷ 2.4 = 40/24 = 5/3이므로 공통 평균절대편차의 5/3배입니다.", "The mean gap is 15 − 11 = 4. Since 4 ÷ 2.4 = 40/24 = 5/3, the gap is 5/3 times the common MAD.", "平均数之差为15 − 11 = 4。因为4 ÷ 2.4 = 40/24 = 5/3，所以是共同平均绝对偏差的5/3倍。"), "dots-r01");

  recheckItem("02", "7.SP.B.3",
    tr("두 집단의 평균은 5와 8이고, 평균절대편차는 둘 다 1입니다. 평균 차이는 공통 평균절대편차의 몇 배인가요?", "The groups have means 5 and 8, and both MADs are 1. How many times the common MAD is the mean gap?", "两个群体的平均数为5和8，平均绝对偏差都是1。平均数之差是共同平均绝对偏差的几倍？"),
    [tr("2배", "2 times", "2倍"), tr("3배", "3 times", "3倍"), tr("4배", "4 times", "4倍"), tr("5배", "5 times", "5倍")], 1,
    tr("두 평균을 빼고, 그 차이를 평균절대편차 1과 비교하세요.", "Subtract the means and compare the difference with the MAD of 1.", "用两个平均数相减，再把差与平均绝对偏差1比较。"),
    tr("평균 차이는 8 − 5 = 3이고 평균절대편차는 1입니다. 3 ÷ 1 = 3이므로 평균 차이는 공통 평균절대편차의 3배입니다.", "The mean gap is 8 − 5 = 3, and the MAD is 1. Therefore 3 ÷ 1 = 3, so the gap is 3 times the common MAD.", "平均数之差为8 − 5 = 3，平均绝对偏差为1。因此3 ÷ 1 = 3，平均数之差是共同平均绝对偏差的3倍。"), "dots-r02");

  recheckItem("03", "7.SP.B.4",
    tr("계산대 대기 시간을 기록한 두 무작위 표본의 중앙값과 사분위범위를 비교하세요. 단위는 분입니다. 가장 알맞은 결론은 무엇인가요?", "Compare the medians and IQRs of checkout waiting times from two random samples, in minutes. Which conclusion is best supported?", "比较两个随机样本的结账等待时间中位数和四分位距，单位为分钟。哪项结论最有依据？"),
    [
      tr("A 표본의 중앙값이 더 높고 사분위범위는 더 커요.", "Sample A has a higher median and a larger IQR.", "A样本的中位数较高，四分位距也较大。"),
      tr("두 표본의 중앙값은 같고 B의 사분위범위가 더 커요.", "The samples have the same median, and B has a larger IQR.", "两个样本的中位数相同，B的四分位距较大。"),
      tr("B 표본의 중앙값이 더 높고 사분위범위는 같아 가운데 퍼짐이 비슷해요.", "Sample B has a higher median and the same IQR, so the middle spread is similar.", "B样本的中位数较高，四分位距相同，因此中间部分的离散程度相近。"),
      tr("B 표본의 모든 대기 시간이 A보다 길어요.", "Every waiting time in sample B is longer than every time in sample A.", "B样本中的每个等待时间都比A样本中的时间长。")
    ], 2,
    tr("중앙값은 중심, 사분위범위는 가운데 절반의 퍼짐을 비교해요.", "Use the median for center and the IQR for the spread of the middle half.", "用中位数比较中心，用四分位距比较中间一半数据的离散程度。"),
    tr("A와 B의 중앙값은 9분과 12분이므로 B의 중심이 더 높습니다. 사분위범위는 둘 다 3분이라 가운데 절반의 퍼짐은 같아요. 표본의 요약만 말하고 모든 대기 시간에 대해 단정하지 않습니다.", "The medians are 9 and 12 minutes, so B has the higher center. Both IQRs are 3 minutes, so the middle-half spread is equal. Report the sample summaries without claiming this for every wait.", "A和B的中位数分别为9分钟和12分钟，因此B的中心较高。两者的四分位距都是3分钟，中间一半数据的离散程度相同。只描述样本概括结果，不要断言每次等待都如此。"), "table-r03");

  recheckItem("04", "7.SP.B.4",
    tr("두 표본의 중앙값은 모두 20입니다. 가운데 절반의 퍼짐을 비교한 설명으로 맞는 것은 무엇인가요?", "Both samples have median 20. Which statement correctly compares the spread of their middle halves?", "两个样本的中位数都是20。哪项正确比较了中间一半数据的离散程度？"),
    [
      tr("A의 사분위범위가 더 커요.", "Sample A has the larger IQR.", "A样本的四分位距较大。"),
      tr("사분위범위가 같아요.", "The IQRs are equal.", "两个四分位距相同。"),
      tr("중앙값이 같으므로 퍼짐도 같아요.", "The spreads are equal because the medians are equal.", "因为中位数相同，所以离散程度也相同。"),
      tr("B의 사분위범위가 더 커요.", "Sample B has the larger IQR.", "B样本的四分位距较大。")
    ], 3,
    tr("중앙값이 같더라도 사분위범위가 다를 수 있어요. 표의 IQR 값을 확인하세요.", "Equal medians can have different IQRs. Check the IQR values in the table.", "中位数相同，四分位距仍可能不同。查看表中的IQR数值。"),
    tr("두 표본의 중앙값은 모두 20이지만, A의 사분위범위는 4이고 B는 10입니다. 따라서 B의 가운데 절반이 더 넓게 퍼져 있어요.", "Both medians are 20, but A's IQR is 4 and B's is 10. The middle half of B is more spread out.", "两个样本的中位数都是20，但A的四分位距为4，B为10。因此B中间一半的数据更加分散。"), "table-r04");

  const strands = Object.freeze({
    "7.SP.B.3": tr("두 집단 분포의 중심·산포·겹침을 비형식적으로 비교하기", "Informally compare centers, spread, and overlap of two distributions", "非正式比较两个分布的中心、离散程度和重叠"),
    "7.SP.B.4": tr("자료의 중심과 산포를 수치로 비교하고 맥락에서 해석하기", "Compare centers and spread numerically and interpret them in context", "用数值比较中心和离散程度，并结合情境解释")
  });

  const plots = Object.freeze({
    "dots-01": { a:[6,8,10,12,14], b:[10,12,14,16,18] },
    "dots-02": { a:[4,6,8,10,12], b:[10,12,14,16,18] },
    "dots-03": { a:[1,3,3,5], b:[5,7,7,9] },
    "dots-04": { a:[10,10,11,11], b:[14,14,15,15] },
    "dots-07": { a:[4,6,8,10,12], b:[6,8,10,12,14] },
    "dots-r01": { a:[7,9,11,13,15], b:[11,13,15,17,19] },
    "dots-r02": { a:[3,5,5,7], b:[6,8,8,10] }
  });

  const tables = Object.freeze({
    "table-05": { kind:"summary", caption:tr("걷는 시간 표본 요약 · 분", "Walking-time sample summaries · minutes", "步行时间样本概括 · 分钟"), columns:[tr("표본", "Sample", "样本"), tr("평균", "Mean", "平均数"), tr("평균절대편차", "Mean absolute deviation", "平均绝对偏差")], rows:[["A","14","2"],["B","17","2"]] },
    "table-06": { kind:"summary", caption:tr("독서 기록 표본 요약 · 쪽", "Reading-record sample summaries · pages", "阅读记录样本概括 · 页"), columns:[tr("표본", "Sample", "样本"), tr("중앙값", "Median", "中位数"), tr("사분위범위", "Interquartile range", "四分位距")], rows:[["A","15","4"],["B","15","8"]] },
    "table-08": { kind:"raw", caption:tr("무작위 표본의 관측값", "Observed values in the random samples", "随机样本的观测值"), columns:[tr("표본", "Sample", "样本"), tr("관측값", "Observed values", "观测值")], rows:[["A","4, 8, 9, 11, 13"],["B","5, 6, 8, 9, 17"]] },
    "table-r03": { kind:"summary", caption:tr("계산대 대기 시간 표본 요약 · 분", "Checkout-wait sample summaries · minutes", "结账等待时间样本概括 · 分钟"), columns:[tr("표본", "Sample", "样本"), tr("중앙값", "Median", "中位数"), tr("사분위범위", "Interquartile range", "四分位距")], rows:[["A","9","3"],["B","12","3"]] },
    "table-r04": { kind:"summary", caption:tr("두 표본의 중심과 가운데 퍼짐", "Centers and middle spreads in two samples", "两个样本的中心与中间部分离散程度"), columns:[tr("표본", "Sample", "样本"), tr("중앙값", "Median", "中位数"), tr("사분위범위", "Interquartile range", "四分位距")], rows:[["A","20","4"],["B","20","10"]] }
  });

  function escapeHtml(value) {
    return String(value).replace(/[&<>\"]/g, function (character) {
      return ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;" })[character];
    });
  }
  function localized(value, locale) {
    return value[locale] || value.en || value.ko;
  }
  function renderDotPlot(data, locale, visualId) {
    const labels = {
      ko:{ title:"두 집단의 점그래프", groupA:"집단 A", groupB:"집단 B", axis:"값" },
      en:{ title:"Paired dot plots for two groups", groupA:"Group A", groupB:"Group B", axis:"Value" },
      "zh-Hans":{ title:"两个群体的配对点图", groupA:"群体A", groupB:"群体B", axis:"数值" }
    }[locale] || { title:"Paired dot plots for two groups", groupA:"Group A", groupB:"Group B", axis:"Value" };
    const all = data.a.concat(data.b);
    const low = Math.min(...all);
    const high = Math.max(...all);
    const step = high - low <= 10 ? 1 : 2;
    const x0 = 62, x1 = 300, yA = 51, yB = 111;
    const x = value => x0 + (value - low) / (high - low) * (x1 - x0);
    const tickCount = Math.floor((high - low) / step + 1e-8) + 1;
    const ticks = Array.from({ length:tickCount }, (_, index) => low + index * step);
    const axis = '<line x1="' + x0 + '" y1="' + yA + '" x2="' + x1 + '" y2="' + yA + '" class="axis"/><line x1="' + x0 + '" y1="' + yB + '" x2="' + x1 + '" y2="' + yB + '" class="axis"/>';
    const tickMarkup = ticks.map(value => {
      const px = x(value).toFixed(2);
      return '<line x1="' + px + '" y1="40" x2="' + px + '" y2="118" class="grid"/><text x="' + px + '" y="132" text-anchor="middle" class="tick">' + escapeHtml(value) + '</text>';
    }).join("");
    function points(values, baseline) {
      const seen = new Map();
      return values.map(value => {
        const stack = seen.get(value) || 0;
        seen.set(value, stack + 1);
        return '<circle cx="' + x(value).toFixed(2) + '" cy="' + (baseline - 6 - stack * 10) + '" r="4.2" class="dot"/>';
      }).join("");
    }
    const desc = labels.groupA + ": " + data.a.join(", ") + ". " + labels.groupB + ": " + data.b.join(", ") + ".";
    const safeId = String(visualId).replace(/[^a-zA-Z0-9_-]/g, "-");
    const titleId = "g7spb-plot-title-" + safeId;
    const descId = "g7spb-plot-desc-" + safeId;
    return '<svg class="g7spb-dotplot" viewBox="0 0 320 151" role="img" aria-labelledby="' + titleId + " " + descId + '" xmlns="http://www.w3.org/2000/svg">' +
      '<title id="' + titleId + '">' + escapeHtml(labels.title) + '</title><desc id="' + descId + '">' + escapeHtml(desc) + '</desc>' +
      '<style>.g7spb-dotplot{display:block;width:100%;height:auto;max-height:190px;font:12px Arial,sans-serif}.g7spb-dotplot .axis{stroke:#25354a;stroke-width:1.5}.g7spb-dotplot .grid{stroke:#d4dce5;stroke-width:1}.g7spb-dotplot .dot{fill:#3d6757;stroke:#273e33;stroke-width:1}.g7spb-dotplot text{fill:#172536}.g7spb-dotplot .row-label{font-weight:700;font-size:12px}.g7spb-dotplot .tick{font-size:10px}</style>' +
      '<text x="8" y="' + (yA + 4) + '" class="row-label">' + escapeHtml(labels.groupA) + '</text><text x="8" y="' + (yB + 4) + '" class="row-label">' + escapeHtml(labels.groupB) + '</text>' +
      tickMarkup + axis + points(data.a, yA) + points(data.b, yB) + '<text x="' + x1 + '" y="148" text-anchor="end" class="tick">' + escapeHtml(labels.axis) + '</text></svg>';
  }
  function renderTable(table, locale) {
    const caption = escapeHtml(localized(table.caption, locale));
    const cellStyle = ' style="padding:.25em .45em;border:1px solid #b8c5d3;text-align:left"';
    const headers = table.columns.map(function (column) { return '<th scope="col"' + cellStyle + '>' + escapeHtml(localized(column, locale)) + '</th>'; }).join("");
    const rows = table.rows.map(function (row) {
      return '<tr><th scope="row"' + cellStyle + '>' + escapeHtml(row[0]) + '</th>' + row.slice(1).map(function (value) { return '<td' + cellStyle + '>' + escapeHtml(value) + '</td>'; }).join("") + '</tr>';
    }).join("");
    return '<table class="g7spb-summary" style="width:min(100%, 92mm);border-collapse:collapse;background:#fff;font:8pt/1.35 Arial,sans-serif"><caption style="padding:.25em 0;text-align:left;font-weight:700">' + caption + '</caption><thead><tr>' + headers + '</tr></thead><tbody>' + rows + '</tbody></table>';
  }
  function renderVisual(candidate, locale) {
    const visual = candidate && candidate.visual;
    if (!visual) return "";
    if (Object.prototype.hasOwnProperty.call(plots, visual)) return renderDotPlot(plots[visual], locale, visual);
    if (Object.prototype.hasOwnProperty.call(tables, visual)) return renderTable(tables[visual], locale);
    return "";
  }

  const config = {
    cluster:"7.SP.B",
    range:"7.SP.B.3–4",
    title:tr("두 집단의 분포 비교", "Comparing two distributions", "比较两组数据的分布"),
    subtitle:tr("중심과 산포, 점그래프의 겹침을 살펴봐요", "Compare centers, spread, and overlap in dot plots", "观察中心、离散程度和点图中的重叠"),
    scopeNotice:tr(
      "같은 단위로 모은 두 집단의 자료를 점그래프와 중심·산포로 비교하고, 표본에서 본 차이의 한계도 살펴보세요.",
      "Compare two groups measured in the same units using dot plots, center, and spread; also consider the limits of differences seen in samples.",
      "用点图、中心和离散程度比较以相同单位收集的两个群体数据，并思考样本差异的局限。"
    ),
    strands,
    concepts,
    practice,
    recheck,
    teacherObservation:tr(
      "학생이 두 그래프를 같은 눈금에 놓고 중심·산포·겹침을 각각 근거와 함께 설명하는지 살펴보세요. 평균과 평균절대편차, 중앙값과 사분위범위를 짝지어 읽게 하고, 표본의 차이를 모든 개인이나 원인으로 확대하지 않는지도 확인하세요.",
      "Check whether learners compare the two plots on one scale and support separate claims about center, spread, and overlap. Have them pair mean with MAD and median with IQR, and avoid extending a sample difference to every individual or to a cause.",
      "观察学生能否在同一刻度上比较两幅图，并分别依据数据说明中心、离散程度和重叠。引导学生配对使用平均数与平均绝对偏差、中位数与四分位距；也要检查他们是否把样本差异扩大为对每个人或原因的判断。"
    ),
    reflection:tr("두 표본의 차이를 어디까지 말할 수 있을까요?", "How far can we take a comparison of two samples?", "比较两个样本时，结论可以说到什么程度？"),
    reflectionPrompt:tr(
      "같은 단위로 두 집단에서 모을 수 있는 자료 질문을 하나 쓰세요. 표본에서 비교할 중심과 산포의 짝, 점그래프에서 확인할 겹침, 그리고 표본만으로 단정할 수 없는 점을 적으세요.",
      "Write a question about data you could collect from two groups using the same units. Name a center-and-spread pair to compare, what overlap to inspect in dot plots, and one conclusion that the samples alone cannot establish.",
      "提出一个可以用相同单位从两个群体收集数据的问题。写出要比较的一组中心量和离散量、要在点图中观察的重叠情况，以及一个不能仅凭样本断定的结论。"
    ),
    renderVisual
  };

  return core.makeUnit(config);
});
