// GFIELD · AMC 8 2026 · handwritten solutions
(function () {
  var A = window.GFIELDAnnualInk;
  var INK = '#233a4d', RED = '#c0392b', GRN = '#1e8449', BLU = '#2471a3', ORG = '#d68910';
  function T(x, y, l, s, c) { return ['t', x, y, l, s || 17, c || INK]; }

  // ---------- Problem 1 ----------
  (function () {
    var base = [], i, g;
    function cx(k) { return 30 + 40 * k; }
    for (i = 0; i < 12; i++) {
      base.push(['c', cx(i), 70, 12, '#344b60', 'none', 2]);
      base.push(T(cx(i), 70, String(i + 1), 13));
      if (i < 11) base.push(T(cx(i) + 20, 70, ((i + 2) % 3 === 0) ? '−' : '+', 14));
    }
    function grp(g, val, col) {
      var m = [], x0 = cx(3 * g) - 12, x1 = cx(3 * g + 2) + 12;
      for (var k = 0; k < 3; k++) m.push(['c', cx(3 * g + k), 70, 12, col, 'rgba(120,180,220,0.25)', 3]);
      m.push(['p', 'M' + x0 + ' 92 V98 H' + x1 + ' V92', col, 'none', 3]);
      m.push(T((x0 + x1) / 2, 118, String(val), 20, col));
      return m;
    }
    var s1 = grp(0, 0, BLU).concat(grp(1, 3, GRN));
    var s2 = grp(2, 6, ORG).concat(grp(3, 9, RED));
    s2.push(T(250, 155, '0+3+6+9=18', 20, INK));
    A.add(2026, 1, {
      prompt: ['식의 값을 구하세요.', 'Find the value of the sum.', '求 1+2−3+4+5−6+…+10+11−12 的值。'],
      base: base,
      steps: [
        { marks: s1, math: ['1+2−3=0', '4+5−6=3'] },
        { marks: s2, math: ['7+8−9=6', '10+11−12=9', '0+3+6+9=18'] }
      ]
    });
  })();

  // ---------- Problem 2 ----------
  (function () {
    var rows = [[1,1,1,1,1],[1,2,2,2,1],[1,2,3,2,1],[1,2,3,2,1],[1,2,3,2,1],[1,2,2,2,1],[1,1,1,1,1]];
    var x0 = 60, y0 = 14, cs = 22, base = [], r, c;
    for (r = 0; r < 7; r++) for (c = 0; c < 5; c++) {
      base.push(['r', x0 + c * cs, y0 + r * cs, cs, cs, '#8aa0b3', 'none', 1]);
      base.push(T(x0 + c * cs + cs / 2, y0 + r * cs + cs / 2, String(rows[r][c]), 14));
    }
    A.add(2026, 2, {
      prompt: ['배열의 모든 수의 합은?', 'What is the total of all entries?', '数阵中所有数的和是多少?'],
      base: base,
      steps: [
        { marks: [['r', x0, y0, 110, 154, RED, 'none', 4], T(300, 40, '7×5=35', 20, RED),
                  ['p', 'M175 40 H250', RED, 'none', 2],
                  ['r', x0 + cs, y0 + cs, 66, 110, BLU, 'none', 4], T(310, 90, '+ 5×3=15', 20, BLU),
                  ['p', 'M152 90 H235', BLU, 'none', 2]],
          math: ['7×5=35', '35+15=50'] },
        { marks: [['r', x0 + 2 * cs, y0 + 2 * cs, 22, 66, GRN, 'none', 4], T(300, 135, '+ 3', 20, GRN),
                  ['p', 'M130 120 H265', GRN, 'none', 2], T(390, 160, '35+15+3=53', 18, INK)],
          math: ['35+15+3=53'] }
      ]
    });
  })();

  // ---------- Problem 3 ----------
  (function () {
    var hx = 80, hy = 105, R = 30, i, hp = '';
    for (i = 0; i < 6; i++) {
      var a = Math.PI / 3 * i + Math.PI / 6;
      hp += (i ? 'L' : 'M') + (hx + R * Math.cos(a)).toFixed(1) + ' ' + (hy + R * Math.sin(a)).toFixed(1);
    }
    hp += 'Z';
    var base = [
      ['p', 'M178 30 H322', '#344b60', 'none', 3], ['p', 'M178 24 V36 M322 24 V36', '#344b60', 'none', 2],
      T(250, 16, '24 cm', 13),
      ['p', hp, '#344b60', 'none', 2], T(80, 66, '5', 14),
      ['r', 215, 80, 36, 36, '#344b60', 'none', 2], T(233, 98, '36 cm²', 10),
      ['p', 'M350 94 V130 H398 Z', '#344b60', 'none', 2], T(338, 112, '6', 14), T(374, 142, '8', 14)
    ];
    function bar(y, segs, cols) {
      var m = [], x = 178;
      for (var k = 0; k < segs.length; k++) {
        m.push(['p', 'M' + x + ' ' + y + ' H' + (x + segs[k] * 6), cols[k], 'none', 5]);
        x += segs[k] * 6;
      }
      return m;
    }
    var s1 = bar(48, [30], [RED]).concat([T(395, 48, '30>24', 15, RED),
      ['p', 'M70 95 L90 115 M90 95 L70 115', RED, 'none', 3]]);
    var s2 = bar(60, [24], [GRN]).concat([T(335, 60, '24', 14, GRN),
      T(233, 128, '6', 14, GRN), T(262, 98, '6', 14, GRN),
      ['p', 'M222 152 L230 160 L246 144', GRN, 'none', 3]]);
    var s3 = bar(72, [6, 8, 10], [BLU, ORG, GRN]).concat([
      T(196, 84, '6', 13, BLU), T(238, 84, '8', 13, ORG), T(292, 84, '10', 13, GRN),
      T(335, 72, '24', 14, GRN), T(388, 100, '10', 14, GRN),
      ['p', 'M364 150 L372 158 L388 142', GRN, 'none', 3]]);
    A.add(2026, 3, {
      prompt: ['24 cm 철사로 만들 수 있는 도형은?', 'Which shapes can the 24 cm wire form?', '这根24厘米的铁丝能围成哪些图形?'],
      base: base,
      steps: [
        { marks: s1, math: ['6×5=30, ', '30>24'] },
        { marks: s2, math: ['6²=36', '4×6=24'] },
        { marks: s3, math: ['6²+8²=10²', '6+8+10=24'] }
      ]
    });
  })();

  // ---------- Problem 4 ----------
  (function () {
    var base = [
      ['r', 40, 30, 360, 28, '#344b60', 'none', 2],
      T(220, 44, ['원래 금액', 'original', '原金额'], 13),
      T(120, 162, ['7월 −20%', 'July −20%', '7月 −20%'], 14),
      T(360, 162, ['8월 +50%', 'Aug +50%', '8月 +50%'], 14)
    ];
    var s1 = [
      T(220, 21, '100', 15, INK),
      ['r', 328, 30, 72, 28, RED, 'rgba(192,57,43,0.25)', 2], T(364, 44, '−20', 13, RED),
      ['p', 'M40 66 V72 H328 V66', GRN, 'none', 3], T(184, 84, '80', 16, GRN)
    ];
    var s2 = [
      ['r', 40, 98, 288, 26, GRN, 'rgba(30,132,73,0.2)', 2], T(184, 111, '80', 14, GRN),
      ['r', 328, 98, 144, 26, BLU, 'rgba(36,113,163,0.25)', 2], T(444, 111, '+40', 14, BLU),
      ['p', 'M400 58 V135', '#7f8c8d', 'none', 1.5],
      ['p', 'M40 132 V138 H472 V132', ORG, 'none', 3], T(256, 150, '120', 16, ORG)
    ];
    A.add(2026, 4, {
      prompt: ['지금 저축액은 원래의 몇 %?', 'Savings are now what percent of the original?', '现在的存款是原来的百分之几?'],
      base: base,
      steps: [
        { marks: s1, math: ['100−20=80'] },
        { marks: s2, math: ['80+40=120', ['120', '100'], '=120%'] }
      ]
    });
  })();

  // ---------- Problem 5 ----------
  (function () {
    var base = [
      T(250, 28, ['거리 100 mi, 속력 40 mi/h', '100 mi at 40 mi/h', '路程100英里,速度40英里/时'], 15),
      ['r', 40, 60, 420, 30, '#344b60', 'none', 2]
    ], i;
    for (i = 0; i <= 3; i++) {
      base.push(['p', 'M' + (40 + 140 * i) + ' 90 V98', '#344b60', 'none', 2]);
      base.push(T(40 + 140 * i, 110, i === 3 ? '3 h' : String(i), 14));
    }
    var s1 = [
      ['r', 40, 60, 350, 30, GRN, 'rgba(30,132,73,0.25)', 3], T(215, 75, '2.5 h', 16, GRN),
      ['p', 'M40 124 V130 H390 V124', GRN, 'none', 3]
    ];
    var s2 = [
      ['r', 390, 60, 70, 30, RED, 'rgba(192,57,43,0.3)', 3], T(425, 48, '0.5 h', 14, RED),
      T(425, 150, '30 min', 18, RED)
    ];
    A.add(2026, 5, {
      prompt: ['점심 휴식은 몇 분?', 'How many minutes was the lunch stop?', '午餐休息了多少分钟?'],
      base: base,
      steps: [
        { marks: s1, math: [['100', '40'], '=2.5'] },
        { marks: s2, math: ['3−2.5=0.5', '0.5×60=30'] }
      ]
    });
  })();
})();

