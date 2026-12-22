// GFIELD practice written for the 2023 AMC 8 and shared by the exam reader and study desk.
(function(root,build){
  const rows=build();if(typeof module==='object'&&module.exports)module.exports=rows;else root.GFIELDAMC82023Practice=rows;
})(typeof globalThis==='undefined'?this:globalThis,function(){
  const sets={};
// Independently written practice paired to questions 1–9 of the 2023 AMC 8. These are not contest questions.
(function (root) {
  'use strict';
  const trio=(ko,en,zh)=>({ko,en,'zh-Hans':zh});
  function item(answer,prompt,hint,working,draw){
    const version={}; for (const lang of ['ko','en','zh-Hans']) version[lang]={prompt:prompt[lang],hint:hint[lang],working:working[lang]};
    return draw ? {direct:true,answer,version,draw} : {direct:true,answer,version};
  }
  const locale=k=>k==='en'||k===1?'en':k==='zh-Hans'||k===2?'zh-Hans':'ko';
  // Diagrams contain only GFIELD-authored SVG and never include an answer.
  const figure=(label,content)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 225" role="img" aria-label="'+label+'" style="display:block;width:100%;max-width:440px;height:auto;background:#fff;font:14px system-ui,sans-serif"><title>'+label+'</title>'+content+'</svg>';
  const label=(x,y,t,color='#223947',size=14)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+color+'" font-size="'+size+'">'+t+'</text>';
  const line=(x,y,X,Y,c='#99a9ae',th=1)=>'<line x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+Y+'" stroke="'+c+'" stroke-width="'+th+'"/>';
  function rectangleLines(lang,worked){
    const X=x=>36+20*x,Y=y=>192-20*y;
    let grid='',marks='';
    for(let x=0;x<=14;x++){
      grid+=line(X(x),Y(0),X(x),Y(9),x?'#d7dfe9':'#263b52',x?1:2);
      if(x%2===0)marks+=label(X(x),Y(0)+20,x);
    }
    for(let y=0;y<=9;y++){
      grid+=line(X(0),Y(y),X(14),Y(y),y?'#d7dfe9':'#263b52',y?1:2);
      if(y&&y%2===0)marks+=label(X(0)-16,Y(y)+5,y);
    }
    marks+=label(X(14)+15,Y(0)+4,'x')+label(X(0)-16,Y(9)+3,'y');
    marks+='<rect x="'+X(8)+'" y="'+Y(5)+'" width="80" height="60" fill="#dbeafe" fill-opacity=".65" stroke="#294975" stroke-width="2.5"/>';
    // Show only the given pairs before solving. The extensions and boundary points belong to the worked solution.
    for(const [b,m,color] of [[1,.5,'#086758'],[8,-.5,'#a34218']]){
      const end=worked?14:4;
      marks+=line(X(0),Y(b),X(end),Y(b+m*end),color,2.5);
      for(const x of [0,4])marks+='<circle cx="'+X(x)+'" cy="'+Y(b+m*x)+'" r="4.5" fill="'+color+'" stroke="white"/>';
    }
    if(worked)for(const [x,y] of [[8,5],[8,4],[12,2]]){
      marks+='<circle cx="'+X(x)+'" cy="'+Y(y)+'" r="6" fill="white" stroke="#bd2435" stroke-width="3"/>';
    }
    const title=worked
      ?trio('두 직선과 직사각형의 둘레가 만나는 점','Intersections of the two lines with the rectangle boundary','两条直线与长方形边界的交点')
      :trio('좌표평면 위의 직사각형과 두 직선이 지나는 두 쌍의 점','The rectangle and the two pairs of given points on the coordinate plane','坐标平面上的长方形和已知的两对点');
    return figure(title[locale(lang)],grid+marks);
  }
  function fold(lang){ const l=locale(lang);
    return figure(trio('접은 종이에서 만나는 두 접힌 선과 자르는 선','Two folded edges meeting at the cut corner','两条折边和剪切线')[l],
      '<rect x="88" y="32" width="160" height="160" fill="#f1faf8" stroke="#556d77" stroke-width="2"/>'+
      '<path d="M88 32v160h160" fill="none" stroke="#006c65" stroke-width="4"/>'+
      '<path d="M88 113 141 192" fill="none" stroke="#754b23" stroke-dasharray="6 4" stroke-width="3"/>'+
      '<path d="M82 113h-8v79h8 M88 199v6h53v-6" fill="none" stroke="#536975"/>'+
      label(48,157,'3 cm')+label(116,219,'2 cm'));
  }
  function spiral(lang){const l=locale(lang);let b='';
    for(let y=0;y<5;y++)for(let x=0;x<5;x++){const n=({'2,2':1,'3,2':2,'3,1':3,'2,1':4})[x+','+y];
      b+='<rect x="'+(83+x*39)+'" y="'+(14+y*39)+'" width="39" height="39" fill="'+(x===y?'#dcefeb':'#fff')+'" stroke="#a8b5bb"/>';
      if(n)b+=label(102.5+x*39,40+y*39,n,'#103d47',18);
    }
    return figure(trio('5행 5열의 나선 격자. 왼쪽 위에서 오른쪽 아래로 이은 대각선이 표시되어 있다.','A five-by-five spiral grid with the diagonal from top left to bottom right shaded.','五行五列的螺旋方格，标出左上到右下的对角线。')[l],b);
  }
  function timeline(lang){const l=locale(lang),X=t=>39+t*13.6,Y=h=>179-h*11.7;let b='';
    b+='<rect x="39" y="'+Y(6)+'" width="'+(21*13.6)+'" height="'+(4*11.7)+'" fill="#e0f1ed"/>';
    for(const v of [0,2,4,6,8,10,12])b+=line(X(0),Y(v),X(21),Y(v),'#c9d4d6')+label(24,Y(v)+5,v);
    for(const v of [0,6,10,16,21])b+=line(X(v),Y(0),X(v),Y(12),'#e3e8ea')+label(X(v),201,v);
    b+=line(X(0),Y(0),X(21)+7,Y(0),'#455d67',1.6)+line(X(0),Y(0),X(0),Y(12)-7,'#455d67',1.6);
    let p=[[0,0],[6,12],[10,12],[16,0],[21,5]];
    b+='<polyline points="'+p.map(([t,h])=>X(t)+','+Y(h)).join(' ')+'" fill="none" stroke="#006c65" stroke-width="3" stroke-linejoin="round"/>';
    for(const [t,h] of p)b+='<circle cx="'+X(t)+'" cy="'+Y(h)+'" r="3" fill="#006c65"/>';
    return figure(trio('시간에 따른 높이 그래프. 높이 2 m부터 6 m까지인 구간에 음영이 있다.','Height versus time. The band from 2 m to 6 m is shaded.','高度随时间变化的折线图，2 m 到 6 m 的区间有底色。')[l],
      b+label(36,21,trio('높이 (m)','Height (m)','高度 (m)')[l])+label(183,221,trio('시간 (초)','Time (s)','时间（秒）')[l]));
  }
  root.GFIELDStudy2023Practice = Object.freeze({
    1: {
      direct: true, answer: '16',
      version: {
        ko: {
          prompt: '수민이는 7점짜리 표 5장과 3점짜리 표 1장을 모았어요. 지오는 5점짜리 표 3장과 7점짜리 표 1장을 모았어요. 수민이의 점수는 지오보다 몇 점 더 높은가요?',
          hint: '각자의 점수를 식으로 나타내세요. 표 한 장의 점수에 장수를 곱한 뒤 나머지 표의 점수를 더해요.',
          working: '수민이는 7 × 5 + 3 = 38점, 지오는 5 × 3 + 7 = 22점이에요. 두 점수의 차는 38 − 22 = 16점이에요.'
        },
        en: {
          prompt: 'Mina collects five 7-point tickets and one 3-point ticket. Jo collects three 5-point tickets and one 7-point ticket. How many more points does Mina have than Jo?',
          hint: 'Write an expression for each total. Multiply the value of a ticket by the number of tickets of that value before adding.',
          working: 'Mina has 7 × 5 + 3 = 38 points. Jo has 5 × 3 + 7 = 22 points. The difference is 38 − 22 = 16 points.'
        },
        'zh-Hans': {
          prompt: '小敏有五张 7 分券和一张 3 分券，小安有三张 5 分券和一张 7 分券。小敏比小安多得几分？',
          hint: '先分别列出两人的总分算式。把每张券的分值乘以张数，再加上另一种券的分值。',
          working: '小敏得 7 × 5 + 3 = 38 分，小安得 5 × 3 + 7 = 22 分。小敏多得 38 − 22 = 16 分。'
        }
      }
    },
    2: item('10',
      trio('한 변이 12 cm인 정사각형 종이를 가로와 세로로 한 번씩 반으로 접어요. 두 접힌 선이 만나는 모서리에서 가로로 2 cm 떨어진 점과 세로로 3 cm 떨어진 점을 직선으로 이어 잘라요. 작은 삼각형을 떼고 종이를 모두 펴면 가운데 생긴 구멍의 가로 길이와 세로 길이의 합은 몇 cm인가요?',
        'Fold a 12 cm square sheet in half horizontally, then vertically. At the corner where the two folded edges meet, mark 2 cm along the horizontal fold and 3 cm along the vertical fold. Cut along the segment joining the marks and remove the small triangle. After unfolding the sheet, what is the sum in cm of the width and height of the central hole?',
        '把一张边长 12 cm 的正方形纸横向、纵向各对折一次。从两条折边相交的角出发，在水平折边上量 2 cm，在竖直折边上量 3 cm。沿两点之间的线段剪开，拿掉小三角形。把纸完全展开后，中间的孔的宽和高相加是多少厘米？'),
      trio('접힌 선 하나를 펴면 그 선 반대편에 같은 모양이 비쳐요. 두 선을 차례로 펴 보세요.','Reflect the cut across one fold and then across the other. Which dimension doubles each time?','想象把剪口沿一条折边翻过去，再沿另一条折边翻过去。每次展开时，哪个方向的长度会加倍？'),
      trio('가로로는 가운데에서 왼쪽과 오른쪽으로 2 cm씩 이어져 4 cm예요. 세로로는 위와 아래로 3 cm씩 이어져 6 cm예요. 합은 4 + 6 = 10 cm예요.','The hole extends 2 cm to each side of the centre, so its width is 4 cm. It extends 3 cm above and below the centre, so its height is 6 cm. Their sum is 10 cm.','孔从中心向左、右各延伸 2 cm，宽为 4 cm；向上、下各延伸 3 cm，高为 6 cm。两者的和是 10 cm。'),fold),
    3: item('44',
      trio('장난감 자동차의 남은 충전량을 R = B − 0.6t로 계산해요. B는 처음 충전량(%), t는 달린 시간(분)이에요. 54%에서 출발해 17분 달렸을 때, 남은 충전량을 정수로 반올림하면 몇 %인가요?',
        'A toy car model gives its remaining charge as R = B − 0.6t, where B is its starting charge in percent and t is the time driven in minutes. If it starts at 54% and drives for 17 minutes, what is R rounded to the nearest whole percent?',
        '玩具车的剩余电量按 R = B − 0.6t 计算。B 是起始电量的百分数，t 是行驶的分钟数。从 54% 的电量开始行驶 17 分钟，剩余电量四舍五入到最接近的整数百分比是多少？'),
      trio('B와 t 자리에 값을 넣고 곱셈부터 계산하세요.','Substitute both values and multiply before subtracting.','代入 B 和 t 的值，先算乘法。'),
      trio('0.6 × 17 = 10.2이므로 R = 54 − 10.2 = 43.8이에요. 정수로 반올림하면 44%예요.','Multiplying gives 0.6 × 17 = 10.2. The remaining charge is 54 − 10.2 = 43.8%, which rounds to 44%.','0.6 × 17 = 10.2，所以剩余电量为 54 − 10.2 = 43.8%，四舍五入得 44%。')),
    4: item('2',
      trio('5 × 5 격자의 가운데에 1을 쓰고 오른쪽, 위, 왼쪽, 아래로 방향을 돌려 가며 25까지 써요. 이동하는 칸 수는 1, 1, 2, 2, 3, 3, …이에요. 왼쪽 위에서 오른쪽 아래까지의 대각선 다섯 칸에 소수는 몇 개 있나요?',
        'Write 1 in the centre of a 5 by 5 grid. Continue to 25 by stepping right, up, left and down in turn, taking 1, 1, 2, 2, 3, 3, … steps in successive directions. How many primes lie on the diagonal from the top left to the bottom right?',
        '在五行五列方格的正中央写 1，依次向右、上、左、下转弯，连续写到 25。各段的步数依次是 1、1、2、2、3、3……。从左上角到右下角的五个数中，有几个是质数？'),
      trio('먼저 가운데 3 × 3 칸을 채운 뒤 바깥 한 겹을 채워 보세요.','Fill the inner 3 by 3 square first, then trace the outer ring.','先填好中间的三行三列，再绕外圈填完。'),
      trio('가운데 3 × 3 칸에서 대각선 수는 5, 1, 9예요. 바깥까지 채우면 왼쪽 위는 17, 오른쪽 아래는 25예요. 1은 소수가 아니고 9와 25는 제곱수이므로, 소수는 17과 5 두 개예요.','The inner diagonal entries are 5, 1 and 9. Completing the outer ring adds 17 at the top left and 25 at the bottom right. Of these five numbers only 17 and 5 are prime.','中间三行三列的对角线上是 5、1、9。填完外圈，左上角是 17，右下角是 25。1 不是质数，9 和 25 都是合数，所以只有 17 和 5 这两个质数。'),spiral),
    5: item('300',
      trio('상자에서 구슬 45개를 꺼내 보니 파란 구슬이 12개였어요. 상자 전체에서도 파란 구슬의 비율이 같고 파란 구슬이 모두 80개라면, 상자에 원래 들어 있던 구슬은 모두 몇 개인가요?',
        'Of 45 beads sampled from a box, 12 are blue. Assume the same proportion of all the beads in the box are blue. If the box originally held 80 blue beads, how many beads did it hold altogether?',
        '从盒子里抽出 45 颗珠子，其中 12 颗是蓝色的。假设整盒蓝色珠子所占的比例与样本相同。盒子里原有 80 颗蓝色珠子，原有的珠子一共有几颗？'),
      trio('파란 구슬 수와 전체 구슬 수의 비 12 : 45를 간단히 나타내세요.','Simplify the ratio of blue beads to total beads, 12 to 45.','先把蓝色珠子数与珠子总数的比 12 : 45 化简。'),
      trio('파란 구슬 수와 전체 구슬 수의 비는 4 : 15예요. 파란 구슬 80개는 4개의 20배이므로 전체 구슬 수는 15 × 20 = 300개예요.','The blue-to-total ratio is 4 to 15. Since 80 is 20 times 4, the total is 20 × 15 = 300 beads.','蓝色珠子数与总数的比为 4 : 15。80 是 4 的 20 倍，因此总数为 15 × 20 = 300 颗。')),
    6: item('81',
      trio('0, 2, 3, 4를 한 번씩 써서 aᵇ × cᵈ의 a, b, c, d에 넣어요. 만들 수 있는 가장 큰 값은 얼마인가요?',
        'Assign the digits 0, 2, 3 and 4 to a, b, c and d, using each digit once. What is the greatest possible value of aᵇ × cᵈ?',
        '把 0、2、3、4 分别填入 a、b、c、d，每个数字用一次。aᵇ × cᵈ 的最大值是多少？'),
      trio('0을 밑에 놓을 때와 지수에 놓을 때를 나누어 보세요.','Compare using 0 as a base with using it as an exponent.','分别考虑 0 作底数和作指数的情况。'),
      trio('0을 밑에 놓으면 곱은 0이에요. 지수에 놓으면 그 거듭제곱은 1이므로 다른 쪽을 최대화해요. 밑이 2, 3, 4일 때 가능한 최댓값은 차례로 2⁴ = 16, 3⁴ = 81, 4³ = 64예요. 따라서 3⁴ × 2⁰ = 81이 가장 커요.','A zero base gives a product of 0. A zero exponent gives a factor of 1. For the remaining power, the greatest possible values with bases 2, 3 and 4 are respectively 2⁴ = 16, 3⁴ = 81 and 4³ = 64. Thus 3⁴ × 2⁰ = 81 is maximal.','若 0 作底数，乘积为 0。若 0 作指数，这一项等于 1，只需让另一项尽量大。另一项以 2、3、4 为底数时，能取到的最大值分别是 2⁴ = 16、3⁴ = 81、4³ = 64。最大乘积是 3⁴ × 2⁰ = 81。')),
    7: {
      direct: true, answer: '3', draw: rectangleLines,
      version: {
        ko: {
          prompt: '좌표평면에서 네 변이 좌표축과 평행한 직사각형의 마주 보는 두 꼭짓점은 (8, 2)와 (12, 5)예요. 한 직선은 (0, 1)과 (4, 3)을 지나고, 다른 직선은 (0, 8)과 (4, 6)을 지나요. 직사각형의 둘레 위에 있으면서 두 직선 중 적어도 하나에 속하는 점은 모두 몇 개인가요?',
          hint: '직사각형은 x가 8부터 12까지, y가 2부터 5까지인 곳에 있어요. 두 직선에서 x가 8일 때와 12일 때의 높이를 각각 구해 보세요.',
          working: '첫째 직선에서는 x가 4만큼 늘 때 y가 2만큼 늘어요. x가 8일 때 y는 5이고 이후에는 5보다 크므로 (8, 5)에서만 만나요. 둘째 직선에서는 x가 4만큼 늘 때 y가 2만큼 줄어요. 왼쪽 변에서 (8, 4), 오른쪽 아래 꼭짓점에서 (12, 2)를 지나고, 그 사이는 직사각형 내부에 있어요. 서로 다른 점은 모두 3개예요.'
        },
        en: {
          prompt: 'A rectangle with sides parallel to the coordinate axes has opposite vertices (8, 2) and (12, 5). One line passes through (0, 1) and (4, 3). Another passes through (0, 8) and (4, 6). How many distinct points on the boundary of the rectangle lie on at least one of these lines?',
          hint: 'The rectangle runs from x = 8 to x = 12 and from y = 2 to y = 5. Find the height of each line at the left and right sides.',
          working: 'The first line rises 2 units for every 4 units to the right. At x = 8 its height is 5, and it rises above the rectangle from there. It touches only (8, 5). The second line falls 2 units for every 4 units to the right. It enters at (8, 4) and exits at (12, 2), passing through the interior between them. That gives 3 distinct boundary points.'
        },
        'zh-Hans': {
          prompt: '在坐标平面上，一个长方形的各边分别与坐标轴平行，一对对角顶点为 (8, 2) 和 (12, 5)。一条直线经过 (0, 1) 和 (4, 3)，另一条直线经过 (0, 8) 和 (4, 6)。长方形边界上共有多少个不同的点落在这两条直线中的至少一条上？',
          hint: '长方形的横坐标从 8 到 12，纵坐标从 2 到 5。分别求出每条直线在左边和右边所对应的纵坐标。',
          working: '沿第一条直线向右走 4 个单位，就上升 2 个单位。横坐标为 8 时，纵坐标为 5，继续向右就高出长方形。因此它只经过边界点 (8, 5)。沿第二条直线向右走 4 个单位，就下降 2 个单位。它从 (8, 4) 进入长方形，从 (12, 2) 离开，中间的部分在长方形内部。共有 3 个不同的边界点。'
        }
      }
    },
    8: item('5',
      trio('네 학생이 매 라운드에 두 명씩 짝지어 두 경기를 하고, 무승부는 없어요. 네 라운드의 결과를 순서대로 승리는 1, 패배는 0으로 적었어요. 가의 기록은 1010, 나는 0110, 다는 0101이에요. 라가 이긴 라운드 번호를 모두 더하면 얼마인가요?',
        'Four players play two matches per round, with each player playing once and no draws. The records for four rounds are 1010 for Ava, 0110 for Bo and 0101 for Cal, where 1 means a win and 0 a loss. Add the numbers of the rounds in which the fourth player wins.',
        '四位选手每轮两两配对，每人打一场，两场比赛都没有平局。用 1 表示胜、0 表示负，依次记录四轮结果。甲的记录是 1010，乙是 0110，丙是 0101。把丁获胜的轮次编号全部相加，和是多少？'),
      trio('한 라운드에 승자는 두 명이에요. 세 사람의 기록을 세로로 맞춰 한 자리씩 비교하세요.','There must be two winners per round. Line up the three records and compare one column at a time.','每轮有两位胜者。把三人的记录对齐，逐列比较。'),
      trio('세 사람의 승수는 라운드별로 1, 2, 2, 1이에요. 매번 승자가 두 명이 되려면 라는 1라운드와 4라운드에서 이겨야 해요. 두 번호의 합은 1 + 4 = 5예요.','The three known players have 1, 2, 2 and 1 wins by round. To make two wins in each round, the fourth player wins rounds 1 and 4. Their numbers add to 5.','前三人在四轮中的胜场数依次是 1、2、2、1。每轮都要有两位胜者，因此丁在第 1 和第 4 轮获胜。轮次编号之和为 1 + 4 = 5。')),
    9: item('7',
      trio('승강기의 (시간(초), 높이(m))를 차례대로 적으면 (0, 0), (6, 12), (10, 12), (16, 0), (21, 5)예요. 이 점들을 선분으로 이어 그린 그래프에서 높이가 2 m 이상 6 m 이하인 시간은 모두 몇 초인가요?',
        'A lift’s height graph joins these (time in seconds, height in metres) points with straight segments in order: (0, 0), (6, 12), (10, 12), (16, 0), (21, 5). For how many seconds altogether is its height between 2 m and 6 m, inclusive?',
        '升降机的高度图把以下各点按顺序用线段连接：(0, 0)、(6, 12)、(10, 12)、(16, 0)、(21, 5)。每个点的第一个数是时间（秒），第二个数是高度（米）。升降机的高度在 2 米至 6 米之间（包括两端）的时间共有多少秒？'),
      trio('높이 2 m와 6 m에 수평선을 그어 보세요. 두 선 사이에 있는 동안의 시간만 가로축에서 읽어요.','Draw horizontal lines at 2 m and 6 m. Read the time intervals in the band from the horizontal axis.','在 2 米、6 米处分别画水平线。沿横轴读出折线处于这两条水平线之间的时间段。'),
      trio('처음 올라갈 때는 1초부터 3초까지 2초, 내려올 때는 13초부터 15초까지 2초예요. 마지막에는 18초에 2 m를 지나 21초에 5 m로 끝나므로 3초예요. 합하면 2 + 2 + 3 = 7초예요.','On the first ascent the lift is in the band from 1 to 3 seconds, and on the descent from 13 to 15 seconds. On the last ascent it enters at 18 seconds and finishes within the band at 21 seconds. The total is 2 + 2 + 3 = 7 seconds.','首次上升时从第 1 秒到第 3 秒，共 2 秒；下降时从第 13 秒到第 15 秒，共 2 秒。最后一段从第 18 秒起进入这个高度范围，到第 21 秒结束，共 3 秒。合计 2 + 2 + 3 = 7 秒。'),timeline)
  });
})(sets);
// GFIELD-authored practice, independently paired with the method in each 2023 AMC 8 item.
// Reference paper: https://live.poshenloh.com/images/past-contests/pdf/amc8-2023-exam.pdf
(function(root){
  'use strict';
  const rows={};
  function pair(n,answer,ko,en,zh){
    const version={};[ko,en,zh].forEach(([prompt,hint,working],i)=>{version[['ko','en','zh-Hans'][i]]=Object.freeze({prompt,hint,working});});
    rows[n]=Object.freeze({direct:true,answer,version:Object.freeze(version)});
  }
  pair(10,'3/8',
    ['물감 한 통에서 첫날에는 전체의 1/6을 썼어요. 둘째 날에는 남은 양의 2/5를, 셋째 날에는 그때 남은 양의 1/4을 썼어요. 사흘 뒤 남은 물감은 처음 양의 얼마인가요? 기약분수로 나타내세요.',
     '날마다 사용한 비율을 1에서 빼면 그날 남긴 비율을 구할 수 있어요.',
     '첫날 남은 양은 처음의 5/6이에요. 둘째 날에는 그중 3/5가 남으므로 처음 양의 1/2이 남아요. 셋째 날에는 그중 3/4가 남아요. 따라서 처음 양의 1/2 × 3/4 = 3/8이 남아요.'],
    ['On Monday an artist uses 1/6 of a tin of paint. On Tuesday she uses 2/5 of what remains, and on Wednesday she uses 1/4 of what remains then. What fraction of the original paint is left? Give your answer in simplest form.',
     'For each day, subtract the fraction used from 1 to find the fraction kept.',
     'Monday leaves 5/6 of the original paint. Tuesday leaves 3/5 of that, or 1/2 of the original paint. Wednesday leaves 3/4 of that half, so the final fraction is 1/2 × 3/4 = 3/8.'],
    ['美术老师第一天用了一罐颜料的 1/6，第二天用了剩余颜料的 2/5，第三天又用了当时剩余颜料的 1/4。三天后剩下的颜料是原有颜料的几分之几？用最简分数表示。',
     '用 1 减去每天用掉的分率，就得到当天保留下来的分率。',
     '第一天剩下原有颜料的 5/6。第二天保留其中的 3/5，所以剩下原有颜料的 1/2。第三天保留这一半的 3/4，最后剩下原有颜料的 1/2 × 3/4 = 3/8。']);
  pair(11,'12000',
    ['탐사선이 10주 동안 20,280,000 km를 이동했어요. 평균 속력을 km/h로 구한 뒤, 가장 가까운 1,000의 배수로 반올림하면 얼마인가요?',
     '10주를 시간으로 바꾸세요. 평균 속력은 전체 거리를 전체 시간으로 나눈 값이에요.',
     '10주는 10 × 7 × 24 = 1,680시간이에요. 20,280,000을 1,680으로 나누면 약 12,071 km/h예요. 천의 자리까지 반올림하면 12,000 km/h예요.'],
    ['A probe travels 20,280,000 km in 10 weeks. What is its average speed in kilometres per hour, rounded to the nearest thousand?',
     'Convert the ten weeks to hours. Average speed is total distance divided by total time.',
     'Ten weeks is 10 × 7 × 24 = 1,680 hours. Dividing 20,280,000 by 1,680 gives about 12,071 km/h, which rounds to 12,000 km/h.'],
    ['一艘探测器在 10 周内飞行了 20,280,000 千米。它的平均速度是多少千米每小时？把答案取近似值至千位。',
     '先把 10 周换算成小时，再用总路程除以总时间。',
     '10 周共有 10 × 7 × 24 = 1,680 小时。20,280,000 除以 1,680 约等于 12,071。取近似值至千位，平均速度约为每小时 12,000 千米。']);
  pair(12,'31/100',
    ['지름이 20 cm인 원판 안에 지름이 12 cm인 원을 칠했어요. 칠한 원 안에서 지름이 4 cm인 원 두 개의 색을 지웠어요. 처음 칠한 원 바깥쪽에는 지름이 2 cm인 원 세 개를 더 칠했어요. 작은 원들은 모두 원판 안에 있고 서로 겹치지 않아요. 칠한 부분은 원판 넓이의 얼마인가요? 기약분수로 나타내세요.',
     '지름의 절반이 반지름이에요. 처음 칠한 넓이에서 지운 넓이를 뺀 뒤 새로 칠한 넓이를 더하세요.',
     '원판의 넓이는 100π cm²예요. 칠한 넓이는 36π − 2 × 4π + 3 × π = 31π cm²예요. 두 넓이의 비는 31/100이에요.'],
    ['On a circular panel 20 cm across, paint a disk 12 cm in diameter. Erase the paint from two disks of diameter 4 cm inside it. Paint three disks of diameter 2 cm elsewhere on the panel, outside the first painted disk. All the small disks are disjoint and lie fully on the panel. What fraction of the panel is painted? Give your answer in simplest form.',
     'Halve each diameter to get its radius. Subtract the erased areas and add the new painted areas.',
     'The panel has area 100π cm². The painted area is 36π − 2 × 4π + 3 × π = 31π cm². The painted fraction is 31/100.'],
    ['在一个直径为 20 cm 的圆盘内，先给一个直径为 12 cm 的圆着色，再从中擦去两个直径均为 4 cm 的圆内的颜色。在最初着色的圆外，另给三个直径均为 2 cm 的圆着色。小圆都在圆盘内，彼此不重叠。着色部分占圆盘面积的几分之几？用最简分数表示。',
     '半径是直径的一半。从最初着色的面积中减去擦掉的部分，再加上后来着色的部分。',
     '圆盘的面积是 100π 平方厘米。着色面积是 36π − 2 × 4π + 3 × π = 31π 平方厘米，所以着色部分占圆盘面积的 31/100。']);
  pair(13,'70',
    ['산책로의 두 끝점 사이에 깃발 4개를 세워 길을 똑같이 다섯 구간으로 나누었어요. 같은 산책로에 표지판 6개를 세워 똑같이 일곱 구간으로 나누었어요. 출발점에서 세 번째 깃발은 네 번째 표지판보다 2 km 더 멀리 있어요. 산책로의 길이는 몇 km인가요?',
     '길 전체를 1로 보고, 두 지점이 출발점에서 전체 길이의 얼마만큼 떨어져 있는지 비교하세요.',
     '세 번째 깃발은 전체 길이의 3/5 지점, 네 번째 표지판은 4/7 지점에 있어요. 차는 21/35 − 20/35 = 1/35이에요. 전체 길이의 1/35이 2 km이므로 전체는 70 km예요.'],
    ['Four flags divide a trail into five equal sections. Six signs divide the same trail into seven equal sections. From the start, the third flag lies 2 km farther along than the fourth sign. How many kilometres long is the trail?',
     'Write each position as a fraction of the whole trail. Compare the two fractions.',
     'The third flag is 3/5 of the way along the trail and the fourth sign is 4/7 of the way along. Their difference is 21/35 − 20/35 = 1/35. If 1/35 of the trail is 2 km, the trail is 70 km long.'],
    ['四面旗子把一条步道平均分成五段，六块路牌把同一条步道平均分成七段。从起点数起，第三面旗子比第四块路牌离起点远 2 千米。步道全长多少千米？',
     '把两个位置分别表示为全长的几分之几，再求两者之差。',
     '第三面旗子距起点的路程占全长的 3/5，第四块路牌则占 4/7。两者相差全长的 21/35 − 20/35 = 1/35。全长的 1/35 是 2 千米，因此全长为 70 千米。']);
  pair(14,'31',
    ['2점, 5점, 10점짜리 교환권이 각각 12장씩 있어요. 정확히 167점을 내는 데 쓸 수 있는 교환권은 최대 몇 장인가요?',
     '36장을 모두 쓸 때의 점수를 먼저 구하세요. 아주 적은 수의 교환권을 빼서 167점을 만들 수 있을까요?',
     '모두 합하면 12 × (2 + 5 + 10) = 204점이므로 37점을 빼야 해요. 세 장으로는 최대 30점이에요. 네 장의 합은 모두 10점권이면 40점이고, 한 장이라도 5점권이나 2점권이면 35점 이하예요. 다섯 장으로는 10 + 10 + 10 + 5 + 2 = 37점이 되므로 최대 36 − 5 = 31장을 써요.'],
    ['There are twelve vouchers of each value: 2 points, 5 points and 10 points. What is the greatest number of vouchers you can spend to pay exactly 167 points?',
     'Find the value of all 36 vouchers. How few can you leave out to reach 167?',
     'All the vouchers total 12 × (2 + 5 + 10) = 204 points, so leave out 37 points. Three vouchers total at most 30. Four 10-point vouchers total 40, and any other four total at most 35. Five vouchers can total 37 because 10 + 10 + 10 + 5 + 2 = 37. The maximum number spent is 36 − 5 = 31.'],
    ['有三种积分券，面值分别是 2 分、5 分和 10 分，每种各有 12 张。要恰好付出 167 分，最多可以用多少张积分券？',
     '先算出全部 36 张券的总分。要使付出的券最多，应尽量少留下几张。',
     '总分是 12 × (2 + 5 + 10) = 204，所以须留下 37 分。三张券最多 30 分。四张券如果全是 10 分券，总共 40 分，否则最多 35 分。留下五张券可以恰好凑出 10 + 10 + 10 + 5 + 2 = 37 分，所以最多可以用 36 − 5 = 31 张。']);
  pair(15,'8',
    ['집에서 도서관까지 평소 걷는 길은 2.4 km이고, 길이가 같은 12구간으로 나뉘어요. 평소에는 한 구간을 2분에 걸어요. 오늘은 처음 여섯 구간을 평소 속력으로 걷고 나니 길이 막혀 한 구간 대신 세 구간을 걸어야 했어요. 평소와 같은 시각에 도착하려면 그때부터 평균 몇 km/h로 걸어야 하나요?',
     '남은 시간은 평소 남은 여섯 구간을 걷는 시간이에요. 우회하면 남은 거리는 얼마나 늘어날까요?',
     '한 구간은 2.4 ÷ 12 = 0.2 km이고, 남은 시간은 6 × 2 = 12분, 즉 0.2시간이에요. 우회하면 남은 길은 6 − 1 + 3 = 8구간이므로 1.6 km예요. 필요한 속력은 1.6 ÷ 0.2 = 8 km/h예요.'],
    ['The usual 2.4 km walk to a library follows 12 blocks of equal length and takes 2 minutes per block. After walking the first six blocks at the usual pace, a walker has to go three blocks around a closure in place of one block. At what average speed, in km/h, must the walker cover the rest of the trip to arrive at the usual time?',
     'The time left is the usual time for six blocks. How far must the walker travel with the detour?',
     'Each block is 2.4 ÷ 12 = 0.2 km. The remaining time is 6 × 2 = 12 minutes, or 0.2 hours. The detour leaves 6 − 1 + 3 = 8 blocks, or 1.6 km, to walk. The required speed is 1.6 ÷ 0.2 = 8 km/h.'],
    ['从家到图书馆的常用路线长 2.4 千米，分为 12 段相等的路程。平时走每一段用 2 分钟。今天按平时的速度走完前六段后，原来的一段路封闭了，需要改走同样长度的三段路。若要按时到达，余下路程所需的平均速度是多少千米每小时？',
     '剩余的时间和平时走六段路的时间相同。绕道后，剩余路程增加了多少？',
     '每段长 2.4 ÷ 12 = 0.2 千米，剩下 6 × 2 = 12 分钟，也就是 0.2 小时。绕道后还要走 6 − 1 + 3 = 8 段，共 1.6 千米。所需的平均速度是 1.6 ÷ 0.2 = 8 千米每小时。']);
  pair(16,'66',
    ['14행 14열의 표에 A, B, C를 적어요. 첫째 행은 A, B, C를, 둘째 행은 B, C, A를, 셋째 행은 C, A, B를 왼쪽부터 반복해요. 넷째 행부터는 이 세 행의 규칙을 차례로 되풀이해요. 표 전체에 B가 몇 개 있나요?',
     '세 행을 묶어 한 열을 보면 B가 몇 개 있나요? 마지막 두 행은 따로 세어 보세요.',
     '세 행마다 각 열에 B가 한 개씩이므로 처음 12행에는 B가 4 × 14 = 56개 있어요. 13행에서는 2, 5, 8, 11, 14열에, 14행에서는 1, 4, 7, 10, 13열에 B가 있어요. 모두 56 + 5 + 5 = 66개예요.'],
    ['Fill a table with 14 rows and 14 columns. From left to right, the first row repeats A, B, C. The second repeats B, C, A, and the third repeats C, A, B. Repeat this three-row pattern down the table. How many cells contain B?',
     'In each column, count B in a group of three rows. Handle the last two rows separately.',
     'Each group of three rows has one B in each column. The first 12 rows therefore contain 4 × 14 = 56 copies of B. Row 13 has B in columns 2, 5, 8, 11 and 14. Row 14 has B in columns 1, 4, 7, 10 and 13. The total is 56 + 5 + 5 = 66.'],
    ['在一个 14 行 14 列的表中填写字母。第一行从左到右重复 A、B、C，第二行重复 B、C、A，第三行重复 C、A、B。从第四行开始，按这三行的规律循环填写。整张表中共有多少个 B？',
     '观察同一列的连续三行中有几个 B，再单独计算最后两行。',
     '每三行中，每一列恰好有一个 B。因此前 12 行共有 4 × 14 = 56 个 B。第 13 行的 B 在第 2、5、8、11、14 列，第 14 行的 B 在第 1、4、7、10、13 列。总数为 56 + 5 + 5 = 66。']);
  pair(17,'6',
    ['정팔면체의 전개도에서 정삼각형 네 개가 한 꼭짓점 둘레에 부채처럼 차례로 붙어 있어요. 이 면에 순서대로 1, 2, 3, 4를 써요. 각 면에서 공통 꼭짓점과 마주 보는 변에 정삼각형을 하나씩 붙이고, 순서대로 7, 5, 8, 6을 써요. 접었을 때 7번 면과 변을 공유하는 세 면 중 두 개는 1번과 5번이에요. 나머지 면의 번호는 무엇인가요?',
     '네 면이 위쪽 꼭짓점 둘레를 닫으면 첫 번째 면의 옆에 마지막 면이 와요. 아래쪽 네 면의 순서도 따라가 보세요.',
     '접으면 위쪽의 1, 2, 3, 4번 면이 이 순서로 꼭짓점을 한 바퀴 둘러싸요. 그 아래에서 7, 5, 8, 6번 면도 같은 순서로 한 바퀴를 이루어요. 7번 면은 위로 1번 면, 양옆으로 5번 면과 6번 면에 닿으므로 답은 6이에요.'],
    ['In a net of a regular octahedron, four equilateral triangles form a flat fan around one shared vertex. Label them 1, 2, 3 and 4 in order. Attach one more triangle to the edge opposite the shared vertex on each of these four faces. Label the attached triangles 7, 5, 8 and 6, respectively. After folding, face 7 shares edges with faces 1 and 5. What is the label of the third face that shares an edge with face 7?',
     'When the fan closes around the top vertex, its first and last faces meet. Follow the order of the four lower faces as well.',
     'Around the top vertex the faces run 1, 2, 3, 4 in a cycle. Their attached faces form the lower half in the cyclic order 7, 5, 8, 6. Face 7 touches face 1 above and faces 5 and 6 along its other edges. The missing label is 6.'],
    ['在正八面体的一个展开图中，四个正三角形围绕同一个顶点，依次连接成扇形，编号依次为 1、2、3、4。在每个三角形与这个公共顶点相对的边上再接一个正三角形，依次编号为 7、5、8、6。折起后，7 号面与 1 号面和 5 号面各有一条公共边。与 7 号面有公共边的第三个面的编号是多少？',
     '合起扇形时，第一个面和最后一个面会在上方顶点处相接。再跟着顺序观察下方四个面。',
     '上方四个面绕顶点依次为 1、2、3、4，首尾相接。与它们相连的下方四个面也依次围成一圈，顺序为 7、5、8、6。因此 7 号面的上方是 1 号面，两侧分别是 5 号面和 6 号面，所求编号为 6。']);
  const local=(lang,ko,en,zh)=>lang==='en'?en:lang==='zh-Hans'?zh:ko;
  function diagram(label,desc,content,box){
    return '<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+label+'" viewBox="'+box+'" style="display:block;width:100%;max-width:540px;height:auto;margin:0 auto"><title>'+label+'</title><desc>'+desc+'</desc>'+content+'</svg>';
  }
  function panel(lang,worked){
    const label=local(lang,'원판 안에 색칠한 원','Painted regions on the panel','圆盘内的着色部分');
    const desc=local(lang,'지름이 12 cm인 칠한 원 안에는 지름 4 cm인 흰 원 두 개가 있고, 그 밖에는 지름 2 cm인 칠한 원 세 개가 있어요. 원판의 지름은 20 cm예요.','The 20 cm panel contains a painted 12 cm disk with two unpainted 4 cm disks inside. Three painted 2 cm disks lie outside the 12 cm disk.','圆盘直径为 20 cm。直径 12 cm 的着色圆内有两个直径 4 cm 的白圆，着色圆外另有三个直径 2 cm 的着色小圆。');
    // One centimetre on the panel is 7.2 drawing units. All small disks are disjoint.
    const blue='#567b9d',ink='#29435b', circle=(x,y,r,fill)=>'<circle cx="'+(100+x*7.2)+'" cy="'+(92+y*7.2)+'" r="'+r*7.2+'" fill="'+fill+'" stroke="'+ink+'" stroke-width="1.45"/>';
    const labels=lang==='en'?['Panel','First disk','Erased disks','Added disks']:lang==='zh-Hans'?['整个圆盘','最初着色的圆','擦掉的圆','新着色的圆']:['원판','처음 칠한 원','색을 지운 원','새로 칠한 원'];
    const values=worked?['100π cm²','36π cm²','2 × 4π cm²','3 × π cm²']:['⌀ 20 cm','⌀ 12 cm','2 × ⌀ 4 cm','3 × ⌀ 2 cm'];
    let body=circle(0,0,10,'#fff')+circle(-3,0,6,blue)+circle(-6,0,2,'white')+circle(-1,0,2,'white');
    for(const [x,y] of [[5,-3],[7,0],[5,3]])body+=circle(x,y,1,blue);
    const fills=['#fff',blue,'#fff',blue];
    labels.forEach((lab,i)=>{const y=26+42*i;body+='<rect x="190" y="'+y+'" width="12" height="12" rx="2" fill="'+fills[i]+'" stroke="'+ink+'"/><text x="210" y="'+(y+10)+'" fill="'+ink+'" font-family="sans-serif" font-size="13">'+lab+'</text><text x="210" y="'+(y+28)+'" fill="'+ink+'" font-family="sans-serif" font-size="15" font-weight="600">'+values[i]+'</text>';});
    return diagram(label,desc,body,'0 0 345 188');
  }
  function net(lang,worked){
    const label=local(lang,'정팔면체의 전개도','Net of the octahedron','正八面体的展开图');
    const desc=local(lang,'공통 꼭짓점을 중심으로 1, 2, 3, 4번 면이 차례로 있고 그 바깥 변에 7, 5, 8, 6번 면이 각각 이어져요.','Faces 1, 2, 3 and 4 form a fan around one vertex. Their outer edges carry faces 7, 5, 8 and 6, in that order.','1、2、3、4 号面依次围绕同一个顶点，其外边分别与 7、5、8、6 号面相连。');
    const O=[157,132],side=61;
    const v=Array.from({length:5},(_,i)=>[O[0]+side*Math.cos(i*Math.PI/3),O[1]-side*Math.sin(i*Math.PI/3)]);
    const tip=v.slice(0,4).map((p,i)=>[p[0]+v[i+1][0]-O[0],p[1]+v[i+1][1]-O[1]]);
    let shapes='',numbers='';const bottom=[7,5,8,6];
    const tri=(points,n,fill)=>{
      shapes+='<polygon points="'+points.map(q=>q.map(x=>x.toFixed(2)).join(',')).join(' ')+'" fill="'+fill+'" stroke="#314c65" stroke-width="1.6" stroke-linejoin="round"/>';
      const [x,y]=[0,1].map(z=>points.reduce((a,p)=>a+p[z],0)/3);
      numbers+='<text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="600" fill="#1d344b">'+n+'</text>';
    };
    for(let i=0;i<4;i++){
      tri([O,v[i],v[i+1]],i+1,'#e2ecf3');
      tri([v[i],tip[i],v[i+1]],bottom[i],worked&&[0,3].includes(i)?'#d3eade':'#fff');
    }
    let edges='';if(worked){
      const seg=(a,b)=>'<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="#18633a" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="6 4"/>';
      edges=seg(v[0],tip[0])+seg(v[4],tip[3]);
      const key=local(lang,'접으면 두 점선이 만나요.','The dashed edges meet when folded.','折起后，两条虚线边重合。');
      edges+='<text x="157" y="213" fill="#22513b" font-size="13" font-family="sans-serif" text-anchor="middle">'+key+'</text>';
    }
    return diagram(label,desc,shapes+edges+numbers,'45 12 231 '+(worked?'215':'184'));
  }
  rows[12]=Object.freeze({...rows[12],draw:panel});
  rows[17]=Object.freeze({...rows[17],draw:net});
  root.GFIELDStudy2023Middle=Object.freeze(rows);
})(sets);
// Original practice paired by the mathematical reasoning in the 2023 AMC 8, questions 18–25.
// Source for review: GFIELDAMCOriginalPaperLibrary.problemRoute('amc8', 2023, '', number).
(function (root) {
  'use strict';
  const rows = {};
  const ink = '#243c48', accent = '#08746d', fill = '#cde8e4';
  const language = (lang, values) => values[lang === 'en' ? 1 : lang === 'zh-Hans' ? 2 : 0];
  // Diagram text is static, authored content; no external images or student markup.
  const chart = (alt, body) => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 228" role="img" aria-label="'+alt+'" style="display:block;width:100%;max-width:480px;height:auto;background:#fff;font:15px system-ui,sans-serif"><title>'+alt+'</title>'+body+'</svg>';
  const stroke = (d, colour=ink, width=2) => '<path d="'+d+'" fill="none" stroke="'+colour+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round"/>';
  const shape = (d, colour) => '<path d="'+d+'" fill="'+colour+'"/>';
  const textAt = (x,y,v,size=15,colour=ink) => '<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'" fill="'+colour+'">'+v+'</text>';
  const arrow = (x,y,X,Y,colour=accent) => {
    const a=Math.atan2(Y-y,X-x), k=8;
    return stroke('M'+x+' '+y+'L'+X+' '+Y+'M'+(X-k*Math.cos(a-.54))+' '+(Y-k*Math.sin(a-.54))+'L'+X+' '+Y+'L'+(X-k*Math.cos(a+.54))+' '+(Y-k*Math.sin(a+.54)),colour);
  };
  const diagrams = {
    19(lang, worked) {
      const alt=language(lang,['같은 중심의 두 정사각형에서 변의 길이는 각각 5k와 3k이고, 아래 사다리꼴이 표시되어 있습니다.','Two concentric squares of side lengths 5k and 3k with the lower of four congruent trapezoids shaded.','两个同心正方形的边长分别为 5k 和 3k，四个全等梯形中的下方梯形已涂色。']);
      let body=shape('M120 200L300 200L264 164L156 164Z',fill);
      if(worked)body+=shape('M156 56h108v108H156Z','#f5edd3');
      body+=stroke('M120 20h180v180H120ZM156 56h108v108H156ZM120 20l36 36M300 20l-36 36M300 200l-36 -36M120 200l36 -36');
      body+=textAt(210,15,'5k')+textAt(210,77,'3k');
      if(worked)body+=textAt(210,120,'(3k)²',19)+textAt(210,189,language(lang,['한 부분','one part','一份']),13);
      return chart(alt,body);
    },
    23(lang, worked) {
      const alt=language(lang,['2행 3열의 격자에 내부 교점 P와 Q가 표시되어 있습니다. 오른쪽 작은 칸은 가능한 네 화살표 방향을 보여 줍니다.','A two-row, three-column grid with interior vertices P and Q. The separate cell shows the four possible arrow directions.','两行三列的方格图中，P 和 Q 是两个内部格点。右边另一个小方格标出箭头的四种可能方向。']);
      let body=stroke('M32 47h183v122H32ZM93 47v122M154 47v122M32 108h183');
      [93,154].forEach((x,i)=>{body+='<circle cx="'+x+'" cy="108" r="4.5" fill="'+accent+'"/>'+textAt(x+12,100,i?'Q':'P',17);});
      if(worked){for(const x of [62.5,123.5])for(const y of [77.5,138.5])body+=arrow(x,y,93+(x<93?-4:4),108+(y<108?-4:4));}
      body+=stroke('M295 70h74v74h-74Z');
      for(const x of [301,363])for(const y of [76,138])body+=arrow(332,107,x,y,ink);
      body+=textAt(332,180,language(lang,['가능한 네 방향','Four possible directions','四种可能方向']),14);
      return chart(alt,body);
    },
    24(lang, worked) {
      const alt=language(lang,['첫째 삼각형은 높이 10 cm인 윗부분을 남기고 아래를 색칠했습니다. 둘째는 높이 4 cm인 아랫부분을 남기고 위를 색칠했습니다.','The first triangle has its lower portion shaded and an unshaded top of height 10 cm. The second has its top shaded and an unshaded lower portion of height 4 cm.','第一个三角形下方涂色，未涂色的上方高 10 厘米。第二个三角形上方涂色，未涂色的下方高 4 厘米。']);
      let body=shape('M49.14 138H160.86L186 192H24Z',fill)+shape('M305 18L363.66 144H246.34Z',fill);
      body+=stroke('M105 18L186 192H24ZM305 18L386 192H224ZM49.14 138H160.86M246.34 144H363.66');
      body+=stroke('M108 21v114M104 21h8M104 135h8M298 147v42M294 147h8M294 189h8',accent,1.5);
      body+=textAt(82,120,'10 cm',14)+textAt(322,178,'4 cm',14);
      if(worked)body+=stroke('M205 18v174M201 18h8M201 192h8',accent,1.5)+textAt(216,111,'h',17)+textAt(306,114,'h − 4',17);
      return chart(alt,body);
    }
  };
  const add = (n, answer, ko, en, zh) => {
    const version = {};
    [ko,en,zh].forEach(([prompt,hint,working],i) => {
      version[['ko','en','zh-Hans'][i]] = Object.freeze({prompt,hint,working});
    });
    rows[n] = Object.freeze({direct:true,answer:String(answer),version:Object.freeze(version),...(diagrams[n]?{draw:diagrams[n]}:{})});
  };

  add(18,33,[
    '수직선에서 말이 0에서 출발합니다. 한 번에 오른쪽으로 7칸 또는 왼쪽으로 4칸 움직일 수 있습니다. 187에 도착하려면 적어도 몇 번 움직여야 하나요?',
    '왼쪽으로 움직인 횟수를 하나씩 늘려 보세요. 오른쪽으로 움직인 거리는 반드시 7의 배수입니다.',
    '왼쪽으로 0, 1, 2, 3, 4번 움직이면 오른쪽으로 가야 하는 거리는 차례로 187, 191, 195, 199, 203칸입니다. 처음으로 7의 배수가 되는 값은 203입니다. 오른쪽으로 29번, 왼쪽으로 4번 움직이면 203 − 16 = 187이 됩니다. 왼쪽으로 더 움직이면 오른쪽으로 가야 할 거리도 늘어나므로 가장 적은 횟수는 29 + 4 = 33번입니다.'
  ],[
    'A counter starts at 0 on a number line. Each move takes it either 7 units right or 4 units left. What is the fewest moves needed to reach 187?',
    'Try increasing the number of left moves one at a time. The total distance travelled to the right must be a multiple of 7.',
    'With 0, 1, 2, 3 or 4 left moves, the required rightward distances are 187, 191, 195, 199 and 203. The first multiple of 7 is 203. Taking 29 right moves and 4 left moves reaches 203 − 16 = 187. More left moves require more rightward distance as well. The minimum is 29 + 4 = 33 moves.'
  ],[
    '一枚棋子从数轴上的 0 出发。每步可以向右移动 7 个单位或向左移动 4 个单位。要到达 187，最少需要几步？',
    '从向左移动 0 步开始逐一尝试。向右移动的总距离一定是 7 的倍数。',
    '若向左移动 0、1、2、3、4 步，向右须移动的距离依次是 187、191、195、199、203。第一个 7 的倍数是 203。向右走 29 步、向左走 4 步，正好到达 203 − 16 = 187。再增加向左的步数，所需的向右距离也会增加，因此最少要走 29 + 4 = 33 步。'
  ]);

  add(19,'4/9',[
    '큰 정사각형과 작은 정사각형은 중심이 같고 대응하는 변이 서로 평행합니다. 작은 정사각형의 한 변은 큰 정사각형의 한 변의 5분의 3입니다. 대응하는 꼭짓점을 연결하면 두 정사각형 사이가 합동인 사다리꼴 네 개로 나뉩니다. 사다리꼴 한 개의 넓이는 작은 정사각형 넓이의 몇 배인가요? 분수로 답하세요.',
    '두 정사각형의 한 변을 각각 5와 3으로 놓으세요. 두 넓이의 차가 사다리꼴 몇 개의 넓이인지 살펴보세요.',
    '길이의 비가 5 대 3이므로 넓이의 비는 25 대 9입니다. 사이의 넓이를 같은 크기의 네 부분으로 나누면 한 부분은 (25 − 9) ÷ 4 = 4입니다. 작은 정사각형의 넓이 9를 기준으로 하면 사다리꼴 하나의 넓이는 4/9배입니다.'
  ],[
    'Two concentric squares have parallel corresponding sides. The inner side length is three fifths of the outer side length. Joining corresponding vertices splits the space between the squares into four congruent trapezoids. What fraction of the inner square’s area is the area of one trapezoid?',
    'Use side lengths 5 and 3. How many equal trapezoids make up the difference between the two areas?',
    'The side lengths are in the ratio 5 to 3, so the areas are in the ratio 25 to 9. In these units one trapezoid has area (25 − 9) ÷ 4 = 4. Its area as a fraction of the inner square’s area is 4/9.'
  ],[
    '两个正方形的中心相同，对应边互相平行。小正方形的边长是大正方形边长的五分之三。连接对应顶点，两正方形之间的部分被分成四个全等的梯形。一个梯形的面积是小正方形面积的几分之几？',
    '把大小正方形的边长分别设为 5 和 3。它们的面积差相当于几个同样大的梯形？',
    '边长比为 5 比 3，面积比为 25 比 9。以这两个正方形的面积分别为 25 和 9 来计算，一个梯形的面积为 (25 − 9) ÷ 4 = 4。与小正方形的面积相比，所求分数为 4/9。'
  ]);

  add(20,44,[
    '기록 4, 4, 9, 12, 20에 두 정수를 추가했더니 범위가 원래의 두 배가 되었습니다. 중앙값과 유일한 최빈값은 그대로입니다. 추가한 두 수의 합은 최대 얼마인가요?',
    '새 범위는 32입니다. 기존 최솟값 4와 중앙값 9를 이용해 추가한 두 수의 최댓값을 각각 제한해 보세요.',
    '4가 남으므로 새 최솟값은 4 이하이고 최댓값은 36 이하입니다. 두 수가 모두 9보다 크면 일곱 수의 네 번째 수가 9를 넘습니다. 따라서 작은 쪽은 9 이하입니다. 작은 쪽이 9라면 4와 9가 각각 두 번 나와 유일한 최빈값 4를 유지할 수 없습니다. 따라서 합은 36 + 8 = 44 이하입니다. 실제로 8과 36을 넣으면 4, 4, 8, 9, 12, 20, 36이 되어 세 조건을 모두 만족합니다.'
  ],[
    'Two integers are added to the data set 4, 4, 9, 12, 20. The range doubles, while the median and the unique mode stay the same. What is the greatest possible sum of the two new integers?',
    'The new range is 32. Use the old minimum of 4 and the median of 9 to bound the two new values.',
    'The minimum is at most 4, so the maximum is at most 36. If both additions exceed 9, the fourth of seven sorted values exceeds 9. The smaller addition must therefore be at most 9. It cannot be 9, because then 9 occurs at least twice and 4 is no longer the unique mode. The sum is at most 36 + 8 = 44. Adding 8 and 36 gives 4, 4, 8, 9, 12, 20, 36, meeting all three conditions.'
  ],[
    '在数据 4、4、9、12、20 中再加入两个整数，最大值与最小值之差变为原来的两倍，中位数和唯一的众数都不变。新加入的两个整数之和最大是多少？',
    '新的极差是 32。利用原来的最小值 4 和中位数 9，分别限制新加入的两个数。',
    '最小值不超过 4，因此最大值不超过 36。若加入的两个数都大于 9，七个数从小到大排列后的第四个数就会大于 9。所以加入的较小数至多为 9。它也不能是 9，否则 9 至少出现两次，4 就不再是唯一的众数。因此和至多为 36 + 8 = 44。加入 8 和 36 后，七个数依次是 4、4、8、9、12、20、36，三个条件都成立。'
  ]);

  add(21,2,[
    '1, 2, 3, 4, 5, 6, 7, 9, 11이 한 장에 하나씩 적힌 카드가 있습니다. 세 장씩 세 묶음으로 나누어 각 묶음의 합이 같게 하려고 합니다. 묶음의 순서와 묶음 안의 순서를 구분하지 않을 때, 나누는 방법은 몇 가지인가요?',
    '아홉 수의 합을 3으로 나누세요. 1과 같은 묶음이 될 두 수를 먼저 고르면 중복을 피할 수 있습니다.',
    '전체 합은 48이므로 묶음마다 합이 16입니다. 1과 묶을 두 수의 합이 15인 경우는 (4, 11), (6, 9)뿐입니다. 첫 경우에는 남은 수 중 2와 묶어 합이 16이 되는 쌍이 (5, 9)뿐이고, 마지막 묶음은 (3, 6, 7)입니다. 둘째 경우에는 2와 (3, 11)을 묶어야 하고 (4, 5, 7)이 남습니다. 따라서 두 가지입니다.'
  ],[
    'Nine cards are labelled 1, 2, 3, 4, 5, 6, 7, 9 and 11. Split them into three groups of three with the same sum in every group. The groups have no order, and card order within a group does not matter. How many splits are possible?',
    'Divide the total by 3. Start with the two cards grouped with 1 to avoid counting a split more than once.',
    'The total is 48, so each group sums to 16. Only (4, 11) or (6, 9) can join 1, since that pair must sum to 15. In the first case, only 5 and 9 can join 2 among the remaining cards, leaving (3, 6, 7). In the second case, only 3 and 11 can join 2, leaving (4, 5, 7). Both splits work, so the count is 2.'
  ],[
    '九张卡片上分别写着 1、2、3、4、5、6、7、9 和 11。现在把卡片分成三组，每组三张，并使每组的数之和相等。不区分各组的先后，也不区分组内卡片的顺序，共有几种分法？',
    '先把所有数的和除以 3。从与 1 同组的两张卡片入手，可以避免重复计算。',
    '总和为 48，每组的和是 16。与 1 同组的两个数之和是 15，只有 (4, 11) 或 (6, 9)。第一种情况下，剩余的数中只有 5 和 9 可以与 2 同组，最后一组为 (3, 6, 7)。第二种情况下，只有 3 和 11 可以与 2 同组，最后一组为 (4, 5, 7)。两种分法都成立，共有 2 种。'
  ]);

  add(22,6,[
    '양의 정수로 이루어진 수열에서 셋째 항부터 각 항은 바로 앞의 두 항을 곱한 수입니다. 여섯째 항이 6912일 때 첫째 항은 얼마인가요?',
    '첫 두 항을 a와 b로 놓고 여섯째 항까지 써 보세요. 6912를 2와 3의 거듭제곱으로 나타내세요.',
    '첫 여섯 항은 a, b, ab, ab², a²b³, a³b⁵입니다. 6912 = 2⁸ × 3³이므로 a와 b에는 소인수 2와 3만 가능합니다. 3의 지수가 3이므로 b에는 3이 없고 a에는 3이 한 개 있습니다. 2의 지수 8을 만들려면 a의 2의 지수와 b의 2의 지수가 각각 1이어야 합니다. 8 = 3 × 1 + 5 × 1이고, b에 2가 없으면 8이 3의 배수가 아니며, 두 개 이상이면 10을 넘거나 같습니다. 따라서 a = 2 × 3 = 6입니다.'
  ],[
    'A sequence of positive integers is formed by multiplying the two preceding terms to get each new term, starting with the third term. If its sixth term is 6912, what is its first term?',
    'Write the first two terms as a and b, then write out the next four terms. Factor 6912 into powers of 2 and 3.',
    'The first six terms are a, b, ab, ab², a²b³, a³b⁵. Since 6912 = 2⁸ × 3³, only 2 and 3 can occur as prime factors. The exponent of 3 is 3, so a contains one factor of 3 and b has none. To make the exponent 8 of the prime 2, b must contain one factor of 2. With none, 8 would have to be divisible by 3, and with two or more, the exponent would be at least 10. That leaves 8 − 5 = 3 from a³, so a contains one factor of 2. Thus a = 2 × 3 = 6.'
  ],[
    '一个正整数数列从第三项开始，每一项都等于其前两项的乘积。若第六项是 6912，第一项是多少？',
    '将前两项设为 a 和 b，依次写出后面的四项，并把 6912 分解成 2 和 3 的幂的乘积。',
    '前六项依次是 a、b、ab、ab²、a²b³ 和 a³b⁵。由于 6912 = 2⁸ × 3³，可能的质因数只有 2 和 3。质因数 3 的指数是 3，所以 a 含一个因数 3，b 不含因数 3。质因数 2 的指数是 8。若 b 不含因数 2，8 就应是 3 的倍数。若 b 含至少两个因数 2，指数便至少为 10。因此 b 正好含一个因数 2。剩余指数 8 − 5 = 3 来自 a³，可知 a 也含一个因数 2。所以 a = 2 × 3 = 6。'
  ]);

  add(23,'1/128',[
    '가로 세 칸, 세로 두 칸의 격자가 있습니다. 각 칸에 중심에서 그 칸의 꼭짓점 하나를 가리키는 화살표를 그립니다. 네 꼭짓점은 같은 확률로 고르고 각 칸의 선택은 서로 독립입니다. 격자 안쪽의 두 교점 중 적어도 한 곳을 주변 네 칸의 화살표가 모두 가리킬 확률을 분수로 나타내세요.',
    '안쪽 교점 한 곳을 정하면 주변 네 칸의 화살표 방향은 각각 한 가지로 정해집니다. 두 교점의 조건을 동시에 만족할 수 있는지도 보세요.',
    '정해 놓은 교점에 네 화살표가 모일 확률은 (1/4)⁴ = 1/256입니다. 두 교점은 가운데 열의 두 칸을 함께 사용합니다. 한 칸의 화살표가 서로 다른 두 꼭짓점을 동시에 가리킬 수 없으므로 두 사건은 동시에 일어나지 않습니다. 확률을 더하면 1/256 + 1/256 = 1/128입니다.'
  ],[
    'A grid has two rows and three columns of square cells. In each cell, an arrow points from its centre to one of its four corners, chosen independently with equal probability. What is the probability that at least one of the two interior grid vertices is the target of all four arrows in its surrounding cells? Give a fraction.',
    'Choose one interior vertex. Each of its four neighboring arrows has just one suitable direction. Can both interior vertices receive all four arrows?',
    'For a specified vertex the probability is (1/4)⁴ = 1/256. The two vertices share the two cells in the middle column. An arrow in either shared cell cannot point to two distinct corners at once, so the two events are mutually exclusive. Their probabilities add to 1/256 + 1/256 = 1/128.'
  ],[
    '一个方格图有两行三列。每个小方格中有一支箭头，从中心指向该格的一个顶点。各格独立选择方向，指向四个顶点的概率相等。方格图内部有两个格点，其中至少一个格点被其周围四格的箭头同时指向的概率是多少？请用分数表示。',
    '先选定一个内部格点，周围四支箭头各只有一个符合条件的方向。两个内部格点能否同时各被四支箭头指向？',
    '对选定的一个格点，四支箭头都指向它的概率是 (1/4)⁴ = 1/256。两个格点共用中间一列的两个小方格，而一支箭头不能同时指向两个不同的顶点。因此两个事件不能同时发生，所求概率为 1/256 + 1/256 = 1/128。'
  ]);

  add(24,'14.5',[
    '합동인 두 이등변삼각형의 밑변을 수평으로 놓고, 각각 밑변과 평행한 선분을 하나씩 긋습니다. 첫째 삼각형에서는 위쪽 작은 삼각형의 높이가 10 cm이고, 아래쪽 사다리꼴을 색칠합니다. 둘째 삼각형에서는 아래쪽 사다리꼴의 높이가 4 cm이고, 위쪽 작은 삼각형을 색칠합니다. 색칠한 두 부분의 넓이가 같을 때 큰 삼각형의 높이는 몇 cm인가요?',
    '큰 삼각형의 높이를 h라고 놓으세요. 밑변과 평행하게 잘라낸 위쪽 삼각형들은 모두 닮음이므로 넓이는 높이의 제곱에 비례합니다.',
    '첫째 삼각형의 색칠한 넓이는 전체에서 높이 10인 삼각형을 뺀 넓이입니다. 둘째의 색칠한 삼각형 높이는 h − 4입니다. 넓이의 공통 비례 상수를 약분하면 h² − 100 = (h − 4)²입니다. 전개하면 h² − 100 = h² − 8h + 16이므로 8h = 116이고 h = 14.5 cm입니다.'
  ],[
    'Set two congruent isosceles triangles on horizontal bases. In each, draw a segment parallel to the base. In the first triangle the small top triangle has height 10 cm, and the lower trapezoid is shaded. In the second the lower trapezoid has height 4 cm, and the small top triangle is shaded. If the shaded regions have equal areas, what is the height of either full triangle in centimetres?',
    'Let the full height be h. Because the cuts are parallel to the bases, each top triangle is similar to the full triangle. Compare the squares of their heights.',
    'The first shaded area is the full area minus the area of a triangle of height 10. The second shaded triangle has height h − 4. Cancelling the common area scale factor gives h² − 100 = (h − 4)². Expanding gives h² − 100 = h² − 8h + 16, so 8h = 116 and h = 14.5 cm.'
  ],[
    '将两个全等的等腰三角形的底边水平放置，在每个三角形内各画一条平行于底边的线段。在第一个三角形中，上方小三角形的高为 10 厘米，下方的梯形涂上颜色。在第二个三角形中，下方梯形的高为 4 厘米，上方的小三角形涂上颜色。若两块涂色部分的面积相等，原来每个大三角形的高是多少厘米？',
    '设大三角形的高为 h。由于所画线段平行于底边，上方的小三角形都与大三角形相似。比较各自高的平方。',
    '第一块涂色面积等于整个三角形的面积减去高为 10 的小三角形面积。第二块涂色部分为高 h − 4 的小三角形。相似三角形的面积与高的平方成正比，约去共同的比例常数，得 h² − 100 = (h − 4)²。展开后 h² − 100 = h² − 8h + 16，所以 8h = 116，h = 14.5 厘米。'
  ]);

  add(25,10,[
    '수직선 위에 열두 개의 정수를 작은 수부터 일정한 간격으로 표시했습니다. 첫째 수는 3 이상 10 이하, 둘째 수는 15 이상 19 이하, 열두째 수는 149 이상 155 이하입니다. 열한째 수의 각 자리 숫자의 합을 구하세요.',
    '첫째 수와 열두째 수 사이에는 간격이 11개입니다. 두 수의 차가 될 수 있는 가장 작은 값과 가장 큰 값을 먼저 구하세요.',
    '첫째 수와 열두째 수의 차는 149 − 10 = 139 이상, 155 − 3 = 152 이하입니다. 이 범위에서 11의 배수는 143뿐이므로 간격은 13입니다. 열두째 수가 149 이상이므로 첫째 수는 149 − 143 = 6 이상입니다. 둘째 수가 19 이하이므로 첫째 수는 19 − 13 = 6 이하입니다. 첫째 수는 6이고 열한째 수는 6 + 10 × 13 = 136입니다. 자리 숫자의 합은 1 + 3 + 6 = 10입니다.'
  ],[
    'Twelve integers are marked in increasing order at equal intervals on a number line. The first is between 3 and 10 inclusive, the second between 15 and 19 inclusive, and the twelfth between 149 and 155 inclusive. What is the sum of the digits of the eleventh integer?',
    'There are eleven equal gaps from the first number to the twelfth. Find bounds on the difference between those numbers.',
    'The difference is at least 149 − 10 = 139 and at most 155 − 3 = 152. The only multiple of 11 in that interval is 143, so each gap is 13. Since the twelfth number is at least 149, the first is at least 149 − 143 = 6. Since the second is at most 19, the first is at most 19 − 13 = 6. The first is 6, so the eleventh is 6 + 10 × 13 = 136. Its digit sum is 1 + 3 + 6 = 10.'
  ],[
    '在数轴上，从小到大等距标出十二个整数。第一个数在 3 到 10 之间，第二个数在 15 到 19 之间，第十二个数在 149 到 155 之间，各范围均包含两端的数。求第十一个数的各位数字之和。',
    '从第一个数到第十二个数有十一个相等的间隔。先找出这两个数之差的最小和最大可能值。',
    '两数之差至少为 149 − 10 = 139，至多为 155 − 3 = 152。这之间只有 143 是 11 的倍数，所以每个间隔是 13。第十二个数至少是 149，因此第一个数至少是 149 − 143 = 6。第二个数不超过 19，因此第一个数不超过 19 − 13 = 6。第一个数恰是 6，第十一个数为 6 + 10 × 13 = 136。各位数字之和为 1 + 3 + 6 = 10。'
  ]);
  root.GFIELDStudy2023Last = Object.freeze(rows);
})(sets);

  return Object.freeze({...sets.GFIELDStudy2023Practice,...sets.GFIELDStudy2023Middle,...sets.GFIELDStudy2023Last});
});
