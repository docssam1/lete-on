// GFIELD · AMC 8 2024 · handwritten solutions
(function(){
var ink='#233a4d',red='#c0392b',grn='#2e8b57',blu='#2a6fb0';
function T(x,y,l,s,c){return ['t',x,y,l,s||17,c||ink];}
function L(d,c,w){return ['p',d,c||ink,'none',w||2];}
var A=window.GFIELDAnnualInk;

/* ---------- 1 ---------- */
(function(){
var base=[],ns=[6,5,4,3,2,1];
function X(j){return 330-30*j;}
function Y(i){return 30+22*i;}
ns.forEach(function(n,i){
for(var j=0;j<n;j++)base.push(T(X(j),Y(i),'2',20));
if(i>0)base.push(T(150,Y(i),'−',20));
});
base.push(L('M140,152 H350'));
var s1=[['r',314,16,32,136,red,'none',2],
['r',166,41,146,110,blu,'none',2],
T(75,108,['10의 배수','multiples of 10','10的倍数'],13,blu),
L('M125,107 H162',blu,2)];
for(var i=1;i<=5;i++)s1.push(['c',X(0),Y(i),12,red,'none',2]);
var s2=[L('M356,52 H362 V140 H356',red,2),L('M362,96 H385',red,2),
T(430,96,'5×2=10',18,red),
['c',330,167,13,grn,'none',2],T(330,167,'2',22,grn)];
A.add(2024,1,{prompt:["그림의 뺄셈식에서 결과의 일의 자리를 구하시오.", "What is the ones digit of the result of the subtraction shown?", "图中减法算式的结果个位数字是多少？"],base:base,
steps:[{marks:s1,math:['10k≡0 (mod 10)']},{marks:s2.concat([L('M316,184 Q330,192 344,184',grn,3)]),math:['2−5·2=−8 , −8≡2 (mod 10)']}]});
})();

/* ---------- 2 ---------- */
(function(){
var base=[];
function fr(x,n,d){base.push(T(x,56,n,20),L('M'+(x-30)+',70 H'+(x+30)),T(x,86,d,20));}
fr(100,'44','11');fr(250,'110','44');fr(400,'44','1100');
base.push(T(175,70,'+',22),T(325,70,'+',22));
var s1=[['e',100,71,42,30,blu,'none',2],['e',250,71,42,30,blu,'none',2],
T(314,54,'÷22',13,blu),T(314,88,'÷22',13,blu),
L('M100,100 V114'),L('M250,100 L228,110'),
T(100,130,'=4',22,grn),
T(225,118,'5',18,grn),L('M212,128 H238',grn),T(225,144,'2',18,grn),T(275,131,'=2.5',20,grn)];
var s2=[['e',400,71,42,30,red,'none',2],T(455,54,'÷11',13,red),
L('M400,100 V114',red),T(400,131,'=0.04',20,red),
L('M70,148 V153 H430 V148',red),T(250,167,'6.54',16,red)];
A.add(2024,2,{prompt:["그림의 세 분수의 합을 소수로 나타내시오.", "Write the sum of the three fractions shown as a decimal.", "把图中三个分数的和写成小数。"],base:base,
steps:[{marks:s1,math:[['44','11'],'=4 ,  ',['110','44'],'=',['5','2'],'=2.5']},
{marks:s2.concat([L('M380,150 Q400,158 420,150',red,3)]),math:[['44','1100'],'=0.04 ,  4+2.5+0.04=6.54']}]});
})();

/* ---------- 3 ---------- */
(function(){
var base=[],sz=[10,9,7,4],fl=['#c9d1d8','#ffffff','#c9d1d8','#ffffff'];
sz.forEach(function(s,i){base.push(['r',60,150-12*s,12*s,12*s,ink,fl[i],2]);});
base.push(T(108,163,'4',12),T(144,163,'7',12),T(165,163,'9',12),T(184,163,'10',12));
var s1=[['p','M168,150 H180 V30 H60 V42 H168 Z',red,'rgba(230,126,34,0.55)',2],
L('M184,60 H290',red),T(345,48,'10²−9²',18,red),T(345,72,'100−81=19',16,red)];
var s2=[['p','M108,150 H144 V66 H60 V102 H108 Z',blu,'rgba(41,128,185,0.5)',2],
L('M148,110 H290',blu),T(345,100,'7²−4²',18,blu),T(345,122,'49−16=33',16,blu),
T(345,150,'19+33=52',20,grn)];
A.add(2024,3,{prompt:["한 변의 길이가 각각 10, 9, 7, 4인 정사각형이 그림과 같이 겹쳐 있다. 색칠한 두 부분의 넓이의 합은 얼마인가?", "The squares shown have side lengths 10, 9, 7 and 4. What is the total area of the two shaded regions?", "图中四个正方形的边长分别为10、9、7和4。两个涂色部分的面积之和是多少？"],base:base,
steps:[{marks:s1,math:['10²−9²=19']},{marks:s2,math:['7²−4²=33 ,  19+33=52']}]});
})();

/* ---------- 4 ---------- */
(function(){
var base=[];
function c(i){return 60+50*i;}
for(var i=0;i<9;i++)base.push(['r',c(i)-20,97,40,36,ink,'none',2],T(c(i),115,String(i+1),20));
var cy=[-51,-15,21,57],pk=[22,40,58,76],cols=[red,blu,grn,'#8e44ad'],s1=[];
for(var k=0;k<4;k++){
s1.push(L('M'+c(k)+',95 Q260,'+cy[k]+' '+c(8-k)+',95',cols[k],2));
s1.push(T(260,pk[k]+9,'10',12,cols[k]));
}
s1.push(['r',c(4)-23,94,46,42,red,'none',3]);
var s2=[['r',60,146,400,8,grn,'rgba(46,139,87,0.25)',2],L('M60,150 H460',grn,2)];
for(var n=36;n<=44;n++){var x=60+50*(n-36);s2.push(L('M'+x+',146 V154',grn,2),T(x,162,String(n),12));}
s2.push(['c',60,161,10,red,'none',2],T(60,141,'6²',11,red));
A.add(2024,4,{prompt:["1부터 9까지의 수 중 하나를 빼고 나머지 합이 완전제곱수가 되게 하려면, 어떤 수를 빼야 하는가?", "Which integer from 1 through 9 must be removed so the sum of the remaining integers is a perfect square?", "从1到9中去掉哪个数，剩下各数的和才是完全平方数？"],base:base,
steps:[{marks:s1,math:['4·10+5=45']},{marks:s2,math:['36≤45−k≤44, 6²=36, 7²=49>44, k=9']}]});
})();

/* ---------- 5 ---------- */
(function(){
var base=[],x0=150,y0=30,q=22;
for(var i=0;i<=6;i++)base.push(L('M'+(x0+q*i)+','+y0+' V'+(y0+6*q)),L('M'+x0+','+(y0+q*i)+' H'+(x0+6*q)));
function cx(i){return x0+q*i+11;}
function cyy(j){return y0+q*j+11;}
for(var i=0;i<6;i++)base.push(T(cx(i),19,String(i+1),13),T(138,cyy(i),String(i+1),13));
var s1=[['r',x0,y0+5*q,6*q,q,red,'rgba(231,76,60,0.25)',2],['r',x0+5*q,y0,q,5*q,red,'rgba(231,76,60,0.25)',2]];
for(var c=0;c<6;c++)s1.push(T(cx(c),cyy(5),String(7+c),12,red));
for(var r=0;r<5;r++)s1.push(T(cx(5),cyy(r),String(7+r),12,red));
s1.push(L('M312,100 H470'));
for(var n=5;n<=12;n++){var x=320+20*(n-5);s1.push(L('M'+x+',96 V104'),T(x,114,String(n),12));}
s1.push(L('M360,90 V85 H460 V90',red));
var s2=[],pr=[[2,1,5],[1,2,5],[2,3,7],[3,2,7]];
pr.forEach(function(p){s2.push(['r',x0+q*p[1],y0+q*p[0],q,q,grn,'rgba(46,139,87,0.3)',2],T(cx(p[1]),cyy(p[0]),String(p[2]),12,grn));});
s2.push(['c',320,100,8,grn,'none',2],['c',360,100,8,grn,'none',2],
L('M333,93 L347,107 M347,93 L333,107',red,3));
A.add(2024,5,{prompt:["두 주사위를 던졌더니 두 눈의 곱이 6의 배수였다. 5, 6, 7, 8, 9 중 두 눈의 합이 될 수 없는 수는?", "Two standard dice show a product divisible by 6. Which sum is impossible among 5, 6, 7, 8 and 9?", "掷两枚普通骰子，点数的积是6的倍数。5、6、7、8、9中，哪个数不可能是点数之和？"],base:base,
steps:[{marks:s1,math:['6+k → 7,…,12']},{marks:s2,math:['3+2=5 , 3+4=7 , 6∉{5,7}']}]});
})();
})();

