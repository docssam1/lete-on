// 발명 연습 세트 「할머니 약 — 먹었는지 헷갈리지 않게」의 3D 장면(연습 주제 — 지난 대회 출품작이 아니다).
// 할머니가 오늘 아침 약을 먹었는지 잊어 빠뜨리거나 두 번 먹을 뻔한다(불편 찾기) → 기존 물건: 요일별 약통 → 발명 기법 8가지로 바꾼 설계 8개.
// 모든 설계는 같은 방법으로 시험한다: 진짜 약 대신 콩을 넣고, 한 사람이 약통 상태를 20가지로 바꿔 두면 다른 사람(할머니 역할)이 약통만 보고
// 「지금 칸 약을 먹었나요?」에 10초 안에 답한다. 틀리거나 10초를 넘기면 실수로 센다(세 번).
// 숫자는 모두 모형 값이고 화면·예시 설명서·테스트가 같은 값을 쓴다. 진짜 약은 쓰지 않는다(화면·설명서에 적는다).
// 1 단위 = 2 cm. 식탁 윗면 y = 0, 벽 z = −7. 약통은 가운데(x = 0, z = 0), 7일 × 아침·저녁 = 14칸.
import { THREE, mat, glossMat, label, relabel, clamp01, ease, roundedBoxGeometry } from './_kit.js';
import { canvasTex, rng } from './_organic.js';

