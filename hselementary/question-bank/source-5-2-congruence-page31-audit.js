"use strict";

const assert = require("node:assert/strict");

global.window = {};
require("./source-inventory-4-1.js");
require("./source-inventory-4-2-quadrilateral.js");
require("./source-inventory-grade6.js");
require("./curriculum.js");
require("./generators.js");
const source = require("./source-5-2-congruence-page31.js");

const distance = (first, second) => Math.hypot(first.x-second.x, first.y-second.y);
const angleAt = (first, vertex, second) => {
  const a = { x: first.x-vertex.x, y: first.y-vertex.y };
  const b = { x: second.x-vertex.x, y: second.y-vertex.y };
  const cosine = (a.x*b.x+a.y*b.y)/(Math.hypot(a.x,a.y)*Math.hypot(b.x,b.y));
  return Math.acos(Math.max(-1,Math.min(1,cosine))) * 180 / Math.PI;
};

const allTypes = window.HSE_CURRICULUM.semesters.flatMap(semester => semester.units.flatMap(unit => unit.subunits.flatMap(subunit => subunit.types)));
const sourceTypes = source.definitions.map(def => {
  const type = allTypes.find(item => item.id === def.sourceItemId);
  assert.ok(type, `missing curriculum type: ${def.sourceItemId}`);
  assert.equal(type.sourceItemId, def.sourceItemId);
  assert.equal(type.generatorKey, def.generatorKey);
  assert.equal(type.reviewLocked, !def.publicReady);
  return type;
});

