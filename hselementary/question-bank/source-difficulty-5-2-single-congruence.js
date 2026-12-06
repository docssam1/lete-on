// 5-2 심화 합동과 대칭. 원문이 하나인 유형의 쉬움·어려움 문항.
(function (root) {
  "use strict";

  const pools = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  const letters = ["ㄱ", "ㄴ", "ㄷ", "ㄹ", "ㅁ", "ㅂ", "ㅅ", "ㅇ"];
  const numbers = ["①", "②", "③", "④", "⑤", "⑥"];
  const pt = pair => pair.map(n => Number(n.toFixed(3))).join(",");
  const width = (a, b) => Math.hypot(a[0]-b[0], a[1]-b[1]);
  const mix = (a, b, t) => a.map((n,i) => n + (b[i] - n) * t);
  const ray = (p, distance, angle) => [p[0]+distance*Math.cos(angle*Math.PI/180), p[1]+distance*Math.sin(angle*Math.PI/180)];
  const path = (d, dash = false) => `<path d="${d}" fill="none" stroke="#242424" stroke-width="${dash ? 0.9 : 1.3}"${dash ? ' stroke-dasharray="3 2"' : ""}/>`;
  const line = (a, b) => path(`M${pt(a)} L${pt(b)}`);
  const fill = points => `<polygon points="${points.map(pt).join(" ")}" fill="#d4d4d4"/>`;
  const text = ([x,y], name, anchor = "middle") => `<text x="${x.toFixed(3)}" y="${y.toFixed(3)}" text-anchor="${anchor}">${name}</text>`;
  const circle = ([x,y]) => `<circle cx="${x.toFixed(3)}" cy="${y.toFixed(3)}" r="2"/>`;
  const edges = (points, pairs) => pairs.map(([a,b]) => line(points[a],points[b])).join("");
  const labels = (points, placements) => Object.keys(points).map((key) =>
    text([points[key][0] + placements[key][0], points[key][1] + placements[key][1]], key)).join("");
  const chain = points => points.map((p,i) => line(p, points[(i+1)%points.length])).join("");
  const svg = (name, alt, w, h, body, display = 220) =>
    `<svg xmlns="http://www.w3.org/2000/svg" data-figure="${name}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${alt}" style="display:block;margin:2px auto;max-width:min(100%,${display}px);height:auto"><g fill="#242424" font-size="13" font-family="inherit">${body}</g></svg>`;
  const rightMark = ([x,y], sx, sy) => path(`M${pt([x+9*sx,y])} L${pt([x+9*sx,y+9*sy])} L${pt([x,y+9*sy])}`);
  const list = (options, symbols = letters, columns = 1) =>
    `<div style="display:grid;grid-template-columns:${columns===1 ? "1fr" : "repeat(auto-fit,minmax(min(9em,100%),1fr))"};gap:2px 12px;line-height:1.35;font-size:.9em">${options.map((option, i) => `<div>${symbols[i]}. ${option}</div>`).join("")}</div>`;
  const item = (prompt, figure, answer, solution, proof = "") => ({
    prompt: `<div data-four-up-balanced><p>${prompt}</p>${figure}</div>`,
    answer,
    solution: `<ol>${solution.map(step => `<li>${step}</li>`).join("")}</ol>`,
    ...(proof ? {answerVisual: proof, answerVisualStatus: "verified-reconstruction"} : {})
  });
  const add = (id, easy, hard) => {
    pools[`5-2-u3-${id}`] = {easy: [easy], hard: [hard]};
  };

  function exploration(hard) {
    const options = hard ? [
      "각이 42°, 63°, 75°인 삼각형",
      "변 ㄱㄴ이 8 cm, 각 ㄴㄱㄷ이 30°, 변 ㄴㄷ이 6 cm인 삼각형",
      "한 변이 7 cm이고 그 양 끝 각이 40°, 65°인 삼각형",
      "세 변이 4 cm, 9 cm, 5 cm인 삼각형",
      "두 변이 6 cm, 8 cm이고 그 사이의 각이 115°인 삼각형",
      "길이가 5 cm인 변 하나와 40°, 60°인 각 두 개를 주되 변과 각의 위치는 정해 주지 않은 삼각형"
    ] : [
      "세 변이 3 cm, 5 cm, 7 cm인 삼각형",
      "세 각이 45°, 45°, 90°인 삼각형",
      "두 변이 4 cm, 6 cm이고 그 사이의 각이 70°인 삼각형",
      "세 변이 3 cm, 4 cm, 9 cm인 삼각형"
    ];
    const answer = hard ? "③, ⑤" : "①, ③";
    return item(
      "주어진 조건으로 크기와 모양이 정해지는 삼각형을 그리려고 합니다. 돌리거나 뒤집어서 포갤 수 있는 것은 같은 삼각형으로 보고, 한 가지로 정해지는 경우를 모두 고르세요.",
      list(options,numbers,2), answer,
      hard ? [
        "①에서는 세 각만 같으므로 크기를 바꿀 수 있습니다. ②의 30°는 주어진 두 변 사이의 각이 아닙니다. ㄱ에서 30°로 그은 반직선과 ㄴ을 중심으로 반지름이 6 cm인 원이 두 곳에서 만나 두 삼각형을 만들 수 있습니다.",
        "③은 한 변과 그 양 끝 각이 정해집니다. ④에서는 두 짧은 변의 길이 합이 가장 긴 변과 같아서 삼각형이 생기지 않습니다.",
        "⑤는 두 변과 그 사이의 각이 정해집니다. ⑥에서는 5 cm인 변을 어느 각의 맞은편에 놓는지에 따라 서로 다른 삼각형이 됩니다."
      ] : [
        "①은 가장 긴 변 7 cm보다 다른 두 변의 길이의 합 3+5=8 cm가 길고, 세 변의 길이가 모두 주어졌으므로 한 가지로 정해집니다.",
        "②는 같은 모양으로 크기를 바꿀 수 있습니다. ③은 두 변과 그 사이의 각이 주어져 한 가지로 정해집니다.",
        "④의 두 짧은 변을 이어도 3+4=7 cm이므로 9 cm인 변을 양 끝에서 만나도록 닫을 수 없습니다."
      ],
      svg("triangle-conditions-proof", `삼각형이 한 가지로 정해지는 조건은 ${answer}`, 245, 48,
        text([122.5,20],`한 가지로 정해지는 번호  ${answer}`) +
        text([122.5,38],hard ? "한 변과 양 끝 각 / 두 변과 끼인각" : "세 변 / 두 변과 끼인각")));
  }

  function construction({base, side, angle, order, panels}) {
    const place = [18,36], far = [106,36], top = ray(place, 88 * side / base, -angle);
    if (!panels) {
      const steps = [
        `길이가 ${base} cm인 선분 ㄴㄷ을 그립니다.`,
        `ㄴ을 꼭짓점으로 하고 ㄴㄷ을 한 변으로 하여 각도기로 ${angle}°인 각을 그립니다.`,
        `새로 그린 반직선 위에서 ㄴ과 ${side} cm 떨어진 점을 ㄱ으로 표시합니다.`,
        "점 ㄱ과 ㄷ을 이어 삼각형 ㄱㄴㄷ을 완성합니다."
      ];
      const answer = [1,2,3,4].map(i => letters[order.indexOf(i)]).join(", ");
      return item(`길이가 ${base} cm, ${side} cm인 두 변의 끼인각이 ${angle}°인 삼각형을 그리는 과정입니다. ㄴㄷ을 먼저 그릴 때, 순서에 맞게 기호를 쓰세요.`,
        list(order.map(stage=>steps[stage-1])), answer, steps.map((step,i)=>`${letters[order.indexOf(i+1)]}. ${step}`));
    }
    const tile = (stage,i,answered) => {
      const x = i % 2 * 124 + 3, y = Math.floor(i/2) * 84 + 5;
      const start = [place[0],62], end = [far[0],62];
      const vertex = [top[0],62+top[1]-place[1]];
      const direction = ray(start,Math.max(width(start,vertex)+6,42),-angle);
      const mark = `<rect x="94" y="7" width="17" height="17" fill="none" stroke="#454545"/>`;
      return `<g transform="translate(${x} ${y})"><rect width="119" height="80" fill="none" stroke="#a0a0a0"/>${mark}${answered ? text([102.5,20],String(stage)) : ""}${line(start,end)}${stage >= 2 ? line(start,stage === 4 ? vertex : direction) : ""}${stage >= 3 ? circle(vertex) : ""}${stage === 4 ? line(vertex,end) : ""}${text([62,76],`${base} cm`)}${stage >= 2 ? text([38,58],`${angle}°`) : ""}${stage >= 3 ? text([vertex[0]+9,Math.max(16,vertex[1]-5)],"ㄱ") : ""}</g>`;
    };
    const draw = answered => svg(answered ? "construction-proof" : "construction", answered ? "작도 그림 네 칸의 순서를 적은 풀이" : "삼각형을 그리는 과정 네 칸", 254,174,order.map((stage,i)=>tile(stage,i,answered)).join(""));
    const answer = ["왼쪽 위", "오른쪽 위", "왼쪽 아래", "오른쪽 아래"].map((position,i)=>`${position} ${order[i]}`).join(", ");
    return item(`자와 각도기를 사용하여 두 변이 ${base} cm와 ${side} cm이고 끼인각이 ${angle}°인 삼각형을 그립니다. ${base} cm인 변을 먼저 그릴 때, 각 그림의 □에 순서를 써 넣으세요.`,
      draw(false), answer, [
        `${base} cm인 선분을 그린 다음, 한 끝점에서 ${angle}°를 이루는 반직선을 긋습니다.`,
        `반직선 위에 끝점과 ${side} cm 떨어진 점 ㄱ을 찍고, 그 점과 처음 선분의 다른 끝점을 이으면 완성됩니다. 순서는 ${answer}입니다.`
      ],draw(true));
  }

  add("e1-exploration-original", exploration(false), exploration(true));
  add("e1-mission-1-original",
    construction({base:8,side:4,angle:55,order:[2,4,3,1],panels:true}),
    construction({base:9,side:4,angle:106,order:[3,1,4,2],panels:true}));
  add("practice-1-original",
    construction({base:5,side:8,angle:50,order:[4,2,1,3]}),
    construction({base:7,side:4,angle:125,order:[3,1,4,2]}));

  function sssConstruction({base,left,right,order,firstFromRight}) {
    const a=[29,110], b=[199,110];
    const x=(left*left-right*right+base*base)/(2*base);
    const scale=170/base;
    const c=[29+x*scale,110-Math.sqrt(left*left-x*x)*scale];
    const shown = (from,to) => text([ (from[0]+to[0])/2,(from[1]+to[1])/2 - 6], `${(width(from,to)/scale).toFixed(0)} cm`);
    const draw = svg("sss-triangle","세 변의 길이가 표시된 삼각형 ㄱㄴㄷ",232,135,
      chain([a,b,c])+shown(a,c)+shown(b,c)+text([114,130],`${base} cm`)+text([a[0]-8,121],"ㄴ")+text([b[0]+8,121],"ㄷ")+text([c[0],c[1]-7],"ㄱ"),164);
    const leftStep = `ㄴ을 중심으로 반지름이 ${left} cm인 원호를 긋습니다.`;
    const rightStep = `ㄷ을 중심으로 반지름이 ${right} cm인 원호를 긋습니다.`;
    const stages=[`선분 ㄴㄷ을 ${base} cm로 긋습니다.`,firstFromRight?rightStep:leftStep,firstFromRight?leftStep:rightStep,"두 원호가 만나는 점을 ㄱ으로 잡고 ㄴ, ㄷ과 이어 삼각형을 완성합니다."];
    const leftChoice = `ㄴ 중심, 반지름 ${left} cm인 원호`;
    const rightChoice = `ㄷ 중심, 반지름 ${right} cm인 원호`;
    const choices = [`ㄴㄷ을 ${base} cm로 긋기`,firstFromRight?rightChoice:leftChoice,firstFromRight?leftChoice:rightChoice,"교점 ㄱ을 ㄴ, ㄷ과 잇기"];
    const answer = [0,1,2,3].map(stage=>letters[order.indexOf(stage)]).join(", ");
    return item(`자와 컴퍼스로 삼각형을 그립니다. ㄴㄷ을 긋고 ${firstFromRight ? "ㄷ" : "ㄴ"}을 중심으로 원호를 먼저 그릴 때, 순서대로 기호를 쓰세요.`,
      draw+list(order.map(stage=>choices[stage]),letters,2), answer, stages.map((stage,i)=>`${letters[order.indexOf(i)]}. ${stage}`));
  }
  add("practice-6-original",
    sssConstruction({base:8,left:5,right:5,order:[3,2,0,1],firstFromRight:false}),
    sssConstruction({base:10,left:7,right:6,order:[1,3,2,0],firstFromRight:true}));

  function rightQuad({b,c,d}, names, kind, proof = false) {
    const scale = Math.min(111/(c+d),145/b);
    const points = [[48,147-(c+d)*scale],[48,147],[48+b*scale,147],[48+b*scale,147-c*scale]];
    const pts = Object.fromEntries(names.map((n,i)=>[n,points[i]]));
    const [g,n,q,r] = points;
    const offsets = [[-11,-5],[-9,8],[10,8],[11,-3]];
    const dimensions = (a,b,v,horizontal) => {
      const m=mix(a,b,.5);
      return text([m[0] + (horizontal ? 0 : a[0]===b[0]&&a[0]===48 ? -10 : 15),m[1] + (horizontal ? 18 : a[0]===b[0]&&a[0]!==48 ? 5 : -5)],
        `${v} cm`, horizontal ? "middle" : a[0]===b[0]&&a[0]===48 ? "end" : "start");
    };
    const upper=width([0,0],[b,d]);
    return svg(proof?"right-quadrilateral-proof":"right-quadrilateral","직각 하나와 주어진 변의 길이가 표시된 볼록 사각형",252,175,
      (proof ? fill([n,q,r])+line(n,r) : "") + chain(points) + rightMark(q,-1,-1) +
      dimensions(n,q,b,true) + dimensions(g,r,upper,false) +
      (kind==="mission" ? dimensions(g,n,c+d,false) : dimensions(q,r,c,false)) +
      labels(pts,Object.fromEntries(names.map((name,i)=>[name,offsets[i]]))),kind==="mission" ? 175 : 178);
  }

  function quadMission(args,hard) {
    const options = hard ? ["각 ㄹㄴㄷ의 크기","선분 ㄱㄴ의 길이","선분 ㄷㄹ의 길이","각 ㄴㄷㄹ의 크기","선분 ㄴㄷ의 길이"]
      : ["선분 ㄱㄹ의 길이","선분 ㄷㄹ의 길이","각 ㄴㄷㄹ의 크기","선분 ㄱㄴ의 길이"];
    const answer = hard ? "①, ③" : "②";
    return item(`볼록 사각형 ㄱㄴㄷㄹ에서 ㄱㄴ=${args.c+args.d} cm, ㄴㄷ=${args.b} cm, ㄱㄹ=${width([0,0],[args.b,args.d])} cm이고 각 ㄴㄷㄹ은 직각입니다. 보기 중 사각형을 하나로 정할 수 있는 추가 조건을 모두 고르세요.`,
      rightQuad(args,letters.slice(0,4),"mission")+list(options,numbers,2),answer,[
        "대각선 ㄴㄹ을 그어 두 삼각형으로 나눕니다. ㄷㄹ을 알면 두 변 ㄴㄷ과 ㄷㄹ 및 그 사이의 직각이 주어져 삼각형 ㄴㄷㄹ이 하나로 정해집니다.",
        ...(hard?["각 ㄹㄴㄷ을 알면 한 변 ㄴㄷ과 그 양 끝의 각 ㄹㄴㄷ, ㄴㄷㄹ이 정해져도 삼각형 ㄴㄷㄹ을 하나로 그릴 수 있습니다."]:[]),
        `그러면 대각선 ㄴㄹ도 정해져 삼각형 ㄱㄴㄹ은 세 변으로 하나가 됩니다. 이미 주어진 조건은 새로운 정보를 주지 않습니다. 답은 ${answer}입니다.`
      ]);
  }

  function firstTriangleQuad(args,hard,practice) {
    const names = practice ? ["ㄴ","ㄷ","ㄹ","ㄱ"] : letters.slice(0,4);
    const [g,n,d,r]=names;
    const length = width([0,0],[args.b,args.d]);
    const options=[`변 ${g}${n}`,`각 ${r}`,`대각선 ${g}${d}`,`대각선 ${n}${r}`,`변 ${d}${r}`];
    const order = hard ? [3,2,4,0,1] : [0,3,1,4,2];
    const marker = practice ? letters : numbers;
    const answer = practice ? order.flatMap((original,i)=>original<3?[marker[i]]:[]).join(", ") : options.slice(0,3).join(", ");
    const problem = `볼록 사각형에서 ${n}${d}=${args.b} cm, ${d}${r}=${args.c} cm, ${g}${r}=${length} cm, ∠${n}${d}${r}=90°입니다. 사각형을 하나로 정하는 추가 조건을 보기에서 모두 ${practice?"고르세요":"쓰세요"}.`;
    return item(problem, rightQuad(args,names,"first")+list(order.map(i=>options[i]),marker,2),answer,[
      `두 변과 그 사이의 직각으로 삼각형 ${n}${d}${r}이 먼저 정해집니다. 따라서 대각선 ${n}${r}은 새로운 조건이 아닙니다.`,
      `${options[0]}의 길이를 더 알면 삼각형 ${g}${n}${r}을 세 변으로 그립니다. ${options[1]}의 크기를 더 알면 그 각에서 ∠${n}${r}${d}를 빼서, 두 변 ${g}${r}, ${n}${r} 사이의 각을 얻습니다.`,
      `${options[2]}의 길이를 더 알면 세 변으로 삼각형 ${g}${d}${r}이 정해집니다. 직각에서 ∠${g}${d}${r}을 뺀 각과 두 변 ${g}${d}, ${n}${d}를 써서 삼각형 ${g}${n}${d}도 정해집니다. 답은 ${answer}입니다.`
    ],practice ? rightQuad(args,names,"first",true) : "");
  }

  add("e1-mission-6-original",quadMission({b:6,c:5,d:8},false),quadMission({b:12,c:7,d:5},true));
  add("e1-example-4-original",firstTriangleQuad({b:8,c:5,d:6},false,false),firstTriangleQuad({b:9,c:8,d:12},true,false));
  add("practice-16-clarified-similar",firstTriangleQuad({b:5,c:4,d:12},false,true),firstTriangleQuad({b:15,c:9,d:8},true,true));

  const criteria = [
    "대응하는 세 변",
    "대응하는 두 변과 끼인각",
    "대응하는 한 변과 양 끝 각"
  ];

  function equilateralPair({names, lengths, delta, target, select, descriptor}) {
    const [o,a,b,c,d] = names;
    const [first,second]=lengths;
    const center = delta===120 ? [126,119] : [127,137];
    const baseAngle = delta===120 ? -174 : -151;
    const scale = 94/Math.max(first,second);
    const orientation = [baseAngle,baseAngle+60,baseAngle+delta,baseAngle+delta+60];
    const points = Object.fromEntries([[o,center],...[a,b,c,d].map((n,i)=>[n,ray(center,scale*(i<2?first:second),orientation[i])])]);
    const pp = Object.fromEntries([[o,[0,16]],...[a,b,c,d].map((n,i)=> {
      const p = points[n], out = ray(p,13,orientation[i]);
      return [n,[out[0]-p[0],out[1]-p[1]+4]];
    })]);
    const firstName=`${a}${o}${b}`,secondName=`${c}${o}${d}`;
    const left=target===0?`${a}${o}${c}`:`${c}${o}${a}`;
    const right=target===0?`${b}${o}${d}`:`${d}${o}${b}`;
    const alt=`점 ${o}를 공유하는 두 정삼각형과 연결선 ${a}${c}, ${b}${d}`;
    const picture=svg("equilateral-pair",alt,258,163,
      chain([points[a],center,points[b]])+chain([points[c],center,points[d]])+edges(points,[[a,c],[b,d]])+labels(points,pp),select ? 178 : 220);
    const answer=select ? `삼각형 ${left}, 삼각형 ${right}; ②` : descriptor==="list" ? `삼각형 ${left}, 삼각형 ${right}` : `△${left}과 △${right}`;
    return item(`△${firstName}, △${secondName}은 한 변이 각각 ${first} cm, ${second} cm인 정삼각형입니다. ${delta===120 ? `${a}, ${o}, ${d}는 한 직선 위에 있습니다.` : ""} △${left}과 합동인 삼각형${select ? "과 이를 확인하는 조건을 쓰세요." : "을 찾으세요."}`,
      picture+(select?list(criteria,numbers,2):""),answer,[
        `정삼각형의 변이 각각 같으므로 ${a}${o}=${b}${o}=${first} cm, ${c}${o}=${d}${o}=${second} cm입니다.`,
        delta===120 ? `일직선을 이루는 두 반직선 사이의 각은 180°이므로 ∠${a}${o}${c}와 ∠${b}${o}${d}는 각각 180°−60°=120°입니다.`
          : delta<60 ? `∠${a}${o}${b}와 ∠${c}${o}${d}는 모두 60°입니다. 둘에서 겹치는 ∠${c}${o}${b}를 빼면 ∠${a}${o}${c}=∠${b}${o}${d}입니다.`
          : `∠${a}${o}${b}와 ∠${c}${o}${d}는 모두 60°입니다. 둘에 그 사이의 ∠${b}${o}${c}를 더하면 ∠${a}${o}${c}=∠${b}${o}${d}입니다.`,
        `따라서 두 변과 그 사이의 각이 각각 같아서 ${answer}${select ? "입니다" : "이 서로 합동입니다"}.`
      ]);
  }

  add("e2-example-3-original",
    equilateralPair({names:["ㄷ","ㄱ","ㄴ","ㄹ","ㅁ"], lengths:[5,8],delta:120,target:0}),
    equilateralPair({names:["ㄷ","ㄴ","ㄱ","ㅁ","ㄹ"], lengths:[7,4],delta:96,target:1}));
  add("e2-mission-5-original",
    equilateralPair({names:["ㄹ","ㄱ","ㅂ","ㄴ","ㄷ"], lengths:[8,5],delta:34,target:0}),
    equilateralPair({names:["ㄹ","ㄷ","ㄴ","ㅂ","ㄱ"], lengths:[6,9],delta:73,target:1}));
  add("practice-25-original",
    equilateralPair({names:["ㄷ","ㄴ","ㄱ","ㄹ","ㅁ"], lengths:[6,9],delta:120,target:1,descriptor:"list"}),
    equilateralPair({names:["ㄷ","ㄱ","ㄴ","ㅂ","ㄹ"], lengths:[7,11],delta:92,target:0,descriptor:"list"}));
  add("practice-30-original",
    equilateralPair({names:["ㄱ","ㄴ","ㄹ","ㅁ","ㄷ"], lengths:[9,5],delta:36,target:0,select:true}),
    equilateralPair({names:["ㄱ","ㄹ","ㄴ","ㄷ","ㅂ"], lengths:[6,10],delta:79,target:1,select:true}));

  const vector = (a,b) => [b[0]-a[0],b[1]-a[1]];
  const cross = (a,b) => a[0]*b[1]-a[1]*b[0];
  const dot = (a,b) => a[0]*b[0]+a[1]*b[1];
  const intersect = (a,b,c,d) => mix(a,b,cross(vector(a,c),vector(c,d))/cross(vector(a,b),vector(c,d)));

  function crossingRays(near,far,angle,hard) {
    const d=[128,24];
    const g=ray(d,140,90+angle/2),m=ray(d,140,90-angle/2);
    const n=mix(d,g,near/far),r=mix(d,m,near/far),b=intersect(n,m,r,g);
    const points={"ㄷ":d,"ㄱ":g,"ㅁ":m,"ㄴ":n,"ㄹ":r,"ㅂ":b};
    const picture=svg("congruence-crossed-rays","두 직선 ㄱㄴㄷ, ㄷㄹㅁ에서 연결선 ㄴㅁ과 ㄹㄱ의 교점은 ㅂ",252,184,
      edges(points,["ㄷㄱ","ㄷㅁ","ㄴㅁ","ㄹㄱ"])+labels(points,{"ㄷ":[0,-7],"ㄱ":[-10,10],"ㅁ":[10,10],"ㄴ":[-11,-2],"ㄹ":[11,-2],"ㅂ":[0,-6]}));
    const answer="삼각형 ㄷㄴㅁ, 삼각형 ㄷㄹㄱ; 삼각형 ㄱㄴㅂ, 삼각형 ㅁㄹㅂ";
    return item(`ㄷ, ㄴ, ㄱ은 차례로 한 직선 위에 있고 ㄷ, ㄹ, ㅁ도 차례로 한 직선 위에 있습니다. ㄷㄴ과 ㄷㄹ은 각각 ${near} cm입니다. ${hard ? "∠ㄷㄴㅁ과 ∠ㄷㄹㄱ의 크기는 같습니다." : `ㄷㄱ과 ㄷㅁ은 각각 ${far} cm입니다.`} 그려진 선으로 만들 수 있는 합동인 삼각형을 모두 짝지어 쓰세요.`,
      picture,answer,[
        hard ? "각 ㄴㄷㅁ과 각 ㄹㄷㄱ은 같은 각입니다. 따라서 삼각형 ㄷㄴㅁ과 삼각형 ㄷㄹㄱ은 한 변과 그 양 끝 각으로 합동입니다."
          : "각 ㄴㄷㅁ과 각 ㄹㄷㄱ은 같은 각입니다. 따라서 삼각형 ㄷㄴㅁ과 삼각형 ㄷㄹㄱ은 두 변과 끼인각으로 합동입니다.",
        "큰 삼각형에서 같은 길이 ㄷㄴ과 ㄷㄹ을 빼면 ㄴㄱ과 ㄹㅁ도 같습니다. 교점 ㅂ에서 두 각이 맞꼭지각이고, ㄴ과 ㄹ에서 큰 삼각형의 각에 이웃한 각도 같습니다. 이에 따라 삼각형 ㄱㄴㅂ과 삼각형 ㅁㄹㅂ도 합동입니다."
      ]);
  }
  add("practice-26-original",crossingRays(4,9,65,false),crossingRays(6,11,82,true));

  function reflected(p,a,b) {
    const v=vector(a,b);
    const foot=mix(a,b,dot(vector(a,p),v)/dot(v,v));
    return mix(p,foot,2);
  }

  function rectangles(longSide,shortSide,hard) {
    const g=[40,78], n=[40,78+shortSide], d=[40+longSide,78+shortSide], r=[40+longSide,78];
    const m=reflected(n,g,d), b=reflected(r,g,d);
    const s=intersect(g,r,m,d), o=intersect(n,d,g,b);
    const pts={"ㄱ":g,"ㄴ":n,"ㄷ":d,"ㄹ":r,"ㅁ":m,"ㅂ":b,"ㅅ":s,"ㅇ":o};
    const picture=svg("overlapping-rectangles","공통 대각선 ㄱㄷ이 있는 두 합동 직사각형",253,251,
      chain([g,n,d,r])+chain([g,m,d,b])+line(g,d)+labels(pts,{"ㄱ":[-11,2],"ㄴ":[-10,10],"ㄷ":[10,11],"ㄹ":[10,-6],"ㅁ":[0,-7],"ㅂ":[0,16],"ㅅ":[5,-6],"ㅇ":[-1,17]}),hard ? 195 : 220);
    const valid=["삼각형 ㄱㄴㅇ","삼각형 ㅇㅂㄷ","삼각형 ㄹㄷㅅ"];
    const options=hard ? [valid[1],"삼각형 ㄱㄷㅁ",valid[0],"삼각형 ㄱㄴㄷ",valid[2]] : ["삼각형 ㄱㄴㄷ",valid[0],valid[2]];
    const answer = hard ? "①, ③, ⑤" : "②, ③";
    return item(`두 직사각형은 공통 대각선 ㄱㄷ에 대해 서로 대칭입니다. △ㄱㅁㅅ과 합동인 삼각형을 모두 고르세요.`,
      picture+list(options,numbers,2),answer,[
        "대각선 ㄱㄷ을 접는 선으로 생각하면 ㄱ은 그대로 있고 ㅁ은 ㄴ, ㅅ은 ㅇ과 포개집니다. 따라서 삼각형 ㄱㄴㅇ은 합동입니다.",
        "ㄱㄷ의 가운데점을 중심으로 반 바퀴 돌리면 ㅅ은 ㅇ, ㄱ은 ㄷ, ㅁ은 ㅂ에 포개집니다. 접기와 이 회전을 모두 하면 삼각형 ㄹㄷㅅ에도 포개집니다.",
        `공통 대각선 ㄱㄷ을 변으로 하는 보기의 큰 삼각형은 기준 삼각형보다 넓습니다. 답은 ${answer}입니다.`
      ]);
  }
  add("practice-27-original",rectangles(158,68,false),rectangles(172,99,true));

  function medianPairs(hard) {
    const a=[127,25], b=[43,25+84*Math.sqrt(3)], c=[211,b[1]];
    const d=mix(a,b,.5), e=mix(b,c,.5), f=mix(c,a,.5);
    const s=intersect(c,d,a,e), o=intersect(d,e,b,f);
    const pts = hard ? {"ㄱ":a,"ㄴ":b,"ㄷ":c,"ㄹ":d,"ㅁ":e,"ㅂ":f,"ㅅ":s,"ㅇ":o} : {"ㄱ":a,"ㄴ":b,"ㄷ":c,"ㄹ":d,"ㅁ":e,"ㅅ":s};
    const picture=svg("equilateral-median-pairs","정삼각형에 각 변의 한가운데 점을 이용해 선분을 그은 그림",254,198,
      chain([a,b,c])+edges(pts,hard?["ㄷㄹ","ㄱㅁ","ㄴㅂ","ㄹㅁ"]:["ㄷㄹ","ㄱㅁ"])+
      labels(pts,{"ㄱ":[0,-8],"ㄴ":[-11,10],"ㄷ":[10,10],"ㄹ":[-10,-4],"ㅁ":[0,17],"ㅂ":[10,-4],"ㅅ":[13,1],"ㅇ":[-10,-3]}));
    return item(
      `정삼각형 ㄱㄴㄷ에서 각 변의 한가운데 점을 이용하여 ${hard?"ㄱㅁ, ㄴㅂ, ㄷㄹ과 ㄹㅁ":"ㄱㅁ과 ㄷㄹ"}을 그었습니다. 그림의 선으로 만들 수 있는 합동인 삼각형은 모두 몇 쌍인가요? 겹치는 삼각형도 서로 다른 삼각형이면 셉니다.`,
      picture,hard?"36쌍":"7쌍",hard ? [
        "합동인 작은 삼각형끼리 묶으면 ㄹㅅㅇ·ㅁㅅㅇ, ㄴㄹㅇ·ㄴㅁㅇ, ㄱㄹㅁ·ㄷㄹㅁ의 세 묶음에 각각 두 개씩 있습니다.",
        "또 모양과 크기가 같은 것끼리 모으면 ㅅ과 원래 변을 포함하는 삼각형 3개, ㅅ과 한 변의 절반을 포함하는 작은 직각삼각형 6개, 정삼각형을 중선으로 반으로 나눈 큰 직각삼각형 6개가 각각 한 묶음입니다.",
        "같은 묶음에서 두 개를 고르므로 1+1+1+(3×2÷2)+(6×5÷2)+(6×5÷2)=36쌍입니다. 한 개뿐인 크기와 모양은 쌍이 없습니다."
      ] : [
        "작은 직각삼각형 ㄱㄹㅅ과 ㄷㅁㅅ은 한 쌍입니다.",
        "정삼각형을 중선으로 반으로 나눈 큰 직각삼각형은 ㄱㄴㅁ, ㄱㄷㅁ, ㄱㄷㄹ, ㄴㄷㄹ로 모두 합동입니다. 넷에서 서로 다른 두 개씩 고르면 4×3÷2=6쌍입니다.",
        "나머지 삼각형은 각각 같은 크기와 모양의 짝이 없으므로 1+6=7쌍입니다."
      ]);
  }
  add("practice-28-original",medianPairs(false),medianPairs(true));

  function pentagonPairs(hard) {
    const ps=letters.slice(0,5).map((_,i)=>ray([123,102],76,-90+72*i));
    const diagonals=hard?[[0,2],[2,4],[1,4]]:[[0,2],[0,3]];
    const pts=Object.fromEntries(ps.map((p,i)=>[letters[i],p]));
    if(hard) pts["ㅂ"]=intersect(ps[0],ps[2],ps[1],ps[4]);
    const picture=svg("regular-pentagon-diagonals","정오각형과 지정한 대각선",250,198,
      chain(ps)+diagonals.map(([a,b])=>line(ps[a],ps[b])).join("")+
      labels(pts,{"ㄱ":[0,-7],"ㄴ":[12,2],"ㄷ":[9,13],"ㄹ":[-9,13],"ㅁ":[-12,2],"ㅂ":[10,-4]}));
    return item(`정오각형 ㄱㄴㄷㄹㅁ에 대각선 ${hard?"ㄱㄷ, ㄷㅁ, ㄴㅁ":"ㄱㄷ과 ㄱㄹ"}을 그었습니다. 그림의 선으로 만들 수 있는 합동인 볼록 다각형은 모두 몇 쌍인가요? 서로 겹치는 다각형도 모양이 각각 완성되면 셉니다.`,
      picture,hard?"11쌍":"2쌍",hard?[
        "삼각형은 합동인 것끼리 묶으면 ㄱㅁㅂ·ㄴㄷㅂ, ㄱㄷㅁ·ㄴㄷㅁ, ㄱㄴㄷ·ㄱㄴㅁ·ㄷㄹㅁ·ㄷㅁㅂ의 세 묶음이 짝을 이룹니다. 두 개짜리 묶음이 둘이고 네 개짜리 묶음이 하나이므로 1+1+4×3÷2=8쌍입니다.",
        "사각형 ㄱㄴㄷㅁ, ㄱㄷㄹㅁ, ㄴㄷㄹㅁ은 한 묶음이므로 3×2÷2=3쌍입니다. 합동인 오각형 쌍은 없습니다. 따라서 8+3=11쌍입니다."
      ] : [
        "정오각형은 꼭짓점 ㄱ과 가운데를 잇는 선을 기준으로 접었을 때 ㄴ과 ㅁ, ㄷ과 ㄹ이 포개집니다.",
        "삼각형 ㄱㄴㄷ과 ㄱㄹㅁ이 한 쌍, 사각형 ㄱㄴㄷㄹ과 ㄱㄷㄹㅁ이 한 쌍입니다. 나머지 삼각형과 바깥 오각형은 각각 합동인 짝이 없으므로 모두 2쌍입니다."
      ]);
  }
  add("practice-29-original",pentagonPairs(false),pentagonPairs(true));

  function equilateralCorners(side,short,hard) {
    const a=[128,24], b=[48,24+80*Math.sqrt(3)], c=[208,b[1]];
    const d=mix(a,b,short/side), e=mix(b,c,short/side), f=mix(c,a,short/side);
    const pts={"ㄱ":a,"ㄴ":b,"ㄷ":c,"ㄹ":d,"ㅁ":e,"ㅂ":f};
    const picture=svg("three-equilateral-corners","정삼각형의 각 변 위에 있는 ㄹ, ㅁ, ㅂ을 이은 그림",256,190,
      chain([a,b,c])+chain([d,e,f])+labels(pts,{"ㄱ":[0,-7],"ㄴ":[-11,11],"ㄷ":[11,10],"ㄹ":[-10,-3],"ㅁ":[0,17],"ㅂ":[10,-3]}),153);
    return item(`정삼각형 ㄱㄴㄷ에서 ㄱㄴ=${side} cm, ${hard ? `ㄱㄹ=${short} cm, ㄷㅁ=ㄱㅂ=${side-short} cm` : `ㄱㄹ=ㄴㅁ=ㄷㅂ=${short} cm`}입니다. 꼭짓점 쪽의 합동인 세 삼각형과 이를 확인하는 조건을 쓰세요.`,
      picture+list(criteria,numbers,2),"삼각형 ㄱㄹㅂ, 삼각형 ㄴㅁㄹ, 삼각형 ㄷㅂㅁ; ②",[
        hard?`정삼각형의 세 변은 각각 ${side} cm이므로 ㄴㅁ과 ㄷㅂ은 각각 ${side}−${side-short}=${short} cm입니다.`:`ㄱㄹ, ㄴㅁ, ㄷㅂ은 모두 ${short} cm입니다.`,
        `정삼각형의 변에서 이 길이를 빼면 ㄱㅂ, ㄴㄹ, ㄷㅁ은 각각 ${side-short} cm입니다. 정삼각형의 세 꼭짓점에서 두 변이 이루는 각은 각각 60°입니다.`,
        "따라서 두 변과 그 사이의 각이 각각 같아서 삼각형 ㄱㄹㅂ, 삼각형 ㄴㅁㄹ, 삼각형 ㄷㅂㅁ은 합동이며, 쓰인 조건은 ②입니다."
      ]);
  }
  add("practice-31-original",equilateralCorners(12,4,false),equilateralCorners(18,5,true));

  function parallelogram(side,slope,height,hard) {
    const g=[30,29], r=[30+side,29], n=[30+slope,29+height], d=[30+side+slope,n[1]], m=[r[0]-slope,n[1]];
    const b=intersect(g,m,n,r), o=[r[0],n[1]];
    const pts=hard ? {"ㄱ":g,"ㄴ":n,"ㄷ":d,"ㄹ":r,"ㅁ":m,"ㅂ":b,"ㅇ":o} : {"ㄱ":g,"ㄴ":n,"ㄷ":d,"ㄹ":r,"ㅁ":m,"ㅂ":b};
    const picture=svg("parallelogram-matching-triangle","평행사변형 ㄱㄴㄷㄹ 안에서 선분 ㄱㅁ과 ㄴㄹ을 이은 그림",271,177,
      chain([g,n,d,r])+edges(pts,["ㄱㅁ","ㄴㄹ","ㄹㅁ"])+(hard ? path(`M${pt(r)} L${pt(o)}`,true)+rightMark(o,1,-1) : "")+
      labels(pts,{"ㄱ":[-10,-4],"ㄴ":[-12,11],"ㄷ":[10,9],"ㄹ":[9,-6],"ㅁ":[-1,15],"ㅂ":[-10,-2],"ㅇ":[0,15]}),hard ? 172 : 188);
    return item(`평행사변형 ㄱㄴㄷㄹ에서 ${hard ? "ㄹㅇ은 ㄴㄷ에 수직이며 ㅇㅁ=ㅇㄷ입니다." : "ㄹㄷ=ㄹㅁ입니다."} △ㄴㄹㄱ 외에 △ㄹㄴㄷ과 합동인 삼각형과 성립하는 조건을 모두 쓰세요.`,
      picture+list(criteria,numbers,2),"삼각형 ㅁㄱㄹ; ①, ②, ③",[
        ...(hard?["직각삼각형 ㄹㅇㅁ과 ㄹㅇㄷ은 ㄹㅇ이 공통이고 ㅇㅁ, ㅇㄷ 및 그 사이의 직각이 같으므로 합동입니다. 따라서 ㄹㅁ=ㄹㄷ입니다."]:[]),
        "이등변삼각형 ㄹㅁㄷ의 두 밑각이 같습니다. 또 ㄱㄹ과 ㄴㄷ이 평행이므로 ∠ㄹㄷㄴ=∠ㅁㄹㄱ입니다.",
        "ㄹㄷ=ㅁㄹ, ㄴㄷ=ㄱㄹ이고 그 사이의 각이 같으므로 삼각형 ㄹㄴㄷ과 삼각형 ㅁㄱㄹ은 합동입니다. 대응하는 변과 각이 모두 같으므로 ①, ②, ③이 모두 성립합니다."
      ]);
  }
  add("practice-32-original",parallelogram(150,43,99,false),parallelogram(146,55,105,true));
})(typeof window !== "undefined" ? window : globalThis);