export const QUESTIONS = 20;   // 한 번 시험에 묻는 횟수
// tech: 발명 기법 id · floor: 20번 물었을 때 실수한 횟수(세 번 잰 평균) · trials: 세 번 잰 값 · more: 답하는 데 걸린 시간 등 · minus: 아쉬운 점
export const DESIGNS = {
  pack: { tech: null, name: '불편한 장면 — 날짜 없는 약봉지 묶음', short: '불편한 장면', floor: 12, trials: [11, 13, 12], more: '답하는 데 평균 9초 · 빈 봉지와 새 봉지가 섞여 있어요', what: '병원에서 받은 약봉지를 바구니에 담아 두었어요. 봉지에 날짜가 없어, 오늘 아침 것을 먹었는지 봉지만 보고는 알 수 없어요.', minus: '빠뜨리거나 두 번 먹을 수 있어요. 할머니가 가족에게 자꾸 물어봐야 해요.', think: ['할머니는 언제 「먹었나?」 하고 헷갈릴까요?', '먹었다는 것을 무엇으로 알 수 있을까요?'] },
  week: { tech: null, name: '기존 물건 — 요일별 약통', short: '기존 요일 약통', floor: 6, trials: [5, 7, 6], more: '답하는 데 평균 6초 · 칸 뚜껑을 열어 봐야 알아요', what: '요일과 아침·저녁으로 칸이 나뉜 약통이에요. 칸에 약을 미리 넣어 두면 순서는 맞지만, 뚜껑을 열어 봐야 먹었는지 알아요.', minus: '요일 글씨가 작아 할머니 눈에 잘 안 보이고, 뚜껑을 닫아 두면 먹은 칸과 안 먹은 칸이 똑같아 보여요.', think: ['이 약통이 이미 잘하는 것은 무엇인가요?', '뚜껑을 열지 않고도 알 수 있으려면?'] },
  add: { tech: 'add', name: '더하기 — 칸을 열면 깃발이 서는 약통', short: '깃발 더하기', floor: 2, trials: [1, 3, 2], more: '답하는 데 평균 3초 · 깃발이 선 칸이 먹은 칸이에요', what: '약통 칸마다 작은 깃발을 더했어요. 뚜껑을 열면 용수철이 깃발을 세워, 먹은 칸에는 빨간 깃발이 서 있어요.', minus: '깃발이 부러지기 쉽고, 다음 주 약을 넣을 때 깃발을 하나씩 눕혀야 해요.', think: ['깃발은 왜 멀리서도 잘 보일까요?', '깃발을 한 번에 눕히려면?'] },
  sub: { tech: 'sub', name: '빼기 — 뚜껑을 빼고 투명한 칸으로', short: '뚜껑 빼기', floor: 3, trials: [2, 4, 3], more: '답하는 데 평균 4초 · 칸 속이 바로 보여요', what: '약통 뚜껑을 아예 빼고 칸을 투명하게 했어요. 칸 속에 약이 있으면 안 먹은 것, 비어 있으면 먹은 것이 바로 보여요.', minus: '먼지와 습기가 들어가고, 약통을 엎으면 약이 쏟아져요.', think: ['뚜껑을 빼면 좋아지는 점과 불편해지는 점은?', '쏟아지지 않게 하려면?'] },
  shape: { tech: 'shape', name: '모양 바꾸기 — 벽에 거는 달력 모양 약판', short: '달력 약판', floor: 3, trials: [3, 4, 2], more: '답하는 데 평균 4초 · 식탁 옆 벽에 걸어 늘 눈앞에 있어요', what: '상자 모양 약통을 벽에 거는 달력 모양으로 바꿨어요. 날짜 순서대로 주머니가 줄지어 있어 빈 주머니가 한눈에 보여요.', minus: '벽에 걸 자리가 있어야 하고, 햇빛이 드는 곳이면 약이 상할 수 있어요.', think: ['달력처럼 늘어놓으면 왜 덜 헷갈릴까요?', '햇빛을 막으려면?'] },
  size: { tech: 'size', name: '크기 바꾸기 — 글씨와 칸을 크게', short: '큰 글씨 약통', floor: 4, trials: [4, 5, 3], more: '요일 글씨 높이 2 cm(기존 5 mm) · 답하는 데 평균 5초', what: '요일 글씨와 칸을 크게 키웠어요. 할머니가 안경 없이도 요일을 읽을 수 있어요.', minus: '자리를 많이 차지하고, 뚜껑을 닫아 두면 여전히 열어 봐야 알아요.', think: ['글씨가 크면 무엇이 쉬워지나요?', '크게 하면서도 먹은 칸을 보이게 하려면?'] },
  material: { tech: 'material', name: '재료 바꾸기 — 플라스틱 뚜껑 대신 눌러 찢는 종이 막', short: '찢는 종이 막', floor: 1, trials: [1, 2, 0], more: '답하는 데 평균 2초 · 찢어진 칸은 다시 닫히지 않아요', what: '열고 닫는 플라스틱 뚜껑 대신 손가락으로 눌러 찢는 얇은 종이 막을 붙였어요. 찢긴 칸 아래 빨간 바탕이 드러나 먹은 칸이 한눈에 보여요.', minus: '한 번 쓰면 종이 막을 새로 붙여야 해서 종이가 들어가요. 손힘이 약하면 찢기 어려워요.', think: ['다시 닫히지 않는 것이 왜 좋을까요?', '종이를 덜 쓰려면?'] },
  use: { tech: 'use', name: '쓰임 바꾸기 — 다 쓴 달걀판을 한 달 약판으로', short: '달걀판 약판', floor: 2, trials: [2, 3, 1], more: '재료비 0원 · 답하는 데 평균 3초', what: '버리는 달걀판의 칸을 약 칸으로 썼어요. 차례대로 칸을 비워 가면 빈 칸이 줄지어 보여서, 어디까지 먹었는지 알 수 있어요.', minus: '종이 달걀판은 젖으면 약해지고, 칸에 요일이 없어 처음 칸을 잘 정해야 해요.', think: ['집에서 버리는 물건 중 칸이 나뉜 것은?', '칸에 날짜를 어떻게 표시할까요?'] },
  reverse: { tech: 'reverse', name: '반대로 하기 — 먹은 뒤 빈 봉지를 날짜 고리에 걸기', short: '빈 봉지 걸이', floor: 2, trials: [1, 2, 3], more: '답하는 데 평균 3초 · 빈 봉지가 걸려 있으면 먹은 것', what: '「먹을 약」을 정리하는 대신 「먹은 흔적」을 남기게 거꾸로 했어요. 약을 먹은 뒤 빈 봉지를 그날 고리에 걸어 두면, 빈 봉지가 걸린 칸이 먹은 칸이에요.', minus: '빈 봉지를 거는 것을 잊으면 소용없어요. 봉지를 모아 두면 쓰레기가 쌓여요.', think: ['먹을 것 대신 먹은 흔적을 남기면 무엇이 좋을까요?', '거는 것을 잊지 않게 하려면?'] },
  borrow: { tech: 'borrow', name: '빌리기 — 주차장 빈자리 불빛처럼 빈 칸에 초록 불', short: '빈 칸 초록 불', floor: 1, trials: [0, 1, 2], more: '답하는 데 평균 2초 · 건전지 하나로 한 달', what: '주차장에서 빈자리 위에 불이 켜지는 것을 빌렸어요. 칸 바닥의 누름 단추가 약이 빠지면 올라와, 그 칸 위 작은 초록 불을 켜요.', minus: '건전지를 갈아야 하고, 콩처럼 가벼운 것은 단추를 못 누를 수 있어요. 만들기가 어려워요.', think: ['다른 곳에서 「비었다」를 알리는 방법은 또 무엇이 있을까요?', '불 대신 건전지 없이 알릴 방법은?'] },
};
export const ORDER = ['pack', 'week', 'add', 'sub', 'shape', 'size', 'material', 'use', 'reverse', 'borrow'];
export const TEST = { how: '진짜 약은 절대 쓰지 않아요 — 콩을 넣어요. 한 사람이 약통 상태를 20가지로 바꿔 두면(어떤 칸을 비우거나 그대로 둠), 할머니 역할을 맡은 사람이 약통만 보고 「지금 칸 약을 먹었나요?」에 10초 안에 답해요. 틀리거나 10초를 넘기면 실수예요. 같은 방법으로 세 번.', unit: '번' };
export const META = { measure: '20번 물었을 때 실수한 횟수', unit: '번', base: 'week', baseName: '기존 요일 약통', rulerNote: '자를 요일 글씨 옆에 댔어요. 글씨 높이를 재 보고, 할머니가 1 m 떨어져서도 읽을 수 있을지 생각해요.' };
export const VIEWS = { angle: { theta: 0.35, phi: 0.95, name: '비스듬히' }, front: { theta: 0, phi: 1.3, name: '앞에서' }, top: { theta: 0.05, phi: 0.12, name: '위에서' } };

