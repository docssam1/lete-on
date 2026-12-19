// GFIELD · AMC 8 2018 · handwritten solutions
(function(){
var API=window.GFIELDAnnualInk, Y=2018;
var K='#344b60', R='#c0392b', G='#1e8449', B='#2471a3';

/* ---------- 1 ---------- */
(function(){
  var ticks=[], i;
  for(i=0;i<=20;i++){ ticks.push(['p','M'+(30+22*i)+' 40 L'+(30+22*i)+' 68',K,'none',1.5]); }
  var nl=[['p','M200 150 L470 150',K,'none',2]];
  nl.push(['p','M220 143 L220 157',K,'none',2]);
  nl.push(['p','M440 143 L440 157',K,'none',2]);
  nl.push(['p','M330 145 L330 155',K,'none',1.5]);
  nl.push(['t',220,168,'14',15]);
  nl.push(['t',440,168,'15',15]);
  nl.push(['t',338,168,'14.5',13,B]);
  API.add(Y,1,{
    prompt:['축척 1:20 모형의 높이를 정수로 구하시오.','Find the model height at scale 1:20, to a whole foot.','按1:20的比例求模型高度,取整数英尺。'],
    base:[
      ['t',250,24,['실제 289 ft','actual 289 ft','实际 289 ft'],16],
      ['r',30,40,440,28,K,'#eef3f7',2],
      ['t',250,98,'1 : 20',18,B]
    ],
    steps:[
      {marks:ticks.concat([
        ['r',30,40,22,28,G,'#b9e3c6',2.5],
        ['r',30,108,22,22,G,'#b9e3c6',2.5],
        ['p','M30 68 L30 108 M52 68 L52 108',G,'none',1.5],
        ['t',130,120,['20등분 중 1칸','1 of 20 parts','20份中的1份'],14,G]
      ]),math:['h = ',['289','20']]},
      {marks:nl.concat([
        ['c',319,150,5,R,R,2],
        ['t',319,132,'14.45',15,R],
        ['p','M312 142 Q270 122 228 142 M228 142 L236 140 M228 142 L231 134',R,'none',2],
        ['c',220,150,11,G,'none',3]
      ]),math:[['289','20'],' = 14.45 ≈ 14']}
    ]});
})();

/* ---------- 2 ---------- */
(function(){
  var base=[], s1=[], s2=[], k, cx;
  for(k=1;k<=6;k++){
    cx=55+78*(k-1);
    base.push(['r',cx-33,28,66,50,K,'#f4f7fa',2]);
    base.push(['t',cx-15,52,'1+',17]);
    base.push(['t',cx+11,44,'1',14]);
    base.push(['p','M'+(cx+3)+' 52 L'+(cx+19)+' 52',K,'none',1.5]);
    base.push(['t',cx+11,63,''+k,14]);
    s1.push(['t',cx,108,''+(k+1),17,B]);
    s1.push(['p','M'+(cx-12)+' 118 L'+(cx+12)+' 118',B,'none',2]);
    s1.push(['t',cx,135,''+k,17,B]);
    s1.push(['p','M'+cx+' 80 L'+cx+' 94',B,'none',1.5]);
    if(k<6){
      s2.push(['p','M'+(cx+9)+' 113 L'+(cx+69)+' 130',R,'none',2]);
    }
  }
  s2.push(['c',55,135,13,G,'none',3]);
  s2.push(['c',445,108,13,G,'none',3]);
  s2.push(['t',250,163,['남는 것: 7 ÷ 1','left: 7 ÷ 1','剩下:7÷1'],15,G]);
  API.add(Y,2,{
    prompt:['이웃한 분수를 곱할 때 약분되는 수를 찾아 값을 구하시오.','Multiply the six factors and cancel to find the value.','把六个因数相乘,约分后求值。'],
    base:base,
    steps:[
      {marks:s1,math:[['2','1'],' · ',['3','2'],' ··· ',['7','6']]},
      {marks:s2,math:[['2·3·4·5·6·7','1·2·3·4·5·6'],' = 7']}
    ]});
})();

/* ---------- 3 ---------- */
(function(){
  var names=['A','B','C','D','E','F'];
  var cx=250, cy=91, rr=52, lr=74, i, base=[], P=[];
  function pos(i,r){var a=(-90+60*i)*Math.PI/180; return [cx+r*Math.cos(a), cy+r*Math.sin(a)];}
  for(i=0;i<6;i++){
    P[i]=pos(i,rr);
    base.push(['c',P[i][0],P[i][1],14,K,'#f4f7fa',2]);
    base.push(['t',P[i][0],P[i][1]+1,names[i],16]);
  }
  base.push(['p','M236 91 A14 14 0 1 1 264 91 M264 91 L259 84 M264 91 L270 85',B,'none',1.5]);
  function X(i,c){var p=P[i];return ['p','M'+(p[0]-11)+' '+(p[1]-11)+' L'+(p[0]+11)+' '+(p[1]+11)+' M'+(p[0]+11)+' '+(p[1]-11)+' L'+(p[0]-11)+' '+(p[1]+11),c,'none',3];}
  function L(i,s,c){var q=pos(i,lr);return ['t',q[0]+(i==0||i==3?0:(i<3?12:-12)),q[1],s,16,c];}
  API.add(Y,3,{
    prompt:['7의 배수이거나 7이 들어간 수에서 빠질 때 마지막 사람은?','Who is left last when 7-multiples or numbers with digit 7 exit?','逢7的倍数或含数字7就出列,最后留下谁?'],
    base:base,
    steps:[
      {marks:[X(0,R),L(0,'7',R),L(1,'8',B),
        ['p','M'+(P[0][0]+14)+' '+(P[0][1]+2)+' L'+(P[1][0]-6)+' '+(P[1][1]-12),B,'none',2],
        ['t',60,60,'7  14  17',15,R],['t',60,84,'21  27',15,R]],
       math:['7, 14, 17, 21, 27']},
      {marks:[X(2,R),X(5,R),X(1,R),X(4,R),
        L(2,'14',R),L(5,'17',R),L(1,'21',R),L(4,'27',R),
        ['c',P[3][0],P[3][1],19,G,'none',3.5]],
       math:['14 C, 17 F, 21 B, 27 E']}
    ]});
})();

/* ---------- 4 ---------- */
(function(){
  function T(x,y){return [170+30*x,135-30*y];}
  function path(pts,close){return 'M'+pts.map(function(p){var q=T(p[0],p[1]);return q[0]+' '+q[1];}).join(' L')+(close?' Z':'');}
  var base=[], i;
  for(i=-1;i<=4;i++){
    base.push(['p',path([[i,-1],[i,4]]),'#c9d3dc','none',1]);
    base.push(['p',path([[-1,i],[4,i]]),'#c9d3dc','none',1]);
  }
  base.push(['p',path([[0,0],[1,-1],[2,0],[3,0],[4,1],[3,2],[3,3],[2,4],[1,3],[0,3],[-1,2],[0,1]],true),K,'none',3]);
  var tris=[[[0,0],[2,0],[1,-1]],[[3,0],[3,2],[4,1]],[[3,3],[1,3],[2,4]],[[0,3],[0,1],[-1,2]]];
  var cent=[[1,-0.6],[3.6,1],[2,3.6],[-0.6,2]];
  var s2=[];
  tris.forEach(function(t,j){
    s2.push(['p',path(t,true),G,'#b9e3c6',2]);
    var c=T(cent[j][0],cent[j][1]);
    s2.push(['t',c[0],c[1]+4,'1',14,G]);
  });
  var a=T(1.5,1.5), b=T(1.5,2.55), c2=T(0.45,1.5);
  API.add(Y,4,{
    prompt:['격자 위 열두 변 도형의 넓이를 cm²로 구하시오.','Find the area of the twelve-sided grid figure in cm².','求方格纸上十二边形的面积(cm²)。'],
    base:base,
    steps:[
      {marks:[['p',path([[0,0],[3,0],[3,3],[0,3]],true),B,'#d6e9f8',3],
        ['t',a[0],a[1]+6,'9',22,B],['t',b[0],b[1],'3',14,B],['t',c2[0],c2[1]+5,'3',14,B],
        ['t',400,50,'3 × 3',18,B]],
       math:['3 × 3 = 9']},
      {marks:s2.concat([
        ['t',400,100,'b = 2, h = 1',16,G],
        ['t',400,140,'4 × 1 = 4',18,G]]),
       math:['9 + 4 = 13']}
    ]});
})();

/* ---------- 5 ---------- */
(function(){
  var cols=[40,110,180,250,320,410];
  var top=['1','3','5','···','2017','2019'];
  var bot=[null,'−2','−4','···','−2016','−2018'];
  var base=[], i;
  for(i=0;i<6;i++){
    base.push(['t',cols[i],55,top[i],19]);
    if(bot[i]) base.push(['t',cols[i],95,bot[i],19]);
  }
  var s1=[['c',40,55,20,G,'none',3]], s2=[];
  [1,2,4,5].forEach(function(j){
    s1.push(['e',cols[j],75,32,38,B,'none',2.5]);
    s1.push(['t',cols[j],133,'= 1',17,B]);
  });
  s2.push(['t',40,133,'+ 1',17,G]);
  s2.push(['p','M90 142 L90 150 L430 150 L430 142 M260 150 L260 156',R,'none',2.5]);
  s2.push(['t',260,170,['짝수 2~2018: 1009쌍','evens 2–2018: 1009 pairs','偶数2~2018:1009对'],15,R]);
  API.add(Y,5,{
    prompt:['홀수와 바로 앞 짝수를 짝지어 식의 값을 구하시오.','Pair each odd term with the even term before it and evaluate.','把每个奇数与前一个偶数配对,求式子的值。'],
    base:base,
    steps:[
      {marks:s1,math:['(3 − 2) = (5 − 4) = 1']},
      {marks:s2,math:['1009 + 1 = 1010']}
    ]});
})();
})();

