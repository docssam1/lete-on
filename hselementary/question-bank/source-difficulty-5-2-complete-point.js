// 황소 초등 5-2 합동과 대칭: 고정 1문항의 독립된 난이도 연습.
(function (root) {
  "use strict";

  const pools = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  const key = point => point.map(n => +n.toFixed(7)).join(",");
  const names = ["ㄱ", "ㄴ", "ㄷ", "ㄹ", "ㅁ", "ㅂ", "ㅅ", "ㅇ", "ㅈ", "ㅊ"];
  const reflect = (p, c) => [2 * c[0] - p[0], 2 * c[1] - p[1]];
  const turned = (shape, c) => shape.map(p => reflect(p, c));
  const area = vertices => Math.abs(vertices.reduce((s, p, i) => {
    const q = vertices[(i + 1) % vertices.length];
    return s + p[0] * q[1] - p[1] * q[0];
  }, 0)) / 2;
  const step = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  const close = (a, b) => a.every((n, i) => Math.abs(n - b[i]) < 1e-8);

  function item(prompt, drawing, answer, steps, answerVisual) {
    return {
      prompt: `<div data-four-up-balanced><p>${prompt}</p>${drawing}</div>`,
      answer: String(answer),
      solution: `<ol>${steps.map(s => `<li>${s}</li>`).join("")}</ol>`,
      ...(answerVisual ? { answerVisual, answerVisualRequired: true, answerVisualStatus: "verified-reconstruction" } : {})
    };
  }

  function add(id, build, easy, hard) {
    pools[`5-2-u3-${id}`] = {easy: [build(...easy)], hard: [build(...hard)]};
  }

  function board(w, h, shapes, marks = [], opt = {}) {
    const size = opt.size || Math.min(23, 225 / w, 112 / h);
    const pad = opt.pad || 15;
    const width = Math.ceil(w * size + 2 * pad);
    const height = Math.ceil(h * size + 2 * pad);
    const at = ([x, y]) => [+(pad + x * size).toFixed(2), +(pad + y * size).toFixed(2)];
    const grid = opt.grid === false ? "" : `<g stroke="#bbb" stroke-width=".65">` +
      Array.from({length: w + 1}, (_, x) => `<path d="M${at([x, 0]).join(",")}v${size * h}"/>`).join("") +
      Array.from({length: h + 1}, (_, y) => `<path d="M${at([0, y]).join(",")}h${size * w}"/>`).join("") + "</g>";
    const art = shapes.map(({p, role, closed = true, fill = "none", stroke = "#202020", dash = "", weight = 1.65}) => {
      const tag = closed ? "polygon" : "polyline";
      return `<${tag} points="${p.map(point => at(point).join(",")).join(" ")}" data-role="${role || "shape"}" data-points="${p.map(key).join(";")}" fill="${fill}" stroke="${stroke}" stroke-width="${weight}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
    }).join("");
    const labels = marks.map(({p, text = "", side = "U", dot = true, role = ""}) => {
      const [x, y] = at(p);
      const d = {U: [0, -9, "middle"], D: [0, 11, "middle"], R: [5, 0, "start"], L: [-5, 0, "end"]}[side];
      return (dot ? `<circle cx="${x}" cy="${y}" r="2.4" fill="#222" data-mark="${role}" data-xy="${key(p)}"/>` : "") +
        (text ? `<text x="${x + d[0]}" y="${y + d[1]}" text-anchor="${d[2]}" dominant-baseline="middle" font-size="11" fill="#222" stroke="#fff" stroke-width="2" paint-order="stroke">${text}</text>` : "");
    }).join("");
    return `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${opt.label || "대칭과 도형을 나타낸 그림"}" data-board="${w},${h}" style="display:block;width:min(100%,${width}px);height:auto;margin:4px auto 0">${grid}${art}${labels}</svg>`;
  }

  const line = (p, role = "line", stroke = "#222", dash = "") => ({p, role, closed: false, stroke, dash});
  const body = (p, role = "shape", fill = "none") => ({p, role, fill});
  const center = (p, text = "ㅇ", side = "D") => ({p, text, side, role: "center"});
  const text = (p, value, side = "U") => ({p, text: value, side, dot: false});

  function pointDrawing(w, h, shape, o, half = false) {
    const reflected = turned(shape, o);
    const source = half ? line(shape, "source") : body(shape, "source");
    const added = half ? line(reflected, "turned", "#606060", "3 2") : {...body(reflected, "turned", "#efefef"), stroke: "#555", dash: "3 2"};
    const point = half ? "ㄱ" : "ㅇ";
    return item(half ? "점 ㄱ을 대칭의 중심으로 하여 점대칭도형의 나머지 부분을 그려 보세요." : "점 ㅇ을 대칭의 중심으로 하여 주어진 도형과 점대칭인 위치에 도형을 그려 보세요.",
      board(w,h,[source],[center(o,point)]), half ? "점대칭 완성 그림" : "점대칭 이동 그림", [
        `각 꼭짓점에서 점 ${point}을 지나도록 선을 잇고, 그 반대편에서 점 ${point}까지의 거리가 같은 점을 찍습니다.`,
        "찾은 대응점을 처음 도형과 같은 순서로 이으면 정답 그림이 됩니다."
      ], board(w,h,[source,added],[center(o,point)]));
  }

  add("t7", pointDrawing,
    [10,8,[[1,2],[3,2],[3,3],[2,3],[2,4],[1,4]],[5,4]],
    [12,9,[[1,1],[4,2],[3,3],[4,4],[2,5],[2,3],[1,2]],[6,4.5]]);
  add("practice-90-original", pointDrawing,
    [9,7,[[1,1],[3,1],[2,2],[3,3],[1,3]],[4.5,3.5]],
    [12,9,[[1,3],[3,1],[4,1],[4,2],[3,3],[4,4],[2,5],[2,3]],[6.5,4.5]]);
  add("practice-89-original", pointDrawing,
    [8,8,[[1,4],[2,2],[4,2],[5,1],[7,4]],[4,4],true],
    [10,8,[[1,4],[2,3],[4,3],[3,1],[6,2],[7,1],[9,4]],[5,4],true]);

  function stagedTurn(shape, first, second, w, h) {
    const a = turned(shape,first);
    const b = turned(a,second);
    const marks = [center(first,"ㅇ"),center(second,"ㅅ"), ...shape.map((p,i) => ({p,text:names[i],role:"vertex"}))];
    return item("점 ㅇ을 대칭의 중심으로 하여 삼각형 ㄱㄴㄷ의 점대칭 도형 가를 그리세요. 이어서 점 ㅅ을 대칭의 중심으로 하여 도형 가의 점대칭 도형 나를 그리세요.",
      board(w,h,[body(shape,"source")],marks),"도형 가와 나는 풀이 그림 참고", [
        "먼저 ㅇ을 가운데에 두고, 원래 삼각형의 각 꼭짓점에서 ㅇ까지의 거리만큼 반대쪽에 가의 꼭짓점을 찍습니다.",
        "가의 꼭짓점마다 이번에는 ㅅ을 사이에 두고 같은 거리에 나의 꼭짓점을 찍습니다.",
        `두 번 이동한 결과 원래 도형에서 가로로 ${2 * Math.abs(second[0]-first[0])}칸, 세로로 ${2 * Math.abs(second[1]-first[1])}칸 옮긴 것과 같습니다.`
      ],board(w,h,[body(shape,"source"),{...body(a,"first"),dash:"4 2"},{...body(b,"second","#ededed"),stroke:"#555"}],
          [...marks,text(a[0],"가","R"),text(b[0],"나","R")]));
  }

  add("e8-mission-1-original", stagedTurn,
    [[[1,1],[3,1],[2,3]],[4,3],[6,3],10,7],
    [[[1,3],[4,2],[3,4]],[5,3],[7,4],12,8]);

  function fourTwos(shape, centers, w, h) {
    const marks=centers.map((p,i)=>center(p,names[i],i < 2 ? "U" : "D"));
    const source=line(shape,"source");
    return item("가운데에 있는 2 모양을 점 ㄱ, ㄴ, ㄷ, ㄹ을 대칭의 중심으로 하여 각각 점대칭 이동한 그림을 그려 보세요.",
      board(w,h,[source],marks),"네 점에 대한 점대칭 이동 그림",
      ["2 모양의 구부러진 점마다 대칭의 중심을 지나 반대편으로 같은 가로·세로 칸 수만큼 옮깁니다.",
        "같은 중심으로부터 찾은 점들을 처음 순서대로 이으면, 각각 위아래와 왼쪽·오른쪽이 함께 바뀐 2 모양이 됩니다."],
      board(w,h,[source,...centers.map((p,i)=>line(turned(shape,p),`turned${i}`,"#555","3 2"))],marks));
  }

  add("practice-95-original", fourTwos,
    [[[5,4],[7,4],[7,5],[5,5],[5,6],[7,6]],[[4,3],[8,3],[4,7],[8,7]],12,10],
    [[[6,5],[8,5],[8,6],[6,6],[6,8],[8,8]],[[4,4],[10,4],[4,9],[10,9]],14,13]);

  const glyphs = [
    [[.2,.25],[.72,.25],[.72,.72]],
    [[.23,.25],[.23,.73],[.73,.73]],
    [[.73,.25],[.23,.25],[.23,.73],[.73,.73]],
    [[.24,.25],[.74,.25],[.74,.48],[.24,.48],[.24,.73],[.74,.73]],
    [[.24,.25],[.74,.25],[.74,.73],[.24,.73],[.24,.25]]
  ];

  function letterBoard(cells, o, w, h) {
    const shapes = cells.flatMap(([x,y,g]) => [body([[x,y],[x+1,y],[x+1,y+1],[x,y+1]],"source-square"),
      line(glyphs[g].map(([a,b]) => [x+a,y+b]),"source-glyph")]);
    const answer = shapes.map(s => ({...s,role:s.role.replace("source","turned"),p:turned(s.p,o),stroke:"#555"}));
    return item("점 ㅇ이 대칭의 중심이 되도록 정사각형의 나머지 부분을 그리고, 각 칸에 들어갈 글자 모양도 완성하세요.",
      board(w,h,shapes,[center(o)],{grid:false}),"점대칭 완성 그림",[
        "정사각형 꼭짓점마다 ㅇ을 기준으로 마주 보는 위치를 찾아 칸을 그립니다.",
        "칸의 위치를 옮긴 뒤 글자 모양도 반 바퀴 돌려 그려야 합니다. ㄱ처럼 꺾인 방향이 바뀌는 글자도 그대로 따라 돌립니다."
      ],board(w,h,[...shapes,...answer],[center(o)],{grid:false}));
  }

  add("practice-93-original", letterBoard,
    [[[1,1,0],[1,2,1],[2,2,2],[3,2,4]],[4,2.5],7,5],
    [[[1,1,1],[2,1,4],[2,2,3],[3,2,0],[3,3,2]],[4,2.5],7,5]);

  function hexagons(w,h,tiles,o) {
    const radius=.58;
    const art=[];
    const marks=[];
    for (const [x,y,spots] of tiles) {
      const vertices=Array.from({length:6},(_,i)=>[x+radius*Math.sin(i*Math.PI/3),y-radius*Math.cos(i*Math.PI/3)]);
      art.push(body(vertices,"source-hex"));
      spots.forEach(([a,b])=>marks.push({p:[x+a,y+b],role:"source-dot"}));
    }
    const answerArt=art.map(s=>({...s,role:"turned-hex",p:turned(s.p,o),stroke:"#666"}));
    const answerMarks=marks.map(m=>({...m,role:"turned-dot",p:reflect(m.p,o)}));
    const options={grid:false,size:26};
    return item("점 ㅇ이 대칭의 중심이 되도록 육각형과 육각형 안에 찍힌 점의 나머지 부분을 완성하세요.",
      board(w,h,art,[...marks,center(o)],options),"점대칭 완성 그림",[
        "육각형의 꼭짓점뿐 아니라 그 안에 있는 점도 옮깁니다.",
        "점 ㅇ을 지나 각 원래 점과 같은 거리의 반대쪽에 대응점을 찍고 육각형의 변을 이어 그립니다."
      ], board(w,h,[...art,...answerArt],[...marks,...answerMarks,center(o)],options));
  }

  add("practice-94-original", hexagons,
    [7,5,[[1,2,[[-.12,-.13]]],[1+Math.sqrt(3)*.58,2,[]],[1+Math.sqrt(3)*.29,2.87,[[.12,.12]]]],
      [1+Math.sqrt(3)*.87,2]],
    [9,6,[[1,2.4,[]],[1+Math.sqrt(3)*.58,2.4,[[.13,-.14],[-.18,.13]]],[1+Math.sqrt(3)*1.16,2.4,[[.14,.15]]],
      [1+Math.sqrt(3)*.29,1.53,[]],[1+Math.sqrt(3)*.87,1.53,[[.16,.16]]]],
      [1+Math.sqrt(3)*1.45,2.4]]);

  function chosenPolygon(w,h,half,o,given,pointCount) {
    const all=[...half,...turned(half,o)];
    const prefix=half.slice(0,given);
    const markNames=pointCount?prefix.map((p,i)=>({p,text:names[i],role:"given-vertex"})):[];
    const options={label:"모눈 한 칸의 넓이가 1제곱센티미터인 모눈 그림"};
    const value=area(all);
    const problem=pointCount?
      `넓이가 1cm²인 모눈의 교점에 여섯 점을 잡아 굵은 선으로 이었습니다. 점 8개를 더 잡아 총 14점을 차례대로 연결하여 점 ㅇ에 대한 넓이 ${value}cm²의 점대칭도형을 그려 보세요.`:
      `모눈 한 칸의 넓이는 1cm²입니다. 표시된 굵은 선을 포함하고 점 ㅇ이 대칭의 중심인 넓이 ${value}cm²의 도형을 한 가지 그려 보세요.`;
    const answer=pointCount?`넓이 ${value}cm²인 점대칭도형의 예`:"가능한 그림 한 가지는 풀이 참고";
    return item(problem,board(w,h,[line(prefix,"source")],[...markNames,center(o)],options),answer,[
      "주어진 선을 점 ㅇ을 기준으로 반 바퀴 돌려 마주 보는 쪽에 같은 모양의 선을 그립니다.",
      "필요한 모눈 교점을 대칭으로 짝지어 고르고, 대응하는 변의 모양이 같도록 양쪽을 이으면 닫힌 도형을 만들 수 있습니다.",
      `정답 그림은 가로줄을 기준으로 나누어 온전한 모눈과 삼각형 부분을 합하면 ${value}cm²입니다.`
    ],board(w,h,[body(all,"answer","#eeeeee"),line(prefix,"source")],[...markNames,center(o)],options));
  }

  add("e7-mission-4", chosenPolygon,
    [8,8,[[2,3],[2,2],[6,2],[6,3]],[4,4],3,false],
    [9,9,[[2,4],[2,2],[5,2],[5,1],[6,2],[6,3],[7,4]],[4.5,4.5],5,false]);
  add("practice-97-original", chosenPolygon,
    [8,8,[[1,4],[2,2],[3,2],[3,1],[5,1],[5,2],[6,3]],[4,4],6,true],
    [10,9,[[1,4],[2,2],[4,2],[4,1],[6,1],[7,2],[7,3]],[5,4.5],6,true]);

  function completeArea(w,h,half,o,cellArea) {
    const bottom=turned(half,o);
    const outline=[...half,...bottom];
    const value=area(outline)*cellArea;
    const task=`모눈 한 칸의 넓이는 ${cellArea}cm²입니다. O를 대칭의 중심으로 굵은 선을 한 번 옮겨 그리고, 가운데 가로 격자선에서 가장 가까운 끝점끼리 이어 도형을 완성합니다. 완성한 도형의 넓이는 얼마입니까?`;
    const mid=half[0][1];
    return item(task,board(w,h,[line(half,"source")],[center(o,"O")]),`${value}cm²`,[
      "굵은 선의 모든 꼭짓점을 O에 대하여 반 바퀴 돌려 아래쪽에 같은 선을 그립니다.",
      "가운데 가로줄에 있는 왼쪽 두 끝점을 잇고 오른쪽 두 끝점도 이으면 도형이 닫힙니다.",
      `정답 그림을 가운데 가로줄 위아래로 나누어 모눈을 세면 ${area(outline)/2}칸씩입니다. 따라서 ${area(outline)/2} × 2 × ${cellArea} = ${value}cm²입니다.`
    ],board(w,h,[body(outline,"answer","#ededed"),line(half,"source"),line([[0,mid],[w,mid]],"middle","#aaa","4 3")],[center(o,"O")]));
  }

  add("practice-98-clarified-similar", completeArea,
    [6,6,[[1,3],[1,1],[4,1],[4,3]],[3,3],1],
    [8,8,[[2,4],[1,2],[3,2],[3,1],[6,1],[6,3],[7,4]],[4,4],3]);

  function pairInfo(shape,o,w,h,letters) {
    const counterpart=turned(shape,o);
    const [left,right,middle]=letters;
    const mark=[...shape.map((p,i)=>({p,text:left[i],side:i < 2 ? "U" : "D",role:"source-vertex"})),
      ...counterpart.map((p,i)=>({p,text:right[i],side:i < 2 ? "D" : "U",role:"turned-vertex"})),center(o,middle)];
    return item(`두 사각형을 보고 물음에 답하세요. (1) 대칭의 중심은 어느 점입니까? (2) 점 ${left[0]}, 점 ${left[3]}의 대응점을 차례로 쓰세요. (3) 선분 ${left[1]}${middle}과 길이가 같은 대응 선분을 쓰세요. (4) 각 ${left[0]}${left[1]}${left[2]}의 대응각을 쓰세요.`,
      board(w,h,[body(shape,"source","#ededed"),body(counterpart,"turned","#ededed"),
        ...shape.map((p,i)=>line([p,counterpart[i]],"connector","#888","3 2"))],mark,{grid:false}),
      `(1) ${middle} (2) ${right[0]}, ${right[3]} (3) 선분 ${right[1]}${middle} (4) 각 ${right[0]}${right[1]}${right[2]}`,[
        `각 대응점을 이은 선분은 모두 점 ${middle}을 가운데에서 지납니다. 이 점이 대칭의 중심입니다.`,
        `대응점은 ${left.map((a,i)=>`${a}↔${right[i]}`).join(", ")}입니다. 대칭의 중심 자체는 옮겨지지 않습니다.`,
        `선분과 각의 끝점도 순서대로 바꾸면 선분 ${right[1]}${middle}과 각 ${right[0]}${right[1]}${right[2]}이 됩니다.`
      ]);
  }

  add("practice-91-original", pairInfo,
    [[[1,1],[4,2],[4,4],[1,3]],[5,3.5],10,7,[["ㄱ","ㄴ","ㄷ","ㄹ"],["ㅁ","ㅂ","ㅅ","ㅈ"],"ㅇ"]],
    [[[1,2],[4,1],[5,3],[2,4]],[6,4],12,8,[["ㄴ","ㄱ","ㄹ","ㄷ"],["ㅂ","ㅈ","ㅁ","ㅅ"],"ㅇ"]]);

  function halfPerimeter(hard) {
    const half=hard?[[0,7],[3,3],[3,0],[8,0],[8,3],[11,7]]:[[0,4],[0,0],[3,0],[6,4]];
    const w=hard?11:6;
    const h=hard?7:4;
    const sizes=half.slice(1).map((p,i)=>step(p,half[i]));
    const displayed=half.slice(1).map((p,i)=>{
      const q=half[i];
      return text([(p[0]+q[0])/2,(p[1]+q[1])/2],hard&&i===2?"?":`${sizes[i]}cm`,p[0]===q[0]?"R":"U");
    });
    const ignored=hard?[text([5.5,7],"11cm","D"),text([1.5,7],"3cm"),text([9.5,7],"3cm")]:[];
    const marks=[center([w/2,h],"ㅇ","U"),...displayed,...ignored];
    const diagram=[line(half,"source"),line([[0,h],[w,h]],"guide","#888","4 3")];
    const doubled=2*sizes.reduce((s,n)=>s+n,0);
    return item(`그림은 점 ㅇ을 대칭의 중심으로 하는 도형의 절반입니다. 굵은 선은 둘레의 일부이고, 점선은 참고선입니다. ${hard?"두 비스듬한 변의 가로 길이는 각각 3cm입니다. ":""}점대칭도형 전체의 둘레는 얼마입니까?`,
      board(w,h,diagram,marks,{grid:false,pad:18}),`${doubled}cm`,[
        ...(hard?["가로로 전체 11cm 중 양쪽 비스듬한 변의 가로 길이가 3cm씩이므로 가운데 가로변은 11 − 3 − 3 = 5(cm)입니다."]:[]),
        `굵은 선의 길이를 더하면 ${sizes.join(" + ")} = ${doubled/2}(cm)입니다.`,
        `나머지 절반도 길이가 같은 굵은 선으로 되므로 전체 둘레는 ${doubled/2} × 2 = ${doubled}(cm)입니다.`
      ]);
  }

  add("practice-99-original", halfPerimeter,[false],[true]);

  function twoRectangles(first,second,w,h) {
    const outline=([a,b,c,d])=>[[a,b],[c,b],[c,d],[a,d]];
    const mid=([a,b,c,d])=>[(a+c)/2,(b+d)/2];
    const a=mid(first);
    const b=mid(second);
    const shapes=[body(outline(first),"rectangle"),body(outline(second),"rectangle")];
    const lineEnd=(t)=>[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])];
    return item("서로 크기가 다른 두 직사각형을 변끼리 붙였습니다. 이 도형 전체의 넓이를 반으로 나누는 직선을 하나 그려 보세요.",
      board(w,h,shapes,[],{grid:false}),"두 직사각형의 중심을 잇는 직선",[
        "각 직사각형에서 두 대각선을 그으면 그 교점이 직사각형의 대칭의 중심입니다.",
        "두 중심을 지나는 직선을 그으면 각 직사각형의 넓이를 각각 반으로 나눕니다. 이어 붙인 도형의 넓이도 반으로 나뉩니다."
      ],board(w,h,[...shapes,line([lineEnd(-.6),lineEnd(1.6)],"answer","#555","5 2")],
          [center(a,""),center(b,"")],{grid:false}));
  }

  add("practice-108-original",twoRectangles,[[1,1,5,4],[4,4,7,6],9,7],[[1,1,7,4],[4,4,8,8],10,9]);

  function cutPoint(base,o,chosen,w,h) {
    const second=turned(base,o);
    const shapes=[body(base,"triangle"),body(second,"turned-triangle")];
    const mark={p:chosen,text:"ㄱ",side:"L",role:"given-vertex"};
    const far=reflect(chosen,o);
    const extend=[chosen[0]*1.15-o[0]*.15,chosen[1]*1.15-o[1]*.15];
    return item("합동인 두 직각이등변삼각형을 붙인 점대칭도형입니다. 점 ㄱ을 지나면서 이 도형의 넓이를 반으로 나누는 직선을 그어 보세요.",
      board(w,h,shapes,[mark],{grid:false}),"점 ㄱ과 대칭의 중심을 잇는 직선",[
        "두 삼각형에서 서로 대응하는 꼭짓점을 찾습니다. 두 점 사이의 가운데가 도형 전체의 대칭의 중심입니다.",
        "점 ㄱ과 대칭의 중심을 지나는 직선을 긋습니다. 이 직선의 양쪽 부분은 반 바퀴 돌려 겹치므로 넓이가 같습니다."
      ],board(w,h,[...shapes,line([extend,reflect(extend,o)],"answer","#555","4 2")],[mark,center(o),{p:far,role:"turned-vertex"}],{grid:false}));
  }

  add("practice-109-original",cutPoint,
    [[[1,6],[5,2],[5,6]],[5,4.5],[3,4],10,8],
    [[[1,7],[6,2],[6,7]],[6,5.5],[2,6],12,10]);
})(typeof window !== "undefined" ? window : globalThis);
