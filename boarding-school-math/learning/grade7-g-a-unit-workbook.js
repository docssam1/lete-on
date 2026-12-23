(function (root, factory) {
  let makeUnit;
  if (typeof module === "object" && module.exports) {
    makeUnit = require("./grade7-geometry-workbook-core.js").makeUnit;
  } else {
    makeUnit = root && root.GFIELDGrade7GeometryWorkbookCore && root.GFIELDGrade7GeometryWorkbookCore.makeUnit;
  }
  if (typeof makeUnit !== "function") throw new Error("G7_GA_GEOMETRY_WORKBOOK_CORE_MISSING");
  const value = factory(makeUnit);
  if (typeof module === "object" && module.exports) module.exports = value;
  if (root) root.GFIELDGrade7GAUnitWorkbook = value;
})(typeof window !== "undefined" ? window : globalThis, function (makeUnit) {
  "use strict";

  const tr = function (ko, en, zh) { return [ko, en, zh]; };
  const localized = {
    scaleBar: tr("지도에서 2 cm는 실제 거리 7 m를 나타냅니다.", "On the map, 2 cm represents an actual distance of 7 m.", "地图上2厘米表示实际距离7米。"),
    blueprint: tr("축척에 맞춰 그린 직사각형 평면도입니다. 변의 비율을 유지했습니다.", "A scale-drawn rectangular plan with its side ratio preserved.", "按比例绘制的长方形平面图，边长比例保持不变。"),
    blueprintRecheck: tr("축척에 맞춰 그린 직사각형 평면도입니다. 변의 비율을 유지했습니다.", "A scale-drawn rectangular plan with its side ratio preserved.", "按比例绘制的长方形平面图，边长比例保持不变。"),
    horizontalPrism: tr("밑면이 4 cm와 3 cm인 직육면체를 밑면과 평행한 평면으로 자릅니다.", "A right rectangular prism with a 4 cm by 3 cm base, cut by a plane parallel to its base.", "底面为4厘米乘3厘米的长方体，被一个平行于底面的平面切开。"),
    horizontalPyramid: tr("밑면이 정사각형이고 꼭짓점이 밑면의 중심 바로 위에 있는 사각뿔을 밑면과 평행하게 자릅니다.", "A right square pyramid cut by a plane parallel to its square base, between the apex and the base.", "正四棱锥被一个平行于正方形底面、位于顶点与底面之间的平面切开。"),
    verticalPrism: tr("밑면이 4 cm와 3 cm이고 높이가 6 cm인 직육면체를 서로 마주 보는 수직 모서리를 지나는 평면으로 자릅니다.", "A right rectangular prism with a 4 cm by 3 cm base and height 6 cm, cut by a plane through opposite vertical edges.", "底面为4厘米乘3厘米、高6厘米的长方体，被一个经过相对竖直棱的平面切开。"),
    verticalPyramid: tr("정사각뿔을 꼭짓점과 밑면의 서로 마주 보는 두 꼭짓점을 지나는 수직 평면으로 자릅니다.", "A right square pyramid cut by a vertical plane through the apex and two opposite vertices of its square base.", "正四棱锥被一个经过顶点和正方形底面一对相对顶点的竖直平面切开。")
  };

  function esc(value) {
    return String(value).replace(/[&<>\"]/g, function (character) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" })[character];
    });
  }

  function svg(body, viewBox, label) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + viewBox + '" role="img" aria-label="' + esc(label) + '" focusable="false">' + body + "</svg>";
  }

  function scaleBar(locale) {
    const labels = locale === "ko"
      ? { map: "지도", actual: "실제", cm: "cm", m: "m" }
      : locale === "zh-Hans"
        ? { map: "地图", actual: "实际", cm: "厘米", m: "米" }
        : { map: "Map", actual: "Actual", cm: "cm", m: "m" };
    let marks = "";
    for (let index = 0; index <= 3; index += 1) {
      const x = 48 + index * 72;
      marks += '<line x1="' + x + '" y1="67" x2="' + x + '" y2="78" stroke="#687871" stroke-width="1.2" />';
    }
    for (let index = 0; index < 3; index += 1) {
      const x = 48 + index * 72;
      marks += '<rect x="' + x + '" y="52" width="72" height="15" fill="' + (index % 2 ? "#e6ece8" : "#d6e2da") + '" stroke="#73837a" stroke-width="1" />';
    }
    const relationship = locale === "ko" ? "지도 2 cm ↔ 실제 7 m" : locale === "zh-Hans" ? "地图2厘米 ↔ 实际7米" : "Map 2 cm ↔ Actual 7 m";
    const body = '<text x="48" y="27" fill="#52645a" font-size="13">' + esc(labels.map) + '</text>' + marks +
      '<text x="150" y="105" text-anchor="middle" fill="#52645a" font-size="13">' + esc(relationship) + '</text>';
    return svg(body, "0 0 300 142", localized.scaleBar[locale === "zh-Hans" ? 2 : locale === "ko" ? 0 : 1]);
  }

  function blueprint(locale, recheck) {
    const isKorean = locale === "ko", isChinese = locale === "zh-Hans";
    const drawing = isKorean ? "평면도" : isChinese ? "平面图" : "Plan";
    const actual = isKorean ? "실제 크기" : isChinese ? "实际尺寸" : "Actual dimensions";
    const widthLabel = recheck ? "9 m" : "8 m";
    const heightLabel = recheck ? "6 m" : "6 m";
    const rectX = 59, rectY = 47, rectW = recheck ? 228 : 228, rectH = recheck ? 152 : 171;
    const body = '<text x="' + rectX + '" y="25" fill="#52645a" font-size="13">' + esc(drawing) + " · " + esc(actual) + '</text>' +
      '<rect x="' + rectX + '" y="' + rectY + '" width="' + rectW + '" height="' + rectH + '" fill="#e2ece5" stroke="#526b5a" stroke-width="1.5" />' +
      '<line x1="' + rectX + '" y1="' + (rectY + rectH + 12) + '" x2="' + (rectX + rectW) + '" y2="' + (rectY + rectH + 12) + '" stroke="#87958c" stroke-width="1" />' +
      '<line x1="' + (rectX - 12) + '" y1="' + rectY + '" x2="' + (rectX - 12) + '" y2="' + (rectY + rectH) + '" stroke="#87958c" stroke-width="1" />' +
      '<text x="' + (rectX + rectW / 2) + '" y="' + (rectY + rectH + 29) + '" text-anchor="middle" fill="#52645a" font-size="13">' + widthLabel + '</text>' +
      '<text x="' + (rectX - 20) + '" y="' + (rectY + rectH / 2 + 4) + '" text-anchor="middle" transform="rotate(-90 ' + (rectX - 20) + ' ' + (rectY + rectH / 2 + 4) + ')" fill="#52645a" font-size="13">' + heightLabel + '</text>';
    return svg(body, "0 0 340 250", localized[recheck ? "blueprintRecheck" : "blueprint"][isChinese ? 2 : isKorean ? 0 : 1]);
  }

  function project(x, y, z) {
    return { x: 45 + x * 42 + y * 20, y: 190 - y * 14 - z * 19 };
  }

  function pointList(points) {
    return points.map(function (point) {
      const p = project(point[0], point[1], point[2]);
      return p.x.toFixed(1) + "," + p.y.toFixed(1);
    }).join(" ");
  }

  function prismVisual(locale, vertical) {
    const w = 4, d = 3, h = 6;
    const p = function (x, y, z) { return [x, y, z]; };
    const faces = vertical
      ? [p(0, 0, 0), p(w, d, 0), p(w, d, h), p(0, 0, h)]
      : [p(0, 0, 3), p(w, 0, 3), p(w, d, 3), p(0, d, 3)];
    const corners = [p(0,0,0), p(w,0,0), p(w,d,0), p(0,d,0), p(0,0,h), p(w,0,h), p(w,d,h), p(0,d,h)];
    const edges = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
    const hidden = new Set([2, 3, 11]);
    let body = '<g fill="none" stroke="#84938a" stroke-width="1.15" stroke-linejoin="round">';
    edges.forEach(function (edge, index) {
      const a = project.apply(null, corners[edge[0]]), b = project.apply(null, corners[edge[1]]);
      body += '<line x1="' + a.x.toFixed(1) + '" y1="' + a.y.toFixed(1) + '" x2="' + b.x.toFixed(1) + '" y2="' + b.y.toFixed(1) + '"' + (hidden.has(index) ? ' stroke-dasharray="3 3"' : "") + ' />';
    });
    body += '</g><polygon points="' + pointList(faces) + '" fill="#cbdccf" fill-opacity="0.68" stroke="#587262" stroke-width="1.8" stroke-linejoin="round" />';
    body += '<g fill="none" stroke="#84938a" stroke-width="1.05" stroke-linejoin="round">';
    edges.forEach(function (edge, index) {
      const a = project.apply(null, corners[edge[0]]), b = project.apply(null, corners[edge[1]]);
      body += '<line x1="' + a.x.toFixed(1) + '" y1="' + a.y.toFixed(1) + '" x2="' + b.x.toFixed(1) + '" y2="' + b.y.toFixed(1) + '"' + (hidden.has(index) ? ' stroke-dasharray="3 3"' : "") + ' />';
    });
    body += '</g>';
    const label = localized[vertical ? "verticalPrism" : "horizontalPrism"][locale === "zh-Hans" ? 2 : locale === "ko" ? 0 : 1];
    return svg(body, "0 0 310 220", label);
  }

  function pyramidVisual(locale, vertical) {
    const side = 4, height = 6, half = side / 2;
    const base = [[0,0,0],[side,0,0],[side,side,0],[0,side,0]];
    const apex = [half,half,height];
    let section;
    if (vertical) {
      section = [apex, base[0], base[2]];
    } else {
      const z = 3, sectionSide = side * (1 - z / height), offset = (side - sectionSide) / 2;
      section = [[offset,offset,z],[side-offset,offset,z],[side-offset,side-offset,z],[offset,side-offset,z]];
    }
    const corners = base.concat([apex]);
    const edges = [[0,1],[1,2],[2,3],[3,0],[0,4],[1,4],[2,4],[3,4]];
    const hidden = new Set([2, 3, 7]);
    let body = '<polygon points="' + pointList(section) + '" fill="#cbdccf" fill-opacity="0.7" stroke="#587262" stroke-width="1.8" stroke-linejoin="round" />';
    body += '<g fill="none" stroke="#84938a" stroke-width="1.15" stroke-linejoin="round">';
    edges.forEach(function (edge, index) {
      const a = project.apply(null, corners[edge[0]]), b = project.apply(null, corners[edge[1]]);
      body += '<line x1="' + a.x.toFixed(1) + '" y1="' + a.y.toFixed(1) + '" x2="' + b.x.toFixed(1) + '" y2="' + b.y.toFixed(1) + '"' + (hidden.has(index) ? ' stroke-dasharray="3 3"' : "") + ' />';
    });
    body += '</g>';
    const label = localized[vertical ? "verticalPyramid" : "horizontalPyramid"][locale === "zh-Hans" ? 2 : locale === "ko" ? 0 : 1];
    return svg(body, "0 0 310 220", label);
  }

  function renderVisual(item, locale) {
    if (!item || !item.visual) return "";
    if (item.visual === "scale-bar-2cm-7m") return scaleBar(locale);
    if (item.visual === "blueprint-4x3") return blueprint(locale, false);
    if (item.visual === "blueprint-6x4") return blueprint(locale, true);
    if (item.visual === "prism-horizontal-4x3x6") return prismVisual(locale, false);
    if (item.visual === "prism-vertical-diagonal-4x3x6") return prismVisual(locale, true);
    if (item.visual === "pyramid-horizontal-square") return pyramidVisual(locale, false);
    if (item.visual === "pyramid-vertical-diagonal") return pyramidVisual(locale, true);
    return "";
  }

  const config = {
    cluster: "7.G.A",
    range: "7.G.A.1–3",
    title: tr("7.G.A 축척 도면과 기하 단원 워크북", "7.G.A Scale Drawings and Geometry Unit Workbook", "7.G.A 比例尺图与几何单元练习册"),
    subtitle: tr(
      "축척 도면에서 실제 길이와 넓이를 구하고, 삼각형이 만들어지는 조건과 입체도형의 단면을 살펴봅니다.",
      "Find actual lengths and areas from scale drawings, test when side and angle conditions form triangles, and describe cross-sections of solids.",
      "从比例尺图中求实际长度和面积，判断边长与角度条件能否确定三角形，并描述立体图形的截面。"
    ),
    concepts: [
      {
        title: tr("축척은 길이에, 넓이는 제곱한 비율에 적용해요", "Scale factors change lengths; areas use the squared factor", "比例尺改变长度；面积按比例因子的平方改变"),
        body: tr(
          "축척 1:n은 도면의 길이 1단위가 실제 길이 n단위에 해당한다는 뜻입니다. 도면을 다른 축척으로 다시 그릴 때는 같은 실제 길이를 나타내야 합니다. 모든 길이가 k배가 되면 넓이는 k²배가 됩니다.",
          "A scale of 1:n means 1 unit on the drawing represents n units in reality. A redrawn scale drawing must represent the same actual lengths. If every length is multiplied by k, area is multiplied by k².",
          "比例尺1:n表示图上1个长度单位对应实际n个长度单位。按新比例尺重画时，表示的实际长度不变。所有长度乘以k，面积就乘以k²。"
        ),
        example: tr(
          "축척 1:200에서 도면의 4 cm × 3 cm는 실제 8 m × 6 m입니다. 실제 넓이는 48 m²입니다. 길이는 200배지만, 도면에서 실제로 바꿀 때 단위를 맞춰야 합니다.",
          "At scale 1:200, a 4 cm by 3 cm drawing represents 8 m by 6 m, so the actual area is 48 m². Convert units when moving between drawing and actual lengths; the area factor is the square of the length factor.",
          "比例尺1:200下，图上4厘米乘3厘米表示实际8米乘6米，实际面积为48平方米。图上长度与实际长度换算时要统一单位；面积因子是长度因子的平方。"
        )
      },
      {
        title: tr("변의 길이와 각 조건은 서로 다른 정보를 줘요", "Side lengths and angle conditions give different information", "边长条件与角度条件提供不同信息"),
        body: tr(
          "세 변의 길이가 모두 주어지면 삼각형 부등식으로 만들 수 있는지 확인합니다. 세 변 중 두 변의 합은 나머지 한 변보다 커야 합니다. 만들 수 있다면 세 변(SSS)은 합동인 삼각형을 하나로 정합니다. 세 각만 정하면 모양은 같아도 크기가 다른 삼각형을 그릴 수 있습니다.",
          "With three side lengths, check the triangle inequality: the sum of any two sides must be greater than the third. If the lengths work, three sides (SSS) determine one triangle up to congruence. Three angles fix the shape but allow different sizes.",
          "给出三条边长时，要检查三角形不等式：任意两边之和都必须大于第三边。若能构成三角形，三边（SSS）可唯一确定一个全等类别。只给三个角只能确定形状，边长仍可不同。"
        ),
        example: tr(
          "5 cm, 7 cm, 9 cm는 5 + 7 > 9이므로 삼각형을 만들 수 있습니다. 세 변을 모두 정하면 모양과 크기가 한 가지로 정해집니다. 50°, 60°, 70°인 삼각형은 밑변을 4 cm와 8 cm로 정해 각각 그려 보세요.",
          "Lengths 5 cm, 7 cm, and 9 cm form a triangle because 5 + 7 > 9. The three lengths determine its shape and size. With angles 50°, 60°, and 70°, sketch one triangle with a 4 cm base and one with an 8 cm base.",
          "因为5 + 7 > 9，5厘米、7厘米、9厘米的三条边可以组成三角形。三边确定了形状和大小。用50°、60°、70°画两个三角形，底边分别为4厘米和8厘米。"
        )
      },
      {
        title: tr("평면으로 자른 자리가 단면이에요", "The intersection made by a plane is a cross-section", "平面切过立体图形形成的交面就是截面"),
        body: tr(
          "단면은 평면과 입체도형이 만나는 모양입니다. 직각기둥을 밑면과 평행하게 자르면 밑면과 합동인 단면이 생깁니다. 밑면이 정사각형이고 꼭짓점이 밑면의 중심 바로 위에 있는 사각뿔을 정사각뿔이라고 합니다. 정사각뿔을 밑면과 평행하게 자르면 밑면과 닮은 더 작은 단면이 생깁니다. 자르는 평면의 방향과 위치를 함께 살펴보세요.",
          "A cross-section is the shape where a plane intersects a solid. A slice of a right prism parallel to its base is congruent to the base. A slice of a right pyramid parallel to its base is a smaller, similar shape. Consider both the plane's orientation and its location.",
          "截面是平面与立体图形相交形成的图形。平行于直棱柱底面的截面与底面全等；平行于直棱锥底面的截面与底面相似且更小。要同时考虑切割平面的方向和位置。"
        ),
        example: tr(
          "4 cm × 3 cm 밑면과 높이 6 cm인 직각기둥을 밑면과 평행하게 자르면, 안쪽 높이 어디에서 자르더라도 단면은 4 cm × 3 cm 직사각형입니다.",
          "A right prism with a 4 cm by 3 cm base and height 6 cm has a 4 cm by 3 cm rectangular cross-section at any interior height when sliced parallel to its base.",
          "底面为4厘米乘3厘米、高6厘米的直棱柱，若平行于底面切割，无论在内部哪个高度切，截面都是4厘米乘3厘米的长方形。"
        )
      }
    ],
    strands: {
      "7.G.A.1": tr("축척 도면에서 실제 길이와 넓이를 구하고, 같은 실제 길이를 다른 축척으로 다시 그리며, 길이 비율과 넓이 비율을 구분하기", "Find actual lengths and areas from scale drawings, redraw the same actual lengths at a new scale, and distinguish linear scale factors from area factors", "从比例尺图中求实际长度和面积，按新的比例尺重画相同的实际长度，并区分长度比例因子与面积比例因子"),
      "7.G.A.2": tr("삼각형 부등식으로 세 변 조건을 확인하고, 세 변 조건으로 합동인 삼각형이 하나로 정해지는지 설명하며, 각만 주어졌을 때 크기가 다른 삼각형 그리기", "Test side lengths with the triangle inequality, explain when three sides determine a triangle up to congruence, and construct different-sized triangles from angle conditions", "用三角形不等式检验边长条件，说明何时三边能唯一确定全等三角形，并根据角度条件作出大小不同的三角形"),
      "7.G.A.3": tr("직각기둥·직각뿔을 밑면과 평행하게 자르거나 수직 평면으로 잘라 생기는 단면 설명하기", "Describe cross-sections of right prisms and right pyramids cut parallel to a base or by a vertical plane", "描述平行于底面或用竖直平面切割直棱柱与直棱锥所形成的截面")
    },
    practice: [
      {
        id: "g7ga-01", standard: "7.G.A.1",
        prompt: tr("지도에서 2 cm는 실제 거리 7 m를 나타냅니다. 지도에서 두 지점 사이의 거리가 6 cm라면 실제 거리는 얼마입니까?", "On a map, 2 cm represents an actual distance of 7 m. If two locations are 6 cm apart on the map, what is their actual distance?", "地图上2厘米表示实际距离7米。如果地图上两地相距6厘米，实际距离是多少？"),
        choices: [tr("14 m", "14 m", "14米"), tr("3.5 m", "3.5 m", "3.5米"), tr("21 m", "21 m", "21米"), tr("42 m", "42 m", "42米")],
        answer: 2,
        hint: tr("6 cm는 2 cm가 몇 묶음인지 세고, 그 묶음 수만큼 실제 거리 7 m를 곱하세요.", "Find how many 2 cm intervals fit in 6 cm, then multiply 7 m by that number.", "先看6厘米里有几个2厘米，再用7米乘这个份数。"),
        solution: tr("6 ÷ 2 = 3이므로 실제 거리는 7 × 3 = 21 m입니다. 도면의 길이 비율은 실제 길이에도 같은 배수로 적용됩니다.", "Since 6 ÷ 2 = 3, the actual distance is 7 × 3 = 21 m. The same multiplicative factor applies to the represented lengths.", "因为6÷2=3，实际距离为7×3=21米。图上长度的倍数同样适用于对应的实际长度。"),
        visual: "scale-bar-2cm-7m"
      },
      {
        id: "g7ga-02", standard: "7.G.A.1",
        prompt: tr("축척이 1:200인 설계도에서 직사각형 방의 크기는 4 cm × 3 cm입니다. 실제 방의 넓이는 얼마입니까?", "A rectangular room measures 4 cm by 3 cm on a scale drawing with scale 1:200. What is the room's actual area?", "一间长方形房间在比例尺为1:200的图纸上长4厘米、宽3厘米。房间的实际面积是多少？"),
        choices: [tr("24 m²", "24 m²", "24平方米"), tr("48 m²", "48 m²", "48平方米"), tr("14 m²", "14 m²", "14平方米"), tr("48 cm²", "48 cm²", "48平方厘米")],
        answer: 1,
        hint: tr("먼저 도면의 각 길이를 실제 길이로 바꾸고, 두 실제 길이를 곱해 넓이를 구하세요.", "First convert each drawing length to an actual length, then multiply the two actual dimensions.", "先把图上的两条边分别换算成实际长度，再将两条实际边长相乘。"),
        solution: tr("1:200 축척에서 4 cm는 800 cm = 8 m이고, 3 cm는 600 cm = 6 m입니다. 따라서 실제 넓이는 8 × 6 = 48 m²입니다. 넓이에 길이 축척 200을 한 번만 곱하지 않습니다.", "At scale 1:200, 4 cm represents 800 cm = 8 m and 3 cm represents 600 cm = 6 m. The actual area is 8 × 6 = 48 m²; do not multiply an area by the linear factor only once.", "比例尺1:200下，4厘米表示800厘米，即8米；3厘米表示600厘米，即6米。因此实际面积为8×6=48平方米。不能只把面积乘一次长度比例因子。"),
        visual: "blueprint-4x3"
      },
      {
        id: "g7ga-03", standard: "7.G.A.1",
        prompt: tr("축척 1:50으로 그린 선분의 길이는 12 cm입니다. 같은 실제 길이를 축척 1:100으로 다시 그리면 도면의 선분은 몇 cm입니까?", "A segment is 12 cm long on a drawing at scale 1:50. If the same actual length is redrawn at scale 1:100, how long is the segment on the new drawing?", "一条线段在比例尺1:50的图纸上长12厘米。按比例尺1:100重画同一实际长度时，新图上的线段长多少厘米？"),
        choices: [tr("24 cm", "24 cm", "24厘米"), tr("3 cm", "3 cm", "3厘米"), tr("12 cm", "12 cm", "12厘米"), tr("6 cm", "6 cm", "6厘米")],
        answer: 3,
        hint: tr("두 도면의 축척에서 실제 길이가 같도록 식을 세우세요. 축척의 분모가 두 배가 되면 도면 길이는 어떻게 바뀌나요?", "Set the actual lengths represented by both drawings equal. If the scale denominator doubles, what happens to the drawing length?", "令两张图纸表示的实际长度相等。比例尺的分母变为两倍时，图上长度怎样变化？"),
        solution: tr("처음 도면의 실제 길이는 12 × 50 = 600 cm입니다. 새 도면에서는 600 ÷ 100 = 6 cm입니다. 선분 길이는 1/2이 되었고, 같은 도형의 넓이를 비교한다면 넓이 비율은 (1/2)² = 1/4입니다.", "The first drawing represents 12 × 50 = 600 cm. At scale 1:100, the new drawing length is 600 ÷ 100 = 6 cm. The linear factor is 1/2; areas of similar figures would change by (1/2)² = 1/4.", "原图表示的实际长度为12×50=600厘米。按比例尺1:100重画，图上长度为600÷100=6厘米。长度比例因子是1/2；相似图形的面积比例因子则为(1/2)²=1/4。")
      },
      {
        id: "g7ga-04", standard: "7.G.A.2",
        prompt: tr("세 변의 길이가 4 cm, 6 cm, 9 cm인 삼각형을 생각해 보세요. 모양과 크기가 서로 다른 삼각형을 몇 가지 만들 수 있습니까?", "Consider triangles with side lengths 4 cm, 6 cm, and 9 cm. How many triangles with different shapes and sizes can be formed?", "考虑三边长为4厘米、6厘米和9厘米的三角形。能组成几种形状和大小不同的三角形？"),
        choices: [tr("한 가지", "One", "一种"), tr("만들 수 없음", "Cannot be formed", "不能组成"), tr("여러 가지", "Several", "多种"), tr("직각삼각형만 가능", "Right triangles only", "只能组成直角三角形")],
        answer: 0,
        hint: tr("먼저 가장 짧은 두 변의 합이 가장 긴 변보다 큰지 확인한 다음, 세 변 조건이 삼각형의 크기와 모양을 정하는지 생각하세요.", "First check whether the two shorter sides sum to more than the longest side. Then consider what three fixed side lengths determine.", "先检查最短两边之和是否大于最长边，再思考三条固定边长能确定什么。"),
        solution: tr("4 + 6 = 10 > 9이므로 삼각형이 만들어집니다. 세 변의 길이가 모두 정해진 SSS 조건은 크기와 모양을 정하므로 합동인 삼각형은 하나입니다.", "Since 4 + 6 = 10 > 9, a triangle exists. Three fixed side lengths (SSS) determine its size and shape, so there is one triangle up to congruence.", "因为4+6=10>9，所以可以构成三角形。SSS三边条件确定大小和形状，因此在全等意义下只有一个三角形。")
      },
      {
        id: "g7ga-05", standard: "7.G.A.2",
        prompt: tr("세 변의 길이가 2 cm, 4 cm, 6 cm인 도형을 삼각형으로 만들 수 있는지 판단하세요.", "Decide whether lengths 2 cm, 4 cm, and 6 cm can form a triangle.", "判断边长为2厘米、4厘米和6厘米的线段能否组成三角形。"),
        choices: [tr("한 가지 삼각형을 만들 수 있습니다.", "They form one triangle up to congruence.", "能组成一个全等类别的三角形。"), tr("크기가 다른 삼각형을 여러 개 만들 수 있습니다.", "They form several triangles of different sizes.", "能组成多个大小不同的三角形。"), tr("삼각형은 만들 수 없습니다. 2 + 4가 6보다 크지 않습니다.", "They cannot form a triangle because 2 + 4 is not greater than 6.", "不能组成三角形，因为2+4不大于6。"), tr("직각삼각형 하나를 만들 수 있습니다.", "They form one right triangle.", "能组成一个直角三角形。")],
        answer: 2,
        hint: tr("가장 짧은 두 변의 합을 가장 긴 변과 비교하세요. 삼각형에서는 합이 같아도 충분하지 않습니다.", "Compare the sum of the two shorter sides with the longest side. Equality is not enough for a triangle.", "比较最短两边之和与最长边。两者相等仍不能组成三角形。"),
        solution: tr("2 + 4 = 6입니다. 삼각형을 만들려면 두 변의 합이 세 번째 변보다 커야 합니다. 같으면 세 점이 한 직선에 놓이는 납작한 모양이므로 삼각형이 아닙니다.", "Here 2 + 4 = 6. A triangle requires the sum of two sides to be greater than the third. Equality makes a flattened, collinear figure, not a triangle.", "这里2+4=6。组成三角形要求任意两边之和大于第三边。若相等，三个点会落在同一直线上，形成扁平图形而不是三角形。")
      },
      {
        id: "g7ga-06", standard: "7.G.A.2",
        prompt: tr("각이 40°, 60°, 80°인 삼각형을 자와 각도기로 여러 개 그려 봅니다. 어떤 설명이 맞습니까?", "Use a ruler and protractor to draw triangles with angles 40°, 60°, and 80°. Which statement is true?", "用直尺和量角器画出角为40°、60°、80°的三角形。哪种说法正确？"),
        choices: [tr("합동인 삼각형은 정확히 하나만 그릴 수 있습니다.", "Exactly one triangle up to congruence can be drawn.", "只能画出一个全等类别的三角形。"), tr("각은 같지만 크기가 서로 다른 삼각형을 그릴 수 있습니다.", "Triangles with the same angles but different sizes can be drawn.", "可以画出角度相同但大小不同的三角形。"), tr("세 각의 합이 180°이므로 삼각형을 만들 수 없습니다.", "No triangle can be drawn because the angles sum to 180°.", "三个角的和是180°，所以不能组成三角形。"), tr("이 조건으로는 직각삼각형만 그릴 수 있습니다.", "These conditions allow only right triangles.", "这些条件只能画出直角三角形。")],
        answer: 1,
        hint: tr("각도기로 각을 유지하고, 자로 변의 길이를 다르게 정해 보세요. 각 조건이 크기까지 정하는지 살펴보세요.", "Keep the angles fixed with a protractor, but choose different side lengths with your ruler. Check whether the angle conditions fix size.", "用量角器保持角度不变，再用直尺选择不同边长。观察角度条件是否也确定大小。"),
        solution: tr("40° + 60° + 80° = 180°이므로 삼각형을 그릴 수 있습니다. 각 세 개는 모양을 정하지만 크기는 정하지 않습니다. 그린 삼각형들은 서로 닮음이고, 변의 길이가 다르면 합동은 아닙니다.", "Since 40° + 60° + 80° = 180°, such triangles can be drawn. Three angles determine shape but not size. The drawings are similar; if their side lengths differ, they are not congruent.", "因为40°+60°+80°=180°，所以能画出这样的三角形。三个角能确定形状，但不能确定大小。所画三角形彼此相似；若边长不同，它们就不全等。")
      },
      {
        id: "g7ga-07", standard: "7.G.A.3",
        prompt: tr("밑면이 4 cm × 3 cm이고 높이가 6 cm인 직육면체를 밑면과 평행한 평면으로 내부에서 자릅니다. 단면의 모양과 크기는 무엇입니까?", "A right rectangular prism has a 4 cm by 3 cm base and height 6 cm. An interior slice is parallel to the base. What are the cross-section's shape and dimensions?", "一个底面为4厘米乘3厘米、高6厘米的长方体，被一个平行于底面的平面在内部切开。截面是什么形状，尺寸是多少？"),
        choices: [tr("정사각형이 아닌 직사각형, 4 cm × 3 cm", "A non-square rectangle, 4 cm by 3 cm", "4厘米乘3厘米的非正方形长方形"), tr("한 변이 4 cm인 정사각형", "A square with side length 4 cm", "边长4厘米的正方形"), tr("삼각형", "A triangle", "三角形"), tr("원", "A circle", "圆形")],
        answer: 0,
        hint: tr("밑면과 평행한 평면은 밑면을 같은 방향으로 자릅니다. 직각기둥의 안쪽에서 밑면 모양과 변 길이가 어떻게 되는지 살펴보세요.", "A plane parallel to the base cuts in the same orientation as the base. Consider the base shape and side lengths inside a right prism.", "平行于底面的平面沿相同方向切开。想一想直棱柱内部的截面与底面形状和边长有什么关系。"),
        solution: tr("직육면체를 밑면과 평행하게 자른 단면은 밑면과 합동입니다. 따라서 단면은 4 cm × 3 cm 직사각형이며, 정사각형은 아닙니다.", "A slice of a right rectangular prism parallel to its base is congruent to the base. The cross-section is therefore a 4 cm by 3 cm rectangle, not a square.", "长方体平行于底面切出的截面与底面全等。因此截面是4厘米乘3厘米的长方形，不是正方形。"),
        visual: "prism-horizontal-4x3x6"
      },
      {
        id: "g7ga-08", standard: "7.G.A.3",
        prompt: tr("밑면의 한 변이 4 cm이고 높이가 6 cm인 정사각뿔을 꼭짓점에서 밑면 쪽으로 3 cm 떨어진 곳에서 밑면과 평행하게 자릅니다. 단면의 모양과 한 변의 길이는 무엇입니까?", "A right square pyramid has a 4 cm square base and height 6 cm. It is sliced parallel to the base, 3 cm from the apex toward the base. What are the cross-section's shape and side length?", "一个正四棱锥的底面边长为4厘米、高6厘米。从顶点朝底面3厘米处用平行于底面的平面切开。截面的形状和边长是多少？"),
        choices: [tr("삼각형", "A triangle", "三角形"), tr("원이 아닌 타원", "An ellipse that is not a circle", "非圆形椭圆"), tr("한 변이 2 cm인 정사각형", "A square with side length 2 cm", "边长2厘米的正方形"), tr("직사각형이지만 정사각형은 아님", "A non-square rectangle", "非正方形长方形")],
        answer: 2,
        hint: tr("밑면과 평행한 단면은 밑면과 닮은 모양입니다. 꼭짓점에서 밑면까지의 거리가 절반인 위치에서 선형 축척이 어떻게 되는지 생각하세요.", "A cross-section parallel to the base is similar to it. Consider the linear scale at a point halfway from the apex to the base.", "平行于底面的截面与底面相似。想一想从顶点到一半高度处的长度比例因子。"),
        solution: tr("밑면과 평행한 단면은 정사각형입니다. 꼭짓점에서 밑면까지 높이의 절반 지점이므로 단면의 변은 밑면 변의 절반인 2 cm입니다. 단면은 2 cm × 2 cm 정사각형입니다.", "A slice parallel to the base is a square. It is halfway from the apex to the base, so its side length is half the base side: 2 cm. The section is a 2 cm by 2 cm square.", "平行于底面的截面是正方形。切割位置在顶点到底面高度的一半处，所以截面边长是底面边长的一半，即2厘米。截面为2厘米乘2厘米的正方形。"),
        visual: "pyramid-horizontal-square"
      },
      {
        id: "g7ga-09", standard: "7.G.A.3",
        prompt: tr("밑면이 4 cm × 3 cm이고 높이가 6 cm인 직육면체를 서로 마주 보는 두 수직 모서리를 지나는 평면으로 자릅니다. 단면의 모양은 무엇입니까?", "A right rectangular prism has a 4 cm by 3 cm base and height 6 cm. A plane passes through two opposite vertical edges. What shape is the cross-section?", "一个底面为4厘米乘3厘米、高6厘米的长方体，被一个经过两条相对竖直棱的平面切开。截面是什么形状？"),
        choices: [tr("정사각형", "A square", "正方形"), tr("삼각형", "A triangle", "三角形"), tr("직사각형이지만 정사각형은 아님", "A non-square rectangle", "非正方形长方形"), tr("원", "A circle", "圆形")],
        answer: 2,
        hint: tr("밑면에서 서로 마주 보는 꼭짓점을 이은 대각선이 수직 단면의 밑변이 됩니다. 그 대각선과 기둥의 높이로 단면을 생각하세요.", "The base diagonal between opposite vertices is the bottom edge of the vertical section. Use that diagonal and the prism's height to identify the section.", "底面一对相对顶点之间的对角线是竖直截面的底边。根据这条对角线和棱柱高度判断截面形状。"),
        solution: tr("밑면 대각선은 √(4² + 3²) = 5 cm입니다. 단면은 이 5 cm 대각선과 6 cm 높이로 이루어진 직사각형입니다. 두 변의 길이가 5 cm와 6 cm이므로 정사각형이 아닌 직사각형입니다.", "The base diagonal is √(4² + 3²) = 5 cm. The section is a rectangle with dimensions 5 cm and 6 cm, so it is a non-square rectangle.", "底面对角线长为√(4²+3²)=5厘米。截面是由5厘米对角线和6厘米高组成的长方形，因此是非正方形长方形。"),
        visual: "prism-vertical-diagonal-4x3x6"
      }
    ],
    recheck: [
      {
        id: "g7ga-r01", standard: "7.G.A.1",
        prompt: tr("축척 1:150인 설계도에서 직사각형의 크기는 6 cm × 4 cm입니다. 실제 넓이는 얼마입니까?", "A rectangle measures 6 cm by 4 cm on a scale drawing at 1:150. What is its actual area?", "比例尺为1:150的图纸上，一个长方形长6厘米、宽4厘米。它的实际面积是多少？"),
        choices: [tr("54 cm²", "54 cm²", "54平方厘米"), tr("54 m²", "54 m²", "54平方米"), tr("36 m²", "36 m²", "36平方米"), tr("900 m²", "900 m²", "900平方米")],
        answer: 1,
        hint: tr("6 cm와 4 cm를 각각 실제 길이로 바꾸세요. 150 cm를 m로 바꾸어 단위를 맞춘 뒤 넓이를 구하세요.", "Convert 6 cm and 4 cm to actual lengths. Express the 150 cm scale factor in meters before finding area.", "分别把6厘米和4厘米换算为实际长度。先把150厘米换成米，再统一单位求面积。"),
        solution: tr("6 × 150 = 900 cm = 9 m이고, 4 × 150 = 600 cm = 6 m입니다. 실제 넓이는 9 × 6 = 54 m²입니다.", "6 × 150 = 900 cm = 9 m and 4 × 150 = 600 cm = 6 m. The actual area is 9 × 6 = 54 m².", "6×150=900厘米=9米，4×150=600厘米=6米。实际面积为9×6=54平方米。"),
        visual: "blueprint-6x4"
      },
      {
        id: "g7ga-r02", standard: "7.G.A.2",
        prompt: tr("세 변의 길이가 2 cm, 6 cm, 7 cm인 삼각형을 만들 수 있습니다. 모양과 크기가 서로 다른 삼각형을 몇 가지 만들 수 있습니까?", "A triangle can be formed with side lengths 2 cm, 6 cm, and 7 cm. How many triangles with different shapes and sizes can be formed?", "边长为2厘米、6厘米和7厘米的线段可以组成三角形。能组成几种形状和大小不同的三角形？"),
        choices: [tr("만들 수 없음", "Cannot be formed", "不能组成"), tr("여러 가지", "Several", "多种"), tr("직각삼각형만 가능", "Right triangles only", "只能组成直角三角形"), tr("한 가지", "One", "一种")],
        answer: 3,
        hint: tr("2 + 6이 7보다 큰지 확인한 뒤, 세 변의 길이가 모두 고정되었을 때의 합동 조건을 떠올리세요.", "Check whether 2 + 6 is greater than 7, then recall what fixed lengths for all three sides determine.", "先检查2+6是否大于7，再回想三条边长都固定时能确定什么。"),
        solution: tr("2 + 6 = 8 > 7이므로 삼각형을 만들 수 있습니다. 세 변의 길이가 정해진 SSS 조건은 합동인 삼각형을 하나로 정합니다.", "Since 2 + 6 = 8 > 7, a triangle can be formed. Three fixed side lengths (SSS) determine one triangle up to congruence.", "因为2+6=8>7，所以能组成三角形。SSS三边条件能唯一确定一个全等类别。")
      },
      {
        id: "g7ga-r03", standard: "7.G.A.3",
        prompt: tr("정사각형 밑면을 가진 직각뿔을 꼭짓점과 밑면의 서로 마주 보는 두 꼭짓점을 지나는 수직 평면으로 자릅니다. 단면은 어떤 도형입니까?", "A right square pyramid is sliced by a vertical plane through its apex and two opposite vertices of the square base. What shape is the cross-section?", "一个正四棱锥被经过顶点和正方形底面一对相对顶点的竖直平面切开。截面是什么图形？"),
        choices: [tr("삼각형", "A triangle", "三角形"), tr("정사각형", "A square", "正方形"), tr("직사각형이지만 정사각형은 아님", "A non-square rectangle", "非正方形长方形"), tr("원", "A circle", "圆形")],
        answer: 0,
        hint: tr("수직 평면이 밑면에서 어떤 선분을 만들고, 그 선분이 꼭짓점과 어떻게 이어지는지 살펴보세요.", "Identify the segment made in the base and how that segment joins the apex.", "先找出竖直平面在底面上截出的线段，再看这条线段如何连接顶点。"),
        solution: tr("밑면의 서로 마주 보는 두 꼭짓점을 이은 대각선과 꼭짓점이 단면의 세 꼭짓점입니다. 따라서 단면은 삼각형입니다.", "The base diagonal between opposite vertices and the pyramid's apex are the three vertices of the section. Therefore, the cross-section is a triangle.", "底面一对相对顶点之间的对角线，加上棱锥顶点，构成截面的三个顶点。因此截面是三角形。"),
        visual: "pyramid-vertical-diagonal"
      }
    ],
    teacherObservation: tr(
      "축척 문제에서는 도면 길이와 실제 길이를 먼저 구분하고 cm와 m를 일관되게 바꾸는지 살펴보세요. 길이 축척을 넓이에 한 번만 적용하는 오류가 있는지 확인합니다. 삼각형 문제에서는 두 짧은 변의 합이 긴 변보다 반드시 커야 함을 말로 설명하게 하세요. 세 각을 고정하고 변 길이가 다른 삼각형을 직접 작도하게 하여 닮음과 합동을 구분하는지도 관찰하세요. 단면에서는 평면의 방향뿐 아니라 위치를 확인하고, 그 교선이 실제로 입체 내부에 놓이는지 점검하게 하세요.",
      "For scale problems, check that learners distinguish drawing lengths from actual lengths and convert centimeters and meters consistently. Watch for applying a linear scale factor only once to area. For triangles, ask learners to explain why the sum of the two shorter sides must be strictly greater than the longest. Have them construct triangles with the same three angles but different side lengths to distinguish similarity from congruence. For cross-sections, check both plane orientation and location, and ask learners to verify that the intersection lies within the solid.",
      "比例尺题中，检查学生是否先区分图上长度与实际长度，并一致地换算厘米和米；留意是否把长度比例因子只乘一次就用于面积。三角形题中，请学生说明为什么最短两边之和必须严格大于最长边；让他们实际作出角度相同但边长不同的三角形，以区分相似与全等。截面题中，检查平面的方向和位置，并确认交线确实位于立体内部。"
    ),
    reflection: tr("축척·삼각형·단면을 내 말과 그림으로 설명하기", "Explain scale, triangles, and cross-sections with my own words and drawings", "用自己的语言和图示说明比例尺、三角形与截面"),
    reflectionPrompt: tr(
      "실제 길이와 단면이 있는 상황을 하나씩 정해 축척 도면과 단면 그림을 그리세요. 삼각형은 세 변 조건 하나와 세 각의 합이 180°인 조건 하나를 각각 만들어, 어느 조건이 합동을 정하는지와 그 이유를 설명하세요.",
      "Create one situation involving actual lengths and one involving a cross-section. Draw a scale drawing and a section diagram. Then make one set of three side conditions and one valid set of angle conditions summing to 180°; explain which determines congruence and why.",
      "各设计一个涉及实际长度和截面的情境，分别画出比例尺图和截面图。再各写一组三边条件和一组三角和为180°的有效条件，说明哪组能确定全等三角形以及原因。"
    ),
    renderVisual: renderVisual
  };

  return makeUnit(config);
});