(function () {
  var A = window.GFIELDAnnualInk;
  var INK = '#233a4d', LN = '#344b60', BLUE = '#2f6f9f', GRN = '#2e8b57', RED = '#c0392b', ORG = '#e08a1e';
  function T(x, y, l, s, c) { return ['t', x, y, l, s || 16, c || INK]; }

  // ---------- Problem 6 ----------
  (function () {
    var base = [
      T(50, 38, ['해안 10마일', '10 mi coast', '海岸 10英里'], 13, BLUE),
      T(230, 38, ['고속 50마일', '50 mi highway', '高速 50英里'], 13, GRN),
      ['p', 'M20 60 H80', BLUE, 'none', 6],
      ['p', 'M80 60 H380', GRN, 'none', 6],
      T(50, 80, ['30분', '30 min', '30分钟'], 14, BLUE),
      T(230, 80, ['3배 속력', '3x speed', '3倍速度'], 14, GRN)
    ];
    var s1 = [
      ['r', 80, 50, 60, 20, RED, 'rgba(224,138,30,0.30)', 2],
      T(110, 100, ['10분', '10 min', '10分钟'], 14, RED)
    ];
    var s2 = [];
    for (var k = 1; k <= 4; k++) {
      s2.push(['p', 'M' + (80 + 60 * k) + ' 48 V72', RED, 'none', 2]);
      s2.push(T(110 + 60 * k, 100, '10', 14, RED));
    }
    s2.push(['r', 20, 125, 120, 16, BLUE, 'rgba(47,111,159,0.25)', 2]);
    s2.push(['r', 140, 125, 200, 16, GRN, 'rgba(46,139,87,0.25)', 2]);
    s2.push(T(80, 133, '30', 13, BLUE));
    s2.push(T(240, 133, '50', 13, GRN));
    s2.push(['p', 'M20 148 V154 H340 V148', INK, 'none', 2]);
    s2.push(T(180, 164, '30 + 50 = 80', 15, RED));
    A.add(2018, 6, {
      prompt: ['같은 길을 3배 빠르게 가면 시간이 얼마나 줄까?', 'Compare the time for equal miles at triple speed, then total the trip.', '相同路程速度变三倍，时间如何变？求全程用时。'],
      base: base,
      steps: [
        { marks: s1, math: [['30', '3'], ' = 10'] },
        { marks: s2, math: ['50 + 30 = 80'] }
      ]
    });
  })();

  // ---------- Problem 7 ----------
  (function () {
    var d = ['2', '0', '1', '8', 'U'], base = [];
    for (var i = 0; i < 5; i++) {
      base.push(['r', 40 + 72 * i, 30, 60, 56, LN, 'none', 2]);
      base.push(T(70 + 72 * i, 60, d[i], 28, i === 4 ? BLUE : INK));
    }
    var s1 = [
      ['p', 'M40 94 V102 H316 V94', GRN, 'none', 2],
      T(178, 116, '2+0+1+8=11', 15, GRN),
      ['r', 328, 30, 60, 56, RED, 'rgba(224,138,30,0.25)', 3],
      T(358, 116, '7', 22, RED),
      T(214, 140, '11 + 7 = 18', 15, RED)
    ];
    var s2 = [
      ['r', 40, 152, 300, 16, BLUE, 'rgba(47,111,159,0.22)', 2],
      T(190, 160, '8 × 2523', 13, BLUE),
      ['r', 340, 152, 36, 16, RED, 'rgba(224,138,30,0.45)', 2],
      T(358, 160, '3', 13, RED),
      T(430, 160, '= 20184 + 3', 12, INK)
    ];
    A.add(2018, 7, {
      prompt: ['9로 나누어떨어지게 U를 정하고 8로 나눈 나머지를 찾자.', 'Pick U so the number is a multiple of 9, then find the remainder mod 8.', '先确定U使其被9整除，再求除以8的余数。'],
      base: base,
      steps: [
        { marks: s1, math: ['11 + U = 18, U = 7'] },
        { marks: s2, math: ['20187 = 8×2523 + 3'] }
      ]
    });
  })();

  // ---------- Problem 8 ----------
  (function () {
    var f = [1, 3, 2, 6, 8, 3, 2], prod = [1, 6, 6, 24, 40, 18, 14];
    var base = [['p', 'M40 130 H470 M40 130 V40', LN, 'none', 2]];
    [2, 4, 6, 8].forEach(function (v) {
      base.push(['p', 'M36 ' + (130 - 10 * v) + ' H44', LN, 'none', 1.5]);
      base.push(T(26, 130 - 10 * v, String(v), 11));
    });
    f.forEach(function (n, i) {
      var x = 80 + 60 * i;
      base.push(['r', x - 18, 130 - 10 * n, 36, 10 * n, BLUE, 'rgba(120,170,210,0.45)', 2]);
      base.push(T(x, 130 - 10 * n - 9, String(n), 13));
      base.push(T(x, 142, String(i + 1), 13));
    });
    var s1 = [];
    f.forEach(function (n, i) {
      var x = 80 + 60 * i;
      s1.push(['r', x - 18, 130 - 10 * n, 36, 10 * n, ORG, 'rgba(224,138,30,0.35)', 2]);
    });
    s1.push(T(150, 24, '1+3+2+6+8+3+2 = 25', 15, RED));
    var s2 = [T(22, 158, 'd·n', 12, GRN)];
    prod.forEach(function (p, i) { s2.push(T(80 + 60 * i, 158, String(p), 14, GRN)); });
    s2.push(['p', 'M281.6 44 V130', RED, 'none', 2.5]);
    s2.push(T(400, 28, '109 ÷ 25 = 4.36', 15, RED));
    A.add(2018, 8, {
      prompt: ['막대 높이는 학생 수다. 평균 운동 일수를 구하자.', 'Bar heights are student counts; find the mean number of exercise days.', '柱高表示学生人数，求平均锻炼天数。'],
      base: base,
      steps: [
        { marks: s1, math: ['1+3+2+6+8+3+2 = 25'] },
        { marks: s2, math: [['109', '25'], ' = 4.36'] }
      ]
    });
  })();

  // ---------- Problem 9 ----------
  (function () {
    var ox = 40, oy = 26, u = 12, base = [
      ['r', ox, oy, 16 * u, 12 * u, LN, 'none', 2.5],
      T(ox + 8 * u, 16, '16', 14),
      T(26, oy + 6 * u, '12', 14)
    ];
    var s1 = [
      ['r', ox, oy, 16 * u, u, ORG, 'rgba(224,138,30,0.35)', 1],
      ['r', ox, oy + 11 * u, 16 * u, u, ORG, 'rgba(224,138,30,0.35)', 1],
      ['r', ox, oy + u, u, 10 * u, ORG, 'rgba(224,138,30,0.35)', 1],
      ['r', ox + 15 * u, oy + u, u, 10 * u, ORG, 'rgba(224,138,30,0.35)', 1],
      ['r', ox + u, oy + u, 14 * u, 10 * u, BLUE, 'none', 2],
      T(ox + 8 * u, oy + 2.4 * u, '14', 13, BLUE),
      T(ox + 2.4 * u, oy + 6 * u, '10', 13, BLUE),
      T(370, 50, ['1×1 타일', '1×1 tiles', '1×1 瓷砖'], 14, ORG),
      T(370, 82, '192 − 140 = 52', 15, ORG)
    ];
    var s2 = [];
    for (var k = 1; k < 7; k++) s2.push(['p', 'M' + (ox + u + 24 * k) + ' ' + (oy + u) + ' V' + (oy + 11 * u), GRN, 'none', 1.5]);
    for (var j = 1; j < 5; j++) s2.push(['p', 'M' + (ox + u) + ' ' + (oy + u + 24 * j) + ' H' + (ox + 15 * u), GRN, 'none', 1.5]);
    s2.push(['r', ox + 8 * u - 22, oy + 6 * u - 11, 44, 22, GRN, '#ffffff', 1.5]);
    s2.push(T(ox + 8 * u, oy + 6 * u, '7×5=35', 12, GRN));
    s2.push(T(370, 112, ['2×2 타일', '2×2 tiles', '2×2 瓷砖'], 14, GRN));
    s2.push(T(370, 142, '140 ÷ 4 = 35', 15, GRN));
    A.add(2018, 9, {
      prompt: ['거실 바닥을 테두리와 안쪽으로 나누어 타일 수를 세자.', 'Split the floor into a one-foot rim and an interior, then count tiles.', '把地面分成一圈边框和内部，数出瓷砖总数。'],
      base: base,
      steps: [
        { marks: s1, math: ['192 − 140 = 52'] },
        { marks: s2, math: ['52 + 35 = 87'] }
      ]
    });
  })();

  // ---------- Problem 10 ----------
  (function () {
    var nums = ['1', '2', '4'], ys = [20, 46, 72], len = [192, 96, 48], lab = ['1', '½', '¼'];
    var base = [];
    nums.forEach(function (n, i) {
      base.push(['c', 34, ys[i] + 8, 11, LN, 'none', 2]);
      base.push(T(34, ys[i] + 8, n, 14));
    });
    var s1 = [];
    nums.forEach(function (n, i) {
      s1.push(['r', 60, ys[i], len[i], 16, BLUE, 'rgba(120,170,210,0.4)', 2]);
      s1.push(T(60 + len[i] + 16, ys[i] + 8, lab[i], 14, BLUE));
    });
    s1.push(['r', 60, 104, 192, 18, BLUE, 'rgba(120,170,210,0.4)', 2]);
    s1.push(['r', 252, 104, 96, 18, BLUE, 'rgba(120,170,210,0.4)', 2]);
    s1.push(['r', 348, 104, 48, 18, BLUE, 'rgba(120,170,210,0.4)', 2]);
    s1.push(['r', 60, 104, 112, 18, RED, 'rgba(224,138,30,0.45)', 2.5]);
    s1.push(['p', 'M172 98 V128 M284 98 V128', RED, 'none', 2]);
    s1.push(T(418, 113, '1¾', 15, BLUE));
    s1.push(T(452, 113, '÷3', 15, RED));
    var s2 = [
      ['r', 60, 138, 112, 14, RED, 'rgba(224,138,30,0.45)', 2],
      ['r', 172, 138, 80, 14, RED, 'rgba(224,138,30,0.2)', 2],
      ['p', 'M252 138 H284 V152 H252', RED, 'none', 1.5],
      ['p', 'M60 158 V166 H252 V158', INK, 'none', 2],
      T(310, 145, '= 1', 15, INK)
    ];
    A.add(2018, 10, {
      prompt: ['1, 2, 4의 역수를 평균 낸 뒤 그 값을 다시 뒤집자.', 'Average the reciprocals of 1, 2, 4, then flip that result.', '先求1、2、4倒数的平均数，再取其倒数。'],
      base: base,
      steps: [
        { marks: s1, math: [['7', '4'], ' ÷ 3 = ', ['7', '12']] },
        { marks: s2, math: ['1 ÷ ', ['7', '12'], ' = ', ['12', '7']] }
      ]
    });
  })();
})();

