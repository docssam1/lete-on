(function (root) {
  "use strict";

  const pools = root.HSE_DIFFICULTY_POOLS ||= {};
  const symbols = ["㉠", "㉡", "㉢", "㉣", "㉤"];

  function add(id, build, easy, hard) {
    pools[id] = { easy: [build(easy, false)], hard: [build(hard, true)] };
  }

  function item(text, figure, answer, steps, answerVisual = "") {
    return {
      prompt: `<div data-four-up-balanced><p>${text}</p>${figure}</div>`,
      answer,
      solution: steps.map(step => `<p>${step}</p>`).join(""),
      ...(answerVisual ? {answerVisual, answerVisualStatus: "verified-reconstruction"} : {})
    };
  }

  const xy = values => values.map(v => Number(v.toFixed(2))).join(",");
  const path = points => points.map((p,i) => `${i ? "L" : "M"}${xy(p)}`).join(" ");
  const line = (a,b, extra = "") => `<path d="${path([a,b])}" fill="none" ${extra}/>`;
  const poly = (points, extra = "") => `<path d="${path(points)} Z" ${extra}/>`;
  const text = (x,y,value,anchor = "middle") =>
    `<text x="${Number(x.toFixed(2))}" y="${Number(y.toFixed(2))}" text-anchor="${anchor}" fill="#222" stroke="none">${value}</text>`;
  function diagram(w, h, label, svg) {
    return `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block;max-width:100%;height:auto;margin:4px auto"><g fill="none" stroke="#252525" stroke-width="1.3" font-size="13" font-family="inherit">${svg}</g></svg>`;
  }

  function partialProductFigure(rows, accessible) {
    const digitSpacing = 18;
    const xEnd = 156;
    const write = (string, y, offset = 0) => {
      const numbers = [...string.replace(".", "")];
      const firstX = xEnd - digitSpacing * (numbers.length - 1 + offset);
      let i = 0;
      return [...string].map(sign => sign === "." ? text(firstX + (i - 0.5) * digitSpacing, y, sign) :
        text(firstX + i++ * digitSpacing, y, sign)).join("");
    };
    return diagram(189,129,accessible,
      write(rows[0],20) + write(rows[1],39) + text(51,39,"×") + line([42,47],[175,47]) +
      write(rows[2],64) + write(rows[3],83,2) + line([42,91],[175,91]) + write(rows[4],111));
  }

  const decimal = (value, places) => {
    const digits = String(value).padStart(places + 1,"0");
    return `${digits.slice(0,-places)}.${digits.slice(-places)}`;
  };

  function missingDigits([number, tens, units, onesMask, shiftedMask, resultMask]) {
    const [a,b,c] = String(number).split("").map(Number);
    const d = tens;
    const digits = [a,b,c,d,0];
    const value = number * (100*d + units);
    const expression = ["㉠.㉡㉢", `㉣.㉤${units}`, onesMask, shiftedMask, resultMask];
    const match = (str, pattern, values) => str === [...pattern].map(ch => symbols.includes(ch) ? values[symbols.indexOf(ch)] : ch).join("");
    const possible = Array.from({length:900},(_,i)=>100+i).filter(n => {
      const ns = String(n).split("").map(Number);
      if (ns.includes(0) || new Set(ns).size !== ns.length) return false;
      return match(String(n*units),onesMask,ns);
    });
    const trailing = Number(onesMask.at(-1));
    const total = digits.reduce((sum,n)=>sum+n);
    const proof = partialProductFigure([decimal(number,2), decimal(100*d+units,2),
      String(number*units), String(number*d), decimal(value,4)], "기호를 모두 바꾼 세로셈");
    return item("세로셈이 성립할 때 ㉠, ㉡, ㉢, ㉣, ㉤을 구하고 다섯 수의 합을 구하세요. 같은 기호는 같은 숫자, 다른 기호는 서로 다른 숫자입니다.",
      partialProductFigure(expression,`${expression[0]} 곱하기 ${expression[1]}, 부분곱 ${onesMask}와 ${shiftedMask}, 전체 곱 ${resultMask}`),
      String(total), [
        "소수점을 빼고 세 자리 수의 곱셈으로 봅니다. 가운데 자리의 부분곱이 없으므로 ㉤=0입니다.",
        possible.length === 1 && /^\d+$/.test(onesMask)
          ? `첫 부분곱을 ${units}로 나누면 ${onesMask}÷${units}=${number}이므로 ㉠=${a}, ㉡=${b}, ㉢=${c}입니다.`
          : `${units}×㉢의 일의 자리는 ${trailing}입니다. 이 조건과 첫 부분곱의 나머지 자리, 서로 다른 숫자라는 조건을 함께 맞추면 ${possible.join(", ")}만 남습니다. 따라서 ㉠=${a}, ㉡=${b}, ㉢=${c}입니다.`,
        `둘째 부분곱은 ${number}×㉣입니다. ${number}×${d}=${number*d}로 둘째 부분곱과 전체 곱을 맞추면 ㉣=${d}입니다.`,
        `다섯 수의 합은 ${digits.join("+")}=<strong>${total}</strong>입니다.`
      ],proof);
  }

  add("5-2-u4-practice-54-original",missingDigits,
    [246,7,3,"738","17㉠㉠","17.㉠938"], [186,7,9,"㉠㉢74","㉠3㉤2","13.㉠㉡㉣4"]);
  add("5-2-u4-t2-10",missingDigits,
    [359,6,2,"718","21㉡4","21.6118"], [218,4,7,"15㉠6","㉢7㉠","㉢.㉢7㉠6"]);

  function flower([size], hard) {
    const firstPair = hard ? "다른" : "같은";
    const move = hard ? "한 잎을 뗐다면 두 잎을, 두 잎을 뗐다면 한 잎을" : "한 잎을 뗐다면 한 잎을, 두 잎을 뗐다면 두 잎을";
    const wording = `꽃잎 ${size}장이 원을 따라 달려 있습니다. 두 사람이 번갈아 한 장이나 두 장을 떼며, 두 장을 뗄 때는 처음부터 서로 이웃한 두 장을 뗍니다. 마지막 꽃잎을 떼는 사람이 이깁니다. 이기려면 첫 차례에 어떻게 해야 하는지 빈칸에 쓰세요.`;
    const fields = "<p>(&nbsp;&nbsp;&nbsp;) 하는 사람이 이기려면, (&nbsp;&nbsp;&nbsp;) 하는 사람이 뗀 자리의 (&nbsp;&nbsp;&nbsp;)쪽에서, (&nbsp;&nbsp;&nbsp;) 하는 사람과 (&nbsp;&nbsp;&nbsp;) 수만큼 뗍니다.</p><p>보기: 처음, 나중, 같은, 다른, 반대, 오른, 왼</p>";
    const detail = hard
      ? `처음과 둘째 차례에 합쳐서 3장을 떼므로 남은 ${(size-3)/2}장씩이 서로 떨어진 두 줄을 이룹니다.`
      : `서로 마주 보는 자리에서 같은 수만큼 떼면 남은 꽃잎이 서로 떨어진 두 줄로 나뉩니다. 한 장씩 뗐을 때는 ${(size-2)/2}장씩, 두 장씩 뗐을 때는 ${(size-4)/2}장씩 남습니다.`;
    return item(wording, fields, `나중, 처음, 반대, 처음, ${firstPair}`, [
      `나중 사람이 처음 사람이 한 첫 수의 반대쪽에서 응수합니다. 상대가 ${move} 뗍니다.`,
      detail,
      "그다음부터 상대가 어느 줄에서 꽃잎을 떼면 다른 줄의 같은 위치에서 같은 수를 뗍니다. 두 줄은 늘 똑같이 남고, 마지막 꽃잎은 나중 사람이 뗍니다."
    ]);
  }
  add("5-2-u3-e8-mission-6-original",flower,[10],[17]);

  function rotation([angle, interval], hard) {
    const tip = [186,151], foot = [71,151];
    const top = [foot[0], foot[1] - (tip[0] - foot[0])*Math.tan(angle*Math.PI/180)];
    const rotate = (p, degree) => {
      const a = degree*Math.PI/180, x = p[0]-tip[0], y = p[1]-tip[1];
      return [tip[0]+x*Math.cos(a)-y*Math.sin(a),tip[1]+x*Math.sin(a)+y*Math.cos(a)];
    };
    const stages = [angle, angle*2].map(value => [top,foot].map(p=>rotate(p,value)).concat([tip]));
    const plain = poly([top,foot,tip]) + stages.map(points=>poly(points,'stroke="#676767" stroke-dasharray="3 2"')).join("") +
      line([foot[0],foot[1]-8],[foot[0]+8,foot[1]-8]) + line([foot[0]+8,foot[1]-8],[foot[0]+8,foot[1]]) +
      text(top[0]-8,top[1]-3,"ㄱ") + text(foot[0]-7,foot[1]+12,"ㄴ") + text(tip[0]+10,tip[1]+10,"ㄷ") +
      text(top[0]+13,top[1]+18,`${90-angle}°`) + text((stages[0][1][0]+tip[0])/2-1, (stages[0][1][1]+tip[1])/2-18,"가") +
      text((stages[1][1][0]+tip[0])/2+7, (stages[1][1][1]+tip[1])/2-22,"나");
    const secs = 180*interval/angle;
    const amount = `${Math.floor(secs/60)}분 ${secs%60}초`;
    const time = hard ? `${interval}초` : "1분";
    const picture = diagram(213,174,"점 ㄷ을 중심으로 차례로 돌아간 직각삼각형",plain);
    const proof = diagram(213,174,"처음 밑변과 빗변의 사이각이 한 번에 회전한 각",plain +
      `<path d="M${xy([tip[0]-26,tip[1]])} A26 26 0 0 1 ${xy(rotate([tip[0]-26,tip[1]],angle))}" stroke="#555" fill="none"/>`+
      text(tip[0]-39,tip[1]-5,`${angle}°`));
    return item(`직각삼각형 ㄱㄴㄷ을 점 ㄷ을 중심으로 시계 방향으로 일정하게 돌립니다. ${time} 후 가, 다시 ${time} 후 나에 놓였습니다. 처음 삼각형과 점대칭 위치에 올 때까지 몇 분 몇 초가 걸리는지 구하세요.`,
      picture,amount,[
        `처음 삼각형의 빗변과 가의 밑변이 겹칩니다. 그 사이각은 180°−90°−${90-angle}°=${angle}°이므로 ${time}에 ${angle}°씩 돕니다.`,
        `점대칭 위치까지는 180°를 돌아야 합니다. 걸리는 시간은 180×${interval}÷${angle}=${secs}초, 즉 <strong>${amount}</strong>입니다.`
      ],proof);
  }
  add("5-2-u3-t8",rotation,[30,60],[24,50]);

  function symmetryArea([g,o,s], hard) {
    const transform = ([x,y])=>[26+16*x,20+16*y];
    const opposite = (point,center)=>point.map((v,i)=>2*center[i]-v);
    const n=opposite(g,o), d=opposite(g,s);
    const grid = Array.from({length:10},(_,i)=>i).map(i=>
      line(transform([i,0]),transform([i,9]),'stroke="#b0b0b0" stroke-width="0.6"')+
      line(transform([0,i]),transform([9,i]),'stroke="#b0b0b0" stroke-width="0.6"')).join("");
    const mark = (p,name,dx,dy) => {
      const [x,y] = transform(p);
      return `<circle cx="${x}" cy="${y}" r="2.5" fill="#252525"/>`+text(x+dx,y+dy,name);
    };
    const points = mark(g,"ㄱ",10,-5) + mark(o,"ㅇ",-10,-5) + mark(s,"ㅅ",10,-5);
    const picture=diagram(202,184,"모눈에 표시한 점 ㄱ, ㅇ, ㅅ",grid+points);
    const answerVisual=diagram(202,184,"모눈에 완성한 삼각형 ㄱㄴㄷ",grid+poly([g,n,d].map(transform),'fill="#dddddd"')+
        line(transform(n),transform(g),'stroke="#666" stroke-dasharray="3 2"')+
        line(transform(d),transform(g),'stroke="#666" stroke-dasharray="3 2"')+
        points+mark(n,"ㄴ",-10,-5)+mark(d,"ㄷ",10,12));
    const height = n[1]-g[1], width = d[0]-n[0];
    const outerWidth = g[0]-n[0], outerHeight = d[1]-g[1];
    const a = outerWidth*height/2, b = width*(d[1]-n[1])/2, c = (outerWidth-width)*outerHeight/2;
    const area = hard ? outerWidth*outerHeight-a-b-c : width*height/2;
    return item("점 ㄱ을 점 ㅇ에 대해 점대칭 이동한 점이 ㄴ이고, 점 ㄱ을 점 ㅅ에 대해 점대칭 이동한 점이 ㄷ입니다. 모눈 한 칸은 가로와 세로가 각각 1cm입니다. 삼각형 ㄱㄴㄷ의 넓이는 몇 cm²인가요?",
      picture,`${area}cm²`,[
        "ㅇ은 ㄱㄴ의 가운데점이고, ㅅ은 ㄱㄷ의 가운데점입니다. 모눈을 세어 두 대응점을 찍습니다.",
        hard ? `세 꼭짓점을 둘러싼 가로 ${outerWidth}cm, 세로 ${outerHeight}cm인 직사각형에서 삼각형 밖의 세 직각삼각형을 뺍니다. 넓이는 ${outerWidth*outerHeight}−${a}−${b}−${c}=<strong>${area}cm²</strong>입니다.`
          : `밑변 ㄴㄷ은 ${width}cm이고, ㄱ에서 밑변까지의 높이는 ${height}cm입니다. 넓이는 ${width}×${height}÷2=<strong>${area}cm²</strong>입니다.`
      ],answerVisual);
  }
  add("5-2-u3-e7-mission-6",symmetryArea,[[6,2],[3,4],[5,4]],[[7,2],[4,4],[6,5]]);

  function trapezoidIntersection([bottom,top,height], hard) {
    const scale = Math.min(144/bottom,86/height), h=height*scale, w=bottom*scale, t=top*scale;
    const a = [126-t/2,23], d=[126+t/2,23], b=[126-w/2,23+h], c=[126+w/2,23+h];
    const m=[126,23+h*top/(bottom+top)], foot=[126,23];
    const outlines=poly([a,b,c,d])+line(a,c)+line(b,d)+line(foot,m,'stroke="#555" stroke-dasharray="3 2"')+
      text(a[0]-10,a[1]-4,"ㄱ")+text(b[0]-11,b[1]+4,"ㄴ")+text(c[0]+11,c[1]+4,"ㄷ")+
      text(d[0]+10,d[1]-4,"ㄹ")+text(m[0]+9,m[1]+3,"ㅁ")+text(foot[0],foot[1]-6,"ㅂ")+
      line([b[0],b[1]+10],[c[0],c[1]+10],'stroke="#777" stroke-dasharray="2 2"')+text(126,b[1]+24,`${bottom}cm`);
    const big = bottom*height/2;
    const answer = height*top/(bottom+top);
    const small = big*answer/height;
    const given = hard ? `두 삼각형 ㄱㄴㄷ과 ㄹㄷㄴ의 넓이의 합은 ${2*big}cm²입니다.` : `삼각형 ㄱㄴㄷ의 넓이는 ${big}cm²입니다.`;
    return item(`사다리꼴 ㄱㄴㄷㄹ에서 삼각형 ㄱㄴㄷ과 ㄹㄷㄴ은 합동입니다. ${given} 삼각형 ㄹㅁㄷ의 넓이가 ${small}cm²일 때, 윗변에 수직인 ㅁㅂ의 길이를 구하세요.`,
      diagram(252,148,"대각선의 교점 ㅁ에서 윗변까지 수선을 그은 사다리꼴",outlines),`${answer}cm`,[
        `합동인 두 삼각형의 넓이는 각각 ${big}cm²입니다. 밑변 ㄴㄷ의 길이는 ${bottom}cm이므로 사다리꼴의 높이는 ${big}×2÷${bottom}=${height}cm입니다.`,
        `삼각형 ㄹㅁㄷ과 ㄹㄴㄷ에서 밑변을 각각 ㄹㅁ과 ㄹㄴ으로 보면 높이가 같습니다. 따라서 ㄹㅁ:ㄹㄴ의 비는 넓이의 비인 ${small}:${big}입니다.`,
        `윗변에서 잰 높이도 같은 비이므로 ㅁㅂ은 ${height}×${small}÷${big}=<strong>${answer}cm</strong>입니다.`
      ]);
  }
  add("5-2-u3-practice-56-original",trapezoidIntersection,[12,6,9],[18,6,16]);

  function congruentTrapezoid([bottom, leg], hard) {
    const sc = 150/(2*bottom-leg), base = [37,136];
    const at = ([x,y]) => [base[0]+x*sc,base[1]-y*sc];
    const height = leg*Math.sqrt(3)/2;
    const [n,d,g,r,m,apex]=[[0,0],[bottom,0],[leg/2,height],[bottom-leg/2,height],
      [2*bottom-leg,0],[bottom/2,bottom*Math.sqrt(3)/2]].map(at);
    const b = [(r[0]+d[0])/2,(r[1]+d[1])/2];
    const outline = poly([n,g,r,d])+line(g,m)+line(n,m)+
      text(n[0]-8,n[1]+9,"ㄴ")+text(d[0],d[1]+13,"ㄷ")+text(g[0]-5,g[1]-7,"ㄱ")+
      text(r[0]+7,r[1]-7,"ㄹ")+text(b[0]+10,b[1]+2,"ㅂ")+text(m[0]+10,m[1]+5,"ㅁ")+
      text(n[0]+18,n[1]-5,"60°")+text(d[0]-22,d[1]-5,"60°");
    const proof = line(g,apex,'stroke="#666" stroke-dasharray="3 3"')+line(r,apex,'stroke="#666" stroke-dasharray="3 3"')+
      text(apex[0],apex[1]-7,"ㅅ")+poly([g,r,b],'fill="#e0e0e0"')+poly([m,d,b],'fill="#e0e0e0"')+outline;
    const condition = hard ? `ㄱㄴ은 ㄴㄷ의 3분의 1이고 ㄴㄷ은 ${bottom}cm입니다.` :
      `ㄱㄴ은 ${leg}cm이고 ㄴㄷ은 ${bottom}cm입니다.`;
    const answer = bottom-leg;
    return item(`사다리꼴 ㄱㄴㄷㄹ에서 ㄹㅂ과 ㄷㅂ의 길이는 같습니다. ${condition} 선분 ㄷㅁ의 길이를 구하세요.`,
      diagram(211,160,"양 끝의 각이 60도인 사다리꼴과 ㄷㅁ",outline),`${answer}cm`,[
        ...(hard ? [`ㄱㄴ의 길이는 ${bottom}÷3=${leg}cm입니다.`] : []),
        `ㄴㄱ과 ㄷㄹ을 늘여 만나는 점 ㅅ을 잡습니다. △ㄴㄷㅅ은 세 각이 60°인 정삼각형이어서 ㄴㅅ은 ${bottom}cm입니다.`,
        `ㄱㄹ과 ㄴㄷ이 평행하므로 △ㄱㄹㅅ도 정삼각형입니다. ㄱㄹ은 ㄱㅅ과 같아 ${bottom}−${leg}=${answer}cm입니다.`,
        `ㄹㅂ=ㄷㅂ이고 평행선의 각과 맞꼭지각이 각각 같아 △ㄱㄹㅂ과 △ㅁㄷㅂ은 합동입니다. ㄷㅁ은 ㄱㄹ과 같은 <strong>${answer}cm</strong>입니다.`
      ],diagram(211,160,"연장해서 만든 두 정삼각형과 합동인 두 삼각형",proof));
  }
  add("5-2-u3-e4-example-3-original",congruentTrapezoid,[12,4],[18,6]);

  function oppositeTangents([s,e], hard) {
    const f = s*(s-e)/(s+e);
    const phi = 2*Math.atan(e/s);
    const at = ([x,y]) => [30+108*y/s,21+108*x/s];
    const [a,b,c,d,p,q,g]=[[0,0],[s,0],[s,s],[0,s],[s,e],[f,s],[s*Math.cos(phi),s*Math.sin(phi)]].map(at);
    const outline=poly([a,b,c,d])+line(a,p)+line(a,q)+line(a,g)+line(p,q)+
      text(a[0]-9,a[1]+1,"A")+text(b[0]-9,b[1]+13,"B")+text(c[0]+7,c[1]+13,"C")+
      text(d[0]+8,d[1]+1,"D")+text(p[0],p[1]+14,"E")+text(q[0]+10,q[1]+2,"F")+text(g[0]+5,g[1]-9,"G");
    const right = (()=> {
      const unit = (x,y)=>{const n=Math.hypot(x,y);return [6*x/n,6*y/n]};
      const one=unit(a[0]-g[0],a[1]-g[1]),two=unit(p[0]-g[0],p[1]-g[1]);
      const plus=(v,w)=>[v[0]+w[0],v[1]+w[1]];
      return line(plus(g,one),plus(plus(g,one),two))+line(plus(plus(g,one),two),plus(g,two));
    })();
    const given=hard ? `EG의 길이는 ${e}cm이고 GF는 EG보다 ${f-e}cm 깁니다.` : `EF의 길이는 ${e+f}cm입니다.`;
    return item(`정사각형 ABCD에서 AB=AG=AD이고 AG는 EF와 수직입니다. ${given} 선분 BE와 DF의 길이의 합을 구하세요.`,
      diagram(172,153,"정사각형 ABCD에서 모서리와 선분 EF에 닿는 세 같은 길이",outline+right),`${e+f}cm`,[
        "직각삼각형 ABE와 AGE는 빗변 AE가 공통이고 AB=AG이므로 합동입니다. 따라서 BE=GE입니다.",
        "직각삼각형 ADF와 AGF도 빗변 AF가 공통이고 AD=AG이므로 합동입니다. 따라서 DF=GF입니다.",
        hard ? `GF=${e}+${f-e}=${f}cm입니다. BE+DF=GE+GF=${e}+${f}=<strong>${e+f}cm</strong>입니다.` :
          `BE+DF=GE+GF=EF=<strong>${e+f}cm</strong>입니다.`
      ]);
  }
  add("5-2-u3-practice-52-original",oppositeTangents,[24,8],[28,7]);

  function pentagonArea([top, a, b], hard) {
    const height = (4*a + 3*b)/5, bottom = top+(3*a-4*b)/5;
    const scale = Math.min(100/height,150/(top+3*a/5));
    const at = ([x,y])=>[46+x*scale,27+y*scale];
    const points = [[0,0],[top,0],[top+3*a/5,4*a/5],[bottom,height],[0,height]].map(at);
    const [p,q,r,t,u] = points;
    const corner = (v,x,y) => line([v[0]+x,v[1]],[v[0]+x,v[1]+y]) + line([v[0]+x,v[1]+y],[v[0],v[1]+y]);
    const right = line([r[0]-4.2,r[1]-5.6],[r[0]-9.8,r[1]-1.4]) + line([r[0]-9.8,r[1]-1.4],[r[0]-5.6,r[1]+4.2]);
    const outline=poly(points,'fill="#eeeeee"')+corner(p,7,7)+corner(u,7,-7)+right+
      text((p[0]+q[0])/2,p[1]-8,`${top}cm`)+text((t[0]+u[0])/2,t[1]+15,`${bottom}cm`)+
      text((q[0]+r[0])/2+22,(q[1]+r[1])/2+3,`${a}cm`)+text((r[0]+t[0])/2+20,(r[1]+t[1])/2+16,`${b}cm`);
    const trapezoid=(top+bottom)*height/2, triangle=a*b/2, area=trapezoid+triangle;
    const heightLabel = text(42,(p[1]+u[1])/2+4,`${height}cm`,"end");
    const condition=hard ? `왼쪽 변은 위쪽 변보다 ${height-top}cm 깁니다. ` : "";
    return item(`${condition}그림의 오각형의 넓이를 구하세요.`,
      diagram(260,158,"왼쪽 두 각과 오른쪽 꼭짓점이 직각인 오각형",outline+(hard?"":heightLabel)),`${area}cm²`,[
        ...(hard ? [`왼쪽 변의 길이는 ${top}+${height-top}=${height}cm입니다.`] : []),
        `오른쪽 꼭짓점에 붙은 두 변의 다른 끝을 이으면 사다리꼴과 직각삼각형으로 나뉩니다. 사다리꼴의 넓이는 (${top}+${bottom})×${height}÷2=${trapezoid}cm²입니다.`,
        `직각삼각형의 넓이는 ${a}×${b}÷2=${triangle}cm²이므로 전체 넓이는 ${trapezoid}+${triangle}=<strong>${area}cm²</strong>입니다.`
      ],diagram(260,158,"보조선을 그어 사다리꼴과 직각삼각형으로 나눈 오각형",outline+heightLabel+line(q,t,'stroke="#555" stroke-dasharray="3 2"')));
  }
  add("5-2-u4-practice-29-part2-consistent-similar",pentagonArea,[7.5,5,5],[9,7.5,10]);
})(typeof window !== "undefined" ? window : globalThis);