(function () {
  var A = window.GFIELDAnnualInk.add;
  var INK = '#233a4d', GR = '#2a9a4a', OR = '#e07a2a', RD = '#d03a3a', BU = '#2a7ab8', LT = '#9aa8b5', PU = '#6654b5';
  function P(d, s, w, f) { return ['p', d, s || INK, f || 'none', w || 2]; }

  /* ---------- 6 ---------- */
  (function () {
    var X0 = [30, 150, 270, 390], base = [], i;
    function a1(i) { return X0[i] + 5; }
    function b1(i) { return X0[i] + 75; }
    function arcs(i, r, in_) {
      var a = a1(i) + in_, b = b1(i) - in_;
      return 'M' + a + ',54A' + r + ',' + r + ' 0 0 1 ' + b + ',54M' + b + ',114A' + r + ',' + r + ' 0 0 1 ' + a + ',114';
    }
    function sides(i, off) {
      return 'M' + (a1(i) + off) + ',54L' + (a1(i) + off) + ',114M' + (b1(i) - off) + ',54L' + (b1(i) - off) + ',114';
    }
    function diagX(i) { return 'M' + a1(i) + ',54L' + b1(i) + ',114M' + b1(i) + ',54L' + a1(i) + ',114'; }
    function zig(i) { var a = a1(i), b = b1(i); return 'M' + a + ',54L' + b + ',84L' + a + ',114M' + b + ',54L' + a + ',84L' + b + ',114'; }
    // Both turns lie on the course: 21² + 28² = 35².
    function chordsR(i) {
      var a = a1(i), b = b1(i);
      return 'M' + a + ',54L' + (b - 14) + ',26L' + b + ',54M' + b + ',114L' + (a + 14) + ',142L' + a + ',114';
    }
    for (i = 0; i < 4; i++) {
      var a = X0[i], b = a + 80;
      base.push(P('M' + a + ',54A40,40 0 0 1 ' + b + ',54L' + b + ',114A40,40 0 0 1 ' + a + ',114Z', INK, 2));
      base.push(['t', a + 40, 163, 'PQRS'.charAt(i), 15]);
    }
    base.push(P('M' + a1(0) + ',54A35,35 0 0 1 ' + b1(0) + ',54L' + b1(0) + ',114A35,35 0 0 1 ' + a1(0) + ',114Z', PU, 3));
    base.push(P(arcs(1, 35, 0) + zig(1), PU, 3));
    base.push(P(chordsR(2) + sides(2, 0), PU, 3));
    base.push(P(arcs(3, 35, 0) + diagX(3), PU, 3));
    A(2024, 6, {
      prompt: ["그림의 보라색 경로 P, Q, R, S를 길이가 짧은 순서대로 나열하시오.", "List the purple paths P, Q, R and S from shortest to longest.", "按长度从短到长排列图中四条紫色路线P、Q、R、S。"],
      base: base,
      steps: [
        { marks: [P(sides(0, 0), GR, 4), P(sides(2, 0), GR, 4), P(arcs(0, 35, 0), OR, 4), P(chordsR(2), OR, 4), ['t', 310, 84, 'R<P', 13, OR]],
          math: ['R < P'] },
        { marks: [P(arcs(0, 31, 4), GR, 3), P(arcs(3, 31, 4), GR, 3), P(sides(0, 4), RD, 3), P(diagX(3), OR, 4), ['t', 70, 84, 'P<S', 13, RD]],
          math: ['P < S'] },
        { marks: [P(arcs(1, 31, 4), GR, 3), P(zig(1), RD, 3), ['t', 195, 34, 'S<Q', 13, RD]],
          math: ['S < Q  ⇒  R<P<S<Q'] }
      ]
    });
  })();

  /* ---------- 7 ---------- */
  (function () {
    var gx = 120, gy = 25, cs = 40, base = [], j;
    base.push(['r', gx, gy, 280, 120, INK, 'none', 2]);
    for (j = 1; j < 7; j++) base.push(P('M' + (gx + cs * j) + ',' + gy + 'L' + (gx + cs * j) + ',' + (gy + 120), LT, 1));
    for (j = 1; j < 3; j++) base.push(P('M' + gx + ',' + (gy + cs * j) + 'L' + (gx + 280) + ',' + (gy + cs * j), LT, 1));
    base.push(['r', 20, 30, 40, 40, INK, 'none', 2]);
    base.push(P('M40,30L40,70M20,50L60,50', LT, 1));
    base.push(['r', 20, 90, 80, 20, INK, 'none', 2]);
    base.push(P('M40,90L40,110M60,90L60,110M80,90L80,110', LT, 1));
    base.push(['r', 20, 130, 20, 20, INK, 'none', 2]);
    var s1 = [['t', 40, 50, '4', 16, RD], ['t', 60, 100, '4', 16, RD], ['c', 30, 140, 14, RD, 'none', 2], ['t', 30, 140, '1', 14, RD], ['t', 260, 14, '21', 14, RD]];
    var s2 = [], r;
    for (r = 0; r < 3; r++) {
      s2.push(['c', 430, gy + cs * r + 20, 15, RD, 'none', 2]);
      s2.push(['t', 430, gy + cs * r + 20, '≥1', 12, RD]);
      s2.push(P('M404,' + (gy + cs * r + 20) + 'L414,' + (gy + cs * r + 20), RD, 2));
    }
    var s3 = [], k;
    for (k = 0; k < 3; k++) s3.push(['r', gx + 80 * k + 2, gy + 2, 76, 76, GR, '#d8ecd0', 3]);
    s3.push(['r', gx + 2, gy + 82, 156, 36, BU, '#cfe0f5', 3]);
    var sg = [[280, 105], [320, 105], [360, 105], [360, 25], [360, 65]];
    for (k = 0; k < 5; k++) {
      s3.push(['r', sg[k][0] + 3, sg[k][1] + 3, 34, 34, RD, '#f6d3d3', 2]);
      s3.push(['t', sg[k][0] + 20, sg[k][1] + 20, '1', 14, RD]);
    }
    A(2024, 7, {
      prompt: ["1×1, 2×2, 1×4 타일로 7×3 격자를 빈틈이나 겹침 없이 덮을 때, 1×1 타일은 최소 몇 개 필요한가?", "Tile a 7×3 grid with 1×1, 2×2 and 1×4 tiles without gaps or overlaps. What is the minimum number of 1×1 tiles?", "用1×1、2×2和1×4的砖铺满7×3的方格，不留空隙也不重叠。至少需要几块1×1的砖？"],
      base: base,
      steps: [
        { marks: s1, math: ['21=4k+s ⇒ s≡1 (mod 4)'] },
        { marks: s2, math: ['7 = 2a + 4b + s ⇒ s ≡ 1 (mod 2), s ≥ 1 → ', 's₁ + s₂ + s₃ ≥ 3 × 1 = 3'] },
        { marks: s3, math: ['21 = 12 + 4 + 5'] }
      ]
    });
  })();

  /* ---------- 8 ---------- */
  (function () {
    var BL = BU;
    function node(x, y, v, r) { return [['c', x, y, r, INK, '#fff', 2], ['t', x, y, String(v), r > 12 ? 14 : 13]]; }
    function edge(x1, y1, x2, y2, r1, r2, col) {
      return P('M' + (x1 + r1) + ',' + y1 + 'L' + (x2 - r2) + ',' + y2, col, 2);
    }
    var base = [
      ['t', 70, 14, ['월', 'Mon', '周一'], 13], ['t', 190, 14, ['화', 'Tue', '周二'], 13],
      ['t', 310, 14, ['수', 'Wed', '周三'], 13], ['t', 430, 14, ['목', 'Thu', '周四'], 13],
      ['c', 70, 96, 15, INK, '#fff', 2], ['t', 70, 96, '2', 14],
      ['t', 36, 140, '+3', 14, BL], ['t', 36, 160, '×2', 14, OR]
    ];
    var s1 = [edge(70, 96, 190, 72, 15, 15, OR), edge(70, 96, 190, 120, 15, 15, BL)].concat(node(190, 72, 4, 15), node(190, 120, 5, 15));
    var s2 = [edge(190, 72, 310, 48, 15, 15, BL), edge(190, 72, 310, 96, 15, 15, OR), edge(190, 120, 310, 96, 15, 15, BL), edge(190, 120, 310, 144, 15, 15, OR)]
      .concat(node(310, 48, 7, 15), node(310, 96, 8, 15), node(310, 144, 10, 15), [['c', 310, 96, 19, '#d0a020', 'none', 2]]);
    var s3 = [], T = [[48, 36, 10, BL], [48, 60, 14, OR], [96, 84, 11, BL], [96, 108, 16, OR], [144, 132, 13, BL], [144, 156, 20, OR]], k;
    for (k = 0; k < 6; k++) {
      s3.push(edge(310, T[k][0], 430, T[k][1], 15, 11, T[k][3]));
      s3 = s3.concat(node(430, T[k][1], T[k][2], 11));
    }
    s3.push(['t', 470, 96, '6', 22, RD]);
    A(2024, 8, {
      prompt: ["월요일에 2달러가 있다. 다음 날부터 매일 한 번씩 전날 금액에 3달러를 더하거나 금액을 2배로 만든다. 목요일에 가능한 금액은 몇 가지인가?", "Start with 2 dollars on Monday. Each day after that, either add 3 dollars or double the previous amount, once. How many different amounts are possible on Thursday?", "星期一有2元。从星期二起，每天把前一天的金额增加3元或翻倍，二选一。星期四可能有多少种不同的金额？"],
      base: base,
      steps: [
        { marks: s1, math: ['2+3=5,  2×2=4'] },
        { marks: s2, math: ['{7, 8, 10}'] },
        { marks: s3, math: ['{10,11,13,14,16,20}'] }
      ]
    });
  })();

  /* ---------- 9 ---------- */
  (function () {
    var COL = { R: ['#d04a4a', '#f2b3b3'], G: ['#3a9a52', '#b9e3c2'], B: ['#3a6fc0', '#b7cdf2'] };
    var base = [
      ['c', 60, 40, 12, COL.R[0], COL.R[1], 2], ['t', 60, 40, 'R', 13],
      ['c', 130, 40, 12, COL.G[0], COL.G[1], 2], ['t', 130, 40, 'G', 13],
      ['c', 200, 40, 12, COL.B[0], COL.B[1], 2], ['t', 200, 40, 'B', 13],
      ['t', 340, 30, 'G = 2R', 16], ['t', 340, 54, 'B = 2G', 16]
    ];
    function row(y) {
      var out = [], k, c;
      for (k = 0; k < 7; k++) {
        c = k === 0 ? COL.R : (k < 3 ? COL.G : COL.B);
        out.push(['c', 60 + 26 * k, y, 9, c[0], c[1], 2]);
      }
      return out;
    }
    var s1 = row(92).concat([['t', 60, 74, '1', 14, COL.R[0]], ['t', 99, 74, '2', 14, COL.G[0]], ['t', 177, 74, '4', 14, COL.B[0]]]);
    var s2 = row(114).concat(row(136), row(158), [P('M240,106L248,106L248,166L240,166', RD, 2), ['t', 272, 136, '×4', 16, RD], ['t', 340, 125, '28', 26, RD],
      P('M232,92L248,92', RD, 2), ['t', 272, 92, '7', 16, RD]]);
    A(2024, 9, {
      prompt: ["초록 구슬은 빨간 구슬의 2배이고 파란 구슬은 초록 구슬의 2배이다. 세 색 구슬의 총개수로 가능한 수는 24, 25, 26, 27, 28 중 어느 것인가?", "There are twice as many green marbles as red and twice as many blue as green. Which total is possible for these three colors among 24, 25, 26, 27 and 28?", "绿弹珠的数量是红弹珠的2倍，蓝弹珠的数量是绿弹珠的2倍。24、25、26、27、28中，哪个可能是三种弹珠的总数？"],
      base: base,
      steps: [
        { marks: s1, math: ['R : G : B = 1 : 2 : 4'] },
        { marks: s2, math: ['N = 7k ⇒ 28 = 7 × 4'] }
      ]
    });
  })();

  /* ---------- 10 ---------- */
  (function () {
    var xs = [], i, base = [], s1 = [], s2 = [];
    for (i = 0; i < 6; i++) xs.push(40 + 84 * i);
    base.push(P('M30,100L470,100', INK, 2));
    for (i = 0; i < 6; i++) {
      base.push(P('M' + xs[i] + ',94L' + xs[i] + ',106', INK, 2));
      base.push(['t', xs[i], 122, String(1980 + 10 * i), 12]);
    }
    base.push(['t', 40, 40, '338 ppm', 13]);
    base.push(['t', 460, 40, '?', 18]);
    base.push(['t', 250, 14, ['매년 +1.515 ppm', '+1.515 ppm each year', '每年 +1.515 ppm'], 13, '#5b6b7a']);
    for (i = 0; i < 5; i++) {
      var m = (xs[i] + xs[i + 1]) / 2;
      s1.push(P('M' + xs[i] + ',100Q' + m + ',62 ' + xs[i + 1] + ',100', BU, 2));
      s1.push(P('M' + (xs[i + 1] - 8) + ',90L' + xs[i + 1] + ',100L' + (xs[i + 1] - 11) + ',99', BU, 2));
      s1.push(['t', m, 68, '+15.15', 12, BU]);
    }
    s1.push(P('M40,148L40,156L460,156L460,148', RD, 2));
    s1.push(['t', 250, 166, ['50년', '50 yr', '50年'], 12, RD]);
    var v = ['353.15', '368.3', '383.45', '398.6', '413.75'];
    for (i = 0; i < 5; i++) s2.push(['t', xs[i + 1], 140, v[i], 12, i === 4 ? RD : INK]);
    s2.push(['c', 460, 100, 9, RD, 'none', 2]);
    s2.push(['t', 466, 60, '≈414', 15, RD]);
    A(2024, 10, {
      prompt: ["1980년 1월에 338 ppm이던 이산화탄소 농도가 매년 1.515 ppm씩 증가한다. 2030년 1월의 농도를 가장 가까운 정수로 나타내시오.", "The carbon dioxide level was 338 ppm in January 1980 and rises by 1.515 ppm each year. Find the level in January 2030 to the nearest whole ppm.", "1980年1月的二氧化碳浓度为338 ppm，此后每年增加1.515 ppm。求2030年1月的浓度，四舍五入到整数。"],
      base: base,
      steps: [
        { marks: s1, math: ['50 × 1.515 = 75.75'] },
        { marks: s2, math: ['338+75.75=413.75 ≈ 414'] }
      ]
    });
  })();
})();