(function(){
var A=window.GFIELDAnnualInk;
var INK='#344b60',BL='#6b9fd0',RD='#c0392b',LB='#cfe3f5',OR='#fbe3b5';
function arrow(x1,y1,x2,y2,c){var a=Math.atan2(y2-y1,x2-x1),h=7;
 return ['p','M'+x1+' '+y1+' L'+x2+' '+y2+' M'+(x2-h*Math.cos(a-0.5))+' '+(y2-h*Math.sin(a-0.5))+' L'+x2+' '+y2+' L'+(x2-h*Math.cos(a+0.5))+' '+(y2-h*Math.sin(a+0.5)),c||RD,'none',2];}

/* ---------- 6 ---------- */
(function(){
var g='';var i;
for(i=1;i<8;i++)g+='M'+(56+16*i)+' 46 L'+(56+16*i)+' 142 ';
for(i=1;i<6;i++)g+='M56 '+(46+16*i)+' L184 '+(46+16*i)+' ';
A.add(2026,6,{
prompt:['가장자리 1 m를 뺀 안쪽 직사각형으로 비율 구하기','Remove the 1 m rim, then compare areas','去掉1米边带，再比较面积'],
base:[['r',40,30,160,128,INK,'#bcd8ef',2],['r',56,46,128,96,INK,'#ffffff',2],
 ['t',120,18,'10 m',15],['t',22,94,'8 m',15],['t',48,110,'1',12]],
steps:[
{marks:[['p','M56 94 L184 94',RD,'none',2],['p','M120 46 L120 142',RD,'none',2],
 ['t',120,84,'8',16,RD],['t',133,120,'6',16,RD],['t',300,60,'10−2=8',16],['t',300,90,'8−2=6',16]],
 math:['10−2=8',' , ','8−2=6']},
{marks:[['p',g,BL,'none',1],['t',380,50,'10×8=80',15],['t',380,85,'8×6=48',15],['t',380,120,'80−48=32',15,RD],
 arrow(300,120,206,120,RD)],
 math:['80−48=32',' ; ',['32','80'],'=',['2','5']]}
]});
})();

/* ---------- 7 ---------- */
(function(){
var b=[],i,d='';
for(i=0;i<10;i++)b.push(['r',40+40*i,60,40,40,INK,'#ffffff',2]);
b.push(['p','M40 52 L40 46 L240 46 L240 52',INK,'none',2]);
b.push(['p','M244 52 L244 46 L360 46 L360 52',INK,'none',2]);
b.push(['t',140,34,'0.5',15]);b.push(['t',302,34,'0.3',15]);
b.push(['t',240,16,['두 번 합계 40 mi','two trips: 40 mi','两程共 40 mi'],14]);
var f=[];for(i=0;i<8;i++)f.push(['r',40+40*i,60,40,40,INK,LB,2]);
f.push(['p','M40 108 L40 114 L360 114 L360 108',RD,'none',2]);
f.push(['t',200,131,'0.8 = 40 mi',16,RD]);
var s=[];
s.push(['r',360,60,80,40,INK,OR,2]);
for(i=1;i<5;i++)s.push(['p','M'+(40+80*i)+' 56 L'+(40+80*i)+' 104',RD,'none',3]);
for(i=0;i<5;i++)s.push(['t',80+80*i,81,'10',17,RD]);
s.push(['p','M40 142 L40 148 L440 148 L440 142',INK,'none',2]);
s.push(['t',240,163,'50 mi',16]);
A.add(2026,7,{
prompt:['두 번의 주행으로 완충 시 거리를 구하기','Scale 40 miles up to a full charge','由两次骑行推算满电里程'],
base:b,
steps:[{marks:f,math:[['1','2'],'+',['3','10'],'=',['4','5']]},
{marks:s,math:['40÷4=10',' , ','10×5=50']}]});
})();

/* ---------- 8 ---------- */
(function(){
var b=[],i,r,c;
for(i=0;i<100;i++){r=Math.floor(i/10);c=i%10;
 b.push(['r',40+14*c,24+14*r,14,14,'#9fb2c2',i<74?'#bcd8ef':'#ffffff',1]);}
b.push(['t',110,14,'74%',14]);
var m1=[];
for(i=0;i<=5;i++)m1.push(['p','M'+(40+28*i)+' 24 L'+(40+28*i)+' 164',RD,'none',3]);
for(i=1;i<10;i++)m1.push(['p','M40 '+(24+14*i)+' L180 '+(24+14*i),RD,'none',1.5]);
m1.push(['t',380,22,'74=2×37',14]);m1.push(['t',380,40,'100=2×50',14]);
var m2=[];
for(i=0;i<50;i++){r=Math.floor(i/10);c=i%10;
 m2.push(['r',310+14*c,56+14*r,14,14,INK,i<37?'#6fa8dc':'#ffffff',1]);}
m2.push(arrow(195,90,300,90,RD));
m2.push(['t',380,142,'50',15]);m2.push(['t',380,160,['찬성 37','yes 37','赞成 37'],15,RD]);
A.add(2026,8,{
prompt:['74%를 가장 간단한 인원수로 바꾸기','Find the smallest group giving 74% yes','求出74%对应的最少人数'],
base:b,
steps:[{marks:m1,math:[['74','100'],'=',['37','50']]},
{marks:m2,math:['37k',' , ','50k',' ; ','k=1',' , ','50']}]});
})();

/* ---------- 9 ---------- */
(function(){
var b=[
['p','M58 68 L66 76 L78 50 L205 50',INK,'none',2],['t',100,68,'16',17],
['p','M130 66 L136 74 L144 55 L192 55',INK,'none',2],['t',166,69,'81',17],
['p','M55 95 L222 95',INK,'none',2],
['p','M58 133 L66 141 L78 115 L205 115',INK,'none',2],['t',100,133,'81',17],
['p','M130 131 L136 139 L144 120 L192 120',INK,'none',2],['t',166,134,'16',17]];
var bar=[],i;
A.add(2026,9,{
prompt:['안쪽 근호부터 풀어 분수를 기약분수로','Work inside-out, then reduce the fraction','由内向外化简根式再约分'],
base:b,
steps:[
{marks:[['r',128,53,66,26,RD,'none',2],['t',380,45,'√81=9',16],['t',380,72,'√(16·9)=√144',15],['t',380,92,'=12',16,RD]],
 math:['√81=9',' , ','√144=12']},
{marks:[['r',128,118,66,26,RD,'none',2],['t',380,118,'√16=4',16],['t',380,135,'√(81·4)=√324',15],['t',380,155,'=18',16,RD],
 ['r',40,146,96,10,INK,LB,1],['r',40,158,144,10,INK,'#ffffff',1],
 ['p','M88 146 L88 156 M88 158 L88 168 M136 158 L136 168',RD,'none',2],['t',255,157,'12 : 18 = 2 : 3',14]],
 math:['√16=4 , √324=18',['12','18'],'=',['2','3']]}
]});
})();

/* ---------- 10 ---------- */
(function(){
function X(t){return 40+35*t;}
var b=[['p','M40 120 L460 120',INK,'none',2]],t;
for(t=0;t<=12;t++)b.push(['p','M'+X(t)+' 114 L'+X(t)+' 126',INK,'none',1.5]);
b.push(['t',75,24,'N=P+11',14]);b.push(['t',185,24,'O=P+3',14]);b.push(['t',295,24,'M=O+2',14]);b.push(['t',405,24,'L=O+6',14]);
function dot(t,l,c){return [['c',X(t),120,11,INK,c||'#ffffff',2],['t',X(t),121,l,14]];}
var m1=[].concat(dot(0,'P',OR),dot(3,'O',LB),dot(11,'N',LB));
m1.push(['p','M40 108 Q92 82 145 108',RD,'none',2]);m1.push(['t',92,84,'+3',14,RD]);
m1.push(['t',X(0),162,'0',14]);m1.push(['t',X(3),162,'3',14]);m1.push(['t',X(11),162,'11',14]);
var m2=[].concat(dot(5,'M',LB),dot(9,'L',LB));
m2.push(['p','M145 132 Q180 150 215 132',RD,'none',2]);m2.push(['t',180,157,'+2',12,RD]);
m2.push(['p','M145 108 Q250 40 355 108',RD,'none',2]);m2.push(['t',250,66,'+6',14,RD]);
m2.push(['t',X(5)+8,162,'5',14]);m2.push(['t',X(9),162,'9',14]);
var m3=[['c',X(9),120,16,RD,'none',3]],xs=[0,3,5,9,11],k;
for(k=0;k<5;k++)m3.push(['t',X(xs[k]),46,String(k+1),14,k==3?RD:INK]);
m3.push(['t',X(9),64,'4',16,RD]);m3.push(['t',X(9)+50,64,['루크','Luke','Luke'],14,RD]);
A.add(2026,10,{
prompt:['도착 시각을 한 기준에서 비교해 네 번째 주자 찾기','Put every finish on one clock to find 4th place','统一计时起点，找出第四名'],
base:b,
steps:[{marks:m1,math:['P=0 , O=3 , N=11']},
{marks:m2,math:['M=3+2=5 , L=3+6=9']},
{marks:m3,math:['0<3<5<9<11']}]});
})();
})();

