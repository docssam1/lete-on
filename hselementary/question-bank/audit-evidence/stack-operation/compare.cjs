"use strict";
// 2026-11-29: 다시 내보낸 쌓기나무 그림과 저장소 그림을 화소로 비교한다(빌더와 감사가 함께 쓴다). 외부 패키지 없이 zlib만 쓴다.
//
// 비교는 세 갈래다.
//   1) 전체 화소 차이: 어느 채널이든 다른 화소 비율(diffRatio)과 가장 큰 채널 차이(maxChannelDiff). 기록용.
//   2) 모양(글자 칸 밖): 선 잉크(가장 밝은 채널 < 170 — 모서리 선 #111과 그 안티에일리어싱, 검은 쌓기나무 #333~#555)를 2화소 반경 안에서 서로 찾는다.
//      (면 색 중 가장 어두운 #c5d9dc도 가장 밝은 채널이 220이라 선과 섞이지 않는다. Windows 그림은 수직 모서리를 75, Mac은 134로 칠해 128로 자르면 같은 선이 한쪽에서 빠진다.)
//      한쪽에만 있는 잉크(unmatchedInk)와, 양쪽 잉크에서 3화소 넘게 떨어진 면 색이 24 넘게 다른 화소(fillMismatch)를 센다.
//      쌓기나무 하나(1280×1040에서 한 변 약 130~150화소)가 더하거나 빠지거나 1화소만 옮겨져도 수천 화소가 걸린다.
//   3) 글자(방향 글자 앞·오른쪽, 기호 ㉠㉡…): 글자 칸 안 잉크의 무게중심 이동(centroidShift)과 잉크 양 비율(inkRatio).
//      글꼴이 다르면(Windows 맑은 고딕 ↔ Mac 대체 글꼴) 획 모양·굵기는 달라지지만 자리는 같아야 한다.
const zlib = require("node:zlib");

// 허용 기준(근거는 README). 저장소 그림 15장 중 12장(Mission 5·6)은 Windows에서, 3장(예제 1-2)은 Mac에서 같은 렌더러로 내보냈다.
const TOLERANCE = Object.freeze({
  geometryInk: 170,          // 모양 비교용 선 잉크 기준(가장 밝은 채널 < 170)
  textInk: 128,              // 글자 잉크 기준(manifest glyphPixels와 같은 128)
  inkRadius: 2,              // 잉크 대응을 찾는 반경(화소). 안티에일리어싱으로 선이 1화소 번지는 차이를 흡수한다.
  maxUnmatchedInk: 100,      // 글자 칸 밖 한쪽에만 있는 선 잉크 화소 합(1,331,200화소의 0.0075%). 쌓기나무 모서리 한 개(1280×1040에서 길이 약 100~150화소)가 3화소 넘게 옮겨지거나 생기거나 빠지면 넘는다.
  fillDiff: 24,              // 면 색이 다르다고 볼 채널 차이. 면 색 6가지(#c5d9dc~#fafcf8)와 흰 배경, 검은 면(#333~#555) 사이에서 면이 바뀌면 대개 이보다 크다.
  maxFillMismatch: 200,      // 잉크에서 3화소 넘게 떨어진 곳 중 면 색이 24 넘게 다른 화소 합. 면 하나(수천 화소)가 바뀌면 넘는다.
  maxCentroidShift: 6,       // 글자 잉크 무게중심 이동 한도(화소, 2배 해상도 — CSS 3px). 글꼴 차이로 생기는 이동은 이보다 작고, 글자 자리가 바뀌면 수십 화소.
  minInkRatio: 0.5, maxInkRatio: 2 // 글자 칸 안 잉크 양 비율. 글자가 빠지거나 겹치면 벗어난다.
});