(function () {
  var G = window.GFIELDAnnualInk;
  var INK = '#233a4d', LINE = '#344b60', RED = '#c92a2a', BLUE = '#1c6fb5', GRN = '#2b8a3e';
  function T(x, y, l, s, c) { return ['t', x, y, l, s || 17, c || INK]; }

  /* ---------- 11 : coordinate triangle ---------- */
  (function () {
    // One coordinate unit is 24 SVG units on both axes.
    var base = [
      ['p', 'M112 50 L160 146 L304 146 Z', LINE, 'none', 2],
      ['c', 112, 50, 3.5, LINE, '#fff', 1.5],
      ['c', 160, 146, 3.5, LINE, '#fff', 1.5],
      ['c', 304, 146, 3.5, LINE, '#fff', 1.5],
      T(88, 36, 'C(3,y)', 13), T(152, 170, 'A(5,7)', 13), T(322, 170, 'B(11,7)', 13),
      T(415, 40, ['넓이 12', 'area 12', '面积 12'], 16),
      T(415, 70, 'y>7', 16)
    ];
    G.add(2024, 11, {
      prompt: ["그림의 삼각형에서 C의 y좌표를 구하시오.", "What is the y-coordinate of C in the triangle shown?", "求图中三角形顶点C的y坐标。"],
      base: base,
      steps: [
        { marks: [['p', 'M160 146 H304', RED, 'none', 4], ['p', 'M160 152 V157 H304 V152', RED, 'none', 2], T(232, 169, '6', 16, RED)],
          math: ['11−5=6'] },
        { marks: [['p', 'M112 50 L160 146 L304 146 Z', GRN, 'rgba(255,224,130,0.45)', 2],
                  ['p', 'M112 50 V146', RED, 'none', 2],
                  ['p', 'M112 134 H124 V146', RED, 'none', 1.5],
                  ['c', 112, 50, 4, RED, RED, 2],
                  T(98, 102, '4', 16, RED), T(168, 46, 'y=11', 14, RED)],
          math: ['h=', ['12×2', '6'], '=4, y=7+4=11'] }
      ]
    });
  })();

  /* ---------- 12 : guppy tanks ---------- */
  (function () {
    var base = [], i, xs = [30, 135, 240, 345], k = [0, 1, 3, 6];
    for (i = 0; i < 4; i++) {
      base.push(['r', xs[i], 40, 80, 110, LINE, 'none', 2]);
      base.push(T(xs[i] + 40, 165, String(i + 1), 15));
    }
    var d = ['+1', '+2', '+3'];
    for (i = 0; i < 3; i++) {
      var x = xs[i];
      base.push(['p', 'M' + (x + 84) + ' 100 H' + (x + 100) + ' M' + (x + 95) + ' 96 L' + (x + 100) + ' 100 L' + (x + 95) + ' 104', LINE, 'none', 1.5]);
      base.push(T(x + 92, 88, d[i], 13));
    }
    base.push(T(458, 24, ['합계 90', 'total 90', '共 90'], 14));
    var s1 = [], s2 = [], j;
    for (i = 0; i < 4; i++) {
      for (j = 0; j < k[i]; j++) s1.push(['r', xs[i] + 4, 140 - 10 * j, 72, 10, BLUE, 'rgba(120,180,230,0.45)', 1.5]);
      s1.push(T(xs[i] + 40, 28, '+' + k[i], 15, BLUE));
      s2.push(['r', xs[i] + 4, 150 - 10 * k[i] - 40, 72, 40, GRN, 'rgba(160,220,160,0.45)', 1.5]);
      s2.push(T(xs[i] + 40, 150 - 10 * k[i] - 20, '20', 16, GRN));
    }
    s2.push(['p', 'M432 50 H438 V150 H432', RED, 'none', 2]);
    s2.push(T(462, 100, '26', 20, RED));
    G.add(2024, 12, {
      prompt: ["네 수조의 구피는 모두 90마리이다. 두 번째 수조부터 바로 앞 수조보다 각각 1마리, 2마리, 3마리 더 많다. 네 번째 수조에는 몇 마리가 있는가?", "Four tanks hold 90 guppies in all. Tanks 2, 3 and 4 have 1, 2 and 3 more guppies, respectively, than the tank just before them. How many are in tank 4?", "四个鱼缸里共有90条孔雀鱼。第二、三、四缸分别比前一缸多1条、2条、3条。第四缸里有多少条？"],
      base: base,
      steps: [
        { marks: s1, math: ['0+1+3+6=10'] },
        { marks: s2, math: ['x=', ['90−10', '4'], '=20, 6+20=26'] }
      ]
    });
  })();

  /* ---------- 13 : hop sequences ---------- */
  (function () {
    var base = [], k;
    base.push(['p', 'M20 90 H310', '#9aa8b5', 'none', 1.5]);
    for (k = 0; k <= 6; k++) base.push(['c', 30 + 45 * k, 90, 4, LINE, '#fff', 2]);
    for (k = 1; k <= 6; k++) base.push(T(30 + 45 * k - 22, 150, String(k), 14));
    base.push(T(165, 18, ['출발·도착: 지면', 'start/end: ground', '起点终点:地面'], 14));
    var s2 = [];
    s2.push(['p', 'M30 90 L75 66 L120 90 L165 114 L210 90 L255 66 L300 90', RED, 'none', 2.5]);
    s2.push(['c', 165, 114, 5, RED, RED, 2]);
    var pat = ['↑↑↓↓', '↑↓↑↓', '↑↓↓↑', '↓↑↑↓', '↓↑↓↑', '↓↓↑↑'];
    for (k = 0; k < 6; k++) {
      var y = 28 + 24 * k;
      s2.push(T(385, y, pat[k], 17, k == 5 ? RED : INK));
      if (k == 5) s2.push(['p', 'M463 ' + (y - 7) + ' L477 ' + (y + 7) + ' M477 ' + (y - 7) + ' L463 ' + (y + 7), RED, 'none', 2.5]);
      else s2.push(['p', 'M463 ' + y + ' l5 6 l11 -13', GRN, 'none', 2.5]);
    }
    G.add(2024, 13, {
      prompt: ["한 번에 한 단계씩 위아래로 뛰어 6번 이동한다. 지면에서 시작하고 끝내며 지면 아래로 내려가지 않는 순서는 몇 가지인가?", "A jumper makes six one-step moves up or down, starts and ends at ground level, and never goes below ground. How many sequences are possible?", "每次向上或向下跳一级，共跳六次；从地面出发并回到地面，且不落到地面以下，共有多少种顺序？"],
      base: base,
      steps: [
        { marks: [['p', 'M30 90 L75 66', BLUE, 'none', 3.5], ['p', 'M255 66 L300 90', BLUE, 'none', 3.5],
                  T(45, 60, '↑', 17, BLUE), T(288, 60, '↓', 17, BLUE), T(165, 48, '↑3 ↓3', 17, BLUE)],
          math: ['3+3=6'] },
        { marks: s2, math: ['C(4,2)−1=6−1=5'] }
      ]
    });
  })();

  /* ---------- 14 : shortest route graph ---------- */
  (function () {
    var P = { A: [30, 125], X: [101, 60], M: [173, 125], Y: [243, 60], C: [316, 125], Z: [459, 125] };
    function head(tx, ty, ux, uy, col) {
      var bx = tx - ux * 10, by = ty - uy * 10, nx = -uy * 4.5, ny = ux * 4.5;
      return ['p', 'M' + tx + ' ' + ty + ' L' + (bx + nx) + ' ' + (by + ny) + ' L' + (bx - nx) + ' ' + (by - ny) + ' Z', col, col, 1];
    }
    function seg(a, b) {
      var p = P[a], q = P[b], dx = q[0] - p[0], dy = q[1] - p[1], L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L;
      return { x1: p[0] + ux * 17, y1: p[1] + uy * 17, x2: q[0] - ux * 17, y2: q[1] - uy * 17, ux: ux, uy: uy };
    }
    function r1(v) { return Math.round(v * 10) / 10; }
    function edge(a, b) {
      var s = seg(a, b);
      return [['p', 'M' + r1(s.x1) + ' ' + r1(s.y1) + ' L' + r1(s.x2) + ' ' + r1(s.y2), LINE, 'none', 1.8],
              head(r1(s.x2), r1(s.y2), s.ux, s.uy, LINE)];
    }
    function hl(a, b) {
      var s = seg(a, b);
      return ['p', 'M' + r1(s.x1) + ' ' + r1(s.y1) + ' L' + r1(s.x2) + ' ' + r1(s.y2), RED, 'none', 4];
    }
    var base = [], n;
    var E = [['A', 'X'], ['A', 'M'], ['X', 'Y'], ['X', 'M'], ['M', 'Y'], ['Y', 'C'], ['Y', 'Z'], ['M', 'C'], ['C', 'Z']];
    E.forEach(function (e) { edge(e[0], e[1]).forEach(function (s) { base.push(s); }); });
    base.push(['p', 'M185 138 Q316 182 448 138', LINE, 'none', 1.8]);
    base.push(head(448, 138, 0.949, -0.316, LINE));
    for (n in P) {
      base.push(['c', P[n][0], P[n][1], 17, LINE, '#fff', 2]);
      base.push(T(P[n][0], P[n][1], n, 17));
    }
    var W = [[50, 88, '5'], [101, 140, '8'], [172, 46, '10'], [155, 84, '2'], [220, 102, '6'], [270, 102, '5'],
             [245, 140, '14'], [355, 76, '17'], [388, 140, '10'], [320, 169, '25']];
    W.forEach(function (w) { base.push(T(w[0], w[1], w[2], 14)); });
    G.add(2024, 14, {
      prompt: ["화살표 방향으로만 이동할 때 A에서 Z까지 가는 최단 경로의 길이는 몇 km인가?", "Following the arrows, what is the shortest distance from A to Z in kilometres?", "只能沿箭头方向走。从A到Z的最短路程是多少千米？"],
      base: base,
      steps: [
        { marks: [hl('A', 'X'), hl('X', 'M'), T(101, 32, '5', 16, RED), T(160, 160, '7', 16, RED),
                  ['p', 'M93 144 L109 131', RED, 'none', 2]],
          math: ['5+2=7<8'] },
        { marks: [hl('M', 'Y'), hl('Y', 'C'), T(243, 32, '13', 16, RED), T(316, 99, '18', 16, RED),
                  T(285, 32, '15', 14, '#888'), ['p', 'M274 40 L296 24', '#888', 'none', 1.5]],
          math: ['7+6=13, 13+5=18'] },
        { marks: [hl('C', 'Z'), T(430, 168, '32', 14, '#888'), T(405, 94, '30', 14, '#888'), T(388, 112, '28', 14, RED),
                  T(470, 92, '28', 20, RED)],
          math: ['min(32,30,28)=28'] }
      ]
    });
  })();

  /* ---------- 15 : repeated digit blocks ---------- */
  (function () {
    var base = [], i, cx = [], top = 'FLYFLY', bot = 'BUGBUG';
    for (i = 0; i < 6; i++) {
      cx[i] = 147 + 38 * i;
      base.push(['r', 130 + 38 * i, 30, 34, 34, LINE, '#fff', 2]);
      base.push(T(cx[i], 47, top[i], 20));
      base.push(['r', 130 + 38 * i, 100, 34, 34, LINE, '#fff', 2]);
      base.push(T(cx[i], 117, bot[i], 20));
    }
    base.push(T(90, 47, '8 ×', 20));
    base.push(T(62, 80, ['서로 다른 숫자', 'distinct digits', '数字互异'], 12));
    base.push(T(62, 160, ['FLYFLY 최대', 'FLYFLY greatest', 'FLYFLY 最大'], 12));
    base.push(T(100, 117, '=', 22));
    function digs(s, y, col) { var o = []; for (var j = 0; j < 6; j++) o.push(T(cx[j], y, s[j], 15, col)); return o; }
    var s1 = [['r', 127, 26, 112, 42, RED, 'none', 2], ['r', 243, 26, 112, 42, RED, 'none', 2],
              ['r', 127, 96, 112, 42, BLUE, 'none', 2], ['r', 243, 96, 112, 42, BLUE, 'none', 2],
              T(430, 47, '×1001', 17, RED), T(430, 117, '×1001', 17, BLUE)];
    var s2 = digs('124124', 78, RED).concat(digs('992992', 148, RED));
    s2.push(['e', cx[0] + 19, 117, 40, 22, RED, 'none', 2]);
    s2.push(T(430, 74, '125·8=1000', 14, RED), T(430, 94, '124·8=992', 14, RED));
    var s3 = [['p', 'M128 78 H356', RED, 'none', 2], ['p', 'M128 148 H356', RED, 'none', 2]];
    s3 = s3.concat(digs('123123', 20, GRN), digs('984984', 164, GRN));
    s3.push(['p', 'M395 130 l7 9 l14 -18', GRN, 'none', 3], T(450, 150, '1107', 22, GRN));
    G.add(2024, 15, {
      prompt: ["8 × FLYFLY = BUGBUG에서 서로 다른 문자는 서로 다른 숫자를 나타낸다. FLYFLY가 가장 클 때 두 세 자리 수 FLY와 BUG의 합은?", "In 8 × FLYFLY = BUGBUG, different letters stand for different digits. When FLYFLY is as large as possible, what is the sum of the numbers FLY and BUG?", "在8 × FLYFLY = BUGBUG中，不同字母代表不同数字。当FLYFLY最大时，三位数FLY和BUG的和是多少？"],
      base: base,
      steps: [
        { marks: s1, math: ['1001·8·FLY=1001·BUG'] },
        { marks: s2, math: ['125·8=1000, 124·8=992'] },
        { marks: s3, math: ['123+984=1107'] }
      ]
    });
  })();
})();