(function () {
  var A = window.GFIELDAnnualInk;
  var INK = '#344b60', RED = '#d9480f', BLUE = '#1b6ec2', GRN = '#2b8a3e', PUR = '#a9a9e8';
  function L(x1, y1, x2, y2, c, w) { return ['p', 'M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2, c || INK, 'none', w || 2]; }
  function T(x, y, s, size, c) { return ['t', x, y, s, size || 15, c || '#233a4d']; }
  function chk(x, y) { return ['p', 'M' + (x - 4) + ' ' + y + 'L' + (x - 1) + ' ' + (y + 4) + 'L' + (x + 5) + ' ' + (y - 5), GRN, 'none', 2.5]; }
  function cross(x, y, r) { return ['p', 'M' + (x - r) + ' ' + (y - r) + 'L' + (x + r) + ' ' + (y + r) + 'M' + (x - r) + ' ' + (y + r) + 'L' + (x + r) + ' ' + (y - r), RED, 'none', 2.5]; }

  /* ---------- 11 ---------- */
  (function () {
    var X = function (u) { return 150 + 22 * u; }, Y = function (v) { return 40 + 22 * v; };
    var base = [
      ['r', 150, 40, 176, 110, INK, 'none', 2],
      L(X(5), Y(0), X(5), Y(5)), L(X(5), Y(3), X(8), Y(3)), L(X(6), Y(3), X(6), Y(5)), L(X(5), Y(4), X(6), Y(4)),
      ['p', 'M150 150A110 110 0 0 1 260 40A66 66 0 0 1 326 106A44 44 0 0 1 282 150A22 22 0 0 1 260 128A22 22 0 0 1 282 106', BLUE, 'none', 3.5],
      T(136, 95, '5', 14), T(293, 28, '3', 14), T(271, 163, '1', 14), T(304, 163, '2', 14)
    ];
    var s1 = [
      L(260, 150, 150, 150, RED, 4), L(260, 106, 260, 40, RED, 4), L(282, 106, 326, 106, RED, 4),
      L(282, 128, 260, 128, RED, 4), L(282, 128, 282, 106, RED, 4),
      T(415, 70, '1+1+2+3+5=12', 15, RED)
    ];
    var F = '#cfe3f7';
    var s2 = [
      ['p', 'M260 150L150 150A110 110 0 0 1 260 40Z', BLUE, F, 1.5],
      ['p', 'M260 106L260 40A66 66 0 0 1 326 106Z', BLUE, F, 1.5],
      ['p', 'M282 106L326 106A44 44 0 0 1 282 150Z', BLUE, F, 1.5],
      ['p', 'M282 128L282 150A22 22 0 0 1 260 128Z', BLUE, F, 1.5],
      ['p', 'M282 128L260 128A22 22 0 0 1 282 106Z', BLUE, F, 1.5],
      T(415, 118, '2π·12÷4=6π', 15, GRN)
    ];
    A.add(2026, 11, {
      prompt: ['사분원 다섯 개를 이은 곡선의 길이는?', 'Find the length of the joined quarter-circle curve.', '求五段四分之一圆弧连成的曲线长度。'],
      base: base,
      steps: [
        { marks: s1, math: ['1+1+2+3+5=12'] },
        { marks: s2, math: [['2π×12', '4'], '=6π'] }
      ]
    });
  })();

  /* ---------- 12 ---------- */
  (function () {
    var P = { T: [250, 30], ML: [187, 91], MR: [313, 91], BL: [124, 152], BM: [250, 152], BR: [376, 152] };
    var order = ['T', 'ML', 'BL', 'BM', 'BR', 'MR'];
    var base = [];
    var i, a, b;
    for (i = 0; i < 6; i++) {
      a = P[order[i]]; b = P[order[(i + 1) % 6]];
      base.push(L(a[0], a[1], b[0], b[1], INK, 2));
    }
    var boxes = [[218, 60, '9'], [282, 60, '6'], [155, 122, '10'], [345, 122, '4'], [187, 152, '8'], [313, 152, '5']];
    for (i = 0; i < 6; i++) base.push(['r', boxes[i][0] - 11, boxes[i][1] - 8, 22, 16, INK, '#fff', 1.5]);
    for (i = 0; i < 6; i++) base.push(['c', P[order[i]][0], P[order[i]][1], 15, INK, '#fff', 2]);
    for (i = 0; i < 6; i++) base.push(T(boxes[i][0], boxes[i][1] + 1, boxes[i][2], 13));
    base.push(T(250, 23, '?', 11));
    var s1 = [
      ['c', 313, 91, 19, RED, 'none', 2.5], ['c', 376, 152, 19, RED, 'none', 2.5],
      T(425, 122, '{1,3}', 15, RED),
      T(418, 45, '3+3=6', 14, RED), cross(466, 45, 7),
      ['p', 'M334 100Q360 125 357 143', RED, 'none', 2.5],
      L(313, 110, 313, 134, RED, 3)
    ];
    var s2 = [
      T(313, 92, '1', 18, GRN), T(376, 153, '3', 18, GRN), T(250, 38, '5', 15, GRN),
      L(262, 42, 301, 79, GRN, 3), ['p', 'M236 44Q205 52 200 76', GRN, 'none', 2.5]
    ];
    var s3 = [
      T(250, 153, '2', 18, GRN), T(124, 153, '6', 18, GRN), T(187, 92, '4', 18, GRN),
      T(250, 112, '5,1,3,2,6,4', 14, BLUE),
      ['p', 'M130 172Q250 195 370 172M130 172v-6M370 172v-6', BLUE, 'none', 2.5],
      chk(194, 58), chk(306, 58), chk(133, 118), chk(371, 118), chk(187, 138), chk(313, 138)
    ];
    A.add(2026, 12, {
      prompt: ['맨 위 원에 들어갈 숫자는?', 'Which digit goes in the top circle?', '最上面的圆里应填哪个数字？'],
      base: base,
      steps: [
        { marks: s1, math: ['1+3=4'] },
        { marks: s2, math: ['6−1=5'] },
        { marks: s3, math: ['5+4=9, 4+6=10, 6+2=8'] }
      ]
    });
  })();

  /* ---------- 13 ---------- */
  (function () {
    var X = function (u) { return 110 + 30 * u; }, Y = function (v) { return 32 + 30 * v; };
    var G = '#b9c3cc';
    var base = [];
    var hs = [-0.5, 0, 1, 2, 3, 4, 4.5], j;
    hs.forEach(function (v) { base.push(L(80, Y(v), 260, Y(v), G, 1.2)); });
    var rows = [[-0.5, 0, 0.5], [0, 1, 0], [1, 2, 0.5], [2, 3, 0], [3, 4, 0.5], [4, 4.5, 0]];
    rows.forEach(function (r) {
      var d = '';
      for (j = -1; j <= 5; j++) {
        var u = j + r[2];
        if (u < -1 || u > 5) continue;
        d += 'M' + X(u) + ' ' + Y(r[0]) + 'L' + X(u) + ' ' + Y(r[1]);
      }
      base.push(['p', d, G, 'none', 1.2]);
    });
    base.push(['p', 'M110 62L200 32L230 122L140 152Z', INK, 'rgba(122,122,220,0.35)', 2.5]);
    [[110, 62], [200, 32], [230, 122], [140, 152]].forEach(function (q) { base.push(['c', q[0], q[1], 3.5, '#111', '#111', 1]); });
    var s1 = [
      ['r', 110, 32, 120, 120, RED, 'none', 2.5],
      T(242, 92, '4', 14, RED), T(170, 160, '4', 12, RED),
      T(385, 60, '4×4=16', 16, RED)
    ];
    var TF = 'rgba(220,60,60,0.45)';
    var s2 = [
      ['p', 'M110 32L200 32L110 62Z', RED, TF, 1.5],
      ['p', 'M200 32L230 32L230 122Z', RED, TF, 1.5],
      ['p', 'M230 122L230 152L140 152Z', RED, TF, 1.5],
      ['p', 'M140 152L110 152L110 62Z', RED, TF, 1.5],
      T(155, 24, '3', 12, RED), T(100, 47, '1', 12, RED),
      T(385, 100, '4×(3·1÷2)=6', 14, RED),
      T(385, 138, '16−6=10', 17, GRN)
    ];
    A.add(2026, 13, {
      prompt: ['색칠한 정사각형의 넓이는?', 'Find the area of the shaded square.', '求阴影正方形的面积。'],
      base: base,
      steps: [
        { marks: s1, math: ['4×4=16'] },
        { marks: s2, math: ['16−4×', ['3×1', '2'], '=10'] }
      ]
    });
  })();

  /* ---------- 14 ---------- */
  (function () {
    var xs = [120, 250, 380];
    var base = [
      L(40, 90, 460, 90, INK, 2),
      ['p', 'M450 84L460 90L450 96', INK, 'none', 2],
      ['p', 'M120 118v6H246v-6', INK, 'none', 2],
      ['p', 'M254 118v6H380v-6', INK, 'none', 2],
      T(185, 140, '40', 15), T(315, 140, '60', 15),
      T(120, 36, ['첫째', '1st', '第一'], 13), T(250, 36, ['둘째', '2nd', '第二'], 13), T(380, 36, ['셋째', '3rd', '第三'], 13)
    ];
    xs.forEach(function (x) { base.push(['c', x, 90, 5, INK, INK, 1]); });
    var s1 = [
      ['p', 'M120 82Q185 60 250 82', BLUE, 'none', 2], ['p', 'M250 82Q315 60 380 82', BLUE, 'none', 2],
      T(185, 58, 'd', 14, BLUE), T(315, 58, 'd', 14, BLUE),
      T(120, 106, 'm−d', 13, RED), T(250, 106, 'm', 14, RED), T(380, 106, 'm+d', 13, RED),
      T(70, 162, 'm−d+m+d=2m', 13, RED)
    ];
    var s2 = [
      ['c', 250, 90, 11, RED, 'none', 2.5],
      T(277, 106, '=25', 13, GRN),
      T(200, 162, '40+60=4m', 14, GRN)
    ];
    var s3 = [
      ['c', 120, 90, 7, GRN, GRN, 1], ['c', 250, 90, 7, GRN, GRN, 1], ['c', 380, 90, 7, GRN, GRN, 1],
      T(120, 70, '15', 14, GRN), T(380, 70, '35', 14, GRN),
      T(400, 162, '15+25+35=75', 14, GRN)
    ];
    A.add(2026, 14, {
      prompt: ['등차수열을 이루는 세 수에서 첫째와 둘째의 합이 40, 둘째와 셋째의 합이 60일 때, 세 수의 합은?', 'Find the sum of the three numbers.', '三个数成等差数列，前两个数的和为40，后两个数的和为60，求这三个数的和。'],
      base: base,
      steps: [
        { marks: s1, math: ['(m−d)+(m+d)=2m'] },
        { marks: s2, math: ['40+60=4m', ['100', '4'], '=25'] },
        { marks: s3, math: ['3m=3×25=75'] }
      ]
    });
  })();

  /* ---------- 15 ---------- */
  (function () {
    function cube(x, y, s, d, top, front, right) {
      var o = [];
      o.push(['p', 'M' + x + ' ' + y + 'L' + (x + d) + ' ' + (y - d) + 'L' + (x + s + d) + ' ' + (y - d) + 'L' + (x + s) + ' ' + y + 'Z', '#233a4d', top ? PUR : '#fff', 2]);
      o.push(['r', x, y, s, s, '#233a4d', front ? PUR : '#fff', 2]);
      if (right) o.push(['p', 'M' + (x + s) + ' ' + y + 'L' + (x + s + d) + ' ' + (y - d) + 'L' + (x + s + d) + ' ' + (y + s - d) + 'L' + (x + s) + ' ' + (y + s) + 'Z', '#233a4d', PUR, 2]);
      else o.push(['p', 'M' + (x + s) + ' ' + y + 'L' + (x + s + d) + ' ' + (y - d) + 'L' + (x + s + d) + ' ' + (y + s - d) + 'L' + (x + s) + ' ' + (y + s) + 'Z', '#233a4d', '#fff', 2]);
      return o;
    }
    var base = [];
    base = base.concat(cube(50, 48, 38, 13, true, false, true));
    base = base.concat(cube(120, 48, 38, 13, false, true, true));
    base.push(L(110, 90, 110, 106, INK, 2), ['p', 'M105 101L110 107L115 101', INK, 'none', 2]);
    // glued: left cube (top shaded), right cube (front + right shaded)
    base.push(['p', 'M70 128L83 115L121 115L108 128Z', '#233a4d', PUR, 2]);
    base.push(['r', 70, 128, 38, 38, '#233a4d', '#fff', 2]);
    base.push(['p', 'M108 128L121 115L159 115L146 128Z', '#233a4d', '#fff', 2]);
    base.push(['r', 108, 128, 38, 38, '#233a4d', PUR, 2]);
    base.push(['p', 'M146 128L159 115L159 153L146 166Z', '#233a4d', PUR, 2]);

    var s1 = [
      ['r', 270, 70, 30, 30, INK, '#fff', 2],
      L(273, 73, 273, 97, '#6b6bd1', 4), L(273, 73, 297, 73, '#6b6bd1', 4),
      ['r', 240, 70, 30, 30, BLUE, 'none', 2], ['r', 270, 40, 30, 30, BLUE, 'none', 2],
      T(255, 85, '1', 15, BLUE), T(285, 55, '2', 15, BLUE)
    ];
    var s2 = [
      cross(270, 70, 7),
      ['c', 270, 70, 3, RED, RED, 1],
      T(338, 52, ['모서리만', 'edge only', '仅棱'], 12, RED)
    ];
    var s3 = [
      ['r', 380, 60, 30, 30, INK, '#fff', 2], ['r', 410, 60, 30, 30, INK, '#fff', 2],
      ['r', 380, 90, 30, 30, INK, '#fff', 2], ['r', 410, 90, 30, 30, INK, '#fff', 2],
      L(407, 63, 407, 87, '#6b6bd1', 4), L(383, 87, 407, 87, '#6b6bd1', 4),
      L(413, 63, 413, 87, '#6b6bd1', 4), L(413, 87, 437, 87, '#6b6bd1', 4),
      L(383, 93, 407, 93, '#6b6bd1', 4), L(407, 93, 407, 117, '#6b6bd1', 4),
      L(413, 93, 437, 93, '#6b6bd1', 4), L(413, 93, 413, 117, '#6b6bd1', 4),
      T(410, 46, '2×2', 14, GRN), T(410, 140, '4', 18, GRN)
    ];
    A.add(2026, 15, {
      prompt: ['색칠된 면이 하나도 보이지 않으려면 정육면체를 최소 몇 개 붙여야 할까?', 'What is the fewest number of glued cubes that leaves no shaded face visible?', '至少要粘合几个立方块，才能使任何阴影面都看不见？'],
      base: base,
      steps: [
        { marks: s1, math: ['1+1=2'] },
        { marks: s2, math: ['n=3 ✗'] },
        { marks: s3, math: ['2×2=4'] }
      ]
    });
  })();
})();

(function () {
  var add = window.GFIELDAnnualInk.add;
  var K = '#344b60', R = '#c0392b', G = '#2e8b57', B = '#2a6fb0', O = '#e08a1e', GOLD = '#f2c94c', SIL = '#dfe5ea';
  function T(x, y, l, s, c) { return ['t', x, y, l, s || 15, c || '#233a4d']; }
  function L(x1, y1, x2, y2, c, w) { return ['p', 'M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2, c || K, 'none', w || 2]; }

  /* ---------- 16 ---------- */
  (function () {
    var bx = [30, 140, 250, 360];
    var names = [['천의 자리', 'thousands', '千位'], ['백의 자리', 'hundreds', '百位'], ['십의 자리', 'tens', '十位'], ['일의 자리', 'units', '个位']];
    var base = [];
    for (var i = 0; i < 4; i++) {
      base.push(['r', bx[i], 42, 90, 40, K, 'none', 2]);
      base.push(T(bx[i] + 45, 30, names[i], 12));
      for (var j = 0; j < 5; j++) {
        if (i === 0 && j === 0) continue;
        base.push(T(bx[i] + 11 + 17 * j, 62, String(2 * j), 14));
      }
    }
    var s1 = [
      ['p', 'M30 95 L30 102 L340 102 L340 95', B, 'none', 3],
      T(185, 122, ['100의 배수 + 20의 배수', '100s + 20s', '100的倍数+20的倍数'], 13, B),
      T(185, 145, '÷ 4 ✓', 16, G)
    ];
    var s2 = [];
    [0, 2, 4].forEach(function (j) { s2.push(['c', 371 + 17 * j, 62, 10, G, 'none', 3]); });
    [1, 3].forEach(function (j) {
      var x = 371 + 17 * j;
      s2.push(L(x - 7, 55, x + 7, 69, R, 3));
      s2.push(L(x - 7, 69, x + 7, 55, R, 3));
    });
    s2.push(T(405, 105, ['5개 중 3개', '3 of 5', '5个中有3个'], 14, G));
    s2.push(T(405, 128, '0, 4, 8', 15, G));
    add(2026, 16, {
      prompt: ['짝수 숫자로만 된 네 자리 수 중 4의 배수의 비율', 'Even-digit four-digit numbers: share divisible by 4', '全偶数字的四位数中，4的倍数占多少'],
      base: base,
      steps: [
        { marks: s1, math: ['100h + 20k = 4(25h + 5k)'] },
        { marks: s2, math: ['P =', ['3', '5']] }
      ]
    });
  })();

  /* ---------- 17 ---------- */
  (function () {
    var xs = [110, 210, 310, 410], ls = ['A', 'B', 'C', 'D'];
    var base = [];
    for (var i = 0; i < 4; i++) {
      base.push(['c', xs[i], 100, 14, K, '#ffffff', 2]);
      base.push(T(xs[i], 100, ls[i], 15));
    }
    for (var k = 0; k < 3; k++) base.push(L(xs[k] + 14, 100, xs[k + 1] - 14, 100, K, 2));
    var AC = 'M110 86 Q210 30 310 86', AD = 'M110 86 Q260 10 410 86', BD = 'M210 86 Q310 30 410 86';
    var s1 = [
      T(160, 100, '×', 20, R), T(260, 100, '×', 20, R), T(360, 100, '×', 20, R),
      ['p', AC, B, 'none', 2], ['p', AD, B, 'none', 2], ['p', BD, B, 'none', 2]
    ];
    var s2 = [['p', AC, O, 'none', 4], ['p', AD, O, 'none', 4], ['p', BD, O, 'none', 4],
      ['c', 310, 100, 18, O, 'none', 3]];
    var o2 = ['C', 'A', 'D', 'B'], x2 = [110, 210, 310, 410];
    for (var a = 0; a < 4; a++) s2.push(T(x2[a], 133, o2[a], 16, O));
    for (var b = 0; b < 3; b++) s2.push(T(x2[b] + 50, 133, '→', 15, O));
    var s3 = [], o3 = ['B', 'D', 'A', 'C'];
    for (var c = 0; c < 4; c++) s3.push(T(x2[c], 158, o3[c], 16, G));
    for (var d = 0; d < 3; d++) s3.push(T(x2[d] + 50, 158, '→', 15, G));
    s3.push(T(465, 145, '×2', 15, G));
    s3.push(['p', 'M96 172 L96 180 L424 180 L424 172', G, 'none', 3]);
    s3.push(['p', 'M430 150 Q452 140 458 128', G, 'none', 2]);
    add(2026, 17, {
      prompt: ['네 명이 새 이웃만 갖도록 다시 앉는 방법 수', 'Reseat four so every neighbour is new: count orders', '四人重排使相邻者全是新的，求排法数'],
      base: base,
      steps: [
        { marks: s1, math: ['6 − 3 = 3'] },
        { marks: s2, math: ['C → A → D → B'] },
        { marks: s3, math: ['CADB, BDAC → 2'] }
      ]
    });
  })();

  /* ---------- 18 ---------- */
  (function () {
    function xv(n) { return 20 + (n - 1) * 14; }
    var base = [L(20, 100, 455, 100, K, 2), T(250, 25, ['합 60', 'sum 60', '和为60'], 16)];
    for (var n = 1; n <= 31; n += 2) {
      base.push(['c', xv(n), 100, 3, K, K, 1]);
      base.push(T(xv(n), 116, String(n), 10));
    }
    var s1 = [
      ['p', 'M20 80 L20 74 L216 74 L216 80', R, 'none', 3],
      T(118, 58, '1+3+…+15=64', 13, R),
      T(350, 75, ['항 개수는 짝수', 'n even', '项数为偶数'], 13, B)
    ];
    var s2 = [
      ['c', xv(29), 100, 10, G, 'none', 3], ['c', xv(31), 100, 10, G, 'none', 3],
      L(426, 88, 426, 112, G, 2), T(426, 62, ['평균 30', 'avg 30', '平均30'], 12, G),
      L(206, 90, 226, 110, R, 3), L(206, 110, 226, 90, R, 3),
      T(216, 40, ['평균 15 ✗', 'avg 15 ✗', '平均15 ✗'], 12, R)
    ];
    var s3 = [
      ['e', 146, 100, 80, 9, G, 'none', 3],
      ['p', 'M76 128 L76 134 L216 134 L216 128', G, 'none', 3],
      T(146, 152, '5+7+…+15=60', 13, G),
      T(300, 150, ['6항, 평균 10', '6 terms, avg 10', '6项，平均10'], 12, G),
      T(445, 150, ['총 2가지', '2 ways', '共2种'], 13, B)
    ];
    add(2026, 18, {
      prompt: ['60을 연속한 홀수들의 합으로 쓰는 방법의 수', 'Write 60 as a run of consecutive odd numbers: how many ways', '把60写成连续奇数之和，有几种写法'],
      base: base,
      steps: [
        { marks: s1, math: ['1+3+…+15 = 64 > 60'] },
        { marks: s2, math: [['60', '2'], '= 30 = (29+31) ÷ 2'] },
        { marks: s3, math: [['60', '6'], '= 10, 5+…+15'] }
      ]
    });
  })();

  /* ---------- 19 ---------- */
  (function () {
    var base = [
      L(40, 110, 440, 110, K, 2),
      ['c', 40, 110, 5, B, B, 1],
      ['c', 440, 92, 12, G, '#bfe3c6', 2], L(440, 104, 440, 110, G, 3),
      T(40, 130, ['입구', 'entrance', '入口'], 12),
      T(440, 130, ['나무', 'tree', '树'], 12)
    ];
    var s1 = [
      ['c', 210, 110, 6, R, R, 1],
      ['p', 'M40 140 L40 146 L210 146 L210 140', R, 'none', 3],
      T(125, 160, 'x', 16, R),
      T(330, 128, ['입구에서 나무까지 = 1', 'entrance to tree = 1', '入口到树 = 1'], 12, B)
    ];
    var s2 = [
      L(40, 84, 440, 84, B, 3), ['p', 'M430 79 L440 84 L430 89', B, 'none', 3],
      L(440, 48, 210, 48, R, 3), ['p', 'M220 43 L210 48 L220 53', R, 'none', 3],
      L(210, 48, 210, 104, R, 1),
      T(70, 72, '1', 15, B), T(325, 36, '1 − x', 15, R)
    ];
    var s3 = [
      L(210, 48, 173, 48, G, 3), ['p', 'M183 43 L173 48 L183 53', G, 'none', 3],
      L(173, 48, 173, 104, G, 1), ['c', 173, 110, 6, G, G, 1],
      L(204, 104, 216, 116, R, 2), L(204, 116, 216, 104, R, 2),
      L(173, 78, 173, 90, B, 2), L(307, 78, 307, 90, B, 2),
      L(307, 42, 307, 54, R, 2),
      T(106, 98, 'x', 13, B), T(240, 98, 'x', 13, B), T(373, 98, 'x', 13, B),
      T(373, 62, 'x', 13, R), T(240, 62, 'x', 13, R),
      T(100, 56, ['개 5x', 'dog 5x', '狗 5x'], 13, O)
    ];
    add(2026, 19, {
      prompt: ['루나가 공을 가져올 때까지 미겔이 걸은 거리의 비', 'Fraction of the way Miguel walks before Luna returns', '露娜带球回来时，米格尔走了全程的几分之几'],
      base: base,
      steps: [
        { marks: s1, math: ['0 < x < 1'] },
        { marks: s2, math: ['d = 1 + (1 − x) = 2 − x'] },
        { marks: s3, math: ['5x = 2 − x', 'x = ', ['1', '3']] }
      ]
    });
  })();

  /* ---------- 20 ---------- */
  (function () {
    function cx(i) { return 40 + 50 * i; }
    var base = [
      ['r', 40, 18, 50, 24, K, GOLD, 2], T(65, 30, ['금 1', 'gold 1', '金1'], 11),
      ['r', 130, 18, 150, 24, K, SIL, 2], T(205, 30, ['은 3', 'silver 3', '银3'], 12),
      T(390, 30, ['높이 8', 'height 8', '高度8'], 13),
      ['r', 40, 70, 400, 40, K, 'none', 2]
    ];
    for (var i = 1; i < 8; i++) base.push(L(cx(i), 70, cx(i), 110, '#9fb0c0', 1));
    var s1 = [];
    for (var a = 0; a < 8; a++) s1.push(['r', cx(a), 70, 50, 40, K, GOLD, 2]);
    s1.push(T(240, 90, '1 × 8', 15, K));
    var s2 = [], items2 = [['G', 40, 50], ['G', 90, 50], ['S', 140, 150], ['G', 290, 50], ['G', 340, 50], ['G', 390, 50]];
    items2.forEach(function (it, k) {
      s2.push(['r', it[1], 118, it[2], 20, it[0] === 'S' ? R : K, it[0] === 'S' ? SIL : GOLD, it[0] === 'S' ? 3 : 2]);
      s2.push(T(it[1] + it[2] / 2, 128, String(k + 1), 12));
    });
    var s3 = [], items3 = [['S', 40, 150], ['G', 190, 50], ['S', 240, 150], ['G', 390, 50]];
    items3.forEach(function (it, k) {
      s3.push(['r', it[1], 146, it[2], 20, it[0] === 'S' ? R : K, it[0] === 'S' ? SIL : GOLD, it[0] === 'S' ? 3 : 2]);
      s3.push(T(it[1] + it[2] / 2, 156, String(k + 1), 12));
    });
    add(2026, 20, {
      prompt: ['두께 8의 동전 탑을 쌓는 순서 있는 방법의 수', 'Count ordered stacks of gold and silver coins of height 8', '数出高为8的金银硬币叠法（计顺序）'],
      base: base,
      steps: [
        { marks: s1, math: ['8 × 1 = 8 → 1'] },
        { marks: s2, math: [['6!', '5!·1!'], '= 6'] },
        { marks: s3, math: [['4·3', '2'], '= 6,  1+6+6 = 13'] }
      ]
    });
  })();
})();

(function(){
var AI=window.GFIELDAnnualInk;
var D='#233a4d',B1='#2f6fb3',R1='#c8453b',G1='#2e8b57',O1='#e08a1e',V1='#8a4fb3',L1='#9fb3c4';
function T(x,y,l,s,c){return ['t',x,y,l,s||14,c||D];}
function P(d,s,f,w){return ['p',d,s||D,f||'none',w||2];}
function R(x,y,w,h,s,f,lw){return ['r',x,y,w,h,s||D,f||'none',lw||2];}
function C(x,y,r,s,f,lw){return ['c',x,y,r,s||D,f||'none',lw||2];}
function E(x,y,rx,ry,s,f,lw){return ['e',x,y,rx,ry,s||D,f||'none',lw||2];}
function pol(cx,cy,r,deg){var a=deg*Math.PI/180;return [cx+r*Math.cos(a),cy-r*Math.sin(a)];}
function ln(a,b){return 'M'+a[0].toFixed(1)+' '+a[1].toFixed(1)+' L'+b[0].toFixed(1)+' '+b[1].toFixed(1);}
function mid(a,b){return [(a[0]+b[0])/2,(a[1]+b[1])/2];}

/* ---------- 21 : spider on star web ---------- */
(function(){
var cx=170,cy=92,Ro=74,Ri=30,op=[],ip=[],k,j;
for(k=0;k<5;k++){op.push(pol(cx,cy,Ro,90+72*k));ip.push(pol(cx,cy,Ri,126+72*k));}
var base=[],m1=[],m2=[],m3=[];
for(k=0;k<5;k++){
 base.push(P(ln(op[k],ip[(k+4)%5]),L1,'none',2));
 base.push(P(ln(op[k],ip[k]),L1,'none',2));
 base.push(P(ln(ip[k],ip[(k+1)%5]),L1,'none',2));
}
for(k=0;k<5;k++){base.push(C(op[k][0],op[k][1],6,D,'#fff',2));}
for(j=0;j<5;j++){base.push(C(ip[j][0],ip[j][1],5,D,'#dbe6f0',2));}
base.push(C(op[0][0],op[0][1],10,R1,'none',1.5));
base.push(T(218,18,['시작','start','起点'],12,R1));
base.push(C(360,50,6,D,'#fff',2));base.push(T(412,50,['바깥','outer','外侧'],13));
base.push(C(360,72,5,D,'#dbe6f0',2));base.push(T(412,72,['안쪽','inner','内侧'],13));
// step 1
m1.push(P(ln(op[0],ip[4]),B1,'none',4));
m1.push(P(ln(op[0],ip[0]),B1,'none',4));
m1.push(C(ip[4][0],ip[4][1],7,B1,B1,2));
m1.push(C(ip[0][0],ip[0][1],7,B1,B1,2));
var a=mid(op[0],ip[0]),b=mid(op[0],ip[4]);
m1.push(T(a[0]-10,a[1]-2,'1',12,B1));m1.push(T(b[0]+10,b[1]-2,'1',12,B1));
m1.push(T(412,100,'P=1',16,B1));
// step 2
m2.push(P(ln(ip[0],op[0]),R1,'none',2));
m2.push(P(ln(ip[0],op[1]),R1,'none',2.5));
m2.push(P(ln(ip[0],ip[4]),G1,'none',3));
m2.push(P(ln(ip[0],ip[1]),G1,'none',3));
m2.push(C(ip[1][0],ip[1][1],6,G1,G1,2));
m2.push(C(op[1][0],op[1][1],8,R1,'none',2));
m2.push(T(412,122,['안 2','in 2','内 2'],13,G1));
m2.push(T(412,140,['밖 2','out 2','外 2'],13,R1));
// step 3
m3.push(P(ln(ip[0],op[0]),R1,'none',3));
m3.push(P(ln(ip[0],op[1]),R1,'none',3));
m3.push(P(ln(ip[4],op[4]),R1,'none',3));
m3.push(P(ln(ip[4],op[0]),R1,'none',3));
m3.push(C(op[0][0],op[0][1],8,R1,'none',2));
m3.push(C(op[4][0],op[4][1],8,R1,'none',2));
m3.push(T(412,164,['바깥 끝','ends outer','终于外侧'],13,R1));
AI.add(2026,21,{prompt:['3번 움직인 거미가 바깥 점에 있을 확률','Chance the spider is on an outer point after 3 moves','蜘蛛走3步后停在外侧点的概率'],
 base:base,
 steps:[{marks:m1,math:['P(in)=1']},
        {marks:m2,math:[['2','4'],'=',['1','2']]},
        {marks:m3,math:[['1','2'],'×',['1','2'],'=',['1','4']]}]});
})();

/* ---------- 22 : medians ---------- */
(function(){
function nx(i){return 24+(i-1)*18.7;}
var base=[],m1=[],m2=[],m3=[],i,gi,j;
base.push(P('M12 34 L488 34',L1,'none',1));
for(i=1;i<=25;i++){base.push(C(nx(i),34,8,D,'#fff',1.5));base.push(T(nx(i),34,String(i),9.7));}
var cols=[B1,R1,G1,O1,V1];
var groups=[[1,2,3,10,11],[4,5,6,12,13],[7,8,9,14,15],[16,17,18,19,20],[21,22,23,24,25]];
// step1
m1.push(R(nx(1)-9,24,nx(9)-nx(1)+18,20,G1,'rgba(46,139,87,0.15)',2));
for(i=1;i<=7;i+=3){var A1=nx(i)-8,B2=nx(i+2)+8;
 m1.push(P('M'+A1+' 50 L'+A1+' 55 L'+B2+' 55 L'+B2+' 50',G1,'none',2));
 m1.push(T((A1+B2)/2,66,'3',12,G1));}
m1.push(T(300,66,'3×3=9',16,G1));
m1.push(T(420,66,'M≥9',16,R1));
// step 2
for(gi=0;gi<5;gi++){
 var y=92+16*gi;
 m2.push(T(28,y,'G'+(gi+1),11,cols[gi]));
 for(j=0;j<5;j++){
  m2.push(R(60+j*28-12,y-7,24,14,cols[gi],'none',1.5));
  m2.push(T(60+j*28,y,String(groups[gi][j]),11,cols[gi]));
  m2.push(C(nx(groups[gi][j]),34,8,cols[gi],'none',3));
 }
}
// step 3
var meds=[3,6,9,18,23];
for(gi=0;gi<5;gi++){
 var y2=92+16*gi;
 m3.push(R(60+2*28-12,y2-7,24,14,cols[gi],'rgba(255,255,255,0)',3));
 m3.push(T(215,y2,String(meds[gi]),14,cols[gi]));
 m3.push(P('M'+(nx(meds[gi])-4)+' 13 L'+(nx(meds[gi])+4)+' 13 L'+nx(meds[gi])+' 21 Z',cols[gi],cols[gi],1.5));
}
m3.push(R(44,115,150,18,R1,'none',2.5));
m3.push(T(310,124,'M=9',22,R1));
AI.add(2026,22,{prompt:['다섯 모둠의 중앙값 가운데 가운데 값 M의 최솟값','Smallest possible middle value M of the five group medians','五组中位数的中位数M的最小可能值'],
 base:base,
 steps:[{marks:m1,math:['3×3=9, M≥9']},
        {marks:m2,math:['[1,2,3,10,11]']},
        {marks:m3,math:['3,6,9,18,23 ⇒ M=9']}]});
})();

/* ---------- 23 : coins and band ---------- */
(function(){
var base=[],m1=[],m2=[],m3=[];
var h=69.3,yb=126,yt=yb-h;
var cb=[130,210,290],ct=[170,250],i;
for(i=0;i<3;i++)base.push(C(cb[i],yb,40,D,'rgba(224,170,60,0.25)',2));
for(i=0;i<2;i++)base.push(C(ct[i],yt,40,D,'rgba(224,170,60,0.25)',2));
base.push(T(410,28,['지름 4cm','diam 4 cm','直径 4 cm'],13));
// step 1
m1.push(P('M130 126 L290 126 L250 '+yt+' L170 '+yt+' Z',B1,'none',2.5));
m1.push(R(130,126,160,40,'none','rgba(200,69,59,0.12)',1));
m1.push(P('M130 166 L290 166',R1,'none',4));
m1.push(P('M130 126 L130 166',G1,'none',3));
m1.push(P('M290 126 L290 166',G1,'none',3));
m1.push(T(180,152,'ℓ',14,R1));
m1.push(T(120,148,'r',12,G1));
// step 2
m2.push(P('M170 16.7 L250 16.7',R1,'none',4));
m2.push(P('M95.4 106 L135.4 36.7',R1,'none',4));
m2.push(P('M324.6 106 L284.6 36.7',R1,'none',4));
m2.push(T(210,34,'4',14,B1));
m2.push(T(240,152,'8',14,B1));
m2.push(T(100,64,'4',14,B1));
m2.push(T(324,64,'4',14,B1));
m2.push(T(410,52,'4+8+4+4',14,R1));
m2.push(T(410,74,'=20 cm',15,R1));
// step 3
m3.push(P('M130 166 A40 40 0 0 1 95.4 106',V1,'none',4));
m3.push(P('M135.4 36.7 A40 40 0 0 1 170 16.7',V1,'none',4));
m3.push(P('M250 16.7 A40 40 0 0 1 284.6 36.7',V1,'none',4));
m3.push(P('M324.6 106 A40 40 0 0 1 290 166',V1,'none',4));
m3.push(T(62,150,'120°',11,V1));m3.push(T(116,16,'60°',11,V1));
m3.push(T(284,16,'60°',11,V1));m3.push(T(352,150,'120°',11,V1));
m3.push(C(415,124,26,V1,'none',3));
m3.push(T(415,124,'360°',13,V1));
m3.push(T(415,164,'2π×2=4π',13,V1));
AI.add(2026,23,{prompt:['동전 5개를 팽팽하게 감싼 고무줄의 길이','Length of the tight band around five coins','紧紧围住五枚硬币的橡皮筋的长度'],
 base:base,
 steps:[{marks:m1,math:['ℓ=O₁O₂']},
        {marks:m2,math:['4+8+4+4=20']},
        {marks:m3,math:['L=20+4π']}]});
})();

/* ---------- 24 : superfactorial ---------- */
(function(){
function xs(n){return 20+(n-1)*9;}
function ys(k){return 156-2.55*k;}
var base=[],m1=[],m2=[],m3=[],n;
for(n=1;n<=51;n++){base.push(R(xs(n),ys(n),8,2.55*n,L1,'rgba(159,179,196,0.25)',0.8));}
base.push(P('M16 156 L482 156',D,'none',1.5));
base.push(T(24,166,'1!',11));base.push(T(474,166,'51!',11));
base.push(T(130,22,'S = 1!·2!·…·51!',13));
function line(k,col){return P('M'+xs(k)+' '+ys(k)+' L478 '+ys(k),col,'none',3);}
function lab(k,col){return T(xs(k)-14,ys(k)-6,String(52-k),12,col);}
m1.push(line(7,R1));m1.push(lab(7,R1));
m1.push(line(14,R1));m1.push(lab(14,R1));
m1.push(T(90,80,'52−k',15,R1));
var ks=[21,28,35,42,49],i;
for(i=0;i<5;i++){m2.push(line(ks[i],B1));m2.push(lab(ks[i],B1));}
m3.push(R(xs(49)-1,ys(49)-4,478-xs(49)+2,8,G1,'none',2.5));
m3.push(T(396,13,'49=7²',13,G1));
m3.push(P('M'+xs(49)+' '+(ys(49)+10)+' L'+xs(49)+' '+(ys(49)+6),G1,'none',2));
AI.add(2026,24,{prompt:['51의 초계승에 곱해진 7의 개수','How many factors of 7 are in the product 1!·2!·…·51!','1!·2!·…·51!中含有多少个因数7'],
 base:base,
 steps:[{marks:m1,math:['52−7=45, 52−14=38']},
        {marks:m2,math:['45+38+31+24+17+10+3=168']},
        {marks:m3,math:['168+3=171']}]});
})();

/* ---------- 25 : hexagons in triangle ---------- */
(function(){
var base=[],m1=[],m2=[],m3=[],m4=[],m5=[];
var Ap=[114,20],Bp=[30,165.5],Cp=[198,165.5];
var hv=[[86,68.5],[44,141.25],[58,165.5],[142,165.5],[170,117],[142,68.5]];
base.push(P('M114 20 L30 165.5 L198 165.5 Z',D,'none',2.5));
var hd='M'+hv.map(function(p){return p[0]+' '+p[1];}).join(' L')+' Z';
base.push(P(hd,B1,'rgba(47,111,179,0.08)',2.5));
hv.forEach(function(p){base.push(C(p[0],p[1],2.5,B1,B1,1));});
base.push(T(114,12,'A',13));base.push(T(16,168,'B',13));base.push(T(212,168,'C',13));
base.push(T(47,104,'3',11));base.push(T(66,150,'1',11));base.push(T(100,156,'3',11));
base.push(T(150,136,'2',11));base.push(T(178,92,'2',11));base.push(T(114,79,'2',11));
// step 1
m1.push(P('M114 20 L86 68.5 L142 68.5 Z',O1,'rgba(224,138,30,0.35)',2));
m1.push(P('M30 165.5 L44 141.25 L58 165.5 Z',O1,'rgba(224,138,30,0.35)',2));
m1.push(P('M198 165.5 L142 165.5 L170 117 Z',O1,'rgba(224,138,30,0.35)',2));
m1.push(T(114,56,'60°',9,R1));m1.push(T(22,152,'60°',9,R1));m1.push(T(172,156,'60°',9,R1));
m1.push(P('M98 68.5 A12 12 0 0 1 80 78.9',G1,'none',2));
m1.push(T(104,92,'120°',10,G1));
m1.push(T(244,21,'BC',10));
m1.push(R(260,16,35,10,O1,'rgba(224,138,30,0.35)',1.5));
m1.push(R(295,16,105,10,B1,'rgba(47,111,179,0.2)',1.5));
m1.push(R(400,16,70,10,O1,'rgba(224,138,30,0.35)',1.5));
m1.push(T(277,21,'1',9));m1.push(T(347,21,'3',9));m1.push(T(435,21,'2',9));
m1.push(T(482,21,'=6',11,R1));
// step 2
m2.push(P('M260 44 L470 44',D,'none',2));
var i;
for(i=0;i<=6;i++){m2.push(P('M'+(260+35*i)+' 40 L'+(260+35*i)+' 48',D,'none',1.5));m2.push(T(260+35*i,58,String(i),10));}
m2.push(R(260,38,70,12,O1,'rgba(224,138,30,0.35)',1.5));
m2.push(R(365,38,105,12,O1,'rgba(224,138,30,0.35)',1.5));
m2.push(T(295,32,'b',11,R1));m2.push(T(417,32,'c',11,R1));m2.push(T(347,32,'≥1',11,G1));
m2.push(T(232,44,'a≤b≤c',11));
m2.push(P('M58 165.5 L142 165.5',G1,'none',4));
// table
var cA=286,cB=402,rows=[92,108,124,140];
var col1=[[1,1,1],[1,1,2],[1,1,3],[1,1,4]];
var col2=[[1,2,2],[1,2,3],[2,2,2],[2,2,3]];
function tr(t){return '('+t.join(',')+')';}
m3.push(T(cA,76,'b=1',11,G1));m3.push(T(cB,76,'b=2',11,G1));
for(i=0;i<4;i++){
 m3.push(R(cA-28,rows[i]-7,56,14,G1,'none',1.5));m3.push(T(cA,rows[i],tr(col1[i]),11));
 m3.push(R(cB-28,rows[i]-7,56,14,G1,'none',1.5));m3.push(T(cB,rows[i],tr(col2[i]),11));
}
m3.push(T(350,160,'4+4=8',14,G1));
// step 4
var SF5='rgba(47,111,179,0.3)',SF6='rgba(200,69,59,0.3)';
function sum(t){return t[0]+t[1]+t[2];}
for(i=0;i<4;i++){
 var s1=sum(col1[i]),s2=sum(col2[i]);
 var c1=(s1==5)?B1:(s1==6)?R1:D,c2=(s2==5)?B1:(s2==6)?R1:D;
 if(s1==5||s1==6)m4.push(R(cA-28,rows[i]-7,56,14,c1,(s1==5)?SF5:SF6,1.5));
 if(s2==5||s2==6)m4.push(R(cB-28,rows[i]-7,56,14,c2,(s2==5)?SF5:SF6,1.5));
 m4.push(T(240,rows[i],'s='+s1,10,c1));m4.push(T(358,rows[i],'s='+s2,10,c2));
}
// step 5
function chk(x,y){return P('M'+(x-4)+' '+y+' L'+(x-1)+' '+(y+4)+' L'+(x+5)+' '+(y-5),G1,'none',2.5);}
m5.push(T(336,rows[2],'L=4',11,B1));m5.push(T(336,rows[3],'L=4',11,R1));
m5.push(T(452,rows[0],'L=3',11,B1));m5.push(T(452,rows[1],'L=3',11,R1));m5.push(T(452,rows[2],'L=2',11,R1));
m5.push(chk(336,rows[0]));m5.push(chk(336,rows[1]));m5.push(chk(452,rows[3]));
m5.push(E(350,160,30,11,G1,'none',2));
AI.add(2026,25,{prompt:['정삼각형에 내접하는 서로 다른 정각육각형의 개수','Count the different equiangular hexagons inscribed in the triangle','内接于正三角形的不同等角六边形共有多少个'],
 base:base,
 steps:[{marks:m1,math:['1+3+2=6']},
        {marks:m2,math:['b+c+1≤6']},
        {marks:m3,math:['4+4=8']},
        {marks:m4,math:['P=18−(a+b+c)']},
        {marks:m5,math:['L=6−a−b']}]});
})();
})();