(function () {
  var A = window.GFIELDAnnualInk;
  var INK = '#344b60', RED = '#c0392b', GRN = '#1e8449', BLU = '#2471a3';

  /* 11 : 2x3 seats */
  (function () {
    var xs = [160, 250, 340], ys = [55, 125], pts = [], base = [], i, j;
    for (j = 0; j < 2; j++) for (i = 0; i < 3; i++) {
      pts.push([xs[i], ys[j]]);
      base.push(['r', xs[i] - 22, ys[j] - 16, 44, 32, INK, 'none', 2]);
      base.push(['t', xs[i], ys[j] + 5, 'X', 16, INK]);
    }
    var all = [], adj = [];
    for (i = 0; i < 6; i++) for (j = i + 1; j < 6; j++)
      all.push(['p', 'M' + pts[i][0] + ' ' + pts[i][1] + 'L' + pts[j][0] + ' ' + pts[j][1], '#b0b8c0', 'none', 1]);
    all.push(['t', 430, 90, '15', 22, RED]);
    for (j = 0; j < 2; j++) for (i = 0; i < 2; i++)
      adj.push(['p', 'M' + (xs[i] + 22) + ' ' + ys[j] + 'L' + (xs[i + 1] - 22) + ' ' + ys[j], GRN, 'none', 5]);
    for (i = 0; i < 3; i++)
      adj.push(['p', 'M' + xs[i] + ' ' + (ys[0] + 16) + 'L' + xs[i] + ' ' + (ys[1] - 16), GRN, 'none', 5]);
    adj.push(['t', 430, 120, '7', 22, GRN]);
    A.add(2018, 11, {
      prompt: ['아비게일과 브리짓이 이웃해 앉을 확률은?', 'Find the chance the two friends sit side by side.', '求两人相邻而坐的概率。'],
      base: base,
      steps: [{ marks: all, math: ['6·5÷2=15'] },
              { marks: adj, math: ['2+2+3=7', 'P=', ['7', '15']] }]
    });
  })();

  /* 12 : two clocks on lines */
  (function () {
    var base = [
      ['p', 'M40 60L460 60', INK, 'none', 2], ['p', 'M40 130L460 130', INK, 'none', 2],
      ['p', 'M40 52L40 68', INK, 'none', 2], ['p', 'M70 52L70 68', INK, 'none', 2],
      ['p', 'M40 122L40 138', INK, 'none', 2], ['p', 'M75 122L75 138', INK, 'none', 2],
      ['p', 'M460 122L460 138', INK, 'none', 2],
      ['t', 40, 40, '12:00', 11], ['t', 84, 40, '12:30', 11],
      ['t', 40, 154, '12:00', 11], ['t', 90, 154, '12:35', 11], ['t', 456, 154, '7:00', 11]
    ];
    var s1 = [
      ['p', 'M40 76L40 82L70 82L70 76', RED, 'none', 2], ['t', 104, 84, '30', 13, RED],
      ['p', 'M40 114L40 108L75 108L75 114', BLU, 'none', 2], ['t', 94, 112, '35', 13, BLU],
      ['t', 250, 96, '35:30=7:6', 15, RED]
    ];
    var s2 = [
      ['p', 'M40 170L460 170', BLU, 'none', 2], ['t', 250, 166, '7h=420', 12, BLU],
      ['p', 'M460 130L400 60', GRN, 'none', 2], ['c', 400, 60, 6, GRN, 'none', 3],
      ['t', 400, 40, '6:00', 14, GRN], ['p', 'M40 50L400 50', RED, 'none', 2], ['t', 220, 44, '360', 12, RED]
    ];
    A.add(2018, 12, {
      prompt: ['고장 난 차 시계가 7:00일 때 실제 시각은?', 'The car clock reads 7:00. What is the real time?', '车载钟显示7:00时，真实时间是多少？'],
      base: base,
      steps: [{ marks: s1, math: ['35:30=7:6'] },
              { marks: s2, math: ['7h·', ['6', '7'], '=6h'] }]
    });
  })();

  /* 13 : scores on a number line */
  (function () {
    var X = function (s) { return 30 + 4.4 * s; }, k;
    var base = [
      ['p', 'M30 90L470 90', INK, 'none', 2],
      ['p', 'M30 82L30 98', INK, 'none', 2], ['p', 'M470 82L470 98', INK, 'none', 2],
      ['p', 'M' + X(82) + ' 80L' + X(82) + ' 100', RED, 'none', 3],
      ['t', 30, 112, '0', 13], ['t', 470, 112, '100', 12], ['t', X(82), 58, '82', 14, RED]
    ];
    var s1 = [
      ['p', 'M' + X(79) + ' 108L' + X(79) + ' 114L' + X(82) + ' 114L' + X(82) + ' 108', BLU, 'none', 2],
      ['t', (X(79) + X(82)) / 2 - 8, 126, 'k', 13, BLU],
      ['p', 'M' + X(82) + ' 80L' + X(82) + ' 76L' + X(94) + ' 76L' + X(94) + ' 82', GRN, 'none', 2],
      ['t', (X(82) + X(94)) / 2 + 6, 66, '4k', 13, GRN], ['c', X(94), 90, 5, GRN, GRN, 2]];
    for (k = 0; k < 4; k++) s1.push(['c', X(79), 136 + k * 10, 4, BLU, BLU, 2]);
    var s2 = [['t', X(100) - 6, 152, '≤100', 12, RED]], f = [86, 90, 94, 98];
    for (k = 0; k < 4; k++) {
      s2.push(['c', X(f[k]), 90, 5, RED, 'none', 2]);
      s2.push(['t', X(f[k]) + 4, 112 + (k % 2) * 14, '' + f[k], 11, RED]);
    }
    A.add(2018, 13, {
      prompt: ['마지막 점수로 가능한 값은 몇 개인가?', 'How many final scores are possible?', '最后一次成绩有几种可能？'],
      base: base,
      steps: [{ marks: s1, math: ['x=82+4k'] },
              { marks: s2, math: ['82+4k≤100 → ', 'k=1,2,3,4'] }]
    });
  })();

  /* 14 : place-value boxes */
  (function () {
    var bx = [80, 150, 220, 290, 360], base = [], i;
    for (i = 0; i < 5; i++) base.push(['r', bx[i], 60, 56, 70, INK, 'none', 2]);
    base.push(['t', 250, 30, '∏ = 120', 16, INK]);
    var s1 = [['t', 108, 108, '8', 34, GRN],
      ['t', 108, 48, '9', 14, RED], ['p', 'M100 40L116 56M116 40L100 56', RED, 'none', 2],
      ['p', 'M150 142L150 148L416 148L416 142', BLU, 'none', 2], ['t', 283, 164, '15', 14, BLU]];
    var d = ['5', '3', '1', '1'], s2 = [];
    for (i = 0; i < 4; i++) s2.push(['t', bx[i + 1] + 28, 108, d[i], 34, GRN]);
    s2.push(['p', 'M80 52L80 44L416 44L416 52', RED, 'none', 3]);
    s2.push(['p', 'M416 44Q450 44 450 70', RED, 'none', 2]);
    s2.push(['p', 'M150 138L150 144L416 144L416 138', BLU, 'none', 2]);
    s2.push(['t', 450, 95, '18', 24, RED]);
    A.add(2018, 14, {
      prompt: ['곱이 120인 가장 큰 다섯 자리 수의 자릿수 합은?', 'Largest 5-digit number with digit product 120: sum its digits.', '数字积为120的最大五位数，求各位数字和。'],
      base: base,
      steps: [{ marks: s1, math: ['120÷8=15'] },
              { marks: s2, math: ['5·3·1·1=15', '8+5+3+1+1=18'] }]
    });
  })();

  /* 15 : circles */
  (function () {
    var base = [['c', 250, 95, 70, INK, 'none', 2], ['c', 215, 95, 35, INK, 'none', 2], ['c', 285, 95, 35, INK, 'none', 2]];
    var s1 = [['p', 'M180 95L250 95', RED, 'none', 4], ['t', 215, 124, 'R=2r', 14, RED],
      ['p', 'M285 95L320 95', BLU, 'none', 4], ['t', 303, 114, 'r', 14, BLU]];
    var shade = 'M180 95A70 70 0 1 1 320 95A70 70 0 1 1 180 95Z' +
      'M180 95A35 35 0 1 0 250 95A35 35 0 1 0 180 95Z' +
      'M250 95A35 35 0 1 0 320 95A35 35 0 1 0 250 95Z';
    var s2 = [['p', shade, GRN, 'rgba(90,150,210,0.35)', 2],
      ['t', 215, 76, '0.5', 15, BLU], ['t', 285, 76, '0.5', 15, BLU],
      ['t', 250, 150, '2', 18, RED], ['t', 250, 46, '1', 20, GRN]];
    A.add(2018, 15, {
      prompt: ['색칠한 부분의 넓이는?', 'Find the area of the shaded part.', '求阴影部分的面积。'],
      base: base,
      steps: [{ marks: s1, math: ['R=2r, ', 'R²=4r²'] },
              { marks: s2, math: ['4·0.5=2', '2−1=1'] }]
    });
  })();
})();