function paeth(a, b, c) { const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c); return pa <= pb && pa <= pc ? a : pb <= pc ? b : c; }
function decodePng(bytes) {
  if (bytes.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a") throw new Error("Not a PNG");
  let offset = 8, width, height, depth, type, interlace; const idat = [];
  while (offset < bytes.length) {
    const length = bytes.readUInt32BE(offset), name = bytes.toString("latin1", offset + 4, offset + 8), data = bytes.subarray(offset + 8, offset + 8 + length);
    if (name === "IHDR") { width = data.readUInt32BE(0); height = data.readUInt32BE(4); depth = data[8]; type = data[9]; interlace = data[12]; }
    else if (name === "IDAT") idat.push(data);
    else if (name === "IEND") break;
    offset += 12 + length;
  }
  const channels = { 0: 1, 2: 3, 4: 2, 6: 4 }[type];
  if (depth !== 8 || !channels || interlace) throw new Error(`Unsupported PNG format: depth ${depth}, type ${type}, interlace ${interlace}`);
  const raw = zlib.inflateSync(Buffer.concat(idat)), stride = width * channels, pixels = Buffer.alloc(width * height * 4);
  let previous = Buffer.alloc(stride), position = 0;
  for (let y = 0; y < height; y++) {
    const filter = raw[position++], line = Buffer.from(raw.subarray(position, position + stride)); position += stride;
    for (let x = 0; x < stride; x++) {
      const a = x >= channels ? line[x - channels] : 0, b = previous[x], c = x >= channels ? previous[x - channels] : 0;
      line[x] = (line[x] + [0, a, b, (a + b) >> 1, paeth(a, b, c)][filter]) & 255;
    }
    for (let x = 0; x < width; x++) {
      const s = x * channels, d = (y * width + x) * 4;
      if (channels >= 3) { pixels[d] = line[s]; pixels[d + 1] = line[s + 1]; pixels[d + 2] = line[s + 2]; } else pixels[d] = pixels[d + 1] = pixels[d + 2] = line[s];
      pixels[d + 3] = channels === 4 ? line[s + 3] : channels === 2 ? line[s + 1] : 255;
    }
    previous = line;
  }
  return { width, height, pixels };
}
function crc32(buffer) { let c = ~0; for (const byte of buffer) { c ^= byte; for (let k = 0; k < 8; k++) c = c & 1 ? (c >>> 1) ^ 0xedb88320 : c >>> 1; } return ~c >>> 0; }
function chunk(name, data) { const head = Buffer.alloc(8); head.writeUInt32BE(data.length, 0); head.write(name, 4, "latin1"); const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(Buffer.concat([head.subarray(4), data]))); return Buffer.concat([head, data, crc]); }
function encodePng({ width, height, pixels }) {
  const header = Buffer.alloc(13); header.writeUInt32BE(width, 0); header.writeUInt32BE(height, 4); header[8] = 8; header[9] = 6;
  const raw = Buffer.alloc((width * 4 + 1) * height);
  for (let y = 0; y < height; y++) pixels.copy(raw, y * (width * 4 + 1) + 1, y * width * 4, (y + 1) * width * 4);
  return Buffer.concat([Buffer.from("89504e470d0a1a0a", "hex"), chunk("IHDR", header), chunk("IDAT", zlib.deflateSync(raw)), chunk("IEND", Buffer.alloc(0))]);
}

const box = t => {
  const hw = t.fontSize * t.chars / 2 + 16, hh = t.fontSize / 2 + 16;
  return { ...t, left: Math.floor(t.cx - hw), right: Math.ceil(t.cx + hw), top: Math.floor(t.cy - hh), bottom: Math.ceil(t.cy + hh) };
};
// 잉크 지도에서 (x,y) 둘레 r화소 안에 잉크가 있는지 빠르게 보기 위한 누적합.
function integral(mask, width, height) {
  const sum = new Int32Array((width + 1) * (height + 1));
  for (let y = 0; y < height; y++) { let row = 0; for (let x = 0; x < width; x++) { row += mask[y * width + x]; sum[(y + 1) * (width + 1) + x + 1] = sum[y * (width + 1) + x + 1] + row; } }
  return (x, y, r) => {
    const x0 = Math.max(0, x - r), y0 = Math.max(0, y - r), x1 = Math.min(width, x + r + 1), y1 = Math.min(height, y + r + 1);
    return sum[y1 * (width + 1) + x1] - sum[y0 * (width + 1) + x1] - sum[y1 * (width + 1) + x0] + sum[y0 * (width + 1) + x0];
  };
}