let combinations = 0;
const areaPoolSignatures = new Set();
const midpointPoolSignatures = new Set();
const trisectionPoolSignatures = new Set();
for (const def of source.definitions) {
  const variantCount = def.sourceItemId.endsWith("-original") ? 1 : /(?:mission-6|example-2)$/.test(def.sourceItemId) ? 4 : 3;
  for (let variant = 0; variant < variantCount; variant += 1) {
    for (const difficultyOffset of [-1, 0, 1]) {
      const item = source.getQuestion(def.sourceItemId, variant, difficultyOffset);
      assert.ok(item, `no question ${def.sourceItemId} / ${variant} / ${difficultyOffset}`);
      assert.equal(item.sourceItemId, def.sourceItemId);
      assert.equal(item.verifiedVariantCount, variantCount);
      assert.equal(item.verifiedPoolIndex, variant);
      assert.equal(item.difficultyOffset, def.sourceItemId.endsWith("-original") ? 0 : difficultyOffset);
      assert.equal(item.answerVisualStatus, "verified-reconstruction");
      assert.match(item.answerVisual, /<svg[\s\S]*<\/svg>/);
      assert.match(item.prompt, /<svg[\s\S]*<\/svg>/);
      assert.doesNotMatch(item.prompt, /data-source-answer|정답은|답은/);
      assert.match(item.solution, /data-source-answer/);

      if (def.sourceItemId.endsWith("mission-3-original")) {
        const svg = item.prompt.match(/<svg[\s\S]*?<\/svg>/)[0];
        const pt = name => { const [x,y] = svg.match(new RegExp(`data-${name}="([^"]+)"`))[1].split(",").map(Number); return {x,y}; };
        const g=pt("g"), n=pt("n"), d=pt("d"), r=pt("r"), m=pt("m");
        for (const [a,b,c] of [[g,n,d],[d,r,m]]) assert(Math.abs(distance(a,b)-distance(b,c))<.03 && Math.abs(distance(b,c)-distance(c,a))<.03);
        assert(Math.abs(angleAt(n,m,d)-140)<.02);
        assert(Math.abs(angleAt(g,r,m)-160)<.02);
        assert.equal(item.answer,"160°");
        assert.match(item.prompt,/㉮/);
        assert.equal(item.publisherKeyVerified,false);
      } else if (def.sourceItemId.endsWith("mission-4-original")) {
        const svg=item.prompt.match(/<svg[\s\S]*?<\/svg>/)[0];
        const pt = name => { const [x,y] = svg.match(new RegExp(`data-${name}="([^"]+)"`))[1].split(",").map(Number); return {x,y}; };
        const g=pt("g"),n=pt("n"),d=pt("d"),r=pt("r"), inner=["m","b","s","o"].map(pt);
        const area = polygon => Math.abs(polygon.reduce((sum,p,i)=>{const q=polygon[(i+1)%polygon.length];return sum+p.x*q.y-p.y*q.x},0))/2;
        const outer=area([g,n,d,r]), inside=area(inner);
        assert(Math.abs(inside/outer-5/9)<1e-9);
        assert(inner.every((p,i)=>Math.abs(distance(p,inner[(i+1)%4])-distance(inner[(i+1)%4],inner[(i+2)%4]))<1e-9));
        assert.deepEqual([item.answerModel.k,item.answerModel.outerArea,item.answerModel.answer],[5,225,125]);
        assert.equal(item.answer,"125cm²");
        assert.equal(item.publisherKeyVerified,false);
      } else if (def.sourceItemId.endsWith("mission-5-original")) {
        const svg=item.prompt.match(/<svg[\s\S]*?<\/svg>/)[0];
        const pt=name=>{const [x,y]=svg.match(new RegExp(`data-${name}="([^"]+)"`))[1].split(",").map(Number);return {x,y}};
        const g=pt("g"), n=pt("n"), d=pt("d"), r=pt("r"), m=pt("m");
        const area=(a,b,c)=>Math.abs((b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x))/2;
        const scale=distance(g,n)/16;
        assert(Math.abs(area(g,d,m)/(scale*scale)-160)<.03);
        assert(Math.abs(distance(g,n)-distance(d,r))<.03);
        assert(Math.abs(distance(n,d)-distance(r,m))<.03);
        assert.deepEqual([item.answerModel.height,item.answerModel.width,item.answerModel.answer],[16,8,160]);
        assert.equal(item.answer,"160cm²");
        assert.equal(item.publisherKeyVerified,false);
      } else if (def.sourceItemId.endsWith("mission-1-original")) {
        const g={x:0,y:1},n={x:1,y:1},d={x:1,y:0},r={x:0,y:0};
        const m={x:0,y:1-Math.tan(20*Math.PI/180)},b={x:1-Math.tan(25*Math.PI/180),y:0};
        assert(Math.abs(angleAt(n,m,b)-70)<1e-8);
        assert.deepEqual([item.answerModel.alpha,item.answerModel.beta,item.answerModel.answer],[20,25,70]);
        assert.equal(item.answer,"70°");
        assert.equal(item.publisherKeyVerified,false);
      } else if (def.sourceItemId.endsWith("mission-2-original")) {
        const onCircle=degree=>({x:Math.cos(degree*Math.PI/180),y:Math.sin(degree*Math.PI/180)});
        const d={x:0,y:0},r=onCircle(140),m=onCircle(80),b=onCircle(40);
        assert(Math.abs(angleAt(d,r,m)-60)<1e-8);
        assert(Math.abs(angleAt(r,m,b)-130)<1e-8);
        assert.deepEqual([item.answerModel.vertexAngle,item.answerModel.centralArc,item.answerModel.equalArc,item.answerModel.answer],[60,60,40,130]);
        assert.equal(item.answer,"130°");
        assert.doesNotMatch(item.prompt,/>x<|>㉠</);
        assert.match(item.answerVisual, /∠ㄹㅁㅂ/);
        assert.doesNotMatch(item.answerVisual, /㉠/);
        assert.doesNotMatch(item.solution, />㉠</);
        assert.equal(item.publisherKeyVerified,false);
      } else if (def.sourceItemId.endsWith("mission-6-original")) {
        assert.deepEqual([item.answerModel.top, item.answerModel.bottom, item.answerModel.height], [10, 8, 6]);
        assert.equal(item.answer, "27cm²");
        assert.match(item.solution, /넓이 합의 절반/);
      } else if (/example-2(?:-original)?$/.test(def.sourceItemId)) {
        const { alpha, beta, firstAtN, secondAtN, target, rotationDegrees } = item.answerModel;
        assert.equal(firstAtN, 60-alpha);
        assert.equal(secondAtN, alpha);
        assert.equal(target, 180-alpha-beta);
        assert.equal(rotationDegrees, 60);
        assert.equal(item.answer, `${target}°`);
        assert.match(item.solution, /세 각의 합은 180°/);
        assert.match(item.solution, /회전은 각의 크기를 보존/);
        assert.equal(item.reviewLocked, false);
        assert.equal(source.isPublicReady(def.sourceItemId), true);
        if (def.sourceItemId.endsWith("-original")) {
          assert.equal(alpha, 35);
          assert.equal(beta, 20);
          assert.equal(target, 125);
        } else {
          assert.equal(alpha, [28,34,40,24][variant]);
          assert.equal(beta, [22,24,26,30][variant] + [-2,0,2][difficultyOffset+1]);
        }
      } else if (def.sourceItemId.endsWith("mission-1")) {
        const { alpha, beta, answer } = item.answerModel;
        assert.equal(alpha + beta, 45);
        assert.ok(beta > alpha && alpha < 22.5, "The fixed pool keeps B between R and S");
        assert.equal(answer, 90 - alpha);
        assert.match(item.prompt, /∠ㄹㅁㅂ/);
        assert.notEqual(alpha, 20);
        assert.notEqual(beta, 25);
        assert.match(item.solution, /두 변 사이의 각|두 변과 그 사이의 각/);
        assert.doesNotMatch(item.solution, /tan\(|탄젠트/);
        const tangent = value => Math.tan(value * Math.PI / 180);
        const g = { x: 0, y: 1 }, n = { x: 1, y: 1 }, d = { x: 1, y: 0 }, r = { x: 0, y: 0 };
        const m = { x: 0, y: 1-tangent(alpha) };
        const b = { x: 1-tangent(beta), y: 0 };
        const s = { x: 1-tangent(alpha), y: 0 };
        const e = { x: 0, y: 1+tangent(beta) };
        assert.ok(r.x < b.x && b.x < s.x && s.x < d.x, "B lies between R and S for all public variants");
        assert.ok(Math.abs(distance(n,b)-distance(n,e)) < 1e-9, "The first SAS construction transfers NB=NE");
        assert.ok(Math.abs(angleAt(b,n,m)-45) < 1e-9);
        assert.ok(Math.abs(angleAt(m,n,e)-45) < 1e-9);
        assert.ok(Math.abs(angleAt(n,m,b)-answer) < 1e-8, "the source target uses the upper-right vertex");
        assert.ok(Math.abs(angleAt(r,m,b)-2*alpha) < 1e-8, "the neighboring angle is distinct");
      } else if (def.sourceItemId.endsWith("mission-2")) {
        const { vertexAngle, centralArc, equalArc, answer } = item.answerModel;
        assert.ok(Math.abs(centralArc - (180 - 2 * vertexAngle)) < 1e-9);
        assert.ok(Math.abs(3 * equalArc + centralArc - 180) < 1e-9);
        assert.ok(Math.abs(answer - (360 - centralArc - equalArc) / 2) < 1e-9);
        const onCircle = degrees => ({ x: Math.cos(degrees * Math.PI / 180), y: Math.sin(degrees * Math.PI / 180) });
        const d = { x: 0, y: 0 }, g = onCircle(180), r = onCircle(180-equalArc), m = onCircle(2*equalArc), b = onCircle(equalArc);
        assert.ok(Math.abs(distance(g,r)-distance(m,b)) < 1e-9, "the given chords have equal lengths");
        assert.ok(Math.abs(angleAt(d,r,m)-vertexAngle) < 1e-8, "the diagram's given angle");
        assert.ok(Math.abs(angleAt(r,m,d)-vertexAngle) < 1e-8, "the first isosceles base angle");
        assert.ok(Math.abs(angleAt(d,m,b)-(180-equalArc)/2) < 1e-8, "the second isosceles base angle");
        assert.ok(Math.abs(angleAt(r,m,b)-answer) < 1e-8, "the target angle agrees with the answer");
        assert.match(item.solution, /세 변의 길이가 각각 같아 합동/);
        assert.doesNotMatch(item.solution + item.answerVisual, /원주각/);
        assert.match(item.solution, /data-source52-figure="semicircle-angle"/);
        // 2026-11-30 원본 p.31 Mission 2 문제 그림에는 x 힌트가 없으므로(문제는 원본 양식), x 표시 위치는 풀이 그림에서 확인한다.
        const labels = [...item.solution.matchAll(/<text class="source52-angle-label" x="([\d.]+)" y="([\d.]+)">x<\/text>/g)].map(match => ({x:Number(match[1]), y:Number(match[2])}));
        assert.equal(labels.length, 2);
        const labelAngle = p => Math.atan2(260-p.y,p.x-250)*180/Math.PI;
        assert.ok(labelAngle(labels[0]) > equalArc && labelAngle(labels[0]) < 2*equalArc, "first x label is in the correct sector");
        assert.ok(labelAngle(labels[1]) > 0 && labelAngle(labels[1]) < equalArc, "second x label is in the correct sector");
        assert.notEqual(vertexAngle, 60);
        assert.notEqual(answer, 130);
      } else if (def.sourceItemId.endsWith("mission-3")) {
        const { targetAngle, rotationDegrees } = item.answerModel;
        assert.equal(rotationDegrees, 60);
        assert.notEqual(targetAngle, 140);
        const d = { x: 0, y: 0 };
        const dm = 1;
        const delta = 10;
        const dn = dm * Math.sin(targetAngle * Math.PI / 180) / Math.sin((targetAngle + delta) * Math.PI / 180);
        const n = { x: dn, y: 0 };
        const m = { x: dm * Math.cos(delta * Math.PI / 180), y: dm * Math.sin(delta * Math.PI / 180) };
        const u = { x: n.x - m.x, y: n.y - m.y };
        const v = { x: d.x - m.x, y: d.y - m.y };
        const angle = Math.acos((u.x*v.x+u.y*v.y)/(Math.hypot(u.x,u.y)*Math.hypot(v.x,v.y))) * 180 / Math.PI;
        assert.ok(Math.abs(angle - targetAngle) < 1e-8);
        const g = { x: dn * Math.cos(-Math.PI / 3), y: -dn * Math.sin(-Math.PI / 3) };
        const r = { x: dm * Math.cos((delta - 60) * Math.PI / 180), y: -dm * Math.sin((delta - 60) * Math.PI / 180) };
        const shown = angleAt(g, r, { x: m.x, y: -m.y });
        assert.ok(Math.abs(shown - (300 - targetAngle)) < 1e-8, "shown target angle matches the answer");
        const svg = item.prompt.match(/<svg[\s\S]*?<\/svg>/)[0];
        const [vx,vy,vw,vh] = svg.match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number);
        const scale = 146, origin = {x:80,y:175};
        for (const p of [d,n,g,r,{x:m.x,y:-m.y}]) {
          // 2026-11-30 원본 p.31 Mission 3과 같은 방향이 되도록 그림을 ㄷ 중심으로 180° 돌려 그리므로 좌표도 돌려서 확인한다.
          const x=origin.x-p.x*scale, y=origin.y-p.y*scale;
          assert(x >= vx+20 && x <= vx+vw-20 && y >= vy+20 && y <= vy+vh-20, "diagram vertices have room for labels");
        }
        assert(vw < 360 && vh < 390, "diagram viewBox should not contain excessive empty space");

        assert.equal(item.answer, `${300 - targetAngle}°`);
        assert.match(item.prompt, /∠ㄱㄹㅁ/);
      } else if (def.sourceItemId.endsWith("mission-4")) {
        const { k, side, outerArea, trisectedLength, cornerArea, answer } = item.answerModel;
        const svg = item.prompt.match(/<svg[\s\S]*?<\/svg>/)?.[0];
        assert.ok(svg, "Mission 4 must render the source's trisection-square diagram");
        const readAttr = name => Number(svg.match(new RegExp(`data-${name}="([^"]+)"`))?.[1]);
        const readPoint = name => {
          const [x,y] = svg.match(new RegExp(`data-${name}="([^"]+)"`))?.[1]?.split(",").map(Number) ?? [];
          return { x, y };
        };
        const g = readPoint("g"), n = readPoint("n"), d = readPoint("d"), r = readPoint("r");
        const m = readPoint("m"), b = readPoint("b"), s = readPoint("s"), o = readPoint("o");
        const dot = (a,b,c) => (a.x-b.x)*(c.x-b.x)+(a.y-b.y)*(c.y-b.y);
        const distance = (a,b) => Math.hypot(a.x-b.x,a.y-b.y);
        const polygon = [m,b,s,o];
        const visualArea = Math.abs(polygon.reduce((sum,point,index) => {
          const next = polygon[(index+1)%polygon.length];
          return sum + point.x*next.y-point.y*next.x;
        },0))/2;
        const scale = (r.x-g.x)/side;
        assert.equal(readAttr("k"), k);
        assert.equal(readAttr("side-length"), side);
        assert.equal(readAttr("outer-area"), outerArea);
        assert.equal(side, 3*k);
        assert.equal(outerArea, side*side);
        assert.equal(trisectedLength, k);
        assert.deepEqual(m, { x:g.x+2*(r.x-g.x)/3, y:g.y }, "M is two thirds along the top side");
        assert.deepEqual(b, { x:n.x, y:g.y+(n.y-g.y)/3 }, "B is one third down the left side");
        assert.deepEqual(s, { x:n.x+(d.x-n.x)/3, y:n.y }, "S is one third along the bottom side");
        assert.deepEqual(o, { x:r.x, y:r.y+2*(d.y-r.y)/3 }, "O is two thirds down the right side");
        const sides = [distance(m,b), distance(b,s), distance(s,o), distance(o,m)];
        assert.ok(sides.every(value => Math.abs(value-sides[0]) < 1e-8), "inner quadrilateral is a square");
        assert.ok(Math.abs(dot(m,b,s)) < 1e-8 && Math.abs(dot(b,s,o)) < 1e-8, "adjacent inner sides are perpendicular");
        // 2026-11-30 원본 p.31 Mission 4처럼 귀퉁이 삼각형을 회색으로 칠하는 style 속성이 붙어도 꼭짓점 확인은 같다.
        const corners = [...svg.matchAll(/<polygon class="source52-corner-triangle" points="([^"]+)"[^>]*\/>/g)].map(match => match[1].split(" ").map(pair => { const [x,y] = pair.split(",").map(Number); return {x,y}; }));
        assert.deepEqual(corners, [[g,m,b],[r,m,o],[d,o,s],[n,s,b]], "corner triangles use adjacent trisection points");
        for (const [a,b,c] of corners) {
          const area = Math.abs((b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x))/2/(scale*scale);
          assert.ok(Math.abs(area-cornerArea) < 1e-8, "rendered corner area matches its calculation");
        }
        assert.match(svg, /<text x="356" y="38">ㄹ<\/text>/);
        assert.match(svg, /<text x="48" y="342">ㄴ<\/text>/);
        assert.equal(cornerArea, k*2*k/2);
        assert.equal(answer, outerArea-4*cornerArea);
        assert.ok(Math.abs(visualArea/(scale*scale)-answer) < 1e-8, "rendered inner square area matches the answer");
        assert.equal(item.answer, `${answer}cm²`);
        assert.match(item.prompt, new RegExp(`넓이가 ${outerArea}cm²인 정사각형`));
        assert.match(item.prompt, /삼등분점을 이어 작은 정사각형 ㅁㅂㅅㅇ/);
        assert.match(item.solution, /직각삼각형/);
        assert.match(item.solution, new RegExp(`${k}×${2*k}÷2=${cornerArea}cm²`));
        assert.match(item.solution, new RegExp(`${outerArea}−${4*cornerArea}=${answer}cm²`));
        assert.equal(item.reviewLocked, false);
        assert.equal(source.isPublicReady(def.sourceItemId), true);
        const type = sourceTypes.find(candidate => candidate.sourceItemId === def.sourceItemId);
        assert.match(type.sourceEvidence, /1BXdJeD7DOnqb78y_E1FNuIqwoOXZ9q-s/);
        assert.match(type.sourceEvidence, /d870f8ab03e392a5ec8be1626ad380685d50bab5f8e410ec2ccfb7e578266463/);
        assert.match(type.sourceEvidence, /clean-alternate-sha256:6c3fde0d51b7e277eee7427de4db1742a42f11ef5113b25a1050aad2fcbe0ce88/);
        assert.match(type.sourceEvidence, /PDF p\.26; printed p\.31/);
        assert.notEqual(outerArea, 225, "synthetic values must differ from the original source");
        trisectionPoolSignatures.add(`${k}:${outerArea}:${answer}`);
      } else if (def.sourceItemId.endsWith("mission-5")) {
        const { height, width, totalWidth, topGap, rectangleArea, leftCorner, rightCorner, topCorner, answer } = item.answerModel;
        const svg = item.prompt.match(/<svg[\s\S]*?<\/svg>/)?.[0];
        assert.ok(svg, "Mission 5 must render a source diagram");
        const readAttr = name => Number(svg.match(new RegExp(`data-${name}="([^"]+)"`))?.[1]);
        const readPoint = name => {
          const [x,y] = svg.match(new RegExp(`data-${name}="([^"]+)"`))?.[1]?.split(",").map(Number) ?? [];
          return { x, y };
        };
        const g = readPoint("g"), d = readPoint("d"), m = readPoint("m"), n = readPoint("n"), r = readPoint("r");
        const dot = (a,b,c) => (a.x-b.x)*(c.x-b.x)+(a.y-b.y)*(c.y-b.y);
        const shoelaceArea = Math.abs((d.x-g.x)*(m.y-g.y)-(d.y-g.y)*(m.x-g.x))/2;
        assert.equal(readAttr("height"), height);
        assert.equal(readAttr("width"), width);
        assert.ok(height > width, "the generated source figure keeps the top corner inside the bounding rectangle");
        assert.equal(totalWidth, height + width);
        assert.equal(topGap, height - width);
        assert.ok(Math.abs(dot(g,n,d))/(distance(g,n)*distance(d,n)) < 1e-4, "left source triangle has its right angle at N");
        assert.ok(Math.abs(dot(d,r,m))/(distance(d,r)*distance(m,r)) < 1e-4, "right source triangle has its right angle at R");
        assert.ok(Math.abs(distance(n,g)-distance(r,d)) < 0.05, "congruent triangles have equal corresponding vertical legs");
        assert.ok(Math.abs(distance(n,d)-distance(r,m)) < 0.05, "congruent triangles have equal corresponding horizontal legs");
        assert.ok(Math.abs(distance(g,d)-distance(d,m)) < 0.05, "congruent triangles have equal hypotenuses");
        const renderedAreaInCm = shoelaceArea / ((228/totalWidth) ** 2);
        assert.ok(Math.abs(renderedAreaInCm-answer) < 0.01, "the rendered target triangle matches the answer");
        assert.equal(leftCorner, height*width/2);
        assert.equal(rightCorner, height*width/2);
        assert.equal(rectangleArea, height*totalWidth);
        assert.equal(topCorner, totalWidth*topGap/2);
        assert.equal(answer, (height*height+width*width)/2);
        assert.notDeepEqual([height,width], [16,8], "generated values do not reproduce the source numbers");
        assert.match(item.prompt, new RegExp(`ㄱㄴ=${height}cm`));
        assert.match(item.prompt, new RegExp(`ㄹㅁ=${width}cm`));
        assert.match(item.answerVisual, /삼각형 넓이/);
        assert.match(item.answerVisual, /<polygon points=/);
        assert.doesNotMatch(item.answerVisual, /㉠/);
        assert.ok(!(height === 16 && width === 8), "synthetic dimensions differ from the original");
        assert.match(item.solution, /합동 표기 순서대로/);
        assert.match(item.solution, /직사각형/);
        assert.match(item.solution, /data-source52-figure|area-proof/);
        assert.match(item.solution, new RegExp(`${answer}cm²`));
        assert.equal(item.reviewLocked, false);
        assert.equal(source.isPublicReady(def.sourceItemId), true, "only the verified candidate is public-ready");
        const type = sourceTypes.find(candidate => candidate.sourceItemId === def.sourceItemId);
        assert.match(type.sourceEvidence, /1BXdJeD7DOnqb78y_E1FNuIqwoOXZ9q-s/);
        assert.match(type.sourceEvidence, /d870f8ab03e392a5ec8be1626ad380685d50bab5f8e410ec2ccfb7e578266463/);
        assert.match(type.sourceEvidence, /PDF p\.27; printed p\.31/);
        areaPoolSignatures.add(`${height}:${width}`);
      } else {
        const { top, bottom, height, midpointWidth, answer } = item.answerModel;
        const svg = item.prompt.match(/<svg[\s\S]*?<\/svg>/)?.[0];
        assert.ok(svg, "Mission 6 must render the verified trapezoid source structure");
        const readAttr = name => Number(svg.match(new RegExp(`data-${name}="([^"]+)"`))?.[1]);
        const readPoint = name => {
          const [x,y] = svg.match(new RegExp(`data-${name}="([^"]+)"`))?.[1]?.split(",").map(Number) ?? [];
          return { x, y };
        };
        const g = readPoint("g"), n = readPoint("n"), d = readPoint("d"), r = readPoint("r"), m = readPoint("m"), p = readPoint("p");
        const dot = (a,b,c) => (a.x-b.x)*(c.x-b.x)+(a.y-b.y)*(c.y-b.y);
        const area = Math.abs((r.x-g.x)*(m.y-g.y)-(r.y-g.y)*(m.x-g.x))/2;
        assert.equal(readAttr("top"), top);
        assert.equal(readAttr("bottom"), bottom);
        assert.equal(readAttr("height"), height);
        assert.deepEqual(m, { x:(n.x+d.x)/2, y:(n.y+d.y)/2 }, "M is the midpoint of side ND");
        assert.equal(p.x, g.x);
        assert.equal(p.y, m.y);
        assert.ok(Math.abs(dot(n,g,r))/(distance(g,n)*distance(r,g)) < 1e-8, "base GN is perpendicular to GR");
        assert.ok(Math.abs(dot(d,r,g))/(distance(r,d)*distance(g,r)) < 1e-8, "base RD is perpendicular to GR");
        assert.equal(midpointWidth, (top+bottom)/2);
        assert.equal(answer, height*midpointWidth/2);
        assert.ok(!(top === 10 && bottom === 8 && height === 6), "synthetic dimensions differ from the original");
        const triArea = (a,b,c) => Math.abs((b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x))/2;
        assert.ok(Math.abs(2*triArea(g,n,m)-triArea(g,n,d)) < 0.02, "midpoint divides triangle GND into equal areas");
        assert.ok(Math.abs(triArea(g,n,d)-triArea(g,n,r)) < 0.02, "triangles on the same base and between parallel lines have equal areas");
        assert.ok(Math.abs(2*triArea(r,m,d)-triArea(r,n,d)) < 0.02, "midpoint halves triangle RND");
        assert.ok(Math.abs(triArea(g,r,m)-triArea(g,n,m)-triArea(r,m,d)) < 0.02, "target equals both remaining areas together");
        assert.ok(Math.abs(area / ((Math.min(14,240/top,180/height))**2) - answer) < 1e-8, "rendered target triangle matches the answer");
        assert.match(svg, new RegExp(`>${bottom}cm<\/text>`));
        assert.match(svg, new RegExp(`>${top}cm<\/text>`));
        assert.match(svg, new RegExp(`>${height}cm<\/text>`));
        assert.match(item.prompt, /삼각형 ㄱㄹㅁ의 넓이/);
        assert.match(item.prompt, /점 ㅁ은 변 ㄴㄷ의 한가운데 점/);
        assert.match(item.solution, /보조선 ㄹㄴ/);
        assert.match(item.solution, /data-construction="diagonal-rn"/);
        assert.doesNotMatch(item.prompt, /data-construction="diagonal-rn"/);
        assert.match(item.solution, /사다리꼴 넓이의 절반/);
        assert.match(item.answerVisual, /삼각형 넓이/);
        assert.match(item.answerVisual, /<polygon points=/);
        assert.doesNotMatch(item.answerVisual, /㉠/);
        assert.match(item.solution, new RegExp(`${answer}cm²`));
        assert.equal(item.reviewLocked, false);
        assert.equal(source.isPublicReady(def.sourceItemId), true);
        const type = sourceTypes.find(candidate => candidate.sourceItemId === def.sourceItemId);
        assert.match(type.sourceEvidence, /1BXdJeD7DOnqb78y_E1FNuIqwoOXZ9q-s/);
        assert.match(type.sourceEvidence, /d870f8ab03e392a5ec8be1626ad380685d50bab5f8e410ec2ccfb7e578266463/);
        assert.match(type.sourceEvidence, /PDF p\.27; printed p\.31/);
        midpointPoolSignatures.add(`${top}:${bottom}:${height}`);
      }
      combinations += 1;
    }
  }
}

