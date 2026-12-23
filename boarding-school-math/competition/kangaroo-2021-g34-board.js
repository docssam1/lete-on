(function (root, factory) {
  "use strict";
  const builder = typeof module === "object" && module.exports
    ? require("./kangaroo-cyprus-board-data.js") : root.GFIELDKangarooCyprusBoardData;
  const data = factory(builder);
  if (typeof module === "object" && module.exports) module.exports = data;
  if (root) root.GFIELDKangaroo2021Grade34 = data;
})(typeof globalThis !== "undefined" ? globalThis : this, function (builder) {
  "use strict";

  // GFIELD lessons aligned to the Mawhiba A4 paper, with one question per page.
  const pageEnds = Array.from({ length: 24 }, (_, index) => index + 1);
  const answers = "CCBBECDCAEECCEDBDEDADEDA";
  const questionFrames = [
    [40,164,677,593], [40,164,677,640], [40,164,677,529], [40,164,677,585],
    [40,164,677,600], [40,164,677,675], [40,164,677,741], [40,164,677,624],
    [40,164,677,686], [40,164,677,624], [40,164,677,678], [40,164,677,681],
    [40,164,677,688], [40,164,677,741], [40,164,677,675], [40,164,677,626],
    [40,164,677,687], [40,164,677,687], [40,164,677,575], [40,164,677,615],
    [40,164,677,725], [40,164,677,713], [40,164,677,743], [40,164,677,903]
  ];
  const { lesson, step, tr, line, rect, practice } = builder.forPaper(pageEnds, answers, questionFrames, {
    firstPage: 3, pointsPerPixel: [595.276 / 708, 841.89 / 1001]
  });

  return [
    lesson(1,"geometry","track-visible-faces-of-one-coloured-brick",tr("흰 벽돌 하나가 겉면에서 어떻게 보이는지 확인하기","Track the one white brick across the visible faces","观察唯一一块白砖露出的各个面"),tr("흰색으로 보이는 칸은 한 벽돌에서 나와야 해요. 색뿐 아니라 벽돌 사이의 경계선도 보세요.","Every white patch must come from the single white brick. Check the seams between bricks as well as the colours.","所有白色部分都来自同一块白砖。除了颜色，也要观察砖块的接缝。"),[
      step(tr("흰색으로 보이는 면은 한 벽돌에 이어져야 해요","All visible white faces must belong to one brick","所有露出的白色面必须连在同一块砖上"),
        tr("흰 벽돌 하나와 회색 벽돌 세 개가 있어요. A에서는 앞면 아래의 흰 부분과 오른쪽 뒤의 흰 부분 사이에 경계가 있어 두 벽돌이 필요해요.","There is one white brick and there are three grey bricks. A has a seam between white at the bottom front and white at the back of the right face; those need two bricks.","只有一块白砖，其余三块是灰色的。A的正面下方和右侧后方的白色部分隔着接缝，要用两块砖。"),[80,424,210,510],
        [line(124,476,180,476),line(180,472,201,453)]),
      step(tr("C는 앞면과 윗면의 흰 부분이 한 벽돌이에요","C’s white front and top belong to one brick","C的正面与顶面白色部分属于同一块砖"),
        tr("C의 앞면 왼쪽 흰 부분과 바로 위 작은 흰 부분은 같은 세로 벽돌이에요. 옆과 뒤는 회색 세 개로 채울 수 있어요.","In C, the white strip on the front and the small white patch immediately above it are one upright brick. Three grey bricks fill the side and back.","C正面左侧的白条与正上方的白色小面来自同一块竖砖。侧边和后方可用三块灰砖填满。"),[467,418,599,511],
        [[[511,504],[511,447],[532,430],[561,430],[540,447],[540,504],[511,504]]])
    ],practice(tr("흰 벽돌 한 개는 작은 정육면체 두 개를 한 면으로 붙인 모양이에요. 같은 흰 벽돌 네 개에 들어 있는 작은 정육면체는 모두 몇 개예요?","One white brick consists of two unit cubes joined face-to-face. How many unit cubes are in four such bricks?","一块白砖由两个小正方体贴面拼成。四块这种砖共有几个小正方体？"),8,tr("벽돌 네 개에 작은 정육면체가 두 개씩이므로 4×2＝8개예요.","There are two unit cubes per brick, so 4×2＝8.","每块砖有两个小正方体，4×2＝8个。"))),
    lesson(2,"geometry","follow-one-string-through-crossing-points",tr("줄의 교차점에서 갈아타지 않고 물고기 방향 세기","Follow the string through crossings and count fish directions","沿同一根线通过交点，数鱼头朝向"),tr("고리에서 출발해 눈에 보이는 줄을 따라가요. 줄이 겹치는 곳에서는 방향을 바꾸어 다른 쪽으로 이어 가지 않아요.","Start at the ring. Where two lengths overlap, keep following the same length of string.","从圆环出发沿线走。两段线交叠时保持原路线，不换到另一段。"),[
      step(tr("고리에서 한쪽 방향으로 줄을 따라가요","Trace the string away from the ring","从圆环出发向外沿线走"),
        tr("줄을 펴도 물고기의 앞뒤는 그대로예요. 고리에서 멀어지는 쪽으로 따라갈 때 진행 방향을 마주 보는 물고기를 골라요.","Straightening the string preserves each fish’s direction. As you trace away from the ring, count the fish facing towards you.","把线拉直不会改变鱼的朝向。从圆环往外走时，只数迎着你方向的鱼。"),[128,226,572,452],
        [[[149,391],[180,362],[223,337],[271,325],[323,322],[380,325],[425,333],[466,349],[484,369],[486,385],[475,397],[451,398],[412,387],[362,372],[311,356],[284,354],[254,363]]]),
      step(tr("고리 쪽을 향하는 물고기는 여섯 마리예요","Six fish face the ring","有六条鱼头朝向圆环"),
        tr("고리에서 순서대로 따라가면 첫째, 셋째, 여섯째, 일곱째, 여덟째, 열째 물고기의 머리가 고리 쪽을 향해요.","In order from the ring, fish 1, 3, 6, 7, 8 and 10 face back towards the ring.","按离圆环的顺序，第1、3、6、7、8和10条鱼的头朝向圆环。"),[126,225,575,452],
        [rect(414,319,457,359),rect(234,348,270,389),rect(371,338,401,371),rect(279,242,323,275),rect(179,264,205,308),rect(468,301,516,337)],["6"])
    ],practice(tr("고리에서 줄을 따라가며 네 물고기를 만났어요. 첫째와 넷째는 고리 쪽, 둘째와 셋째는 그 반대쪽을 향해요. 줄을 펴면 고리 쪽을 향하는 물고기는 몇 마리인가요?","Along a string from a ring, the first and fourth fish face the ring. The second and third face away. How many face the ring after straightening?","从圆环沿线有四条鱼。第一、四条朝圆环，第二、三条背对圆环。拉直后几条鱼朝圆环？"),2,tr("줄의 모양만 바뀌어서 첫째와 넷째 두 마리가 고리를 향해요.","Only the string’s shape changes. The first and fourth still face the ring, giving two.","只有线的形状改变，第一、四条仍朝环，共两条。"))),
    lesson(3,"number","match-puzzle-connectors-before-calculating",tr("퍼즐의 맞물리는 부분을 찾아 계산하기","Match the puzzle edges before calculating","先拼合边缘，再计算"),tr("한쪽 끝에는 반듯한 변이 있어야 해요. 어느 두 조각이 양 끝에 올 수 있나요?","Each end of the finished rectangle needs a straight edge. Which pieces must bookend it?","拼好的长方形两端都是直边。哪两块必须放在两端？"),[
      step(tr("왼쪽에는 1, 오른쪽에는 2가 와요","1 goes at the left end and 2 at the right end","1放左端，2放右端"),
        tr("1 조각은 왼쪽이 반듯하고 2 조각은 오른쪽이 반듯해요. 조각을 숫자가 똑바로 보이게 놓으면 이 둘은 양 끝에 와야 해요.","The 1 has a straight left edge and the 2 has a straight right edge. With the digits upright, these must go at the ends.","1的左边平直，2的右边平直。数字都正着摆时，它们必须放两端。"),[194,261,511,336],
        [line(340,273,340,327),line(327,273,327,327)]),
      step(tr("1과 더하기 기호, 3, 2가 맞물려요","The joined pieces read 13 plus 2","按接口拼成13加2"),
        tr("1의 돌기를 3의 홈에 맞추고, 다음에 더하기 조각을 잇고 끝에 2를 붙여요. 만들어진 식은 13＋2이고, 값은 15예요.","Fit the tab on 1 into the notch on 3. Join the plus piece next and finish with 2. The expression is 13＋2, which equals 15.","把1的凸口嵌进3的凹口，再接加号与2。得到13＋2，等于15。"),[195,261,511,338],
        [rect(339,271,408,328),rect(205,271,263,328),rect(421,271,502,328),rect(266,271,329,328)],["13 + 2 = 15"])
    ],practice(tr("왼쪽 끝 조각에 24가 있어요. 24의 오른쪽 동그라미에는 왼쪽이 동그라미인 ＋ 조각이 맞아요. ＋ 조각의 오른쪽은 세모이고, 끝 조각 3의 왼쪽은 세모, 8의 왼쪽은 네모예요. 맞는 끝 조각을 끼워 식의 값을 구하세요.","The left end shows 24 and has a circle connector on its right. The plus-sign piece has a circle on its left and a triangle on its right. End piece 3 has a triangle on its left, while end piece 8 has a square. Fit the correct end and evaluate the expression.","左端拼片写24，右边接口是圆形。加号拼片左边是圆形，右边是三角形。尾片3左边是三角形，尾片8左边是正方形。接上正确的尾片，再求算式的值。"),27,tr("세모끼리 맞으므로 끝에는 3이 와요. 24＋3＝27이에요.","The matching triangle takes piece 3. The expression is 24＋3＝27.","三角形接口相配，尾片是3。24＋3＝27。"))),
    lesson(4,"geometry","match-the-order-length-and-shading-of-sun-rays",tr("햇살의 순서와 길이, 색을 함께 비교하기","Match the order, length and shading of the rays","比较阳光线条的顺序、长度和颜色"),tr("햇살 네 개를 이어 보며 짙게 칠한 것과 짧은 흰 부분의 순서를 확인해요.","Follow four consecutive rays. Note the order of the dark ones and the short white ray.","观察相邻四根光线，记下深色光线与较短白色光线的顺序。"),[
      step(tr("왼쪽에서 이어지는 햇살 네 개를 찾아요","Find four consecutive rays on the left","在左边找连续四根光线"),
        tr("왼쪽 아래에서 위로 가며 짙고 긴 햇살, 연한 햇살, 짧은 흰 햇살, 짙고 긴 햇살을 차례로 봐요.","Go up the left side. In order there is a long dark ray, a light-grey ray, a short white ray, then another long dark ray.","从左下往上看，依次是较长的深色、浅灰色、较短的白色、较长的深色光线。"),[260,229,447,408],
        [line(276,363,315,342),line(275,335,311,331),line(287,309,309,319),line(276,275,316,303)]),
      step(tr("B에서 길이와 색의 순서가 같아요","B has the same lengths and shading in order","B的长度与颜色顺序相同"),
        tr("B는 양끝이 짙고 긴 햇살이고, 그 사이에 연한 햇살과 짧은 흰 햇살이 순서대로 있어요. 그림의 왼쪽 부분과 같아요.","B has long, dark rays at both ends with a light-grey and a short white ray between them. It matches the left side of the drawing.","B的两端都是较长的深色光线，中间按顺序是浅灰色与短白色光线。与大图左侧相符。"),[79,528,595,584],
        [rect(187,528,283,578)])
    ],practice(tr("해 둘레에 짙은 햇살과 연한 햇살을 번갈아 모두 열 개 그려요. 짙은 햇살은 몇 개인가요?","Draw ten rays around a sun, alternating dark and light. How many rays are dark?","在太阳四周画十根光线，深浅相间。深色的有几根？"),5,tr("짙은 것과 연한 것을 한 쌍씩 묶으면 다섯 쌍이라 짙은 것은 다섯 개예요.","Pair a dark and a light ray. Five pairs give five dark rays.","深浅各一根配成一组，共五组，也就有五根深色光线。"))),
    lesson(5,"data","compare-sums-from-target-rings",tr("과녁에서 얻은 점수의 합 비교하기","Compare the sums of the target scores","比较各个靶面的总分"),tr("과녁마다 맞힌 세 곳이 어느 점수 칸에 있는지 읽어요.","Read the three scores on each target.","读出每个靶面三次命中的分数。"),[
      step(tr("점이 있는 칸의 점수를 읽어요","Read the ring containing each hit","读出每个落点所在圈的分数"),
        tr("A에서는 가운데가 10점, 바깥쪽 두 점이 8점과 7점이에요. 합은 25점이에요.","On A the hits score 10, 8 and 7, giving 25.","A的三次命中得10、8、7分，合计25分。"),[72,346,239,469],
        [rect(173,392,182,403),rect(162,435,173,448),rect(182,447,192,459)],["10 + 8 + 7 = 25"]),
      step(tr("E의 26점이 가장 커요","E has the highest total, 26","E的26分最高"),
        tr("B와 C는 각각 24점, D는 22점이에요. E는 9, 9, 8점을 더한 26점이라 25점인 A보다도 높아요.","B and C score 24 each, and D scores 22. E scores 9, 9 and 8, for a total of 26, higher than A’s 25.","B和C各24分，D是22分。E的9、9、8分合计26分，也比A的25分高。"),[388,470,548,594],
        [rect(480,505,496,520),rect(490,546,503,559),rect(502,501,516,515)],["9 + 9 + 8 = 26"])
    ],practice(tr("세 번 던져 민아는 9, 7, 9점, 지우는 8, 10, 8점을 얻었어요. 더 높은 총점은 몇 점인가요?","Mina scores 9, 7 and 9. Jiu scores 8, 10 and 8. What is the higher total?","敏雅得9、7、9分，智友得8、10、8分。较高的总分是多少？"),26,tr("민아는 25점, 지우는 26점이므로 높은 쪽은 26점이에요.","Mina scores 25 and Jiu scores 26, so 26 is higher.","敏雅25分，智友26分，较高的是26分。"))),
    lesson(6,"number","find-the-number-one-turn-above",tr("한 바퀴 감았을 때 눈금이 얼마나 커지는지 구하기","Find how the scale changes after one turn","求绕一圈后刻度增加多少"),tr("같은 세로 위치에 있는 아래 두 숫자의 차를 먼저 구해요.","First compare the two visible numbers directly below the question mark.","先比较问号正下方两个看得见的数。"),[
      step(tr("한 바퀴 위로 가면 21이 늘어요","One turn adds 21","向上绕一圈增加21"),
        tr("물음표 아래에 27과 6이 같은 세로 위치에 있어요. 두 눈금은 테이프 한 바퀴만큼 떨어져 있어서 차가 21이에요.","27 and 6 line up under the question mark. They are one full turn apart, so the difference is 21.","27与6在问号正下方对齐。它们相隔一整圈，差为21。"),[235,256,478,505],
        [line(355,356,355,475),rect(344,407,370,433),rect(346,454,368,478)],["27 − 6 = 21"]),
      step(tr("27에서 한 바퀴 더 올라가면 48이에요","One more turn from 27 gives 48","从27再向上绕一圈是48"),
        tr("27의 바로 위도 테이프 한 바퀴만큼 앞선 눈금이에요. 따라서 21을 한 번 더해 48이 돼요.","The unknown mark is one more full turn beyond 27. Add 21 again to get 48.","问号比27又多绕一整圈，加上21得到48。"),[239,261,474,507],
        [rect(344,361,368,389),line(355,391,355,415)],["27 + 21 = 48"])
    ],practice(tr("원기둥에 감은 줄자에서 8 위에 24가 있어요. 24 바로 위의 같은 위치에는 어떤 수가 있나요?","A tape wrapped round a cylinder shows 24 above 8. What number is directly above 24?","绕圆柱的卷尺上，8的正上方是24。24的正上方是几？"),40,tr("한 바퀴마다 16만큼 차이가 있으므로 24＋16＝40이에요.","One turn adds 16, so 24＋16＝40.","每圈增加16，因此24＋16＝40。"))),
    lesson(7,"number","remove-the-extra-amount-and-share-equally",tr("더 많은 별을 먼저 빼 두 로켓의 별 수 비교하기","Remove the extra stars to make equal groups","先去掉多出的星星，再平均分"),tr("금색 로켓의 별을 6개 빼면 두 로켓의 별 수가 같아져요.","Take six stars from the gold rocket to make the two groups equal.","从金色火箭的一组拿走六颗星，两组就一样多。"),[
      step(tr("더 나온 별 6개를 빼면 14개가 남아요","Taking away the six extra stars leaves 14","减去多出的6颗后剩14颗"),
        tr("20개에서 금색 로켓이 더 만든 6개를 빼요. 남은 14개는 두 로켓에 같은 수로 나뉘어요.","Subtract the six extra gold-rocket stars from 20. The remaining 14 split evenly between the rockets.","20减去金色火箭多出的6颗。剩下14颗，两组一样多。"),[70,525,658,640],
        [line(144,582,598,582),line(105,609,386,609)],["20 − 6 = 14","14 ÷ 2 = 7"]),
      step(tr("금색 로켓은 7개보다 6개 더 많은 13개예요","The gold rocket has seven plus six, or 13","金色火箭是7加6，共13颗"),
        tr("은색 로켓의 별은 7개예요. 금색 로켓은 여기에 6개를 더해 13개예요. 합은 7＋13＝20이에요.","The silver rocket has 7 stars. The gold rocket has 6 more, or 13. The total is 7＋13＝20.","银色火箭有7颗。金色火箭多6颗，所以有13颗。两组和是20。"),[68,689,619,738],
        [rect(394,694,469,732)],["7 + 6 = 13"])
    ],practice(tr("두 상자에 공이 18개 있어요. 큰 상자에 4개 더 많다면 큰 상자에는 몇 개가 있나요?","Two boxes hold 18 balls. The larger box holds four more. How many are in the larger box?","两盒共有18个球。大盒比小盒多4个。大盒有几个？"),11,tr("더 많은 4개를 빼고 남은 14개를 절반으로 나눈 다음, 큰 쪽에 4개를 다시 더해요. 7＋4＝11개예요.","Subtract the extra 4, split 14 in half, then add 4 back to the larger group. It has 11.","减去多出的4，将14平分，再把4加给较大的一组，得到11个。"))),
    lesson(8,"number","compare-scales-to-isolate-one-ball",tr("저울에서 같은 공을 빼며 무게 찾기","Compare the scales to isolate one ball","比较秤上的球，求单个球的重量"),tr("첫째와 셋째 저울에 공통으로 있는 공을 찾아요.","Find which balls appear on both the first and third scales.","找出第一台和第三台秤上相同的球。"),[
      step(tr("회색 공 하나가 4 kg이에요","One grey ball weighs 4 kg","一个灰球重4千克"),
        tr("첫째와 셋째에는 검은 공과 회색 공이 하나씩 있어요. 셋째에 회색 공 하나가 더 있고 10−6＝4 kg만큼 더 무거워요.","Both side scales have a black ball and a grey ball. The third adds one grey ball and weighs 10−6＝4 kg more.","两边的秤都有一个黑球和一个灰球。第三台多一个灰球，也重了10−6＝4千克。"),[177,282,529,417],
        [rect(203,290,269,320),rect(482,289,510,320)],["10 − 6 = 4"]),
      step(tr("흰 공 두 개의 무게가 10 kg이에요","Two white balls weigh 10 kg","两个白球重10千克"),
        tr("가운데 저울에서 회색 공 4 kg을 빼면 흰 공 두 개가 14−4＝10 kg이에요. 흰 공 하나는 5 kg이에요.","Remove the 4 kg grey ball from the middle scale. Two white balls weigh 14−4＝10 kg, so one weighs 5 kg.","从中间秤减去4千克的灰球，两个白球重14−4＝10千克，一个白球重5千克。"),[295,284,414,418],
        [rect(313,289,367,316),rect(328,343,378,373)],["(14 − 4) ÷ 2 = 5"])
    ],practice(tr("빨간 공과 파란 공 하나씩은 9 kg이고, 빨간 공 하나와 파란 공 두 개는 13 kg이에요. 파란 공 하나는 몇 kg인가요?","One red and one blue ball weigh 9 kg. One red and two blue balls weigh 13 kg. What is the weight of one blue ball?","一个红球与一个蓝球重9千克。一个红球与两个蓝球重13千克。一个蓝球重几千克？"),4,tr("빨간 공 하나와 파란 공 하나를 빼면 파란 공 하나만 남아요. 13−9＝4 kg이에요.","Cancel one red and one blue. The extra blue ball weighs 13−9＝4 kg.","去掉一个红球与一个蓝球，余下一个蓝球，重13−9＝4千克。"))),
    lesson(9,"counting","check-whether-one-swap-joins-both-pairs",tr("카드 두 장을 한 번 바꿔 두 과일 짝 맞추기","Check whether one swap joins both fruit pairs","检查交换一次能否让两对水果都相邻"),tr("A에는 떨어진 사과 두 장과 떨어진 포도 두 장이 있어요. 두 짝을 모두 잇는 교환을 찾아요.","In A, both apples and both grapes are separated. Look for one swap that can join both pairs.","A中两张苹果与两张葡萄都分开了。找一次交换能否让两对都相邻。"),[
      step(tr("A에서는 사과와 포도를 서로 바꾸어야 해요","A requires swapping an apple with a grape","A必须交换一张苹果与一张葡萄"),
        tr("체리를 바꾸면 사과와 포도 중 한 종류는 움직이지 않아서 여전히 떨어져 있어요. 두 종류를 모두 옮기려면 사과와 포도를 바꾸어야 해요.","Swapping the cherry leaves one separated pair untouched. Only an apple–grape swap can change both pairs.","交换樱桃只会改变其中一对，另一对仍分开。必须用苹果交换葡萄才会同时改变两对。"),[75,533,271,611],
        [rect(119,542,149,603),rect(208,542,239,603),rect(177,542,208,603),rect(238,542,269,603)],["A C G A G"]),
      step(tr("어느 사과와 포도를 바꿔도 적어도 한 짝이 떨어져요","Every apple–grape swap leaves a separated pair","怎样换苹果与葡萄，总有一对是分开的"),
        tr("앞의 사과를 바꾸면 포도가 떨어져 있어요. 뒤의 사과를 바꾸면 사과가 떨어져 있어요. 다른 보기에는 한 번으로 모두 모으는 방법이 있어요.","Swapping the first apple leaves the grapes apart. Swapping the second leaves the apples apart. Every other set has a working swap.","换第一张苹果，葡萄仍分开；换第二张苹果，苹果仍分开。其余选项都能一次交换完成。"),[74,534,669,685],
        [rect(79,540,270,604)],["B: 2 ↔ 5, C: 1 ↔ 5","D: 3 ↔ 5, E: 2 ↔ 5"])
    ],practice(tr("카드가 사과, 체리, 사과, 체리 순서로 있어요. 가운데 두 장을 바꾸면 같은 종류끼리 붙은 과일은 몇 종류인가요?","Cards show apple, cherry, apple, cherry. Swap the middle two. How many types now have their two cards side by side?","卡片依次是苹果、樱桃、苹果、樱桃。交换中间两张后，有几种水果的两张卡相邻？"),2,tr("사과, 사과, 체리, 체리 순서가 돼서 두 종류가 모두 붙어요.","The new order is apple, apple, cherry, cherry. Both types are grouped.","变成苹果、苹果、樱桃、樱桃，两种都相邻。"))),
    lesson(10,"counting","make-mandatory-choices-in-a-selection-grid",tr("하나뿐인 선택부터 정해 서로 다른 모양 고르기","Start with the forced shapes to make all five different","先选唯一能选的图形，再选出五种不同图形"),tr("들어 있는 모양이 한 가지뿐인 상자를 찾아요.","Find the box with only one shape.","先找只有一种图形的盒子。"),[
      step(tr("3번은 원, 1번은 별, 5번은 오각형이에요","Box 3 gives a circle, box 1 a star and box 5 a pentagon","3号选圆，1号选星形，5号选五边形"),
        tr("3번에는 원만 있어요. 1번에서는 원을 쓸 수 없어 별을 고르고, 5번에서는 별을 쓸 수 없어 오각형을 골라요.","Box 3 has only a circle. So box 1 must give a star, and box 5 must give a pentagon.","3号只有圆。1号不能再选圆，只能选星形；5号不能再选星形，只能选五边形。"),[126,265,582,446],
        [rect(336,377,371,415),rect(138,378,179,412),rect(498,377,534,412)]),
      step(tr("4번에서 남은 모양은 마름모예요","The remaining shape in box 4 is the rhombus","4号盒只剩菱形可选"),
        tr("4번 상자의 별, 오각형, 원은 이미 나왔어요. 마름모를 4번에서, 삼각형을 2번에서 고르면 다섯 모양이 모두 달라요.","A star, a pentagon and a circle have already been chosen. Take the rhombus from box 4 and the triangle from box 2 to complete all five.","星形、五边形和圆已经选过。4号选菱形，2号选三角形，就得到五种不同图形。"),[218,266,492,448],
        [rect(444,376,481,415),rect(229,374,264,412)])
    ],practice(tr("1번 상자에는 원과 별, 2번에는 원만 있어요. 각 상자에서 다른 모양 한 개씩을 고를 때 1번에서 고르는 별은 몇 개인가요?","Box 1 contains circles and stars; box 2 contains only circles. Pick one different shape from each. How many stars come from box 1?","1号盒有圆和星形，2号盒只有圆。每盒选一个，图形不能相同。1号盒会选几个星形？"),1,tr("2번은 원만 되고 1번은 원을 또 고를 수 없어 별 한 개예요.","Box 2 must give a circle, forcing one star from box 1.","2号只能选圆，1号必须选一个星形。"))),
    lesson(11,"geometry","subtract-known-cube-colours-from-the-whole",tr("흰색과 검은색 쌓기나무를 빼 회색 수 구하기","Subtract the known colours to count grey cubes","从总数中减去白色与黑色，求灰色方块数"),tr("오른쪽의 두 그림에서 흰색과 검은색 쌓기나무를 각각 세어 봐요.","Count the white and black pieces separately in the two diagrams on the right.","分别数右边两幅图的白色与黑色小方块。"),[
      step(tr("흰색은 4개이고 검은색은 7개예요","Four cubes are white and seven are black","白色有4个，黑色有7个"),
        tr("흰색 모양은 위의 2개, 아래의 2개예요. 검은색은 뒤에 3개, 양옆에 2개씩 있어 7개예요.","The white shape has two above and two below. The black shape has a back row of three, with two more at each side.","白色上层两个、下层两个。黑色后面三个，两侧各两个，共七个。"),[370,282,614,394],
        [rect(376,296,457,393),rect(474,286,610,358)],["2 + 2 = 4","3 + 2 + 2 = 7"]),
      step(tr("회색 7개인 보기 E를 찾아요","E shows the seven grey cubes","E显示七个灰块"),
        tr("전체가 18개라 회색은 18−4−7＝7개예요. E는 긴 줄 두 개에 3개씩, 앞에 한 개가 더 있어 7개예요.","There are 18 in all, leaving 18−4−7＝7 grey cubes. E has two rows of three plus one in front.","总数18，所以灰色有18−4−7＝7个。E是两行各三个，再加前面一个。"),[279,615,421,685],
        [rect(320,623,419,676)],["18 − 4 − 7 = 7"])
    ],practice(tr("쌓기나무 20개 중 8개가 검은색이고 6개가 흰색이에요. 나머지가 회색이면 회색은 몇 개인가요?","Of 20 cubes, eight are black and six are white. How many are grey?","20个小方块中，8个黑色，6个白色。其余灰色，有几个？"),6,tr("20−8−6＝6개예요.","20−8−6＝6.","20−8−6＝6个。"))),
    lesson(12,"number","track-the-size-and-direction-of-each-collision",tr("공이 부딪칠 때 수와 움직이는 방향 기록하기","Track value and direction after each collision","逐次记录碰撞后的数值和方向"),tr("가장 앞에서 마주 오는 공부터 봐요. 두 수를 더한 다음, 어느 방향이 남는지 확인해요.","Start where the balls first meet. Add the two values and keep the direction of the larger one.","从最先相向碰撞的球开始。两个数相加，方向保留较大球的方向。"),[
      step(tr("9가 3과 7을 차례로 만나 19가 돼요","9 gains 3 and 7, becoming 19","9先后合入3和7，变成19"),
        tr("오른쪽으로 가는 9가 3을 만나 12가 돼요. 이어 7을 만나 19가 되고 여전히 오른쪽으로 가요.","The rightward 9 meets 3 and becomes 12. It then meets 7 and becomes 19, still moving right.","向右的9遇3变12，再遇7变19，仍向右。"),[69,333,375,415],
        [rect(137,347,192,404),rect(195,353,235,395),rect(239,348,293,402)],["9 + 3 = 12","12 + 7 = 19"]),
      step(tr("20이 19와 10을 합쳐 왼쪽으로 가는 49가 돼요","20 gains 19 and 10, leaving 49 moving left","20合入19与10，最后49向左"),
        tr("20이 19보다 커서 둘을 더한 39는 왼쪽으로 가요. 마지막에 10과 만나 49가 되고 방향은 왼쪽이에요.","20 is larger than 19, so 39 moves left. After meeting 10 it becomes a leftward 49.","20大于19，所以39向左。最后遇10，变成向左的49。"),[70,615,642,693],
        [rect(303,621,407,686)],["20 + 19 = 39","39 + 10 = 49", "← 49"])
    ],practice(tr("오른쪽으로 가는 8이 왼쪽으로 가는 3을 만난 뒤, 왼쪽으로 가는 15와 마주쳐요. 같은 규칙으로 최종 공에 적힌 수는 얼마인가요?","A rightward 8 meets a leftward 3, then meets a leftward 15. Using the same rule, what number is on the final ball?","向右的8先遇到向左的3，再遇到向左的15。按同一规则，最后的球上是几？"),26,tr("먼저 오른쪽으로 가는 11이 돼요. 15가 11보다 커서 마지막 수는 15＋11＝26이에요.","First 11 moves right. Then 15 is larger than 11, making 15＋11＝26.","先得到向右的11。15大于11，最后是15＋11＝26。"))),
    lesson(13,"number","use-a-change-in-total-to-find-the-unit-price",tr("판매 금액의 차이로 처음 금액 구하기","Find the starting amount from two sales totals","根据两次销售金额求起初的钱数"),tr("6개를 팔았을 때에서 16개를 팔았을 때까지 몇 개를 더 팔았나요?","How many more ice creams were sold between the two totals?","从卖出6个到卖出16个，又卖出了几个？"),[
      step(tr("10개를 더 팔아 50리얄이 늘어요","Ten more sales add 50 riyals","多卖10个，增加50里亚尔"),
        tr("16개에서 6개를 빼면 10개예요. 그동안 돈이 70리얄에서 120리얄로 50리얄 늘었으므로, 하나의 가격은 5리얄이에요.","The number sold rises from 6 to 16, while the amount rises from 70 to 120 riyals. The extra ten cost 50 riyals, or 5 each.","卖出的数量从6个增至16个，钱数从70增至120里亚尔。多卖10个，增加50里亚尔，所以每个5里亚尔。"),[86,522,647,620],
        [line(96,567,634,567),line(96,594,613,594)],["16 − 6 = 10","(120 − 70) ÷ 10 = 5"]),
      step(tr("70리얄에서 처음 판매한 금액을 빼요","Subtract the money from the first six sales","从70里亚尔减去最先卖出的收入"),
        tr("처음 팔린 6개의 값은 6×5＝30리얄이에요. 70리얄에서 30리얄을 빼면 서랍에 처음 있던 40리얄이 나와요.","The first six sales brought in 6×5＝30 riyals. Subtract this from 70 to find the 40 riyals in the drawer at the start.","最先卖出的6个收入6×5＝30里亚尔。从70里亚尔减去30，得到抽屉里原有的40里亚尔。"),[73,649,569,685],
        [rect(293,650,365,678)],["70 − 6 × 5 = 40"])
    ],practice(tr("공책을 3권 팔았을 때 금고에 34달러, 같은 가격의 공책을 모두 8권 팔았을 때 54달러가 있어요. 처음 금고에는 몇 달러가 있었나요?","A till holds $34 after 3 notebooks are sold and $54 after 8 identical notebooks have been sold. How many dollars were in the till at first?","卖出3本笔记本后，收银箱里有34元；共卖出8本同价的笔记本后有54元。收银箱里原有多少元？"),22,tr("추가로 판 5권의 값이 20달러라 한 권은 4달러예요. 34−3×4＝22달러예요.","Five more notebooks brought in $20, so each costs $4. The till started with 34−3×4＝22 dollars.","多卖5本收入20元，每本4元。原有34−3×4＝22元。"))),
    lesson(14,"number","combine-eaten-and-remaining-parts",tr("먹은 양과 남은 양을 한 가지 분량으로 묶기","Pair the eaten and uneaten amounts","把吃掉的和剩下的数量配成一整份"),tr("첫째 가지에서 먹은 잎과 둘째 가지에서 먹은 잎을 더해 봐요.","Add the amounts eaten from the first two branches.","把第一、第二根树枝上吃掉的叶子数相加。"),[
      step(tr("두 가지에서 먹은 잎을 합하면 20장이에요","The first two branches contribute 20 eaten leaves","前两根树枝共被吃掉20片"),
        tr("둘째 가지에서 먹은 잎의 수는 첫째 가지에 남은 잎의 수와 같아요. 첫째에서 먹은 잎과 남은 잎의 합은 원래 잎의 수인 20장이에요.","The koala eats from branch two exactly as many leaves as remain on branch one. Eaten and remaining leaves on branch one add to its original 20.","第二根树枝上被吃掉的叶子数，等于第一根树枝上剩下的叶子数。第一根上吃掉的和剩下的合起来是原有的20片。"),[78,539,651,677],
        [line(103,598,624,598),line(100,625,637,625)],["20"]),
      step(tr("60장에서 먹은 22장을 빼요","Subtract the 22 eaten leaves from 60","从60片中减去吃掉的22片"),
        tr("세 가지의 잎은 처음에 60장이에요. 앞의 두 가지에서 20장, 셋째에서 2장을 먹어 38장이 남아요.","The three branches start with a total of 60 leaves. The koala eats 20 from the first two and 2 from the third, leaving 38.","三根树枝原有60片叶子。前两根吃掉20片，第三根吃掉2片，还剩38片。"),[78,690,597,739],
        [rect(495,696,577,728)],["3 × 20 − (20 + 2) = 38"])
    ],practice(tr("접시 세 개에 과자가 12개씩 있어요. 첫째 접시에서 몇 개를 먹고, 둘째에서는 첫째에 남은 수만큼 먹었어요. 셋째에서 5개를 더 먹으면 모두 몇 개 남나요?","Three plates each have 12 biscuits. After eating some from the first plate, you eat from the second as many as are left on the first. Then you eat 5 from the third. How many remain?","三个盘子各有12块饼干。先吃掉第一盘的一些，再从第二盘吃掉与第一盘剩余数相同的饼干，最后从第三盘吃掉5块。一共剩多少块？"),19,tr("첫째와 둘째에서 먹은 수의 합은 12개예요. 전체에서 12개와 5개를 빼면 36−12−5＝19개예요.","The first two plates account for 12 eaten. Subtract 12 and 5 from the total of 36 to leave 19.","前两盘共吃掉12块。从36块减去12块和5块，还剩19块。"))),
    lesson(15,"geometry","use-equal-heights-to-compare-the-ladders",tr("사다리의 윗끝과 아랫끝 높이 비교하기","Compare ladders with tops at the same height","利用梯子顶端等高比较长度"),tr("32와 48이 적힌 두 사다리의 윗끝은 높이가 같아요.","The ladders marked 32 and 48 finish at the same height.","标着32和48的两把梯子的顶端等高。"),[
      step(tr("두 바닥의 높이 차는 16이에요","The two starting levels differ by 16","两个底面的高度相差16"),
        tr("긴 두 사다리의 윗끝 높이는 같아요. 길이의 차 48−32＝16이 두 사다리가 딛고 있는 바닥의 높이 차예요.","The two long ladders reach the same level. Their length difference, 48−32＝16, is the difference between the two levels they start from.","两把长梯的顶端等高。梯长之差48−32＝16，就是它们底端所在的两个平面的高度差。"),[248,245,437,516],
        [line(283,275,402,275),line(267,448,287,448),line(382,484,409,484)],["48 − 32 = 16"]),
      step(tr("36에서 바닥의 높이 차 16을 빼요","Subtract the 16-unit rise from 36","从36减去底面高度差16"),
        tr("짧은 두 사다리도 윗끝 높이가 같아요. 물음표 사다리는 36짜리보다 높은 바닥에서 시작하므로 16만큼 짧은 20이에요.","The shorter pair also reaches the same level. The unknown ladder starts 16 units higher than the 36-unit ladder, so it measures 20.","较短的两把梯子也顶端等高。问号梯的底端比长36的梯高16，所以长20。"),[243,301,436,519],
        [line(276,334,365,334),rect(296,341,326,449),rect(343,333,364,485)],["36 − 16 = 20"])
    ],practice(tr("두 바닥의 높이 차는 9 m예요. 낮은 바닥에 놓인 24 m 사다리와 높은 바닥에 놓인 사다리의 윗끝 높이가 같다면 짧은 사다리는 몇 m인가요?","Two platforms differ in height by 9 m. A 24 m ladder on the lower platform and a ladder on the higher platform reach the same height. How long is the shorter ladder in metres?","两个平台高低相差9米。低平台上的24米梯子和高平台上的梯子顶端等高。较短的梯子长多少米？"),15,tr("높은 바닥에서 9 m 덜 올라가므로 24−9＝15 m예요.","Starting 9 m higher means the shorter ladder is 24−9＝15 m.","从高9米的平台出发，少爬9米即可，所以梯长24−9＝15米。"))),
    lesson(16,"counting","reduce-repeated-cup-flips-to-one-cycle",tr("컵을 옮기고 뒤집는 동작의 주기 찾기","Find the cycle when moving and flipping cups","找出移动并翻转杯子的周期"),tr("세 컵에 1, 2, 3을 붙여요. 세 번 옮기면 순서와 방향이 각각 어떻게 되나요?","Label the cups 1, 2 and 3. After three moves, what happens to the order and orientation?","给杯子标上1、2、3。移动三次后，顺序和朝向各有什么变化？"),[
      step(tr("여섯 번 옮기면 처음으로 돌아와요","Six moves restore the starting state","移六次后回到起始状态"),
        tr("세 번 옮기면 컵의 순서는 처음과 같고 세 컵이 모두 뒤집혀요. 세 번 더 옮기면 컵마다 한 번 더 뒤집혀 처음 상태가 돼요.","After three moves the order is restored and all three cups are upside down. Three more moves flip each cup again and restore the starting state.","移三次后顺序恢复，三个杯子都倒放。再移三次，每个杯子再次翻转，回到起始状态。"),[220,261,480,369],
        [line(261,272,424,272)],["3 + 3 = 6"]),
      step(tr("열 번의 결과는 네 번 옮긴 결과와 같아요","Ten moves give the same result as four","移十次与移四次的结果相同"),
        tr("6번을 한 주기로 빼요. 3번을 옮겨 세 컵이 모두 뒤집힌 뒤, 왼쪽 컵 하나를 바로 세워 오른쪽 끝에 놓으면 뒤집힌 컵 두 개와 바로 선 컵 하나가 돼요.","After removing one full cycle, four moves remain. After the first three, all cups are upside down. The fourth turns the left cup upright and places it at the right end.","去掉一个周期，还剩四次。前三次让三个杯子都倒放，第四次把最左的杯子翻正放到最右，所以左边两个倒放、右边一个正放。"),[280,487,475,534],
        [rect(286,489,472,532)],["10 − 6 = 4"])
    ],practice(tr("컵 네 개가 모두 바로 서 있어요. 맨 왼쪽 컵을 뒤집어 맨 오른쪽에 놓는 동작을 13번 하면 뒤집힌 컵은 몇 개인가요?","Four cups are upright. Each move flips the leftmost cup and puts it on the right. How many cups are upside down after 13 moves?","四个杯子都正放。每次把最左边的杯子翻转后放到最右边。移13次后有几个杯子倒放？"),3,tr("8번이 한 주기라 5번만 따져요. 네 번 뒤집어 모두 거꾸로 선 뒤 한 컵만 바로 세우면 3개가 뒤집혀 있어요.","Eight moves make one cycle. Four of the remaining five turn all cups upside down, and the fifth turns one back upright. Three are upside down.","八次是一个周期，只需看剩下五次。前四次让四个杯子全倒放，第五次翻正一个，所以还有三个倒放。"))),
    lesson(17,"counting","place-three-adjacent-stickers",tr("서로 이웃한 세 스티커의 자리 찾기","Place three stickers in consecutive squares","安排相邻的三张贴纸"),tr("꽃의 양옆에 원과 삼각형이 붙어요. 세 스티커가 차지할 수 있는 연속된 세 칸을 찾아요.","The circle and triangle sit on opposite sides of the flower. Find possible runs of three squares.","圆形和三角形分居花朵两旁。找出这三张贴纸可占的连续三格。"),[
      step(tr("꽃은 세 칸의 가운데에 있어요","The flower occupies the middle of the three","花朵占这三格中间的一格"),
        tr("1번은 사과 자리예요. 원·꽃·삼각형은 2–4번이나 3–5번에 이어져야 해요. 원과 삼각형의 순서는 바뀔 수 있어요.","Square 1 holds the apple. The circle, flower and triangle must take squares 2–4 or 3–5. The circle and triangle can switch sides.","第1格是苹果。圆形、花朵、三角形只能连续占第2至4格或第3至5格。圆形和三角形可交换位置。"),[496,411,672,467],
        [rect(506,425,535,459),line(550,416,643,416),line(586,462,668,462)],["2, 3, 4","3, 4, 5"]),
      step(tr("3–5번에 놓으면 꽃은 4번이에요","Squares 3–5 put the flower in square 4","占第3至5格时，花朵就在第4格"),
        tr("2–4번을 쓰면 별을 5번에 붙여야 해서 조건에 어긋나요. 따라서 3–5번을 쓰고 꽃은 가운데인 4번이에요.","Using 2–4 would leave square 5 for the star, which is forbidden. The group takes 3–5, with the flower in the middle at 4.","如果占第2至4格，星星只能在第5格，不合条件。只剩第3至5格，花朵就在中间的第4格。"),[76,493,479,675],
        [line(110,510,300,510),rect(399,647,456,673)],["4"])
    ],practice(tr("1번부터 5번까지 한 칸에 스티커를 하나씩 붙여요. 사과는 5번에 붙여요. 별은 1번에 붙일 수 없어요. 꽃이 원과 삼각형 모두에 이웃하면 꽃은 몇 번인가요?","Put one sticker in each of five squares. The apple is in square 5 and the star cannot occupy square 1. The flower is next to both the circle and the triangle. Which square holds the flower?","五个格子各贴一张贴纸。苹果在第5格，星星不得在第1格。花朵与圆形、三角形都相邻。花朵在哪一格？"),2,tr("세 스티커가 2–4번을 차지하면 별이 1번에 가야 해요. 1–3번만 가능하므로 꽃은 가운데인 2번이에요.","The run 2–4 would force the star into square 1. The run must be 1–3, with the flower in square 2.","若三张贴纸占第2至4格，星星就得在第1格。所以它们占第1至3格，花朵在第2格。"))),
    lesson(18,"number","balance-two-sums-by-turning-one-card",tr("카드 한 장을 뒤집어 두 줄의 합 맞추기","Turn one card to equalise both row sums","翻转一张卡片，使两行的和相等"),tr("위아래의 합을 각각 구해요. 카드 한 장을 뒤집으면 두 줄이 동시에 달라져요.","Find the two row sums. Turning one card changes both rows at once.","分别求上下两行的和。翻一张卡片，上下两行会同时改变。"),[
      step(tr("위는 31, 아래는 35예요","The top sums to 31 and the bottom to 35","上排之和是31，下排之和是35"),
        tr("두 줄의 합은 66이에요. 카드를 뒤집어도 전체 합은 같으므로 두 줄을 맞추면 각각 33이 돼야 해요.","The rows add to 66 in total. Turning a card keeps this total fixed, so equal rows must each sum to 33.","两排总和为66。翻转卡片不会改变总和，两排相等时各为33。"),[164,309,548,419],
        [line(182,348,527,348),line(182,394,527,394)],["31 + 35 = 66","66 ÷ 2 = 33"]),
      step(tr("G를 뒤집으면 위에 2가 더해져요","Turning G adds 2 to the top row","翻转G，上排的和增加2"),
        tr("위의 합이 2 커지려면 아래 숫자가 위 숫자보다 2 큰 카드를 뒤집어야 해요. G의 위 2와 아래 4를 바꾸면 위아래가 모두 33이에요.","The top needs to gain 2. On G the bottom number 4 is two more than the top number 2. Flip G and both sums become 33.","上排需增加2，所以找下方比上方大2的卡片。G下方是4、上方是2。翻转G后两排的和都是33。"),[466,306,548,424],
        [rect(486,320,535,412)],["31 − 2 + 4 = 33","35 − 4 + 2 = 33"])
    ],practice(tr("1·2·3번 카드의 위쪽 수는 5, 8, 4, 아래쪽 수는 7, 3, 11이에요. 위아래의 합을 같게 하려면 몇 번 카드를 거꾸로 뒤집어야 하나요?","Cards 1, 2 and 3 show 5, 8, 4 on top and 7, 3, 11 below. Which card should be turned upside down to make the row sums equal?","1、2、3号卡片上方分别是5、8、4，下方是7、3、11。翻转几号卡片可使两排的和相等？"),1,tr("위는 17, 아래는 21이라 각각 19로 맞춰야 해요. 1번의 5와 7을 바꾸면 위에 2가 더해지고 아래에서 2가 줄어요.","The sums are 17 and 21, so aim for 19 each. Turning card 1 swaps 5 and 7, adding 2 above and removing 2 below.","上下之和为17和21，需要各变为19。翻转1号交换5和7，上排加2，下排减2。"))),
    lesson(19,"number","subtract-disjoint-pair-sums-from-the-total",tr("겹치지 않는 두 칸씩 묶어 색칠한 칸 구하기","Find the shaded number using disjoint pairs","用互不重叠的数对求阴影格的数"),tr("색칠한 칸을 빼고 나머지 여덟 칸을 겹치지 않게 두 칸씩 묶어요.","Leave out the shaded square and group the other eight squares into disjoint pairs.","空出阴影格，把其余八格分成互不重叠的四对。"),[
      step(tr("색칠한 칸을 뺀 합은 38이에요","The unshaded squares total 38","非阴影格的和是38"),
        tr("왼쪽부터 1·2번, 3·4번, 6·7번, 8·9번 칸을 묶어요. 그림에 표시된 네 쌍의 합 15, 3, 11, 9를 더해요.","Reading from the left, pair squares 1–2, 3–4, 6–7 and 8–9. Add their marked totals: 15, 3, 11 and 9.","从左起，把第1、2格，第3、4格，第6、7格和第8、9格各配成一对。将图上标出的15、3、11、9相加。"),[191,265,512,391],
        [line(210,352,271,352),line(275,352,335,352),line(373,300,429,300),line(433,300,493,300)],["15 + 3 + 11 + 9 = 38"]),
      step(tr("전체 합 45에서 38을 빼요","Subtract 38 from the full total of 45","从总和45减去38"),
        tr("1부터 9까지의 합은 45예요. 45에서 여덟 칸의 합 38을 빼면 색칠한 칸의 수 7이 나와요.","The numbers 1 through 9 sum to 45. Subtract the 38 in the other eight squares to reveal 7.","1到9的和是45。减去另外八格的和38，阴影格就是7。"),[190,263,516,390],
        [rect(334,309,371,351)],["45 − 38 = 7"])
    ],practice(tr("1부터 7까지를 한 줄의 일곱 칸에 한 번씩 써요. 가운데 칸을 빼고 겹치지 않게 묶은 세 쌍의 합이 9, 8, 5예요. 가운데 수는 무엇인가요?","Use 1 through 7 once in seven squares. Excluding the middle square, three disjoint pairs have sums of 9, 8 and 5. What is in the middle?","把1至7各写一次，填入一行七格。除中间一格外，其余各格分成三对，和分别是9、8、5。中间是几？"),6,tr("전체 합은 28이고 세 쌍은 22예요. 가운데는 28−22＝6이에요.","The full total is 28 and the pairs total 22. The middle is 28−22＝6.","总和是28，三对之和是22。中间是28−22＝6。"))),
    lesson(20,"counting","split-a-score-into-cases-with-and-without-the-largest",tr("가장 높은 점수를 포함하는지 나누어 보기","Split the score into cases with and without the largest value","按是否包含最高分分情况"),tr("18점 풍선을 맞혔다면 나머지 풍선으로 몇 점을 더 내야 하나요?","If the 18-point balloon was hit, what must the other hits add to?","如果射中了18分的气球，其余气球共需多少分？"),[
      step(tr("18점이 있으면 나머지는 3점과 9점이에요","With 18, the remaining hits must be 3 and 9","若有18分，剩下的是3分和9分"),
        tr("30에서 18을 빼면 12예요. 12를 만들 수 있는 풍선은 3점과 9점이에요. 13점과 14점은 각각 12점보다 커요.","After subtracting 18 from 30, the remaining 12 must be 3 plus 9. The 13- and 14-point balloons already exceed 12 by themselves.","30减18还剩12分，只能用3分和9分凑成。13分和14分都超过12分。"),[204,244,499,467],
        [rect(249,253,319,338),rect(345,253,417,337),rect(411,327,491,419)],["30 − 18 = 12","3 + 9 = 12"]),
      step(tr("18점이 없어도 3점이 필요해요","Without 18, the 3-point balloon is still needed","没有18分，仍然需要3分"),
        tr("18을 빼고 13과 14 중 하나라도 빠지면 최대 3＋9＋14＝26점이에요. 13과 14를 둘 다 맞혔다면 30까지 3점이 더 필요해요.","Without 18, missing either 13 or 14 gives at most 3＋9＋14＝26. Hitting both gives 27, leaving 3 to reach 30.","没有18分时，13分与14分少一个，最多只有3＋9＋14＝26分。两者都命中就有27分，还差3分。"),[202,244,431,455],
        [rect(248,253,320,338),rect(213,326,291,416),rect(311,327,391,418)],["30 − (13 + 14) = 3"])
    ],practice(tr("풍선에 4, 7, 12, 14, 19점이 쓰여 있어요. 서로 다른 풍선을 맞혀 30점을 냈다면 반드시 맞힌 풍선은 몇 점짜리인가요?","Balloons are worth 4, 7, 12, 14 and 19 points. If distinct hits total 30, what is the value of the balloon that must have been hit?","五个气球分别值4、7、12、14、19分。射中不同气球共得30分，必定射中了几分的气球？"),4,tr("19를 썼다면 남은 11은 4＋7이에요. 19를 안 썼다면 12와 14가 모두 있어야 30이 가능하고, 나머지는 4점이에요.","With 19, the remaining 11 is 4＋7. Without 19, both 12 and 14 are necessary to reach 30, and the remaining score is 4.","若有19分，剩下的11分是4＋7。若没有19分，要达到30分就必须有12分与14分，还差4分。"))),
    lesson(21,"number","test-common-multiples-against-one-more-condition",tr("공배수 중에서 마지막 조건에 맞는 수 찾기","Test common multiples against the final condition","在公倍数中找出满足最后条件的数"),tr("2명, 3명, 4명에게 똑같이 나눌 수 있는 50보다 작은 수를 찾아요.","List the positive numbers below 50 that divide exactly by 2, 3 and 4.","列出小于50且能被2、3、4整除的正整数。"),[
      step(tr("50보다 작은 후보는 네 개예요","Four candidates are below 50","小于50的候选数有四个"),
        tr("4의 배수는 2의 배수예요. 3과 4의 최소공배수는 12이므로 후보는 12, 24, 36, 48이에요.","Every multiple of 4 is already even. The least common multiple of 3 and 4 is 12, so list 12, 24, 36 and 48.","4的倍数一定是2的倍数。3与4的最小公倍数为12，候选数是12、24、36、48。"),[68,530,647,647],
        [line(106,568,631,568),line(107,596,628,596)],["12, 24, 36, 48"]),
      step(tr("6을 더하면 42만 7로 나누어떨어져요","After adding 6, only 42 is a multiple of 7","各加6后，只有42是7的倍数"),
        tr("후보에 6을 더하면 18, 30, 42, 54예요. 이 중 42만 7의 배수이므로 처음 과자는 36개예요.","Adding 6 gives 18, 30, 42 and 54. Only 42 is a multiple of 7, so the box originally held 36.","各加6得到18、30、42、54。只有42是7的倍数，所以盒子原有36块。"),[68,676,566,719],
        [rect(409,679,471,715)],["36 + 6 = 42","42 ÷ 7 = 6"])
    ],practice(tr("연필은 70자루보다 적고 3명 또는 4명에게 남김없이 똑같이 나눌 수 있어요. 2자루를 더하면 5명에게 남김없이 나눌 수 있어요. 처음 연필은 몇 자루였나요?","There are fewer than 70 pencils. They can be shared equally among either 3 or 4 children. Two more would make them divisible among 5 children. How many pencils were there?","铅笔少于70支，可以平均分给3人或4人。多2支就可以平均分给5人。原有多少支？"),48,tr("12, 24, 36, 48, 60 중 2를 더해 5의 배수가 되는 수는 48뿐이에요.","Of 12, 24, 36, 48 and 60, only 48 gives a multiple of 5 after adding 2.","12、24、36、48、60中，只有48加2后是5的倍数。"))),
    lesson(22,"number","split-a-total-into-one-part-and-three-parts",tr("세 배의 관계로 사과 상자 찾기","Use the three-to-one weight relationship","利用三倍关系找苹果箱"),tr("사과 무게를 한 몫으로 두면 바나나 무게는 같은 크기의 세 몫이에요.","If apples make one share, bananas make three shares of that same size.","把苹果的重量看成一份，香蕉就是同样大小的三份。"),[
      step(tr("36 kg을 네 몫으로 나누면 사과는 9 kg이에요","Apples take one of four shares: 9 kg","36千克分成四份，苹果是其中的9千克"),
        tr("다섯 상자의 무게를 더하면 36 kg이에요. 사과 한 몫과 바나나 세 몫이므로 사과는 36÷4＝9 kg이에요.","The five boxes weigh 36 kg in total. One share of apples and three of bananas make four equal shares, so the apples weigh 36÷4＝9 kg.","五个箱子共重36千克。苹果一份加香蕉三份，共四等份，所以苹果重36÷4＝9千克。"),[120,267,617,352],
        [line(139,319,604,319)],["7 + 5 + 6 + 2 + 16 = 36","36 ÷ 4 = 9"]),
      step(tr("7 kg과 2 kg인 1번, 4번 상자를 골라요","Choose boxes 1 and 4, weighing 7 kg and 2 kg","选重7千克与2千克的1号和4号箱"),
        tr("16 kg은 이미 9 kg보다 커요. 나머지 무게 중 합이 9가 되는 조합은 7＋2뿐이에요. 5에는 4, 6에는 3이 필요한데 그런 상자는 없어요.","The 16 kg box is too heavy. Of the remaining boxes, only 7＋2 makes 9. A 5 kg or 6 kg box would need a 4 kg or 3 kg partner, neither of which exists.","16千克已经超过9千克。余下的箱子中，只有7＋2等于9。若选5或6千克，还需要4或3千克的箱子，图中都没有。"),[124,269,615,357],
        [rect(129,278,218,349),rect(424,278,513,349)],["7 + 2 = 9"])
    ],practice(tr("사과 또는 배가 든 상자의 무게가 2, 4, 7, 11 kg이에요. 배의 무게가 사과의 세 배이면 사과가 든 상자는 몇 개인가요?","Boxes of either apples or pears weigh 2, 4, 7 and 11 kg. The pears weigh three times as much as the apples. How many boxes contain apples?","各箱只装苹果或梨，重量分别是2、4、7、11千克。梨的总重量是苹果的三倍。有几个箱子装苹果？"),2,tr("전체 24 kg의 네 몫 중 사과는 6 kg이에요. 2 kg과 4 kg, 두 상자예요.","One of four shares of 24 kg is 6 kg. It comes from two boxes, weighing 2 kg and 4 kg.","24千克的四分之一是6千克，由2千克和4千克两箱组成。"))),
    lesson(23,"number","order-the-square-values-by-arrow-direction",tr("화살표를 따라 빈칸의 수 정하기","Use the arrows to place the numbers","沿箭头方向确定方格中的数"),tr("1부터 9까지 한 번씩 쓰고, 화살표는 작은 수에서 큰 수를 가리켜요. 5와 7은 그림에 적힌 자리예요.","Use 1 through 9 once, with each arrow pointing from a smaller number to a larger one. Keep 5 and 7 as shown.","1至9各用一次，箭头从较小的数指向较大的数。5和7放在图示位置。"),[
      step(tr("7 위의 두 칸에 8과 9를 넣어요","Place 8 and 9 along the path from 7","沿7出发的箭头依次填8和9"),
        tr("7에서 화살표를 따라 위로 간 뒤 오른쪽으로 가요. 수가 두 번 커져야 하므로 왼쪽 위는 8, 위 가운데는 9예요.","From 7 follow the arrow up, then right. The value must rise twice, so the top-left and top-middle squares are 8 and 9.","从7沿箭头向上，再向右。数连续增大两次，所以左上格是8，上排中间是9。"),[233,266,392,426],
        [[[263,372],[263,330]],[[288,304],[329,304]]],["7 < 8 < 9"],[[263,305,"8"],[355,305,"9"]]),
      step(tr("5보다 작은 네 칸을 채우면 6이 남아요","Four squares below 5 leave 6 for the question mark","小于5的四格填好后，问号处只剩6"),
        tr("아래 가운데 칸에서 화살표가 5를 가리켜요. 아래 오른쪽과 가운데 칸도 이 칸보다 작고, 가운데 오른쪽도 그보다 작아요. 이 네 칸에 1–4가 들어가므로 물음표 칸에는 6만 남아요.","All four outlined squares lead to 5 along the arrows. They use 1 to 4. With 5, 7, 8 and 9 placed, only 6 remains.","下排中格的箭头指向5。正中格和右下格都指向下排中格，中排右格还更小。这四格占用1至4，问号格只剩6。"),[231,267,480,521],
        [rect(330,371,380,421),rect(421,371,471,421),rect(330,461,380,511),rect(421,461,471,511),rect(420,279,471,330)],["1, 2, 3, 4","6"],[[446,321,"6"]])
    ],practice(tr("1부터 6까지를 한 번씩 써요. 3과 4는 이미 있고 빈칸 네 개는 4＜가＜나, 다＜라＜3을 만족해요. 가와 라의 합은 얼마인가요?","Use the numbers 1 through 6 once. The four blanks satisfy 4＜A＜B and C＜D＜3. What is A＋D?","1至6各用一次。四个空格满足4＜甲＜乙、丙＜丁＜3。甲与丁的和是几？"),7,tr("4보다 큰 수는 5, 6이라 가는 5예요. 3보다 작은 수는 1, 2라 라는 2예요. 합은 7이에요.","Above 4 come 5 and 6, so A is 5. Below 3 come 1 and 2, so D is 2. Their sum is 7.","大于4的数是5和6，甲是5。小于3的数是1和2，丁是2。两数之和是7。"))),
    lesson(24,"algebra","compare-three-balances-in-square-units",tr("저울에서 같은 도형을 빼고 무게 비교하기","Cancel matching shapes to compare their weights","在天平上消去相同图形，比较重量"),tr("가운데 저울에서 양쪽에 하나씩 있는 육각형을 빼도 균형이 맞아요.","On the middle scale, remove one hexagon from each side to keep it balanced.","从中间天平的两边各移去一个六边形，天平仍平衡。"),[
      step(tr("삼각형 하나는 정사각형 다섯 개와 같아요","One triangle weighs the same as five squares","一个三角形的重量等于五个正方形"),
        tr("가운데 저울의 양쪽에서 육각형 하나씩을 빼요. 왼쪽에 남은 삼각형 하나와 오른쪽에 남은 정사각형 다섯 개의 무게가 같아요.","Remove one hexagon from each side of the middle scale. The remaining triangle balances the five squares.","从中间天平两边各移去一个六边形。左边余下一个三角形，与右边余下的五个正方形等重。"),[251,370,446,453],
        [rect(291,380,330,423),rect(382,381,413,422),line(295,384,327,418),line(386,384,410,418)],["△ = 5 □"]),
      step(tr("육각형 하나는 정사각형 세 개와 같아요","One hexagon balances three squares","一个六边形的重量等于三个正方形"),
        tr("맨 위 저울에서 삼각형과 정사각형 하나를 합하면 정사각형 여섯 개의 무게예요. 육각형 두 개가 이와 같으므로 하나는 세 개의 무게예요.","On the top scale, a triangle and a square weigh six squares together. The two hexagons balance that, so each weighs three squares.","最上方天平中，一个三角形与一个正方形共重六个正方形。两个六边形与它等重，所以一个六边形重三个正方形。"),[252,270,449,350],
        [rect(268,278,326,312),rect(379,274,438,310)],["5 + 1 = 6","6 ÷ 2 = 3"]),
      step(tr("왼쪽에 정사각형 하나를 더해요","Add one square to the left side","在左盘添一个正方形"),
        tr("아래 저울의 왼쪽 육각형 세 개는 정사각형 9개, 오른쪽 삼각형 두 개는 정사각형 10개와 같아요. 왼쪽에 하나를 더하면 균형이 맞아요.","On the lowest scale, the three hexagons weigh nine squares and the two triangles weigh ten squares. Adding one square to the left balances the two sides.","最下方天平左边三个六边形重九个正方形，右边两个三角形重十个正方形。左边添一个正方形就平衡。"),[252,452,447,560],
        [rect(266,454,334,509),rect(381,490,443,538)],["3 × 3 = 9","2 × 5 = 10","10 − 9 = 1"])
    ],practice(tr("원 하나는 정사각형 4개와 무게가 같아요. 저울에서 육각형 두 개가 원 하나와 정사각형 두 개와 균형을 이뤄요. 육각형 세 개는 정사각형 몇 개와 무게가 같나요?","One circle weighs four squares. Two hexagons balance one circle and two squares. How many squares weigh the same as three hexagons?","一个圆形重四个正方形。两个六边形与一个圆形和两个正方形等重。三个六边形重几个正方形？"),9,tr("육각형 두 개는 정사각형 6개와 같아요. 하나당 3개이므로 셋은 9개와 같아요.","Two hexagons weigh six squares, so each weighs three and three weigh nine.","两个六边形重六个正方形，所以一个重三个，三个重九个。")))
  ];
});