(function () {
  var G = window.GFIELDAnnualInk;
  function T(x, y, l, s, c) { return ['t', x, y, l, s || 17, c || '#233a4d']; }
  var RED = '#c0504d', BLU = '#3b6ea5', GRN = '#4f8a5b', INK = '#344b60';

  /* ---------- 16 ---------- */
  (function () {
    var base = [['p', 'M40 114H460', INK, 'none', 2]];
    var kinds = ['A', 'A', 'G', 'G', 'G', 'S', 'S', 'S', 'S'];
    var cols = { A: ['#c0504d', '#f6dcdc'], G: ['#4f8a5b', '#e0f0e3'], S: ['#3b6ea5', '#dce8f6'] };
    var i, x;
    for (i = 0; i < 9; i++) {
      x = 54 + 44 * i;
      base.push(['r', x, 62, 40, 52, cols[kinds[i]][0], cols[kinds[i]][1], 2]);
      base.push(T(x + 20, 88, kinds[i], 18, cols[kinds[i]][0]));
    }
    var s1 = [
      ['p', 'M54 122v6H138v-6', RED, 'none', 3],
      ['p', 'M274 122v6H446v-6', BLU, 'none', 3],
      ['p', 'M142 122v6h40v-6', GRN, 'none', 3],
      ['p', 'M186 122v6h40v-6', GRN, 'none', 3],
      ['p', 'M230 122v6h40v-6', GRN, 'none', 3],
      T(250, 150, ['블록 5개', '5 objects', '5个对象'], 17)
    ];
    var s2 = [
      ['p', 'M62 56Q96 26 130 56M62 56l2-8M62 56l8-3M130 56l-2-8M130 56l-8-3', RED, 'none', 2.5],
      ['p', 'M282 56Q360 22 438 56M282 56l2-8M282 56l8-3M438 56l-2-8M438 56l-8-3', BLU, 'none', 2.5],
      T(96, 22, '2! = 2', 16, RED),
      T(360, 20, '4! = 24', 16, BLU)
    ];
    G.add(2018, 16, {
      prompt: ['같은 언어 책끼리 붙여 9권을 배열', 'Arrange nine books; two kinds stay together', '九本书排列，两类语言书各自相邻'],
      base: base,
      steps: [
        { marks: s1, math: ['5! = 120'] },
        { marks: s2, math: ['120 × 2 × 24 = 5760'] }
      ]
    });
  })();

  /* ---------- 17 ---------- */
  (function () {
    var base = [
      ['p', 'M40 90H460', INK, 'none', 2],
      ['c', 40, 90, 7, RED, '#f6dcdc', 2],
      ['c', 460, 90, 7, BLU, '#dce8f6', 2],
      T(40, 118, ['벨라', 'Bella', '贝拉'], 16, RED),
      T(460, 118, ['엘라', 'Ella', '艾拉'], 16, BLU),
      T(250, 60, '10560 ft', 18),
      T(250, 144, ['엘라 속도 = 벨라의 5배', 'Ella speed = 5 × Bella', '艾拉速度＝5×贝拉'], 15),
      T(250, 164, ['한 걸음 2.5 ft', '2.5 ft per step', '每步2.5英尺'], 15)
    ];
    var ticks = '', k;
    for (k = 0; k <= 6; k++) ticks += 'M' + (40 + 70 * k) + ' 82v16';
    var hops = '';
    for (k = 0; k < 7; k++) hops += 'M' + (40 + 10 * k) + ' 90q5 -12 10 0';
    G.add(2018, 17, {
      prompt: ['만날 때까지 벨라의 걸음 수는?', 'How many steps has Bella taken at the meeting?', '相遇时贝拉走了多少步？'],
      base: base,
      steps: [
        {
          marks: [
            ['p', ticks, INK, 'none', 1.5],
            ['p', 'M40 90H110', RED, 'none', 5],
            T(75, 72, '1760', 15, RED),
            T(285, 72, ['5부분', '5 parts', '5份'], 15, BLU)
          ],
          math: [['10560', '6'], '= 1760']
        },
        {
          marks: [
            ['p', hops, RED, 'none', 1.5],
            T(75, 40, '704', 18, RED)
          ],
          math: [['1760', '2.5'], '= 704']
        }
      ]
    });
  })();

  /* ---------- 18 ---------- */
  (function () {
    var cx = [90, 250, 410];
    var base = [T(250, 30, '23232', 26)];
    var lab = ['2^a', '3^b', '11^c'], i;
    for (i = 0; i < 3; i++) {
      base.push(['r', cx[i] - 40, 66, 80, 34, INK, 'none', 2]);
      base.push(T(cx[i], 83, lab[i], 18));
    }
    var s1 = [T(250, 50, '2⁶ × 3 × 11²', 16, RED)];
    var cnt = [7, 2, 3], j, n, x0;
    for (i = 0; i < 3; i++) {
      n = cnt[i];
      x0 = cx[i] - 10 * (n - 1);
      for (j = 0; j < n; j++) s1.push(['c', x0 + 20 * j, 124, 5, BLU, BLU, 1.5]);
      s1.push(T(cx[i], 148, String(n), 17, BLU));
    }
    var s2 = [
      T(195, 124, '×', 20, RED),
      T(325, 124, '×', 20, RED),
      ['r', 195, 154, 110, 16, GRN, 'none', 2],
      T(250, 162, '7 × 2 × 3 = 42', 14, GRN)
    ];
    G.add(2018, 18, {
      prompt: ['23232의 양의 약수의 개수', 'Count positive divisors of 23232', '求23232的正因数个数'],
      base: base,
      steps: [
        { marks: s1, math: ['23232 = 2⁶·3·11²'] },
        { marks: s2, math: ['7 × 2 × 3 = 42'] }
      ]
    });
  })();

  /* ---------- 19 ---------- */
  (function () {
    var rows = [
      [[150, 30]],
      [[120, 70], [180, 70]],
      [[90, 110], [150, 110], [210, 110]],
      [[60, 150], [120, 150], [180, 150], [240, 150]]
    ];
    var base = [], r, c;
    for (r = 0; r < 4; r++) for (c = 0; c < rows[r].length; c++)
      base.push(['r', rows[r][c][0] - 22, rows[r][c][1] - 15, 44, 30, INK, 'none', 2]);
    var names = [['abcd'], ['ac', 'bd'], ['ab', 'bc', 'cd'], ['a', 'b', 'c', 'd']];
    var s1 = [];
    for (r = 1; r < 4; r++) for (c = 0; c < rows[r].length; c++) {
      s1.push(['r', rows[r][c][0] - 22, rows[r][c][1] - 15, 44, 30, BLU, r === 3 ? '#fbe9c8' : '#dce8f6', 2]);
    }
    for (r = 1; r < 4; r++) for (c = 0; c < rows[r].length; c++) {
      s1.push(T(rows[r][c][0], rows[r][c][1], names[r][c], 15, r === 3 ? RED : BLU));
    }
    var s2 = [
      ['r', 128, 15, 44, 30, GRN, '#e0f0e3', 2.5],
      T(150, 30, 'abcd', 15, GRN),
      T(395, 22, ['음수 개수 : 경우', '# of − : ways', '负号数：种数'], 14),
      ['p', 'M310 36H480', INK, 'none', 1.5],
      T(370, 62, '0 : 1', 18, GRN),
      T(370, 100, '2 : 6', 18, GRN),
      T(370, 138, '4 : 1', 18, GRN),
      ['p', 'M300 152H480', INK, 'none', 1.5],
      T(400, 166, '1 + 6 + 1 = 8', 15, RED)
    ];
    G.add(2018, 19, {
      prompt: ['꼭대기가 ＋가 되는 맨 아랫줄의 경우의 수', 'Bottom rows that give ＋ at the top', '使塔顶为＋的底行填法数'],
      base: base,
      steps: [
        { marks: s1, math: ['ab, bc, cd → ac, bd'] },
        { marks: s2, math: ['1 + 6 + 1 = 8'] }
      ]
    });
  })();

  /* ---------- 20 ---------- */
  (function () {
    var A = [100, 25], B = [40, 160], C = [300, 160];
    var E = [80, 70], D = [166.7, 70], F = [213.3, 160];
    function pt(p) { return p[0] + ' ' + p[1]; }
    var base = [
      ['p', 'M' + pt(A) + 'L' + pt(B) + 'L' + pt(C) + 'Z', INK, 'none', 2.5],
      ['p', 'M' + pt(D) + 'L' + pt(E) + 'L' + pt(F), INK, 'none', 2],
      T(100, 14, 'A', 15), T(26, 166, 'B', 15), T(314, 166, 'C', 15),
      T(66, 70, 'E', 15), T(182, 66, 'D', 15), T(213, 173, 'F', 15),
      T(80, 44, '1', 14, RED), T(46, 118, '2', 14, RED)
    ];
    var s1 = [
      ['p', 'M' + pt(A) + 'L' + pt(E) + 'L' + pt(D) + 'Z', RED, '#f6dcdc', 2],
      ['p', 'M' + pt(E) + 'L' + pt(B) + 'L' + pt(F) + 'Z', BLU, '#dce8f6', 2],
      T(410, 40, 'AE : EB : AB', 14),
      T(410, 68, '1 : 2 : 3', 22, RED)
    ];
    var s2 = [
      ['p', 'M' + pt(C) + 'L' + pt(D) + 'L' + pt(E) + 'L' + pt(F) + 'Z', GRN, '#e0f0e3', 2],
      T(115, 56, '1', 14, RED),
      T(111, 132, '4', 16, BLU),
      T(190, 115, '4', 18, GRN),
      T(410, 100, '1 : 4 : 9', 22, BLU),
      T(410, 136, '9 − 1 − 4 = 4', 16, GRN)
    ];
    G.add(2018, 20, {
      prompt: ['평행선으로 나눈 CDEF의 넓이 비율', 'Area share of CDEF in the triangle', 'CDEF占三角形面积的比'],
      base: base,
      steps: [
        { marks: s1, math: ['AE:EB:AB = 1:2:3'] },
        { marks: s2, math: ['9 − 1 − 4 = 4 ,', ['4', '9']] }
      ]
    });
  })();
})();