(function(){
var K='#344b60',B='#2f6db5',G='#2e8b57',O='#e08a1e',Rd='#c0392b',Pu='#7b4fb0';
var add=window.GFIELDAnnualInk.add;
function ln(a,b,c,d,col,w){return ['p','M'+a+' '+b+'L'+c+' '+d,col||K,'none',w||2];}
function grid(ox,oy,s,n){var o=[['r',ox,oy,s*n,s*n,K,'none',2]];for(var i=1;i<n;i++){o.push(ln(ox+i*s,oy,ox+i*s,oy+s*n,K,1));o.push(ln(ox,oy+i*s,ox+s*n,oy+i*s,K,1));}return o;}

/* 16 */
(function(){
var ox=20,oy=14,s=17,dots=[];
for(var i=0;i<5;i++){for(var j=0;j<6;j++){if(i<4||(i===4&&j<3))dots.push(['c',ox+8.5+s*j,oy+8.5+s*i,4,G,G,1]);}}
add(2024,16,{
prompt:["1부터 81까지의 정수를 9×9 격자에 한 번씩 놓을 때, 3의 배수가 놓인 행과 열 수의 합의 최솟값은 얼마인가?", "Place the integers 1 through 81 once each in a 9-by-9 grid. What is the least possible sum of the number of rows and columns containing multiples of 3?", "将1至81的整数各放入9×9方格一次。含有3的倍数的行数与列数之和最少是多少？"],
base:grid(ox,oy,s,9).concat([['t',390,26,'9 × 9',16]]),
steps:[
{marks:[['r',ox,oy,153,68,B,'rgba(47,109,181,0.15)',2],['r',ox,oy,51,153,B,'rgba(47,109,181,0.15)',2],['t',188,48,'r',18,B],['t',45,125,'c',18,B],['t',390,60,'r × c ≥ 27',16,B]],math:['r × c ≥ 27']},
{marks:[['r',ox,oy,85,85,O,'none',3],['t',390,82,'r + c ≤ 10',14,O],['t',390,104,'5×5=25<27',15,Rd]],math:['5 × 5 = 25 < 27']},
{marks:[['r',ox,oy,102,85,G,'none',3]].concat(dots).concat([['t',390,134,'4×6+3=27',15,G],['t',390,158,'5 + 6 = 11',17,G]]),math:['4×6+3=27, 5+6=11']}
]});
})();

/* 17 */
(function(){
var oxs=[20,150,280],oy=40,s=36;
function cc(g,i,j){return [oxs[g]+18+s*j,oy+18+s*i];}
var base=[];for(var g=0;g<3;g++)base=base.concat(grid(oxs[g],oy,s,3));
var m1=[],p;
for(var i=0;i<3;i++)for(var j=0;j<3;j++){if(i==1&&j==1)continue;p=cc(0,i,j);m1.push(ln(cc(0,1,1)[0],cc(0,1,1)[1],p[0],p[1],Rd,1.5));}
p=cc(0,1,1);m1.push(['c',p[0],p[1],11,Rd,'#fff',2]);m1.push(['t',p[0],p[1]+1,'W',13,Rd]);
m1.push(['t',oxs[0]+54,162,'0',16,Rd]);
var sh=[[0,0],[0,1],[1,0],[1,1]],sf=[[0,2],[1,2],[2,0],[2,1],[2,2]];
sh.forEach(function(a){m1.push(['r',oxs[1]+s*a[1],oy+s*a[0],s,s,Rd,'rgba(192,57,43,0.2)',1]);});
sf.forEach(function(a){p=cc(1,a[0],a[1]);m1.push(['c',p[0],p[1],5,G,G,1]);});
p=cc(1,0,0);m1.push(['c',p[0],p[1],11,Rd,'#fff',2]);m1.push(['t',p[0],p[1]+1,'W',13,Rd]);
m1.push(['t',oxs[1]+54,162,'5',16,G]);m1.push(['t',440,90,'4 × 5 = 20',15,G]);
var m2=[];
for(var i=0;i<2;i++)for(var j=0;j<3;j++)m2.push(['r',oxs[2]+s*j,oy+s*i,s,s,Rd,'rgba(192,57,43,0.2)',1]);
for(var j=0;j<3;j++){p=cc(2,2,j);m2.push(['c',p[0],p[1],5,G,G,1]);}
p=cc(2,0,1);m2.push(['c',p[0],p[1],11,Rd,'#fff',2]);m2.push(['t',p[0],p[1]+1,'W',13,Rd]);
m2.push(['t',oxs[2]+54,162,'3',16,G]);m2.push(['t',440,120,'4 × 3 = 12',15,G]);m2.push(['t',440,150,'20+12=32',16,B]);
add(2024,17,{
prompt:["3×3 체스판에 흰 왕과 검은 왕을 한 개씩 놓는다. 두 칸이 서로 다르고 변이나 꼭짓점을 공유하지 않도록 놓는 방법은 몇 가지인가?", "Place a white king and a black king on different squares of a 3×3 board. How many placements are possible if their squares cannot share an edge or a corner?", "在3×3的棋盘上放一个白王和一个黑王。两者所在的格子不能相同、共边或共顶点。共有多少种放法？"],
base:base,
steps:[{marks:m1,math:['4 × 5 = 20']},{marks:m2,math:['4 × 3 = 12, 20 + 12 = 32']}]});
})();

/* 18 */
(function(){
var cx=150,cy=92;
function pt(r,d){var a=d*Math.PI/180;return [+(cx+r*Math.cos(a)).toFixed(1),+(cy-r*Math.sin(a)).toFixed(1)];}
var a=pt(48,90),b=pt(72,90),c=pt(72,-18),d=pt(48,-18),e=pt(16,90),f=pt(16,-18);
var sector='M'+a+'L'+b+'A72 72 0 0 1 '+c+'L'+d+'A48 48 0 0 0 '+a+'Z';
add(2024,18,{
prompt:["반지름이 1, 2, 3인 동심원에서 가운데 고리 전체와 바깥 고리의 일부만 칠하니 전체 넓이의 절반이 되었다. 바깥 고리에서 칠한 부분의 중심각은?", "Concentric circles have radii 1, 2 and 3. The middle ring and part of the outer ring together cover half the disk. What central angle does that outer part span?", "三个同心圆的半径为1、2、3。中间圆环全部涂色，再涂最外层圆环的一部分，恰好占大圆面积的一半。最外层涂色部分的圆心角是多少度？"],
base:[['c',cx,cy,72,K,'none',2],['c',cx,cy,48,K,'rgba(47,109,181,0.25)',2],['c',cx,cy,24,K,'#fff',2],['c',cx,cy,2,K,K,1],ln(cx,cy,78,cy,K,1),['t',138,85,'1',12],['t',114,85,'2',12],['t',90,85,'3',12],['t',141,103,'O',12],['t',390,16,['전체 원의 절반이 색칠됨','Half of the disk is shaded','整个圆的一半被涂色'],12]],
steps:[
{marks:[['p','M150 108L150 114L174 114L174 108',B,'none',2.5],['p','M174 108L174 114L198 114L198 108',G,'none',2.5],['p','M198 108L198 114L222 114L222 108',O,'none',2.5],['t',162,92,'π',13,B],['t',186,92,'3π',13,B],['t',212,92,'5π',13,B],['t',390,36,'π·1² = π',14],['t',390,62,'π·2² = 4π',14],['t',390,88,'π·3² = 9π',14]],math:['4π − π = 3π, 9π − 4π = 5π']},
{marks:[['p','M150 20A72 72 0 0 1 150 164Z',O,'rgba(224,138,30,0.12)',2.5],['t',390,122,'4.5π − 3π = 1.5π',14,O]],math:[['9π','2'],' − 3π = ',['3π','2']]},
{marks:[['p',sector,Rd,'rgba(192,57,43,0.4)',2],ln(cx,cy,b[0],b[1],Rd,2.5),ln(cx,cy,c[0],c[1],Rd,2.5),['p','M'+e+'A16 16 0 0 1 '+f,Rd,'none',2],['t',150,14,'B',13,Rd],['t',pt(82,-18)[0]+4,pt(82,-18)[1]+4,'C',13,Rd],['t',390,152,'0.3 × 360° = 108°',14,Rd]],math:[['3','10'],' × 360° = 108°']}
]});
})();

/* 19 */
(function(){
var base=[],m1=[],m2=[],k,x,y;
for(k=0;k<15;k++){x=40+(k%5)*40;y=24+Math.floor(k/5)*46;base.push(['r',x,y,30,30,K,k<9?'#f3b0b0':'#fff',2]);
 m2.push(['t',x+15,y+16,k<5?'L':'H',16,k<5?B:K]);}
base.push(['t',390,36,['빨강 9','red 9','红 9'],14]);
base.push(['t',390,62,['흰색 6','white 6','白 6'],14]);
base.push(['t',390,88,['하이톱 10','high 10','高帮 10'],14]);
m1.push(['r',36,20,198,38,G,'none',3]);
m1.push(['t',390,122,['로탑 ≤ 5','low ≤ 5','低帮 ≤ 5'],14,G]);
m2.push(['r',36,66,158,38,Rd,'none',3]);
m2.push(['t',390,152,['빨강 하이 4','red high 4','红高帮 4'],14,Rd]);
add(2024,19,{
prompt:["운동화 15켤레 중 9켤레가 빨간색이고 10켤레가 하이톱이다. 전체에서 빨간색 하이톱이 차지하는 비율의 최솟값은?", "Of 15 pairs of sneakers, 9 are red and 10 are high-tops. What is the smallest possible fraction of all pairs that are red high-tops?", "15双运动鞋中有9双红色的，10双高帮的。红色高帮鞋占全部运动鞋的比例最小是多少？"],
base:base,
steps:[{marks:m1,math:['9 − 5 = 4']},{marks:m2,math:[['4','15']]}]});
})();

/* 20 */
(function(){
var Pp=[120,56],Q=[220,56],V=[220,156],W=[120,156],S=[154,38],R=[254,38],U=[254,138],T=[154,138];
function e(a,b,col,w){return ln(a[0],a[1],b[0],b[1],col,w);}
var base=[e(Pp,Q),e(Q,V),e(V,W),e(W,Pp),e(S,R),e(R,U),e(U,T),e(T,S),e(Pp,S),e(Q,R),e(V,U),e(W,T),
['t',108,52,'P',15],['t',232,66,'Q',15],['t',228,168,'V',15],['t',108,164,'W',15],['t',154,26,'S',15],['t',266,32,'R',15],['t',268,140,'U',15],['t',166,150,'T',15]];
function dot(p){return ['c',p[0],p[1],5,G,G,1];}
add(2024,20,{
prompt:["정육면체의 꼭짓점을 이용해 P를 꼭짓점으로 하는 정삼각형을 몇 개 만들 수 있는가?", "How many equilateral triangles with P as a vertex can be formed using the cube's vertices?", "利用正方体的顶点，可以组成多少个以P为顶点的等边三角形？"],
base:base,
steps:[
{marks:[e(Pp,Q,B,3.5),e(Pp,V,G,3.5),e(Pp,U,Rd,3.5),ln(300,40,330,40,B,3.5),ln(300,70,330,70,G,3.5),ln(300,100,330,100,Rd,3.5),['t',400,40,'a',16,B],['t',400,70,'a√2',16,G],['t',400,100,'a√3',16,Rd]],math:['a < a√2 < a√3']},
{marks:[e(Pp,Q,B,3.5),e(Pp,W,B,3.5),['p','M130 56L130 66L120 66',K,'none',2],['t',98,78,'90°',14,Rd],['t',400,130,['체대각 1','space 1','体对角 1'],13,Rd]],math:['90° ≠ 60°']},
{marks:[e(Pp,V,G,3.5),e(Pp,R,G,3.5),e(Pp,T,G,3.5),e(R,T,Pu,2.5),e(T,V,Pu,2.5),e(V,R,Pu,2.5),dot(R),dot(T),dot(V),['t',400,158,'C(3,2) = 3',16,Pu]],math:['C(3,2) = 3']}
]});
})();
})();