const DAYS = ['월', '화', '수', '목', '금', '토', '일'];
const tableTex = () => canvasTex('inv:pill-table', 512, 512, (c, w, h) => { c.fillStyle = '#d9b98c'; c.fillRect(0, 0, w, h); const r = rng(14); c.strokeStyle = 'rgba(130,90,50,0.2)'; for (let i = 0; i < 50; i++) { c.lineWidth = 1 + r() * 2; c.beginPath(); const y = r() * h; c.moveTo(0, y); c.bezierCurveTo(w * 0.3, y + 8, w * 0.6, y - 8, w, y + 4); c.stroke(); } });
// 요일 띠: big이면 글씨를 크게(크기 바꾸기). 길이 = 칸 7개
const dayTex = (big) => canvasTex(`inv:pill-days-${big ? 'b' : 's'}`, 1024, 128, (c, w, h) => { c.fillStyle = '#fbf8f0'; c.fillRect(0, 0, w, h); c.fillStyle = '#2b2b2b'; c.font = `bold ${big ? 96 : 30}px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; DAYS.forEach((d, i) => c.fillText(d, (i + 0.5) * (w / 7), h / 2 + 4)); });
const rowTex = (big) => canvasTex(`inv:pill-rows-${big ? 'b' : 's'}`, 256, 256, (c, w, h) => { c.fillStyle = '#fbf8f0'; c.fillRect(0, 0, w, h); c.fillStyle = '#2b2b2b'; c.font = `bold ${big ? 64 : 26}px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('아침', w / 2, h * 0.27); c.fillText('저녁', w / 2, h * 0.75); });

