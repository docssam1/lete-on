(function (root, factory) {
  "use strict";
  const builder = typeof module === "object" && module.exports
    ? require("./kangaroo-cyprus-board-data.js") : root.GFIELDKangarooCyprusBoardData;
  const data = factory(builder);
  if (typeof module === "object" && module.exports) module.exports = data;
  if (root) root.GFIELDKangaroo2020Grade910 = data;
})(typeof globalThis !== "undefined" ? globalThis : this, function (builder) {
  "use strict";

  const pageEnds = [2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 22, 23, 24, 25, 26, 27, 28, 29, 30];
  const answers = "BDEABCBECADBBBACEDADBCEDCCCABD";
  const questionFrames = [
    [40, 156, 680, 574], [40, 601, 680, 916], [40, 156, 680, 523], [40, 156, 680, 742],
    [40, 156, 680, 920], [40, 156, 680, 473], [40, 519, 680, 839], [40, 156, 680, 573],
    [40, 156, 680, 919], [40, 156, 680, 674], [40, 156, 680, 698], [40, 156, 680, 640],
    [40, 156, 680, 775], [40, 156, 680, 470], [40, 156, 680, 746], [40, 156, 680, 545],
    [40, 156, 680, 714], [40, 156, 680, 706], [40, 156, 680, 596], [40, 156, 680, 717],
    [40, 156, 680, 416], [40, 452, 680, 915], [40, 156, 680, 926], [40, 156, 680, 764],
    [40, 156, 680, 736], [40, 156, 680, 763], [40, 156, 680, 724], [40, 156, 680, 926],
    [40, 156, 680, 859], [40, 156, 680, 489]
  ];
  const { lesson, step, tr, line, rect, practice } = builder.forPaper(pageEnds, answers, questionFrames, {
    firstPage: 4, pointsPerPixel: [595.276 / 708, 841.89 / 1001]
  });

  return [
    lesson(1,"geometry","subtract-two-edges-for-each-shared-side",tr("맞닿은 변을 빼서 도형의 둘레 구하기","Subtract shared sides to find the perimeter","减去共边，求拼图的周长"),tr("정사각형을 모두 떼어 두었을 때의 변 수에서 맞붙여 안쪽으로 들어간 변을 빼요.","Start with the edges of the separate squares. Remove edges that become internal when the squares meet.","先数小正方形分开时的边，再去掉拼合后位于内部的边。"),[
      step(tr("서로 맞닿은 곳은 가로 4곳, 세로 7곳이에요","There are four side-by-side and seven stacked joins","左右相接4处，上下相接7处"),
        tr("가로로 맞닿은 쌍은 위쪽 두 곳과 오른쪽 두 곳이에요. 세로로 맞닿은 쌍은 가운데 열 다섯 곳, 양옆 열 한 곳씩이에요.","Four joins are between side-by-side squares, two on either side of the middle column. The stacked joins total seven: five in the middle column and one in each outside column.","左右相邻的共边有4处，中列左右各2处。上下相邻的有7处，中列5处、左右列各1处。"),[303,240,414,411],
        [line(341,253,341,300),line(367,303,367,348),line(317,275,366,275),line(342,300,366,300),line(342,325,391,325),line(342,350,366,350),line(342,375,366,375)],["4 + 7 = 11"]),
      step(tr("안쪽으로 들어간 22개 변을 빼면 18 cm예요","Remove 22 internal edges, leaving 18 cm","去掉22条内部边，周长18厘米"),
        tr("따로 놓은 정사각형 10개의 변은 모두 40개예요. 맞닿은 곳 한 곳마다 두 변이 둘레에서 빠지므로 40−2×11＝18 cm예요.","Ten separate squares have 40 edges. Every join removes two of those edges from the perimeter, leaving 40−2×11＝18 cm.","十个分开的小正方形共有40条边。每处共边使周界少两条边，所以40−2×11＝18厘米。"),[301,238,415,413],
        [[[317,250],[367,250],[367,300],[392,300],[392,350],[367,350],[367,400],[342,400],[342,300],[317,300],[317,250]]],["40 − 2 × 11 = 18"])
    ],practice(tr("한 변이 1 cm인 정사각형 여섯 개를 가로 세 칸, 세로 두 칸으로 붙였어요. 바깥 둘레는 몇 cm인가요?","Six unit squares form a rectangle three across and two high. What is the outside perimeter in centimetres?","六个边长1厘米的正方形拼成3列2行的长方形。外周长是多少厘米？"),10,tr("가로가 3 cm, 세로가 2 cm이므로 2×(3＋2)＝10 cm예요.","The sides are 3 cm and 2 cm, so 2×(3＋2)＝10 cm.","长3厘米、宽2厘米，周长是10厘米。"))),
    lesson(2,"number","order-numerical-expressions-and-select-the-middle-value",tr("식의 값을 작은 순서로 정리해 가운데 값 찾기","Order the calculated results and select the middle one","给算式结果排序，找出中间项"),tr("각 보기를 계산한 뒤 작은 것부터 나열하세요. 다섯 수의 가운데는 세 번째예요.","Evaluate each choice and list the results from smallest to largest. The middle of five is the third.","先算各选项，再把结果从小到大排列。五个数的中间是第三个。"),[
      step(tr("C와 B의 결과만 세 자리 수예요","Only C and B are three-digit results","只有C、B是三位数"),
        tr("C는 168이고 B는 357이에요. 둘 다 A, D, E보다 작아요.","C is 168 and B is 357. Both are smaller than A, D and E.","C是168，B是357，都比A、D、E小。"),[75,775,491,882],
        [rect(83,807,185,849),rect(360,775,468,811)],["123 + 45 = 168","12 + 345 = 357"]),
      step(tr("나머지 중 가장 작은 D가 전체에서 세 번째예요","D is next and therefore third overall","D在剩余结果中最小，所以排第三"),
        tr("A는 2346, D는 1239, E는 12345예요. 168, 357, 1239, 2346, 12345 순서의 세 번째는 D예요.","A is 2346, D is 1239, and E is 12345. In the list 168, 357, 1239, 2346, 12345, D is third.","A是2346，D是1239，E是12345。排序为168、357、1239、2346、12345，所以第三个是D。"),[74,774,492,902],
        [rect(358,818,475,859)],["168 < 357 < 1239 < 2346 < 12345"])
    ],practice(tr("58, 26, 72, 34, 51을 작은 순서대로 늘어놓았을 때 가운데 수는 무엇인가요?","Put 58, 26, 72, 34 and 51 in order. What is the middle number?","把58、26、72、34、51从小到大排序，中间的数是多少？"),51,tr("26, 34, 51, 58, 72의 세 번째 수는 51이에요.","The sorted list is 26, 34, 51, 58, 72, so 51 is third.","排序为26、34、51、58、72，第三个是51。"))),
    lesson(3,"counting","follow-family-relationships-from-the-innermost-phrase",tr("가족 관계를 안쪽 표현부터 한 단계씩 읽기","Follow the family relationships from the innermost phrase","从最内层称谓逐步理清亲属关系"),tr("먼저 ‘파티마 엄마의 엄마’를 한 사람으로 바꿔 부르세요.","First identify the person meant by ‘Fatima’s mum’s mum.’","先确定‘法蒂玛妈妈的妈妈’是谁。"),[
      step(tr("엄마의 엄마는 파티마의 외할머니예요","Her mum’s mum is her maternal grandmother","妈妈的妈妈是法蒂玛的外婆"),
        tr("파티마에서 엄마로 한 단계, 그 엄마의 엄마로 한 단계 올라가면 외할머니예요.","Go one generation up from Fatima to her mother, and one more up to her grandmother.","从法蒂玛向上一代到妈妈，再上一代到外婆。"),[42,221,648,266],
        [line(466,242,602,242)]),
      step(tr("외할머니의 딸에게 엄마는 여전히 외할머니예요","The grandmother is the mother of any of her daughters","外婆的任何一个女儿的妈妈都是外婆"),
        tr("외할머니의 딸은 파티마의 엄마일 수도 있고 이모일 수도 있어요. 어느 딸이든 그 딸의 엄마는 파티마의 외할머니예요.","The daughter might be Fatima’s mum or her aunt. Either way, that daughter's mother is Fatima’s grandmother.","这个女儿可能是法蒂玛的妈妈，也可能是姨妈。不管是哪一位，她的妈妈都是法蒂玛的外婆。"),[91,303,612,512],
        [rect(99,468,598,508)])
    ],practice(tr("한 가족에서 엄마에서 딸로 한 세대 내려간 뒤, 그 딸의 엄마로 돌아가요. 출발한 사람과 도착한 사람은 몇 세대 차이인가요?","Move one generation from a mother to her daughter, then back to that daughter’s mother. How many generations separate the start and finish?","由母亲到女儿下一代，再回到该女儿的母亲。起点和终点相差几代？"),0,tr("한 세대 내려갔다가 같은 한 세대를 올라와 처음 사람에게 돌아가요. 차이는 0세대예요.","Moving down one generation and back up returns you to the same person, a difference of zero.","下一代再上一代回到同一人，相差0代。"))),
    lesson(4,"geometry","follow-a-shifted-stripe-around-the-shirt-seam",tr("엇갈린 솔기에서 줄무늬가 닫히는지 따라가기","Trace whether shifted stripes close at the shirt seam","沿错位的衣襟看条纹能否闭合"),tr("몸을 한 바퀴 도는 줄무늬가 솔기에서 같은 높이의 줄로 돌아오는지 보세요.","Follow a stripe around the body and see whether it returns to itself at the opening.","顺着一根条纹绕一圈，检查在衣襟处能否接回它自己。"),[
      step(tr("바르게 잠그면 줄무늬 양끝이 서로 맞아요","Correct buttoning joins each stripe to itself","扣对纽扣时，每根条纹能够接回自身"),
        tr("오른쪽 셔츠에서는 몸 한 바퀴를 도는 줄의 양끝이 솔기에서 같은 높이로 만나요. 그래서 줄마다 닫힌 고리가 돼요.","On the right-hand shirt, the ends of each stripe meet at the same height at the opening, so each forms its own closed ring.","右图每根条纹的两端在衣襟同一高度相接，因此各自闭合成环。"),[343,322,504,487],
        [line(393,389,468,389),line(393,407,468,407),line(393,425,468,425)]),
      step(tr("한 칸씩 엇갈리므로 닫힌 고리가 없어요","One-row offsets prevent any closed ring","每次错开一行，没有闭合的环"),
        tr("왼쪽 셔츠에서 줄을 따라가면 솔기를 지날 때마다 옆 높이의 줄로 옮겨 가요. 같은 방향으로 계속 밀려 끝에 닿으므로 출발한 줄로 돌아오는 고리는 없어요.","On the left shirt every crossing goes to a neighbouring stripe level. Repeating the shift eventually reaches an end, so no stripe returns to where it started.","左图每次经过衣襟都接到相邻高度的条纹，不断向同一方向偏移，最后到达边缘，无法回到起点。"),[172,294,349,482],
        [line(237,367,248,367),line(248,367,248,378),line(248,378,273,378),line(237,395,248,395),line(248,395,248,406),line(248,406,273,406)],["0"])
    ],practice(tr("가로 줄 여섯 개의 왼쪽과 오른쪽 끝을 같은 높이끼리 맞닿게 붙였어요. 다른 곳에서 줄이 서로 닿지 않는다면 닫힌 고리는 몇 개예요?","Six horizontal stripes are joined to their opposite ends at the same respective heights. The stripes do not touch elsewhere. How many closed rings form?","六根横条纹的两端分别在同一高度相接，其他地方互不相碰。形成几个闭环？"),6,tr("줄마다 자기 끝에만 이어지므로 고리가 여섯 개예요.","Each stripe joins only itself, giving six closed rings.","每根条纹只接回自身，共六个闭环。"))),
    lesson(5,"algebra","preserve-the-sum-under-a-swap-within-each-place",tr("십의 자리와 일의 자리의 숫자 합으로 계산하기","Compare the digit sums in each place","分别比较十位与个位的数字和"),tr("AD와 CB를 더할 때의 십의 자리 숫자와 일의 자리 숫자를 각각 AB와 CD의 합과 비교하세요.","Compare the tens and ones digits used in AD＋CB with those used in AB＋CD.","分别比较AD＋CB与AB＋CD所用的十位数字和个位数字。"),[
      step(tr("AD＋CB는 AB＋CD와 값이 같아요","AD plus CB equals AB plus CD","AD＋CB与AB＋CD的和相同"),
        tr("두 합 모두 십의 자리에는 A와 C를, 일의 자리에는 B와 D를 한 번씩 써요. 일의 자리 숫자를 서로 바꿔도 합은 그대로 79예요.","Both sums use A and C once in the tens place, and B and D once in the ones place. Swapping the ones digits leaves the sum at 79.","两个和都把A、C各用于一次十位，把B、D各用于一次个位。交换个位后，和仍为79。"),[225,460,422,611],
        [rect(243,526,312,568),rect(349,469,408,515),rect(350,551,407,570)],["AD + CB = AB + CD = 79"]),
      step(tr("오른쪽에는 합이 79인 두 쌍이 있어요","The right side contains two pairs of total 79","右侧两组各得79"),
        tr("오른쪽 넷 중 AD와 CB를 한 쌍, CD와 AB를 다른 쌍으로 묶어요. 각 쌍의 합이 79이므로 합계는 158이에요.","Group AD with CB, and CD with AB. Each pair sums to 79, so the total is 158.","把AD与CB分为一组，CD与AB分为另一组。每组和为79，合计158。"),[217,457,424,612],
        [rect(348,468,415,576),line(347,578,418,578)],["79 + 79 = 158"])
    ],practice(tr("두 수 43과 58의 일의 자리 숫자를 서로 바꾸었어요. 바뀐 두 수의 합은 얼마인가요?","Swap the ones digits of 43 and 58. What is the sum of the two new numbers?","交换43和58的个位数字。得到的两个新数的和是多少？"),101,tr("48과 53의 합은 43과 58의 합과 같아서 101이에요.","48＋53 equals 43＋58, which is 101.","48＋53等于43＋58，得101。"))),
    lesson(6,"number","subtract-unit-offsets-from-four-consecutive-integers",tr("연속한 네 정수의 차이로 처음 수 찾기","Use the consecutive offsets to recover the first integer","用连续整数的固定差求首项"),tr("가장 작은 수를 n으로 놓으면 나머지 세 수는 n보다 1, 2, 3만큼 커요.","Use n for the smallest integer. The next three are one, two and three more than n.","设最小的整数为n，后面三个比n分别大1、2、3。"),[
      step(tr("네 수의 합은 가장 작은 수의 네 배에 6을 더한 값이에요","The sum is four times the smallest integer plus six","总和是首项的四倍加6"),
        tr("네 수를 n, n＋1, n＋2, n＋3으로 써요. n은 네 번 들어가고 1＋2＋3＝6이 더해져요.","Write the integers as n, n＋1, n＋2 and n＋3. Their sum contains four copies of n plus 1＋2＋3＝6.","四个整数写成n、n＋1、n＋2、n＋3。合计4个n加1＋2＋3＝6。"),[44,226,641,291],
        [line(306,260,549,260)],["4n + 6 = 2"]),
      step(tr("2에서 6을 빼고 4로 나누면 −1이에요","Subtract six from two, then divide by four to get −1","2减6，再除以4，得−1"),
        tr("가장 작은 수의 네 배는 2−6＝−4예요. 4로 나누면 −1이고, −1, 0, 1, 2를 실제로 더해도 2가 나와요.","Four times the smallest is 2−6＝−4. Dividing by four gives −1. The check is −1＋0＋1＋2＝2.","首项的四倍是2−6＝−4。除以4得−1。验算−1＋0＋1＋2＝2。"),[70,328,578,367],
        [rect(290,336,356,366)],["(2 − 6) ÷ 4 = −1"])
    ],practice(tr("연속한 네 정수의 합이 18이에요. 가장 작은 수는 무엇인가요?","Four consecutive integers sum to 18. What is the smallest?","四个连续整数的和是18，最小的数是多少？"),3,tr("18에서 1＋2＋3＝6을 빼고 4로 나누면 3이에요.","Subtract 1＋2＋3＝6 from 18 and divide by 4 to get 3.","18减去1＋2＋3＝6，再除以4，得3。"))),
    lesson(7,"number","express-a-repeated-two-digit-block-as-a-multiple",tr("두 자리 수의 반복을 101의 배수로 나타내기","Write a repeated two-digit block as a multiple of 101","把两位数重复写成101的倍数"),tr("두 자리 수를 한 번은 백의 자리 쪽으로 옮기고, 한 번은 맨 뒤에 두어요.","Put one copy two places to the left and leave one at the end.","把两位数的一份向左移两位，另一份留在末两位。"),[
      step(tr("두 자리 수를 그대로 두 번 쓰면 101배예요","Repeating the two-digit number gives 101 times it","两位数写两遍等于它的101倍"),
        tr("2020은 20에 100을 곱한 2000에 20을 더한 수예요. 두 자리 묶음이 n이면 반복한 수는 100n＋n＝101n이에요.","2020 is 20 times 100 plus another 20. If the block is n, repeating it gives 100n＋n＝101n.","2020是20乘100再加20。若两位数是n，重复后得100n＋n＝101n。"),[44,631,650,728],
        [line(122,698,521,698)],["2020 = 20 × 101"]),
      step(tr("다음 두 자리 묶음은 21이라 101년 뒤예요","The next block is 21, one hundred and one years later","下一组两位数是21，相差101年"),
        tr("20 다음 묶음인 21을 두 번 쓰면 2121이에요. 묶음이 1 늘면 반복한 수는 101 늘어나므로 101년이에요.","Repeating 21 gives 2121. Increasing the block by one adds 101 to the repeated number, so the gap is 101 years.","21重复得到2121。两位数增加1，重复后的数就增加101，因此相差101年。"),[74,778,552,824],
        [rect(192,785,267,821)],["2121 − 2020 = 101"])
    ],practice(tr("두 자리 수 35를 두 번 이어 쓴 수와 32를 두 번 이어 쓴 수의 차는 얼마인가요?","What is the difference between writing 35 twice in a row and writing 32 twice in a row?","把35连写两遍与把32连写两遍，所得两数之差是多少？"),303,tr("3535와 3232의 차는 (35−32)×101＝303이에요.","3535−3232＝(35−32)×101＝303.","3535−3232＝(35−32)×101＝303。"))),
    lesson(8,"number","undo-the-change-in-vertex-count-after-a-cut",tr("자르기 전으로 되돌려 꼭짓점 수 비교하기","Undo the cuts to recover the original vertex total","还原切割前的总顶点数"),tr("정사각형 한 장을 대각선으로 자르면, 두 삼각형에서 세는 꼭짓점 수의 합이 얼마나 늘어나나요?","How much does the combined vertex count rise when one square is cut into two triangles?","一个正方形沿对角线剪成两个三角形，顶点总数增加多少？"),[
      step(tr("대각선으로 세 번 자르면서 꼭짓점이 6개 늘었어요","The three cuts add six counted vertices","三次切割使顶点计数增加6个"),
        tr("정사각형은 꼭짓점이 4개, 잘라 만든 두 삼각형은 합해서 6개예요. 한 번에 2개씩 늘어나므로 처음 꼭짓점 수는 42−6＝36개예요.","A square has four vertices and the two separate triangles have six altogether. Three cuts add two each, so the original total is 42−6＝36.","正方形4个顶点，剪开的两个三角形共6个。一次多2个，三次多6个，所以原来有42−6＝36个。"),[46,318,663,456],
        [line(68,374,638,374)],["3 × (6 − 4) = 6","42 − 6 = 36"]),
      step(tr("정사각형이 여섯 장이라 삼각형은 네 장이에요","There were six squares and four triangles","原来有6张正方形、4张三角形"),
        tr("열 장이 모두 삼각형이면 꼭짓점이 30개예요. 정사각형 한 장마다 1개씩 더 생겨 36개가 되었으므로 정사각형이 여섯 장, 삼각형이 네 장이에요.","Ten triangles would have 30 vertices. Each square adds one to that total, so the original 36 vertices mean six squares and four triangles.","若10张全是三角形，顶点共30个。每张正方形多1个，因此原来36个顶点对应6张正方形和4张三角形。"),[76,508,589,550],
        [rect(499,514,550,543)],["36 − 30 = 6","10 − 6 = 4"])
    ],practice(tr("정사각형과 삼각형이 모두 일곱 장이고 꼭짓점 합이 25개예요. 정사각형은 몇 장인가요?","Seven separate squares or triangles have 25 vertices altogether. How many are squares?","正方形和三角形共7张，顶点合计25个。其中正方形有几张？"),4,tr("모두 삼각형이면 꼭짓점이 21개예요. 한 장을 정사각형으로 바꿀 때마다 하나가 늘어 25−21＝4장이에요.","Seven triangles would give 21 vertices. Each square adds one, so there are 25−21＝4 squares.","七张三角形有21个顶点。每将一张换成正方形多1个，因此有25−21＝4张。"))),
    lesson(9,"geometry","build-the-midpoint-quadrilateral-from-half-diagonals",tr("중점을 이은 막대의 길이를 대각선으로 구하기","Find the midpoint lengths from the diagonals","由对角线长度求连接中点的木条长度"),tr("연의 두 변 중점을 잇는 막대 하나를 어느 삼각형의 중점 연결선으로 볼 수 있나요?","Which triangle has one of the midpoint sticks as a midsegment?","连两个边中点的木条，是哪个三角形的中位线？"),[
      step(tr("중점 연결선의 길이는 삼각형의 맞은편 변의 절반이에요","A midsegment is half as long as the opposite side","三角形中位线的长度是第三边的一半"),
        tr("대각선은 연을 삼각형 둘로 나눠요. 같은 삼각형의 두 변 중점을 잇는 선은 대각선과 나란하고 길이가 절반이에요. 120 cm의 절반은 60 cm, 80 cm의 절반은 40 cm예요.","A diagonal splits the kite into triangles. The segment joining two side midpoints is parallel to the diagonal and half its length. The two half-lengths are 60 cm and 40 cm.","对角线把风筝分成三角形。连接两边中点的中位线平行于第三边，长度是其一半，所以分别为60厘米、40厘米。"),[241,306,390,470],
        [line(294,319,349,452),line(261,363,373,341)],["120 ÷ 2 = 60","80 ÷ 2 = 40"]),
      step(tr("네 중점 막대와 두 대각선을 모두 더해요","Add the four midpoint sticks and the two diagonals","把四根中点连线木条与两条对角线相加"),
        tr("중점으로 만든 사각형에는 60 cm와 40 cm 막대가 두 개씩 있어요. 이 네 막대의 합 200 cm와 두 대각선 200 cm를 더하면 400 cm예요.","The inner quadrilateral uses two sticks of 60 cm and two of 40 cm, totalling 200 cm. The two diagonals add another 200 cm, for 400 cm.","内侧四边形由两根60厘米和两根40厘米的木条组成，共200厘米。两条对角线也共200厘米，所以原长400厘米。"),[247,310,389,466],
        [[[277,342],[333,330],[360,397],[304,410],[277,342]]],["2 × (60 + 40) = 200","200 + 120 + 80 = 400"])
    ],practice(tr("사각형의 두 대각선이 18 cm와 24 cm예요. 각 변의 중점을 차례로 이은 사각형의 둘레는 몇 cm인가요?","A quadrilateral has diagonals of 18 cm and 24 cm. What is the perimeter of the quadrilateral connecting the side midpoints in order?","四边形的两条对角线长18厘米与24厘米。依次连接各边中点所得四边形的周长是多少厘米？"),42,tr("중점을 이은 변의 길이는 9 cm 두 개와 12 cm 두 개라 둘레는 2×(9＋12)＝42 cm예요.","Two sides are 9 cm and two are 12 cm by the midsegment rule. The perimeter is 42 cm.","按中位线性质，两边各9厘米、另两边各12厘米，周长42厘米。"))),
    lesson(10,"geometry","compare-grid-triangle-areas-by-their-bases-and-heights",tr("모눈의 밑변과 높이로 가장 작은 삼각형 넓이 구하기","Compare grid triangles by base and height","用方格中的底和高，找出最小面积"),tr("위쪽에서 가로로 이웃한 두 점을 밑변의 끝으로 쓰면 밑변 길이가 1이에요.","The two horizontally adjacent upper points provide a base of length 1.","上方横向相邻的两点可组成长度为1的底。"),[
      step(tr("윗줄 두 점과 오른쪽 점으로 넓이 2분의 1을 만들어요","The top pair and right point give area one half","上方两点与右点构成面积为二分之一的三角形"),
        tr("윗줄 두 점을 이은 밑변이 1이고 오른쪽 점은 그 줄에서 한 칸 아래예요. 높이도 1이라 넓이가 2분의 1이에요.","The base joining the upper pair is one unit. The right-hand point is one row below, giving height one and area one half.","上方两点的底长1。右点在底下一格，高也为1，面积为二分之一。"),[257,309,427,443],
        [[[296,338],[325,338],[412,367],[296,338]],line(412,338,412,367)],["1 × 1 × 1/2 = 1/2"]),
      step(tr("나머지 세 삼각형의 넓이는 모두 더 커요","Each of the other three triangles is larger","其余三个三角形面积都更大"),
        tr("윗줄 두 점과 맨 아래 점은 높이 3이라 넓이 1.5예요. 가운데 세로 두 점을 밑변으로 하고 오른쪽 점을 쓰면 넓이 4.5예요. 맨 왼쪽 점으로 바꾼 나머지 삼각형은 넓이 5.5예요.","The top pair with the bottom point gives 1.5. The vertical pair with the right point gives 4.5. The left, right and bottom points give 5.5. Each exceeds one half.","上方两点与下方点成面积1.5。中间竖排两点与最右点成面积4.5。其余由最左、最右、最下构成的三角形面积5.5。因此二分之一最小。"),[257,309,431,443],
        [[[296,338],[325,338],[325,425],[296,338]],line(325,425,412,367),line(296,338,412,367)],["1/2 < 1.5 < 4.5 < 5.5"])
    ],practice(tr("모눈에서 길이 3인 가로 선분이 밑변이고, 셋째 꼭짓점이 밑변에서 두 칸 위에 있어요. 삼각형의 넓이는 얼마인가요?","A triangle on a unit grid has a horizontal base of length 3. Its third point is two rows above. What is the area?","单位方格中，三角形的水平底为3，第三个顶点在底上方两格。面积是多少？"),3,tr("밑변 3과 높이 2를 곱하고 2로 나누면 3이에요.","Multiply base 3 by height 2 and divide by 2, getting 3.","底3乘高2再除以2，得3。"))),
    lesson(11,"counting","fit-all-weekly-events-into-the-extra-days",tr("완전한 두 주를 빼고 나머지 나흘의 일정 비교하기","Compare the extra four days after two full weeks","去掉完整两周，再安排多出的四天"),tr("18일을 7일씩 두 번과 나머지 4일로 나누어요.","Split the 18 days into two full weeks and four extra days.","把18天分为完整的两周和另外四天。"),[
      step(tr("완전한 두 주에는 시작 요일에 상관없이 여섯 번이에요","Two full weeks always include six story days","完整两周总有六个故事日"),
        tr("한 주에 화요일, 토요일, 일요일이 한 번씩 있어요. 14일에는 각 요일이 두 번 들어가므로 이야기 듣는 날은 여섯 번이에요.","Each week contains Tuesday, Saturday and Sunday once. The first 14 days contain each twice, giving six story days.","每周有一个星期二、一个星期六和一个星期日。14天每种各有两次，共六个故事日。"),[39,302,662,424],
        [line(60,397,439,397)],["18 = 2 × 7 + 4","2 × 3 = 6"]),
      step(tr("토요일부터 나흘에는 이야기 듣는 날이 세 번 있어요","Saturday starts a four-day block with all three story days","从星期六开始的四天含全部三个故事日"),
        tr("토요일부터 나흘은 토·일·월·화라 이야기 듣는 세 요일이 모두 들어가요. 한 주에 세 번뿐이므로 나흘 안에 더 많이 넣을 수 없어요.","A Saturday start makes the extra block Saturday, Sunday, Monday and Tuesday. All three story days occur. No four-day block can contain more than the three in a full week.","从星期六开始额外四天为六、日、一、二，包含三个故事日。一周仅三个故事日，四天最多也只能有三个。"),[105,577,328,653],
        [rect(118,600,245,638)],["6 + 3 = 9"])
    ],practice(tr("매주 월·수·금에 연습해요. 연속한 17일을 골랐을 때 가능한 가장 많은 연습일은 며칠인가요?","Practice occurs on Monday, Wednesday and Friday. What is the maximum number of practice days in 17 consecutive days?","每周一、三、五练习。连续17天内，最多有几天练习？"),8,tr("두 주에 6번이에요. 남은 사흘에는 월·화·수처럼 많아야 2번 들어가므로 최대는 8번이에요.","Two weeks give six. Three extra days can fit at most two, for example Monday to Wednesday, so the maximum is eight.","完整两周有6天。多出的三天最多含2天，例如星期一到星期三，因此最多8天。"))),
    lesson(12,"algebra","rewrite-a-product-as-twice-a-perfect-square",tr("조건식을 대입해 제곱수의 두 배 찾기","Rewrite the product as twice a perfect square","把乘积改写为完全平方数的两倍"),tr("abcd를 (ab)×(cd)로 묶고 ab 대신 2cd를 넣어요.","Group abcd as (ab) times (cd), then substitute 2cd for ab.","把abcd写成(ab)乘(cd)，再把ab换成2cd。"),[
      step(tr("곱은 정수 제곱의 두 배예요","The product is twice an integer square","乘积是整数平方的两倍"),
        tr("ab＝2cd이므로 abcd＝2(cd)²이에요. c와 d가 정수라서 abcd를 2로 나눈 값은 반드시 정수의 제곱이에요.","Since ab＝2cd, the product is 2(cd)². With integer c and d, half of abcd must be an integer square.","因为ab＝2cd，所以abcd＝2(cd)²。c、d是整数，因此abcd的一半必须是整数平方。"),[43,483,653,559],
        [line(166,517,234,517)],["(ab)(cd) = 2(cd)²"]),
      step(tr("100의 절반 50만 제곱수가 아니에요","Only 100 gives a non-square half, 50","只有100的一半50不是平方数"),
        tr("보기를 2로 나누면 25, 50, 100, 225, 400이에요. 50은 7²과 8² 사이에 있으므로 100만 불가능해요.","Halve the options to get 25, 50, 100, 225 and 400. Only 50 lies between consecutive squares, here 49 and 64. Thus only 100 is impossible.","选项减半为25、50、100、225、400。只有50介于49和64两个相邻平方数之间，因此100不可能。"),[75,581,573,624],
        [rect(192,588,258,622)],["7² = 49 < 50 < 64 = 8²"])
    ],practice(tr("정수 n에 대해 2n²＝162예요. n의 절댓값은 얼마인가요?","An integer n satisfies 2n²＝162. What is the absolute value of n?","整数n满足2n²＝162。n的绝对值是多少？"),9,tr("2로 나누면 n²＝81이므로 절댓값은 9예요.","Dividing by two gives n²＝81, so the absolute value is 9.","两边除以2得n²＝81，所以绝对值是9。"))),
    lesson(13,"number","locate-a-signpost-on-a-common-distance-axis",tr("같은 출발점에서 잰 거리로 부러진 표지판 읽기","Use the same town as the origin for both signs","用同一个起点读懂破损路牌"),tr("두 표지판이 A 마을에서 각각 몇 km 떨어져 있는지 봐요.","Find each sign’s distance from Atown.","先找出两块路牌分别离A镇多远。"),[
      step(tr("B 마을은 A에서 4 km 떨어져 있어요","Betown is 4 km from Atown","B镇离A镇4千米"),
        tr("첫 표지판은 A에서 3 km 지점에 있어요. 거기서 같은 방향으로 1 km를 더 가면 B라서, A에서 B까지 4 km예요.","The first sign is 3 km from Atown. Betown lies 1 km farther along the same road, at the 4 km point from Atown.","第一块路牌离A镇3千米，再向前1千米到B镇。所以B镇在距A镇4千米处。"),[236,563,461,711],
        [rect(246,575,346,641)],["3 + 1 = 4"]),
      step(tr("둘째 표지판에서 B까지 2 km를 돌아가요","Betown is 2 km back from the second sign","从第二块路牌返回2千米到B镇"),
        tr("둘째 표지판은 A에서 6 km 지점에 있어요. B의 위치 4 km를 빼면 부러진 표지판의 거리는 2 km예요.","The second sign is at 6 km from Atown. Betown is at 4 km, so the missing distance is 2 km.","第二块路牌在离A镇6千米处。B镇在4千米处，两处相距2千米。"),[238,562,468,711],
        [rect(365,569,464,644)],["6 − 4 = 2"])
    ],practice(tr("출발점에서 5 km 간 첫 표지판에서 마을까지 2 km 더 가야 해요. 다음 표지판은 출발점에서 10 km 지점이에요. 다음 표지판에서 마을까지는 몇 km인가요?","At a sign 5 km from the start, a town is 2 km farther ahead. The next sign is 10 km from the start. How far is it from the town?","离起点5千米的路牌说再走2千米到镇上。下一块路牌离起点10千米，它离镇上几千米？"),3,tr("마을은 7 km 지점이에요. 다음 표지판에서 10−7＝3 km를 돌아가요.","The town is at kilometre 7, so the next sign is 10−7＝3 km beyond it.","镇在7千米处，下一块路牌比它多走10−7＝3千米。"))),
    lesson(14,"geometry","check-both-isosceles-side-cases-against-the-triangle-inequality",tr("이등변삼각형 두 가지 변의 길이를 확인하기","Check both isosceles cases with the triangle inequality","用三角形三边关系检查两种等腰情形"),tr("나머지 두 변은 길이가 서로 달라요. 같은 길이의 두 변 중 하나는 반드시 20 cm인 변이에요.","The other two sides are unequal, so one of the two equal sides must be the given 20 cm side.","另外两边不等，所以等腰的两边中，必有一条是已知的20厘米。"),[
      step(tr("20 cm인 변이 두 개예요","Two sides must be 20 cm","必须有两条20厘米的边"),
        tr("나머지 두 변의 비가 2 대 5라 그 둘은 같을 수 없어요. 따라서 한 변은 20 cm와 같고 다른 변은 8 cm 또는 50 cm예요.","The remaining sides are in the ratio 2 to 5 and cannot be equal. One must match the given 20 cm, leaving 8 cm or 50 cm for the third side.","余下两边的比为2比5，不可能相等。一边必须也是20厘米，另一边为8厘米或50厘米。"),[42,300,667,391],
        [line(273,347,382,347)],["20 × 2/5 = 8","20 ÷ (2/5) = 50"]),
      step(tr("50 cm는 삼각형이 되지 않아요","A 50 cm third side cannot form a triangle","第三边长50厘米时不能成三角形"),
        tr("20 cm인 두 변의 합 40 cm가 세 번째 변보다 커야 해요. 50 cm는 불가능하므로 남은 변은 8 cm, 둘레는 48 cm예요.","The two 20 cm sides together measure 40 cm, which must exceed the third side. This rules out 50 cm, leaving a perimeter of 48 cm.","两条20厘米的边相加为40厘米，必须大于第三边。排除50厘米，第三边为8厘米，周长为48厘米。"),[72,415,584,452],
        [rect(190,417,263,450)],["20 + 20 + 8 = 48"])
    ],practice(tr("같은 길이의 두 변이 각각 12 cm인 이등변삼각형을 만들어요. 셋째 변으로 6 cm와 25 cm 중 어떤 길이가 가능한가요? 가능한 길이를 숫자로 쓰세요.","Two equal sides of an isosceles triangle are 12 cm each. Which third-side length is possible, 6 cm or 25 cm? Enter the length.","等腰三角形的两腰各12厘米。第三边可以是6厘米还是25厘米？写出可行的长度。"),6,tr("두 변의 합 24 cm보다 짧아야 하므로 6 cm가 가능해요.","The third side must be shorter than 24 cm, so 6 cm works.","第三边要小于两腰之和24厘米，所以6厘米可行。"))),
    lesson(15,"algebra","count-the-repeated-centre-in-four-diameters",tr("네 지름에 중복해서 들어간 가운데 수 구하기","Account for the centre counted on four diameters","求在四条直径上重复计算的中心数"),tr("네 지름의 합을 한꺼번에 더할 때 바깥 수와 가운데 수가 각각 몇 번 들어가나요?","When the four diameter sums are added, how often is each outside number counted, and how often is the centre counted?","把四条直径的和加起来时，外圈每个数和中心数分别被数几次？"),[
      step(tr("바깥 여덟 칸은 한 번씩, 가운데는 네 번 들어가요","The rim is counted once and the centre four times","外圈各数一次，中心数四次"),
        tr("한 지름마다 양끝의 바깥 칸 두 개와 가운데 칸이 있어요. 네 지름을 더하면 52이고, 이 안에 바깥 합 40과 가운데 수 네 배가 들어 있어요.","Every diameter contains two rim cells and the centre. The four sums total 52, made up of the rim total of 40 and four copies of the centre.","每条直径含两端外格与中心。四条的和为52，其中外圈合计40，中心数被加了四次。"),[250,285,455,489],
        [line(277,392,427,392),line(353,313,353,466),line(300,337,406,445),line(300,445,406,337)],["4 × 13 = 52"]),
      step(tr("가운데 수의 네 배가 12이므로 가운데는 3이에요","Four centres sum to 12, so the centre is 3","中心数的四倍是12，所以中心填3"),
        tr("네 지름의 합 52에서 바깥 합 40을 빼면 가운데 수 네 배인 12가 남아요. 한 칸의 수는 12÷4＝3이에요.","Subtracting the rim’s 40 from 52 leaves 12, or four copies of the centre. The centre is 12÷4＝3.","从52减去外圈40，剩12，是中心数的四倍。中心数为12÷4＝3。"),[255,293,453,480],
        [rect(337,375,369,409)],["(52 − 40) ÷ 4 = 3"])
    ],practice(tr("네 지름마다 두 바깥 칸과 가운데 칸의 합이 17이에요. 바깥 여덟 칸의 합이 48이라면 가운데 수는 얼마인가요?","Each of four diameters contains its two rim cells and the centre and sums to 17. The eight rim cells sum to 48. What number is at the centre?","四条直径上分别有两个外格和一个中心格，每条和为17。外圈八格和为48，中心是多少？"),5,tr("4×17−48＝20이 가운데 수의 네 배이므로 가운데 수는 5예요.","The four copies of the centre total 4×17−48＝20, so the centre is 5.","四个中心数之和为4×17−48＝20，所以中心数是5。"))),
    lesson(16,"number","use-prime-factor-parity-to-find-square-products",tr("소인수의 지수로 완전제곱수가 되는 뒤 두 자리 찾기","Use prime factors to find the endings that give perfect squares","用质因数指数找出使乘积成完全平方数的后两位"),tr("20＝2²×5예요. 뒤 두 자리 수를 곱할 때 5의 지수까지 짝수가 되려면 어떤 꼴이어야 하나요?","Start from 20＝2²×5. What must the two-digit ending supply to make every prime exponent even?","从20＝2²×5出发。后两位组成的数应是什么形式，才能让质因数指数全为偶数？"),[
      step(tr("뒤 두 자리 수는 5와 제곱수의 곱이어야 해요","The ending must be 5 times a square","后两位必须是5乘一个平方数"),
        tr("완전제곱수는 소인수의 지수가 모두 짝수예요. 20에 5가 한 번 들어 있어 뒤 두 자리에는 5가 홀수 번, 나머지 소인수가 짝수 번 들어야 해요. 즉 뒤 두 자리는 5k² 꼴이에요.","A square has even prime exponents. The factor 20 already has one 5, so the ending has an odd exponent of 5 and even exponents for other primes. Hence it is 5k².","完全平方数的质因数指数都是偶数。20含一个5，后两位中5的指数应为奇数，其他质因数指数为偶数，所以为5k²。"),[44,296,665,432],
        [line(62,354,586,354)],["20 = 2² × 5","20 × 5k² = (10k)²"]),
      step(tr("가능한 뒤 두 자리는 20, 45, 80이에요","The possible endings are 20, 45 and 80","可行的后两位是20、45、80"),
        tr("k가 1이면 5로 범위보다 작고, 5이면 125로 너무 커요. k가 2, 3, 4일 때만 10에서 99 사이여서 가능한 수는 세 개예요.","k＝1 gives 5, too small, and k＝5 gives 125, too large. Only k＝2, 3 and 4 put 5k² from 10 to 99. There are three numbers.","k＝1得5，太小；k＝5得125，太大。仅k＝2、3、4使5k²在10到99之间，所以有三个数。"),[75,487,594,531],
        [rect(293,489,357,525)],["5 × 2² = 20","5 × 3² = 45","5 × 4² = 80"])
    ],practice(tr("1 이상 40 이하의 정수 n 중 12n이 완전제곱수가 되게 하는 n은 몇 개예요?","How many integers n from 1 to 40 make 12n a perfect square?","1至40的整数n中，有几个使12n为完全平方数？"),3,tr("12＝2²×3이라 n은 3k²꼴이에요. 범위에 들어가는 3, 12, 27의 세 개가 가능해요.","Since 12＝2²×3, n must be 3k². The values 3, 12 and 27 fit, giving three.","12＝2²×3，故n为3k²。范围内是3、12、27，共三个。"))),
    lesson(17,"geometry","use-the-interior-angle-sum-of-a-concave-pentagon",tr("오목한 오각형의 내각의 합으로 물음표 각 구하기","Use a concave pentagon to find the marked angle","用凹五边形内角和求标出的角"),tr("두 정사각형 위쪽에 남은 영역을 따라가며 꼭짓점 다섯 곳과 오목한 각 하나를 찾으세요.","Trace the region above the squares. It has five vertices, one with a reflex angle.","沿两个正方形上方的区域走一圈，找出五个顶点以及其中的一个优角。"),[
      step(tr("오목한 꼭짓점의 내각은 270°예요","The reflex angle is 270 degrees","凹顶点处的内角是270°"),
        tr("두 정사각형과 정삼각형 사이 윗부분은 오각형이에요. 큰 정사각형의 직각 바깥쪽을 돌아가는 내각은 360−90＝270°예요.","The region above the squares is a pentagon. Its reflex vertex runs outside the right angle of the larger square, giving 360−90＝270°.","两个正方形上方的空白区域是五边形。大正方形直角外侧形成优角，等于360−90＝270°。"),[249,293,470,478],
        [[[355,303],[404,392],[372,409],[376,382],[316,371],[355,303]],[[364,377],[370,367],[382,369],[392,377],[390,388],[383,393]]],["360° − 90° = 270°"]),
      step(tr("나머지 네 내각을 빼면 50°예요","Subtract the other four angles to get 50 degrees","减去其余四个内角，得50°"),
        tr("오각형의 내각 합은 540°예요. 꼭대기 60°, 주어진 70°, 큰 정사각형 옆 270°, 작은 정사각형이 변에 닿는 곳 90°를 빼면 물음표는 50°예요.","A pentagon totals 540°. Subtract 60° at the top, the given 70°, the reflex 270°, and 90° where the small square meets the side. The marked angle is 50°.","五边形内角和540°。减去顶角60°、已知70°、优角270°和小正方形贴边处90°，余50°。"),[248,292,473,478],
        [rect(368,388,399,414),[[344,322],[354,326],[365,322]],[[395,390],[399,396],[406,392]]],["540° − (60° + 70° + 270° + 90°) = 50°"])
    ],practice(tr("오각형의 내각 네 개가 65°, 75°, 260°, 90°예요. 나머지 한 내각은 몇 도인가요?","Four interior angles of a pentagon are 65°, 75°, 260° and 90°. What is the fifth angle in degrees?","五边形的四个内角为65°、75°、260°、90°。第五个内角是多少度？"),50,tr("내각 합 540°에서 네 각의 합 490°를 빼면 50°예요.","The four angles sum to 490°. Subtract from 540° to get 50°.","四角合计490°，从540°减去490°，得50°。"))),
    lesson(18,"number","intersect-the-before-and-after-refuelling-distance-limits",tr("주유 전후에 갈 수 있는 거리 범위를 겹쳐 보기","Find the distance that meets both refuelling limits","同时满足加油前后的续航范围"),tr("표지판 위치에서 지금 연료로 갈 수 있는 최대 거리와, 기름을 가득 넣은 뒤의 최대 거리를 따로 계산해요.","From the sign, check the range before refuelling and the range with a full tank.","从路牌位置出发，分别算现有燃油和加满油后的最大续航。"),[
      step(tr("현재 연료로는 표지판에서 최대 85 km 갈 수 있어요","The current fuel can reach a station at most 85 km away","现有燃油最多还能行驶85千米"),
        tr("연료 14 L로는 140 km를 가요. 이미 55 km를 달렸으므로 주유소까지는 최대 85 km 갈 수 있어요.","The initial 14 litres cover 140 km. With 55 km already driven, at most 85 km remain before refuelling.","最初14升可行驶140千米，已行55千米，因此加油前最多还能走85千米。"),[46,390,670,505],
        [line(89,422,642,422),line(90,456,579,456)],["14 × 10 − 55 = 85"]),
      step(tr("도착까지 한 번만 주유하려면 주유소가 65 km 이상 떨어져야 해요","A single fill requires the station to be at least 65 km ahead","只加一次油，须到至少65千米以外的站"),
        tr("표지판에서 목적지까지 465 km이고 한 번 가득 넣으면 400 km를 가요. 주유하기 전에 적어도 65 km를 가야 해요. 65 km 이상 85 km 이하인 보기는 75 km뿐이에요.","The destination is 465 km beyond the sign. A full tank covers 400 km, so the station must be at least 65 km ahead. Only the 75 km option lies between 65 and 85 km.","路牌到终点465千米，加满可走400千米，因此加油前至少应行65千米。65到85千米之间只有75千米。"),[75,636,584,700],
        [rect(397,645,475,695)],["520 − 55 − 400 = 65","65 ≤ 75 ≤ 85"])
    ],practice(tr("현재 위치에서 목적지까지 280 km예요. 지금 연료로 90 km, 연료를 가득 채우면 210 km를 갈 수 있어요. 주유소가 65, 80, 95 km 앞에 하나씩 있다면 한 번만 주유해 도착할 수 있는 주유소까지는 몇 km인가요?","The destination is 280 km away. Current fuel covers 90 km, and a full tank covers 210 km. Stations are at 65, 80 and 95 km. Which distance allows just one fill?","终点距此280千米，现有油能走90千米，加满能走210千米。前方65、80、95千米各有一站。只加一次油应去哪一站？"),80,tr("주유소까지 70 km 이상 가야 그 뒤에 210 km로 도착하고, 지금은 90 km까지만 갈 수 있어요. 80 km가 가능해요.","The station must be at least 70 km away to leave at most 210 km, but no more than 90 km away. That leaves 80 km.","到站至少要70千米，使剩余不超过210千米；又最多走90千米。因此选80千米。"))),
    lesson(19,"algebra","evaluate-a-proportional-linear-expression",tr("계수가 같은 비율로 바뀐 식의 값 구하기","Evaluate a proportional linear expression","求系数按同一比例变化的代数式的值"),tr("두 식에서 x의 계수와 y의 계수 사이의 비를 비교해요.","Compare the ratio of the two coefficients in each expression.","比较两个式子中x、y系数的比。"),[
      step(tr("주어진 식을 17로 나누면 x＋3y＝6이에요","Divide the given equation by 17 to get x＋3y＝6","已知等式两边除以17，得x＋3y＝6"),
        tr("51은 17의 세 배, 102는 17의 여섯 배예요. 양변을 17로 나누면 x＋3y＝6이 돼요.","Since 51 is 3 times 17 and 102 is 6 times 17, dividing both sides by 17 gives x＋3y＝6.","51是17的3倍，102是17的6倍。两边除以17，得x＋3y＝6。"),[44,238,367,292],
        [line(91,268,251,268)],["17(x + 3y) = 102","x + 3y = 6"]),
      step(tr("구하는 식은 x＋3y의 아홉 배예요","The requested expression is nine times x＋3y","所求式是x＋3y的九倍"),
        tr("9x＋27y를 묶으면 9(x＋3y)예요. 괄호 안이 6이므로 값은 54예요.","Factor 9x＋27y as 9(x＋3y). The expression in parentheses is 6, so the value is 54.","9x＋27y＝9(x＋3y)，括号内为6，所以值为54。"),[79,328,276,489],
        [rect(81,333,152,365)],["9(x + 3y) = 9 × 6 = 54"])
    ],practice(tr("12x＋24y＝84일 때, 5x＋10y의 값은 얼마인가요?","If 12x＋24y＝84, what is the value of 5x＋10y?","若12x＋24y＝84，5x＋10y等于多少？"),35,tr("첫 식을 12로 나누면 x＋2y＝7이에요. 구하는 값은 그 다섯 배인 35예요.","Dividing by 12 gives x＋2y＝7. The requested expression is five times that, or 35.","两边除以12，得x＋2y＝7。所求值是它的5倍35。"))),
    lesson(20,"geometry","find-point-height-from-an-equal-area-triangle",tr("넓이가 같은 삼각형을 묶어 한 점의 높이 구하기","Use equal triangle areas to find a point’s height","利用等积三角形求点的高度"),tr("아래 변 전체를 밑변으로 하고 파리가 있는 점을 꼭짓점으로 하는 삼각형을 찾아요.","Find the triangle with the entire bottom edge as its base and the fly as its vertex.","找出以窗底整条边为底、以苍蝇所在点为顶点的三角形。"),[
      step(tr("아래쪽 큰 삼각형은 전체 넓이의 3분의 1이에요","The triangle on the bottom edge is one third of the window","以底边为底的三角形占整扇窗的三分之一"),
        tr("아래쪽 큰 삼각형에는 넓이가 같은 작은 삼각형이 두 개 들어 있어요. 여섯 개 중 두 개이므로 넓이는 81÷3＝27 dm²예요.","The triangle on the bottom edge consists of two of the six equal-area pieces, so it has area 81÷3＝27 square decimetres.","以底边为底的三角形由六个等积三角形中的两个拼成，因此面积为81÷3＝27平方分米。"),[249,278,455,493],
        [[[260,479],[384,354],[446,479],[260,479]]],["81 × 2/6 = 27"]),
      step(tr("밑변이 9 dm라서 높이는 6 dm예요","A base of 9 dm gives a height of 6 dm","底为9分米，所以高是6分米"),
        tr("넓이 81 dm²인 정사각형의 변은 9 dm예요. 아래 삼각형의 넓이는 밑변×높이÷2이므로 높이는 27×2÷9＝6 dm예요.","A square of area 81 dm² has side 9 dm. The triangle’s height is twice its area divided by its base: 27×2÷9＝6 dm.","面积81平方分米的正方形边长9分米。三角形高等于面积的两倍除以底，得27×2÷9＝6分米。"),[251,275,455,492],
        [line(384,354,384,479),[[384,468],[396,468],[396,479]]],["27 × 2 ÷ 9 = 6"])
    ],practice(tr("한 변이 12 cm인 정사각형의 아래 변 전체를 밑변으로 하는 삼각형의 넓이가 48 cm²예요. 셋째 꼭짓점에서 밑변까지의 거리는 몇 cm인가요?","A triangle has the entire bottom side of a 12 cm square as its base and area 48 cm². How far is its third vertex from the base in centimetres?","三角形以边长12厘米的正方形的整条底边为底，面积48平方厘米。第三个顶点离底边几厘米？"),8,tr("높이는 넓이의 두 배를 밑변으로 나눈 48×2÷12＝8 cm예요.","The height is twice the area divided by the base: 48×2÷12＝8 cm.","高为面积的两倍除以底，即48×2÷12＝8厘米。"))),
    lesson(21,"number","combine-divisibility-by-nine-and-parity",tr("9의 배수 조건과 짝수 조건을 함께 확인하기","Combine divisibility by 9 with the even-ending rule","结合9的整除条件与个位的奇偶性"),tr("18의 배수가 되려면 9로도 2로도 나누어떨어져야 해요.","An integer divisible by 18 must be divisible by both 9 and 2.","能被18整除，也就是同时能被9和2整除。"),[
      step(tr("숫자의 배열과 상관없이 자릿수의 합은 45예요","The digit sum is always 45","无论怎样排列，各位数字和都是45"),
        tr("1부터 9까지 모두 쓰므로 자릿수의 합은 45로 고정돼요. 45가 9의 배수이므로 모든 배열은 9로 나누어떨어져요.","Every arrangement uses digits 1 through 9, with sum 45. As 45 is divisible by 9, every arrangement passes the divisibility test for 9.","每种排列都用1至9，数字和为45。45能被9整除，所以每种排列都能被9整除。"),[41,242,672,316],
        [line(59,284,653,284)],["1 + 2 + … + 9 = 45"]),
      step(tr("일의 자리가 2, 4, 6, 8이면 18의 배수예요","Ending in 2, 4, 6 or 8 gives a multiple of 18","个位为2、4、6、8时是18的倍数"),
        tr("이제 짝수인지 확인하면 돼요. 아홉 숫자는 각각 같은 횟수로 일의 자리에 오고, 그중 짝수는 네 개이므로 확률은 9분의 4예요.","Only evenness remains. Each of the nine digits is equally likely to be last, and four are even. The probability is four ninths.","只需再检查奇偶。九个数字出现在个位的机会相等，其中四个是偶数，所以概率为九分之四。"),[78,342,585,392],
        [rect(194,344,255,387)],["4/9"])
    ],practice(tr("1, 2, 3, 4, 5를 무작위로 한 번씩 써서 다섯 자리 수를 만들어요. 짝수일 확률을 0과 1 사이의 소수로 쓰세요.","Arrange 1, 2, 3, 4 and 5 uniformly at random. Enter the probability of an even number as a decimal from 0 to 1.","把1、2、3、4、5随机排列。所得数为偶数的概率是多少？用0到1之间的小数表示。"),0.4,tr("일의 자리에 올 다섯 숫자 중 짝수는 2와 4라서 5분의 2, 즉 0.4예요.","Two of the five possible last digits, 2 and 4, are even. The probability is 2/5＝0.4.","五个可能的个位数字中，2和4是偶数，所以概率为2/5＝0.4。"))),
    lesson(22,"geometry","solve-a-right-triangle-with-the-sum-of-two-sides",tr("빗변과 한 직각변의 합으로 직각삼각형 풀기","Use the sum of the hypotenuse and one leg","用斜边和一条直角边的和求斜边"),tr("같은 시간에 토끼가 간 총거리와 출발점에서 결승점까지의 거리를 구하세요.","Find the hare’s total distance in the shared race time and the direct distance from start to finish.","先求同一时间内兔子的总路程，以及起点到终点的直线距离。"),[
      step(tr("토끼의 두 구간을 더하면 25 km예요","The hare’s two legs of the journey total 25 km","兔子两段路一共25千米"),
        tr("거북이가 5 km를 가는 동안 토끼는 다섯 배인 25 km를 달렸어요. 처음에 직각 방향으로 간 거리와 결승점까지의 빗변을 더한 값이에요.","While the tortoise covers 5 km, the hare covers five times that, 25 km. It is the sum of the perpendicular wrong turn and the hypotenuse to the finish.","乌龟跑5千米时，兔子跑其五倍25千米。总路程是先走的垂直线段和转弯后到终点的斜边之和。"),[199,557,538,661],
        [[[255,574],[255,633],[416,633],[255,574]],[[255,622],[266,622],[266,633]]],["5 × 5 = 25"],[[231,605,"y"],[329,646,"5"],[332,597,"x"]]),
      step(tr("빗변과 직각변의 차는 1 km예요","The hypotenuse exceeds the unknown leg by 1 km","斜边比未知直角边长1千米"),
        tr("빗변을 x, 처음 잘못 간 길을 y라 하면 x＋y＝25이고 x²−y²＝5²예요. 제곱의 차를 인수분해해 25로 나누면 x−y＝1이에요. 두 식을 더하면 x는 13 km예요.","Let x be the hypotenuse and y the wrong-way leg. Their sum is 25. Pythagoras gives x²−y²＝25, so factoring gives x−y＝1. Add the equations to get x＝13 km.","设斜边为x，走错的直角边为y，则x＋y＝25。勾股定理给x²−y²＝25，因式分解后得x−y＝1。两式相加得x＝13千米。"),[72,840,601,899],
        [rect(290,851,365,889)],["(x − y)(x + y) = 25","x = (25 + 1) ÷ 2 = 13"])
    ],practice(tr("직각삼각형에서 한 직각변이 6 cm예요. 다른 직각변과 빗변의 길이 합이 18 cm라면 빗변은 몇 cm인가요?","One leg is 6 cm. The other leg and the hypotenuse sum to 18 cm. How long is the hypotenuse in centimetres?","直角三角形的一条直角边长6厘米，另一条直角边与斜边的和为18厘米。斜边长多少厘米？"),10,tr("제곱의 차는 36이므로 길이 차는 36÷18＝2예요. 빗변은 (18＋2)÷2＝10 cm예요.","Their squares differ by 36, so the lengths differ by 36÷18＝2. The hypotenuse is (18＋2)÷2＝10 cm.","平方差36，长度差36÷18＝2。斜边为(18＋2)÷2＝10厘米。"))),
    lesson(23,"counting","follow-two-implications-with-a-contrapositive",tr("두 조건을 이어 반드시 참인 문장 찾기","Link the two conditions to find what must be true","连接两个条件，判断必真的命题"),tr("파란 도형의 모양을 먼저 정하고, 그 모양이 큰 도형일 수 있는지 확인해요.","First find the shape of every blue figure. Then ask whether that shape can be large.","先确定蓝色图形的形状，再看这种形状能否是大的。"),[
      step(tr("파란 도형은 모두 삼각형이에요","Every blue figure is a triangle","所有蓝色图形都是三角形"),
        tr("둘째 조건이 파란 도형의 모양을 정해요. 파란 도형을 하나 골라도 모양은 삼각형이어야 해요.","The second condition fixes the shape of a blue figure. Whichever blue figure you choose, it is a triangle.","第二个条件决定蓝色图形的形状。不论选哪个蓝色图形，它都一定是三角形。"),[44,349,661,513],
        [line(70,473,390,473)]),
      step(tr("큰 도형은 정사각형이므로 파란 삼각형은 작아요","Large figures are squares, so a blue triangle is small","大图形都是正方形，所以蓝色三角形一定是小的"),
        tr("첫째 조건에 따르면 큰 도형은 모두 정사각형이에요. 파란 도형은 삼각형이라 클 수 없고, 크거나 작다는 두 경우 중 작은 도형이어야 해요.","The first condition says large figures are squares. A blue figure is triangular, so it cannot be large. Small is the only remaining size.","第一个条件说大的都是正方形。蓝色图形是三角形，因此不可能是大的，只能是小的。"),[72,844,476,919],
        [rect(72,844,444,910)])
    ],practice(tr("큰 도형은 모두 정사각형이고, 초록 도형은 모두 삼각형이에요. 도형은 크거나 작고 정사각형이거나 삼각형이에요. 큰 초록 도형이 있을 수 있는 경우는 몇 가지인가요?","All large figures are squares and all green figures are triangles. Each figure is large or small, and square or triangular. How many ways can a figure be both large and green?","大图形都是正方形，绿色图形都是三角形。每个图形要么大要么小，要么正方形要么三角形。又大又绿有几种可能？"),0,tr("크면 정사각형, 초록이면 삼각형이어야 해요. 한 도형이 두 모양일 수 없으므로 0가지예요.","Large requires a square, and green requires a triangle. No figure can have both shapes, so there are zero ways.","大就要求正方形，绿就要求三角形。不能同时是两种形状，所以0种。"))),
    lesson(24,"geometry","identify-congruent-right-triangles-to-find-an-overlap",tr("합동인 직각삼각형으로 겹친 평행사변형의 넓이 구하기","Use congruent right triangles to find the overlap","用全等直角三角形求重合区域的面积"),tr("가로 직사각형 왼쪽 위의 삼각형과 기울어진 직사각형 꼭대기 쪽의 삼각형을 찾아요.","Find the upper-left triangle in the horizontal rectangle and the triangle above it in the tilted rectangle.","找出横放长方形左上角的三角形，以及斜放长方形露在上方的三角形。"),[
      step(tr("위에서 만나는 두 직각삼각형은 합동이에요","The two right triangles meeting at the top edge are congruent","上边交点两侧的直角三角形全等"),
        tr("두 삼각형은 직각이 있고 교점의 맞꼭지각이 같아요. 교점의 각과 마주 보는 짧은 변도 각각 3 cm라 두 삼각형이 합동이에요.","Both triangles have a right angle and the same vertical angle at the crossing. The side opposite that angle is 3 cm in both, so they are congruent.","两个三角形都有直角，交点处的对顶角相等。该角的对边都是3厘米，所以两三角形全等。"),[252,252,457,419],
        [[[267,314],[343,314],[267,370],[267,314]],[[343,314],[406,268],[440,314],[343,314]]]),
      step(tr("겹친 평행사변형의 밑변은 5 cm예요","The overlap has base 5 cm","重合平行四边形的底为5厘米"),
        tr("왼쪽 삼각형의 윗변을 x라 하면, 합동 때문에 빗변은 9−x예요. 피타고라스 정리로 3²＋x²＝(9−x)²이므로 x＝4이고 남은 가로변은 5 cm예요.","Let x be the left triangle’s horizontal leg. Congruence makes its hypotenuse 9−x. Pythagoras gives 3²＋x²＝(9−x)², so x＝4 and the remaining horizontal segment is 5 cm.","设左边三角形的水平直角边为x。由全等知斜边为9−x。勾股定理得3²＋x²＝(9−x)²，所以x＝4，剩下的水平段长5厘米。"),[252,259,455,415],
        [line(267,314,342,314),line(267,370,342,314),line(343,314,440,314)],["9 + x² = (9 − x)²","18x = 72","9 − 4 = 5"]),
      step(tr("높이 3 cm를 곱하면 넓이는 15 cm²예요","Multiply by the height of 3 cm to get 15 cm²","再乘高3厘米，面积为15平方厘米"),
        tr("겹친 영역은 가로 밑변이 5 cm인 평행사변형이에요. 높이는 가로 직사각형의 폭과 같은 3 cm라 넓이는 15 cm²예요.","The overlap is a parallelogram with horizontal base 5 cm. Its height is the horizontal rectangle’s width, 3 cm. The area is 15 cm².","重叠区域是平行四边形，水平底为5厘米，高等于横放长方形的宽3厘米，面积为15平方厘米。"),[252,258,454,413],
        [[[267,370],[342,314],[440,314],[364,370],[267,370]],line(376,314,376,370)],["5 × 3 = 15"])
    ],practice(tr("직사각형 둘이 겹친 부분이 밑변 7 cm, 높이 4 cm인 평행사변형이에요. 겹친 넓이는 몇 cm²인가요?","Two rectangles overlap in a parallelogram with base 7 cm and height 4 cm. What is its area in square centimetres?","两个长方形重叠成一个底7厘米、高4厘米的平行四边形。重叠面积是多少平方厘米？"),28,tr("평행사변형 넓이는 밑변×높이이므로 7×4＝28 cm²예요.","The area is base times height, 7×4＝28 cm².","平行四边形面积为底乘高，7×4＝28平方厘米。"))),
    lesson(25,"geometry","count-vertex-appearances-in-pyramid-faces",tr("각뿔의 옆면 합으로 밑면의 합 구하기","Find a pyramid’s base sum from its side faces","用侧面的和求棱锥底面的和"),tr("꼭짓점 다섯 개 중 어느 꼭짓점이 옆면마다 들어가는지 살펴보세요.","Which of the five vertices belongs to every triangular face?","五个顶点中，哪一个属于每个三角形侧面？"),[
      step(tr("주어진 네 합은 모두 옆면의 합이에요","All four given sums are for side faces","给出的四个和都来自侧面"),
        tr("밑면의 합은 적어도 10이에요. 10이 밑면의 합이면 꼭대기는 5예요. 그러면 옆면의 합은 모두 8 이상이라 7이 나올 수 없어요.","The base sum is at least 10. If it is 10, the apex is 5. Each side then has sum at least 8, so none can give 7.","底面的和至少是10。若底面的和为10，锥顶就是5。各侧面的和至少是8，无法得到7。"),[224,285,480,498],
        [[[242,458],[335,422],[460,449],[371,480],[242,458]],rect(337,285,369,320)],["1 + 2 + 3 + 4 = 10","5 + 1 + 2 = 8"]),
      step(tr("꼭대기는 네 번, 밑면의 꼭짓점은 두 번 더해요","Count the apex four times and each base vertex twice","锥顶加四次，底面各顶点加两次"),
        tr("옆면의 합을 모두 더하면 34예요. 다섯 수의 합 15를 두 번 더한 뒤 꼭대기 수를 두 번 더한 값이에요. 꼭대기는 2이므로 밑면의 합은 13이에요.","The side sums total 34. This is twice the total of the five labels, plus twice the apex. The apex is 2, leaving 13 for the base.","四个侧面的和加起来是34，等于五个数的和的两倍，再加上锥顶的数的两倍。锥顶是2，底面的和是13。"),[224,274,480,498],
        [line(353,300,242,458),line(353,300,335,422),line(353,300,460,449),line(353,300,371,480),rect(331,280,375,324)],["34 = 2 × 15 + 2p","p = 2","15 − 2 = 13"])
    ],practice(tr("꼭짓점에 1부터 5까지 한 번씩 쓰는 사각뿔에서 네 옆면의 합을 더하면 38이에요. 밑면의 합은 얼마인가요?","A square pyramid uses the labels 1 to 5 once each. Its four triangular face sums add to 38. What is the base sum?","一个四棱锥的五个顶点各用一次1到5。四个三角形侧面的和加起来是38。底面的和是多少？"),11,tr("38에서 15의 두 배를 빼면 8이에요. 꼭대기는 4이므로 밑면은 15−4＝11이에요.","Subtract twice 15 from 38 to get 8. The apex is 4, so the base sum is 15−4＝11.","38减去15的两倍得8。锥顶为4，底面的和是15−4＝11。"))),
    lesson(26,"geometry","sort-painted-face-configurations",tr("칠한 세 면이 만나는 모양 나누기","Compare two ways three painted faces can meet","比较三个着色面的两种相邻方式"),tr("칠한 세 면 중 마주 보는 두 면이 있는지로 나누세요.","Separate the cases based on whether two painted faces are opposite.","按着色面中是否有一对相对的面分情况。"),[
      step(tr("한 꼭짓점에서 만나면 각 면에 아홉 개","When all three meet at a vertex, each face contributes nine","三面共用一个顶点时，每面贡献九个"),
        tr("각 면에서 다른 칠한 면과 맞닿는 두 줄을 빼면 3×3이 남아요. 한 면만 칠한 작은 정육면체는 27개예요.","Remove the two strips along the other painted faces. A 3×3 block remains on each face, giving 27 cubes with just one painted face.","每个着色面去掉分别与另外两个着色面相接的两排，剩下3×3。只有一个面着色的小正方体有27个。"),[146,552,562,743],
        [rect(260,568,404,712),line(296,568,296,712),line(332,568,332,712),line(368,568,368,712),line(260,604,404,604),line(260,640,404,640),line(260,676,404,676),rect(298,606,402,710)],["3 × (3 × 3) = 27"]),
      step(tr("마주 보는 두 면을 칠하면 32개","An opposite pair gives 32","有一对相对的着色面时，共有32个"),
        tr("마주 보는 두 면에서는 한 줄씩 빼서 각각 12개가 남아요. 나머지 면에서는 양쪽 두 줄을 빼서 8개가 남아요. 32가 27보다 커요.","Each opposite face loses one strip, leaving 12. The third face loses two strips, leaving 8. The total 32 exceeds 27.","两个相对的面各去掉一排，各剩12个。第三面去掉两边的两排，剩8个。32大于27。"),[128,552,604,751],
        [rect(157,567,301,711),line(193,567,193,711),line(229,567,229,711),line(265,567,265,711),line(157,603,301,603),line(157,639,301,639),line(157,675,301,675),rect(195,569,299,709),rect(406,567,550,711),line(442,567,442,711),line(478,567,478,711),line(514,567,514,711),line(406,603,550,603),line(406,639,550,639),line(406,675,550,675),rect(444,569,512,709)],["12 + 12 + 8 = 32"])
    ],practice(tr("한 모서리에 작은 정육면체 5개가 놓여 있어요. 서로 마주 보는 큰 면 두 개와 그 옆면 하나를 칠해요. 한 면만 칠해진 작은 정육면체는 몇 개인가요?","A large cube has five small cubes along each edge. Two opposite faces and one other face are painted. How many small cubes have exactly one painted face?","一个大正方体的每条棱上有5个小正方体。给两个相对的面及另一个面着色。恰好一个面着色的小正方体有多少个？"),55,tr("마주 보는 두 면에 각각 5×4개, 나머지 면에 5×3개가 남아요. 모두 55개예요.","Each opposite face contributes 5×4 and the third contributes 5×3. There are 55 in all.","两个相对的面各有5×4个，第三面有5×3个，共55个。"))),
    lesson(27,"algebra","cancel-shared-cells-in-equal-sums",tr("행과 열의 공통 칸을 빼고 비교하기","Cancel a shared cell when comparing row and column sums","比较行与列的和时消去共用格"),tr("같은 칸이 들어 있는 행과 열을 비교하면 그 칸의 수를 몰라도 돼요.","Choose a row and column that share an unknown cell, then cancel that cell.","找出共用一个未知格的行与列，把这个格里的数消去。"),[
      step(tr("맨 아래 행의 두 번째 칸은 1이에요","The second cell of the bottom row is 1","最下面一行的第二格是1"),
        tr("첫째 행과 둘째 열에서 공통인 칸을 빼요. 첫째 행의 나머지 수는 1, 6, 3이고, 둘째 열에는 2, 7과 빈칸이 남아요.","Cancel the shared cell of row 1 and column 2. The other entries in row 1 are 1, 6 and 3. Column 2 has 2, 7 and one blank.","第一行和第二列消去共用格。第一行还剩1、6、3，第二列还剩2、7和一个空格。"),[253,309,443,503],
        [rect(263,319,433,362),rect(304,319,347,490),rect(306,448,345,489)],["1 + 6 + 3 = 2 + 7 + □","□ = 1"]),
      step(tr("맨 아래 행과 맨 오른쪽 열을 비교해요","Compare the bottom row with the rightmost column","比较最下面一行与最右边一列"),
        tr("오른쪽 아래 공통 칸을 빼면 맨 아래 행에는 물음표, 1, 7이 남아요. 오른쪽 열에는 3, 8, 4가 남으므로 물음표는 7이에요.","Cancel the common bottom-right cell. The bottom row leaves the target, 1 and 7. The rightmost column leaves 3, 8 and 4, so the target is 7.","消去右下角的共用格。最下面一行剩下问号、1、7，最右边一列剩下3、8、4，所以问号是7。"),[253,309,443,503],
        [rect(263,447,433,490),rect(390,319,434,490),rect(263,447,305,490)],["? + 1 + 7 = 3 + 8 + 4","? = 7"])
    ],practice(tr("두 행의 합이 같아요. 첫째 행의 합은 14＋x이고 둘째 행의 합은 9＋x＋y예요. y는 얼마인가요?","Two rows have the same sum. The first totals 14+x and the second totals 9+x+y. What is y?","两行的和相等。第一行的和是14＋x，第二行是9＋x＋y。y是多少？"),5,tr("양변에서 x와 9를 빼면 y＝14−9＝5예요.","Subtract x and 9 from both sides to get y＝14−9＝5.","两边都减去x和9，得到y＝14−9＝5。"))),
    lesson(28,"counting","use-forced-alternation-in-a-game-rotation",tr("쉬는 경기의 순서로 패자 찾기","Use the rest schedule to identify a loser","根据轮空顺序找出哪位选手输了"),tr("한 경기에 두 사람이 출전해요. 전체 출전 횟수로 경기 수를 먼저 구하세요.","Two people play each game. Find the number of games from the total appearances.","每场有两人参赛。先用参赛总次数求比赛场次。"),[
      step(tr("21경기 중 아말은 11경기를 쉬었어요","Amal sat out 11 of the 21 games","阿迈勒在21场中轮空了11场"),
        tr("세 사람의 출전 횟수를 더하면 42예요. 한 경기에 두 명이 출전하므로 21경기이고, 아말은 10경기에 출전해 11경기를 쉬었어요.","The three appearance counts add to 42. With two players per game, there were 21 games. Amal played 10 and sat out 11.","三人的参赛次数之和是42。每场两人，一共有21场。阿迈勒参加了10场，轮空了11场。"),[65,178,654,516],
        [line(85,392,289,392)],["10 + 15 + 17 = 42","42 ÷ 2 = 21","21 − 10 = 11"]),
      step(tr("아말은 홀수 번째 경기마다 쉬어요","Amal sits out every odd-numbered game","阿迈勒在每场奇数编号的比赛中轮空"),
        tr("쉬는 경기 11개 사이에 경기 10개가 꼭 들어가야 해요. 그래서 1, 3, …, 21번째 경기를 쉬어요. 3번째에 쉬는 사람은 2번째 경기에서 진 아말이에요.","There must be a game between each pair of consecutive rests. The ten other games fill those gaps, so Amal rests in games 1, 3, …, 21. Resting in game 3 means Amal lost game 2.","相邻两次轮空之间至少隔一场。其余10场刚好填满这些间隔，所以阿迈勒在第1、3、…、21场轮空。第3场轮空说明阿迈勒输掉了第2场。"),[74,516,633,742],
        [rect(81,557,190,607),line(385,672,597,672),rect(381,657,399,687),rect(481,657,499,687),rect(581,657,599,687)],["1, 3, 5, …, 21"])
    ],practice(tr("13경기 중 7경기를 쉬었고 두 경기 연속으로 쉬지는 않았어요. 마지막으로 쉰 경기는 몇 번째인가요?","A player rests in seven of 13 games and never rests twice in a row. In which game is the last rest?","一位选手在13场中轮空7场，不能连续轮空。最后一次轮空是第几场？"),13,tr("일곱 번 쉬는 사이에 출전 여섯 번이 들어가면 13경기를 모두 써요. 마지막은 13번째예요.","The six played games fill the gaps between the seven rests. The last rest is in game 13.","七次轮空之间刚好需要六场参赛。最后一次轮空在第13场。"))),
    lesson(29,"geometry","reflect-zigzag-to-find-equal-arcs",tr("지름에 대칭인 현으로 원주각 구하기","Use reflection across a diameter to find an inscribed angle","用关于直径对称的弦求圆周角"),tr("지름 아래에도 위와 대칭인 점을 표시하세요. 지름을 지나는 선분을 계속 이으면 어떤 현이 생기나요?","Reflect the points below the diameter. What chords form when segments continue straight through the diameter?","把各点关于直径反射到下方。把经过直径的线段沿直线延长，会得到哪些弦？"),[
      step(tr("지름을 건너도록 선분을 이어 봐요","Continue the segments across the diameter","把线段延长到直径的另一侧"),
        tr("지름 아래에 대칭인 점을 찍어요. 지름에서 양옆 선분이 이루는 각이 같으므로 한쪽을 대칭이동하면 다른 쪽과 한 직선이 돼요.","Reflect the upper points below the diameter. The segments at each meeting point make equal angles with the diameter, so reflecting one continues the other in a straight line.","把上半圆的点关于直径反射。每个交点处两段与直径的夹角相等，反射一段后便与另一段连成直线。"),[490,632,677,817],
        [[[514,734],[527,693],[562,667],[606,667],[641,693],[654,734],[641,775],[606,801],[562,801],[527,775],[514,734]],line(514,734,654,734),line(527,693,562,801),line(514,734,527,775)],[]),
      step(tr("평행한 두 현 사이의 호의 크기는 같아요","Parallel chords cut off equal arcs between them","两条平行弦之间所夹的两段弧相等"),
        tr("그림에 표시한 두 현은 평행해요. 한쪽에서 두 현 사이의 호는 첫째 호이고, 다른 쪽 호는 대칭이동하면 둘째 호예요. 같은 방법으로 반원 위의 다섯 호가 모두 같아요.","The two marked chords are parallel. The arc between them at one end is the first arc. At the other end, its reflection is the second arc. Repeating this shows the five upper arcs are equal.","图中标出的两条弦平行。一端夹着第一段弧，另一端所夹的弧反射到上方就是第二段弧。依次比较可知上半圆的五段弧相等。"),[490,632,677,817],
        [[[514,734],[527,693],[562,667],[606,667],[641,693],[654,734],[641,775],[606,801],[562,801],[527,775],[514,734]],line(514,734,527,775),line(527,693,562,801),[[514,734],[517,720],[521,705],[527,693]],[[527,775],[537,787],[548,795],[562,801]]],["180° ÷ 5 = 36°"]),
      step(tr("구하는 각은 네 호를 바라보는 원주각이에요","The required angle subtends four of the equal arcs","所求的圆周角所对的弧由四段等弧组成"),
        tr("왼쪽 끝에서 첫 꼭짓점까지 잇고 지름과 이루는 각을 봐요. 이 각이 바라보는 호는 36°짜리 네 개예요. 원주각은 그 호의 중심각의 절반이므로 72°예요.","Join the left endpoint to the first upper point. The angle with the diameter subtends four arcs of 36°. The inscribed angle is half their 144° central angle, or 72°.","把直径左端点与上方第一个点相连。它与直径所成的角对着四段36°的弧。圆周角是144°圆心角的一半，即72°。"),[201,288,510,456],
        [[[238,367],[254,347],[277,327],[301,313],[327,305],[353,302],[382,305],[410,314],[435,329],[458,353],[475,381],[487,409],[492,438]],line(215,438,238,367),line(215,438,492,438),[[225,413],[234,419],[239,428],[240,438]]],["4 × 36° = 144°","144° ÷ 2 = 72°"])
    ],practice(tr("반원을 크기가 같은 네 호로 나누었어요. 그중 이어진 세 호 전체를 바라보는 원주각은 몇 도인가요?","A semicircle is split into four equal arcs. What is the inscribed angle subtending three consecutive arcs?","把一个半圆分成四段相等的弧。对着相连三段弧的圆周角是多少度？"),67.5,tr("한 호에 대응하는 중심각은 45°예요. 원주각은 135°의 절반인 67.5°예요.","Each arc has a central angle of 45°. Half of 135° is 67.5°.","每段弧所对的圆心角是45°。135°的一半是67.5°。"))),
    lesson(30,"number","use-common-multiples-of-units-digits",tr("일의 자리 숫자로 나누어떨어지는 연속수 찾기","Find consecutive numbers divisible by their units digits","找出能被各自个位数字整除的连续整数"),tr("일의 자리가 0이면 나눌 수 없어요. 여덟 수의 일의 자리 후보를 두 묶음으로 적어 보세요.","A units digit of 0 is impossible. Write the two possible sets of eight units digits.","个位不能是0。列出八个个位数字的两种可能。"),[
      step(tr("두 경우 모두 일의 자리에 2부터 8까지 나와요","Digits 2 through 8 occur in both cases","两种情况都含有个位数字2到8"),
        tr("여덟 수는 같은 십의 자릿수 구간에 있어요. 일의 자리는 1–8 또는 2–9예요. 일의 자리 앞부분을 M으로 쓰면 d로 M＋d가 나누어떨어질 때 M도 d로 나누어떨어져요.","All eight lie in the same block of ten. The units digits are 1–8 or 2–9. Write each number as M+d. If d divides M+d, it also divides M.","八个数在同一个十位区间内，个位是1至8或2至9。把每个数写成M＋d。若d能整除M＋d，也能整除M。"),[57,260,643,452],
        [line(84,372,585,372)],["M + 1, …, M + 8","M + 2, …, M + 9"]),
      step(tr("M은 2부터 8까지의 최소공배수의 배수예요","M is a multiple of the LCM of 2 through 8","M是2到8的最小公倍数的倍数"),
        tr("2부터 8까지 모두로 나누어떨어지려면 8, 3, 5, 7로 나누어떨어져야 해요. 최소공배수는 840이고, 세 자리인 배수는 840 하나예요.","Divisibility by 2 through 8 requires the factors 8, 3, 5 and 7. Their LCM is 840, the only three-digit multiple of 840.","要被2到8的每个数整除，只需包含8、3、5、7这些因数。最小公倍数是840，唯一的三位数倍数也是840。"),[57,260,643,452],
        [line(83,345,584,345)],["8 × 3 × 5 × 7 = 840"]),
      step(tr("841부터 848까지가 조건을 만족해요","The numbers from 841 to 848 satisfy the condition","841到848满足条件"),
        tr("840은 9로 나누어떨어지지 않으므로 849는 포함할 수 없어요. 따라서 가장 작은 수는 841이고 자릿수의 합은 13이에요.","Since 9 does not divide 840, 849 cannot be included. The smallest number is 841 and its digit sum is 13.","840不能被9整除，所以不能包含849。最小的数是841，数位上的数字之和是13。"),[69,393,635,498],
        [rect(395,421,439,472)],["8 + 4 + 1 = 13"])
    ],practice(tr("4, 6, 7로 모두 나누어떨어지는 가장 작은 양의 정수는 무엇인가요?","What is the smallest positive integer divisible by 4, 6 and 7?","能被4、6和7整除的最小正整数是多少？"),84,tr("소인수를 필요한 만큼 사용하면 4×3×7＝84예요.","Include each required prime factor to get 4×3×7＝84.","取所需的质因数，得到4×3×7＝84。")))
  ];
});