(function () {
  var Y = 2024, RED = '#c0392b', GRN = '#1e8449', INK = '#344b60', BLU = '#2e6da4';
  function K(x, y, l, s, c) { return ['t', x, y, l, s || 15, c || '#233a4d']; }
  function F(x, y, n, d, c) {
    c = c || '#233a4d';
    return [['t', x, y - 8, n, 13, c], ['p', 'M' + (x - 10) + ' ' + y + 'H' + (x + 10), c, 'none', 1.5], ['t', x, y + 9, d, 13, c]];
  }
  function L(d, c, w) { return ['p', d, c || RED, 'none', w || 2.5]; }
  function cat(a) { return a.reduce(function (s, v) { return s.concat(v); }, []); }
  var add = function (no, o) { window.GFIELDAnnualInk.add(Y, no, o); };

  /* ---------- 21 ---------- */
  (function () {
    var base = [], i;
    for (i = 0; i < 4; i++) base.push(['r', 40 + 100 * i, 48, 100, 28, INK, i < 3 ? '#cfe8c8' : '#fff3a0', 2]);
    for (i = 0; i < 5; i++) base.push(['r', 40 + 80 * i, 110, 80, 28, INK, i < 4 ? '#cfe8c8' : '#fff3a0', 2]);
    base.push(K(140, 63, '3 : 1', 15), K(120, 125, '4 : 1', 15));
    base.push(K(330, 96, ['노랑 +3, −5', 'yellow +3, −5', '黄 +3, −5'], 13));
    add(21, {
      prompt: ["초록 개구리 3마리는 노란색으로, 노란 개구리 5마리는 초록색으로 변했다. 초록과 노랑의 마릿수 비가 3∶1에서 4∶1로 바뀌었다면 지금 초록 개구리가 몇 마리 더 많은가?", "Three green frogs turn yellow and five yellow frogs turn green. The green-to-yellow ratio changes from 3∶1 to 4∶1. How many more green than yellow frogs are there now?", "3只绿蛙变成黄色，5只黄蛙变成绿色。绿蛙与黄蛙的数量比从3∶1变为4∶1。现在绿蛙比黄蛙多几只？"],
      base: base,
      steps: [
        { marks: cat([[L('M390 80L399 107'), L('M399 107L393 100'), L('M399 107L402 98'), K(466, 93, '−2', 14, RED)], F(466, 62, '1', '4', BLU), F(466, 124, '1', '5', BLU)]),
          math: [['1', '4'], ' → ', ['1', '5'], ',  −5+3 = −2'] },
        { marks: cat([[L('M40 44V40H440V44', GRN, 2), K(240, 27, '40', 16, GRN), L('M360 146V152H440V146', RED, 2), K(400, 164, '2', 15, RED)], F(462, 158, '1', '20', RED)]),
          math: [['1', '4'], ' − ', ['1', '5'], ' = ', ['1', '20'], ',  T = 40'] },
        { marks: [K(250, 125, '32', 16, GRN), K(400, 125, '8', 16, RED), L('M120 148V154H360V148', BLU, 2), K(240, 166, '24', 16, BLU)],
          math: ['40 − 8 = 32 ;  32 − 8 = 24'] }
      ]
    });
  })();

  /* ---------- 22 ---------- */
  (function () {
    var cx = 120, cy = 91;
    add(22, {
      prompt: ["두께가 0.015인치인 테이프를 빈틈없이 감았다. 안지름은 2인치, 바깥지름은 4인치이다. 길이를 인치로 구하여 백의 자리까지 반올림하시오.", "A tightly wound roll of tape has inner and outer diameters of 2 and 4 inches. The tape is 0.015 inches thick. Find its length to the nearest hundred inches.", "厚0.015英寸的胶带紧密卷成一卷，内径和外径分别是2英寸和4英寸。求胶带的长度，以英寸为单位，四舍五入到百位。"],
      base: [['c', cx, cy, 76, INK, '#d8e6f2', 2], ['c', cx, cy, 38, INK, '#ffffff', 2], K(cx, 32, 'd=4', 13), K(cx, 78, 'd=2', 13),
        K(350, 30, ['두께 0.015', 'thickness 0.015', '厚 0.015'], 14)],
      steps: [
        { marks: [['c', cx, cy, 76, RED, 'none', 3], ['c', cx, cy, 38, RED, 'none', 3], L('M120 91L93 118', BLU, 2.5), L('M120 91L174 145', GRN, 2.5), K(96, 102, '1', 13, BLU), K(172, 128, '2', 13, GRN), K(177, 91, '3π', 15, RED)],
          math: ['A = π(2² − 1²) = 3π'] },
        { marks: [L('M200 91L228 106', RED, 2), L('M228 106L219 107', RED, 2), L('M228 106L224 98', RED, 2), ['r', 232, 100, 248, 12, RED, '#f4d6a0', 2], K(356, 86, 'ℓ', 16, RED), L('M232 122V128H480V122', GRN, 2), K(356, 144, '≈ 628 → 600', 15, GRN)],
          math: ['ℓ = ', ['3π', '0.015'], ' = 200π ≈ 628'] }
      ]
    });
  })();

  /* ---------- 23 ---------- */
  (function () {
    var base = [], i, j;
    var ex = [[0, 0], [0, 1], [1, 2], [1, 3]];
    ex.forEach(function (c) { base.push(['r', 30 + 30 * c[0], 30 + 30 * c[1], 30, 30, '#999', '#f6dca0', 1]); });
    for (i = 0; i <= 2; i++) base.push(L('M' + (30 + 30 * i) + ' 30V150', INK, 1.5));
    for (j = 0; j <= 4; j++) base.push(L('M30 ' + (30 + 30 * j) + 'H90', INK, 1.5));
    base.push(L('M30 30L90 150', RED, 3));
    base.push(K(60, 166, ['예: 4칸', 'ex: 4', '例: 4格'], 13));
    base.push(K(300, 20, '(2000,3000) → (5000,8000)', 13));
    var gx = 200, gy = 160, c = 24, g1 = [];
    for (i = 0; i <= 3; i++) g1.push(L('M' + (gx + c * i) + ' 40V160', INK, 1.2));
    for (j = 0; j <= 5; j++) g1.push(L('M200 ' + (gy - c * j) + 'H272', INK, 1.2));
    g1.push(L('M200 160L272 40', RED, 3), K(236, 169, '3', 13), K(188, 100, '5', 13), K(320, 100, '×1000', 16, BLU));
    var g2 = [], cells = [[0, 0], [0, 1], [1, 1], [1, 2], [1, 3], [2, 3], [2, 4]];
    cells.forEach(function (q) { g2.push(['c', gx + c * q[0] + 12, gy - c * q[1] - 12, 5, '#b9770e', '#f6b94d', 1.5]); });
    [[1, 5 / 3], [2, 10 / 3], [0.6, 1], [1.2, 2], [1.8, 3], [2.4, 4]].forEach(function (p) { g2.push(['c', gx + c * p[0], gy - c * p[1], 3, RED, RED, 1]); });
    g2.push(K(296, 60, '7', 18, '#b9770e'));
    var g3 = [L('M360 160L384 120L408 80L432 40', RED, 3)];
    [[360, 160], [384, 120], [408, 80], [432, 40]].forEach(function (p) { g3.push(['c', p[0], p[1], 4, RED, '#fff', 2]); });
    g3.push(K(390, 142, '7', 12), K(414, 102, '7', 12), K(438, 62, '7', 12), K(458, 124, '7000', 17, GRN));
    add(23, {
      prompt: ["두 점 (2000, 3000)과 (5000, 8000)을 잇는 선분이 내부를 지나는 단위 정사각형은 몇 개인가?", "How many unit squares have their interiors crossed by the segment from (2000, 3000) to (5000, 8000)?", "连接(2000, 3000)和(5000, 8000)的线段穿过多少个单位正方形的内部？"],
      base: base,
      steps: [
        { marks: g1, math: ['(3000,5000) = 1000·(3,5)'] },
        { marks: g2, math: ['1 + 2 + 4 = 7'] },
        { marks: g3, math: ['1000 × 7 = 7000'] }
      ]
    });
  })();

  /* ---------- 24 ---------- */
  (function () {
    add(24, {
      prompt: ["그림에서 기울어진 네 변은 각각 밑변과 45°의 각을 이룬다. 두 봉우리의 높이가 8피트와 12피트이고 넓이가 183제곱피트일 때, 밑변에서 골짜기까지의 높이는?", "All slopes make a 45° angle with the base. The peaks are 8 and 12 feet high. If the area is 183 square feet, how high is the valley above the base?", "图中各斜边与底边的夹角都是45°。两个峰高分别为8英尺和12英尺，图形面积为183平方英尺。谷底距底边多高？"],
      base: [['p', 'M40 165H460', INK, 'none', 2],
        ['p', 'M70 165L166 69L202 105L286 21L430 165Z', INK, '#cfe0f0', 2.5],
        L('M158 77L166 85L174 77', INK, 1.5), L('M278 29L286 37L294 29', INK, 1.5),
        ['c', 202, 105, 3, INK, INK, 1], K(166, 56, '8', 15), K(312, 24, '12', 15),
        K(420, 70, ['넓이 183', 'area 183', '面积 183'], 13)],
      steps: [
        { marks: [['p', 'M142 165L202 105L262 165Z', RED, '#f9d5d3', 1.5], L('M202 105L262 165', RED, 2.5), L('M202 105L142 165', RED, 2.5),
          L('M196 111L202 117L208 111', GRN, 1.5), L('M169 132L175 138', GRN, 1.5), L('M229 138L235 132', GRN, 1.5),
          L('M166 69V165', '#7f8c8d', 1.5), L('M286 21V165', '#7f8c8d', 1.5), L('M202 105V165', GRN, 2.5), K(190, 135, 'h', 15, GRN)],
          math: ['H₁=8 , H₂=12 , H₃=h'] },
        { marks: [K(118, 150, '64', 16, BLU), K(350, 150, '144', 16, BLU), K(225, 150, 'h²', 16, RED),
          L('M166 157H174V165', '#7f8c8d', 1.2), L('M286 157H294V165', '#7f8c8d', 1.2), L('M202 157H210V165', GRN, 1.2)],
          math: ['8²=64, 12²=144, ½·(2h)·h=h²'] },
        { marks: [['p', 'M142 165L202 105L262 165Z', RED, 'none', 4], K(205, 60, 'h=5', 15, GRN), L('M205 70V96', GRN, 2), L('M205 96L201 89', GRN, 2), L('M205 96L209 89', GRN, 2)],
          math: ['183=64+144−h², h²=25, h=5'] }
      ]
    });
  })();

  /* ---------- 25 ---------- */
  (function () {
    var base = [], i, j, m1 = [], m2 = [], m3 = [];
    for (i = 0; i < 4; i++) {
      base.push(K(26, 45 + 30 * i, String(i + 1), 12));
      for (j = 0; j < 3; j++) base.push(['r', 40 + 40 * j, 30 + 30 * i, 40, 30, INK, '#e8eef4', 2]);
    }
    base.push(K(100, 19, ['4×3 좌석', '4×3 seats', '4×3 座位'], 13));
    base.push(K(350, 24, ['승객 8, 빈자리 4', '8 seated, 4 empty', '8人入座,4空位'], 13));
    function X(x, y) { return L('M' + (x + 3) + ' ' + (y + 3) + 'L' + (x + 13) + ' ' + (y + 13) + 'M' + (x + 13) + ' ' + (y + 3) + 'L' + (x + 3) + ' ' + (y + 13), RED, 2); }
    function XL(x, y, w, h) { var a = x + w * 0.2, b = x + w * 0.8, t = y + h * 0.2, u = y + h * 0.8; return L('M' + a + ' ' + t + 'L' + b + ' ' + u + 'M' + b + ' ' + t + 'L' + a + ' ' + u, RED, 2.5); }
    [[0, 0], [1, 2], [2, 1], [3, 0]].forEach(function (q) { m1.push(XL(40 + 40 * q[1], 30 + 30 * q[0], 40, 30)); });
    m1.push(K(100, 166, 'C(12,4) = 495', 14, BLU));
    var xs = [215, 305, 395], pats = [
      [[0, 0], [1, 1], [2, 2], [3, 1]],
      [[0, 0], [0, 2], [1, 1], [2, 0]],
      [[0, 0], [0, 2], [1, 0], [1, 2]]];
    var lab = ['1,1,1,1', '2,1,1,0', '2,2,0,0'], cnt = ['81', '108', '6'];
    for (var p = 0; p < 3; p++) {
      for (i = 0; i < 4; i++) for (j = 0; j < 3; j++) m2.push(['r', xs[p] + 16 * j, 52 + 16 * i, 16, 16, INK, '#ffffff', 1.2]);
      pats[p].forEach(function (q) { m2.push(X(xs[p] + 16 * q[1], 52 + 16 * q[0])); });
      m2.push(K(xs[p] + 24, 128, lab[p], 13));
      m3.push(K(xs[p] + 24, 150, cnt[p], 16, GRN));
      m3.push(L('M' + xs[p] + ' 112V108H' + (xs[p] + 48) + 'V112', GRN, 2));
      m3.push(L('M' + xs[p] + ' 157V161H' + (xs[p] + 48) + 'V157', GRN, 2));
    }
    m3.push(L('M215 168V172H443V168', BLU, 2.5), L('M329 172V176', BLU, 2.5), L('M325 172L329 176L333 172', BLU, 2.5));
    add(25, {
      prompt: ["그림의 12석 중 빈자리 4개를 무작위로 고른다. 같은 줄에 좌우로 붙어 있는 빈자리가 적어도 한 쌍 있을 확률은?", "Four of the 12 seats shown are chosen uniformly at random to be empty. What is the probability that at least two empty seats are side by side in the same row?", "从图中12个座位随机选4个作为空位。同一排中至少有一对左右相邻的空位的概率是多少？"],
      base: base,
      steps: [
        { marks: m1, math: ['C(12,4) = 495'] },
        { marks: m2, math: ['(1,1,1,1) (2,1,1,0) (2,2,0,0)'] },
        { marks: m3, math: ['1 − ', ['81+108+6', '495'], ' = ', ['20', '33']] }
      ]
    });
  })();
})();