function room() {
  const g = new THREE.Group(), tt = tableTex(); tt.repeat.set(2, 2);
  const top = new THREE.Mesh(new THREE.PlaneGeometry(40, 22), new THREE.MeshStandardMaterial({ map: tt, roughness: 0.55 })); top.rotation.x = -Math.PI / 2; top.position.z = 2; top.receiveShadow = true; g.add(top);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(40, 20), mat(0xefe9dc, { roughness: 0.95 })); wall.position.set(0, 9, -7); g.add(wall);
  g.traverse((o) => { o.userData.noFrame = true; });
  return g;
}
// 콩 두 알(연습용 약)
const BEAN = [0xf2e6c9, 0xe0b35a];
function beans() { const g = new THREE.Group(); [[-0.3, 0], [0.3, 0.1]].forEach(([x, z], i) => { const b = new THREE.Mesh(new THREE.SphereGeometry(0.32, 14, 10), mat(BEAN[i], { roughness: 0.6 })); b.scale.set(1.25, 0.8, 0.9); b.position.set(x, 0.3, z); g.add(b); }); return g; }

// 설계마다 14칸(차례: 월 아침, 월 저녁, 화 아침 …)의 자리 cells[]와 set(i, 먹음 여부)을 만든다
function build(id, base) {
  const cells = [], setters = [], B = { frame: [[-8.6, 0, -3.4], [8.6, 3.4, 3.8]] };
  const add = (pos, fn) => { cells.push(pos); setters.push(fn); };
  if (id === 'week' || id === 'add' || id === 'sub' || id === 'size' || id === 'borrow') {
    const big = id === 'size', S = big ? 1.35 : 1, cw = 2.1 * S, G = new THREE.Group(); G.scale.setScalar(1); base.add(G);
    const clear = id === 'sub', W = clear ? new THREE.MeshPhysicalMaterial({ color: 0xdfeef8, roughness: 0.1, transparent: true, opacity: 0.35, depthWrite: false }) : mat(0xf1f3f5, { roughness: 0.4 });
    const bx = new THREE.Mesh(roundedBoxGeometry(cw * 7 + 0.3, 0.2, cw * 2 + 0.3, 0.08), W); bx.position.y = 0.1; G.add(bx);
    for (let c = 0; c <= 7; c++) { const wv = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.2, cw * 2 + 0.3), W); wv.position.set((c - 3.5) * cw, 0.6, 0); G.add(wv); }
    for (let r = 0; r <= 2; r++) { const wh = new THREE.Mesh(new THREE.BoxGeometry(cw * 7 + 0.3, 1.2, 0.14), W); wh.position.set(0, 0.6, (r - 1) * cw); G.add(wh); }
    const strip = new THREE.Mesh(new THREE.PlaneGeometry(cw * 7, big ? 1.6 : 0.6), new THREE.MeshStandardMaterial({ map: dayTex(big), roughness: 0.6 })); strip.rotation.x = -0.35; strip.position.set(0, big ? 1.2 : 0.75, cw + 0.15 + (big ? 0.85 : 0.35)); G.add(strip);
    const rows = new THREE.Mesh(new THREE.PlaneGeometry(big ? 2.4 : 1.4, cw * 2), new THREE.MeshStandardMaterial({ map: rowTex(big), roughness: 0.6 })); rows.rotation.x = -Math.PI / 2; rows.position.set(-(cw * 3.5 + 0.2 + (big ? 1.3 : 0.8)), 0.02, 0); G.add(rows);
    const LID = [0x8e6cc1, 0x3fa7a0];
    for (let c = 0; c < 7; c++) for (let r = 0; r < 2; r++) {
      const x = (c - 3) * cw, z = (r - 0.5) * cw;
      const well = new THREE.Mesh(new THREE.BoxGeometry(cw - 0.25, 0.08, cw - 0.25), mat(clear ? 0xeaf3f9 : 0xd9dde1, { roughness: 0.7 })); well.position.set(x, 0.2, z); G.add(well);
      const bn = beans(); bn.position.set(x, 0.2, z); bn.scale.setScalar(S); G.add(bn);
      let lid = null, flag = null, lamp = null;
      if (!clear) { const hinge = new THREE.Group(); hinge.position.set(x, 1.22, z - cw / 2 + 0.12); G.add(hinge); lid = new THREE.Mesh(roundedBoxGeometry(cw - 0.12, 0.12, cw - 0.12, 0.05), mat(LID[r], { roughness: 0.45 })); lid.position.z = cw / 2 - 0.12; hinge.add(lid); lid = hinge; }
      if (id === 'add') { flag = new THREE.Group(); const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.6, 6), mat(0x555555)); pole.position.y = 0.8; flag.add(pole); const fl = new THREE.Mesh(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 1.6, 0), new THREE.Vector3(0.8, 1.35, 0), new THREE.Vector3(0, 1.1, 0)]), new THREE.MeshStandardMaterial({ color: 0xd2372c, side: THREE.DoubleSide })); fl.geometry.setIndex([0, 1, 2]); fl.geometry.computeVertexNormals(); flag.add(fl); flag.position.set(x + cw / 2 - 0.3, 1.2, z + cw / 2 - 0.3); G.add(flag); }
      if (id === 'borrow') { lamp = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 8), new THREE.MeshStandardMaterial({ color: 0x2f5a3a, emissive: 0x1fd16b, emissiveIntensity: 0 })); lamp.position.set(x + cw / 2 - 0.35, 1.36, z + cw / 2 - 0.35); G.add(lamp); }
      add(new THREE.Vector3(x, 1.4, z), (t, k) => { bn.visible = !t; if (lid) lid.rotation.x = t ? -1.95 * k : 0; if (flag) flag.scale.y = t ? Math.max(0.05, k) : 0.05; if (lamp) lamp.material.emissiveIntensity = t ? 1.6 * k : 0; });
    }
    if (big) B.frame = [[-12, 0, -3.4], [10.6, 3.6, 5.4]];
    if (id === 'add') B.frame[1][1] = 4.6;
  } else if (id === 'material') {
    const card = new THREE.Mesh(roundedBoxGeometry(16, 0.3, 5.2, 0.1), mat(0xfbf8f0, { roughness: 0.7 })); card.position.y = 0.15; base.add(card);
    const strip = new THREE.Mesh(new THREE.PlaneGeometry(14.7, 0.6), new THREE.MeshStandardMaterial({ map: dayTex(false), roughness: 0.6 })); strip.rotation.x = -Math.PI / 2; strip.position.set(0, 0.32, 2.3); base.add(strip);
    for (let c = 0; c < 7; c++) for (let r = 0; r < 2; r++) {
      const x = (c - 3) * 2.1, z = (r - 0.5) * 2.1 - 0.2;
      const red = new THREE.Mesh(new THREE.CircleGeometry(0.85, 24), mat(0xd2372c, { roughness: 0.8 })); red.rotation.x = -Math.PI / 2; red.position.set(x, 0.31, z); base.add(red);
      const wall = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 0.92, 0.34, 28, 1, true), mat(0xfbf8f0, { roughness: 0.7, side: THREE.DoubleSide })); wall.position.set(x, 0.46, z); base.add(wall);
      const bn = beans(); bn.position.set(x, 0.2, z); bn.scale.setScalar(0.8); base.add(bn);
      const foil = new THREE.Mesh(new THREE.CircleGeometry(0.9, 24), mat(0xe9edf0, { roughness: 0.35, metalness: 0.4 })); foil.rotation.x = -Math.PI / 2; foil.position.set(x, 0.62, z); base.add(foil);
      const torn = new THREE.Mesh(new THREE.RingGeometry(0.75, 0.9, 24, 1, 0, Math.PI * 1.3), mat(0xe9edf0, { roughness: 0.35, metalness: 0.4, side: THREE.DoubleSide })); torn.rotation.x = -Math.PI / 2; torn.position.set(x, 0.63, z); torn.visible = false; base.add(torn);
      add(new THREE.Vector3(x, 0.9, z), (t) => { foil.visible = !t; torn.visible = t; bn.visible = !t; });
    }
  } else if (id === 'shape') {
    const board = new THREE.Mesh(roundedBoxGeometry(17, 7.5, 0.3, 0.15), mat(0xf6efe0, { roughness: 0.7 })); board.position.set(0, 5.2, -5.8); base.add(board);
    const strip = new THREE.Mesh(new THREE.PlaneGeometry(14.7, 1.0), new THREE.MeshStandardMaterial({ map: dayTex(true), roughness: 0.6 })); strip.position.set(0, 8.2, -5.6); base.add(strip);
    const nail = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), mat(0x777777)); nail.position.set(0, 9.2, -5.6); base.add(nail);
    for (let c = 0; c < 7; c++) for (let r = 0; r < 2; r++) {
      const x = (c - 3) * 2.1, y = 6.6 - r * 2.8;
      const pocket = new THREE.Mesh(roundedBoxGeometry(1.8, 1.6, 0.5, 0.12), new THREE.MeshPhysicalMaterial({ color: 0xdfeef8, roughness: 0.1, transparent: true, opacity: 0.45, depthWrite: false })); pocket.position.set(x, y - 0.5, -5.4); base.add(pocket);
      const bn = beans(); bn.rotation.x = Math.PI / 2; bn.position.set(x, y - 0.6, -5.3); bn.scale.setScalar(0.8); base.add(bn);
      add(new THREE.Vector3(x, y, -5.1), (t) => { bn.visible = !t; });
    }
    B.frame = [[-8.8, 0, -6.2], [8.8, 9.4, 1.0]];
  } else if (id === 'use') {
    const tray = new THREE.Mesh(roundedBoxGeometry(13.6, 0.4, 11.4, 0.2), mat(0xcdbfa6, { roughness: 1 })); tray.position.y = 0.2; base.add(tray);
    for (let i = 0; i < 30; i++) {
      const c = i % 6, r = Math.floor(i / 6), x = (c - 2.5) * 2.2, z = (r - 2) * 2.2;
      const cup = new THREE.Mesh(new THREE.SphereGeometry(0.95, 16, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat(0xc4b499, { roughness: 1, side: THREE.DoubleSide })); cup.position.set(x, 0.95, z); base.add(cup);
      if (i < 14) { const bn = beans(); bn.position.set(x, 0.2, z); bn.scale.setScalar(0.75); base.add(bn); add(new THREE.Vector3(x, 1.1, z), (t) => { bn.visible = !t; }); }
    }
    B.frame = [[-7.2, 0, -6], [7.2, 2.2, 6]];
  } else if (id === 'reverse') {
    const board = new THREE.Mesh(roundedBoxGeometry(17, 6.4, 0.3, 0.15), mat(0x8a6a4a, { roughness: 0.8 })); board.position.set(0, 5.4, -5.8); base.add(board);
    const strip = new THREE.Mesh(new THREE.PlaneGeometry(14.7, 0.9), new THREE.MeshStandardMaterial({ map: dayTex(true), roughness: 0.6 })); strip.position.set(0, 7.9, -5.6); base.add(strip);
    const basket = new THREE.Mesh(roundedBoxGeometry(8, 1.4, 3.6, 0.3), mat(0xb88a52, { roughness: 0.9 })); basket.position.set(0, 0.7, 1.2); base.add(basket);
    for (let c = 0; c < 7; c++) for (let r = 0; r < 2; r++) {
      const x = (c - 3) * 2.1, y = 6.9 - r * 2.9;
      const hook = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.04, 6, 12, Math.PI * 1.4), mat(0x9aa3ab, { roughness: 0.3, metalness: 0.8 })); hook.position.set(x, y, -5.5); base.add(hook);
      const bag = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.9, 0.06), mat(0xbfc6cc, { roughness: 0.8 })); bag.position.set(x, y - 1.1, -5.45); bag.rotation.z = 0.08 * (c % 2 ? 1 : -1); base.add(bag);
      const full = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.12, 1.1), mat(0xffffff, { roughness: 0.7 })); full.position.set(-3 + (c % 4) * 2, 1.45 + r * 0.14 + Math.floor(c / 4) * 0.28, 0.6 + (c % 2) * 1.0); full.rotation.y = 0.2 * (c - 3); base.add(full);
      add(new THREE.Vector3(x, y - 1.0, -5.3), (t) => { bag.visible = t; full.visible = !t; });
    }
    B.frame = [[-8.8, 0, -6.2], [8.8, 8.6, 3.2]];
  } else {
    // pack: 날짜 없는 봉지 14개가 바구니에 섞여 있음(빈 봉지는 회색으로 구겨짐)
    const basket = new THREE.Mesh(roundedBoxGeometry(11, 1.2, 6.4, 0.4), mat(0xb88a52, { roughness: 0.9 })); basket.position.set(0, 0.6, 0); base.add(basket);
    const R = rng(31);
    for (let i = 0; i < 14; i++) {
      const x = -4.2 + R() * 8.4, z = -2.2 + R() * 4.4, y = 1.3 + R() * 0.6, ry = R() * Math.PI;
      const bag = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.08, 1.5), mat(0xffffff, { roughness: 0.7 })); bag.position.set(x, y, z); bag.rotation.set((R() - 0.5) * 0.3, ry, (R() - 0.5) * 0.3); base.add(bag);
      const line = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.09, 0.08), mat(0x4d7fc4)); line.position.set(x, y + 0.01, z); line.rotation.copy(bag.rotation); base.add(line);
      add(new THREE.Vector3(x, y + 0.4, z), (t) => { bag.material.color.setHex(t ? 0xb9bec4 : 0xffffff); bag.scale.set(t ? 0.8 : 1, 1, t ? 0.7 : 1); line.visible = !t; });
    }
    B.frame = [[-6, 0, -3.6], [6, 3, 3.6]];
  }
  return { cells, setters, B };
}