function compareImages(a, b, textBoxes, tolerance = TOLERANCE) {
  if (a.width !== b.width || a.height !== b.height) return { sameSize: false, withinTolerance: false, size: [[a.width, a.height], [b.width, b.height]] };
  const { width, height } = a, n = width * height, boxes = textBoxes.map(box);
  const inkA = new Uint8Array(n), inkB = new Uint8Array(n), textA = new Uint8Array(n), textB = new Uint8Array(n), inText = new Uint8Array(n), delta = new Uint8Array(n);
  let different = 0, maxChannelDiff = 0, strong = 0;
  for (let i = 0; i < n; i++) {
    const p = i * 4; let d = 0;
    for (let c = 0; c < 3; c++) d = Math.max(d, Math.abs(a.pixels[p + c] - b.pixels[p + c]));
    delta[i] = d; if (d) different++; if (d > 64) strong++; if (d > maxChannelDiff) maxChannelDiff = d;
    const la = Math.max(a.pixels[p], a.pixels[p + 1], a.pixels[p + 2]), lb = Math.max(b.pixels[p], b.pixels[p + 1], b.pixels[p + 2]);
    inkA[i] = la < tolerance.geometryInk ? 1 : 0; inkB[i] = lb < tolerance.geometryInk ? 1 : 0;
    textA[i] = la < tolerance.textInk ? 1 : 0; textB[i] = lb < tolerance.textInk ? 1 : 0;
  }
  for (const t of boxes) for (let y = Math.max(0, t.top); y < Math.min(height, t.bottom); y++) for (let x = Math.max(0, t.left); x < Math.min(width, t.right); x++) inText[y * width + x] = 1;
  const nearA = integral(inkA, width, height), nearB = integral(inkB, width, height);
  let unmatchedA = 0, unmatchedB = 0, fillMismatch = 0;
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const i = y * width + x; if (inText[i]) continue;
    if (inkA[i] && !nearB(x, y, tolerance.inkRadius)) unmatchedA++;
    if (inkB[i] && !nearA(x, y, tolerance.inkRadius)) unmatchedB++;
    if (delta[i] > tolerance.fillDiff && !nearA(x, y, 3) && !nearB(x, y, 3)) fillMismatch++;
  }
  const text = boxes.map(t => {
    const stats = ink => { let count = 0, sx = 0, sy = 0; for (let y = Math.max(0, t.top); y < Math.min(height, t.bottom); y++) for (let x = Math.max(0, t.left); x < Math.min(width, t.right); x++) if (ink[y * width + x]) { count++; sx += x; sy += y; } return { count, cx: count ? sx / count : NaN, cy: count ? sy / count : NaN }; };
    const sa = stats(textA), sb = stats(textB), shift = Math.hypot(sa.cx - sb.cx, sa.cy - sb.cy), ratio = sb.count / sa.count;
    return { kind: t.kind, name: t.name, cell: t.cell, box: [t.left, t.top, t.right, t.bottom], inkRepo: sa.count, inkRerendered: sb.count, inkRatio: +ratio.toFixed(3), centroidShift: +shift.toFixed(2),
      ok: Number.isFinite(shift) && shift <= tolerance.maxCentroidShift && ratio >= tolerance.minInkRatio && ratio <= tolerance.maxInkRatio };
  });
  const geometry = { unmatchedInk: unmatchedA + unmatchedB, unmatchedRepoInk: unmatchedA, unmatchedRerenderedInk: unmatchedB, fillMismatch };
  const withinTolerance = geometry.unmatchedInk <= tolerance.maxUnmatchedInk && fillMismatch <= tolerance.maxFillMismatch && text.every(t => t.ok);
  let diffImage = null;
  if (different) {
    const pixels = Buffer.alloc(n * 4, 255);
    for (let i = 0; i < n; i++) {
      const p = i * 4, g = Math.round((a.pixels[p] + a.pixels[p + 1] + a.pixels[p + 2]) / 3);
      pixels[p] = pixels[p + 1] = pixels[p + 2] = 200 + Math.round(g * 55 / 255);
      if (delta[i] > 64) { pixels[p] = 220; pixels[p + 1] = 0; pixels[p + 2] = 0; } else if (delta[i]) { pixels[p] = 255; pixels[p + 1] = 150; pixels[p + 2] = 0; }
    }
    diffImage = { width, height, pixels };
  }
  return { sameSize: true, diffPixels: different, diffRatio: +(different / n).toFixed(6), strongDiffRatio: +(strong / n).toFixed(6), maxChannelDiff,
    geometry, text: { boxes: text, maxCentroidShift: Math.max(0, ...text.map(t => t.centroidShift)) }, withinTolerance, diffImage };
}

module.exports = { TOLERANCE, decodePng, encodePng, compareImages };
