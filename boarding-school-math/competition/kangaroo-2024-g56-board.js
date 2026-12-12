(function (root, factory) {
  "use strict";
  const builder = typeof module === "object" && module.exports
    ? require("./kangaroo-cyprus-board-data.js") : root.GFIELDKangarooCyprusBoardData;
  const data = factory(builder);
  if (typeof module === "object" && module.exports) module.exports = data;
  if (root) root.GFIELDKangaroo2024Grade56 = data;
})(typeof globalThis !== "undefined" ? globalThis : this, function (builder) {
  "use strict";

  // Original GFIELD lessons, aligned to the nine-page Thales Foundation edition.
  const pageEnds = [4, 7, 10, 13, 17, 20, 24, 27, 30];
  const answers = "BCCDBBCCBCBEEABCCDBACEABDCCAED";
  const questionFrames = [
    [43,85,669,313], [43,331,676,514], [43,527,672,680], [42,690,676,885],
    [43,85,673,327], [43,345,670,485], [43,490,672,873],
    [43,84,673,399], [43,418,673,702], [43,707,676,876],
    [43,84,673,234], [43,238,676,691], [43,699,672,884],
    [43,84,674,225], [43,229,674,486], [43,487,674,670], [43,673,672,897],
    [43,84,672,285], [43,288,675,443], [43,445,675,875],
    [43,84,676,194], [43,207,675,386], [43,391,675,668], [43,675,680,893],
    [43,84,677,427], [43,432,673,630], [43,638,673,828],
    [43,84,675,262], [43,271,675,493], [43,508,673,654]
  ];
  const { lesson, step, tr, line, rect, practice } = builder.forPaper(pageEnds, answers, questionFrames);

  return [
    lesson(1, "geometry", "match-folded-squares-by-reflection",
      tr("접는 선을 기준으로 짝 찾기", "Match squares across the fold", "找出折痕两侧相对应的方格"),
      tr("접었을 때 만나는 두 칸은 접는 선에서 같은 거리만큼 떨어져 있어요.", "The squares that meet are the same distance from the fold.", "折叠后重合的两格到折痕的距离相等。"), [
      step(tr("같은 세로줄을 살펴봐요", "Stay in the same column", "沿同一列找对应格"),
        tr("가로 점선으로 접으면 같은 세로줄에서 위아래 두 칸이 만나고, 점선에서 두 칸까지의 거리는 같아요.", "A horizontal fold pairs squares in one column at equal distances above and below the dashed line.", "沿横着的虚线折叠时，同一列中离虚线一样远的上下两格会重合。"),
        [204,184,499,271], [line(207,222,493,222)]),
      step(tr("마름모 두 개를 포개요", "Match the two diamonds", "找出重合的两个菱形"),
        tr("왼쪽에서 둘째 묶음의 첫째 세로줄을 보세요. 점선에서 위로 두 번째 칸과 아래로 두 번째 칸에 마름모가 있어요.", "In the second group, look at its left column. The second square above and the second below both contain a diamond.", "看从左往右第二组的最左列。虚线上方第二格和下方第二格都是菱形。"),
        [287,183,352,271], [rect(299,192,313,206),rect(299,238,313,253),line(295,222,346,222)])
      ], practice(tr("접는 선에서 위로 4 cm 떨어진 점을 선을 따라 접었어요. 처음 점과 접힌 점 사이의 거리는 몇 cm인가요?", "A point is 4 cm above a fold line. How far apart, in centimetres, are the original point and its reflection?", "一点在折痕上方4厘米处。原点与折叠后的对应点相距多少厘米？"),8,
        tr("두 점은 접는 선 양쪽으로 4 cm씩 떨어져 있어요. 거리는 8 cm예요.", "The points are 4 cm from the line on opposite sides, so they are 8 cm apart.", "两点在折痕两侧，各离折痕4厘米，所以相距8厘米。"))),

    lesson(2, "number", "identify-footprints-in-a-four-square-cycle",
      tr("네 칸씩 반복되는 발자국", "Use the four-square footprint cycle", "利用每四格重复的脚印"),
      tr("아래에서 시작해 오른발 하나만 있는 칸의 순서를 세세요.", "Start at the bottom and count to the square with only the right foot.", "从下往上数，找到只有右脚脚印的格子。"), [
      step(tr("첫 네 칸을 아래에서부터 세어요", "Count the first four squares from the bottom", "从下往上数前四格"),
        tr("두 발, 왼발, 두 발, 오른발이 한 묶음이에요. 오른발만 놓는 칸은 매 묶음의 네 번째예요.", "The cycle is both feet, left, both feet, right. The right-foot-only square is fourth in each group.", "双脚、左脚、双脚、右脚为一组。每组第四格只用右脚。"),
        [587,333,650,513], [rect(599,396,628,506),rect(599,396,628,426)]),
      step(tr("4의 배수를 골라요", "Choose a multiple of four", "找4的倍数"),
        tr("4, 8, 12, 16, 20번째에 같은 발자국이 나와요. 보기에서는 20번째가 해당해요.", "The same footprint occurs at 4, 8, 12, 16 and 20. Only 20 is among the options.", "第4、8、12、16、20格是同一种脚印。选项中只有第20格符合。"),
        [68,456,468,503], [rect(335,464,444,483)], ["20 = 4 × 5"])
      ], practice(tr("다섯 칸마다 같은 그림이 반복돼요. 첫 사과가 3번째 칸에 있다면 3번째 사과는 몇 번째 칸에 있나요?", "A picture recurs every five squares. The first apple is in square 3. In which square is the third apple?", "图案每五格重复一次。第一个苹果在第3格，第三个苹果在第几格？"),13,
        tr("3번째에서 다섯 칸씩 두 번 이동하면 13번째예요.", "Advance two groups of five from square 3 to square 13.", "从第3格向后数两个五格，到第13格。"))),

    lesson(3, "algebra", "decode-letter-substitution",
      tr("글자와 기호의 대응", "Match each letter to its symbol", "找出字母与符号的对应关系"),
      tr("두 낱말의 글자를 왼쪽부터 그림과 하나씩 짝지어 보세요.", "Pair each letter with its symbol from left to right in the two examples.", "从左到右把两个例词的每个字母和符号配对。"), [
      step(tr("필요한 기호를 두 낱말에서 찾아요", "Read the needed symbols from the examples", "从两个例词中找出所需符号"),
        tr("b와 a는 basil의 첫째, 둘째 자리에서 찾아요. r, e, d는 red에 나온 세 기호를 그대로 써요.", "Read b and a from the first and second positions of basil. Read r, e and d in order from red.", "b和a分别用basil的第一、第二个符号。r、e、d按red中三个符号的顺序抄下来。"),
        [69,529,588,573], [rect(367,535,400,556),rect(522,533,565,555)]),
      step(tr("b·r·e·a·d 순서로 읽어요", "Put the symbols in b·r·e·a·d order", "按b、r、e、a、d排列"),
        tr("점이 든 원으로 시작하고, red의 앞 두 기호를 쓴 뒤 U처럼 생긴 기호를 넣어요. 끝에는 빗금 세 줄을 써요.", "Start with the circle containing a dot, add the first two symbols of red, then the U shape. Finish with the three slanted strokes.", "先写带圆点的圆，再写red的头两个符号，接着是像U的符号，最后是三条斜线。"),
        [69,640,526,673], [rect(250,645,341,670)])
      ], practice(tr("기호 대신 숫자를 써서 CAT를 417, DOG를 826으로 적어요. GOAT는 어떻게 적나요?", "A code writes CAT as 417 and DOG as 826. How is GOAT written?", "用数字作密码，CAT写作417，DOG写作826。GOAT怎么写？"),6217,
        tr("G, O, A, T에 각각 6, 2, 1, 7이 대응해요.", "The codes for G, O, A and T are 6, 2, 1 and 7.", "G、O、A、T依次对应6、2、1、7。"))),

    lesson(4, "geometry", "trace-kite-strings-through-a-strip",
      tr("끈을 따라 아이와 연 연결하기", "Trace each string from child to kite", "沿线把孩子与风筝相连"),
      tr("끈이 교차해도 다른 끈으로 건너가지 않아요.", "At a crossing, continue along the same string.", "遇到交叉点时沿原线继续走。"), [
      step(tr("띠 위아래의 연결을 살펴봐요", "Read the connections outside the strip", "看纸条外部的连线"),
        tr("띠 위에서 왼쪽 연은 3번, 오른쪽 연은 2번으로 들어와요. 위 1번과 4번이 이어지고 아래 2번과 3번도 서로 이어져요.", "At the top the left kite reaches exit 3 and the right kite exit 2, counting from the left. Top exits 1 and 4 connect, as do bottom exits 2 and 3.", "从左数，左风筝接到上方第3个口，右风筝接到第2个口。上方第1和第4个相连，下方第2和第3个也相连。"),
        [553,703,650,836], [line(568,763,633,763),line(568,790,632,790)], [], [[568,759,"1"],[588,759,"2"],[610,759,"3"],[632,759,"4"],[569,804,"1"],[588,804,"2"],[609,804,"3"],[632,804,"4"]]),
      step(tr("D를 넣고 양쪽 끈을 확인해요", "Trace both paths through D", "用D追踪两根线"),
        tr("왼쪽 아이의 끈은 아래 1→2→3, 위 1→4→3을 거쳐 왼쪽 연에 닿아요. 오른쪽 아이의 끈은 아래 4에서 위 2로 가서 오른쪽 연에 닿아요.", "Through D, the left child follows bottom 1→2→3, then top 1→4→3 to the left kite. The right child goes from bottom 4 to top 2 and reaches the right kite.", "用D时，左边孩子经下方1→2→3，再经上方1→4→3到左风筝。右边孩子从下方4到上方2，接到右风筝。"),
        [287,806,419,851], [
          [[327,844],[330,835],[337,832],[344,833],[348,838],[351,844]],
          [[351,813],[354,822],[365,827],[382,830],[393,835],[399,844]],
          [[327,813],[332,821],[342,826],[357,828],[367,833],[374,844]],
          [[375,813],[378,821],[385,824],[392,823],[397,819],[399,813]]
        ])
      ], practice(tr("네 끈의 아래 끝 번호가 1, 2, 3, 4예요. 위 1, 2, 3, 4번이 각각 아래 3, 1, 4, 2번에 이어져요. 아래 2번을 잡아당기면 위 몇 번이 움직이나요?", "Top ends 1, 2, 3 and 4 join bottom ends 3, 1, 4 and 2 respectively. Pull bottom end 2. Which top end moves?", "上端1、2、3、4分别接下端3、1、4、2。拉下端2，上端几号会动？"),4,
        tr("아래 2번에 이어진 위 끝은 4번이에요.", "The top end connected to bottom 2 is top 4.", "与下端2相连的是上端4。"))),

    lesson(5, "geometry", "compare-front-and-back-views",
      tr("벽돌의 앞뒤에서 본 모양", "Compare rear and front views of the bricks", "比较积木的前视图和后视图"),
      tr("뒤에서 보면 좌우가 바뀌고, 나와 가까운 벽돌도 달라져요.", "The left and right positions swap at the rear, and the nearer brick changes.", "从后方看，左右互换，离眼睛较近的积木也变了。"), [
      step(tr("높은 벽돌의 자리를 바꿔 봐요", "Reverse the side of the tallest brick", "互换最高积木的左右位置"),
        tr("앞에서 본 높은 벽돌은 왼쪽에 있어요. 뒤로 돌아가면 오른쪽에 보이므로 낮은 벽돌은 왼쪽에 와요.", "From the front the taller upright brick is on the left. Viewed from behind it is on the right, and the shorter upright is on the left.", "从前方看，高的竖积木在左边。从后方看，高积木在右边，较矮的在左边。"),
        [487,93,580,193], [rect(514,103,531,145),rect(549,111,567,146)]),
      step(tr("어느 벽돌이 앞에 보이는지 확인해요", "Check which brick covers the other", "看哪块积木挡住了另一块"),
        tr("뒤에서 보면 오른쪽의 넓은 벽돌이 좁고 높은 벽돌의 아래쪽을 가려요. 좌우 위치와 가려지는 부분이 모두 맞는 것은 B예요.", "From behind, the wide brick on the right covers the lower part of the tall narrow brick. Only B has both the right order and the right overlap.", "从后面看，右边较宽的积木挡住高而窄的积木下部。只有B的左右顺序与遮挡关系都相符。"),
        [195,225,414,322], [rect(201,230,277,306),line(244,249,267,249)])
      ], practice(tr("정면에서 길이가 2, 5, 3인 기둥이 왼쪽부터 차례로 있어요. 뒤에서 볼 때 왼쪽 첫 기둥의 길이는 얼마인가요?", "From the front the columns have heights 2, 5 and 3 from left to right. What is the height of the leftmost column from behind?", "从前方看，三根柱子从左到右高2、5、3。从后方看，最左边的柱子高多少？"),3,
        tr("뒤에서 보면 3, 5, 2 순서예요.", "From behind the heights read 3, 5, 2.", "从后方看，顺序是3、5、2。"))),

    lesson(6, "geometry", "minimise-retracing-in-a-three-armed-figure",
      tr("한붓그리기의 가장 짧은 길이", "Minimise the retraced length", "找出最短的一笔描画路线"),
      tr("한 가지로 들어가면 가운데로 나오기 위해 그 가지를 다시 지나야 해요.", "A branch that is neither the start nor the finish must be traversed twice.", "既不是起点也不是终点的枝条必须来回各走一次。"), [
      step(tr("세 가지 중 한 가지는 왕복해요", "One of the branches must be retraced", "三条枝条中有一条必须往返"),
        tr("세 끝점 중 두 곳을 시작과 도착으로 쓸 수 있어요. 남은 끝점은 들어갔다가 같은 선분으로 돌아와야 해요.", "You can choose two of the three tips as the start and finish. To visit the remaining tip you must go out along its segment and return.", "三个端点中可以选两个作起点和终点。要到另一个端点，就要沿同一条线段去而复返。"),
        [524,369,655,452], [line(535,379,600,416),line(600,416,643,391),line(600,416,600,444)]),
      step(tr("1 cm 선분을 두 번 그어요", "Go over the 1 cm segment twice", "把1厘米的线段描两次"),
        tr("3 cm 끝에서 시작해 가운데로 가고, 1 cm 끝까지 갔다가 돌아와 2 cm 끝에서 마쳐요. 1 cm만 두 번 지나서 7 cm예요.", "Start at the 3 cm tip, go to the junction, visit the 1 cm tip and return, then finish at the 2 cm tip. The total is 7 cm.", "从3厘米那端出发，经过交点往返1厘米的线段，再走到2厘米那端。总长是7厘米。"),
        [524,369,655,452], [line(535,379,600,416),line(600,416,597,440),line(604,440,604,417),line(604,417,643,391)], ["3 + 1 + 1 + 2 = 7"])
      ], practice(tr("한 점에서 길이가 2, 5, 6인 세 선분이 뻗어 나와요. 연필을 떼지 않고 모두 그릴 때, 그리는 길이의 최솟값을 구하세요.", "Three segments of lengths 2, 5 and 6 meet at one point. Find the shortest total length to draw them without lifting your pencil.", "三条长度分别为2、5、6的线段从同一点出发。不抬笔把它们都描出来，最短总长度是多少？"),15,
        tr("5와 6의 끝을 시작과 도착으로 쓰고 길이 2인 선분을 왕복해요. 합은 15예요.", "Start and finish on the 5 and 6 branches and go twice over the 2 branch. The sum is 15.", "从长5的端点出发，在长6的端点结束，长2的线段走两次。总长15。"))),

    lesson(7, "number", "preserve-order-on-opposite-rotating-wheels",
      tr("회전하는 두 바퀴의 자리", "Use the order on two rotating wheels", "利用两个转盘上的位置顺序"),
      tr("바퀴를 돌려도 같은 바퀴 안에서 글자 사이의 간격은 같아요.", "Turning a wheel preserves the spacing between its own labels.", "转动时，同一个转盘上各字母之间的间隔不变。"), [
      step(tr("C에서 F까지 세 칸이에요", "F is three positions after C", "F在C后面三格"),
        tr("글자 바퀴에서 시계 방향으로 C 다음은 D, E, F예요. C에서 F까지는 세 칸 떨어져 있어요.", "Moving clockwise on the letter wheel gives C, D, E, F. F is three positions after C.", "字母转盘顺时针依次是C、D、E、F。从C到F相隔三格。"),
        [196,703,312,841], [[[280,762],[272,787],[248,793],[229,779]]], [], [[285,774,"1"],[259,806,"2"],[225,793,"3"]]),
      step(tr("숫자 2에서 시계 방향으로 세 칸 가요", "Count three clockwise positions from 2", "从数字2顺时针数三格"),
        tr("C가 숫자 2와 만났을 때 D, E, F는 차례로 3, 4, 5와 마주 봐요. F 앞에는 5가 있어요.", "When C faces 2, D, E and F face 3, 4 and 5. F faces 5.", "C与2对齐时，D、E、F依次与3、4、5相对。F面对的是5。"),
        [196,703,312,841], [[[279,725],[299,760],[286,798],[246,811]]], ["2 → 3 → 4 → 5"])
      ], practice(tr("둘레에 1부터 9까지 시계 방향으로 적힌 바깥 원에 A부터 I까지 같은 순서로 적힌 안쪽 원이 있어요. C가 8과 마주 보면 F는 어느 수와 마주 보나요?", "Two rings are labelled clockwise 1 to 9 and A to I. When C faces 8, which number faces F?", "外圈顺时针标1至9，内圈顺时针标A至I。C与8对齐时，F与哪个数对齐？"),2,
        tr("C에서 F까지 세 칸이므로 8에서 9, 1, 2로 이동해요.", "F is three places after C, so count 9, 1, 2 after 8.", "F在C后三格，从8依次数到9、1、2。"))),

    lesson(8, "counting", "check-box-removal-prerequisites",
      tr("상자를 옮길 수 있는 순서", "Check which boxes must move first", "判断哪些箱子必须先搬"),
      tr("아래에 놓을 상자는 그 위에 놓을 상자보다 먼저 옮겨야 해요.", "A box must be moved into place before anything can be stacked on top of it.", "堆放时，下方的箱子必须先于上方的箱子搬到位。"), [
      step(tr("트럭에서 D를 B보다 먼저 빼요", "Remove D from the truck before B", "从车上先移走D，再移走B"),
        tr("D가 B 위에 놓여 있어요. B 위가 비어야 B를 꺼낼 수 있으므로 D는 반드시 B보다 먼저 내려와요.", "D rests on B in the truck. B cannot be removed while D is above it, so D must be taken down first.", "卡车上D压在B上。B上方腾空才能搬B，所以D必须先搬下来。"),
        [75,227,163,288], [rect(132,249,146,281)]),
      step(tr("C는 쌓는 순서가 반대예요", "Option C requires the opposite order", "选项C要求相反的搬运顺序"),
        tr("C를 만들려면 B를 먼저 쌓은 다음 그 위에 D를 얹어야 해요. 트럭에서 내리는 순서와 맞지 않아요.", "Making stack C would require placing B before placing D on top of it. That conflicts with the removal order.", "要堆成C，必须先放B，再把D放在B上。这个顺序与从卡车上搬下来的要求冲突。"),
        [274,299,362,394], [rect(301,304,327,340)])
      ], practice(tr("한 기둥에 위부터 X, Y, Z가 쌓여 있어요. 위가 빈 상자만 꺼낼 수 있을 때 Z를 꺼내기 전에 몇 개를 옮겨야 하나요?", "A stack has X, Y and Z from top to bottom. Only clear boxes may be removed. How many boxes must move before Z?", "一摞箱子从上到下是X、Y、Z。只能搬上方没有箱子的箱子。搬Z之前必须搬几个？"),2,
        tr("X와 Y를 먼저 치워야 Z를 꺼낼 수 있어요.", "Move X and then Y before removing Z.", "先搬X，再搬Y，才能搬Z。"))),

    lesson(9, "number", "balance-a-scale-with-signed-weights",
      tr("양쪽 접시에 추 놓기", "Use both pans of the balance", "在天平两边放砝码"),
      tr("포장물 쪽에도 추를 얹을 수 있어요.", "Weights can go on the package side as well.", "装包裹的一边也能放砝码。"), [
      step(tr("445 g에는 500 g이 가까워요", "Compare 445 g with 500 g", "把445克与500克比较"),
        tr("한 개만으로 445 g이 되는 추는 없어요. 500 g과 445 g의 차이는 55 g이에요.", "No single weight is 445 g. The difference between 500 g and 445 g is 55 g.", "没有单个445克的砝码。500克与445克相差55克。"),
        [92,538,340,584], [rect(100,543,133,579),rect(257,547,281,579),rect(318,552,335,580)], ["500 − 445 = 55"]),
      step(tr("두 개로는 안 되고 세 개로 맞아요", "Rule out two and make the balance with three", "排除两个砝码，并用三个配平"),
        tr("500 g을 빼고 가장 무거운 두 추의 합도 400 g이에요. 500 g을 쓰면 차이 55 g짜리 추 한 개가 필요하지만 없어요. 50 g과 5 g을 포장물 쪽에 함께 놓으면 균형이 맞아요.", "Without 500 g, the two heaviest weights sum to 400 g. With 500 g, two weights would require a 55 g weight, which is absent. Use 50 g and 5 g on the package side.", "不用500克时，最重的两个砝码一共400克。若用500克，两个砝码的方案还需要一个55克的砝码，但没有。把50克和5克放在包裹侧就能配平。"),
        [208,598,435,660], [line(215,614,291,614),line(351,643,421,643)], ["500 = 445 + 50 + 5"])
      ], practice(tr("포장물은 370 g이고 추는 400 g, 200 g, 100 g, 20 g, 10 g이 하나씩 있어요. 양쪽에 추를 놓을 수 있을 때 필요한 추의 최소 개수를 구하세요.", "A package weighs 370 g. The weights are 400, 200, 100, 20 and 10 g, one each. What is the fewest weights needed if they can go on either side?", "包裹重370克。有400、200、100、20、10克砝码各一个。两边都能放砝码，最少需要几个？"),3,
        tr("400 g과의 차이는 30 g이므로 20 g과 10 g으로 맞춰요. 400 g을 빼면 가장 무거운 두 추도 300 g이라 두 개로는 맞출 수 없어요.", "Balance 400 g against the package with 20 and 10 g. There is no single 30 g weight, and without 400 g even the heaviest pair totals 300 g.", "用400克与370克加20克和10克配平。没有单个30克砝码，不用400克时两个最重砝码一共也只有300克。"))),

    lesson(10, "number", "count-repeated-digits-in-numbering",
      tr("방 번호에서 특정 숫자 세기", "Count repeated digits in room numbers", "数房号中特定数字出现的次数"),
      tr("22처럼 같은 숫자가 두 번 들어가는 번호도 있어요.", "Some room numbers, such as 22, contain the same digit twice.", "像22这样的房号里，同一个数字出现两次。"), [
      step(tr("2가 14번 나온 곳을 찾아요", "Find where the fourteenth 2 occurs", "找出第14次出现数字2的位置"),
        tr("2와 12에 한 번씩, 20부터 29까지 십의 자리에 열 번과 22의 일의 자리에 한 번 나와요. 32에서 14번째 2가 나와요.", "There are two occurrences in 2 and 12, ten tens digits in 20–29, and an extra units digit in 22. The fourteenth occurrence is in 32.", "2和12各出现一次；20至29的十位共出现十次，22的个位再出现一次。第14次出现在32。"),
        [68,711,664,770], [line(429,752,629,752),line(72,767,288,767)], ["2 + 10 + 1 + 1 = 14"]),
      step(tr("5가 네 번째로 나오기 직전에서 멈춰요", "Stop before the fourth 5", "停在第4次出现数字5之前"),
        tr("5는 5, 15, 25에 한 번씩 나와요. 다음은 35이므로 32, 33, 34까지 가능하고 가장 큰 방 번호는 34예요.", "The digit 5 appears in 5, 15 and 25. It appears again at 35, so 32, 33 and 34 work, with 34 the largest.", "数字5出现在5、15、25，再下一个是35。因此32、33、34都可以，最大是34。"),
        [69,846,476,869], [rect(253,847,291,866)], ["35 − 1 = 34"])
      ], practice(tr("1번부터 빈 번호 없이 방에 번호를 붙여요. 숫자 3이 5번 나오고 숫자 7이 3번 나오도록 할 때 방의 최대 개수는 몇 개인가요?", "Room numbers start at 1 without gaps. The digit 3 appears five times and 7 three times. What is the largest possible number of rooms?", "房号从1开始连续编号。数字3共出现5次，数字7共出现3次。最多有多少个房间？"),31,
        tr("3은 3, 13, 23, 30, 31에 나오고, 32를 붙이면 여섯 번이 돼요. 31까지 7은 7, 17, 27에 있으므로 마지막 번호는 31이에요.", "The five 3s occur in 3, 13, 23, 30 and 31. Room 32 would add a sixth. Through 31, the three 7s occur in 7, 17 and 27.", "3在3、13、23、30、31各出现一次；到32就有第六次。到31为止，7出现在7、17、27，因此最大房号是31。"))),
    lesson(11, "geometry", "count-square-units-in-overlapping-rectangles",
      tr("겹친 두 직사각형의 넓이", "Use squares to measure the overlap", "用等大的正方形计算重叠后的面积"),
      tr("합쳐진 직사각형의 한 칸을 기준으로 처음 두 직사각형을 살펴봐요.", "Use one square of the combined rectangle as your unit.", "用合成的长方形中的一格作面积单位。"), [
      step(tr("처음 직사각형은 두 칸이에요", "Each original rectangle covers two squares", "原来的长方形各占两格"),
        tr("겹친 그림 가운데의 정사각형 하나가 두 직사각형에 공통으로 들어가요. 각 직사각형은 가운데 한 칸과 바깥 한 칸을 차지해요.", "The middle square belongs to both rectangles. Each rectangle covers that square and one outer square.", "中间一格是两个长方形共有的。每个长方形占中间一格和外侧一格。"),
        [465,93,654,205], [rect(517,160,560,200),line(516,112,516,149),line(604,112,604,149)]),
      step(tr("한 칸의 넓이를 구해요", "Find the area of one square", "求一格的面积"),
        tr("두 칸의 넓이가 18이니 한 칸은 9예요. 합쳐진 직사각형은 같은 칸 세 개의 넓이 27이에요.", "Two squares have area 18, so each has area 9. The combined rectangle has three of them, giving 27.", "两格面积是18，每格是9。合成的长方形有三格，面积为27。"),
        [465,151,612,205], [rect(474,161,602,199)], ["18 ÷ 2 = 9", "9 × 3 = 27"])
      ], practice(tr("넓이가 각각 24인 직사각형 두 개가 있어요. 각 직사각형은 같은 정사각형 3개로 이루어지고, 서로 겹치는 부분은 그 정사각형 한 개예요. 합친 도형의 넓이는 얼마예요?", "Two rectangles each have area 24 and consist of three equal squares. They overlap in exactly one square. What is the area of their union?", "两个面积各为24的长方形各由三个相同正方形组成，只重合一格。合起来的面积是多少？"),40,
        tr("한 칸의 넓이는 8이에요. 3+3−1＝5칸을 덮으므로 넓이는 40이에요.", "A square has area 8. There are 3+3−1＝5 distinct squares, so the area is 40.", "一格面积是8。共有3+3−1＝5格，所以面积是40。"))),

    lesson(12, "counting", "assign-boxes-from-unique-flavours",
      tr("한 곳에서만 나오는 초콜릿 찾기", "Use the flavour that occurs in only one box", "从只在一盒出现的口味入手"),
      tr("숫자 1이 있던 상자를 먼저 찾아요.", "Start with the box that could contain flavour 1.", "先找哪一盒里可能有1号口味。"), [
      step(tr("1부터 상자 이름을 정해요", "Assign the boxes starting from 1", "从1号开始确定盒子"),
        tr("1은 A에만 있었어요. A를 빼면 2는 B에만 남아요. 같은 방법으로 3은 C, 4는 D인 것을 알 수 있어요.", "Only A could contain 1. With A assigned, only B can contain 2. The same reasoning assigns 3 to C and 4 to D.", "1只可能在A盒。用去A后，2只能在B盒。依次可确定3在C盒，4在D盒。"),
        [224,291,442,376], [rect(270,297,334,335),rect(338,297,400,335),rect(237,337,301,371),rect(304,337,367,371)], ["1 → A", "2 → B", "3 → C", "4 → D"]),
      step(tr("5가 남은 상자는 E예요", "Flavour 5 must be in E", "剩下的5号在E盒"),
        tr("A, B, C, D는 이미 하나씩 정했어요. X에는 5가 남아 있고 아직 쓰지 않은 이름은 E예요.", "A, B, C and D have each been assigned. X contains 5, so it must be the remaining box, E.", "A、B、C、D都已经确定。X里有5号，剩下的盒名只有E。"),
        [166,386,513,458], [rect(177,421,241,454),rect(245,421,308,454),rect(312,421,374,454),rect(378,421,440,454),rect(444,421,507,454)], [], [[206,418,"E"],[273,418,"D"],[339,418,"C"],[404,418,"B"],[470,418,"A"]])
      ], practice(tr("세 상자에는 각각 A에 1과 2, B에 2와 3, C에 3과 4가 있었어요. 상자마다 한 개씩 남았고 그 수가 1, 2, 3이에요. C 상자에 남은 수는 얼마예요?", "Boxes A, B and C held 1 and 2, 2 and 3, and 3 and 4 respectively. One item remains in each box, and the remaining numbers are 1, 2 and 3. What remains in C?", "A盒原有1和2，B盒原有2和3，C盒原有3和4。每盒剩一个数，剩下的是1、2、3。C盒剩几？"),3,
        tr("1은 A에만 있고, 그러면 2는 B에 남아요. C에는 3이 남아요.", "Only A can have 1, so B must have 2 and C must have 3.", "1只能在A，所以B剩2，C剩3。"))),

    lesson(13, "geometry", "measure-a-rectangular-block-stack",
      tr("직사각형 쌓기에서 가로와 세로 구하기", "Read the two side lengths from the stack", "从堆叠图求长方形的长与宽"),
      tr("맨 아래 가로줄과 위아래의 층을 따로 세어 봐요.", "Count along the base and then up the stack.", "先数最底下一排，再数竖直方向的各层。"), [
      step(tr("맨 아래의 긴 변 다섯 개를 세어요", "Count five long sides across the base", "数出底部的五条长边"),
        tr("맨 아래에는 같은 직사각형 다섯 개가 나란히 있고 전체 가로가 45 cm예요. 긴 변 한 개는 9 cm예요.", "Five identical rectangles lie across the 45 cm base, so each long side is 9 cm.", "底部45厘米由五个相同的长方形拼成，一条长边长9厘米。"),
        [271,774,390,859], [line(274,856,380,856),line(274,844,274,856),line(380,844,380,856)], ["45 ÷ 5 = 9"]),
      step(tr("전체 높이에서 짧은 변을 구해요", "Use the height to find the short side", "用总高度求短边"),
        tr("위로 올라가면 긴 변 두 개와 짧은 변 세 개가 30 cm를 만들어요. 18 cm를 빼면 짧은 변 세 개가 12 cm예요. 한 변이 4 cm이므로 넓이는 36 cm²예요.", "The height is two long sides and three short sides. Removing 18 cm leaves 12 cm for the three short sides. Each is 4 cm, so the area is 36 cm².", "总高度是两条长边加三条短边。减去18厘米后，三条短边共12厘米。短边长4厘米，面积为36平方厘米。"),
        [270,774,395,859], [line(386,783,386,854),line(380,783,392,783),line(380,792,392,792),line(380,814,392,814),line(380,823,392,823),line(380,844,392,844),line(380,854,392,854)], ["(30 − 2 × 9) ÷ 3 = 4", "9 × 4 = 36"])
      ], practice(tr("같은 직사각형의 긴 변 6개의 합이 60 cm예요. 긴 변 두 개와 짧은 변 세 개의 합은 35 cm예요. 한 직사각형의 넓이는 몇 cm²인가요?", "Six long sides of identical rectangles total 60 cm. Two long sides and three short sides total 35 cm. What is the area of one rectangle, in square centimetres?", "相同长方形的六条长边共60厘米，两条长边与三条短边共35厘米。一个长方形的面积是多少平方厘米？"),50,
        tr("긴 변은 10 cm이고 짧은 변은 (35−20)÷3＝5 cm예요. 넓이는 50 cm²예요.", "The long side is 10 cm and the short side is (35−20)÷3＝5 cm. The area is 50 cm².", "长边10厘米，短边(35−20)÷3＝5厘米，面积50平方厘米。"))),

    lesson(14, "number", "use-both-paths-around-a-cycle",
      tr("원 둘레에서 1씩 바뀌는 수", "Follow unit steps both ways around a circle", "沿圆环两边逐格比较数字"),
      tr("두 수의 차가 8이면 어느 길로 가도 적어도 여덟 칸이 필요해요.", "A difference of 8 takes at least eight steps on either route.", "两数相差8，沿任一方向都至少要走八步。"), [
      step(tr("5와 13 사이 두 길의 길이를 찾아요", "Find the lengths of both routes", "确定5到13的两条路线长度"),
        tr("5에서 13으로 가려면 8만큼 늘어야 해요. 한 칸에 1씩만 바뀌므로 양쪽 길이 모두 여덟 칸 이상이에요. 두 길을 합쳐 16칸이니 각각 정확히 여덟 칸이에요.", "Going from 5 to 13 requires a net increase of 8. Each of the two routes needs at least eight steps. They sum to 16, so each has exactly eight steps.", "从5到13要增加8，每步只变1。两条路线都至少走八步，而合起来只有16步，所以各走八步。"),
        [539,94,655,215], [[[596,108],[624,118],[642,137],[646,158],[635,186],[615,202],[596,208]],[[596,108],[569,117],[551,139],[546,158],[557,186],[579,203],[596,208]]], ["13 − 5 = 8"], [[608,104,"5"],[607,211,"13"]]),
      step(tr("두 길에 같은 아홉 수가 나와요", "Both routes use the same nine numbers", "两条路线都经过同样的九个数"),
        tr("여덟 번 모두 1씩 올라가야 13에 닿아요. 두 길에 5부터 13까지가 한 번씩 나오므로 서로 다른 수는 아홉 개예요.", "Every one of the eight steps must increase by 1. Both routes contain 5 through 13, giving nine distinct numbers.", "八步都加1才能到13。两条路线都经过5至13，共有九个不同的数。"),
        [539,94,655,215], [line(596,108,596,208)], ["13 − 5 + 1 = 9"])
      ], practice(tr("원 위의 14칸에 이웃한 수의 차가 모두 1이 되게 수를 써요. 4와 11이 들어 있다면 서로 다른 수는 몇 개예요?", "Fourteen positions in a circle have neighbour differences of 1. If 4 and 11 both appear, how many distinct numbers appear?", "圆环上14格的相邻数字都相差1。若其中有4和11，共有几个不同的数？"),8,
        tr("두 길 모두 7칸이며 매번 1씩 늘어나요. 4부터 11까지 8개예요.", "Both routes take seven increasing steps, giving the eight numbers 4 through 11.", "两条路线都走七步，每步加1，所以有4至11共八个数。"))),

    lesson(15, "geometry", "compare-shaded-fractions-of-equal-squares",
      tr("같은 정사각형에서 색칠한 넓이", "Compare shaded areas in equal squares", "比较同样大的正方形中的涂色面积"),
      tr("왼쪽 그림의 색칠 영역부터 전체에서 차지하는 부분을 구해 봐요.", "First find the fraction of the left square that is shaded.", "先求左图涂色部分占整个图形的几分之几。"), [
      step(tr("첫 정사각형의 절반을 확인해요", "Show that the first square is half shaded", "说明第一个正方形涂了一半"),
        tr("중점을 이으면 가운데 정사각형과 그 둘레의 삼각형 네 개가 생겨요. 삼각형을 하나씩 접어 넣으면 가운데 정사각형을 채워요. 전체 넓이는 9의 두 배인 18이에요.", "Joining the midpoints leaves a central square and four corner triangles. Fold the triangles inward and they fill the central square. The whole square has area 18.", "连接中点后，有中央正方形和四个角上的三角形。把三角形向内折，正好铺满中央正方形。所以大正方形的面积是18。"),
        [272,382,348,455], [line(299,403,329,435),line(299,435,329,403)], ["9 × 2 = 18"]),
      step(tr("작은 정사각형 네 개를 세어요", "Count the four small shaded squares", "数出四个涂色小正方形"),
        tr("둘째 큰 정사각형을 가로세로 3등분하면 같은 작은 정사각형이 아홉 개 생겨요. 그중 네 개가 색칠되어 있어 넓이는 8이에요.", "Divide each side of the second square into thirds. There are nine equal small squares and four are shaded. Their total area is 8.", "把第二个大正方形的两组对边各三等分，得到九个相同的小正方形。四个涂色小正方形面积共8。"),
        [355,382,427,455], [[[381,399],[401,420],[382,440]],[[370,410],[391,430],[411,409]],[[381,398],[360,420]],[[401,400],[421,420]]], ["18 ÷ 9 = 2", "2 × 4 = 8"])
      ], practice(tr("큰 정사각형을 가로세로 4등분했더니 작은 정사각형 5개의 넓이 합이 20 cm²예요. 큰 정사각형 넓이의 절반은 몇 cm²인가요?", "Dividing each side of a square into four equal parts gives a grid. Five small squares have total area 20 square centimetres. What is half the area of the large square?", "把正方形的边各四等分。五个小正方形面积共20平方厘米。大正方形面积的一半是多少平方厘米？"),32,
        tr("작은 칸이 16개이고 한 칸의 넓이는 4 cm²예요. 그중 8칸의 넓이는 32 cm²예요.", "There are 16 small squares of area 4. Half of them have area 32.", "共有16格，每格面积4平方厘米。一半是8格，面积32平方厘米。"))),

    lesson(16, "counting", "count-two-digit-codes-by-dot-totals",
      tr("검은 점 다섯 개가 되는 두 자리 수", "Count two-digit numbers with five black dots", "数出共有五个黑点的两位数"),
      tr("숫자를 검은 점의 개수별로 나눠 묶어요.", "Group the digits by their black dot counts.", "按黑点个数给数字分组。"), [
      step(tr("1개부터 4개까지 나눠요", "Sort the digits into four groups", "按黑点数分成四组"),
        tr("점 1개는 1, 2개는 2·3·5·9, 3개는 0·4·6·8, 4개는 7이에요. 합이 5가 되는 개수 짝은 1과 4, 2와 3이에요.", "One dot: 1. Two: 2, 3, 5, 9. Three: 0, 4, 6, 8. Four: 7. Only the 1-and-4 and 2-and-3 pairs total five.", "一黑点是1，两点是2、3、5、9，三点是0、4、6、8，四点是7。点数相加为5的配对是1与4、2与3。"),
        [220,568,429,650], [rect(266,577,300,610),rect(347,616,382,648),rect(225,577,260,610)], ["1 + 4 = 5", "2 + 3 = 5"]),
      step(tr("십의 자리에 0이 오지 않게 세어요", "Exclude zero from the tens place", "十位数字不能为0"),
        tr("1과 4개인 숫자는 17과 71 두 가지예요. 2개인 숫자로 시작하면 4×4＝16가지, 3개인 숫자로 시작하면 0을 빼서 3×4＝12가지예요. 합은 30이에요.", "The 1-and-4 cases are 17 and 71. Starting with a two-dot digit gives 4×4＝16. Starting with a three-dot digit gives 3×4＝12 because zero cannot lead. This gives 30.", "一点与四点组成17和71。十位有两点时有4×4＝16种。十位有三点时须排除0，有3×4＝12种。共30种。"),
        [224,572,427,649], [rect(225,577,260,610)], ["2 + 16 + 12 = 30"])
      ], practice(tr("숫자 0과 4에는 점이 한 개, 2와 7에는 점이 두 개 있어요. 이 네 숫자로 점이 모두 세 개인 두 자리 수를 몇 개 만들 수 있나요?", "Digits 0 and 4 each have one dot; 2 and 7 each have two. How many two-digit numbers formed from these digits contain three dots?", "数字0、4各有一个点，2、7各有两个点。用这些数字能组成多少个共有三个点的两位数？"),6,
        tr("4로 시작하면 두 개, 2나 7로 시작하면 뒤에 0이나 4가 와서 네 개예요. 합은 여섯 개예요.", "Starting with 4 gives two choices. Starting with 2 or 7 gives four choices because either 0 or 4 can follow. There are six.", "十位是4有两种；十位是2或7时，个位可为0或4，共四种，因此总数是六。"))),

    lesson(17, "number", "infer-honey-cells-from-neighbour-counts",
      tr("벌집 숫자로 꿀 칸 찾아내기", "Locate the honey from neighbour counts", "根据相邻格计数找蜂蜜"),
      tr("0이 적힌 칸의 이웃부터 확인해요. 숫자는 그 칸 자체가 아닌 이웃을 세어요.", "Start beside the zero. Each number counts its neighbours.", "从0的相邻格开始。数字数的是相邻格。"), [
      step(tr("0이 가리키는 두 칸을 비워요", "Cross out both neighbours of zero", "排除0旁边的两格"),
        tr("오른쪽 끝 0과 변을 공유하는 두 칸에는 꿀이 없어요. 그중 위쪽 3에는 이웃이 네 칸인데 하나는 비었으므로 나머지 세 칸에는 꿀이 있어요.", "The two cells next to the rightmost 0 are empty. The upper of those two cells shows 3 and has four neighbours, one already empty. Its other three neighbours contain honey.", "最右边0相邻的两格是空的。其中上方的3有四个邻格，一个已知为空，其他三格都有蜂蜜。"),
        [93,783,230,879], [rect(210,825,224,840),line(193,817,203,827),line(193,839,203,849),rect(175,804,185,815),rect(174,825,186,838)], ["4 − 1 = 3"]),
      step(tr("아래쪽 3과 왼쪽 아래 4를 써요", "Use the lower 3 and the lower-left 4", "利用下方的3和左下方的4"),
        tr("오른쪽 아래 3의 이웃 네 칸 중 하나가 비었으니 나머지는 꿀이에요. 왼쪽 아래 4의 이웃은 모두 꿀이에요. 가운데 위 4에 꿀 이웃 네 개가 모였으니 나머지 두 이웃은 비어요.", "The lower-right 3 also has four neighbours, one empty. Mark its other three. The lower-left 4 has exactly four neighbours, so mark all four. The upper-middle 4 now has four marked neighbours, so its other two are empty.", "右下方的3同样有四个邻格，其中一个为空，把其他三格标为有蜂蜜。左下方的4只有四个邻格，全有蜂蜜。中间靠上的4已凑齐四格，剩下两个邻格为空。"),
        [93,783,230,879], [rect(173,847,188,860),rect(136,847,150,860),rect(155,813,168,827),line(157,796,167,806),line(140,805,150,815)]),
      step(tr("남은 칸을 확인하고 아홉 칸을 세어요", "Finish the remaining cells and count nine", "判定余下各格并数出九格"),
        tr("왼쪽 끝 1과 아래쪽 1의 이미 표시된 꿀을 보면서 나머지 빈 칸을 정해요. 왼쪽 아래 2와 왼쪽 위 2로 부족한 꿀을 채우면, 표시된 아홉 칸이 모든 이웃 수에 맞아요.", "The far-left 1 and bottom 1 each already see their one honey cell. Use the lower-left 2 and then the upper-left 2 to force the two remaining honey cells. The nine boxed cells satisfy every count.", "最左1和最下1已经各找到一格蜂蜜，排除其余邻格。再用左下2和左上2确定最后两格。图上框出的九格满足全部计数。"),
        [93,783,230,879], [rect(100,826,113,840),rect(119,836,132,849),rect(138,826,151,840),rect(155,816,169,829),rect(155,836,169,850),rect(155,857,169,871),rect(174,806,188,819),rect(174,826,188,840),rect(210,826,224,840)], ["9"])
      ], practice(tr("A, B, C, D 네 칸이 일렬로 붙어 있어요. 각 칸에 적힌 꿀이 든 이웃 칸의 수가 차례로 1, 1, 1, 0이에요. 변을 공유하는 칸만 이웃일 때 꿀이 든 칸은 모두 몇 개인가요?", "Cells A, B, C and D form a row. Their counts of honey in neighbouring cells are 1, 1, 1 and 0, in order. How many cells contain honey?", "A、B、C、D四格排成一行。各格的相邻有蜂蜜的格数依次是1、1、1、0。共有几格有蜂蜜？"),2,
        tr("A의 1로 B에 있고 D의 0으로 C는 비었어요. B의 1로 A에 있고 C의 1로 D는 비어요. A와 B 두 칸이에요.", "A's 1 forces honey in B and D's 0 empties C. B's 1 forces honey in A, and C's 1 then empties D. The two cells are A and B.", "A的1说明B有蜂蜜，D的0说明C为空。B的1说明A有蜂蜜，C的1说明D为空。只有A和B两格。"))),

    lesson(18, "algebra", "find-the-shared-number-in-three-line-sums",
      tr("세 줄에 공통으로 들어가는 수", "Find the number shared by three lines", "求三条线上重复出现的数"),
      tr("세 줄의 합을 더할 때 몇 번씩 세는지 살펴봐요.", "Check how often each circle is counted in the three sums.", "把三条线的和相加时，看看每个圆被数了几次。"), [
      step(tr("물음표는 세 줄에 들어가요", "The question-mark circle lies on all three lines", "问号所在的圆在三条线上"),
        tr("세 줄의 합을 더하면 69예요. 물음표 칸만 세 번 들어가고 다른 아홉 칸은 각각 한 번 들어가요.", "The three line totals add to 69. The question-mark circle is counted three times; every other circle is counted once.", "三条线的和加起来是69。只有问号格算了三次，其余九格各算一次。"),
        [497,104,657,210], [[[514,160],[577,123],[640,160]],line(577,123,577,196),rect(566,111,588,136)], ["23 × 3 = 69"]),
      step(tr("두 번 더 들어간 값을 구해요", "Remove the two extra copies", "求出多算两次的数"),
        tr("1부터 10까지 한 번씩 더하면 55예요. 69와의 차이 14가 물음표 수의 두 배이므로 물음표는 7이에요.", "The numbers 1 to 10 sum to 55. The difference, 14, is twice the shared number, giving 7.", "1至10各加一次，和是55。69减55得14，是问号处数字的两倍，所以是7。"),
        [497,104,657,210], [rect(565,109,589,136)], ["69 − 55 = 14", "14 ÷ 2 = 7"])
      ], practice(tr("1부터 7까지 한 번씩 세 줄에 놓아요. 가운데 수만 세 줄에 모두 들어가고 다른 수는 하나의 줄에 들어가요. 세 줄의 합이 각각 12일 때 가운데 수는 얼마예요?", "Place 1 to 7 on three lines. Only the centre belongs to all three lines; each other number belongs to just one. Each line sums to 12. What is the centre number?", "把1至7各写一次，只有中心属于三条线，其他数各属于一条线。每条线的和是12。中心是几？"),4,
        tr("세 줄을 더하면 36이고 1부터 7의 합은 28이에요. 두 번 더해진 8을 2로 나누면 4예요.", "The line totals give 36, and 1 to 7 sum to 28. Divide the extra 8 by 2 to get 4.", "三条线的和共36，1至7之和是28。多出的8除以2得4。"))),

    lesson(19, "geometry", "preserve-perimeter-when-cutting-square-corners",
      tr("모서리를 잘라도 같은 둘레", "Find the perimeter after cutting the corners", "求剪去四角后的周长"),
      tr("잘라 낸 넓이의 합은 원래 넓이의 절반이에요.", "The removed squares make up half of the original area.", "剪去的小正方形面积和是原来的一半。"), [
      step(tr("잘라 낸 네 정사각형의 넓이를 더해요", "Add the areas of the four cutouts", "把四个剪去的正方形面积相加"),
        tr("한 변이 1, 2, 3, 6인 정사각형의 넓이를 더하면 50이에요. 전체 넓이는 100이므로 처음 큰 정사각형의 한 변은 10이에요.", "The removed squares of sides 1, 2, 3 and 6 have total area 50. The original area is 100, so its side is 10.", "边长1、2、3、6的四个正方形面积共50。原来面积是100，边长是10。"),
        [512,290,664,441], [rect(521,300,549,328),rect(614,300,655,341),rect(575,354,655,435),rect(521,420,536,436)], ["1 + 4 + 9 + 36 = 50", "10 × 10 = 100"]),
      step(tr("잘라낸 두 변만큼 새 변이 생겨요", "Each cut replaces two lengths with equal lengths", "剪去的两段边由等长的线段补回"),
        tr("모서리에서 잘린 가로와 세로만큼 안쪽에 새 가로와 세로가 생겨요. 그래서 둘레는 처음과 같은 40이에요.", "Each cut removes a horizontal and vertical part of the boundary and adds equal horizontal and vertical parts. The perimeter is still 40.", "每剪一个角，去掉的一横一竖由等长的内侧一横一竖补回。因此周长仍是40。"),
        [512,290,664,441], [[[521,328],[549,328],[549,300]],[[614,300],[614,341],[655,341]],[[655,354],[575,354],[575,435]],[[535,435],[535,421],[521,421]]], ["4 × 10 = 40"])
      ], practice(tr("한 변이 12 cm인 정사각형의 네 모서리에서 한 변이 2 cm인 정사각형을 하나씩 잘라 냈어요. 남은 도형의 둘레는 몇 cm인가요?", "A 2 cm square is cut from each corner of a square of side 12 cm. What is the remaining perimeter in centimetres?", "从边长12厘米的大正方形的四角各剪掉一个边长2厘米的小正方形。剩余图形的周长是多少厘米？"),48,
        tr("각 모서리의 2 cm짜리 두 변을 안쪽에 똑같은 길이로 보충해요. 원래 둘레 48 cm와 같아요.", "Each corner cut replaces two sides of length 2 with equal lengths. The perimeter stays 48 cm.", "每个角剪去两段2厘米的边，内侧补回等长两段。周长仍是48厘米。"))),

    lesson(20, "algebra", "deduce-a-latin-grid-from-inequalities",
      tr("부등호로 가로세로 숫자 맞추기", "Fill the grid using each inequality", "用不等号确定方阵里的数字"),
      tr("부등호의 뾰족한 쪽에 더 작은 수가 와요.", "An inequality sign points towards its smaller number.", "不等号尖的一端朝向较小的数。"), [
      step(tr("오른쪽 세로줄에 2와 1을 놓아요", "Place 2 and 1 at the right", "在最右列放入2和1"),
        tr("3의 오른쪽 수는 3보다 작고 그 아래 수보다 커요. 따라서 오른쪽 둘째 줄에는 2, 셋째 줄에는 1이 들어가요.", "The number right of 3 is below 3 and greater than the number underneath it. These must be 2 in row two and 1 in row three.", "3右边的数小于3，又比它下方的数大，所以最右列第二行是2，第三行是1。"),
        [252,702,392,837], [rect(326,741,387,802),line(375,764,375,779)], ["3 > 2 > 1"], [[374,759,"2"],[374,795,"1"]]),
      step(tr("셋째 열과 둘째 행을 채워요", "Complete the third column and second row", "填满第三列和第二行"),
        tr("3 위와 아래는 1과 2예요. 셋째 행에 1이 이미 있으니 3 아래는 2, 위는 1, 맨 아래는 4예요. 둘째 행은 4, 1, 3, 2가 돼요.", "Above and below 3 are 1 and 2. Row three already contains 1, so below 3 is 2 and above is 1, leaving 4 for the bottom. Row two becomes 4, 1, 3, 2.", "3的上方和下方是1和2。第三行已有1，所以3下方是2、上方是1，最下方是4。第二行依次是4、1、3、2。"),
        [252,702,392,837], [rect(328,706,351,835),rect(256,744,387,766)], [], [[339,723,"1"],[339,795,"2"],[339,831,"4"],[266,760,"4"],[303,760,"1"],[375,760,"2"]]),
      step(tr("왼쪽 열에서 1의 자리를 찾어요", "Locate 1 in the left column", "确定最左列中1的位置"),
        tr("셋째 행은 오른쪽에 2와 1이 있고 왼쪽 첫 열의 4는 이미 둘째 행에 있어요. 그래서 셋째 행의 첫 수는 3이에요. 첫째 행에는 이미 1이 있고, 맨 아래 회색 칸에 1이 들어가요.", "The third row has 2 and 1 on the right, and the first column already has 4, so the third row starts with 3. The top row already contains 1, leaving the grey circle for 1.", "第三行右边已有2和1，最左列第二行已有4，所以第三行的第一个数是3。第一行已有1，因此左下灰格填1。"),
        [252,702,392,837], [rect(255,708,279,836),rect(256,815,277,834)], [], [[267,723,"2"],[267,760,"4"],[267,795,"3"],[267,831,"1"],[340,723,"1"]])
      ], practice(tr("1, 2, 3을 한 번씩 가로줄에 놓아요. 가운데 수는 오른쪽 수보다 크고 왼쪽 수는 오른쪽 수보다 작아요. 가운데 수는 얼마예요?", "Put 1, 2 and 3 in a row once each. The centre is greater than the right value, and the left value is smaller than the right. What is the centre?", "把1、2、3各一次排成一行。中间数比右边大，左边数比右边小。中间数是几？"),3,
        tr("왼쪽 < 오른쪽 < 가운데이므로 가운데는 가장 큰 3이에요.", "Left < right < centre, so the centre is the largest number, 3.", "左边＜右边＜中间，所以中间是最大的3。"))),
    lesson(21, "geometry", "identify-opposite-faces-of-a-die",
      tr("주사위에서 서로 마주 보는 면", "Find opposite faces of the dice", "找出骰子的相对面"),
      tr("한 면과 변을 공유하는 이웃 면은 네 개예요.", "Each face meets four neighbouring faces along its edges.", "每个面都有四个共边的相邻面。"), [
      step(tr("세 주사위에서 이웃한 수를 모아요", "List which numbers share edges", "列出各面的共边数字"),
        tr("같은 주사위의 세 모습을 보세요. 13은 5·8·17·22와 이웃하므로 34의 맞은편이에요. 22는 34·8·17·13과 이웃하므로 5의 맞은편이에요.", "Read the three views of the same die. Face 13 meets 5, 8, 17 and 22, so it is opposite 34. Face 22 meets 34, 8, 17 and 13, so it is opposite 5.", "这是同一种骰子的三个视图。13与5、8、17、22相邻，所以13与34相对。22与34、8、17、13相邻，所以22与5相对。"),
        [501,98,665,156], [rect(508,104,547,150),rect(562,103,605,150),rect(617,103,659,150)], ["34 ↔ 13", "5 ↔ 22"]),
      step(tr("윗면에 대응하는 바닥 면을 더해요", "Add the three bottom faces", "把三个底面的数相加"),
        tr("나머지 맞은편 쌍은 17과 8이에요. 윗면이 34, 5, 17이므로 바닥 면은 13, 22, 8이고 합은 43이에요.", "The remaining opposite pair is 17 and 8. The top faces show 34, 5 and 17, so the bottoms are 13, 22 and 8. Their sum is 43.", "剩下的相对面是17和8。三个上面分别是34、5、17，所以底面是13、22、8，和是43。"),
        [501,97,665,167], [line(508,147,544,152),line(565,147,602,152),line(620,147,657,152)], ["13 + 22 + 8 = 43"], [[524,164,"13"],[580,164,"22"],[636,164,"8"]])
      ], practice(tr("같은 주사위를 세 방향에서 보니 꼭짓점에서 만나는 세 면의 수가 (1, 2, 3), (4, 3, 5), (6, 5, 2)예요. 여섯 면에는 1부터 6까지가 한 번씩 쓰여 있어요. 3의 맞은편 수는 무엇인가요?", "Three views of a die show the corner triples (1, 2, 3), (4, 3, 5) and (6, 5, 2). The six faces use 1 through 6. What is opposite 3?", "同一个骰子从三个方向看，共顶点的三面分别标(1, 2, 3)、(4, 3, 5)、(6, 5, 2)。六面各用1至6一次。3的相对面是几？"),6,
        tr("3에 이웃한 면은 1, 2, 4, 5예요. 남은 6이 맞은편이에요.", "Faces 1, 2, 4 and 5 meet face 3. The remaining face, 6, is opposite.", "3与1、2、4、5相邻，余下的6与3相对。"))),

    lesson(22, "geometry", "recover-missing-dimensions-from-area",
      tr("넓이에서 직사각형의 변 구하기", "Recover the missing rectangle dimensions", "由面积求出缺少的边长"),
      tr("알고 있는 넓이를 알고 있는 변으로 나누면 다른 변을 구할 수 있어요.", "Divide a known area by a known side to find the other side.", "已知面积除以已知边长，就得到另一边长。"), [
      step(tr("왼쪽 직사각형에서 시작해요", "Start from the left rectangle", "从左边的长方形开始"),
        tr("왼쪽 위의 높이는 45÷5＝9 cm예요. 전체 높이가 13 cm이므로 아래 직사각형은 높이 4 cm, 가로 40÷4＝10 cm예요.", "The upper-left height is 45÷5＝9 cm. The full height is 13 cm, leaving a height of 4 cm for the bottom rectangle. Its width is 40÷4＝10 cm.", "左上长方形高45÷5＝9厘米。总高13厘米，底部长方形高4厘米，宽40÷4＝10厘米。"),
        [460,211,636,360], [line(502,233,502,305),rect(500,304,579,337)], ["45 ÷ 5 = 9", "13 − 9 = 4", "40 ÷ 4 = 10"]),
      step(tr("색칠한 부분의 두 변을 구해요", "Find the shaded rectangle's width and height", "求涂色长方形的长与宽"),
        tr("오른쪽의 가로는 16−10＝6 cm, 높이는 48÷6＝8 cm예요. 색칠한 부분은 가로 10−5＝5 cm, 높이 8−4＝4 cm라서 넓이는 20 cm²예요.", "The right rectangle is 16−10＝6 cm wide and 48÷6＝8 cm high. The shaded rectangle is 10−5＝5 cm wide and 8−4＝4 cm high, so its area is 20 cm².", "右边长方形宽16−10＝6厘米，高48÷6＝8厘米。涂色长方形宽10−5＝5厘米，高8−4＝4厘米，所以面积20平方厘米。"),
        [460,211,636,360], [rect(538,272,579,305),line(585,342,624,342)], ["5 × 4 = 20"])
      ], practice(tr("높이가 같은 직사각형 두 개를 옆에 나란히 놓았어요. 하나는 가로 6 cm에 넓이 48 cm²이고, 두 개를 합친 가로는 15 cm예요. 다른 직사각형의 넓이는 몇 cm²인가요?", "Two rectangles of equal height sit side by side. One is 6 cm wide and has area 48 cm². Their combined width is 15 cm. What is the other area in square centimetres?", "两个等高的长方形左右并排。一个宽6厘米、面积48平方厘米。总宽15厘米。另一个面积是多少平方厘米？"),72,
        tr("높이는 8 cm이고 나머지 가로는 9 cm예요. 넓이는 72 cm²예요.", "Their height is 8 cm and the remaining width is 9 cm, so the area is 72 cm².", "高度是8厘米，另一个宽9厘米，面积为72平方厘米。"))),

    lesson(23, "counting", "colour-train-lines-with-shared-stations",
      tr("역을 함께 쓰는 노선의 색", "Colour routes that share stations", "为共用车站的线路着色"),
      tr("색이 적어도 몇 개 필요한지 확인한 뒤 실제 색칠을 만들어 봐요.", "Find a minimum requirement, then construct a colouring that meets it.", "先确定至少需要几种颜色，再给出一种可行的涂法。"), [
      step(tr("1·2·4번 노선은 두 개씩 서로 만나요", "Routes 1, 2 and 4 all meet in pairs", "1、2、4号线路两两相交"),
        tr("1번과 4번, 2번과 4번, 1번과 2번이 각각 같은 역을 써요. 그래서 이 세 노선의 색은 모두 달라야 해요.", "Routes 1 and 4 share a station, as do 2 and 4 and 1 and 2. These three routes must all have different colours.", "1号与4号、2号与4号、1号与2号都共用车站，所以这三条线路要用三种颜色。"),
        [260,522,444,634], [rect(297,563,307,573),rect(297,581,307,591),rect(315,563,324,573)]),
      step(tr("세 색으로 실제로 칠해요", "Give a colouring with three colours", "用三种颜色给出一组涂法"),
        tr("1·3번은 서로 만나지 않아요. 2·7번도 서로 만나지 않아요. 4·5·6번은 서로 나란히 이어져 공통 역이 없어요. 이 세 묶음에 색을 하나씩 쓰면 돼요.", "Routes 1 and 3 never meet. Neither do 2 and 7. The vertical routes 4, 5 and 6 have no station in common with each other. Give each of these three groups one colour.", "1号与3号不共站，2号与7号也不共站。竖向的4、5、6号互相不共站。给这三组各用一种颜色即可。"),
        [260,522,444,634], [line(273,566,430,566),line(273,605,431,605),line(303,542,303,623),line(356,531,356,621),line(393,531,393,621)], [], [[281,562,"1"],[281,615,"3"]])
      ], practice(tr("네 노선 A, B, C, D 중 A와 B, B와 C, C와 D, D와 A만 각각 역을 공유해요. 공통 역을 쓰는 두 노선의 색을 다르게 하려면 몇 색이 필요할까요?", "Of four routes A, B, C and D, only the pairs AB, BC, CD and DA share stations. What is the fewest colours needed if each pair of routes that meet must have different colours?", "A、B、C、D四条线路中，只有AB、BC、CD、DA各共用车站。相交线路须用不同颜色，最少需要几色？"),2,
        tr("A와 C에 같은 색, B와 D에 다른 한 색을 쓰면 돼요. A와 B가 만나므로 한 색으로는 부족해요.", "Give A and C one colour and B and D another. Since A meets B, one colour is insufficient.", "A与C同色，B与D同用另一色即可。A和B相交，所以一种不够。"))),

    lesson(24, "geometry", "match-triangles-on-a-folded-cube-net",
      tr("정육면체 전개도에서 만나는 삼각형", "Match triangle halves when the net folds", "匹配正方体展开图折起后的三角形"),
      tr("빈 면의 왼쪽은 바로 옆 면과 만나고, 오른쪽은 줄의 맨 왼쪽 면과 만나게 돼요.", "The blank face meets its immediate neighbour on the left and wraps to the far-left face on the right.", "空白面的左边接左邻面，右边绕过去接长条最左边的面。"), [
      step(tr("왼쪽과 오른쪽 모서리를 맞춰요", "Identify the left and right edges", "先匹配左右两条棱"),
        tr("빈 면의 왼쪽은 바로 옆 면의 어두운 변과 만나 위아래가 모두 어두워요. 오른쪽은 맨 왼쪽 면의 왼쪽 변과 만나 위는 밝고 아래는 어두워요.", "Both halves of the blank face's left edge meet the dark edge beside it. Its right edge wraps to the far-left face, with a light upper half and a dark lower half.", "空白面左边与左邻面的深色边相接，上下都是深色。空白面右边与最左面左边相接，上半浅、下半深。"),
        [485,676,681,812], [line(628,725,628,764),line(672,725,672,764),line(490,725,490,764)]),
      step(tr("위아래 모서리의 좌우를 뒤집어 맞춰요", "Reverse left and right along top and bottom", "匹配上下棱时对调左右"),
        tr("빈 면의 위는 전개도 맨 위 면의 바깥 변과, 아래는 맨 아래 면의 바깥 변과 만나요. 접으면 좌우가 바뀌어 빈 면의 위는 밝음·어두움, 아래는 어두움·밝음이 돼요. 네 변이 맞는 것은 B예요.", "The blank face's top meets the outer edge of the top flap, and its bottom meets the outer edge of the bottom flap. The halves reverse when these edges meet. The blank face is light–dark on top and dark–light at the bottom, as in B.", "空白面的上边接最上方外棱，下边接最下方外棱。折起后左右顺序对调，所以上边浅、深，下边深、浅。四边都符合的是B。"),
        [485,676,681,812], [line(535,683,581,683),line(535,806,581,806),line(628,724,673,724),line(628,766,673,766)], [], [[640,720,"1"],[660,720,"2"],[640,781,"2"],[660,781,"1"]])
      ], practice(tr("정육면체 전개도에 한 변씩 맞닿은 정사각형이 가로로 네 개 있어요. 왼쪽부터 면을 1, 2, 3, 4라고 할 때 정육면체로 접으면 1의 맞은편 면은 몇 번인가요?", "Four joined squares form a horizontal strip of a cube net, numbered 1 to 4 from left to right. Which face is opposite face 1 after folding?", "正方体展开图有四个正方形横向连成一排，从左到右编号1至4。折好后几号面与1号面相对？"),3,
        tr("네 면이 옆면을 한 바퀴 돌고, 1에서 두 번 모서리를 돌면 3이므로 서로 마주 봐요.", "The four faces wrap around the sides. Two turns around an edge take you from 1 to its opposite, 3.", "四面围成一圈，从1号转过两条棱到3号，所以1与3相对。"))),

    lesson(25, "counting", "rule-out-all-but-one-correct-pair",
      tr("컵과 받침의 알맞은 짝", "Match cups with saucers", "给杯子与杯碟配对"),
      tr("맞는 짝 세 개를 빼면 남은 것은 몇 쌍인지 보세요.", "Keep three correct pairs and check what remains.", "先配对三组，观察剩下的杯子和杯碟。"), [
      step(tr("무늬마다 맞는 짝이 하나예요", "Each pattern has exactly one partner", "每种花纹只有一个对应配件"),
        tr("동그라미 무늬, 체크무늬, 줄무늬 등을 보고 컵과 받침을 짝지어요. 세 쌍이 맞으면 같은 무늬의 컵 하나와 받침 하나가 남아요.", "Pair the cups and saucers by pattern. After three patterns are correctly paired, the remaining cup and saucer share the fourth pattern.", "按花纹给杯子和杯碟配对。三个花纹已经配好后，剩下的杯子和杯碟都带同一种余下的花纹。"),
        [129,173,550,235], [line(158,221,158,229),line(218,221,218,229),line(277,221,277,229),line(335,221,335,229),line(385,225,385,231),line(432,225,432,231),line(477,225,477,231),line(524,225,524,231)]),
      step(tr("정확히 세 쌍만 맞을 수 없어요", "Exactly three matches are impossible", "恰好三组配对正确是不可能的"),
        tr("세 쌍을 맞추면 넷째도 저절로 맞아요. 한 쌍만 어긋나고 나머지가 모두 맞는 배치는 만들 수 없어요.", "Three matches force the fourth. A placement with exactly one mismatch is impossible.", "三组配对正确时，第四组也必然正确。因此不可能恰好只有一组配错。"),
        [68,353,674,389], [line(77,381,414,381)], ["4 − 3 = 1"])
      ], practice(tr("서로 다른 열쇠 5개와 자물쇠 5개를 하나씩 짝지었어요. 네 쌍을 확인했더니 모두 맞았어요. 틀린 짝은 몇 쌍인가요?", "Five different keys are paired one-to-one with five locks. Four pairs have been checked and match. How many pairs are wrong?", "五把不同的钥匙与五把锁一一配对。已核对四对都正确，有几对配错了？"),0,
        tr("남은 열쇠와 자물쇠도 서로 맞으므로 틀린 짝은 0쌍이에요.", "The remaining key must fit the remaining lock, so none is wrong.", "剩下的钥匙只能配剩下的锁，所以配错的是0对。"))),

    lesson(26, "geometry", "use-equal-face-sums-on-a-cube",
      tr("정육면체 꼭짓점 네 수의 합", "Use equal vertex sums on all cube faces", "利用正方体各面顶点和相等"),
      tr("마주 보는 두 면에는 여덟 꼭짓점이 한 번씩 들어가요.", "Two opposite faces together use every vertex exactly once.", "一对相对面恰好各用到八个顶点一次。"), [
      step(tr("면 하나의 합은 18이에요", "Each face sums to 18", "每个面的四个顶点和为18"),
        tr("마주 보는 두 면에 1부터 8까지가 한 번씩 들어가요. 합계 36을 똑같이 나누면 각 면의 합은 18이에요.", "Together opposite faces contain all eight numbers once. Their total is 36, so each face sums to 18.", "相对的两个面合起来把1至8各用一次。总和36，平均到每个面是18。"),
        [507,450,648,595], [[[523,490],[593,504],[594,581],[523,565],[523,490]],[[565,464],[634,478],[634,553],[564,539],[565,464]]], ["36 ÷ 2 = 18"]),
      step(tr("오른쪽 면을 써서 오른쪽 아래 꼭짓점을 정해요", "Use the right face to determine the lower back value", "利用右面确定后方下面的数字"),
        tr("오른쪽 면에서 7과 8을 빼면 두 빈 칸의 합이 3이라 1과 2예요. 밑면의 6과 8을 빼면 다른 두 수의 합은 4여야 해요. 오른쪽 아래가 2면 물음표도 2가 되어 중복이므로 오른쪽 아래는 1, 물음표는 3이에요.", "The right face already has 7 and 8, leaving 3 for two values, so they are 1 and 2. The bottom has 6 and 8, leaving 4. If the shared blank were 2, the question mark would also be 2. The shared blank is 1 and the missing number is 3.", "右面已有7和8，两个空格的和为3，只能是1、2。底面已有6和8，两个空格的和为4。若两面共用的空格填2，问号也得填2，不合题意。所以共用空格填1，问号填3。"),
        [507,450,648,595], [[[593,504],[634,478],[634,553],[594,581],[593,504]],[[523,565],[564,539],[634,553],[594,581],[523,565]]], ["18 − 7 − 8 = 3", "18 − 6 − 8 − 1 = 3"], [[634,558,"1"],[524,570,"3"]])
      ], practice(tr("정육면체 여덟 꼭짓점에 2, 4, 6, …, 16을 한 번씩 쓰고 각 면의 네 수의 합이 같게 배치했어요. 면 하나의 합을 구하세요.", "The vertices of a cube use 2, 4, 6, …, 16 once each. The four numbers on every face have the same sum. What is that sum?", "正方体八个顶点各用一次2、4、6、……、16，各面的四数和相同。每面的和是多少？"),36,
        tr("여덟 수의 합은 72예요. 마주 보는 두 면이 여덟 꼭짓점을 나누어 쓰므로 면 하나의 합은 36이에요.", "The total is 72. Two opposite faces cover all vertices, so each face has sum 36.", "八数总和72。两个相对面覆盖全部顶点，因此每面和36。"))),

    lesson(27, "number", "bound-the-divisor-using-remainder",
      tr("나머지로 묶음 수의 최솟값 구하기", "Use the remainder to bound the group count", "用余数确定分组数的最小值"),
      tr("나머지가 봉지 수 이상이면 봉지마다 하나씩 더 넣을 수 있어요.", "If the leftovers reach the number of bags, another round is possible.", "若剩糖数够每袋再放一颗，就还能再分一轮。"), [
      step(tr("봉지가 적어도 13개 필요해요", "There must be at least 13 bags", "至少要有13袋"),
        tr("12개가 남았고 더 나눌 수 없어요. 봉지가 12개 이하라면 봉지마다 하나씩 더 넣을 수 있으니, 봉지는 최소 13개예요.", "There are 12 candies left and no more complete rounds. With 12 bags or fewer, each bag could receive another candy. There must be at least 13 bags.", "还剩12颗且无法再分一轮。若袋数不超过12，每袋还能再放一颗。所以至少有13袋。"),
        [66,642,666,720], [line(72,710,525,710)], ["12 + 1 = 13"]),
      step(tr("봉지에 든 것과 남은 것을 더해요", "Add the bagged and leftover candies", "把已分的糖和剩下的糖相加"),
        tr("가장 적을 때는 13봉지에 20개씩 있고 12개가 남아요. 처음 사탕은 272개예요.", "The minimum uses 13 bags with 20 candies in each and 12 left over. The starting total is 272.", "最少时有13袋，每袋20颗，另剩12颗。一开始有272颗。"),
        [67,802,476,825], [rect(254,804,297,823)], ["13 × 20 + 12 = 272"])
      ], practice(tr("연필을 학생들에게 똑같이 나눠 주고 한 사람에 14자루씩 최대한 주었더니 8자루가 남았어요. 처음 연필은 최소 몇 자루였나요?", "Pencils are shared equally among students. Giving the largest possible equal share leaves 8 pencils after each student gets 14. What is the smallest possible starting total?", "把铅笔尽量平均分给学生，每人分到14支，还剩8支。原来最少有多少支？"),134,
        tr("학생은 최소 9명이에요. 처음 연필은 9×14＋8＝134자루예요.", "At least nine students are needed. The minimum is 9×14＋8＝134 pencils.", "至少有9名学生，所以原来最少有9×14＋8＝134支。"))),

    lesson(28, "number", "count-distinct-fractional-cut-marks",
      tr("겹치는 자르기 표시 세기", "Count overlapping rope marks", "数出两种剪绳标记的重合点"),
      tr("조각 수보다 실제로 표시하는 안쪽 지점이 하나 적어요.", "The number of interior marks is one less than the number of pieces.", "绳子内部的标记数比剪成的段数少一。"), [
      {
        ...step(tr("각각의 표시와 겹치는 위치를 구해요", "Find each set of marks and their overlaps", "找出两组标记及其重合位置"),
          tr("12등분에는 표시가 11개, 16등분에는 15개예요. 같은 위치에 닿으려면 위의 3칸과 아래의 4칸만큼씩 함께 가요. 두 방식 모두 1/4, 1/2, 3/4에 표시해요.", "Twelfths give 11 marks and sixteenths give 15. Every three intervals on the top match four on the bottom. The shared marks are at 1/4, 1/2 and 3/4.", "十二等分有11个标记，十六等分有15个。上方每走三格，正好与下方四格对齐。共同标记在1/4、1/2、3/4。"),
          [68,86,670,153], [line(332,103,458,103),line(368,120,526,120)], ["3/12 = 4/16 = 1/4"]),
        diagram: {
          viewBox: [0, 0, 238, 46],
          label: tr("윗줄은 12등분, 아랫줄은 16등분이고 점선 세 개에서 눈금이 겹쳐요.", "The upper line shows twelfths and the lower line sixteenths. Three dashed guides join the shared interior marks.", "上排十二等分，下排十六等分，三条虚线连接重合的内部刻度。"),
          shapes: [
            ...[1, 2, 3].map(i => ["line", { x1: 28 + i * 48, x2: 28 + i * 48, y1: 9, y2: 37, class: "guide" }]),
            ...[12, 16].flatMap((parts, row) => {
              const y = 10 + row * 26;
              return [
                ["text", { x: 4, y: y + 3 }, String(parts)],
                ["line", { x1: 28, x2: 220, y1: y, y2: y }],
                ...Array.from({ length: parts + 1 }, (_, i) => {
                  const x = 28 + i * 192 / parts;
                  return ["line", { x1: x, x2: x, y1: y - 4, y2: y + 4 }];
                })
              ];
            })
          ]
        }
      },
      step(tr("겹친 세 곳을 빼고 조각 수를 구해요", "Count the pieces from the distinct cuts", "扣除三个重合点并求段数"),
        tr("11과 15를 더한 뒤 중복된 표시 세 개를 빼면 23곳이에요. 자르는 곳이 23개면 조각은 24개예요.", "Adding 11 and 15 and subtracting the three overlaps gives 23 distinct cuts. Those cuts make 24 pieces.", "11加15再减去3个重合点，得到23个不同的剪点，剪出24段。"),
        [68,235,475,258], [rect(70,238,101,256)], ["11 + 15 − 3 + 1 = 24"])
      ], practice(tr("끈에 8등분하는 점과 12등분하는 점을 모두 표시했어요. 양 끝은 빼고 표시한 모든 점에서 자르면 조각은 몇 개예요?", "Mark the points that divide a rope into eighths and into twelfths. Excluding its endpoints, cut at every marked point. How many pieces result?", "在绳上标出八等分点和十二等分点。两端不算，从所有标记处剪开，共有几段？"),16,
        tr("표시는 각각 7개와 11개이고 세 곳이 겹쳐요. 서로 다른 15곳에서 자르면 16조각이에요.", "The sets have 7 and 11 marks, three of which overlap. Fifteen cuts produce 16 pieces.", "两组分别有7个和11个标记，重合3处。剪15次得到16段。"))),

    lesson(29, "counting", "count-caterpillars-by-connector-types",
      tr("연결 모양에 따라 애벌레 조립하기", "Count caterpillars by connector type", "按接口形状数毛毛虫的拼法"),
      tr("꼬리에 붙을 수 있는 몸통 조각을 먼저 찾아요.", "Find the body piece that can attach directly to a tail.", "先找能直接接尾巴的身体拼片。"), [
      step(tr("꼬리 앞에는 체리 조각이 와요", "Put the cherry piece before the tail", "尾巴前面必须是樱桃拼片"),
        tr("꼬리는 네모 돌기가 있어요. 몸통 중 체리 조각만 오른쪽에 네모 홈이 있어서 꼬리 바로 앞에 와요. 사과와 포도는 그 왼쪽에서 순서를 바꿀 수 있어요.", "A tail has a square tab. Only the middle cherry piece has a square socket on the right, so it must precede the tail. Apple and grapes may go before it.", "尾巴有方凸口。只有中间的樱桃拼片右边是方凹口，因此必须紧接尾巴之前。苹果和葡萄可以放在它左边。"),
        [126,405,561,462], [rect(315,410,366,460),rect(440,410,558,460)]),
      step(tr("몸통 다섯 가지에 머리와 꼬리를 붙여요", "Attach heads and tails to five middles", "给五种身体配上头和尾"),
        tr("몸통은 체리만 1가지, 체리 앞에 하나를 붙여 2가지, 둘 다 붙여 순서를 바꾼 2가지가 있어요. 각각 머리 2가지와 꼬리 2가지를 고르므로 모두 20가지예요.", "There is one middle with just cherry, two with one earlier piece, and two orders using both earlier pieces. Each middle can take either of two heads and either of two tails, making 20.", "身体只有樱桃时1种，樱桃前加一片时2种，两片都加时有两种顺序。每种身体可选两个头和两个尾，共20种。"),
        [126,405,561,462], [rect(130,411,238,459),rect(253,411,426,459),rect(440,411,557,459)], ["(1 + 2 + 2) × 2 × 2 = 20"])
      ], practice(tr("머리 3개, 꼬리 1개, 몸통 A·B·C가 각각 하나씩 있어요. 몸통은 마지막이 C여야 하고, 그 앞에는 A나 B 중 하나 또는 둘을 어느 순서로든 붙일 수 있어요. 애벌레는 몇 가지 만들 수 있나요?", "There are three heads, one tail and body pieces A, B and C. The body must end in C, with one or both of A and B before it in either order. How many caterpillars can be built?", "有三个头、一个尾以及身体拼片A、B、C各一块。身体最后必须是C，前面接A、B之一或两块都接，顺序不限。共有几种拼法？"),12,
        tr("몸통은 AC, BC, ABC, BAC 네 가지예요. 머리 3가지와 꼬리 1가지를 곱하면 12가지예요.", "The four bodies are AC, BC, ABC and BAC. Multiply by three heads and one tail to get 12.", "身体可为AC、BC、ABC、BAC四种。乘三个头和一个尾，共12种。"))),

    lesson(30, "number", "find-an-appended-digit-by-place-value",
      tr("오른쪽에 붙인 한 자리 숫자 구하기", "Recover an appended digit using place value", "用数位确定末尾添加的数字"),
      tr("숫자를 오른쪽에 붙이면 앞의 수는 열 배가 돼요.", "Appending a digit shifts the original number one place to the left.", "在右边添一位，原数的每一位都向左移一位。"), [
      step(tr("원래 수의 아홉 배가 늘어요", "The increase includes nine times the old number", "增加量含原数的九倍"),
        tr("원래 수를 x, 붙인 숫자를 d라고 해요. 새 수는 10x＋d이고 원래 수보다 9x＋d만큼 커요.", "Let the old number be x and the new digit d. The new number is 10x＋d, so the increase is 9x＋d.", "设原数为x，添上的数字为d。新数是10x＋d，增加了9x＋d。"),
        [67,509,659,557], [line(130,535,613,535),line(148,550,282,550)], ["(10x + d) − x = 9x + d"]),
      step(tr("증가한 수를 9로 나눠 봐요", "Divide the increase by nine", "把增加量除以9"),
        tr("2024를 9로 나누면 224가 되고 8이 남아요. 덧붙인 한 자리 숫자는 8이에요. 2248에서 224를 빼면 2024가 되는 것도 확인해요.", "Dividing 2024 by 9 gives 224 remainder 8. The appended digit is 8. Check that 2248−224＝2024.", "2024除以9得224余8，所以添上的是8。验算2248−224＝2024。"),
        [68,620,478,651], [rect(341,630,378,648)], ["2024 = 9 × 224 + 8", "2248 − 224 = 2024"])
      ], practice(tr("세 자리 수의 오른쪽에 숫자 하나를 붙였더니 수가 1501만큼 커졌어요. 붙인 숫자는 무엇인가요?", "Appending a digit on the right of a three-digit number increases it by 1501. Which digit was appended?", "在一个三位数右边添一位后，数值增加1501。添上的是几？"),7,
        tr("1501＝9×166＋7이에요. 166에 7을 붙인 1667과 166의 차가 1501이에요.", "1501＝9×166＋7. Appending 7 to 166 gives 1667, an increase of 1501.", "1501＝9×166＋7。在166右边添7得1667，恰好增加1501。")))
  ];
});