export function mountDesign(stage, id) {
  stage.clear();
  const D = DESIGNS[id] || DESIGNS.week, base = new THREE.Group(); stage.root.add(base);
  base.add(room());
  const { cells, setters, B } = build(id, base);
  const onWall = id === 'shape' || id === 'reverse';
  base.traverse((o) => { if (o.isMesh && !o.userData.noFrame && o.material && !o.material.transparent && !(onWall && o.position.z < -5)) o.castShadow = true; });
  if (stage.setContactShadow) stage.setContactShadow(onWall ? { opacity: 0 } : { x: 0, z: 0, w: 9, d: 5, opacity: 0.22 });
  const tag = label(D.short, { size: 0.9 }); tag.position.set(B.frame[0][0] + 2, B.frame[1][1] + 1.6, B.frame[1][2] - 1); base.add(tag);
  const counter = label(`질문 0/${QUESTIONS} · 실수 0`, { size: 0.8 }); counter.position.set(B.frame[1][0] - 2.5, B.frame[1][1] + 1.6, B.frame[1][2] - 1); base.add(counter);
  // 지금 묻는 칸 표시 고리: 맞으면 초록, 실수면 빨강
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.09, 8, 32), new THREE.MeshBasicMaterial({ color: 0x2fa45a, transparent: true, opacity: 0 })); ring.userData.noFrame = true; base.add(ring);
  const facing = id === 'shape' || id === 'reverse';
  // j번째 질문에서 실수하는지는 실수 횟수(floor)를 20번에 고르게 나눠 정한다(모형)
  const wrong = (j) => Math.floor(((j + 1) * D.floor) / QUESTIONS) > Math.floor((j * D.floor) / QUESTIONS);
  const at = (k) => {
    const t = k * QUESTIONS, j = Math.min(QUESTIONS - 1, Math.floor(t)), c = k >= 1 ? 1 : t - j;
    const cur = k <= 0 ? -1 : Math.min(13, Math.floor((j * 14) / QUESTIONS)), curTaken = j % 3 !== 1;
    setters.forEach((fn, i) => fn(i < cur || (i === cur && curTaken), i === cur ? ease.out(clamp01(c / 0.4)) : 1));
    if (cur >= 0 && k < 1) { const p = cells[cur]; ring.position.copy(p); ring.rotation.set(facing ? 0 : Math.PI / 2, 0, 0); const ok = !wrong(j); ring.material.color.setHex(c > 0.45 ? (ok ? 0x2fa45a : 0xd2372c) : 0xf0b429); ring.material.opacity = 0.9; ring.scale.setScalar(1 + 0.1 * Math.sin(c * Math.PI * 4)); }
    else ring.material.opacity = 0;
    let n = 0; for (let i = 0; i < (k >= 1 ? QUESTIONS : j + (c > 0.45 ? 1 : 0)); i++) if (wrong(i)) n++;
    relabel(counter, k <= 0 ? `질문 0/${QUESTIONS} · 실수 0` : `질문 ${k >= 1 ? QUESTIONS : j + 1}/${QUESTIONS} · 실수 ${n}`, { size: 0.8 });
  };
  at(0);
  const own = { test: { name: '💊 같은 방법으로 시험하기', dur: 9, step: at } };
  const notes = { test: `${META.measure}: ${D.trials.join(' · ')}번, 평균 ${D.floor}번(20번 중, 모형 값 · 진짜 약 대신 콩). ${D.more}.` };
  let running = null;
  const finish = () => { if (!running) return; running.a.step(1); running = null; };
  stage.update = (dt) => { if (!running) return; running.t += dt / running.a.dur; running.a.step(clamp01(running.t)); if (running.t >= 1) finish(); };
  // 자: 요일 글씨 옆에 놓은 6 cm(3 단위), 1 cm 눈금
  const rl = new THREE.Group(); { const bar = new THREE.Mesh(new THREE.BoxGeometry(3, 0.05, 0.5), mat(0xf4e3a1, { roughness: 0.6 })); bar.position.x = 1.5; rl.add(bar); for (let i = 0; i <= 6; i++) { const tk = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.06, i % 5 ? 0.18 : 0.32), mat(0x333333)); tk.position.set(i * 0.5, 0.03, -0.1); rl.add(tk); } const t = label('6 cm', { size: 0.6 }); t.position.set(1.5, 0.7, 0); rl.add(t); }
  rl.position.set(B.frame[1][0] - 3.2, 0.05, B.frame[1][2] + 0.6); rl.visible = false; base.add(rl);
  const api = {
    id, design: D,
    actions: () => Object.entries(own).map(([kk, a]) => ({ id: kk, name: a.name })),
    run(kk) { const a = own[kk]; if (!a) return null; finish(); at(0); running = { a, t: 0 }; return notes[kk]; },
    setView(v) { const V = VIEWS[v] || VIEWS.angle; stage.setView({ theta: V.theta, phi: facing && v !== 'top' ? Math.max(V.phi, 1.25) : V.phi, dist: 30, target: [0, 1.5, 0], frame: B.frame }); },
    toggle(what, on) { if (what === 'ruler') rl.visible = on; stage._needFit = true; },
    finish,
    dispose() { finish(); },
  };
  api.setView('angle');
  return api;
}