(function () {
  var K = '#344b60', RED = '#c0392b', BLU = '#2a6fb5', GRN = '#2e8b57', ORG = '#e08a1e', GRY = '#9aa7b4';
  var BF = 'rgba(80,150,220,0.32)', OF = 'rgba(240,150,50,0.55)';
  function L(x1, y1, x2, y2, c, w) { return ['p', 'M' + x1 + ' ' + y1 + ' L' + x2 + ' ' + y2, c || K, 'none', w || 2]; }
  function D(x, y, c) { return ['c', x, y, 3.5, c || K, c || K, 1]; }
  function T(x, y, s, z, c) { return ['t', x, y, s, z || 15, c || '#233a4d']; }
  function poly(pts, stroke, fill, w) {
    var d = '';
    for (var i = 0; i < pts.length; i++) d += (i ? ' L' : 'M') + pts[i][0].toFixed(1) + ' ' + pts[i][1].toFixed(1);
    return ['p', d + ' Z', stroke, fill || 'none', w || 2];
  }
  var A = window.GFIELDAnnualInk.add;

  /* ---------- 21 ---------- */
  (function () {
    var X = function (v) { return 30 + 0.44 * v; };
    var base = [
      T(250, 24, '÷6 → r2 ,  ÷9 → r5 ,  ÷11 → r7', 16),
      L(30, 120, 470, 120, K, 2.5),
      L(X(0), 114, X(0), 126), L(X(100), 114, X(100), 126), L(X(999), 114, X(999), 126),
      T(30, 140, '0', 13), T(X(100), 156, '100', 13), T(X(999) - 6, 156, '999', 13)
    ];
    var s1 = [
      T(90, 62, '2+4=6', 16, BLU), T(250, 62, '5+4=9', 16, GRN), T(410, 62, '7+4=11', 16, RED),
      L(90, 70, 90, 84, BLU), L(250, 70, 250, 84, GRN), L(410, 70, 410, 84, RED),
      T(250, 96, 'n+4', 16, ORG)
    ];
    var s2 = [L(X(104), 120, X(1003), 120, ORG, 5)];
    [198, 396, 594, 792, 990].forEach(function (v, i) {
      s2.push(D(X(v), 120, RED));
      s2.push(T(X(v), 136 + (i % 2) * 0, String(v), 13, RED));
      s2.push(L(X(v), 108, X(v), 100, RED, 1.5));
      s2.push(T(X(v), 92, String(i + 1), 14, RED));
    });
    A(2018, 21, {
      prompt: ['세 가지 나머지 조건을 모두 만족하는 세 자리 수의 개수는?', 'Count three-digit numbers meeting all three remainder rules.', '满足三个余数条件的三位数有几个？'],
      base: base,
      steps: [
        { marks: s1, math: ['n+4 = 6a = 9b = 11c'] },
        { marks: s2, math: ['lcm = 198 ,  5 × 198 = 990 ≤ 1003 ,  6 × 198 > 1003 ⇒ 5'] }
      ]
    });
  })();

  /* ---------- 22 ---------- */
  (function () {
    var a = [70, 28], b = [205, 28], c = [205, 163], d = [70, 163], e = [137.5, 163], f = [160, 118];
    var base = [
      poly([a, b, c, d], K, 'none', 2.5), L(a[0], a[1], c[0], c[1]), L(b[0], b[1], e[0], e[1]),
      D(e[0], e[1]), D(f[0], f[1]),
      T(57, 18, 'A', 15), T(218, 18, 'B', 15), T(218, 171, 'C', 15), T(57, 171, 'D', 15), T(137, 172, 'E', 15), T(173, 108, 'F', 15),
      T(350, 16, ['AFED=45, E는 CD의 중점', 'AFED=45, E midpoint of CD', 'AFED=45，E为CD中点'], 13)
    ];
    var s1 = [
      L(160, 28, 160, 163, RED, 2.5), L(a[0], 28, 205, 28, BLU, 3.5), L(137.5, 163, 205, 163, GRN, 3.5),
      T(148, 72, '2k', 14, RED), T(148, 145, 'k', 14, RED),
      T(350, 40, 'AB : CE = 2 : 1', 16, BLU), T(350, 70, 'AF : FC = 2 : 1', 16, RED), T(350, 100, 'k = s÷3', 16, RED)
    ];
    var s2 = [poly([a, f, e, d], BLU, BF, 2), poly([f, e, c], ORG, OF, 2)];
    var bar = [];
    for (var i = 0; i < 12; i++) bar.push(['r', 260 + i * 17.5, 143, 17.5, 18, GRY, i < 5 ? BF : (i === 5 ? OF : 'none'), 1.5]);
    s2 = s2.concat(bar);
    var s3 = [];
    for (i = 0; i < 12; i++) s3.push(T(268.75 + i * 17.5, 152, '9', 12, '#233a4d'));
    s3.push(L(260, 136, 470, 136, RED, 2), T(365, 125, '108', 17, RED));
    s3.push(L(260, 166, 347.5, 166, BLU, 2), T(375, 168, '45', 14, BLU));
    A(2018, 22, {
      prompt: ['ABCD의 넓이를 구하시오. AFED의 넓이가 45이다.', 'Find the square area when AFED is 45.', '已知AFED面积为45，求正方形面积。'],
      base: base,
      steps: [
        { marks: s1, math: ['h : 2h = 1 : 2 ,  h = ', ['s', '3']] },
        { marks: s2, math: ['[AFED] = (', ['1', '2'], ' − ', ['1', '12'], ') s² = (', ['5', '12'], ') s²'] },
        { marks: s3, math: ['5 × 9 = 45 ,  12 × 9 = 108'] }
      ]
    });
  })();

  /* ---------- 23 ---------- */
  (function () {
    var cx = 130, cy = 93, r = 75, P = [];
    for (var k = 0; k < 8; k++) {
      var t = (-90 + 22.5 + 45 * k) * Math.PI / 180;
      P.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]);
    }
    var base = [poly(P, K, 'rgba(160,160,225,0.35)', 2.5)];
    P.forEach(function (p) { base.push(D(p[0], p[1])); });
    var s1 = [];
    for (k = 2; k < 8; k++) {
      s1.push(L(P[0][0], P[0][1], P[k][0], P[k][1], GRY, 1.2));
      s1.push(L(P[1][0], P[1][1], P[k][0], P[k][1], GRY, 1.2));
    }
    s1.push(L(P[0][0], P[0][1], P[1][0], P[1][1], RED, 4));
    s1.push(T(250, 50, '8×6=48', 18, RED));
    var s2 = [];
    for (k = 0; k < 8; k++) s2.push(poly([P[k], P[(k + 1) % 8], P[(k + 2) % 8]], ORG, 'rgba(240,150,50,0.22)', 1.5));
    s2.push(T(250, 100, '−8 → 40', 18, ORG));
    var s3 = [];
    for (var row = 0; row < 7; row++) for (var col = 0; col < 8; col++)
      s3.push(['r', 330 + col * 16, 30 + row * 16, 16, 16, GRY, row < 5 ? 'rgba(46,139,87,0.45)' : 'none', 1]);
    s3.push(T(394, 158, 'C(8,3)=56', 15, GRN));
    A(2018, 23, {
      prompt: ['팔각형 꼭짓점 셋으로 만든 삼각형이 팔각형의 변을 포함할 확률은?', 'Chance a vertex triple shares a side with the octagon.', '三个顶点成三角形，至少含一条八边形边的概率？'],
      base: base,
      steps: [
        { marks: s1, math: ['8 × 6 = 48'] },
        { marks: s2, math: ['48 − 8 = 40'] },
        { marks: s3, math: ['P = ', ['40', '56'], ' = ', ['5', '7']] }
      ]
    });
  })();

  /* ---------- 24 ---------- */
  (function () {
    var raw = { F: [350, 245], E: [467, 217], H: [526, 274], G: [409, 303], J: [350, 303], A: [467, 333], I: [526, 333], B: [350, 362], D: [526, 391], C: [409, 420] };
    var Q = {};
    for (var n in raw) Q[n] = [(raw[n][0] - 340) * 0.72 + 60, (raw[n][1] - 210) * 0.72 + 12];
    function S(a, b, c, w) { return L(Q[a][0], Q[a][1], Q[b][0], Q[b][1], c || K, w || 2); }
    var base = [
      poly([Q.E, Q.J, Q.C, Q.I], 'none', 'rgba(150,150,225,0.4)', 1),
      poly([Q.F, Q.E, Q.H, Q.G], K, 'none', 2),
      S('B', 'A', GRY, 1.5), S('A', 'E', GRY, 1.5), S('A', 'D', GRY, 1.5),
      S('B', 'C'), S('C', 'D'), S('G', 'C'), S('F', 'B'), S('H', 'D'),
      poly([Q.E, Q.J, Q.C, Q.I], BLU, 'none', 2),
      D(Q.J[0], Q.J[1]), D(Q.I[0], Q.I[1]), D(Q.E[0], Q.E[1]), D(Q.C[0], Q.C[1])
    ];
    var lab = { F: [-10, -4], E: [0, -10], H: [10, -4], G: [-4, -10], J: [-10, 0], A: [9, 5], I: [10, 0], B: [-10, 4], D: [10, 8], C: [0, 10] };
    for (n in lab) base.push(T(Q[n][0] + lab[n][0], Q[n][1] + lab[n][1], n, 13));
    var s1 = [
      S('J', 'I', RED, 3), S('E', 'C', GRN, 3),
      T(255, 50, 'JI = s√2', 18, RED), T(255, 90, 'EC = s√3', 18, GRN)
    ];
    var c = 380, m = 87, hx = 56.6, hy = 69.3;
    var rh = [[c - hx, m], [c, m - hy], [c + hx, m], [c, m + hy]];
    var s2 = [
      poly(rh, BLU, 'rgba(150,150,225,0.35)', 2),
      L(c - hx, m, c + hx, m, RED, 2.5), L(c, m - hy, c, m + hy, GRN, 2.5),
      T(c + 22, m - 8, 'JI', 13, RED), T(c - 12, m - 38, 'EC', 13, GRN),
      T(c + 4, 164 + 6, 'R=√6÷2', 14, BLU)
    ];
    A(2018, 24, {
      prompt: ['단면 EJCI와 한 면의 넓이 비 R에 대해 R²는?', 'Find R squared for the slice EJCI versus a face.', '求截面EJCI与一个面面积之比R的平方。'],
      base: base,
      steps: [
        { marks: s1, math: ['JI = s√2 ,  EC = s√3'] },
        { marks: s2, math: ['A = ', ['s√2 · s√3', '2'], ' ,  R² = ', ['6', '4'], ' = ', ['3', '2']] }
      ]
    });
  })();

  /* ---------- 25 ---------- */
  (function () {
    var X = function (k) { return 30 + k * 6.6; };
    var base = [
      T(250, 28, '[ 2⁸+1 , 2¹⁸+1 ]  ∋  k³', 17),
      L(X(0), 110, X(66), 110, K, 2.5)
    ];
    for (var k = 0; k <= 60; k += 10) { base.push(L(X(k), 105, X(k), 115, K, 1.5)); base.push(T(X(k), 126, String(k), 12)); }
    var s1 = [
      D(X(6), 110, RED), D(X(7), 110, GRN),
      T(54, 150, '6³=216 < 257', 14, RED), L(X(6), 114, X(6), 138, RED, 1.2),
      T(105, 78, '7³=343', 15, GRN), L(X(7), 106, X(7), 88, GRN, 1.2)
    ];
    var s2 = [
      L(X(7), 100, X(64), 100, ORG, 5),
      D(X(64), 110, GRN), ['c', X(65), 110, 3.5, RED, 'none', 2],
      T(410, 78, '64³=2¹⁸', 15, GRN), L(X(64), 106, X(64), 88, GRN, 1.2),
      T(420, 150, '65³ > 2¹⁸+1', 14, RED), L(X(65), 114, X(65), 138, RED, 1.2),
      T(240, 78, 'k = 7 … 64', 17, ORG)
    ];
    A(2018, 25, {
      prompt: ['2⁸+1과 2¹⁸+1 사이(포함)에 있는 세제곱수는 몇 개인가?', 'How many cubes lie in the closed interval shown?', '闭区间内有多少个完全立方数？'],
      base: base,
      steps: [
        { marks: s1, math: ['6³ = 216 < 257 < 343 = 7³'] },
        { marks: s2, math: ['64 − 7 + 1 = 58'] }
      ]
    });
  })();
})();