assert.equal(source.getQuestion("unknown", 0, 0), null);
assert.equal(source.getQuestion(source.definitions[0].sourceItemId, 4, 0), null);
assert.equal(source.getQuestion("5-2-u3-e4-mission-6", 4, 0), null);
assert.equal(source.getQuestion(source.definitions[0].sourceItemId, 0, 2), null);
assert.equal(areaPoolSignatures.size, 9, "all three variants at all difficulty levels must be distinct");
assert.equal(midpointPoolSignatures.size, 12, "all Mission 6 pools and difficulty levels must be distinct");
assert.equal(trisectionPoolSignatures.size, 9, "all Mission 4 pools and difficulty levels must be distinct");
for (const type of sourceTypes) {
  if (type.reviewLocked) {
    assert.equal(window.HSE_GENERATORS.generatorKey(type), "", "review-locked Mission 5 must not register publicly");
    assert.equal(window.HSE_GENERATORS.generate(type, 1, 0, "audit", 0), null);
    continue;
  }
  assert.equal(window.HSE_GENERATORS.generatorKey(type), type.generatorKey);
  for (let variant = 0; variant < (type.sourceItemId.endsWith("-original") ? 1 : /(?:mission-6|example-2)$/.test(type.sourceItemId) ? 4 : 3); variant += 1) {
    for (const difficultyOffset of [-1, 0, 1]) {
      const generated = window.HSE_GENERATORS.generate(type, 1, difficultyOffset, "audit", variant);
      assert.ok(generated, `HSE_GENERATORS rejected ${type.id}`);
      assert.equal(generated.sourceItemId, type.sourceItemId);
    }
  }
}

console.log(`인쇄 30–31쪽 합동·대칭 감사 통과: 예제 1개 + Mission 6개 · ${combinations}개 조합 · 각 추론·SAS·삼등분 넓이·넓이 분할·사다리꼴 중선 검산 · 예제 공개 후보`);
