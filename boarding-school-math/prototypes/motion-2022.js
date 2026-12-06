// Keep each original figure in place and add only the marks explained in the current step.
(() => {
  'use strict';
  const {C, text, line, rect, dot, part, mix, group} = window.GFIELDProcessInk;
  const write = (x, y, expression, progress, color = C.teal) =>
    window.GFIELDHandwriting.write(x, y, expression, progress, {size:25, color});
  const words = (language, ko, en, zh) => [ko, en, zh][language];

  function pencil(a, b, progress, color = C.teal) {
    if (!progress) return '';
    return line(a[0], a[1], mix(a[0], b[0], progress), mix(a[1], b[1], progress), {color, width:3});
  }

  function outline(points, progress, color) {
    return points.map((point, i) =>
      pencil(point, points[(i+1)%points.length], part(progress, i/points.length, (i+1)/points.length), color)
    ).join('');
  }

  function logo(step, t, language) {
    const unit = 36, x = c => 38+c*unit, y = r => 36+r*unit;
    const polygon = [[1,2],[2,1],[3,2],[4,1],[5,2],[4,3],[5,4],[4,5],[3,4],[2,5],[1,4],[2,3]];
    const path = vertices => '<polygon points="'+vertices.map(([c,r])=>x(c)+','+y(r)).join(' ')+'" fill="currentColor" />';
    const four = [[2,2],[3,2],[2,3],[3,3]];
    const halves = [
      [[1,2],[2,1],[2,2]],[[2,1],[2,2],[3,2]],[[3,2],[4,1],[4,2]],[[4,1],[4,2],[5,2]],
      [[1,2],[2,2],[2,3]],[[4,2],[5,2],[4,3]],[[1,4],[2,3],[2,4]],[[4,3],[4,4],[5,4]],
      [[1,4],[2,4],[2,5]],[[2,4],[3,4],[2,5]],[[3,4],[4,4],[4,5]],[[4,4],[5,4],[4,5]]
    ];
    let picture = group(path(polygon),'style="color:#e1e7eb"');
    picture += Array.from({length:7}, (_, i) =>
      line(x(i), y(0), x(i), y(6), {width:1,color:C.line}) +
      line(x(0), y(i), x(6), y(i), {width:1,color:C.line})
    ).join('');
    picture += outline(polygon.map(([c,r])=>[x(c),y(r)]),1,C.ink);
    const squareAt = ([c,r], i) => {
      const progress = step===1 ? part(t, i*.13, i*.13+.35) : 1;
      const color = step===1 ? C.teal : C.blue;
      const corners = [[x(c),y(r)],[x(c+1),y(r)],[x(c+1),y(r+1)],[x(c),y(r+1)]];
      return group(rect(x(c)+1,y(r)+1,unit-2,unit-2,{fill:C.light}) +
        outline(corners,progress,color), 'opacity="'+progress+'"');
    };
    picture += group(four.map(squareAt).join(''),'data-mark="full-squares"');
    picture += text(373,77,words(language,'온전한 칸 4개','4 full squares','4个整格'),{color:C.blue});
    if (step===1) return picture + write(374,129,['4 × 1 = 4'],part(t,.55,.96));
    picture += group(halves.map((triangle,i) => {
      const progress = part(t, i*.036, i*.036+.12);
      return group(path(triangle),'style="color:#edc9a2" opacity="'+progress+'"') +
        outline(triangle.map(([c,r])=>[x(c),y(r)]),progress,C.gold);
    }).join(''),'data-mark="half-squares"');
    picture += text(373,135,words(language,'반 칸 12개','12 half squares','12个半格'),{color:C.gold});
    picture += write(374,179,['12 × ',['1','2'],' = 6'],part(t,.43,.79),C.gold);
    return picture + write(374,246,['4 + 6 = 10'],part(t,.76,1));
  }
  logo.prompt = [
    '한 칸의 한 변이 1인치인 격자에서 곱셈 기호 모양의 넓이를 구해 보자.',
    'Find the area of the multiplication sign. Each grid square has side length one inch.',
    '网格每格边长为1英寸，求乘号形图案的面积。'
  ];

  function reflection(step, t, language) {
    const cx = 240, cy = 148;
    const point = ([x,y]) => [cx+x,cy-y];
    const original = [[18,52],[18,79],[26,66],[34,79],[34,52]];
    const overQ = original.map(([x,y])=>[y,x]);
    const overP = overQ.map(([x,y])=>[x,-y]);
    const pen = (points,color) => {
      const coords = points.map(point);
      return coords.slice(1).map((b,i)=>pencil(coords[i],b,1,color)).join('');
    };
    let picture = line(85,cy,407,cy,{width:step===2?3:1.6,color:step===2?C.blue:C.ink});
    picture += line(cx,18,cx,280,{width:1.6});
    picture += line(cx-122,cy+122,cx+122,cy-122,{width:step===1?3:1.6,color:step===1?C.blue:C.ink});
    picture += text(97,cy-10,'p',{color:C.blue}) + text(cx-89,cy+96,'q',{color:C.blue});
    picture += group(pen(original,C.ink),'data-mark="letter-original"');
    const from = step===1 ? original : overQ, to = step===1 ? overQ : overP;
    if (step===2) picture += group(pen(overQ,C.blue),'data-mark="reflection-q" opacity=".48"');
    const ratio = part(t,.05,.86);
    const current = from.map(([x,y],i)=>[mix(x,to[i][0],ratio),mix(y,to[i][1],ratio)]);
    picture += group(pen(current,C.teal),'data-mark="'+(step===1?'reflection-q':'reflection-p')+'"');
    return picture + text(411,256,step===1
      ? words(language,'q에 대해 대칭','Reflect in q','沿 q 反射')
      : words(language,'p에 대해 대칭','Reflect in p','沿 p 反射'),{color:C.teal,size:16});
  }
  reflection.prompt = [
    'M을 먼저 직선 q, 그다음 직선 p에 대해 대칭이동하면 어떻게 될까?',
    'What happens when M is reflected in q first and then in p?',
    '字母M先沿直线q反射，再沿直线p反射，结果是什么？'
  ];

  function median(step, t, language) {
    const frequency = [2,2,4,5,2,3,1,1];
    let index = 0;
    const y = i => 168-i*21, x = i => 61+i*54;
    let picture = line(40,189,463,189,{width:1.6});
    for (let i=0;i<frequency.length;i++) {
      picture += text(x(i),215,65+5*i,{size:16});
      for(let j=0;j<frequency[i];j++) {
        const position = ++index;
        const promoted = step===3&&i===3&&j>0;
        const progress = promoted ? part(t,(j-1)*.13,(j-1)*.13+.28) : 0;
        const from = [x(i),y(j)];
        const target = [x(i+1),y(j+1)];
        const center = promoted ? [mix(from[0],target[0],progress),mix(from[1],target[1],progress)] : from;
        const color = promoted?C.teal:position>=14?C.blue:C.ink;
        picture += group(dot(center[0],center[1],6,{fill:color}),
          'data-position="'+position+'"'+(promoted?' data-mark="raised-score"':''));
        if (step===1&&(position===10||position===11)) {
          picture += dot(from[0],from[1],10,{fill:'none',stroke:C.gold});
        }
      }
    }
    const caption = step===1
      ? words(language,'10번째·11번째는 80점','10th and 11th are both 80','第10位和第11位都是80')
      : step===2
        ? words(language,'85점 이상이 적어도 11명 필요','Need 11 scores of 85 or more','至少需要11个分数达到85')
        : words(language,'80점 중 4명이 85점으로 이동','Four 80s move to 85','4个80分提升到85分');
    if(step>=2) picture += pencil([x(4)-17,44],[x(4)-17,183],step===2?t:1,C.gold);
    return picture + text(250,260,caption,{color:C.teal,size:18});
  }
  median.prompt = [
    '학생 20명의 점수에서 일부에 5점을 더해 중앙값이 85점이 됐다. 점수가 오른 학생은 최소 몇 명일까?',
    'Some of 20 scores are raised by five points. How few scores need to rise for the median to become 85?',
    '20位学生中有些人的成绩加了5分。要让中位数达到85，最少要给多少人加分？'
  ];

  window.GFIELDProcess2022 = Object.freeze({1:logo,4:reflection,19:median});
})();
